(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const af="180",zd=0,kf=1,Hd=2,cf=1,Vd=2,ds=3,no=0,Un=1,Zn=2,Ts=0,Po=1,is=2,zf=3,Hf=4,Qd=5,Eo=100,Wd=101,Yd=102,Xd=103,qd=104,Jd=200,Kd=201,jd=202,Zd=203,c0=204,l0=205,$d=206,tp=207,ep=208,np=209,ip=210,sp=211,op=212,rp=213,ap=214,f0=0,u0=1,h0=2,wr=3,d0=4,p0=5,m0=6,g0=7,yh=0,cp=1,lp=2,js=0,fp=1,up=2,hp=3,Eh=4,dp=5,pp=6,mp=7,wh=300,Tr=301,Cr=302,x0=303,A0=304,il=306,Oo=1e3,Ro=1001,v0=1002,gi=1003,gp=1004,Ya=1005,wi=1006,gl=1007,Bo=1008,xp=1008,ss=1009,Th=1010,Ch=1011,ya=1012,lf=1013,io=1014,Ki=1015,Qr=1016,ff=1017,uf=1018,Ea=1020,Rh=35902,Bh=35899,Ih=1021,Ph=1022,Hi=1023,wa=1026,Ta=1027,sl=1028,hf=1029,Dh=1030,df=1031,pf=1033,Dc=33776,Uc=33777,Lc=33778,Fc=33779,_0=35840,b0=35841,M0=35842,S0=35843,y0=36196,E0=37492,w0=37496,T0=37808,C0=37809,R0=37810,B0=37811,I0=37812,P0=37813,D0=37814,U0=37815,L0=37816,F0=37817,N0=37818,O0=37819,G0=37820,k0=37821,z0=36492,H0=36494,V0=36495,Q0=36283,W0=36284,Y0=36285,X0=36286,Ap=3200,vp=3201,Uh=0,_p=1,Xs="",mn="srgb",Rr="srgb-linear",Wc="linear",Ue="srgb",Ko=7680,Vf=519,bp=512,Mp=513,Sp=514,Lh=515,yp=516,Ep=517,wp=518,Tp=519,q0=35044,Fh=35048,Qf="300 es",ji=2e3,Yc=2001;class Wr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wf=1234567;const da=Math.PI/180,Ca=180/Math.PI;function Zi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function mf(n,t){return(n%t+t)%t}function Cp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rp(n,t,e){return n!==t?(e-n)/(t-n):0}function pa(n,t,e){return(1-e)*n+e*t}function Bp(n,t,e,i){return pa(n,t,1-Math.exp(-e*i))}function Ip(n,t=1){return t-Math.abs(mf(n,t*2)-t)}function Pp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Up(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lp(n,t){return n+Math.random()*(t-n)}function Fp(n){return n*(.5-Math.random())}function Np(n){n!==void 0&&(Wf=n);let t=Wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(n){return n*da}function Gp(n){return n*Ca}function kp(n){return(n&n-1)===0&&n!==0}function zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vp(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),f=r((t+i)/2),d=o((t-i)/2),h=r((t-i)/2),u=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(a*f,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*f,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Pn={DEG2RAD:da,RAD2DEG:Ca,generateUUID:Zi,clamp:ve,euclideanModulo:mf,mapLinear:Cp,inverseLerp:Rp,lerp:pa,damp:Bp,pingpong:Ip,smoothstep:Pp,smootherstep:Dp,randInt:Up,randFloat:Lp,randFloatSpread:Fp,seededRandom:Np,degToRad:Op,radToDeg:Gp,isPowerOfTwo:kp,ceilPowerOfTwo:zp,floorPowerOfTwo:Hp,setQuaternionFromProperEuler:Vp,normalize:Ce,denormalize:ki};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ii{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3];const h=o[r+0],u=o[r+1],m=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==h||c!==u||f!==m){let g=1-a;const p=l*h+c*u+f*m+d*x,A=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const M=Math.sqrt(_),y=Math.atan2(M,p*A);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M}const v=a*A;if(l=l*g+h*v,c=c*g+u*v,f=f*g+m*v,d=d*g+x*v,g===1-a){const M=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=M,c*=M,f*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=o[r],h=o[r+1],u=o[r+2],m=o[r+3];return t[e]=a*m+f*d+l*u-c*h,t[e+1]=l*m+f*h+c*d-a*u,t[e+2]=c*m+f*u+a*h-l*d,t[e+3]=f*m-a*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),d=a(o/2),h=l(i/2),u=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=i+a+d;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(o-c)*u,this._z=(r-s)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(o-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+f)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(r-s)/u,this._x=(o+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+r*a+s*c-o*l,this._y=s*f+r*l+o*a-i*c,this._z=o*f+r*c+i*l-s*a,this._w=r*f-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),d=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),f=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*f,this.y=i+l*f+a*c-o*d,this.z=s+l*d+o*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new L,Yf=new Ii;class fe{constructor(t,e,i,s,o,r,a,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=o,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],A=s[1],_=s[4],v=s[7],M=s[2],y=s[5],w=s[8];return o[0]=r*x+a*A+l*M,o[3]=r*g+a*_+l*y,o[6]=r*p+a*v+l*w,o[1]=c*x+f*A+d*M,o[4]=c*g+f*_+d*y,o[7]=c*p+f*v+d*w,o[2]=h*x+u*A+m*M,o[5]=h*g+u*_+m*y,o[8]=h*p+u*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*r*f-e*a*c-i*o*f+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=f*r-a*c,h=a*l-f*o,u=c*o-r*l,m=e*d+i*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(s*c-f*i)*x,t[2]=(a*i-s*r)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(r*e-i*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new fe;function Nh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qp(){const n=Xc("canvas");return n.style.display="block",n}const Xf={};function Ra(n){n in Xf||(Xf[n]=!0,console.warn(n))}function Wp(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const qf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ue&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ue&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Wc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:t,whitePoint:i,transfer:Wc,toXYZ:qf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:qf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const we=Yp();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let jo;class Xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jo===void 0&&(jo=Xc("canvas")),jo.width=t.width,jo.height=t.height;const s=jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Cs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qp=0;class gf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(vl(s[r].image)):o.push(vl(s[r]))}else o=vl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jp=0;const _l=new L;class Vn extends Wr{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,i=Ro,s=Ro,o=wi,r=Bo,a=Hi,l=ss,c=Vn.DEFAULT_ANISOTROPY,f=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Zi(),this.name="",this.source=new gf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Ro:t.x=t.x<0?0:1;break;case v0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Ro:t.y=t.y<0?0:1;break;case v0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=wh;Vn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,i=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,v=(u+1)/2,M=(p+1)/2,y=(f+h)/4,w=(d+x)/4,S=(m+g)/4;return _>v&&_>M?_<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(_),s=y/i,o=w/i):v>M?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=y/s,o=S/s):M<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(M),i=w/o,s=S/o),this.set(i,s,o,e),this}let A=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(d-x)/A,this.z=(h-f)/A,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kp extends Wr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new Vn(s);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new gf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends Kp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Oh extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ro,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jp extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ro,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qo{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Di):Di.fromBufferAttribute(o,r),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),qa.subVectors(this.max,Kr),Zo.subVectors(t.a,Kr),$o.subVectors(t.b,Kr),tr.subVectors(t.c,Kr),Ls.subVectors($o,Zo),Fs.subVectors(tr,$o),po.subVectors(Zo,tr);let e=[0,-Ls.z,Ls.y,0,-Fs.z,Fs.y,0,-po.z,po.y,Ls.z,0,-Ls.x,Fs.z,0,-Fs.x,po.z,0,-po.x,-Ls.y,Ls.x,0,-Fs.y,Fs.x,0,-po.y,po.x,0];return!bl(e,Zo,$o,tr,qa)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Zo,$o,tr,qa))?!1:(Ja.crossVectors(Ls,Fs),e=[Ja.x,Ja.y,Ja.z],bl(e,Zo,$o,tr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const as=[new L,new L,new L,new L,new L,new L,new L,new L],Di=new L,Xa=new Qo,Zo=new L,$o=new L,tr=new L,Ls=new L,Fs=new L,po=new L,Kr=new L,qa=new L,Ja=new L,mo=new L;function bl(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){mo.fromArray(n,o);const a=s.x*Math.abs(mo.x)+s.y*Math.abs(mo.y)+s.z*Math.abs(mo.z),l=t.dot(mo),c=e.dot(mo),f=i.dot(mo);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Zp=new Qo,jr=new L,Ml=new L;class Yr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zp.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);const e=jr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(Ml)),this.expandByPoint(jr.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const cs=new L,Sl=new L,Ka=new L,Ns=new L,yl=new L,ja=new L,El=new L;class Gh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sl.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(Sl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ka),a=Ns.dot(this.direction),l=-Ns.dot(Ka),c=Ns.lengthSq(),f=Math.abs(1-r*r);let d,h,u,m;if(f>0)if(d=r*l-a,h=r*a-l,m=o*f,d>=0)if(h>=-m)if(h<=m){const x=1/f;d*=x,h*=x,u=d*(d+r*h+2*a)+h*(r*d+h+2*l)+c}else h=o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h=-o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-r*o+a)),h=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-o,-l),o),u=h*(h+2*l)+c):(d=Math.max(0,-(r*o+a)),h=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+h*(h+2*l)+c);else h=r>0?-o:o,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sl).addScaledVector(Ka,h),u}intersectSphere(t,e){cs.subVectors(t.center,this.origin);const i=cs.dot(this.direction),s=cs.dot(cs)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(o=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(o=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,o){yl.subVectors(e,t),ja.subVectors(i,t),El.crossVectors(yl,ja);let r=this.direction.dot(El),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ns.subVectors(this.origin,t);const l=a*this.direction.dot(ja.crossVectors(Ns,ja));if(l<0)return null;const c=a*this.direction.dot(yl.cross(Ns));if(c<0||l+c>r)return null;const f=-a*Ns.dot(El);return f<0?null:this.at(f/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,s,o,r,a,l,c,f,d,h,u,m,x,g){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,f,d,h,u,m,x,g)}set(t,e,i,s,o,r,a,l,c,f,d,h,u,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),o=1/er.setFromMatrixColumn(t,1).length(),r=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const h=r*f,u=r*d,m=a*f,x=a*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*f,u=l*d,m=c*f,x=c*d;e[0]=h+x*a,e[4]=m*a-u,e[8]=r*c,e[1]=r*d,e[5]=r*f,e[9]=-a,e[2]=u*a-m,e[6]=x+h*a,e[10]=r*l}else if(t.order==="ZXY"){const h=l*f,u=l*d,m=c*f,x=c*d;e[0]=h-x*a,e[4]=-r*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=r*f,e[9]=x-h*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const h=r*f,u=r*d,m=a*f,x=a*d;e[0]=l*f,e[4]=m*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,u=r*c,m=a*l,x=a*c;e[0]=l*f,e[4]=x-h*d,e[8]=m*d+u,e[1]=d,e[5]=r*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*d+m,e[10]=h-x*d}else if(t.order==="XZY"){const h=r*l,u=r*c,m=a*l,x=a*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=r*f,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,t1)}lookAt(t,e,i){const s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Os.crossVectors(i,fi),Os.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Os.crossVectors(i,fi)),Os.normalize(),Za.crossVectors(fi,Os),s[0]=Os.x,s[4]=Za.x,s[8]=fi.x,s[1]=Os.y,s[5]=Za.y,s[9]=fi.y,s[2]=Os.z,s[6]=Za.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],A=i[3],_=i[7],v=i[11],M=i[15],y=s[0],w=s[4],S=s[8],b=s[12],E=s[1],B=s[5],O=s[9],Q=s[13],D=s[2],P=s[6],H=s[10],G=s[14],U=s[3],N=s[7],J=s[11],tt=s[15];return o[0]=r*y+a*E+l*D+c*U,o[4]=r*w+a*B+l*P+c*N,o[8]=r*S+a*O+l*H+c*J,o[12]=r*b+a*Q+l*G+c*tt,o[1]=f*y+d*E+h*D+u*U,o[5]=f*w+d*B+h*P+u*N,o[9]=f*S+d*O+h*H+u*J,o[13]=f*b+d*Q+h*G+u*tt,o[2]=m*y+x*E+g*D+p*U,o[6]=m*w+x*B+g*P+p*N,o[10]=m*S+x*O+g*H+p*J,o[14]=m*b+x*Q+g*G+p*tt,o[3]=A*y+_*E+v*D+M*U,o[7]=A*w+_*B+v*P+M*N,o[11]=A*S+_*O+v*H+M*J,o[15]=A*b+_*Q+v*G+M*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+o*l*d-s*c*d-o*a*h+i*c*h+s*a*u-i*l*u)+x*(+e*l*u-e*c*h+o*r*h-s*r*u+s*c*f-o*l*f)+g*(+e*c*d-e*a*u-o*r*d+i*r*u+o*a*f-i*c*f)+p*(-s*a*f-e*l*d+e*a*h+s*r*d-i*r*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],A=d*g*c-x*h*c+x*l*u-a*g*u-d*l*p+a*h*p,_=m*h*c-f*g*c-m*l*u+r*g*u+f*l*p-r*h*p,v=f*x*c-m*d*c+m*a*u-r*x*u-f*a*p+r*d*p,M=m*d*l-f*x*l-m*a*h+r*x*h+f*a*g-r*d*g,y=e*A+i*_+s*v+o*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return t[0]=A*w,t[1]=(x*h*o-d*g*o-x*s*u+i*g*u+d*s*p-i*h*p)*w,t[2]=(a*g*o-x*l*o+x*s*c-i*g*c-a*s*p+i*l*p)*w,t[3]=(d*l*o-a*h*o-d*s*c+i*h*c+a*s*u-i*l*u)*w,t[4]=_*w,t[5]=(f*g*o-m*h*o+m*s*u-e*g*u-f*s*p+e*h*p)*w,t[6]=(m*l*o-r*g*o-m*s*c+e*g*c+r*s*p-e*l*p)*w,t[7]=(r*h*o-f*l*o+f*s*c-e*h*c-r*s*u+e*l*u)*w,t[8]=v*w,t[9]=(m*d*o-f*x*o-m*i*u+e*x*u+f*i*p-e*d*p)*w,t[10]=(r*x*o-m*a*o+m*i*c-e*x*c-r*i*p+e*a*p)*w,t[11]=(f*a*o-r*d*o-f*i*c+e*d*c+r*i*u-e*a*u)*w,t[12]=M*w,t[13]=(f*x*s-m*d*s+m*i*h-e*x*h-f*i*g+e*d*g)*w,t[14]=(m*a*s-r*x*s-m*i*l+e*x*l+r*i*g-e*a*g)*w,t[15]=(r*d*s-f*a*s+f*i*l-e*d*l-r*i*h+e*a*h)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,f=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*r,0,c*l-s*a,f*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,f=r+r,d=a+a,h=o*c,u=o*f,m=o*d,x=r*f,g=r*d,p=a*d,A=l*c,_=l*f,v=l*d,M=i.x,y=i.y,w=i.z;return s[0]=(1-(x+p))*M,s[1]=(u+v)*M,s[2]=(m-_)*M,s[3]=0,s[4]=(u-v)*y,s[5]=(1-(h+p))*y,s[6]=(g+A)*y,s[7]=0,s[8]=(m+_)*w,s[9]=(g-A)*w,s[10]=(1-(h+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=er.set(s[0],s[1],s[2]).length();const r=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);const c=1/o,f=1/r,d=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,e.setFromRotationMatrix(Ui),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=ji,l=!1){const c=this.elements,f=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let m,x;if(l)m=o/(r-o),x=r*o/(r-o);else if(a===ji)m=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Yc)m=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=ji,l=!1){const c=this.elements,f=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,x;if(l)m=1/(r-o),x=r/(r-o);else if(a===ji)m=-2/(r-o),x=-(r+o)/(r-o);else if(a===Yc)m=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const er=new L,Ui=new Se,$p=new L(0,0,0),t1=new L(1,1,1),Os=new L,Za=new L,fi=new L,Kf=new Se,jf=new Ii;class ri{constructor(t=0,e=0,i=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class kh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let e1=0;const Zf=new L,nr=new Ii,ls=new Se,$a=new L,Zr=new L,n1=new L,i1=new Ii,$f=new L(1,0,0),tu=new L(0,1,0),eu=new L(0,0,1),nu={type:"added"},s1={type:"removed"},ir={type:"childadded",child:null},wl={type:"childremoved",child:null};class ze extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new L,e=new ri,i=new Ii,s=new L(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new fe}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis($f,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($f,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$a.copy(t):$a.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Zr,$a,this.up):ls.lookAt($a,Zr,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(ls),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s1),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,n1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,i1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new L(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new L,fs=new L,Tl=new L,us=new L,sr=new L,or=new L,iu=new L,Cl=new L,Rl=new L,Bl=new L,Il=new Le,Pl=new Le,Dl=new Le;class Ei{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Li.subVectors(s,e),fs.subVectors(i,e),Tl.subVectors(t,e);const r=Li.dot(Li),a=Li.dot(fs),l=Li.dot(Tl),c=fs.dot(fs),f=fs.dot(Tl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const h=1/d,u=(c*l-a*f)*h,m=(r*f-a*l)*h;return o.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,us.x),l.addScaledVector(r,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Il.setScalar(0),Pl.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Dl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Il,o.x),r.addScaledVector(Pl,o.y),r.addScaledVector(Dl,o.z),r}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),fs.subVectors(t,e),Li.cross(fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Li.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Ei.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;sr.subVectors(s,i),or.subVectors(o,i),Cl.subVectors(t,i);const l=sr.dot(Cl),c=or.dot(Cl);if(l<=0&&c<=0)return e.copy(i);Rl.subVectors(t,s);const f=sr.dot(Rl),d=or.dot(Rl);if(f>=0&&d<=f)return e.copy(s);const h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),e.copy(i).addScaledVector(sr,r);Bl.subVectors(t,o);const u=sr.dot(Bl),m=or.dot(Bl);if(m>=0&&u<=m)return e.copy(o);const x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(or,a);const g=f*m-u*d;if(g<=0&&d-f>=0&&u-m>=0)return iu.subVectors(o,s),a=(d-f)/(d-f+(u-m)),e.copy(s).addScaledVector(iu,a);const p=1/(g+x+h);return r=x*p,a=h*p,e.copy(i).addScaledVector(sr,r).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=mf(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Ul(r,o,t+1/3),this.g=Ul(r,o,t),this.b=Ul(r,o,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const i=zh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return we.workingToColorSpace(Gn.copy(this),t),Math.round(ve(Gn.r*255,0,255))*65536+Math.round(ve(Gn.g*255,0,255))*256+Math.round(ve(Gn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,o=Gn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const f=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=f<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=mn){we.workingToColorSpace(Gn.copy(this),t);const e=Gn.r,i=Gn.g,s=Gn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gs),this.setHSL(Gs.h+t,Gs.s+e,Gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gs),t.getHSL(tc);const i=pa(Gs.h,tc.h,e),s=pa(Gs.s,tc.s,e),o=pa(Gs.l,tc.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Zt;Zt.NAMES=zh;let o1=0;class Wo extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Po,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=c0,this.blendDst=l0,this.blendEquation=Eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(i.blending=this.blending),this.side!==no&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==c0&&(i.blendSrc=this.blendSrc),this.blendDst!==l0&&(i.blendDst=this.blendDst),this.blendEquation!==Eo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ko&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ko&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ko&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qn extends Wo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dn=new L,ec=new gt;let r1=0;class Ye{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=q0,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),o=Ce(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==q0&&(t.usage=this.usage),t}}class a1 extends Ye{constructor(t,e,i){super(new Uint8Array(t),e,i)}}class Hh extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vh extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qt extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}}let c1=0;const _i=new Se,Ll=new ze,rr=new L,ui=new Qo,$r=new Qo,yn=new L;class _e extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Vh:Hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new fe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,i){return _i.makeTranslation(t,e,i),this.applyMatrix4(_i),this}scale(t,e,i){return _i.makeScale(t,e,i),this.applyMatrix4(_i),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];ui.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ui.min,$r.min),ui.expandByPoint(yn),yn.addVectors(ui.max,$r.max),ui.expandByPoint(yn)):(ui.expandByPoint($r.min),ui.expandByPoint($r.max))}ui.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)yn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(yn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)yn.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),yn.add(rr)),s=Math.max(s,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new L,l[S]=new L;const c=new L,f=new L,d=new L,h=new gt,u=new gt,m=new gt,x=new L,g=new L;function p(S,b,E){c.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(i,E),h.fromBufferAttribute(o,S),u.fromBufferAttribute(o,b),m.fromBufferAttribute(o,E),f.sub(c),d.sub(c),u.sub(h),m.sub(h);const B=1/(u.x*m.y-m.x*u.y);isFinite(B)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(B),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(B),a[S].add(x),a[b].add(x),a[E].add(x),l[S].add(g),l[b].add(g),l[E].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let S=0,b=A.length;S<b;++S){const E=A[S],B=E.start,O=E.count;for(let Q=B,D=B+O;Q<D;Q+=3)p(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}const _=new L,v=new L,M=new L,y=new L;function w(S){M.fromBufferAttribute(s,S),y.copy(M);const b=a[S];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(y,b);const B=v.dot(l[S])<0?-1:1;r.setXYZW(S,_.x,_.y,_.z,B)}for(let S=0,b=A.length;S<b;++S){const E=A[S],B=E.start,O=E.count;for(let Q=B,D=B+O;Q<D;Q+=3)w(t.getX(Q+0)),w(t.getX(Q+1)),w(t.getX(Q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const s=new L,o=new L,r=new L,a=new L,l=new L,c=new L,f=new L,d=new L;if(t)for(let h=0,u=t.count;h<u;h+=3){const m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),f.subVectors(r,o),d.subVectors(s,o),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,d=a.normalized,h=new c.constructor(l.length*f);let u=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*f;for(let p=0;p<f;p++)h[m++]=c[u++]}return new Ye(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let f=0,d=c.length;f<d;f++){const h=c[f],u=t(h,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){const u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],d=o[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const su=new Se,go=new Gh,nc=new Yr,ou=new L,ic=new L,sc=new L,oc=new L,Fl=new L,rc=new L,ru=new L,ac=new L;class ue extends ze{constructor(t=new _e,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){rc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const f=a[l],d=o[l];f!==0&&(Fl.fromBufferAttribute(d,t),r?rc.addScaledVector(Fl,f):rc.addScaledVector(Fl.sub(e),f))}e.add(rc)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(o),go.copy(t.ray).recast(t.near),!(nc.containsPoint(go.origin)===!1&&(go.intersectSphere(nc,ou)===null||go.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(su.copy(o).invert(),go.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,go)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,d=o.attributes.normal,h=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const g=h[m],p=r[g.materialIndex],A=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=A,M=_;v<M;v+=3){const y=a.getX(v),w=a.getX(v+1),S=a.getX(v+2);s=cc(this,p,t,i,c,f,d,y,w,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){const A=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=cc(this,r,t,i,c,f,d,A,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=h.length;m<x;m++){const g=h[m],p=r[g.materialIndex],A=Math.max(g.start,u.start),_=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=A,M=_;v<M;v+=3){const y=v,w=v+1,S=v+2;s=cc(this,p,t,i,c,f,d,y,w,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){const A=g,_=g+1,v=g+2;s=cc(this,r,t,i,c,f,d,A,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function l1(n,t,e,i,s,o,r,a){let l;if(t.side===Un?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===no,a),l===null)return null;ac.copy(a),ac.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ac);return c<e.near||c>e.far?null:{distance:c,point:ac.clone(),object:n}}function cc(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,ic),n.getVertexPosition(l,sc),n.getVertexPosition(c,oc);const f=l1(n,t,e,i,ic,sc,oc,ru);if(f){const d=new L;Ei.getBarycoord(ru,ic,sc,oc,d),s&&(f.uv=Ei.getInterpolatedAttribute(s,a,l,c,d,new gt)),o&&(f.uv1=Ei.getInterpolatedAttribute(o,a,l,c,d,new gt)),r&&(f.normal=Ei.getInterpolatedAttribute(r,a,l,c,d,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};Ei.getNormal(ic,sc,oc,h.normal),f.face=h,f.barycoord=d}return f}class Pi extends _e{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],f=[],d=[];let h=0,u=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function m(x,g,p,A,_,v,M,y,w,S,b){const E=v/w,B=M/S,O=v/2,Q=M/2,D=y/2,P=w+1,H=S+1;let G=0,U=0;const N=new L;for(let J=0;J<H;J++){const tt=J*B-Q;for(let at=0;at<P;at++){const _t=at*E-O;N[x]=_t*A,N[g]=tt*_,N[p]=D,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[p]=y>0?1:-1,f.push(N.x,N.y,N.z),d.push(at/w),d.push(1-J/S),G+=1}}for(let J=0;J<S;J++)for(let tt=0;tt<w;tt++){const at=h+tt+P*J,_t=h+tt+P*(J+1),Ft=h+(tt+1)+P*(J+1),Ot=h+(tt+1)+P*J;l.push(at,_t,Ot),l.push(_t,Ft,Ot),U+=6}a.addGroup(u,U,b),u+=U,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Br(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Jn(n){const t={};for(let e=0;e<n.length;e++){const i=Br(n[e]);for(const s in i)t[s]=i[s]}return t}function f1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const u1={clone:Br,merge:Jn};var h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends Wo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=f1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wh extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ks=new L,au=new gt,cu=new gt;class pi extends Wh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,au,cu),e.subVectors(cu,au)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,cr=1;class p1 extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pi(ar,cr,t,e);s.layers=this.layers,this.add(s);const o=new pi(ar,cr,t,e);o.layers=this.layers,this.add(o);const r=new pi(ar,cr,t,e);r.layers=this.layers,this.add(r);const a=new pi(ar,cr,t,e);a.layers=this.layers,this.add(a);const l=new pi(ar,cr,t,e);l.layers=this.layers,this.add(l);const c=new pi(ar,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Yh extends Vn{constructor(t=[],e=Tr,i,s,o,r,a,l,c,f){super(t,e,i,s,o,r,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m1 extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),o=new Wn({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Ts});o.uniforms.tEquirect.value=e;const r=new ue(s,o),a=e.minFilter;return e.minFilter===Bo&&(e.minFilter=wi),new p1(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Ne extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const g1={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class xf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new xf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class x1 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class A1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=q0,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new L;class qc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ki(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),o=Ce(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Af extends Wo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let lr;const ta=new L,fr=new L,ur=new L,hr=new gt,ea=new gt,Xh=new Se,lc=new L,na=new L,fc=new L,lu=new gt,Ol=new gt,fu=new gt;class v1 extends ze{constructor(t=new Af){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new A1(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new qc(i,3,0,!1)),lr.setAttribute("uv",new qc(i,2,3,!1))}this.geometry=lr,this.material=t,this.center=new gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-ur.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;uc(lc.set(-.5,-.5,0),ur,r,fr,s,o),uc(na.set(.5,-.5,0),ur,r,fr,s,o),uc(fc.set(.5,.5,0),ur,r,fr,s,o),lu.set(0,0),Ol.set(1,0),fu.set(1,1);let a=t.ray.intersectTriangle(lc,na,fc,!1,ta);if(a===null&&(uc(na.set(-.5,.5,0),ur,r,fr,s,o),Ol.set(0,1),a=t.ray.intersectTriangle(lc,fc,na,!1,ta),a===null))return;const l=t.ray.origin.distanceTo(ta);l<t.near||l>t.far||e.push({distance:l,point:ta.clone(),uv:Ei.getInterpolation(ta,lc,na,fc,lu,Ol,fu,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function uc(n,t,e,i,s,o){hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ea.x=o*hr.x-s*hr.y,ea.y=s*hr.x+o*hr.y):ea.copy(hr),n.copy(t),n.x+=ea.x,n.y+=ea.y,n.applyMatrix4(Xh)}const hc=new L,uu=new L;class _1 extends ze{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let i=0,s=e.length;i<s;i++){const o=e[i];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);const s=this.levels;let o;for(o=0;o<s.length&&!(e<s[o].distance);o++);return s.splice(o,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){const s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),t<o)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){hc.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(hc);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){hc.setFromMatrixPosition(t.matrixWorld),uu.setFromMatrixPosition(this.matrixWorld);const i=hc.distanceTo(uu)/t.zoom;e[0].object.visible=!0;let s,o;for(s=1,o=e.length;s<o;s++){let r=e[s].distance;if(e[s].object.visible&&(r-=r*e[s].hysteresis),i>=r)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<o;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const i=this.levels;for(let s=0,o=i.length;s<o;s++){const r=i[s];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}class vf extends Vn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=gi,f=gi,d,h){super(null,r,a,l,c,f,s,o,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hu extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const dr=new Se,du=new Se,dc=[],pu=new Qo,b1=new Se,ia=new ue,sa=new Yr;class ol extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),pu.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(pu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,dr),sa.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),t.ray.intersectsSphere(sa)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,dr),du.multiplyMatrices(i,dr),ia.matrixWorld=du,ia.raycast(t,dc);for(let r=0,a=dc.length;r<a;r++){const l=dc[r];l.instanceId=o,l.object=this,e.push(l)}dc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vf(new Float32Array(s*this.count),s,this.count,sl,Ki));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gl=new L,M1=new L,S1=new fe;class _o{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Gl.subVectors(i,e).cross(M1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||S1.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xo=new Yr,y1=new gt(.5,.5),pc=new L;class _f{constructor(t=new _o,e=new _o,i=new _o,s=new _o,o=new _o,r=new _o){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],f=o[4],d=o[5],h=o[6],u=o[7],m=o[8],x=o[9],g=o[10],p=o[11],A=o[12],_=o[13],v=o[14],M=o[15];if(s[0].setComponents(c-r,u-f,p-m,M-A).normalize(),s[1].setComponents(c+r,u+f,p+m,M+A).normalize(),s[2].setComponents(c+a,u+d,p+x,M+_).normalize(),s[3].setComponents(c-a,u-d,p-x,M-_).normalize(),i)s[4].setComponents(l,h,g,v).normalize(),s[5].setComponents(c-l,u-h,p-g,M-v).normalize();else if(s[4].setComponents(c-l,u-h,p-g,M-v).normalize(),e===ji)s[5].setComponents(c+l,u+h,p+g,M+v).normalize();else if(e===Yc)s[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xo)}intersectsSprite(t){xo.center.set(0,0,0);const e=y1.distanceTo(t.center);return xo.radius=.7071067811865476+e,xo.applyMatrix4(t.matrixWorld),this.intersectsSphere(xo)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(pc.x=s.normal.x>0?t.max.x:t.min.x,pc.y=s.normal.y>0?t.max.y:t.min.y,pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bf extends Wo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mu=new Se,J0=new Gh,mc=new Yr,gc=new L;class rl extends ze{constructor(t=new _e,e=new bf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),mc.radius+=o,t.ray.intersectsSphere(mc)===!1)return;mu.copy(s).invert(),J0.copy(t.ray).applyMatrix4(mu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let m=h,x=u;m<x;m++){const g=c.getX(m);gc.fromBufferAttribute(d,g),gu(gc,g,l,s,t,e,this)}}else{const h=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let m=h,x=u;m<x;m++)gc.fromBufferAttribute(d,m),gu(gc,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function gu(n,t,e,i,s,o,r){const a=J0.distanceSqToPoint(n);if(a<e){const l=new L;J0.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ro extends Vn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mf extends Vn{constructor(t,e,i=io,s,o,r,a=gi,l=gi,c,f=wa,d=1){if(f!==wa&&f!==Ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,s,o,r,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qh extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ir extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new L,f=new gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(r[h]/t+1)/2,f.y=(r[h+1]/t+1)/2,l.push(f.x,f.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sn extends _e{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const f=[],d=[],h=[],u=[];let m=0;const x=[],g=i/2;let p=0;A(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function A(){const v=new L,M=new L;let y=0;const w=(e-t)/i;for(let S=0;S<=o;S++){const b=[],E=S/o,B=E*(e-t)+t;for(let O=0;O<=s;O++){const Q=O/s,D=Q*l+a,P=Math.sin(D),H=Math.cos(D);M.x=B*P,M.y=-E*i+g,M.z=B*H,d.push(M.x,M.y,M.z),v.set(P,w,H).normalize(),h.push(v.x,v.y,v.z),u.push(Q,1-E),b.push(m++)}x.push(b)}for(let S=0;S<s;S++)for(let b=0;b<o;b++){const E=x[b][S],B=x[b+1][S],O=x[b+1][S+1],Q=x[b][S+1];(t>0||b!==0)&&(f.push(E,B,Q),y+=3),(e>0||b!==o-1)&&(f.push(B,O,Q),y+=3)}c.addGroup(p,y,0),p+=y}function _(v){const M=m,y=new gt,w=new L;let S=0;const b=v===!0?t:e,E=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*E,0),h.push(0,E,0),u.push(.5,.5),m++;const B=m;for(let O=0;O<=s;O++){const D=O/s*l+a,P=Math.cos(D),H=Math.sin(D);w.x=b*H,w.y=g*E,w.z=b*P,d.push(w.x,w.y,w.z),h.push(0,E,0),y.x=P*.5+.5,y.y=H*.5*E+.5,u.push(y.x,y.y),m++}for(let O=0;O<s;O++){const Q=M+O,D=B+O;v===!0?f.push(D,D+1,Q):f.push(D+1,D,Q),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class so extends sn{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new so(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class al extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),f(),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(o.slice(),3)),this.setAttribute("uv",new Qt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const _=new L,v=new L,M=new L;for(let y=0;y<e.length;y+=3)u(e[y+0],_),u(e[y+1],v),u(e[y+2],M),l(_,v,M,A)}function l(A,_,v,M){const y=M+1,w=[];for(let S=0;S<=y;S++){w[S]=[];const b=A.clone().lerp(v,S/y),E=_.clone().lerp(v,S/y),B=y-S;for(let O=0;O<=B;O++)O===0&&S===y?w[S][O]=b:w[S][O]=b.clone().lerp(E,O/B)}for(let S=0;S<y;S++)for(let b=0;b<2*(y-S)-1;b++){const E=Math.floor(b/2);b%2===0?(h(w[S][E+1]),h(w[S+1][E]),h(w[S][E])):(h(w[S][E+1]),h(w[S+1][E+1]),h(w[S+1][E]))}}function c(A){const _=new L;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(A),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function f(){const A=new L;for(let _=0;_<o.length;_+=3){A.x=o[_+0],A.y=o[_+1],A.z=o[_+2];const v=g(A)/2/Math.PI+.5,M=p(A)/Math.PI+.5;r.push(v,1-M)}m(),d()}function d(){for(let A=0;A<r.length;A+=6){const _=r[A+0],v=r[A+2],M=r[A+4],y=Math.max(_,v,M),w=Math.min(_,v,M);y>.9&&w<.1&&(_<.2&&(r[A+0]+=1),v<.2&&(r[A+2]+=1),M<.2&&(r[A+4]+=1))}}function h(A){o.push(A.x,A.y,A.z)}function u(A,_){const v=A*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){const A=new L,_=new L,v=new L,M=new L,y=new gt,w=new gt,S=new gt;for(let b=0,E=0;b<o.length;b+=9,E+=6){A.set(o[b+0],o[b+1],o[b+2]),_.set(o[b+3],o[b+4],o[b+5]),v.set(o[b+6],o[b+7],o[b+8]),y.set(r[E+0],r[E+1]),w.set(r[E+2],r[E+3]),S.set(r[E+4],r[E+5]),M.copy(A).add(_).add(v).divideScalar(3);const B=g(M);x(y,E+0,A,B),x(w,E+2,_,B),x(S,E+4,v,B)}}function x(A,_,v,M){M<0&&A.x===1&&(r[_]=A.x-1),v.x===0&&v.z===0&&(r[_]=M/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new al(t.vertices,t.indices,t.radius,t.details)}}class os{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const f=i[s],h=i[s+1]-f,u=(r-f)/h;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new gt:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],o=[],r=[],a=new L,l=new Se;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ve(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,m))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ve(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sf extends os{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*f-u*d+this.aX,c=h*d+u*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class E1 extends Sf{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function yf(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,f,d){let h=(r-o)/c-(a-o)/(c+f)+(a-r)/f,u=(a-r)/f-(l-r)/(f+d)+(l-a)/d;h*=f,u*=f,s(r,a,h,u)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const xc=new L,kl=new yf,zl=new yf,Hl=new yf;class ao extends os{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%o]:(xc.subVectors(s[0],s[1]).add(s[0]),c=xc);const d=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?f=s[(a+2)%o]:(xc.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=xc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(f),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),kl.initNonuniformCatmullRom(c.x,d.x,h.x,f.x,m,x,g),zl.initNonuniformCatmullRom(c.y,d.y,h.y,f.y,m,x,g),Hl.initNonuniformCatmullRom(c.z,d.z,h.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,d.x,h.x,f.x,this.tension),zl.initCatmullRom(c.y,d.y,h.y,f.y,this.tension),Hl.initCatmullRom(c.z,d.z,h.z,f.z,this.tension));return i.set(kl.calc(l),zl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xu(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function w1(n,t){const e=1-n;return e*e*t}function T1(n,t){return 2*(1-n)*n*t}function C1(n,t){return n*n*t}function ma(n,t,e,i){return w1(n,t)+T1(n,e)+C1(n,i)}function R1(n,t){const e=1-n;return e*e*e*t}function B1(n,t){const e=1-n;return 3*e*e*n*t}function I1(n,t){return 3*(1-n)*n*n*t}function P1(n,t){return n*n*n*t}function ga(n,t,e,i,s){return R1(n,t)+B1(n,e)+I1(n,i)+P1(n,s)}class Jh extends os{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ga(t,s.x,o.x,r.x,a.x),ga(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class D1 extends os{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(ga(t,s.x,o.x,r.x,a.x),ga(t,s.y,o.y,r.y,a.y),ga(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kh extends os{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class U1 extends os{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends os{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ma(t,s.x,o.x,r.x),ma(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends os{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ma(t,s.x,o.x,r.x),ma(t,s.y,o.y,r.y),ma(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends os{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],f=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(xu(a,l.x,c.x,f.x,d.x),xu(a,l.y,c.y,f.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var Jc=Object.freeze({__proto__:null,ArcCurve:E1,CatmullRomCurve3:ao,CubicBezierCurve:Jh,CubicBezierCurve3:D1,EllipseCurve:Sf,LineCurve:Kh,LineCurve3:U1,QuadraticBezierCurve:jh,QuadraticBezierCurve3:Zh,SplineCurve:$h});class L1 extends os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}}class Au extends L1{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Kh(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new jh(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Jh(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new $h(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new Sf(t,e,i,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class co extends Au{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Au().fromJSON(s))}return this}}function F1(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=td(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(i&&(o=z1(n,t,o,e)),n.length>80*e){a=1/0,l=1/0;let f=-1/0,d=-1/0;for(let h=e;h<s;h+=e){const u=n[h],m=n[h+1];u<a&&(a=u),m<l&&(l=m),u>f&&(f=u),m>d&&(d=m)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return Ba(o,r,e,a,l,c,0),r}function td(n,t,e,i,s){let o;if(s===Z1(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=vu(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=vu(r/i|0,n[r],n[r+1],o);return o&&Pr(o,o.next)&&(Pa(o),o=o.next),o}function Go(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pr(e,e.next)||je(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ba(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Y1(n,i,s,o);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(o?O1(n,i,s,o):N1(n)){t.push(l.i,n.i,c.i),Pa(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=G1(Go(n),t),Ba(n,t,e,i,s,o,2)):r===2&&k1(n,t,e,i,s,o):Ba(Go(n),t,e,i,s,o,1);break}}}function N1(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,f=Math.min(s,o,r),d=Math.min(a,l,c),h=Math.max(s,o,r),u=Math.max(a,l,c);let m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=d&&m.y<=u&&la(s,a,o,l,r,c,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function O1(n,t,e,i){const s=n.prev,o=n,r=n.next;if(je(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,f=s.y,d=o.y,h=r.y,u=Math.min(a,l,c),m=Math.min(f,d,h),x=Math.max(a,l,c),g=Math.max(f,d,h),p=K0(u,m,t,e,i),A=K0(x,g,t,e,i);let _=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=A;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&la(a,f,l,d,c,h,_.x,_.y)&&je(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=u&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&la(a,f,l,d,c,h,v.x,v.y)&&je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==r&&la(a,f,l,d,c,h,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=A;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&la(a,f,l,d,c,h,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function G1(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Pr(i,s)&&nd(i,e,e.next,s)&&Ia(i,s)&&Ia(s,i)&&(t.push(i.i,e.i,s.i),Pa(e),Pa(e.next),e=n=s),e=e.next}while(e!==n);return Go(e)}function k1(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&J1(r,a)){let l=id(r,a);r=Go(r,r.next),l=Go(l,l.next),Ba(r,t,e,i,s,o,0),Ba(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function z1(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=td(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(q1(c))}s.sort(H1);for(let o=0;o<s.length;o++)e=V1(s[o],e);return e}function H1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function V1(n,t){const e=Q1(n,t);if(!e)return t;const i=id(e,n);return Go(i,i.next),Go(e,e.next)}function Q1(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(Pr(n,e))return e;do{if(Pr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>o&&(o=d,r=e.x<e.next.x?e:e.next,d===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let f=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ed(s<c?i:o,s,l,c,s<c?o:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);Ia(e,n)&&(d<f||d===f&&(e.x>r.x||e.x===r.x&&W1(r,e)))&&(r=e,f=d)}e=e.next}while(e!==a);return r}function W1(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function Y1(n,t,e,i){let s=n;do s.z===0&&(s.z=K0(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,X1(s)}function X1(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function K0(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function q1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ed(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function la(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&ed(n,t,e,i,s,o,r,a)}function J1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!K1(n,t)&&(Ia(n,t)&&Ia(t,n)&&j1(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Pr(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pr(n,t){return n.x===t.x&&n.y===t.y}function nd(n,t,e,i){const s=vc(je(n,t,e)),o=vc(je(n,t,i)),r=vc(je(e,i,n)),a=vc(je(e,i,t));return!!(s!==o&&r!==a||s===0&&Ac(n,e,t)||o===0&&Ac(n,i,t)||r===0&&Ac(e,n,i)||a===0&&Ac(e,t,i))}function Ac(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vc(n){return n>0?1:n<0?-1:0}function K1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function j1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function id(n,t){const e=j0(n.i,n.x,n.y),i=j0(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function vu(n,t,e,i){const s=j0(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function j0(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z1(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class $1{static triangulate(t,e,i=2){return F1(t,e,i)}}class Ms{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];_u(t),bu(i,t);let r=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,bu(i,e[l]);const a=$1.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function _u(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class lo extends _e{constructor(t=new co([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:tm;let _,v=!1,M,y,w,S;p&&(_=p.getSpacedPoints(f),v=!0,h=!1,M=p.computeFrenetFrames(f,!1),y=new L,w=new L,S=new L),h||(g=0,u=0,m=0,x=0);const b=a.extractPoints(c);let E=b.shape;const B=b.holes;if(!Ms.isClockWise(E)){E=E.reverse();for(let rt=0,ot=B.length;rt<ot;rt++){const it=B[rt];Ms.isClockWise(it)&&(B[rt]=it.reverse())}}function Q(rt){const it=10000000000000001e-36;let Z=rt[0];for(let Et=1;Et<=rt.length;Et++){const At=Et%rt.length,wt=rt[At],Vt=wt.x-Z.x,$t=wt.y-Z.y,I=Vt*Vt+$t*$t,C=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(Z.x),Math.abs(Z.y)),X=it*C*C;if(I<=X){rt.splice(At,1),Et--;continue}Z=wt}}Q(E),B.forEach(Q);const D=B.length,P=E;for(let rt=0;rt<D;rt++){const ot=B[rt];E=E.concat(ot)}function H(rt,ot,it){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ot,it)}const G=E.length;function U(rt,ot,it){let Z,Et,At;const wt=rt.x-ot.x,Vt=rt.y-ot.y,$t=it.x-rt.x,I=it.y-rt.y,C=wt*wt+Vt*Vt,X=wt*I-Vt*$t;if(Math.abs(X)>Number.EPSILON){const $=Math.sqrt(C),ct=Math.sqrt($t*$t+I*I),K=ot.x-Vt/$,Lt=ot.y+wt/$,xt=it.x-I/ct,Gt=it.y+$t/ct,Nt=((xt-K)*I-(Gt-Lt)*$t)/(wt*I-Vt*$t);Z=K+wt*Nt-rt.x,Et=Lt+Vt*Nt-rt.y;const Mt=Z*Z+Et*Et;if(Mt<=2)return new gt(Z,Et);At=Math.sqrt(Mt/2)}else{let $=!1;wt>Number.EPSILON?$t>Number.EPSILON&&($=!0):wt<-Number.EPSILON?$t<-Number.EPSILON&&($=!0):Math.sign(Vt)===Math.sign(I)&&($=!0),$?(Z=-Vt,Et=wt,At=Math.sqrt(C)):(Z=wt,Et=Vt,At=Math.sqrt(C/2))}return new gt(Z/At,Et/At)}const N=[];for(let rt=0,ot=P.length,it=ot-1,Z=rt+1;rt<ot;rt++,it++,Z++)it===ot&&(it=0),Z===ot&&(Z=0),N[rt]=U(P[rt],P[it],P[Z]);const J=[];let tt,at=N.concat();for(let rt=0,ot=D;rt<ot;rt++){const it=B[rt];tt=[];for(let Z=0,Et=it.length,At=Et-1,wt=Z+1;Z<Et;Z++,At++,wt++)At===Et&&(At=0),wt===Et&&(wt=0),tt[Z]=U(it[Z],it[At],it[wt]);J.push(tt),at=at.concat(tt)}let _t;if(g===0)_t=Ms.triangulateShape(P,B);else{const rt=[],ot=[];for(let it=0;it<g;it++){const Z=it/g,Et=u*Math.cos(Z*Math.PI/2),At=m*Math.sin(Z*Math.PI/2)+x;for(let wt=0,Vt=P.length;wt<Vt;wt++){const $t=H(P[wt],N[wt],At);Rt($t.x,$t.y,-Et),Z===0&&rt.push($t)}for(let wt=0,Vt=D;wt<Vt;wt++){const $t=B[wt];tt=J[wt];const I=[];for(let C=0,X=$t.length;C<X;C++){const $=H($t[C],tt[C],At);Rt($.x,$.y,-Et),Z===0&&I.push($)}Z===0&&ot.push(I)}}_t=Ms.triangulateShape(rt,ot)}const Ft=_t.length,Ot=m+x;for(let rt=0;rt<G;rt++){const ot=h?H(E[rt],at[rt],Ot):E[rt];v?(w.copy(M.normals[0]).multiplyScalar(ot.x),y.copy(M.binormals[0]).multiplyScalar(ot.y),S.copy(_[0]).add(w).add(y),Rt(S.x,S.y,S.z)):Rt(ot.x,ot.y,0)}for(let rt=1;rt<=f;rt++)for(let ot=0;ot<G;ot++){const it=h?H(E[ot],at[ot],Ot):E[ot];v?(w.copy(M.normals[rt]).multiplyScalar(it.x),y.copy(M.binormals[rt]).multiplyScalar(it.y),S.copy(_[rt]).add(w).add(y),Rt(S.x,S.y,S.z)):Rt(it.x,it.y,d/f*rt)}for(let rt=g-1;rt>=0;rt--){const ot=rt/g,it=u*Math.cos(ot*Math.PI/2),Z=m*Math.sin(ot*Math.PI/2)+x;for(let Et=0,At=P.length;Et<At;Et++){const wt=H(P[Et],N[Et],Z);Rt(wt.x,wt.y,d+it)}for(let Et=0,At=B.length;Et<At;Et++){const wt=B[Et];tt=J[Et];for(let Vt=0,$t=wt.length;Vt<$t;Vt++){const I=H(wt[Vt],tt[Vt],Z);v?Rt(I.x,I.y+_[f-1].y,_[f-1].x+it):Rt(I.x,I.y,d+it)}}}j(),st();function j(){const rt=s.length/3;if(h){let ot=0,it=G*ot;for(let Z=0;Z<Ft;Z++){const Et=_t[Z];yt(Et[2]+it,Et[1]+it,Et[0]+it)}ot=f+g*2,it=G*ot;for(let Z=0;Z<Ft;Z++){const Et=_t[Z];yt(Et[0]+it,Et[1]+it,Et[2]+it)}}else{for(let ot=0;ot<Ft;ot++){const it=_t[ot];yt(it[2],it[1],it[0])}for(let ot=0;ot<Ft;ot++){const it=_t[ot];yt(it[0]+G*f,it[1]+G*f,it[2]+G*f)}}i.addGroup(rt,s.length/3-rt,0)}function st(){const rt=s.length/3;let ot=0;St(P,ot),ot+=P.length;for(let it=0,Z=B.length;it<Z;it++){const Et=B[it];St(Et,ot),ot+=Et.length}i.addGroup(rt,s.length/3-rt,1)}function St(rt,ot){let it=rt.length;for(;--it>=0;){const Z=it;let Et=it-1;Et<0&&(Et=rt.length-1);for(let At=0,wt=f+g*2;At<wt;At++){const Vt=G*At,$t=G*(At+1),I=ot+Z+Vt,C=ot+Et+Vt,X=ot+Et+$t,$=ot+Z+$t;Yt(I,C,X,$)}}}function Rt(rt,ot,it){l.push(rt),l.push(ot),l.push(it)}function yt(rt,ot,it){ce(rt),ce(ot),ce(it);const Z=s.length/3,Et=A.generateTopUV(i,s,Z-3,Z-2,Z-1);F(Et[0]),F(Et[1]),F(Et[2])}function Yt(rt,ot,it,Z){ce(rt),ce(ot),ce(Z),ce(ot),ce(it),ce(Z);const Et=s.length/3,At=A.generateSideWallUV(i,s,Et-6,Et-3,Et-2,Et-1);F(At[0]),F(At[1]),F(At[3]),F(At[1]),F(At[2]),F(At[3])}function ce(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function F(rt){o.push(rt.x),o.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return em(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jc[s.type]().fromJSON(s)),new lo(i,t.options)}}const tm={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new gt(o,r),new gt(a,l),new gt(c,f)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],d=t[i*3+2],h=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(a-f)<Math.abs(r-c)?[new gt(r,1-l),new gt(c,1-d),new gt(h,1-m),new gt(x,1-p)]:[new gt(a,1-l),new gt(f,1-d),new gt(u,1-m),new gt(g,1-p)]}};function em(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ef extends al{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ef(t.radius,t.detail)}}class Dr extends _e{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],f=1/e,d=new L,h=new gt,u=new L,m=new L,x=new L;let g=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let A=0;A<=e;A++){const _=i+A*f*s,v=Math.sin(_),M=Math.cos(_);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*v,d.y=t[y].y,d.z=t[y].x*M,r.push(d.x,d.y,d.z),h.x=A/e,h.y=y/(t.length-1),a.push(h.x,h.y);const w=l[3*y+0]*v,S=l[3*y+1],b=l[3*y+0]*M;c.push(w,S,b)}}for(let A=0;A<e;A++)for(let _=0;_<t.length-1;_++){const v=_+A*t.length,M=v,y=v+t.length,w=v+t.length+1,S=v+1;o.push(M,y,S),o.push(w,S,y)}this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.points,t.segments,t.phiStart,t.phiLength)}}class cl extends al{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class ni extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,d=t/a,h=e/l,u=[],m=[],x=[],g=[];for(let p=0;p<f;p++){const A=p*h-r;for(let _=0;_<c;_++){const v=_*d-o;m.push(v,-A,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const _=A+c*p,v=A+c*(p+1),M=A+1+c*(p+1),y=A+1+c*p;u.push(_,v,y),u.push(v,M,y)}this.setIndex(u),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class wf extends _e{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let d=t;const h=(e-t)/s,u=new L,m=new gt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const p=o+g/i*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}d+=h}for(let x=0;x<s;x++){const g=x*(i+1);for(let p=0;p<i;p++){const A=p+g,_=A,v=A+i+1,M=A+i+2,y=A+1;a.push(_,v,y),a.push(v,M,y)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ll extends _e{constructor(t=new co([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(r,2));function c(f){const d=s.length/3,h=f.extractPoints(e);let u=h.shape;const m=h.holes;Ms.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const A=m[g];Ms.isClockWise(A)===!0&&(m[g]=A.reverse())}const x=Ms.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const A=m[g];u=u.concat(A)}for(let g=0,p=u.length;g<p;g++){const A=u[g];s.push(A.x,A.y,0),o.push(0,0,1),r.push(A.x,A.y)}for(let g=0,p=x.length;g<p;g++){const A=x[g],_=A[0]+d,v=A[1]+d,M=A[2]+d;i.push(_,v,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return nm(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new ll(i,t.curveSegments)}}function nm(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ze extends _e{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const f=[],d=new L,h=new L,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const A=[],_=p/i;let v=0;p===0&&r===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const y=M/e;d.x=-t*Math.cos(s+y*o)*Math.sin(r+_*a),d.y=t*Math.cos(r+_*a),d.z=t*Math.sin(s+y*o)*Math.sin(r+_*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(y+v,1-_),A.push(c++)}f.push(A)}for(let p=0;p<i;p++)for(let A=0;A<e;A++){const _=f[p][A+1],v=f[p][A],M=f[p+1][A],y=f[p+1][A+1];(p!==0||r>0)&&u.push(_,v,y),(p!==i-1||l<Math.PI)&&u.push(v,M,y)}this.setIndex(u),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rs extends _e{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],f=new L,d=new L,h=new L;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const x=m/s*o,g=u/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),h.subVectors(d,f).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,A=(s+1)*u+m;r.push(x,g,A),r.push(g,p,A)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yo extends _e{constructor(t=new Zh(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,l=new L,c=new gt;let f=new L;const d=[],h=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function x(){for(let _=0;_<e;_++)g(_);g(o===!1?e:0),A(),p()}function g(_){f=t.getPointAt(_/e,f);const v=r.normals[_],M=r.binormals[_];for(let y=0;y<=s;y++){const w=y/s*Math.PI*2,S=Math.sin(w),b=-Math.cos(w);l.x=b*v.x+S*M.x,l.y=b*v.y+S*M.y,l.z=b*v.z+S*M.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){const M=(s+1)*(_-1)+(v-1),y=(s+1)*_+(v-1),w=(s+1)*_+v,S=(s+1)*(_-1)+v;m.push(M,y,S),m.push(y,w,S)}}function A(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yo(new Jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class We extends Wo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class im extends Wo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sm extends Wo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Tf extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cf extends Tf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vl=new Se,Mu=new L,Su=new L;class sd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=ss,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _f,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yu=new Se,oa=new L,Ql=new L;class om extends sd{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),oa.setFromMatrixPosition(t.matrixWorld),i.position.copy(oa),Ql.copy(i.position),Ql.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,i.coordinateSystem,i.reversedDepth)}}class Wl extends Tf{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rf extends Wh{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rm extends sd{constructor(){super(new Rf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Do extends Tf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new rm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class am extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Eu(n,t,e,i){const s=cm(i);switch(e){case Ih:return n*t;case sl:return n*t/s.components*s.byteLength;case hf:return n*t/s.components*s.byteLength;case Dh:return n*t*2/s.components*s.byteLength;case df:return n*t*2/s.components*s.byteLength;case Ph:return n*t*3/s.components*s.byteLength;case Hi:return n*t*4/s.components*s.byteLength;case pf:return n*t*4/s.components*s.byteLength;case Dc:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case b0:case S0:return Math.max(n,16)*Math.max(t,8)/4;case _0:case M0:return Math.max(n,8)*Math.max(t,8)/2;case y0:case E0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case w0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case T0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case C0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case R0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case B0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case I0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case P0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case D0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case U0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case L0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case F0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case N0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case O0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case G0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case k0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case z0:case H0:case V0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Q0:case W0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Y0:case X0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(n){switch(n){case ss:case Th:return{byteLength:1,components:1};case ya:case Ch:case Qr:return{byteLength:2,components:1};case ff:case uf:return{byteLength:2,components:4};case io:case lf:case Ki:return{byteLength:4,components:1};case Rh:case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:af}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=af);function od(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function lm(n){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const f=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,f);else{d.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<d.length;u++){const m=d[h],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,m=d.length;u<m;u++){const x=d[u];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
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
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e2=`uniform bool receiveShadow;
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
#endif`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a2=`PhysicalMaterial material;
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
#endif`,c2=`struct PhysicalMaterial {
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
}`,l2=`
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
#endif`,f2=`#if defined( RE_IndirectDiffuse )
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
#endif`,u2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v2=`#if defined( USE_POINTS_UV )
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
#endif`,_2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E2=`#ifdef USE_MORPHTARGETS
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
#endif`,w2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P2=`#ifdef USE_NORMALMAP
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
#endif`,D2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,J2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z2=`#ifdef USE_SKINNING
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
#endif`,$2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,xe={alphahash_fragment:fm,alphahash_pars_fragment:um,alphamap_fragment:hm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:Am,batching_vertex:vm,begin_vertex:_m,beginnormal_vertex:bm,bsdfs:Mm,iridescence_fragment:Sm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Bm,color_pars_vertex:Im,color_vertex:Pm,common:Dm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Nm,emissivemap_fragment:Om,emissivemap_pars_fragment:Gm,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Qm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:n2,envmap_vertex:Ym,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Jm,fog_pars_fragment:Km,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:t2,lights_pars_begin:e2,lights_toon_fragment:i2,lights_toon_pars_fragment:s2,lights_phong_fragment:o2,lights_phong_pars_fragment:r2,lights_physical_fragment:a2,lights_physical_pars_fragment:c2,lights_fragment_begin:l2,lights_fragment_maps:f2,lights_fragment_end:u2,logdepthbuf_fragment:h2,logdepthbuf_pars_fragment:d2,logdepthbuf_pars_vertex:p2,logdepthbuf_vertex:m2,map_fragment:g2,map_pars_fragment:x2,map_particle_fragment:A2,map_particle_pars_fragment:v2,metalnessmap_fragment:_2,metalnessmap_pars_fragment:b2,morphinstance_vertex:M2,morphcolor_vertex:S2,morphnormal_vertex:y2,morphtarget_pars_vertex:E2,morphtarget_vertex:w2,normal_fragment_begin:T2,normal_fragment_maps:C2,normal_pars_fragment:R2,normal_pars_vertex:B2,normal_vertex:I2,normalmap_pars_fragment:P2,clearcoat_normal_fragment_begin:D2,clearcoat_normal_fragment_maps:U2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:F2,opaque_fragment:N2,packing:O2,premultiplied_alpha_fragment:G2,project_vertex:k2,dithering_fragment:z2,dithering_pars_fragment:H2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:W2,shadowmap_pars_vertex:Y2,shadowmap_vertex:X2,shadowmask_pars_fragment:q2,skinbase_vertex:J2,skinning_pars_vertex:K2,skinning_vertex:j2,skinnormal_vertex:Z2,specularmap_fragment:$2,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:og,uv_pars_vertex:rg,uv_vertex:ag,worldpos_vertex:cg,background_vert:lg,background_frag:fg,backgroundCube_vert:ug,backgroundCube_frag:hg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:xg,distanceRGBA_frag:Ag,equirect_vert:vg,equirect_frag:_g,linedashed_vert:bg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:yg,meshlambert_vert:Eg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Cg,meshnormal_vert:Rg,meshnormal_frag:Bg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Dg,meshphysical_frag:Ug,meshtoon_vert:Lg,meshtoon_frag:Fg,points_vert:Ng,points_frag:Og,shadow_vert:Gg,shadow_frag:kg,sprite_vert:zg,sprite_frag:Hg},Dt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},qi={basic:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Jn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Jn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Jn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Jn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Jn([Dt.points,Dt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Jn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Jn([Dt.common,Dt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Jn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Jn([Dt.sprite,Dt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Jn([Dt.common,Dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Jn([Dt.lights,Dt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};qi.physical={uniforms:Jn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const _c={r:0,b:0,g:0},Ao=new ri,Vg=new Se;function Qg(n,t,e,i,s,o,r){const a=new Zt(0);let l=o===!0?0:1,c,f,d=null,h=0,u=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1;const M=m(_);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){const M=m(v);M&&(M.isCubeTexture||M.mapping===il)?(f===void 0&&(f=new ue(new Pi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Br(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ao.copy(v.backgroundRotation),Ao.x*=-1,Ao.y*=-1,Ao.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ao.y*=-1,Ao.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Ao)),f.material.toneMapped=we.getTransfer(M.colorSpace)!==Ue,(d!==M||h!==M.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ue(new ni(2,2),new Wn({name:"BackgroundMaterial",uniforms:Br(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=we.getTransfer(M.colorSpace)!==Ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(_c,Qh(n)),i.buffers.color.setClear(_c.r,_c.g,_c.b,v,r)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:A}}function Wg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let o=s,r=!1;function a(E,B,O,Q,D){let P=!1;const H=d(Q,O,B);o!==H&&(o=H,c(o.object)),P=u(E,Q,O,D),P&&m(E,Q,O,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,v(E,B,O,Q),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function d(E,B,O){const Q=O.wireframe===!0;let D=i[E.id];D===void 0&&(D={},i[E.id]=D);let P=D[B.id];P===void 0&&(P={},D[B.id]=P);let H=P[Q];return H===void 0&&(H=h(l()),P[Q]=H),H}function h(E){const B=[],O=[],Q=[];for(let D=0;D<e;D++)B[D]=0,O[D]=0,Q[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:Q,object:E,attributes:{},index:null}}function u(E,B,O,Q){const D=o.attributes,P=B.attributes;let H=0;const G=O.getAttributes();for(const U in G)if(G[U].location>=0){const J=D[U];let tt=P[U];if(tt===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;H++}return o.attributesNum!==H||o.index!==Q}function m(E,B,O,Q){const D={},P=B.attributes;let H=0;const G=O.getAttributes();for(const U in G)if(G[U].location>=0){let J=P[U];J===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(J=E.instanceColor));const tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),D[U]=tt,H++}o.attributes=D,o.attributesNum=H,o.index=Q}function x(){const E=o.newAttributes;for(let B=0,O=E.length;B<O;B++)E[B]=0}function g(E){p(E,0)}function p(E,B){const O=o.newAttributes,Q=o.enabledAttributes,D=o.attributeDivisors;O[E]=1,Q[E]===0&&(n.enableVertexAttribArray(E),Q[E]=1),D[E]!==B&&(n.vertexAttribDivisor(E,B),D[E]=B)}function A(){const E=o.newAttributes,B=o.enabledAttributes;for(let O=0,Q=B.length;O<Q;O++)B[O]!==E[O]&&(n.disableVertexAttribArray(O),B[O]=0)}function _(E,B,O,Q,D,P,H){H===!0?n.vertexAttribIPointer(E,B,O,D,P):n.vertexAttribPointer(E,B,O,Q,D,P)}function v(E,B,O,Q){x();const D=Q.attributes,P=O.getAttributes(),H=B.defaultAttributeValues;for(const G in P){const U=P[G];if(U.location>=0){let N=D[G];if(N===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(N=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(N=E.instanceColor)),N!==void 0){const J=N.normalized,tt=N.itemSize,at=t.get(N);if(at===void 0)continue;const _t=at.buffer,Ft=at.type,Ot=at.bytesPerElement,j=Ft===n.INT||Ft===n.UNSIGNED_INT||N.gpuType===lf;if(N.isInterleavedBufferAttribute){const st=N.data,St=st.stride,Rt=N.offset;if(st.isInstancedInterleavedBuffer){for(let yt=0;yt<U.locationSize;yt++)p(U.location+yt,st.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<U.locationSize;yt++)g(U.location+yt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let yt=0;yt<U.locationSize;yt++)_(U.location+yt,tt/U.locationSize,Ft,J,St*Ot,(Rt+tt/U.locationSize*yt)*Ot,j)}else{if(N.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)p(U.location+st,N.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let st=0;st<U.locationSize;st++)g(U.location+st);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let st=0;st<U.locationSize;st++)_(U.location+st,tt/U.locationSize,Ft,J,tt*Ot,tt/U.locationSize*st*Ot,j)}}else if(H!==void 0){const J=H[G];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(U.location,J);break;case 3:n.vertexAttrib3fv(U.location,J);break;case 4:n.vertexAttrib4fv(U.location,J);break;default:n.vertexAttrib1fv(U.location,J)}}}}A()}function M(){S();for(const E in i){const B=i[E];for(const O in B){const Q=B[O];for(const D in Q)f(Q[D].object),delete Q[D];delete B[O]}delete i[E]}}function y(E){if(i[E.id]===void 0)return;const B=i[E.id];for(const O in B){const Q=B[O];for(const D in Q)f(Q[D].object),delete Q[D];delete B[O]}delete i[E.id]}function w(E){for(const B in i){const O=i[B];if(O[E.id]===void 0)continue;const Q=O[E.id];for(const D in Q)f(Q[D].object),delete Q[D];delete O[E.id]}}function S(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function Yg(n,t,e){let i;function s(c){i=c}function o(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function r(c,f,d){d!==0&&(n.drawArraysInstanced(i,c,f,d),e.update(f,i,d))}function a(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let u=0;for(let m=0;m<d;m++)u+=f[m];e.update(u,i,1)}function l(c,f,d,h){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)r(c[m],f[m],h[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=f[x]*h[x];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xg(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Hi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const S=w===Qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ss&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ki&&!S)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:y}}function qg(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new _o,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const u=d.length!==0||h||i!==0||s;return s=h,i=d.length,u},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||o&&!g)o?f(null):c();else{const A=o?0:i,_=A*4;let v=p.clippingState||null;l.value=v,v=f(m,h,_,u);for(let M=0;M!==_;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,h,u,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=u+x*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=u;_!==x;++_,v+=4)r.copy(d[_]).applyMatrix4(A,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Jg(n){let t=new WeakMap;function e(r,a){return a===x0?r.mapping=Tr:a===A0&&(r.mapping=Cr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===x0||a===A0)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new m1(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Ar=4,wu=[.125,.215,.35,.446,.526,.582],wo=20,Yl=new Rf,Tu=new Zt;let Xl=null,ql=0,Jl=0,Kl=!1;const bo=(1+Math.sqrt(5))/2,pr=1/bo,Cu=[new L(-bo,pr,0),new L(bo,pr,0),new L(-pr,0,bo),new L(pr,0,bo),new L(0,bo,-pr),new L(0,bo,pr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Kg=new L;class Ru{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=Kg}=o;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Qr,format:Hi,colorSpace:Rr,depthBuffer:!1},s=Bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(o)),this._blurMaterial=Zg(o,t,e)}return s}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,i,s,o){const l=new pi(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tu),d.toneMapping=js,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new Qn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),g=new ue(new Pi,x);let p=!1;const A=t.background;A?A.isColor&&(x.color.copy(A),t.background=null,p=!0):(x.color.copy(Tu),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[_],o.y,o.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[_],o.z)):(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[_]));const M=this._cubeSize;bc(s,v*M,_>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=A}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Tr||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ue(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;bc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Yl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Cu[(s-o-1)%Cu.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new ue(this._lodPlanes[s],c),h=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*wo-1),x=o/m,g=isFinite(o)?1+Math.floor(f*x):wo;g>wo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wo}`);const p=[];let A=0;for(let w=0;w<wo;++w){const S=w/x,b=Math.exp(-S*S/2);p.push(b),w===0?A+=b:w<g&&(A+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/A;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=m,h.mipInt.value=_-i;const v=this._sizeLods[s],M=3*v*(s>_-Ar?s-_+Ar:0),y=4*(this._cubeSize-v);bc(e,M,y,3*v,2*v),l.setRenderTarget(e),l.render(d,Yl)}}function jg(n){const t=[],e=[],i=[];let s=n;const o=n-Ar+1+wu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-Ar?l=wu[r-n+Ar-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,m=6,x=3,g=2,p=1,A=new Float32Array(x*m*u),_=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let y=0;y<u;y++){const w=y%3*2/3-1,S=y>2?0:-1,b=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];A.set(b,x*m*y),_.set(h,g*m*y);const E=[y,y,y,y,y,y];v.set(E,p*m*y)}const M=new _e;M.setAttribute("position",new Ye(A,x)),M.setAttribute("uv",new Ye(_,g)),M.setAttribute("faceIndex",new Ye(v,p)),t.push(M),s>Ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bu(n,t,e){const i=new $i(n,t,e);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Zg(n,t,e){const i=new Float32Array(wo),s=new L(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Iu(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bf(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Pu(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Bf(){return`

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
	`}function $g(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===x0||l===A0,f=l===Tr||l===Cr;if(c||f){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ru(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new Ru(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function t3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function e3(n,t,e,i){const s={},o=new WeakMap;function r(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",r),delete s[h.id];const u=o.get(h);u&&(t.remove(u),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const u in h)t.update(h[u],n.ARRAY_BUFFER)}function c(d){const h=[],u=d.index,m=d.attributes.position;let x=0;if(u!==null){const A=u.array;x=u.version;for(let _=0,v=A.length;_<v;_+=3){const M=A[_+0],y=A[_+1],w=A[_+2];h.push(M,y,y,w,w,M)}}else if(m!==void 0){const A=m.array;x=m.version;for(let _=0,v=A.length/3-1;_<v;_+=3){const M=_+0,y=_+1,w=_+2;h.push(M,y,y,w,w,M)}}else return;const g=new(Nh(h)?Vh:Hh)(h,1);g.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,g)}function f(d){const h=o.get(d);if(h){const u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function n3(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function c(h,u,m){m!==0&&(n.drawElementsInstanced(i,u,o,h*r,m),e.update(u,i,m))}function f(h,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(h,u,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/r,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,o,h,0,x,0,m);let p=0;for(let A=0;A<m;A++)p+=u[A]*x[A];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function i3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s3(n,t,e){const i=new WeakMap,s=new Le;function o(r,a,l){const c=r.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let E=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var u=E;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*y*4*d),S=new Oh(w,M,y,d);S.type=Ki,S.needsUpdate=!0;const b=v*4;for(let B=0;B<d;B++){const O=p[B],Q=A[B],D=_[B],P=M*y*4*B;for(let H=0;H<O.count;H++){const G=H*b;m===!0&&(s.fromBufferAttribute(O,H),w[P+G+0]=s.x,w[P+G+1]=s.y,w[P+G+2]=s.z,w[P+G+3]=0),x===!0&&(s.fromBufferAttribute(Q,H),w[P+G+4]=s.x,w[P+G+5]=s.y,w[P+G+6]=s.z,w[P+G+7]=0),g===!0&&(s.fromBufferAttribute(D,H),w[P+G+8]=s.x,w[P+G+9]=s.y,w[P+G+10]=s.z,w[P+G+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new gt(M,y)},i.set(a,h),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function o3(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const rd=new Vn,Du=new Mf(1,1),ad=new Oh,cd=new jp,ld=new Yh,Uu=[],Lu=[],Fu=new Float32Array(16),Nu=new Float32Array(9),Ou=new Float32Array(4);function Xr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Uu[s];if(o===void 0&&(o=new Float32Array(s),Uu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fl(n,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function c3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function l3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function f3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;Ou.set(i),n.uniformMatrix2fv(this.addr,!1,Ou),Sn(e,i)}}function u3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),Sn(e,i)}}function h3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;Fu.set(i),n.uniformMatrix4fv(this.addr,!1,Fu),Sn(e,i)}}function d3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function m3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function g3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function x3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function v3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function _3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function b3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Du.compareFunction=Lh,o=Du):o=rd,e.setTexture2D(t||o,s)}function M3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cd,s)}function S3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ld,s)}function y3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ad,s)}function E3(n){switch(n){case 5126:return r3;case 35664:return a3;case 35665:return c3;case 35666:return l3;case 35674:return f3;case 35675:return u3;case 35676:return h3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return A3;case 36295:return v3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return y3}}function w3(n,t){n.uniform1fv(this.addr,t)}function T3(n,t){const e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function C3(n,t){const e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function R3(n,t){const e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function B3(n,t){const e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function I3(n,t){const e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P3(n,t){const e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D3(n,t){n.uniform1iv(this.addr,t)}function U3(n,t){n.uniform2iv(this.addr,t)}function L3(n,t){n.uniform3iv(this.addr,t)}function F3(n,t){n.uniform4iv(this.addr,t)}function N3(n,t){n.uniform1uiv(this.addr,t)}function O3(n,t){n.uniform2uiv(this.addr,t)}function G3(n,t){n.uniform3uiv(this.addr,t)}function k3(n,t){n.uniform4uiv(this.addr,t)}function z3(n,t,e){const i=this.cache,s=t.length,o=fl(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||rd,o[r])}function H3(n,t,e){const i=this.cache,s=t.length,o=fl(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||cd,o[r])}function V3(n,t,e){const i=this.cache,s=t.length,o=fl(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ld,o[r])}function Q3(n,t,e){const i=this.cache,s=t.length,o=fl(e,s);Mn(i,o)||(n.uniform1iv(this.addr,o),Sn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ad,o[r])}function W3(n){switch(n){case 5126:return w3;case 35664:return T3;case 35665:return C3;case 35666:return R3;case 35674:return B3;case 35675:return I3;case 35676:return P3;case 5124:case 35670:return D3;case 35667:case 35671:return U3;case 35668:case 35672:return L3;case 35669:case 35673:return F3;case 5125:return N3;case 36294:return O3;case 36295:return G3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return z3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return V3;case 36289:case 36303:case 36311:case 36292:return Q3}}class Y3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E3(e.type)}}class X3{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W3(e.type)}}class q3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const jl=/(\w+)(\])?(\[|\.)?/g;function Gu(n,t){n.seq.push(t),n.map[t.id]=t}function J3(n,t,e){const i=n.name,s=i.length;for(jl.lastIndex=0;;){const o=jl.exec(i),r=jl.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Gu(e,c===void 0?new Y3(a,n,t):new X3(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new q3(a),Gu(e,d)),e=d}}}class Nc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);J3(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ku(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const K3=37297;let j3=0;function Z3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const zu=new fe;function $3(n){we._getMatrix(zu,we.workingColorSpace,n);const t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Wc:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Z3(n.getShaderSource(t),a)}else return o}function tx(n,t){const e=$3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ex(n,t){let e;switch(t){case fp:e="Linear";break;case up:e="Reinhard";break;case hp:e="Cineon";break;case Eh:e="ACESFilmic";break;case pp:e="AgX";break;case mp:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mc=new L;function nx(){we.getLuminanceCoefficients(Mc);const n=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function sx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ox(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function fa(n){return n!==""}function Vu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Z0(n){return n.replace(rx,cx)}const ax=new Map;function cx(n,t){let e=xe[t];if(e===void 0){const i=ax.get(t);if(i!==void 0)e=xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Z0(e)}const lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(lx,fx)}function fx(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Yu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ux(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function hx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Cr:t="ENVMAP_TYPE_CUBE";break;case il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function px(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yh:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case lp:t="ENVMAP_BLENDING_ADD";break}return t}function mx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function gx(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=ux(e),c=hx(e),f=dx(e),d=px(e),h=mx(e),u=ix(e),m=sx(o),x=s.createProgram();let g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==js?"#define TONE_MAPPING":"",e.toneMapping!==js?xe.tonemapping_pars_fragment:"",e.toneMapping!==js?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,tx("linearToOutputTexel",e.outputColorSpace),nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),r=Z0(r),r=Vu(r,e),r=Qu(r,e),a=Z0(a),a=Vu(a,e),a=Qu(a,e),r=Wu(r),a=Wu(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=A+g+r,v=A+p+a,M=ku(s,s.VERTEX_SHADER,_),y=ku(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(B){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(x)||"",Q=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(y)||"",P=O.trim(),H=Q.trim(),G=D.trim();let U=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,y);else{const J=Hu(s,M,"vertex"),tt=Hu(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+P+`
`+J+`
`+tt)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(H===""||G==="")&&(N=!1);N&&(B.diagnostics={runnable:U,programLog:P,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(M),s.deleteShader(y),S=new Nc(s,x),b=ox(s,x)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,K3)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=y,this}let xx=0;class Ax{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new vx(t),e.set(t,i)),i}}class vx{constructor(t){this.id=xx++,this.code=t,this.usedTimes=0}}function _x(n,t,e,i,s,o,r){const a=new kh,l=new Ax,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,E,B,O,Q){const D=O.fog,P=Q.geometry,H=b.isMeshStandardMaterial?O.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),U=G&&G.mapping===il?G.image.height:null,N=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=J!==void 0?J.length:0;let at=0;P.morphAttributes.position!==void 0&&(at=1),P.morphAttributes.normal!==void 0&&(at=2),P.morphAttributes.color!==void 0&&(at=3);let _t,Ft,Ot,j;if(N){const de=qi[N];_t=de.vertexShader,Ft=de.fragmentShader}else _t=b.vertexShader,Ft=b.fragmentShader,l.update(b),Ot=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);const st=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Rt=Q.isInstancedMesh===!0,yt=Q.isBatchedMesh===!0,Yt=!!b.map,ce=!!b.matcap,F=!!G,rt=!!b.aoMap,ot=!!b.lightMap,it=!!b.bumpMap,Z=!!b.normalMap,Et=!!b.displacementMap,At=!!b.emissiveMap,wt=!!b.metalnessMap,Vt=!!b.roughnessMap,$t=b.anisotropy>0,I=b.clearcoat>0,C=b.dispersion>0,X=b.iridescence>0,$=b.sheen>0,ct=b.transmission>0,K=$t&&!!b.anisotropyMap,Lt=I&&!!b.clearcoatMap,xt=I&&!!b.clearcoatNormalMap,Gt=I&&!!b.clearcoatRoughnessMap,Nt=X&&!!b.iridescenceMap,Mt=X&&!!b.iridescenceThicknessMap,Bt=$&&!!b.sheenColorMap,te=$&&!!b.sheenRoughnessMap,lt=!!b.specularMap,ht=!!b.specularColorMap,mt=!!b.specularIntensityMap,k=ct&&!!b.transmissionMap,ft=ct&&!!b.thicknessMap,pt=!!b.gradientMap,Tt=!!b.alphaMap,ut=b.alphaTest>0,et=!!b.alphaHash,Ut=!!b.extensions;let Xt=js;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const me={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:Ft,defines:b.defines,customVertexShaderID:Ot,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:yt,batchingColor:yt&&Q._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&Q.instanceColor!==null,instancingMorph:Rt&&Q.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Rr,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:ce,envMap:F,envMapMode:F&&G.mapping,envMapCubeUVHeight:U,aoMap:rt,lightMap:ot,bumpMap:it,normalMap:Z,displacementMap:h&&Et,emissiveMap:At,normalMapObjectSpace:Z&&b.normalMapType===_p,normalMapTangentSpace:Z&&b.normalMapType===Uh,metalnessMap:wt,roughnessMap:Vt,anisotropy:$t,anisotropyMap:K,clearcoat:I,clearcoatMap:Lt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Gt,dispersion:C,iridescence:X,iridescenceMap:Nt,iridescenceThicknessMap:Mt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:te,specularMap:lt,specularColorMap:ht,specularIntensityMap:mt,transmission:ct,transmissionMap:k,thicknessMap:ft,gradientMap:pt,opaque:b.transparent===!1&&b.blending===Po&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ut,alphaHash:et,combine:b.combine,mapUv:Yt&&x(b.map.channel),aoMapUv:rt&&x(b.aoMap.channel),lightMapUv:ot&&x(b.lightMap.channel),bumpMapUv:it&&x(b.bumpMap.channel),normalMapUv:Z&&x(b.normalMap.channel),displacementMapUv:Et&&x(b.displacementMap.channel),emissiveMapUv:At&&x(b.emissiveMap.channel),metalnessMapUv:wt&&x(b.metalnessMap.channel),roughnessMapUv:Vt&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(b.sheenRoughnessMap.channel),specularMapUv:lt&&x(b.specularMap.channel),specularColorMapUv:ht&&x(b.specularColorMap.channel),specularIntensityMapUv:mt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:ft&&x(b.thicknessMap.channel),alphaMapUv:Tt&&x(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Z||$t),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!P.attributes.uv&&(Yt||Tt),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:Q.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:at,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zn,flipSided:b.side===Un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const B in b.defines)E.push(B),E.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(A(E,b),_(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function A(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function _(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const E=m[b.type];let B;if(E){const O=qi[E];B=u1.clone(O.uniforms)}else B=b.uniforms;return B}function M(b,E){let B;for(let O=0,Q=f.length;O<Q;O++){const D=f[O];if(D.cacheKey===E){B=D,++B.usedTimes;break}}return B===void 0&&(B=new gx(n,E,b,o),f.push(B)),B}function y(b){if(--b.usedTimes===0){const E=f.indexOf(b);f[E]=f[f.length-1],f.pop(),b.destroy()}}function w(b){l.remove(b)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:f,dispose:S}}function bx(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qu(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(d,h,u,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,h,u,m,x,g){const p=r(d,h,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,h,u,m,x,g){const p=r(d,h,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||Mx),i.length>1&&i.sort(h||Xu),s.length>1&&s.sort(h||Xu)}function f(){for(let d=t,h=n.length;d<h;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:f,sort:c}}function Sx(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new qu,n.set(i,[r])):s>=o.length?(r=new qu,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function yx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Ex(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let wx=0;function Tx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cx(n){const t=new yx,e=Ex(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,o=new Se,r=new Se;function a(c){let f=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,A=0,_=0,v=0,M=0,y=0,w=0;c.sort(Tx);for(let b=0,E=c.length;b<E;b++){const B=c[b],O=B.color,Q=B.intensity,D=B.distance,P=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=O.r*Q,d+=O.g*Q,h+=O.b*Q;else if(B.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(B.sh.coefficients[H],Q);w++}else if(B.isDirectionalLight){const H=t.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const G=B.shadow,U=e.get(B);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.directionalShadow[u]=U,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=B.shadow.matrix,A++}i.directional[u]=H,u++}else if(B.isSpotLight){const H=t.get(B);H.position.setFromMatrixPosition(B.matrixWorld),H.color.copy(O).multiplyScalar(Q),H.distance=D,H.coneCos=Math.cos(B.angle),H.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),H.decay=B.decay,i.spot[x]=H;const G=B.shadow;if(B.map&&(i.spotLightMap[M]=B.map,M++,G.updateMatrices(B),B.castShadow&&y++),i.spotLightMatrix[x]=G.matrix,B.castShadow){const U=e.get(B);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=P,v++}x++}else if(B.isRectAreaLight){const H=t.get(B);H.color.copy(O).multiplyScalar(Q),H.halfWidth.set(B.width*.5,0,0),H.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=H,g++}else if(B.isPointLight){const H=t.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),H.distance=B.distance,H.decay=B.decay,B.castShadow){const G=B.shadow,U=e.get(B);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=B.shadow.matrix,_++}i.point[m]=H,m++}else if(B.isHemisphereLight){const H=t.get(B);H.skyColor.copy(B.color).multiplyScalar(Q),H.groundColor.copy(B.groundColor).multiplyScalar(Q),i.hemi[p]=H,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const S=i.hash;(S.directionalLength!==u||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==A||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==M||S.numLightProbes!==w)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+M-y,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,S.directionalLength=u,S.pointLength=m,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=A,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=M,S.numLightProbes=w,i.version=wx++)}function l(c,f){let d=0,h=0,u=0,m=0,x=0;const g=f.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const _=c[p];if(_.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isSpotLight){const v=i.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(_.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(_.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ju(n){const t=new Cx(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function o(f){e.push(f)}function r(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Rx(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Ju(n),t.set(s,[a])):o>=r.length?(a=new Ju(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Px(n,t,e){let i=new _f;const s=new gt,o=new gt,r=new Le,a=new im({depthPacking:vp}),l=new sm,c={},f=e.maxTextureSize,d={[no]:Un,[Un]:no,[Zn]:Zn},h=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Bx,fragmentShader:Ix}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ue(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let p=this.type;this.render=function(y,w,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Q=p!==ds&&this.type===ds,D=p===ds&&this.type!==ds;for(let P=0,H=y.length;P<H;P++){const G=y[P],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const N=U.getFrameExtents();if(s.multiply(N),o.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/N.x),s.x=o.x*N.x,U.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/N.y),s.y=o.y*N.y,U.mapSize.y=o.y)),U.map===null||Q===!0||D===!0){const tt=this.type!==ds?{minFilter:gi,magFilter:gi}:{};U.map!==null&&U.map.dispose(),U.map=new $i(s.x,s.y,tt),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const J=U.getViewportCount();for(let tt=0;tt<J;tt++){const at=U.getViewport(tt);r.set(o.x*at.x,o.y*at.y,o.x*at.z,o.y*at.w),O.viewport(r),U.updateMatrices(G,tt),i=U.getFrustum(),v(w,S,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===ds&&A(U,S),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,E,B)};function A(y,w){const S=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new $i(s.x,s.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,S,h,x,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,S,u,x,null)}function _(y,w,S,b){let E=null;const B=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(B!==void 0)E=B;else if(E=S.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const O=E.uuid,Q=w.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let P=D[Q];P===void 0&&(P=E.clone(),D[Q]=P,w.addEventListener("dispose",M)),E=P}if(E.visible=w.visible,E.wireframe=w.wireframe,b===ds?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:d[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=n.properties.get(E);O.light=S}return E}function v(y,w,S,b,E){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===ds)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);const Q=t.update(y),D=y.material;if(Array.isArray(D)){const P=Q.groups;for(let H=0,G=P.length;H<G;H++){const U=P[H],N=D[U.materialIndex];if(N&&N.visible){const J=_(y,N,b,E);y.onBeforeShadow(n,y,w,S,Q,J,U),n.renderBufferDirect(S,null,Q,J,y,U),y.onAfterShadow(n,y,w,S,Q,J,U)}}}else if(D.visible){const P=_(y,D,b,E);y.onBeforeShadow(n,y,w,S,Q,P,null),n.renderBufferDirect(S,null,Q,P,y,null),y.onAfterShadow(n,y,w,S,Q,P,null)}}const O=y.children;for(let Q=0,D=O.length;Q<D;Q++)v(O[Q],w,S,b,E)}function M(y){y.target.removeEventListener("dispose",M);for(const S in c){const b=c[S],E=y.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Dx={[f0]:u0,[h0]:m0,[d0]:g0,[wr]:p0,[u0]:f0,[m0]:h0,[g0]:d0,[p0]:wr};function Ux(n,t){function e(){let k=!1;const ft=new Le;let pt=null;const Tt=new Le(0,0,0,0);return{setMask:function(ut){pt!==ut&&!k&&(n.colorMask(ut,ut,ut,ut),pt=ut)},setLocked:function(ut){k=ut},setClear:function(ut,et,Ut,Xt,me){me===!0&&(ut*=Xt,et*=Xt,Ut*=Xt),ft.set(ut,et,Ut,Xt),Tt.equals(ft)===!1&&(n.clearColor(ut,et,Ut,Xt),Tt.copy(ft))},reset:function(){k=!1,pt=null,Tt.set(-1,0,0,0)}}}function i(){let k=!1,ft=!1,pt=null,Tt=null,ut=null;return{setReversed:function(et){if(ft!==et){const Ut=t.get("EXT_clip_control");et?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ft=et;const Xt=ut;ut=null,this.setClear(Xt)}},getReversed:function(){return ft},setTest:function(et){et?st(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(et){pt!==et&&!k&&(n.depthMask(et),pt=et)},setFunc:function(et){if(ft&&(et=Dx[et]),Tt!==et){switch(et){case f0:n.depthFunc(n.NEVER);break;case u0:n.depthFunc(n.ALWAYS);break;case h0:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case d0:n.depthFunc(n.EQUAL);break;case p0:n.depthFunc(n.GEQUAL);break;case m0:n.depthFunc(n.GREATER);break;case g0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=et}},setLocked:function(et){k=et},setClear:function(et){ut!==et&&(ft&&(et=1-et),n.clearDepth(et),ut=et)},reset:function(){k=!1,pt=null,Tt=null,ut=null,ft=!1}}}function s(){let k=!1,ft=null,pt=null,Tt=null,ut=null,et=null,Ut=null,Xt=null,me=null;return{setTest:function(de){k||(de?st(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(de){ft!==de&&!k&&(n.stencilMask(de),ft=de)},setFunc:function(de,on,Be){(pt!==de||Tt!==on||ut!==Be)&&(n.stencilFunc(de,on,Be),pt=de,Tt=on,ut=Be)},setOp:function(de,on,Be){(et!==de||Ut!==on||Xt!==Be)&&(n.stencilOp(de,on,Be),et=de,Ut=on,Xt=Be)},setLocked:function(de){k=de},setClear:function(de){me!==de&&(n.clearStencil(de),me=de)},reset:function(){k=!1,ft=null,pt=null,Tt=null,ut=null,et=null,Ut=null,Xt=null,me=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,A=null,_=null,v=null,M=null,y=null,w=new Zt(0,0,0),S=0,b=!1,E=null,B=null,O=null,Q=null,D=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=G>=2);let N=null,J={};const tt=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),_t=new Le().fromArray(tt),Ft=new Le().fromArray(at);function Ot(k,ft,pt,Tt){const ut=new Uint8Array(4),et=n.createTexture();n.bindTexture(k,et),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<pt;Ut++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(ft+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return et}const j={};j[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),st(n.DEPTH_TEST),r.setFunc(wr),it(!1),Z(kf),st(n.CULL_FACE),rt(Ts);function st(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function St(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Rt(k,ft){return d[k]!==ft?(n.bindFramebuffer(k,ft),d[k]=ft,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ft),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function yt(k,ft){let pt=u,Tt=!1;if(k){pt=h.get(ft),pt===void 0&&(pt=[],h.set(ft,pt));const ut=k.textures;if(pt.length!==ut.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ut=ut.length;et<Ut;et++)pt[et]=n.COLOR_ATTACHMENT0+et;pt.length=ut.length,Tt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(pt)}function Yt(k){return m!==k?(n.useProgram(k),m=k,!0):!1}const ce={[Eo]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};ce[Xd]=n.MIN,ce[qd]=n.MAX;const F={[Jd]:n.ZERO,[Kd]:n.ONE,[jd]:n.SRC_COLOR,[c0]:n.SRC_ALPHA,[ip]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[$d]:n.DST_ALPHA,[Zd]:n.ONE_MINUS_SRC_COLOR,[l0]:n.ONE_MINUS_SRC_ALPHA,[np]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[ap]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(k,ft,pt,Tt,ut,et,Ut,Xt,me,de){if(k===Ts){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(st(n.BLEND),x=!0),k!==Qd){if(k!==g||de!==b){if((p!==Eo||v!==Eo)&&(n.blendEquation(n.FUNC_ADD),p=Eo,v=Eo),de)switch(k){case Po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,_=null,M=null,y=null,w.set(0,0,0),S=0,g=k,b=de}return}ut=ut||ft,et=et||pt,Ut=Ut||Tt,(ft!==p||ut!==v)&&(n.blendEquationSeparate(ce[ft],ce[ut]),p=ft,v=ut),(pt!==A||Tt!==_||et!==M||Ut!==y)&&(n.blendFuncSeparate(F[pt],F[Tt],F[et],F[Ut]),A=pt,_=Tt,M=et,y=Ut),(Xt.equals(w)===!1||me!==S)&&(n.blendColor(Xt.r,Xt.g,Xt.b,me),w.copy(Xt),S=me),g=k,b=!1}function ot(k,ft){k.side===Zn?St(n.CULL_FACE):st(n.CULL_FACE);let pt=k.side===Un;ft&&(pt=!pt),it(pt),k.blending===Po&&k.transparent===!1?rt(Ts):rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),o.setMask(k.colorWrite);const Tt=k.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),At(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(k){E!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),E=k)}function Z(k){k!==zd?(st(n.CULL_FACE),k!==B&&(k===kf?n.cullFace(n.BACK):k===Hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),B=k}function Et(k){k!==O&&(H&&n.lineWidth(k),O=k)}function At(k,ft,pt){k?(st(n.POLYGON_OFFSET_FILL),(Q!==ft||D!==pt)&&(n.polygonOffset(ft,pt),Q=ft,D=pt)):St(n.POLYGON_OFFSET_FILL)}function wt(k){k?st(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Vt(k){k===void 0&&(k=n.TEXTURE0+P-1),N!==k&&(n.activeTexture(k),N=k)}function $t(k,ft,pt){pt===void 0&&(N===null?pt=n.TEXTURE0+P-1:pt=N);let Tt=J[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},J[pt]=Tt),(Tt.type!==k||Tt.texture!==ft)&&(N!==pt&&(n.activeTexture(pt),N=pt),n.bindTexture(k,ft||j[k]),Tt.type=k,Tt.texture=ft)}function I(){const k=J[N];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(k){_t.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),_t.copy(k))}function te(k){Ft.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Ft.copy(k))}function lt(k,ft){let pt=c.get(ft);pt===void 0&&(pt=new WeakMap,c.set(ft,pt));let Tt=pt.get(k);Tt===void 0&&(Tt=n.getUniformBlockIndex(ft,k.name),pt.set(k,Tt))}function ht(k,ft){const Tt=c.get(ft).get(k);l.get(ft)!==Tt&&(n.uniformBlockBinding(ft,Tt,k.__bindingPointIndex),l.set(ft,Tt))}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},N=null,J={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,A=null,_=null,v=null,M=null,y=null,w=new Zt(0,0,0),S=0,b=!1,E=null,B=null,O=null,Q=null,D=null,_t.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:st,disable:St,bindFramebuffer:Rt,drawBuffers:yt,useProgram:Yt,setBlending:rt,setMaterial:ot,setFlipSided:it,setCullFace:Z,setLineWidth:Et,setPolygonOffset:At,setScissorTest:wt,activeTexture:Vt,bindTexture:$t,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Nt,texImage3D:Mt,updateUBOMapping:lt,uniformBlockBinding:ht,texStorage2D:xt,texStorage3D:Gt,texSubImage2D:$,texSubImage3D:ct,compressedTexSubImage2D:K,compressedTexSubImage3D:Lt,scissor:Bt,viewport:te,reset:mt}}function Lx(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,f=new WeakMap;let d;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,C){return u?new OffscreenCanvas(I,C):Xc("canvas")}function x(I,C,X){let $=1;const ct=$t(I);if((ct.width>X||ct.height>X)&&($=X/Math.max(ct.width,ct.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const K=Math.floor($*ct.width),Lt=Math.floor($*ct.height);d===void 0&&(d=m(K,Lt));const xt=C?m(K,Lt):d;return xt.width=K,xt.height=Lt,xt.getContext("2d").drawImage(I,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+K+"x"+Lt+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,C,X,$,ct=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=C;if(C===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),C===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){const Lt=ct?Wc:we.getTransfer($);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Lt===Ue?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(I,C){let X;return I?C===null||C===io||C===Ea?X=n.DEPTH24_STENCIL8:C===Ki?X=n.DEPTH32F_STENCIL8:C===ya&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===io||C===Ea?X=n.DEPTH_COMPONENT24:C===Ki?X=n.DEPTH_COMPONENT32F:C===ya&&(X=n.DEPTH_COMPONENT16),X}function M(I,C){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==gi&&I.minFilter!==wi?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function y(I){const C=I.target;C.removeEventListener("dispose",y),S(C),C.isVideoTexture&&f.delete(C)}function w(I){const C=I.target;C.removeEventListener("dispose",w),E(C)}function S(I){const C=i.get(I);if(C.__webglInit===void 0)return;const X=I.source,$=h.get(X);if($){const ct=$[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(I),Object.keys($).length===0&&h.delete(X)}i.remove(I)}function b(I){const C=i.get(I);n.deleteTexture(C.__webglTexture);const X=I.source,$=h.get(X);delete $[C.__cacheKey],r.memory.textures--}function E(I){const C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let ct=0;ct<C.__webglFramebuffer[$].length;ct++)n.deleteFramebuffer(C.__webglFramebuffer[$][ct]);else n.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)n.deleteFramebuffer(C.__webglFramebuffer[$]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=I.textures;for(let $=0,ct=X.length;$<ct;$++){const K=i.get(X[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),r.memory.textures--),i.remove(X[$])}i.remove(I)}let B=0;function O(){B=0}function Q(){const I=B;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function D(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function P(I,C){const X=i.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){const $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,I,C);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function H(I,C){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){j(X,I,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function G(I,C){const X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){j(X,I,C);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function U(I,C){const X=i.get(I);if(I.version>0&&X.__version!==I.version){st(X,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}const N={[Oo]:n.REPEAT,[Ro]:n.CLAMP_TO_EDGE,[v0]:n.MIRRORED_REPEAT},J={[gi]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[Ya]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[Bo]:n.LINEAR_MIPMAP_LINEAR},tt={[bp]:n.NEVER,[Tp]:n.ALWAYS,[Mp]:n.LESS,[Lh]:n.LEQUAL,[Sp]:n.EQUAL,[wp]:n.GEQUAL,[yp]:n.GREATER,[Ep]:n.NOTEQUAL};function at(I,C){if(C.type===Ki&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===wi||C.magFilter===gl||C.magFilter===Ya||C.magFilter===Bo||C.minFilter===wi||C.minFilter===gl||C.minFilter===Ya||C.minFilter===Bo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,N[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,N[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,N[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,J[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,J[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gi||C.minFilter!==Ya&&C.minFilter!==Bo||C.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function _t(I,C){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",y));const $=C.source;let ct=h.get($);ct===void 0&&(ct={},h.set($,ct));const K=D(C);if(K!==I.__cacheKey){ct[K]===void 0&&(ct[K]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),ct[K].usedTimes++;const Lt=ct[I.__cacheKey];Lt!==void 0&&(ct[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(C)),I.__cacheKey=K,I.__webglTexture=ct[K].texture}return X}function Ft(I,C,X){return Math.floor(Math.floor(I/X)/C)}function Ot(I,C,X,$){const K=I.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,$,C.data);else{K.sort((Mt,Bt)=>Mt.start-Bt.start);let Lt=0;for(let Mt=1;Mt<K.length;Mt++){const Bt=K[Lt],te=K[Mt],lt=Bt.start+Bt.count,ht=Ft(te.start,C.width,4),mt=Ft(Bt.start,C.width,4);te.start<=lt+1&&ht===mt&&Ft(te.start+te.count-1,C.width,4)===ht?Bt.count=Math.max(Bt.count,te.start+te.count-Bt.start):(++Lt,K[Lt]=te)}K.length=Lt+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Mt=0,Bt=K.length;Mt<Bt;Mt++){const te=K[Mt],lt=Math.floor(te.start/4),ht=Math.ceil(te.count/4),mt=lt%C.width,k=Math.floor(lt/C.width),ft=ht,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,mt,k,ft,pt,X,$,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function j(I,C,X){let $=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&($=n.TEXTURE_3D);const ct=_t(I,C),K=C.source;e.bindTexture($,I.__webglTexture,n.TEXTURE0+X);const Lt=i.get(K);if(K.version!==Lt.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);const xt=we.getPrimaries(we.workingColorSpace),Gt=C.colorSpace===Xs?null:we.getPrimaries(C.colorSpace),Nt=C.colorSpace===Xs||xt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Mt=x(C.image,!1,s.maxTextureSize);Mt=Vt(C,Mt);const Bt=o.convert(C.format,C.colorSpace),te=o.convert(C.type);let lt=_(C.internalFormat,Bt,te,C.colorSpace,C.isVideoTexture);at($,C);let ht;const mt=C.mipmaps,k=C.isVideoTexture!==!0,ft=Lt.__version===void 0||ct===!0,pt=K.dataReady,Tt=M(C,Mt);if(C.isDepthTexture)lt=v(C.format===Ta,C.type),ft&&(k?e.texStorage2D(n.TEXTURE_2D,1,lt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,lt,Mt.width,Mt.height,0,Bt,te,null));else if(C.isDataTexture)if(mt.length>0){k&&ft&&e.texStorage2D(n.TEXTURE_2D,Tt,lt,mt[0].width,mt[0].height);for(let ut=0,et=mt.length;ut<et;ut++)ht=mt[ut],k?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,ht.width,ht.height,Bt,te,ht.data):e.texImage2D(n.TEXTURE_2D,ut,lt,ht.width,ht.height,0,Bt,te,ht.data);C.generateMipmaps=!1}else k?(ft&&e.texStorage2D(n.TEXTURE_2D,Tt,lt,Mt.width,Mt.height),pt&&Ot(C,Mt,Bt,te)):e.texImage2D(n.TEXTURE_2D,0,lt,Mt.width,Mt.height,0,Bt,te,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){k&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,lt,mt[0].width,mt[0].height,Mt.depth);for(let ut=0,et=mt.length;ut<et;ut++)if(ht=mt[ut],C.format!==Hi)if(Bt!==null)if(k){if(pt)if(C.layerUpdates.size>0){const Ut=Eu(ht.width,ht.height,C.format,C.type);for(const Xt of C.layerUpdates){const me=ht.data.subarray(Xt*Ut/ht.data.BYTES_PER_ELEMENT,(Xt+1)*Ut/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Xt,ht.width,ht.height,1,Bt,me)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,ht.width,ht.height,Mt.depth,Bt,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,lt,ht.width,ht.height,Mt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,ht.width,ht.height,Mt.depth,Bt,te,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,lt,ht.width,ht.height,Mt.depth,0,Bt,te,ht.data)}else{k&&ft&&e.texStorage2D(n.TEXTURE_2D,Tt,lt,mt[0].width,mt[0].height);for(let ut=0,et=mt.length;ut<et;ut++)ht=mt[ut],C.format!==Hi?Bt!==null?k?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,ht.width,ht.height,Bt,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,lt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,ht.width,ht.height,Bt,te,ht.data):e.texImage2D(n.TEXTURE_2D,ut,lt,ht.width,ht.height,0,Bt,te,ht.data)}else if(C.isDataArrayTexture)if(k){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,lt,Mt.width,Mt.height,Mt.depth),pt)if(C.layerUpdates.size>0){const ut=Eu(Mt.width,Mt.height,C.format,C.type);for(const et of C.layerUpdates){const Ut=Mt.data.subarray(et*ut/Mt.data.BYTES_PER_ELEMENT,(et+1)*ut/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,Mt.width,Mt.height,1,Bt,te,Ut)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Bt,te,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,Mt.width,Mt.height,Mt.depth,0,Bt,te,Mt.data);else if(C.isData3DTexture)k?(ft&&e.texStorage3D(n.TEXTURE_3D,Tt,lt,Mt.width,Mt.height,Mt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Bt,te,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,lt,Mt.width,Mt.height,Mt.depth,0,Bt,te,Mt.data);else if(C.isFramebufferTexture){if(ft)if(k)e.texStorage2D(n.TEXTURE_2D,Tt,lt,Mt.width,Mt.height);else{let ut=Mt.width,et=Mt.height;for(let Ut=0;Ut<Tt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,lt,ut,et,0,Bt,te,null),ut>>=1,et>>=1}}else if(mt.length>0){if(k&&ft){const ut=$t(mt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,lt,ut.width,ut.height)}for(let ut=0,et=mt.length;ut<et;ut++)ht=mt[ut],k?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Bt,te,ht):e.texImage2D(n.TEXTURE_2D,ut,lt,Bt,te,ht);C.generateMipmaps=!1}else if(k){if(ft){const ut=$t(Mt);e.texStorage2D(n.TEXTURE_2D,Tt,lt,ut.width,ut.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,te,Mt)}else e.texImage2D(n.TEXTURE_2D,0,lt,Bt,te,Mt);g(C)&&p($),Lt.__version=K.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function st(I,C,X){if(C.image.length!==6)return;const $=_t(I,C),ct=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+X);const K=i.get(ct);if(ct.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+X);const Lt=we.getPrimaries(we.workingColorSpace),xt=C.colorSpace===Xs?null:we.getPrimaries(C.colorSpace),Gt=C.colorSpace===Xs||Lt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const Nt=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,Bt=[];for(let et=0;et<6;et++)!Nt&&!Mt?Bt[et]=x(C.image[et],!0,s.maxCubemapSize):Bt[et]=Mt?C.image[et].image:C.image[et],Bt[et]=Vt(C,Bt[et]);const te=Bt[0],lt=o.convert(C.format,C.colorSpace),ht=o.convert(C.type),mt=_(C.internalFormat,lt,ht,C.colorSpace),k=C.isVideoTexture!==!0,ft=K.__version===void 0||$===!0,pt=ct.dataReady;let Tt=M(C,te);at(n.TEXTURE_CUBE_MAP,C);let ut;if(Nt){k&&ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,mt,te.width,te.height);for(let et=0;et<6;et++){ut=Bt[et].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const Xt=ut[Ut];C.format!==Hi?lt!==null?k?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,Xt.width,Xt.height,lt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,mt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,0,0,Xt.width,Xt.height,lt,ht,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut,mt,Xt.width,Xt.height,0,lt,ht,Xt.data)}}}else{if(ut=C.mipmaps,k&&ft){ut.length>0&&Tt++;const et=$t(Bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,mt,et.width,et.height)}for(let et=0;et<6;et++)if(Mt){k?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt[et].width,Bt[et].height,lt,ht,Bt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,mt,Bt[et].width,Bt[et].height,0,lt,ht,Bt[et].data);for(let Ut=0;Ut<ut.length;Ut++){const me=ut[Ut].image[et].image;k?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,me.width,me.height,lt,ht,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,mt,me.width,me.height,0,lt,ht,me.data)}}else{k?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,lt,ht,Bt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,mt,lt,ht,Bt[et]);for(let Ut=0;Ut<ut.length;Ut++){const Xt=ut[Ut];k?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,0,0,lt,ht,Xt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut+1,mt,lt,ht,Xt.image[et])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),K.__version=ct.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function St(I,C,X,$,ct,K){const Lt=o.convert(X.format,X.colorSpace),xt=o.convert(X.type),Gt=_(X.internalFormat,Lt,xt,X.colorSpace),Nt=i.get(C),Mt=i.get(X);if(Mt.__renderTarget=C,!Nt.__hasExternalTextures){const Bt=Math.max(1,C.width>>K),te=Math.max(1,C.height>>K);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,K,Gt,Bt,te,C.depth,0,Lt,xt,null):e.texImage2D(ct,K,Gt,Bt,te,0,Lt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),At(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ct,Mt.__webglTexture,0,Et(C)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ct,Mt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(I,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){const $=C.depthTexture,ct=$&&$.isDepthTexture?$.type:null,K=v(C.stencilBuffer,ct),Lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=Et(C);At(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,K,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,I)}else{const $=C.textures;for(let ct=0;ct<$.length;ct++){const K=$[ct],Lt=o.convert(K.format,K.colorSpace),xt=o.convert(K.type),Gt=_(K.internalFormat,Lt,xt,K.colorSpace),Nt=Et(C);X&&At(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Gt,C.width,C.height):At(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Gt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(C.depthTexture);$.__renderTarget=C,(!$.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);const ct=$.__webglTexture,K=Et(C);if(C.depthTexture.format===wa)At(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(C.depthTexture.format===Ta)At(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Yt(I){const C=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const $=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),$){const ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,$.removeEventListener("dispose",ct)};$.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=$}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const $=I.texture.mipmaps;$&&$.length>0?yt(C.__webglFramebuffer[0],I):yt(C.__webglFramebuffer,I)}else if(X){C.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[$]),C.__webglDepthbuffer[$]===void 0)C.__webglDepthbuffer[$]=n.createRenderbuffer(),Rt(C.__webglDepthbuffer[$],I,!1);else{const ct=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,K)}}else{const $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Rt(C.__webglDepthbuffer,I,!1);else{const ct=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(I,C,X){const $=i.get(I);C!==void 0&&St($.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Yt(I)}function F(I){const C=I.texture,X=i.get(I),$=i.get(C);I.addEventListener("dispose",w);const ct=I.textures,K=I.isWebGLCubeRenderTarget===!0,Lt=ct.length>1;if(Lt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=C.version,r.memory.textures++),K){X.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[xt]=[];for(let Gt=0;Gt<C.mipmaps.length;Gt++)X.__webglFramebuffer[xt][Gt]=n.createFramebuffer()}else X.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)X.__webglFramebuffer[xt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let xt=0,Gt=ct.length;xt<Gt;xt++){const Nt=i.get(ct[xt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&At(I)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){const Gt=ct[xt];X.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);const Nt=o.convert(Gt.format,Gt.colorSpace),Mt=o.convert(Gt.type),Bt=_(Gt.internalFormat,Nt,Mt,Gt.colorSpace,I.isXRRenderTarget===!0),te=Et(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Bt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),at(n.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Gt=0;Gt<C.mipmaps.length;Gt++)St(X.__webglFramebuffer[xt][Gt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt);else St(X.__webglFramebuffer[xt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let xt=0,Gt=ct.length;xt<Gt;xt++){const Nt=ct[xt],Mt=i.get(Nt);let Bt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Bt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Bt,Mt.__webglTexture),at(Bt,Nt),St(X.__webglFramebuffer,I,Nt,n.COLOR_ATTACHMENT0+xt,Bt,0),g(Nt)&&p(Bt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,$.__webglTexture),at(xt,C),C.mipmaps&&C.mipmaps.length>0)for(let Gt=0;Gt<C.mipmaps.length;Gt++)St(X.__webglFramebuffer[Gt],I,C,n.COLOR_ATTACHMENT0,xt,Gt);else St(X.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,xt,0);g(C)&&p(xt),e.unbindTexture()}I.depthBuffer&&Yt(I)}function rt(I){const C=I.textures;for(let X=0,$=C.length;X<$;X++){const ct=C[X];if(g(ct)){const K=A(I),Lt=i.get(ct).__webglTexture;e.bindTexture(K,Lt),p(K),e.unbindTexture()}}}const ot=[],it=[];function Z(I){if(I.samples>0){if(At(I)===!1){const C=I.textures,X=I.width,$=I.height;let ct=n.COLOR_BUFFER_BIT;const K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(I),xt=C.length>1;if(xt)for(let Nt=0;Nt<C.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Gt=I.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<C.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const Mt=i.get(C[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,X,$,0,0,X,$,ct,n.NEAREST),l===!0&&(ot.length=0,it.length=0,ot.push(n.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ot.push(K),it.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<C.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);const Mt=i.get(C[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function At(I){const C=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(I){const C=r.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Vt(I,C){const X=I.colorSpace,$=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Rr&&X!==Xs&&(we.getTransfer(X)===Ue?($!==Hi||ct!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=O,this.setTexture2D=P,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=ce,this.setupRenderTarget=F,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=At}function Fx(n,t){function e(i,s=Xs){let o;const r=we.getTransfer(s);if(i===ss)return n.UNSIGNED_BYTE;if(i===ff)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===Ch)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===lf)return n.INT;if(i===io)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===Qr)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Ph)return n.RGB;if(i===Hi)return n.RGBA;if(i===wa)return n.DEPTH_COMPONENT;if(i===Ta)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===hf)return n.RED_INTEGER;if(i===Dh)return n.RG;if(i===df)return n.RG_INTEGER;if(i===pf)return n.RGBA_INTEGER;if(i===Dc||i===Uc||i===Lc||i===Fc)if(r===Ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Dc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Dc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_0||i===b0||i===M0||i===S0)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===_0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===b0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===M0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===S0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===y0||i===E0||i===w0)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===y0||i===E0)return r===Ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===w0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===T0||i===C0||i===R0||i===B0||i===I0||i===P0||i===D0||i===U0||i===L0||i===F0||i===N0||i===O0||i===G0||i===k0)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===T0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===C0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===R0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===B0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===I0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===P0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===D0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===U0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===L0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===F0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===N0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===O0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===G0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===k0)return r===Ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===z0||i===H0||i===V0)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===z0)return r===Ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===H0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===V0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Q0||i===W0||i===Y0||i===X0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Q0)return o.COMPRESSED_RED_RGTC1_EXT;if(i===W0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Y0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===X0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new qh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Wn({vertexShader:Nx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends Wr{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Gx,p={},A=e.getContextAttributes();let _=null,v=null;const M=[],y=[],w=new gt;let S=null;const b=new pi;b.viewport=new Le;const E=new pi;E.viewport=new Le;const B=[b,E],O=new am;let Q=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=M[j];return st===void 0&&(st=new Nl,M[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=M[j];return st===void 0&&(st=new Nl,M[j]=st),st.getGripSpace()},this.getHand=function(j){let st=M[j];return st===void 0&&(st=new Nl,M[j]=st),st.getHandSpace()};function P(j){const st=y.indexOf(j.inputSource);if(st===-1)return;const St=M[st];St!==void 0&&(St.update(j.inputSource,j.frame,c||r),St.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let j=0;j<M.length;j++){const st=y[j];st!==null&&(y[j]=null,M[j].disconnect(st))}Q=null,D=null,g.reset();for(const j in p)delete p[j];t.setRenderTarget(_),u=null,h=null,d=null,s=null,v=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),A.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,yt=null;A.depth&&(yt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=A.stencil?Ta:wa,Rt=A.stencil?Ea:io);const Yt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:o};d=this.getBinding(),h=d.createProjectionLayer(Yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new $i(h.textureWidth,h.textureHeight,{format:Hi,type:ss,depthTexture:new Mf(h.textureWidth,h.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const St={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new $i(u.framebufferWidth,u.framebufferHeight,{format:Hi,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(j){for(let st=0;st<j.removed.length;st++){const St=j.removed[st],Rt=y.indexOf(St);Rt>=0&&(y[Rt]=null,M[Rt].disconnect(St))}for(let st=0;st<j.added.length;st++){const St=j.added[st];let Rt=y.indexOf(St);if(Rt===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=y.length){y.push(St),Rt=Yt;break}else if(y[Yt]===null){y[Yt]=St,Rt=Yt;break}if(Rt===-1)break}const yt=M[Rt];yt&&yt.connect(St)}}const U=new L,N=new L;function J(j,st,St){U.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(St.matrixWorld);const Rt=U.distanceTo(N),yt=st.projectionMatrix.elements,Yt=St.projectionMatrix.elements,ce=yt[14]/(yt[10]-1),F=yt[14]/(yt[10]+1),rt=(yt[9]+1)/yt[5],ot=(yt[9]-1)/yt[5],it=(yt[8]-1)/yt[0],Z=(Yt[8]+1)/Yt[0],Et=ce*it,At=ce*Z,wt=Rt/(-it+Z),Vt=wt*-it;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Vt),j.translateZ(wt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),yt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const $t=ce+wt,I=F+wt,C=Et-Vt,X=At+(Rt-Vt),$=rt*F/I*$t,ct=ot*F/I*$t;j.projectionMatrix.makePerspective(C,X,$,ct,$t,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let st=j.near,St=j.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(St=g.depthFar)),O.near=E.near=b.near=st,O.far=E.far=b.far=St,(Q!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Q=O.near,D=O.far),O.layers.mask=j.layers.mask|6,b.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;const Rt=j.parent,yt=O.cameras;tt(O,Rt);for(let Yt=0;Yt<yt.length;Yt++)tt(yt[Yt],Rt);yt.length===2?J(O,b,E):O.projectionMatrix.copy(b.projectionMatrix),at(j,O,Rt)};function at(j,st,St){St===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ca*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let _t=null;function Ft(j,st){if(f=st.getViewerPose(c||r),m=st,f!==null){const St=f.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Rt=!1;St.length!==O.cameras.length&&(O.cameras.length=0,Rt=!0);for(let F=0;F<St.length;F++){const rt=St[F];let ot=null;if(u!==null)ot=u.getViewport(rt);else{const Z=d.getViewSubImage(h,rt);ot=Z.viewport,F===0&&(t.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(v))}let it=B[F];it===void 0&&(it=new pi,it.layers.enable(F),it.viewport=new Le,B[F]=it),it.matrix.fromArray(rt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(rt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ot.x,ot.y,ot.width,ot.height),F===0&&(O.matrix.copy(it.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Rt===!0&&O.cameras.push(it)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const F=d.getDepthInformation(St[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let F=0;F<St.length;F++){const rt=St[F].camera;if(rt){let ot=p[rt];ot||(ot=new qh,p[rt]=ot);const it=d.getCameraImage(rt);ot.sourceTexture=it}}}}for(let St=0;St<M.length;St++){const Rt=y[St],yt=M[St];Rt!==null&&yt!==void 0&&yt.update(Rt,st,c||r)}_t&&_t(j,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}const Ot=new od;Ot.setAnimationLoop(Ft),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}}const vo=new ri,zx=new Se;function Hx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Qh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),f(g,p)):p.isMeshStandardMaterial?(o(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=t.get(p),_=A.envMap,v=A.envMapRotation;_&&(g.envMap.value=_,vo.copy(v),vo.x*=-1,vo.y*=-1,vo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vo.y*=-1,vo.z*=-1),g.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(vo)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vx(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,_){const v=_.program;i.uniformBlockBinding(A,v)}function c(A,_){let v=s[A.id];v===void 0&&(m(A),v=f(A),s[A.id]=v,A.addEventListener("dispose",g));const M=_.program;i.updateUBOMapping(A,M);const y=t.render.frame;o[A.id]!==y&&(h(A),o[A.id]=y)}function f(A){const _=d();A.__bindingPointIndex=_;const v=n.createBuffer(),M=A.__size,y=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const _=s[A.id],v=A.uniforms,M=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let y=0,w=v.length;y<w;y++){const S=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,E=S.length;b<E;b++){const B=S[b];if(u(B,y,b,M)===!0){const O=B.__offset,Q=Array.isArray(B.value)?B.value:[B.value];let D=0;for(let P=0;P<Q.length;P++){const H=Q[P],G=x(H);typeof H=="number"||typeof H=="boolean"?(B.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,O+D,B.__data)):H.isMatrix3?(B.__data[0]=H.elements[0],B.__data[1]=H.elements[1],B.__data[2]=H.elements[2],B.__data[3]=0,B.__data[4]=H.elements[3],B.__data[5]=H.elements[4],B.__data[6]=H.elements[5],B.__data[7]=0,B.__data[8]=H.elements[6],B.__data[9]=H.elements[7],B.__data[10]=H.elements[8],B.__data[11]=0):(H.toArray(B.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(A,_,v,M){const y=A.value,w=_+"_"+v;if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:M[w]=y.clone(),!0;{const S=M[w];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[w]=y,!0}else if(S.equals(y)===!1)return S.copy(y),!0}return!1}function m(A){const _=A.uniforms;let v=0;const M=16;for(let w=0,S=_.length;w<S;w++){const b=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,B=b.length;E<B;E++){const O=b[E],Q=Array.isArray(O.value)?O.value:[O.value];for(let D=0,P=Q.length;D<P;D++){const H=Q[D],G=x(H),U=v%M,N=U%G.boundary,J=U+N;v+=N,J!==0&&M-J<G.storage&&(v+=M-J),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=G.storage}}}const y=v%M;return y>0&&(v+=M-y),A.__size=v,A.__cache={},this}function x(A){const _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function g(A){const _=A.target;_.removeEventListener("dispose",g);const v=r.indexOf(_.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const A in s)n.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class Qx{constructor(t={}){const{canvas:e=Qp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const A=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let M=!1;this._outputColorSpace=mn;let y=0,w=0,S=null,b=-1,E=null;const B=new Le,O=new Le;let Q=null;const D=new Zt(0);let P=0,H=e.width,G=e.height,U=1,N=null,J=null;const tt=new Le(0,0,H,G),at=new Le(0,0,H,G);let _t=!1;const Ft=new _f;let Ot=!1,j=!1;const st=new Se,St=new L,Rt=new Le,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ce(){return S===null?U:1}let F=i;function rt(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${af}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){const z="webgl2";if(F=rt(z,R),F===null)throw rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,it,Z,Et,At,wt,Vt,$t,I,C,X,$,ct,K,Lt,xt,Gt,Nt,Mt,Bt,te,lt,ht,mt;function k(){ot=new t3(F),ot.init(),lt=new Fx(F,ot),it=new Xg(F,ot,t,lt),Z=new Ux(F,ot),it.reversedDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),Et=new i3(F),At=new bx,wt=new Lx(F,ot,Z,At,it,lt,Et),Vt=new Jg(v),$t=new $g(v),I=new lm(F),ht=new Wg(F,I),C=new e3(F,I,Et,ht),X=new o3(F,C,I,Et),Mt=new s3(F,it,wt),xt=new qg(At),$=new _x(v,Vt,$t,ot,it,ht,xt),ct=new Hx(v,At),K=new Sx,Lt=new Rx(ot),Nt=new Qg(v,Vt,$t,Z,X,u,l),Gt=new Px(v,X,it),mt=new Vx(F,Et,it,Z),Bt=new Yg(F,ot,Et),te=new n3(F,ot,Et),Et.programs=$.programs,v.capabilities=it,v.extensions=ot,v.properties=At,v.renderLists=K,v.shadowMap=Gt,v.state=Z,v.info=Et}k();const ft=new kx(v,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(H,G,!1))},this.getSize=function(R){return R.set(H,G)},this.setSize=function(R,z,Y=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,G=z,e.width=Math.floor(R*U),e.height=Math.floor(z*U),Y===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(H*U,G*U).floor()},this.setDrawingBufferSize=function(R,z,Y){H=R,G=z,U=Y,e.width=Math.floor(R*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,z,Y,q){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,z,Y,q),Z.viewport(B.copy(tt).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,z,Y,q){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,z,Y,q),Z.scissor(O.copy(at).multiplyScalar(U).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(R){Z.setScissorTest(_t=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,Y=!0){let q=0;if(R){let W=!1;if(S!==null){const vt=S.texture.format;W=vt===pf||vt===df||vt===hf}if(W){const vt=S.texture.type,It=vt===ss||vt===io||vt===ya||vt===Ea||vt===ff||vt===uf,zt=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Kt=zt.r,se=zt.g,Jt=zt.b;It?(m[0]=Kt,m[1]=se,m[2]=Jt,m[3]=Pt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=Kt,x[1]=se,x[2]=Jt,x[3]=Pt,F.clearBufferiv(F.COLOR,0,x))}else q|=F.COLOR_BUFFER_BIT}z&&(q|=F.DEPTH_BUFFER_BIT),Y&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),K.dispose(),Lt.dispose(),At.dispose(),Vt.dispose(),$t.dispose(),X.dispose(),ht.dispose(),mt.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Be),ft.removeEventListener("sessionend",ai),Yn.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=Et.autoReset,z=Gt.enabled,Y=Gt.autoUpdate,q=Gt.needsUpdate,W=Gt.type;k(),Et.autoReset=R,Gt.enabled=z,Gt.autoUpdate=Y,Gt.needsUpdate=q,Gt.type=W}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const z=R.target;z.removeEventListener("dispose",et),Ut(z)}function Ut(R){Xt(R),At.remove(R)}function Xt(R){const z=At.get(R).programs;z!==void 0&&(z.forEach(function(Y){$.releaseProgram(Y)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,Y,q,W,vt){z===null&&(z=yt);const It=W.isMesh&&W.matrixWorld.determinant()<0,zt=Ct(R,z,Y,q,W);Z.setMaterial(q,It);let Pt=Y.index,Kt=1;if(q.wireframe===!0){if(Pt=C.getWireframeAttribute(Y),Pt===void 0)return;Kt=2}const se=Y.drawRange,Jt=Y.attributes.position;let be=se.start*Kt,Ie=(se.start+se.count)*Kt;vt!==null&&(be=Math.max(be,vt.start*Kt),Ie=Math.min(Ie,(vt.start+vt.count)*Kt)),Pt!==null?(be=Math.max(be,0),Ie=Math.min(Ie,Pt.count)):Jt!=null&&(be=Math.max(be,0),Ie=Math.min(Ie,Jt.count));const $e=Ie-be;if($e<0||$e===1/0)return;ht.setup(W,q,zt,Y,Pt);let Oe,Fe=Bt;if(Pt!==null&&(Oe=I.get(Pt),Fe=te,Fe.setIndex(Oe)),W.isMesh)q.wireframe===!0?(Z.setLineWidth(q.wireframeLinewidth*ce()),Fe.setMode(F.LINES)):Fe.setMode(F.TRIANGLES);else if(W.isLine){let ee=q.linewidth;ee===void 0&&(ee=1),Z.setLineWidth(ee*ce()),W.isLineSegments?Fe.setMode(F.LINES):W.isLineLoop?Fe.setMode(F.LINE_LOOP):Fe.setMode(F.LINE_STRIP)}else W.isPoints?Fe.setMode(F.POINTS):W.isSprite&&Fe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ee=W._multiDrawStarts,Xe=W._multiDrawCounts,Ee=W._multiDrawCount,ci=Pt?I.get(Pt).bytesPerElement:1,Jo=At.get(q).currentProgram.getUniforms();for(let li=0;li<Ee;li++)Jo.setValue(F,"_gl_DrawID",li),Fe.render(ee[li]/ci,Xe[li])}else if(W.isInstancedMesh)Fe.renderInstances(be,$e,W.count);else if(Y.isInstancedBufferGeometry){const ee=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xe=Math.min(Y.instanceCount,ee);Fe.renderInstances(be,$e,Xe)}else Fe.render(be,$e)};function me(R,z,Y){R.transparent===!0&&R.side===Zn&&R.forceSinglePass===!1?(R.side=Un,R.needsUpdate=!0,V(R,z,Y),R.side=no,R.needsUpdate=!0,V(R,z,Y),R.side=Zn):V(R,z,Y)}this.compile=function(R,z,Y=null){Y===null&&(Y=R),p=Lt.get(Y),p.init(z),_.push(p),Y.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const q=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const vt=W.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){const zt=vt[It];me(zt,Y,W),q.add(zt)}else me(vt,Y,W),q.add(vt)}),p=_.pop(),q},this.compileAsync=function(R,z,Y=null){const q=this.compile(R,z,Y);return new Promise(W=>{function vt(){if(q.forEach(function(It){At.get(It).currentProgram.isReady()&&q.delete(It)}),q.size===0){W(R);return}setTimeout(vt,10)}ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let de=null;function on(R){de&&de(R)}function Be(){Yn.stop()}function ai(){Yn.start()}const Yn=new od;Yn.setAnimationLoop(on),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){de=R,ft.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},ft.addEventListener("sessionstart",Be),ft.addEventListener("sessionend",ai),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(z),z=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,S),p=Lt.get(R,_.length),p.init(z),_.push(p),st.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ft.setFromProjectionMatrix(st,ji,z.reversedDepth),j=this.localClippingEnabled,Ot=xt.init(this.clippingPlanes,j),g=K.get(R,A.length),g.init(),A.push(g),ft.enabled===!0&&ft.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&fo(vt,z,-1/0,v.sortObjects)}fo(R,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(N,J),Yt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Yt&&Nt.addToRenderList(g,R),this.info.render.frame++,Ot===!0&&xt.beginShadows();const Y=p.state.shadowsArray;Gt.render(Y,R,z),Ot===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,W=g.transmissive;if(p.setupLights(),z.isArrayCamera){const vt=z.cameras;if(W.length>0)for(let It=0,zt=vt.length;It<zt;It++){const Pt=vt[It];qr(q,W,R,Pt)}Yt&&Nt.render(R);for(let It=0,zt=vt.length;It<zt;It++){const Pt=vt[It];Wa(g,R,Pt,Pt.viewport)}}else W.length>0&&qr(q,W,R,z),Yt&&Nt.render(R),Wa(g,R,z);S!==null&&w===0&&(wt.updateMultisampleRenderTarget(S),wt.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(v,R,z),ht.resetDefaultState(),b=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],Ot===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function fo(R,z,Y,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ft.intersectsSprite(R)){q&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);const It=X.update(R),zt=R.material;zt.visible&&g.push(R,It,zt,Y,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ft.intersectsObject(R))){const It=X.update(R),zt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Rt.copy(It.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(zt)){const Pt=It.groups;for(let Kt=0,se=Pt.length;Kt<se;Kt++){const Jt=Pt[Kt],be=zt[Jt.materialIndex];be&&be.visible&&g.push(R,It,be,Y,Rt.z,Jt)}}else zt.visible&&g.push(R,It,zt,Y,Rt.z,null)}}const vt=R.children;for(let It=0,zt=vt.length;It<zt;It++)fo(vt[It],z,Y,q)}function Wa(R,z,Y,q){const W=R.opaque,vt=R.transmissive,It=R.transparent;p.setupLightsView(Y),Ot===!0&&xt.setGlobalState(v.clippingPlanes,Y),q&&Z.viewport(B.copy(q)),W.length>0&&uo(W,z,Y),vt.length>0&&uo(vt,z,Y),It.length>0&&uo(It,z,Y),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qr(R,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new $i(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Qr:ss,minFilter:Bo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const vt=p.state.transmissionRenderTarget[q.id],It=q.viewport||B;vt.setSize(It.z*v.transmissionResolutionScale,It.w*v.transmissionResolutionScale);const zt=v.getRenderTarget(),Pt=v.getActiveCubeFace(),Kt=v.getActiveMipmapLevel();v.setRenderTarget(vt),v.getClearColor(D),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Nt.render(Y);const se=v.toneMapping;v.toneMapping=js;const Jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ot===!0&&xt.setGlobalState(v.clippingPlanes,q),uo(R,Y,q),wt.updateMultisampleRenderTarget(vt),wt.updateRenderTargetMipmap(vt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ie=0,$e=z.length;Ie<$e;Ie++){const Oe=z[Ie],Fe=Oe.object,ee=Oe.geometry,Xe=Oe.material,Ee=Oe.group;if(Xe.side===Zn&&Fe.layers.test(q.layers)){const ci=Xe.side;Xe.side=Un,Xe.needsUpdate=!0,T(Fe,Y,q,ee,Xe,Ee),Xe.side=ci,Xe.needsUpdate=!0,be=!0}}be===!0&&(wt.updateMultisampleRenderTarget(vt),wt.updateRenderTargetMipmap(vt))}v.setRenderTarget(zt,Pt,Kt),v.setClearColor(D,P),Jt!==void 0&&(q.viewport=Jt),v.toneMapping=se}function uo(R,z,Y){const q=z.isScene===!0?z.overrideMaterial:null;for(let W=0,vt=R.length;W<vt;W++){const It=R[W],zt=It.object,Pt=It.geometry,Kt=It.group;let se=It.material;se.allowOverride===!0&&q!==null&&(se=q),zt.layers.test(Y.layers)&&T(zt,z,Y,Pt,se,Kt)}}function T(R,z,Y,q,W,vt){R.onBeforeRender(v,z,Y,q,W,vt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,z,Y,q,R,vt),W.transparent===!0&&W.side===Zn&&W.forceSinglePass===!1?(W.side=Un,W.needsUpdate=!0,v.renderBufferDirect(Y,z,q,W,R,vt),W.side=no,W.needsUpdate=!0,v.renderBufferDirect(Y,z,q,W,R,vt),W.side=Zn):v.renderBufferDirect(Y,z,q,W,R,vt),R.onAfterRender(v,z,Y,q,W,vt)}function V(R,z,Y){z.isScene!==!0&&(z=yt);const q=At.get(R),W=p.state.lights,vt=p.state.shadowsArray,It=W.state.version,zt=$.getParameters(R,W.state,vt,z,Y),Pt=$.getProgramCacheKey(zt);let Kt=q.programs;q.environment=R.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(R.isMeshStandardMaterial?$t:Vt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",et),Kt=new Map,q.programs=Kt);let se=Kt.get(Pt);if(se!==void 0){if(q.currentProgram===se&&q.lightsStateVersion===It)return dt(R,zt),se}else zt.uniforms=$.getUniforms(R),R.onBeforeCompile(zt,v),se=$.acquireProgram(zt,Pt),Kt.set(Pt,se),q.uniforms=zt.uniforms;const Jt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=xt.uniform),dt(R,zt),q.needsLights=qt(R),q.lightsStateVersion=It,q.needsLights&&(Jt.ambientLightColor.value=W.state.ambient,Jt.lightProbe.value=W.state.probe,Jt.directionalLights.value=W.state.directional,Jt.directionalLightShadows.value=W.state.directionalShadow,Jt.spotLights.value=W.state.spot,Jt.spotLightShadows.value=W.state.spotShadow,Jt.rectAreaLights.value=W.state.rectArea,Jt.ltc_1.value=W.state.rectAreaLTC1,Jt.ltc_2.value=W.state.rectAreaLTC2,Jt.pointLights.value=W.state.point,Jt.pointLightShadows.value=W.state.pointShadow,Jt.hemisphereLights.value=W.state.hemi,Jt.directionalShadowMap.value=W.state.directionalShadowMap,Jt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Jt.spotShadowMap.value=W.state.spotShadowMap,Jt.spotLightMatrix.value=W.state.spotLightMatrix,Jt.spotLightMap.value=W.state.spotLightMap,Jt.pointShadowMap.value=W.state.pointShadowMap,Jt.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=se,q.uniformsList=null,se}function nt(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=Nc.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function dt(R,z){const Y=At.get(R);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Ct(R,z,Y,q,W){z.isScene!==!0&&(z=yt),wt.resetTextureUnits();const vt=z.fog,It=q.isMeshStandardMaterial?z.environment:null,zt=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Rr,Pt=(q.isMeshStandardMaterial?$t:Vt).get(q.envMap||It),Kt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,se=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Jt=!!Y.morphAttributes.position,be=!!Y.morphAttributes.normal,Ie=!!Y.morphAttributes.color;let $e=js;q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&($e=v.toneMapping);const Oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Fe=Oe!==void 0?Oe.length:0,ee=At.get(q),Xe=p.state.lights;if(Ot===!0&&(j===!0||R!==E)){const Xn=R===E&&q.id===b;xt.setState(q,R,Xn)}let Ee=!1;q.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Xe.state.version||ee.outputColorSpace!==zt||W.isBatchedMesh&&ee.batching===!1||!W.isBatchedMesh&&ee.batching===!0||W.isBatchedMesh&&ee.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ee.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ee.instancing===!1||!W.isInstancedMesh&&ee.instancing===!0||W.isSkinnedMesh&&ee.skinning===!1||!W.isSkinnedMesh&&ee.skinning===!0||W.isInstancedMesh&&ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ee.instancingMorph===!1&&W.morphTexture!==null||ee.envMap!==Pt||q.fog===!0&&ee.fog!==vt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==xt.numPlanes||ee.numIntersection!==xt.numIntersection)||ee.vertexAlphas!==Kt||ee.vertexTangents!==se||ee.morphTargets!==Jt||ee.morphNormals!==be||ee.morphColors!==Ie||ee.toneMapping!==$e||ee.morphTargetsCount!==Fe)&&(Ee=!0):(Ee=!0,ee.__version=q.version);let ci=ee.currentProgram;Ee===!0&&(ci=V(q,z,W));let Jo=!1,li=!1,Jr=!1;const qe=ci.getUniforms(),Ai=ee.uniforms;if(Z.useProgram(ci.program)&&(Jo=!0,li=!0,Jr=!0),q.id!==b&&(b=q.id,li=!0),Jo||E!==R){Z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),qe.setValue(F,"projectionMatrix",R.projectionMatrix),qe.setValue(F,"viewMatrix",R.matrixWorldInverse);const ii=qe.map.cameraPosition;ii!==void 0&&ii.setValue(F,St.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&qe.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&qe.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,li=!0,Jr=!0)}if(W.isSkinnedMesh){qe.setOptional(F,W,"bindMatrix"),qe.setOptional(F,W,"bindMatrixInverse");const Xn=W.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),qe.setValue(F,"boneTexture",Xn.boneTexture,wt))}W.isBatchedMesh&&(qe.setOptional(F,W,"batchingTexture"),qe.setValue(F,"batchingTexture",W._matricesTexture,wt),qe.setOptional(F,W,"batchingIdTexture"),qe.setValue(F,"batchingIdTexture",W._indirectTexture,wt),qe.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&qe.setValue(F,"batchingColorTexture",W._colorsTexture,wt));const vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&Mt.update(W,Y,ci),(li||ee.receiveShadow!==W.receiveShadow)&&(ee.receiveShadow=W.receiveShadow,qe.setValue(F,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ai.envMap.value=Pt,Ai.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Ai.envMapIntensity.value=z.environmentIntensity),li&&(qe.setValue(F,"toneMappingExposure",v.toneMappingExposure),ee.needsLights&&ne(Ai,Jr),vt&&q.fog===!0&&ct.refreshFogUniforms(Ai,vt),ct.refreshMaterialUniforms(Ai,q,U,G,p.state.transmissionRenderTarget[R.id]),Nc.upload(F,nt(ee),Ai,wt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Nc.upload(F,nt(ee),Ai,wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&qe.setValue(F,"center",W.center),qe.setValue(F,"modelViewMatrix",W.modelViewMatrix),qe.setValue(F,"normalMatrix",W.normalMatrix),qe.setValue(F,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Xn=q.uniformsGroups;for(let ii=0,ml=Xn.length;ii<ml;ii++){const ho=Xn[ii];mt.update(ho,ci),mt.bind(ho,ci)}}return ci}function ne(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function qt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,z,Y){const q=At.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),At.get(R.texture).__webglTexture=z,At.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){const Y=At.get(R);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const oe=F.createFramebuffer();this.setRenderTarget=function(R,z=0,Y=0){S=R,y=z,w=Y;let q=!0,W=null,vt=!1,It=!1;if(R){const Pt=At.get(R);if(Pt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)wt.setupRenderTarget(R);else if(Pt.__hasExternalTextures)wt.rebindTextures(R,At.get(R.texture).__webglTexture,At.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Jt=R.depthTexture;if(Pt.__boundDepthTexture!==Jt){if(Jt!==null&&At.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(It=!0);const se=At.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[z])?W=se[z][Y]:W=se[z],vt=!0):R.samples>0&&wt.useMultisampledRTT(R)===!1?W=At.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[Y]:W=se,B.copy(R.viewport),O.copy(R.scissor),Q=R.scissorTest}else B.copy(tt).multiplyScalar(U).floor(),O.copy(at).multiplyScalar(U).floor(),Q=_t;if(Y!==0&&(W=oe),Z.bindFramebuffer(F.FRAMEBUFFER,W)&&q&&Z.drawBuffers(R,W),Z.viewport(B),Z.scissor(O),Z.setScissorTest(Q),vt){const Pt=At.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,Y)}else if(It){const Pt=z;for(let Kt=0;Kt<R.textures.length;Kt++){const se=At.get(R.textures[Kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Kt,se.__webglTexture,Y,Pt)}}else if(R!==null&&Y!==0){const Pt=At.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(R,z,Y,q,W,vt,It,zt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It]),Pt){Z.bindFramebuffer(F.FRAMEBUFFER,Pt);try{const Kt=R.textures[zt],se=Kt.format,Jt=Kt.type;if(!it.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&Y>=0&&Y<=R.height-W&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels(z,Y,q,W,lt.convert(se),lt.convert(Jt),vt))}finally{const Kt=S!==null?At.get(S).__webglFramebuffer:null;Z.bindFramebuffer(F.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(R,z,Y,q,W,vt,It,zt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It]),Pt)if(z>=0&&z<=R.width-q&&Y>=0&&Y<=R.height-W){Z.bindFramebuffer(F.FRAMEBUFFER,Pt);const Kt=R.textures[zt],se=Kt.format,Jt=Kt.type;if(!it.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,vt.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+zt),F.readPixels(z,Y,q,W,lt.convert(se),lt.convert(Jt),0);const Ie=S!==null?At.get(S).__webglFramebuffer:null;Z.bindFramebuffer(F.FRAMEBUFFER,Ie);const $e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wp(F,$e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,vt),F.deleteBuffer(be),F.deleteSync($e),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,Y=0){const q=Math.pow(2,-Y),W=Math.floor(R.image.width*q),vt=Math.floor(R.image.height*q),It=z!==null?z.x:0,zt=z!==null?z.y:0;wt.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,It,zt,W,vt),Z.unbindTexture()};const bt=F.createFramebuffer(),ie=F.createFramebuffer();this.copyTextureToTexture=function(R,z,Y=null,q=null,W=0,vt=null){vt===null&&(W!==0?(Ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=W,W=0):vt=0);let It,zt,Pt,Kt,se,Jt,be,Ie,$e;const Oe=R.isCompressedTexture?R.mipmaps[vt]:R.image;if(Y!==null)It=Y.max.x-Y.min.x,zt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Kt=Y.min.x,se=Y.min.y,Jt=Y.isBox3?Y.min.z:0;else{const vi=Math.pow(2,-W);It=Math.floor(Oe.width*vi),zt=Math.floor(Oe.height*vi),R.isDataArrayTexture?Pt=Oe.depth:R.isData3DTexture?Pt=Math.floor(Oe.depth*vi):Pt=1,Kt=0,se=0,Jt=0}q!==null?(be=q.x,Ie=q.y,$e=q.z):(be=0,Ie=0,$e=0);const Fe=lt.convert(z.format),ee=lt.convert(z.type);let Xe;z.isData3DTexture?(wt.setTexture3D(z,0),Xe=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(wt.setTexture2DArray(z,0),Xe=F.TEXTURE_2D_ARRAY):(wt.setTexture2D(z,0),Xe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const Ee=F.getParameter(F.UNPACK_ROW_LENGTH),ci=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Jo=F.getParameter(F.UNPACK_SKIP_PIXELS),li=F.getParameter(F.UNPACK_SKIP_ROWS),Jr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jt);const qe=R.isDataArrayTexture||R.isData3DTexture,Ai=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const vi=At.get(R),Xn=At.get(z),ii=At.get(vi.__renderTarget),ml=At.get(Xn.__renderTarget);Z.bindFramebuffer(F.READ_FRAMEBUFFER,ii.__webglFramebuffer),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let ho=0;ho<Pt;ho++)qe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(R).__webglTexture,W,Jt+ho),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(z).__webglTexture,vt,$e+ho)),F.blitFramebuffer(Kt,se,It,zt,be,Ie,It,zt,F.DEPTH_BUFFER_BIT,F.NEAREST);Z.bindFramebuffer(F.READ_FRAMEBUFFER,null),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||At.has(R)){const vi=At.get(R),Xn=At.get(z);Z.bindFramebuffer(F.READ_FRAMEBUFFER,bt),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,ie);for(let ii=0;ii<Pt;ii++)qe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vi.__webglTexture,W,Jt+ii):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vi.__webglTexture,W),Ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xn.__webglTexture,vt,$e+ii):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xn.__webglTexture,vt),W!==0?F.blitFramebuffer(Kt,se,It,zt,be,Ie,It,zt,F.COLOR_BUFFER_BIT,F.NEAREST):Ai?F.copyTexSubImage3D(Xe,vt,be,Ie,$e+ii,Kt,se,It,zt):F.copyTexSubImage2D(Xe,vt,be,Ie,Kt,se,It,zt);Z.bindFramebuffer(F.READ_FRAMEBUFFER,null),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ai?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Xe,vt,be,Ie,$e,It,zt,Pt,Fe,ee,Oe.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Xe,vt,be,Ie,$e,It,zt,Pt,Fe,Oe.data):F.texSubImage3D(Xe,vt,be,Ie,$e,It,zt,Pt,Fe,ee,Oe):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,vt,be,Ie,It,zt,Fe,ee,Oe.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,vt,be,Ie,Oe.width,Oe.height,Fe,Oe.data):F.texSubImage2D(F.TEXTURE_2D,vt,be,Ie,It,zt,Fe,ee,Oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ee),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ci),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jo),F.pixelStorei(F.UNPACK_SKIP_ROWS,li),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Jr),vt===0&&z.generateMipmaps&&F.generateMipmap(Xe),Z.unbindTexture()},this.initRenderTarget=function(R){At.get(R).__webglFramebuffer===void 0&&wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?wt.setTextureCube(R,0):R.isData3DTexture?wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?wt.setTexture2DArray(R,0):wt.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){y=0,w=0,S=null,Z.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const fd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const ud=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=ud(s);i.appendChild(o)}),i},Wx=(n,t={})=>{const i={...fd,...t};return ud(["svg",i,n])};const Yx=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Xx=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",qx=n=>n.flatMap(Xx).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),Jx=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Ku=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const o=Jx(s),r=e[o];if(!r)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=Yx(n),l={...fd,"data-lucide":s,...i,...a},c=qx(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const f=Wx(r,l);return n.parentNode?.replaceChild(f,n)};const Kx=[["path",{d:"m15 18-6-6 6-6"}]];const jx=[["path",{d:"m9 18 6-6-6-6"}]];const Zx=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1"}],["path",{d:"M12 8v13"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"}]];const $x=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const tA=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const eA=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const nA=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const iA=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const sA=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];const oA=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const rA=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];const aA=[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]];const cA=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const lA=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const fA=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];const uA=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const hA=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(o=>Ku(o,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const o=i.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(r=>Ku(r,{nameAttr:"icon-name",icons:n,attrs:e})))}},dA=new Rf(-1,1,1,-1,0,1);class pA extends _e{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const mA=new pA;class gA{constructor(t){this._mesh=new ue(mA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const xA=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,AA=`
varying vec2 vUv;
uniform sampler2D frame,depthBuffer;
uniform mat4 invProjection;
uniform vec2 pixel;
vec3 positionAt(vec2 uv) {
  vec4 p=invProjection*vec4(uv*2.-1.,texture2D(depthBuffer,uv).r*2.-1.,1.);
  return p.xyz/p.w;
}
float contact(){
  vec3 p=positionAt(vUv);
  vec3 n=cross(dFdx(p),dFdy(p));
  n*=inversesqrt(max(1.e-16,dot(n,n)));
  if(p.z < -85.)return 0.;
  // The footprint follows the scale of the scene, from a close-up of
  // Monique's glasses to a camera hovering over a whole town.
  float radius=clamp(-p.z*.06,.035,1.3);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 stepSize=pixel*clamp(.65*radius/max(.02,-p.z)/pixel.y,4.,42.);
  float occ=0.;
  for(int i=0;i<8;i++){
    float a=2.39996*float(i)+1.4*jitter;
    vec2 d=(float(i)+1.)*.125*vec2(cos(a),sin(a));
    vec3 v=positionAt(vUv+d*stepSize)-p;
    float len=length(v);
    float falloff=1.-smoothstep(.08*radius,1.6*radius,len);
    occ+=falloff*max(dot(v,n)-radius*.019,0.)/(len+.0001);
  }
  return min(.38,occ*.121);
}
void main(){
  vec3 light=vec3(0.);
  for(int i=0;i<4;i++){
    vec2 offset=vec2(i/2,i%2)-.5;
    vec3 rgb=texture2D(frame,vUv+offset*pixel).rgb;
    float peak=max(rgb.r,max(rgb.g,rgb.b));
    light+=min(rgb,vec3(6.))*smoothstep(.92,2.4,peak);
  }
  gl_FragColor=vec4(light*.25,contact());
}`,vA=`
varying vec2 vUv;
uniform sampler2D source;
uniform vec2 axis;
void main(){
  vec4 centre=texture2D(source,vUv);
  vec4 narrow=texture2D(source,vUv+axis*1.384615)+texture2D(source,vUv-axis*1.384615);
  vec3 wide=texture2D(source,vUv+axis*3.230769).rgb+texture2D(source,vUv-axis*3.230769).rgb;
  gl_FragColor=vec4(centre.rgb*.227027+narrow.rgb*.316216+wide*.07027,
                    centre.a*.72+narrow.a*.14);
}`,_A=`
#include <common>
#include <dithering_pars_fragment>
varying vec2 vUv;
uniform sampler2D frame,glow;
uniform float time,boost;

float hash(float n){return fract(sin(n*43.157)*12671.254);}
void main(){
  vec2 dir=vUv-.5;
  float r=dot(dir,dir);
  vec4 light=texture2D(glow,vUv);
  vec3 rgb=texture2D(frame,vUv).rgb;
  if(boost>.01 && r>.084){
    // Brief light trails leave the centre sharp for steering.
    float falloff=smoothstep(.084,.42,r)*boost;
    vec3 tail=vec3(0.);
    for(int i=1;i<=4;i++)tail+=texture2D(frame,vUv-dir*float(i)*.019*boost).rgb;
    rgb=mix(rgb,tail*.25,.45*falloff);
    float a=atan(dir.y,dir.x)*82.;
    float seed=hash(floor(a));
    float path=fract(sqrt(r)*1.6-time*(1.9+seed)+seed*4.);
    float streak=(1.-smoothstep(.012,.22,abs(fract(a)-.5)))*smoothstep(.59,.98,seed);
    rgb+=vec3(.69,.85,1.)*falloff*streak*.32*pow(sin(path*3.14159),6.);
  }
  rgb=rgb*(1.-light.a)+light.rgb*.132;
  gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
  #include <tonemapping_fragment>
  float lum=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
  gl_FragColor.rgb=max(vec3(0.),mix(vec3(lum),gl_FragColor.rgb,1.052));
  gl_FragColor.rgb*=1.-.18*smoothstep(.072,.55,r);
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`;function bA(n){const t=new Mf(1,1,io),e=Qr,i=n.getContext(),s=i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES),o=Array.from(s||[]).find(x=>x<=4)??0,r=new $i(1,1,{depthTexture:t,type:e,samples:o}),a=new $i(1,1,{type:e,depthBuffer:!1}),l=new $i(1,1,{type:e,depthBuffer:!1}),c=new gt,f={frame:{value:r.texture},depthBuffer:{value:t},glow:{value:a.texture},source:{value:null},axis:{value:new gt},pixel:{value:c},invProjection:{value:new Se},time:{value:0},boost:{value:0}},d=(x,g=!1)=>new gA(new Wn({uniforms:f,vertexShader:xA,fragmentShader:x,depthTest:!1,depthWrite:!1,toneMapped:g,dithering:g,blending:Ts})),h=d(AA),u=d(vA),m=d(_A,!0);return{render(x,g,p,A){const{width:_,height:v}=n.domElement;(r.width!==_||r.height!==v)&&(r.setSize(_,v),a.setSize(Math.ceil(_/2),Math.ceil(v/2)),l.setSize(a.width,a.height),c.set(1/_,1/v)),f.time.value=p,f.boost.value=A,f.invProjection.value.copy(g.projectionMatrixInverse),n.setRenderTarget(r),n.render(x,g),n.setRenderTarget(a),h.render(n);const M=Pn.clamp(v/310,2.4,5.2);f.axis.value.set(M*c.x,0),f.source.value=a.texture,n.setRenderTarget(l),u.render(n),f.axis.value.set(0,M*c.y),f.source.value=l.texture,n.setRenderTarget(a),u.render(n),n.setRenderTarget(null),m.render(n)},dispose(){for(const x of[h,u,m])x.material.dispose(),x.dispose();r.dispose(),a.dispose(),l.dispose()}}}function MA(n){const t=new Qx({canvas:n,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Eh,t.toneMappingExposure=1.18,t.outputColorSpace=mn,t.shadowMap.type=cf;const e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=e.getParameter(i?.UNMASKED_RENDERER_WEBGL??e.RENDERER),o=/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(s),r=t.extensions.has("EXT_color_buffer_float"),a=Math.min(innerWidth,innerHeight)<660||matchMedia("(pointer:coarse)").matches,l=o?3:a?2:r?0:1,c=[a?159e4:2304e3,158e4,106e4,69e4,466e3];let f="auto",d=l,h=null,u=0,m=0,x=0,g=0;function p(){const v=Math.max(1,innerWidth),M=Math.max(1,innerHeight),y=c[d],w=Math.min(2,window.devicePixelRatio||1,Math.sqrt(y/(v*M)));t.setDrawingBufferSize(v,M,w),t.shadowMap.enabled=d<4&&(!o||f==="cinema"),d===0&&r?h??=bA(t):h&&(h.dispose(),h=null),u=x=m=g=0}function A(v){f=v==="eco"||v==="cinema"?v:"auto",d=f==="cinema"?0:f==="eco"?o?3:2:l,p()}function _(){const v=performance.now(),M=v-u;if(u=v,document.hidden||M>750||M<1||++g<10||(m++,x+=M,x<1200||m<10))return;const y=1e3*m/x;m=x=0,y<29&&d<4&&(d++,p())}return p(),{renderer:t,resize:p,quality:A,render(v,M,y=0,w=0){f==="auto"&&_(),h?h.render(v,M,y,Pn.clamp(w,0,1)):t.render(v,M)},dispose(){h?.dispose(),t.dispose()}}}const ra=new L;function bi(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;ra.copy(t),ra[i]=0,ra.normalize();const c=.5*r/(r+a),f=1-ra.angleTo(n)/l;return Math.sign(ra[e])===1?f*c:a/(r+a)+c+c*(1-f)}class Xo extends Pi{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,f=new L(t,e,i).divideScalar(2).subScalar(o),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,x=new L,g=.5/r;for(let p=0,A=0;p<d.length;p+=3,A+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=f.x*Math.sign(l.x)+c.x*o,d[p+1]=f.y*Math.sign(l.y)+c.y*o,d[p+2]=f.z*Math.sign(l.z)+c.z*o,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[A+0]=bi(x,c,"z","y",o,i),u[A+1]=1-bi(x,c,"y","z",o,e);break;case 1:x.set(-1,0,0),u[A+0]=1-bi(x,c,"z","y",o,i),u[A+1]=1-bi(x,c,"y","z",o,e);break;case 2:x.set(0,1,0),u[A+0]=1-bi(x,c,"x","z",o,t),u[A+1]=bi(x,c,"z","x",o,i);break;case 3:x.set(0,-1,0),u[A+0]=1-bi(x,c,"x","z",o,t),u[A+1]=1-bi(x,c,"z","x",o,i);break;case 4:x.set(0,0,1),u[A+0]=1-bi(x,c,"x","y",o,t),u[A+1]=1-bi(x,c,"y","x",o,e);break;case 5:x.set(0,0,-1),u[A+0]=bi(x,c,"x","y",o,t),u[A+1]=1-bi(x,c,"y","x",o,e);break}}static fromJSON(t){return new Xo(t.width,t.height,t.depth,t.segments,t.radius)}}const Kc=new We({vertexColors:!0,roughness:.66}),hd=Kc.clone();hd.onBeforeCompile=n=>{const t=`varying vec3 vSurface; varying float vKnit;
`;n.vertexShader=`attribute float cloth;
`+t+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSurface=position;vKnit=cloth;`),n.fragmentShader=t+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 thread = vSurface * 685.;
    float aliasing = 1. - smoothstep(0.55,3.8,length(fwidth(thread)));
    float yarn = sin(thread.z * .7 + thread.x + sin(thread.y)*.9) * cos(thread.y * .72);
    vec3 grain = fract((vSurface * 1030.) * vec3(.1031,.1030,.0973));
    grain += dot(grain,grain.yzx+33.33);
    float rib=sin(148.*(vSurface.x+.4*vSurface.z)+sin(112.*vSurface.y));
    float ribFade=1.-smoothstep(.85,2.7,length(fwidth(thread*.28)));
    float grainValue = fract((grain.x+grain.y)*grain.z)-.5;
    float fibers = aliasing*(.22*yarn+.12*grainValue)+.073*ribFade*rib;
    diffuseColor.rgb *= 1.+mix(.109*aliasing*grainValue, fibers, vKnit);
  `).replace("#include <opaque_fragment>",`
    float nap=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*nap*mix(.09,.27,vKnit);
    #include <opaque_fragment>
  `)};const dd=Kc.clone();dd.onBeforeCompile=n=>{const t=`varying vec3 vSurface; varying vec3 vFiber;
`;n.vertexShader=`attribute vec3 fiber;
`+t+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSurface = position;vFiber=fiber;`),n.fragmentShader=t+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float fade = 1. - smoothstep(1.,5.,length(fwidth(vSurface)));
    vec3 grain = fract(vSurface*vec3(.1031,.1030,.0973));
    grain += dot(grain,grain.yzx+33.33);
    float freckles=fract((grain.x+grain.y)*grain.z)-.5;
    float hairMask=1.-smoothstep(.125,.375,abs(vFiber.z-1.));
    float eyeMask=1.-smoothstep(.125,.375,abs(vFiber.z-2.));
    float lipMask=1.-smoothstep(.125,.375,abs(vFiber.z-3.));
    float blush=smoothstep(.03,.24,diffuseColor.r-diffuseColor.g)*(1.-hairMask);
    // Flow along each sculpted lock. Screen derivatives remove the finest
    // filaments first, avoiding shimmer when seen from the road camera.
    float p=6.2831853*vFiber.x;
    float q=vFiber.y;
    float wave=p+.05*sin(8.*p+7.*q)+.21*sin(q*5.+p*2.);
    float fw=fwidth(p)+.02*fwidth(q);
    float threads=.13*cos(13.*wave)*exp(-23.*fw*fw)
      +.17*sin(37.*wave+3.*q)*exp(-180.*fw*fw)
      +.115*sin(61.*wave-8.*q)*exp(-480.*fw*fw);
    diffuseColor.rgb *= 1.+fade*(.22*freckles-.23*blush*smoothstep(.36,.5,freckles))
      +hairMask*(threads-.15+.11*sin(q*8.+p*3.));
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,.41,hairMask*.68+lipMask);
    roughnessFactor=mix(roughnessFactor,.185,eyeMask);
  `).replace("#include <opaque_fragment>",`
    vec3 sight=normalize(vViewPosition);
    float rim=1.-clamp(dot(normal,sight),0.,1.);
    float hairShine=pow(max(0.,dot(normal,normalize(vec3(-.25,.78,.62)))),9.);
    outgoingLight += vec3(1.,.345,.183)*(.09*rim*rim+.018)*blush;
    outgoingLight += hairMask*vec3(1.,.88,.75)*(.115*hairShine+.185*rim*rim);
    outgoingLight += vec3(.055,.107,.194)*eyeMask*pow(rim,.7);
    #include <opaque_fragment>
  `)};function SA(n,t){const i=n.pos.length/3,s=t?550:.69,o=new Float32Array(2116),r=new Float32Array(2116),a=new Float32Array(i),l=new Float32Array(i),c=n.pos,f=n.nrm,d=[[1,0,0],[0,1,0],[0,0,1],[.66,.47,.59],[-.66,.47,.59]],h=new Int32Array(i),u=new Float32Array(i);for(const m of d){const x=an(...m).normalize(),g=x.clone().cross(xi(x.y)<.8?md:an(1,0,0)).normalize(),p=x.clone().cross(g);o.fill(-1/0),r.fill(1/0);const A=43/s,_=t?35:.24,v=t?0:.1;for(let M=0,y=0;M<i;M++,y+=3){const w=c[y],S=c[y+1]-_,b=c[y+2]-v,E=1+Math.floor(46/2+A*(w*g.x+S*g.y+b*g.z)),B=1+Math.floor(46/2+A*(w*p.x+S*p.y+b*p.z));if(E<1||B<1||E>=45||B>=45){h[M]=-1;continue}const O=h[M]=E+46*B,Q=u[M]=w*x.x+S*x.y+b*x.z;Q>o[O]&&(o[O]=Q),Q<r[O]&&(r[O]=Q)}for(let M=0,y=0;M<i;M++,y+=3){const w=h[M];if(w<0)continue;const S=f[y]*x.x+f[y+1]*x.y+f[y+2]*x.z,b=S*S,E=S<0?r:o,B=1.1-.79*xi(S);let O=0;for(let Q=0;Q<5;Q++){const D=E[w+(Q===0?0:Q===1?-1:Q===2?1:Q===3?-46:46)],P=(S<0?-1:1)*(D-u[M])*A-B;P>0&&(O+=Ln(1,P*.62)*ke(0,1-P*.022))}a[M]+=b,l[M]+=b*O*.2}}for(let m=0,x=0;m<i;m++,x+=3){const g=Ln(1,l[m]/ke(.1,a[m]));n.rgb[x]*=1-(t?.47:.58)*g,n.rgb[x+1]*=1-.59*g,n.rgb[x+2]*=1-.64*g}}const Oc=new Map,ju=new Ze(1,13,9),Zu=new Ze(1,8,6),yA=new Pi,Ti=[-1,1],Ss=Math.PI,an=(...n)=>new L(...n),Ur=16775390,xa=12833243,pd=4544100,zi=1581101,EA=5584181,md=an(0,1,0),gd=16362024,xd=16767865,Ad=new We({vertexColors:!0,roughness:.34}),vd=new We({transparent:!0,opacity:.13,depthWrite:!1,roughness:.12,side:Zn,color:6524314,forceSinglePass:!0}),_d=`
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float horizon=ray.y+.024*sin(ray.x*21.)+.007*cos(ray.z*50.);
  float fresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
  vec3 road=mix(vec3(.032,.029,.045),vec3(.29,.215,.188),smoothstep(-.78,-.13,horizon));
  vec3 sky=mix(vec3(1.,.86,.68),vec3(.13,.41,.76),smoothstep(.07,.82,horizon));
  float windowBand=pow(.5+.5*cos(ray.x*22.+ray.z*16.),7.);
  float strip=pow(max(0.,1.-abs(horizon-.08)*14.),2.);
  vec3 glint=mix(road,sky,smoothstep(.03,.13,horizon));
  glint+=vec3(.91,.97,1.)*(strip*.86+.47*windowBand*smoothstep(-.03,.22,horizon)*(1.-smoothstep(.44,.67,horizon)));
  glint+=vec3(3.2,2.4,1.9)*pow(max(0.,dot(ray,normalize(vec3(-.57,.73,.32)))),92.);
`;Ad.onBeforeCompile=n=>{n.vertexShader=`attribute float finish; varying float vFinish;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=finish;`),n.fragmentShader=`varying float vFinish;
`+n.fragmentShader.replace("#include <opaque_fragment>",_d+`
      if(vFinish>3.5) {
        outgoingLight+=diffuseColor.rgb*2.15;
      } else if(vFinish>2.5) {
        outgoingLight=outgoingLight*.63+vec3(1.,.59,.094)*glint*(.94+.28*fresnel);
      } else if(vFinish>1.5) {
        outgoingLight+=glint*(.078+.39*fresnel);
      } else if(vFinish>.5) {
        outgoingLight=outgoingLight*.39+glint*vec3(.85,.935,1.);
      }
      #include <opaque_fragment>
    `)};vd.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",_d+`
    outgoingLight=glint*.85+vec3(.05,.13,.18);
    diffuseColor.a=min(.55,.085+.44*fresnel+.13*strip+.084*windowBand);
    #include <opaque_fragment>
  `)};const bd=new Map([[xa,1],[3504039,2],[12135217,2],[2249089,2],[8526633,2],[14754348,2],[490116,2],[1674129,2],[12395845,2],[gd,3],[xd,3],[16776910,4],[16397846,4],[16616471,4]]);function wA(){const t=new Uint8Array(16384);for(let i=0;i<4096;i++){const s=(i%64+.5)/64*2-1,o=(Math.floor(i/64)+.5)/64*2-1,r=Math.max(0,1-Math.hypot(s,o));t.set([255,187,86,Math.round(222*r**3)],i*4)}const e=new vf(t,64,64);return e.magFilter=e.minFilter=wi,e.needsUpdate=!0,new Af({map:e,blending:is,transparent:!0,opacity:.75,depthWrite:!1})}wA();class xs{smooth=[];lenses=null;pos=[];nrm=[];rgb=[];idx=[];far=[];eyes=[];finish=[];fiber=[];hairStart=1/0;brows=[];iris=[];add(t,e,i,s=[1,1,1],o=[0,0,0]){const r=o.isQuaternion?o:new Ii().setFromEuler(new ri(...o)),a=new Se().compose(an(...i),r,an(...s)),l=new fe().getNormalMatrix(a),c=an(),f=an(),d=new Zt(e),h=t.attributes,u=this.pos.length/3,m=bd.get(e)||0;for(let p=0;p<h.position.count;p++){c.fromBufferAttribute(h.position,p).applyMatrix4(a),f.fromBufferAttribute(h.normal,p).applyNormalMatrix(l),this.pos.push(c.x,c.y,c.z),this.finish.push(m),this.nrm.push(f.x,f.y,f.z);const A=.93+.07*f.y+.22*Math.min(0,f.y);this.rgb.push(d.r*A,d.g*A,d.b*A)}const x=this.idx.length;if(t.index)for(const p of t.index.array)this.idx.push(u+p);else for(let p=0;p<h.position.count;p++)this.idx.push(u+p);const g=Math.max(...s);if(!(t===ju||t===Zu)||g>.026&&g<1||g>14)for(let p=x;p<this.idx.length;p++)this.far.push(this.idx[p])}oval(t,e,i,s,o,r=o,a=o,l){const c=Math.max(o,r,a);this.add(c>.105&&c<1||c>14?ju:Zu,t,[e,i,s],[o,r,a],l)}slab(t,e,i,s,o,r,a,l=0,c){l?this.add(new Xo(o,r,a,1,l),t,[e,i,s],void 0,c):this.add(yA,t,[e,i,s],[o,r,a],c)}line(t,e,i,s,o=e,r=7){const a=an(...i),l=an(...s),c=l.clone().sub(a),f=new Ii().setFromUnitVectors(md,c.clone().normalize());this.add(new sn(o,e,c.length(),r),t,a.lerp(l,.5).toArray(),void 0,f)}bend(t,e,i,s=!1){const o=new ao(i.map(r=>an(...r)),s);this.add(new Yo(o,i.length*2,e,5,s),t,[0,0,0])}mesh(t,e,i=0,s=0,o=0){const r=e==="head",a=e==="torso"||e.startsWith("arm");(r||e==="torso")&&SA(this,r);const l=new _e;for(const[x,g]of[["position",this.pos],["normal",this.nrm],["color",this.rgb]])l.setAttribute(x,new Qt(g,3));if(l.setIndex(this.idx),r){this.expressions(l);const x=new Float32Array(this.pos.length);for(const[g,p,A,_]of this.fiber){const v=(p-g)/3/A-1;for(let M=g;M<p;M+=3){const y=(M-g)/3;x[M]=y%A/A,x[M+1]=Math.floor(y/A)/ke(1,v),x[M+2]=_}}l.setAttribute("fiber",new Ye(x,3))}if(a){const x=new Uint8Array(this.pos.length/3).fill(1);for(const[g,p]of this.smooth)x.fill(0,g,p);l.setAttribute("cloth",new Ye(x,1))}const c=this.finish.some(x=>x>0);if(e.startsWith("arm")){const x=new Float32Array(this.pos.length);for(let g=0;g<this.pos.length;g+=3){const p=this.pos[g+1]+.252,A=this.pos[g+2]+.015,_=Ln(1,ke(0,(A-.043)/.112));x[g+1]=(p*(Re(.41)-1)+A*kt(.41))*_,x[g+2]=(-p*kt(.41)+A*(Re(.41)-1))*_}l.morphTargetsRelative=!0,l.morphAttributes.position=[new Ye(x,3)]}!r&&!a&&c&&l.setAttribute("finish",new a1(this.finish,1));const f=new ue(l,r?dd:a?hd:c?Ad:Kc);if(f.name=e,f.castShadow=f.receiveShadow=!0,!r&&!a)return f.position.set(i,s,o),t.add(f),f;const d=new Ne;d.name=e,d.position.set(i,s,o),t.add(d);const h=new _1;if(d.add(h),f.name=e+"Detail",h.addLevel(f,0),this.lenses){const x=this.lenses.mesh(f,"lenses");x.material=vd,x.castShadow=x.receiveShadow=!1}const u=new _e;for(const x in l.attributes)u.setAttribute(x,l.getAttribute(x));u.setIndex(this.far);const m=new ue(u,Kc);return m.visible=!1,m.castShadow=m.receiveShadow=!0,h.addLevel(m,13,.08),d}expressions(t){const e=new Float32Array(this.pos.length),i=new Float32Array(this.pos.length),s=new Float32Array(this.pos.length),o=new Float32Array(this.pos.length);for(const[r,a]of this.brows)for(let l=r;l<a;l+=3){const c=this.pos[l];s[l+1]=(c<0?8:-5)+xi(c)*.032}for(const[r,a]of this.iris)for(let l=r;l<a;l+=3)o[l]=3.25,o[l+1]=.9,o[l+2]=this.pos[l]>0?-1.07:1.07;for(let r=this.hairStart;r<this.pos.length;r+=3){const a=this.pos[r],l=this.pos[r+1],c=this.pos[r+2],f=ke(0,(xi(a)-212)/72)*ke(0,1-(l-170)**2/66e3)*Ln(1,ke(0,(100-c)/160));s[r]=3.8*f,s[r+1]=11*f,s[r+2]=-7.7*f}for(const[r,a,l]of this.eyes)for(let c=r;c<a;c+=3){const f=this.pos[c+1]-l,d=(Math.abs(this.pos[c])-77)*.28,h=1-Math.max(0,Math.abs(f-d)-27)/30;e[c+1]=Math.min(1,Math.max(0,h))*(d-f-6)*.95}for(let r=0;r<this.pos.length;r+=3){const a=this.pos[r],l=this.pos[r+1],c=this.pos[r+2];if(l<-85&&c>75){const f=Math.min(1,(-l-85)/86)*Math.min(1,(c-75)/86)*Math.exp(-a*a/18e3);i[r+1]=f*36,i[r+2]=-f*4}}t.morphTargetsRelative=!0,t.morphAttributes.position=[e,i,s,o].map(r=>new Ye(r,3))}}const fn=2*Ss,{sin:kt,cos:Re,abs:xi,pow:$0,exp:TA,max:ke,min:Ln,sqrt:Zl}=Math,Da=n=>new Zt(n),If=(n,t)=>Da(n).multiplyScalar(t),As=(n,t,e)=>Da(n).lerp(Da(t),ke(0,Ln(1,e))),De=(n,t=0)=>TA(-n*n-t*t);function hi(n,t,e,i,s=!0,o=!1){const r=n.pos.length/3,a=s?t:t+1,l=new Float32Array((e+1)*a*3),c=[],f=Da(0);for(let x=0;x<=e;x++)for(let g=0;g<a;g++){const[p,A,_,v,M=1]=i(g/t,x/e,g,x),y=x*a+g,w=x*a+(g+1)%a;l[3*y]=p,l[3*y+1]=A,l[3*y+2]=_,f.set(v).multiplyScalar(M),n.rgb.push(f.r,f.g,f.b),n.finish.push(bd.get(v)||0),g<t&&x<e&&(o?c.push(y,y+a,w,w,y+a,w+a):c.push(y,w,y+a,w,w+a,y+a))}const d=t>17?3:t>7?2:1,h=e>9?3:2;for(let x=0;x<e;x+=h)for(let g=0;g<t;g+=d){const p=g+d>=t?s?0:t:g+d,A=r+x*a+g,_=r+x*a+p,v=Ln(h,e-x)*a;o?n.far.push(A,A+v,_,_,A+v,_+v):n.far.push(A,_,A+v,_,_+v,A+v)}const u=new _e;u.setAttribute("position",new Ye(l,3)),u.setIndex(c),u.computeVertexNormals();const m=u.attributes.normal.array;for(const x of c)n.idx.push(x+r);for(let x=0;x<l.length;x++)n.pos.push(l[x]),n.nrm.push(m[x])}function Uo(n,t){const e=t*(n.length-1),i=Ln(n.length-2,Math.floor(e)),s=e-i,o=n[ke(0,i-1)],r=n[i],a=n[i+1],l=n[Ln(n.length-1,i+2)];return r.map((c,f)=>c+.5*s*(a[f]-o[f]+s*(2*o[f]-5*c+4*a[f]-l[f]+s*(3*(c-a[f])+l[f]-o[f]))))}function gn(n,t,e,i=7,s=e.length*2,o=!1){const r=n.pos.length;let a,l,c,f,d;hi(n,i,s,(h,u,m)=>{if(!m){const[_,v,M,y,w=y]=Uo(e,u);c=an(_,v,M),f=ke(1e-5,y),d=ke(1e-5,w);const S=an(...Uo(e,Ln(1,u+.005))).sub(an(...Uo(e,ke(0,u-.005)))).normalize();a||(a=xi(S.z)<.94?an(0,0,1):an(0,1,0)),l=S.clone().cross(a).normalize(),a=l.clone().cross(S).normalize()}const x=h*fn,g=o?1+.053*Re(5*x+2*u)+.021*kt(x*3+6*u):1,p=c.clone().addScaledVector(a,Re(x)*d*g).addScaledVector(l,kt(x)*f*g),A=o?.69+.2*Re(x*5+2*u)+.08*Re(4*x+5*u)+.11*kt(u*4)+.09*u:.91+.09*Re(x);return[...p.toArray(),t,A]}),o&&n.fiber.push([r,n.pos.length,i,1])}function Zs(n,t,e,i=20,s=(e.length-1)*2,o=null){e=e.map(([a,l,c,f=0,d=0,h=1])=>[a,l,c,f,d,h]);let r;hi(n,i,s,(a,l,c)=>{c||(r=Uo(e,l));const[f,d,h,u=0,m=0,x=1]=r,g=fn*a,p=[m+kt(g)*ke(1e-4,d),f,u+Re(g)*ke(1e-4,h),t,x];return o?o(p,g,l):p})}function CA(n,t,e){const i=t==="walker",s=i,o=t==="hunter",r=6498595,a=16171677,l=16314335,c=.95,f=77,d=22,h=18,u=-129,m=[[-237,6,118,101],[-226,67,171,44],[-202,119,189,-5],[-169,148,185,-51],[-126,168,186,-102],[-85,177,190,-142],[-40,184,190,-174],[0,183,187,-184],[40,182,178,-192],[78,187,190,-192],[125,189,181,-184],[175,174,157,-168],[212,133,118,-139],[242,69,55,-86],[249,2,-11,-17]];function x(S,b,E,B,O,Q){const D=xi(S),P=ke(O,0),H=De((D-78)/50,(b-19)/37),G=De((D-76)/72,(b-72-.29*(D-74))/23),U=De((D-117)/57,(b+45)/53),N=De((D-87+.48*(b+96))/10,(b+103)/51),J=De((D-109)/51,(b+140)/45),tt=De(S/72,(b-u)/55),at=De(S/30,(b-21)/69),_t=De(S/64,(b+206)/19),Ft=2.2*kt(b*.43-D*.102)*De((b-116)/26)+1.4*Re(b*.36+D*.14)*J,Ot=De((D-127)/20,(b+75)/53),j=De((D-13)/6,(b-69)/24),st=1.7*kt((b-.13*D)*.54)*De((b-112)/27,D/118),St=-20*H+17*G+29*U-12*N+20*J-41*tt+17*at+16*_t-7*j-4*Ot+Ft+st,Rt=(E+B)*.5+(E-B)*.5*(O>0?$0(O,.68):O)+St*P;if(!Q)return Rt;const yt=De((D-75)/58,(b+9)/27),Yt=De((D-152)/31,(b-20)/67),ce=As(a,15033432,.58*U+.19*Yt+.13*J);ce.lerp(Da(10306370),Ln(.9,P*(.43*yt+.7*H+.3*N+.47*tt+.14*_t)));const F=kt(b*.43+xi(S)*.088)+.58*kt(b*.94+.15*S),rt=kt(b*.32+S*.33)+kt(b*1.72-S*.92)+kt(S*1.8-b*2.7),ot=.79+.23*P+.09*G-.27*N-.19*yt-.25*De((b+238)/22)-.34*De((b-145)/36)+.037*rt+.089*F*(De((b-120)/41)+J+.7*U);return[S,b,Rt,ce,ot]}function g(S,b){let E=0;for(;E<m.length-2&&m[E+1][0]<b;)E++;const B=(E+ke(0,Ln(1,(b-m[E][0])/(m[E+1][0]-m[E][0]))))/(m.length-1),[,O,Q,D]=Uo(m,B);return x(S,b,Q,D,Zl(ke(0,1-(S/(O*c))**2)),!1)}hi(n,70,53,(S,b)=>{const[E,B,O,Q]=Uo(m,b),D=fn*S-.63*kt(fn*S);return x(B*c*kt(D),E,O,Q,Re(D),!0)});function p(S,b=11100241,E=1){gn(n,b,S.map(([B,O,Q])=>[B,O,g(B,O)+E,Q]),4,7)}for(let S=0;S<3;S++){const b=95+S*15;p([[-102,b+15,.1],[-44,b,1.3],[6,b-4,1.6],[58,b+2,1.1],[107,b+14,.1]],12745826)}const A=57,_=11745346,v=(S,b)=>{const E=Re(S)*A*b,B=u+kt(S)*h*b-12*Re(S)**2*b+5*Re(S)*b,O=213-31*(E/A)**2-8*kt(S)**2*b;return[E,B,O]};hi(n,32,5,(S,b)=>{const[E,B,O]=v(S*fn,.99*b);return[E,u+(B-u)*(.85+.15*b),O-13+6*b,As(2164241,6101282,b*.91)]},!0,!0);const M=n.pos.length;hi(n,36,5,(S,b,E,B)=>{const[O,Q,D]=v(S*fn,.86+b*.28),P=g(O,Q);return[O,Q,Math.max(D+kt(b*Ss)*8-5*b,P+3)*(1-b**5)+(P-3)*b**5,As(_,a,b**3),.74+.32*kt(b*Ss)-.24*kt(S*fn)]},!0,!0),n.fiber.push([M,n.pos.length,36,3]);for(let S=-3;S<3;S++){const b=(S+.5)*A*.274,E=u+h*Zl(1-(b/A)**2)-12*(b/A)**2+5*b/A,B=203-20*(b/A)**2;n.slab(16773073,b,E-4,B,A*.28,12,11,4,[0,.007*b,.003*b])}for(const S of Ti){let Q=function(N,J){const tt=f+O*N,at=Zl(ke(0,1-N*N)),_t=B+14*N+(J>0?24:28)*at*J,Ft=206-20*N-19*N*N-16*J*J*at*at;return[tt*S,_t,Ft]};var w=Q;const b=c*183*S;n.oval(14519918,b,-22,4,36,64,33,[0,.16*S,-.22*S]),n.oval(11424581,b+8*S,-16,27,17,38,10,[0,.2*S,-.22*S]),gn(n,a,[[b+6*S,-65,16,2],[b+24*S,-10,28,8],[b+22*S,23,23,9],[b,30,20,7],[b-13*S,6,24,2]]),gn(n,15902595,[[b,-41,31,1],[b+10*S,-14,38,6],[b+4*S,5,39,2]]);const E=n.pos.length,B=d+(S>0?1:-1)*3,O=47;hi(n,16,10,(N,J)=>{const[tt,at,_t]=Q(2*N-1,2*J-1);return[tt,at,_t,As(16775402,14530724,xi(2*N-1)**3+.45*J**3),.92-.44*J**5]},!1,S<0);for(const N of Ti){hi(n,16,4,(tt,at)=>{const[_t,Ft,Ot]=Q(tt*2-1,N),j=Ft+at*(N>0?25:-19);return[_t,j,(Ot+2)*(1-at)+at*(g(_t,j)-2)+8*kt(at*Ss),As(12744282,a,at),.79+.2*kt(at*Ss)]},!1,N*S<0);const J=[];for(let tt=-5;tt<=5;tt++){const[at,_t,Ft]=Q(tt*.2,N);J.push([at,_t,Ft+1,(N>0?4.6:2.4)*(1-.023*tt*tt)])}gn(n,N>0?4993071:10377034,J,6,20)}const D=n.pos.length,P=13014854;hi(n,28,7,(N,J,tt,at)=>{const _t=[.01,8,11,12,16,18,19,20][at],Ft=N*fn,Ot=Re(Ft)*_t,j=kt(Ft)*_t,st=(Ot-8)/O,St=(j-14*st)/28,Rt=[zi,zi,zi,3495764,P,P,1386036,4075566][at];return[(f-8+Ot)*S,B-2+j,209-20*st-19*st*st-16*St*St,Rt,1-.49*kt(Ft)+.11*kt(13*Ft)]},!0,S>0),n.oval(16777215,S*(f-8)-7,B+6,212+2*S,5.9,5.9,4),n.oval(16777210,S*(f-8)+7,B-9,211-2*S,2.4,2.4,3),n.eyes.push([E,n.pos.length,B]),n.iris.push([D,n.pos.length]),n.fiber.push([D,n.pos.length,28,2]),p([[38*S,-12,.2],[67*S,-24,2.2],[104*S,-16,2.1],[139*S,19,.1]]),p([[63*S,-36,.2],[99*S,-29,1.7],[127*S,-7,.2]],12216405);for(let N=-1;N<=1;N++)p([[129*S,29+N*6,.2],[143*S,31+N*11,1.6],[157*S,34+N*19,.1]]);p([[57*S,-51,.1],[80*S,-82,2],[104*S,-131,2.3],[106*S,-154,.1]],11032131),p([[75*S,-167,.1],[101*S,-174,1.6],[125*S,-163,.1]],11756625),p([[9*S,54,.1],[13*S,74,1.6],[23*S,85,.1]],9850694);for(let N=0;N<5;N++){const J=S*(118+kt(N*3.1+S)*16),tt=-48+kt(N*5.2)*11;n.oval(12741713,J,tt,g(J,tt)+1,1.4+N*.34,1.1+N*.29,1.4)}p([[26*S,81,.1],[32*S,98,1.3],[65*S,111,.1]],9982272),p([[49*S,-21,.1],[76*S,-36,1.4],[106*S,-30,.2],[120*S,-18,.1]],11163461),p([[59*S,-173,.1],[88*S,-182,1.5],[121*S,-176,.1]],11494224),p([[105*S,-82,.1],[119*S,-111,1.5],[124*S,-141,.3]],12020820);const H=n.pos.length,G=6441536,U=(S+1)*3;gn(n,G,[[17*S,43,208,2],[36*S,55,210,10],[86*S,80+U,196,12],[130*S,91+U,161,10],[153*S,78,130,1]],12,15,!0),n.brows.push([H,n.pos.length]);{const J=[[20,-14,248],[49,0,234],[109,1,224],[151,-11,190],[131,-43,212],[79,-55,233],[30,-40,243]].map(([_t,Ft,Ot])=>[S*_t,Ft,Ot]);n.bend(r,4.7,J,!0);const tt=new ao(J.map(_t=>an(..._t)),!0),at=[S*83,-22,230];n.lenses||(n.lenses=new xs),hi(n.lenses,28,5,(_t,Ft)=>{const Ot=tt.getPoint(_t).lerp(an(...at),1-Ft);return[Ot.x,Ot.y,Ot.z+6*(1-Ft*Ft),Ur]}),n.line(r,5,[S*146,-6,194],[S*195,24,2]),n.oval(15056243,S*149,-4,201,4.6),n.oval(14130255,S*184,-74,32,12),n.oval(16774365,S*184,-95,32,18,21,18),n.oval(16777215,S*180,-90,47,5)}}const y=.9;Zs(n,a,[[-66,4,7,203],[-57,24,21,212],[-44,43*y,36*y,221],[-24,41*y,44*y,224],[-7,31*y,33,214],[29,23,23,200],[67,20,18,185],[87,9,7,176]],26,23,([S,b,E],B)=>[S,b,E,As(a,14706518,.74*De((b+35)/30)),.88+.12*Re(B)-.39*De((b+62)/15)]);for(const S of Ti)n.oval(14976362,S*35*y,-43,215,22,17,23),n.oval(6500397,S*31*y,-53,236,12,6.6,8,[.36,0,.24*S]),gn(n,15768957,[[24*S*y,-51,238,1],[35*S*y,-47,239,3.9],[45*S*y,-50,232,1.8]],6,8);n.bend(r,4,[[-24,-14,252],[0,-3,257],[24,-14,252]]),n.hairStart=n.pos.length,RA(n,s,o,i,e,l)}function RA(n,t,e,i,s,o,r){const a=(l,c=o,f=12,d=12)=>{if(gn(n,c,l,ke(5,f),ke(6,d),!0),f>=10&&l[1][3]>22&&l[1][2]>-30){const h=l.map(([u,m,x,g],p)=>[u+g*.16*kt(1.3*p),m+g*.24,x+g*.925,Ln(2.15,g*.082)]);gn(n,As(c,16776432,.46),h,4,8)}};Zs(n,9670808,[[-78,28,58,-114],[-6,142,107,-92],[109,187,115,-64],[159,166,135,-21],[206,67,62,-8],[215,1,1,0]],28,12);{Zs(n,14144981,[[131,170,151,-12],[201,207,186,-16],[249,173,165,-13],[289,83,106,-40],[302,1,1,0]],36,14);{Zs(n,10824501,[[243,105,107,-90],[270,143,120,-91],[280,95,96,-75]],20,6);for(let l=0;l<12;l++){const c=fn*l/12,f=(d,h,u,m)=>[kt(c+m)*h,d,-82+Re(c+m)*h,u];a([f(255,87,9,0),f(311,109,40,.35),f(368,73,41,.75),f(365,19,23,1.3),f(326,17,5,1.5)],l%2?14734530:12433332,9,11)}}for(const l of Ti){for(let c=0;c<6;c++){const f=c%3===0?13421003:c%3===1?15460315:14275533;c%2===0&&a([[18*l,154+12*c,153-16*c,17],[(92+c*7)*l,209-c*18,153-c*7,48],[(172+c*8)*l,195-c*27,97-c*8,58],[214*l,214-c*37,16-c*6,43],[187*l,253-c*49,-89-c*8,40],[86*l,238-c*56,-149,6]],f,14,16)}for(let c=0;c<4;c++){a([[98*l,234,96-57*c,29],[156*l,262-37*c,59-68*c,63],[228*l,223-46*c,-22-49*c,59],[197*l,126-47*c,-155,44],[114*l,42-37*c,-219+11*c,3]],c%2?o:11711422),a([[57*l,175,149,2],[155*l,205-11*c,164-c*13,5],[213*l,133-17*c,113-30*c,3],[243*l,132-19*c,-4,.3]],o,5,10);const f=233-c*18;gn(n,16776436,[[30*l,163,167,1],[98*l,f,185-c*8,2.6],[154*l,f-7,161-c*9,2.4],[199*l,f-21,113-c*11,.4]],5,9)}}for(let l=0;l<4;l++){const c=l<2?1:-1;a([[18*c,142,156,8],[c*(17+22*l),204,192-8*l,35],[c*(68+20*l),267,135-13*l,48],[c*(129+9*l),266-l*16,65-13*l,38],[c*167,230-l*21,33-12*l,2]],l%2?13947861:o,14,14)}}}function BA(n,t,e){const s=e,o=.224,r=[[-.049,.183,.141,-.001],[-.038,.212,.157,.003],[-.01,.22,.166,.003],[.034,.221,.173,.006],[.067,.23,.186,.011],[.14,o,.19,.014],[.23,o*.97,.189,.015],[.317,.222,.179,.014],[.397,.247,.165,.014],[.44,.252,.148,.014],[.469,.224,.128,.018],[.492,.166,.107,.026],[.521,.096,.082,.041]];function a(c,f){const[d,h,u,m]=Uo(r,f),g=(kt(c*15+f*5)*.004+kt(c*8-f*9)*.004+kt(c*2+f*56)*.003)*(.5+.7*De((f-.36)/.3))-.011*De((f-.29-.02*kt(6*c))/.03),p=.88+g*13-.31*De((f-.99)/.13)-.25*De((f-.12)/.095)-.26*De((xi(kt(c))-1)/.18);return[kt(c)*(h+g),d,m+Re(c)*(u+g),s,p]}const l=n.pos.length/3;Zs(n,14455141,[[.436,.115,.126,.05],[.505,.094,.106,.066],[.564,.09,.097,.083],[.646,.105,.115,.101]],18,10,([c,f,d,h])=>[c,f,d,h,.58+.13*kt(f*190)]),n.smooth.push([l,n.pos.length/3]),hi(n,38,31,(c,f)=>{const[d,h,u,m,x]=a(c*fn,f);return[d,h,u,m,x*(.95+.045*Re(44*c*fn))]});{const c=As(s,Ur,.075);hi(n,16,16,(f,d)=>{const h=(f-.5)*(d*.8+.38),[u,m,x,,g]=a(h,.44+.56*d);return[u,m,x+.0095,s,g]},!1);for(const f of Ti){const d=[];for(let u=0;u<11;u++){const m=u/10,x=f*(.088+m*m*.69),[g,p,A]=a(x,m);d.push([g,p,A+.018,.013+m*.006])}gn(n,s,d,10,26,!0);const h=d.map(([u,m,x])=>[u-.007*f,m,x+.014,.002]);gn(n,c,h,5,21),hi(n,7,17,(u,m)=>{const x=f*(.087+m*m*.69+u*(.19+.45*m)),[g,p,A,,_]=a(x,m);return[g,p,A+.014*(1-u)+.003,s,_*(1.17-.33*u+.064*kt(u*43))]},!1,f<0)}for(const f of Ti)for(const d of Ti){const h=[];for(let u=0;u<=31;u++){const m=.112+.618*u/31,x=f*(.362+m*m*.989+.05*d*kt(m*49)),[g,p,A]=a(x,m);h.push([g,p,A+.016+.004*d*Re(m*49),.0058])}gn(n,As(s,Ur,.079),h,5,39)}for(let f=0;f<4;f++){const[,d,h]=a(0,.204+f*.081);n.oval(5648933,0,d,h+.009,.016,.016,.005),n.oval(13602114,0,d,h+.012,.013,.013,.006),n.oval(15912065,-.003,d+.003,h+.017,.005,.005,.002)}}{for(let f=0;f<3;f++){const d=[];for(let h=0;h<=16;h++){const u=fn*(h-8)/16,m=(.131-.006*f)*kt(u),x=.06+(.138+.009*f)*Re(u),g=.51-.026*f+.014*kt(2*u+f*.8)-.023*Re(u);if(d.push([m,g,x,.035]),h%2===f%2&&Re(u)>.1){n.oval(16764294,m,g,x+.036,.007);for(let p=0;p<4;p++){const A=p*Ss*.5+.42;n.oval(16304572,m+.011*Re(A),g+.011*kt(A),x+.035,.005,.005,.003)}}}gn(n,If(12535905,.7+.14*f),d,8,31)}const c=1;gn(n,12535905,[[c*.122,.448,.193,.017],[c*.071,.451,.219,.04],[c*.047,.411,.221,.046],[c*.034,.391,.228,.013]],12,12,!0);for(const f of Ti){gn(n,12535905,[[c*.06,.424,.218,.023,.023],[c*.07+f*.044,.363,.224,.041,.016],[c*.073+f*.077,.301,.214,.047,.015],[c*.094+f*.105,.278+.018*f,.197,.036,.009],[c*.094+f*.093,.242+.013*f,.195,.006,.003]],12,16,!0);for(let d=0;d<4;d++)n.oval(16762759,c*.078+f*(.037+d*.014),.386-.031*d,.239,.006)}}}function IA(n,t,e=0,i=0,s=0){Zs(n,EA,[[-.401,.066,.111,.038],[-.383,.081,.139,.043],[-.354,.079,.139,.04],[-.33,.074,.1,.011],[-.292,.063,.071,-.009]],16,8,([r,a,l,c])=>[e+r,i+a,s+l,c,.85+.14*De((a+.35)/.016)]),n.slab(zi,e,i-.401,s+.037,.165,.041,.269,.019);for(let r=0;r<3;r++)n.slab(12554858,e,i-.309-.011*r,s+.068+.021*r,.079,.007,.012,.003)}function $u(n,t,e,i,s,o,r=!1){const a=x=>an(...e).lerp(an(...i),x).toArray(),l=x=>an(...t).lerp(an(...e),x).toArray(),c=[[...l(-.27),.02],[...l(-.15),.067],[...l(.1),.093],[...l(.37),.082],[...l(.5),.079],[...l(.68),.086],[...l(.76),.073],[...l(.86),.083],[...l(.92),.078],[...e,.079],[...a(.15),.077],[...a(.3),.084],[...a(.35),.077],[...a(.5),.074],[...a(.61),.077],[...a(.67),.065],[...a(.72),.072],[...a(.82),.054],[...a(.86),.045]],f=n.rgb.length;if(gn(n,s,c,13,30),r){for(let x=0;x<=30;x++)if(!((x+1)%5<2))for(let g=0;g<13;g++){const p=f+(13*x+g)*3;n.rgb[p]=.91,n.rgb[p+1]=.765,n.rgb[p+2]=.57}}gn(n,If(s,.88),[[...a(.721),.065],[...a(.75),.067],[...a(.842),.064],[...a(.857),.054]],18,8,!0);const d=n.pos.length/3;n.line(14920314,.046,a(.77),i,.04,12);const[h,u,m]=i;n.oval(15246713,h,u,m-.006,.058,.055,.059);for(let x=0;x<4;x++){const g=o*(x-1.5)*.026,p=.053-.007*xi(x-1.16);gn(n,15902840,[[h+g,u+.022,m-.025,.01],[h+g,u+.045,m+.013,.018],[h+g,u+.027,m+p,.017],[h+g,u-.016,m+p,.016],[h+g,u-.031,m+.032,.013],[h+g,u-.028,m+.021,.005]],8,8),n.oval(16299150,h+g,u-.016,m+p+.014,.008,.01,.004),n.oval(14847077,h+g,u+.029,m+p+.012,.012,.003,.003),x===2&&o===1&&n.add(new rs(.017,.004,5,12),gd,[h+g,u+.008,m+p],[1,1,1],[Ss/2,0,0])}gn(n,15507053,[[h-.041*o,u-.013,m-.03,.01],[h-.054*o,u+.013,m+.006,.026],[h-.038*o,u+.045,m+.033,.022],[h-.009*o,u+.046,m+.047,.02],[h+.009*o,u+.039,m+.054,.005]],10,10),n.oval(16763556,h-.015*o,u+.053,m+.061,.012,.01,.004),n.smooth.push([d,n.pos.length/3])}function PA(n,t,e,i,s,o,r,a=!1,l=!1){const c=l?xd:xa,f=(h,u,m)=>[t+o*m*r,e+s*h,i+s*u],d=(h,u,m)=>n.line(h,s*u,[t,e,i],f(0,0,m),s*u,a?24:12);if(a){const h=[[-.5,.65],[-.5,.835],[-.451,.939],[-.326,.989],[-.178,1],[.178,1],[.326,.989],[.451,.939],[.5,.835],[.506,.743],[.5,.623]];hi(n,30,10,(m,x,g,p)=>{const[A,_]=h[p];return[...f(_*kt(m*fn),_*Re(m*fn),A),p===1||p===9?2961459:zi,.95+.05*Re(m*12*fn)]},!0,r>0),d(zi,.677,-.416),d(Ur,.769,.512),d(c,.655,.53),d(zi,.575,.546);for(let m=0;m<10;m++){const x=m*fn/10,g=p=>f(p*Re(x),p*kt(x),.557);n.line(c,.014,g(.263),g(.58),.022,5)}d(c,.365,.593),n.oval(c,t+.576*r*o,e,i,o*.208,s*.325,s*.325);const u=(m,x,g,p)=>n.add(new rs(m*s,x,5,24),p,f(0,0,g),[1,1,1],[0,Ss/2,0]);u(.607,.009,.545,c),u(.826,.007,.506,3487807),n.oval(zi,t+.768*r*o,e,i,o*.058,s*.135,s*.135)}else n.line(zi,s,[t-o/2,e,i],[t+o/2,e,i],s,16),d(xa,.69,.51),d(pd,.54,.55),d(xa,.38,.59),n.oval(Ur,t+.55*r*o,e,i,o*.11,s*.17,s*.17)}function DA(n,t){const e=new xs,i=new xs,s=t?12395845:1674129;for(const a of Ti){const l=.322*a;e.bend(s,.026,[[l,.109,.588],[l,.63,.388],[l,.858,.32],[l,.87,.179]]),e.line(s,.027,[l,.096,-.07],[l,.682,.378]),e.line(zi,.031,[l,.87,.167],[l,.87,.354]),e.line(xa,.016,[l,.705,.381],[l,.855,.33]),e.oval(pd,l,.498,.298,.047),PA(i,l,0,0,.109,.055,a),i.oval(Ur,l+.031*a,.051,0,.011)}const r=i.mesh(n,"frontWheel",0,.109,.593).clone();r.name="backWheels",r.position.z=-.077,n.add(r),e.line(s,.026,[-.326,.49,.468],[.326,.49,.468]),e.slab(zi,0,.551,.419,.584,.068,.291,.03),e.slab(11417415,0,.39,.514,.552,.25,.237,.035);for(let a=-2;a<3;a++)e.slab(16766370,a*.103,.39,.634,.018,.215,.005);for(let a=-1;a<=1;a++)e.slab(16766370,0,.39+a*.073,.636,.494,.014,.005);e.mesh(n,"walker")}function UA(n,t,e=!1){const i=new Ne,s=!e&&n==="walker",o=n==="hunter",r=t?3500118:6318126,a=t?3357005:6834500;s&&DA(i,t);const l=new Ne;l.name="hips",i.add(l),l.position.set(0,.795,s?-.193:0);const c=new xs;BA(c,n,r),c.oval(a,0,.01,0,.213,.113,.148);for(const h of Ti){{const u=new xs,m=new xs;Zs(u,a,[[-.436,.016,.027,.02],[-.395,.075,.075,.014],[-.356,.084,.085,.011],[-.329,.078,.081,.007],[-.278,.086,.093,.003],[-.196,.094,.1,0],[-.092,.1,.111,0],[0,.105,.119,0],[.052,.083,.086,0]],13,15),Zs(m,a,[[-.316,.064,.068],[-.299,.074,.071],[-.275,.076,.073],[-.25,.067,.067],[-.223,.074,.079],[-.142,.081,.085],[-.083,.076,.084],[-.044,.08,.08],[.012,.077,.075],[.048,.042,.041]],12,15),gn(m,If(a,.73),[[h*.069,-.287,.008,.002],[h*.078,-.142,.005,.003],[h*.078,-.03,.005,.002]],5,8);const x=new xs;IA(x,o,0,.344,0);const g=u.mesh(l,"thigh"+h,h*.111),p=m.mesh(g,"shin"+h,0,-.364);x.mesh(p,"shoe"+h,0,-.344)}if(s){const u=s?[h*.322,.115,.468]:[h*.321,.382,.596],m=s?[h*.322,.166,.206]:[h*.312,.274,.278];$u(c,[h*.218,.408,.036],m,u,r,h)}else{const u=new xs,m=e?[h*.094,-.366,.235]:[h*.094,-.209,.265];$u(u,[0,0,0],[h*.106,-.252,-.015],m,r,h,n==="foot"),u.mesh(l,"arm"+h,h*.229,.419,.03)}}const f=c.mesh(l,"torso");if(!s)for(const h of Ti)f.add(l.getObjectByName("arm"+h));const d=e||n==="foot"?null:Oc.get(n+(1-t));if(d)f.add(d.getObjectByName("head").clone());else{const h=new xs;if(CA(h,n,t),e){for(const{pos:m}of h.lenses?[h,h.lenses]:[h])for(let x=0;x<m.length;x+=3){const g=xi(m[x]),p=m[x+1],A=m[x+2];if(A<120)continue;const _=(77-g)*.248*De(((p-38)/79)**2,((g-80)/102)**2),v=(48*De((g-81)/44)+ke(0,-p-124)*.5)*De((p+138)/61,g/181);m[x+1]+=(_+v)*Ln(1,(A-120)/40)}for(const[m,x]of h.iris)for(let g=m;g<x;g+=3)h.pos[g]+=Math.sign(h.pos[g])*(h.pos[g+1]-22)*.235;for(const[m,x]of h.brows)for(let g=m;g<x;g+=3)h.pos[g+1]+=28-xi(h.pos[g])*.19}h.mesh(f,"head",0,.704,.117).scale.setScalar(87e-5)}return i}function LA(n,t,e,i,s){const r=.021*kt(e)*i,l=.74+.016*(.5-.5*Re(2*e-.605*fn))*i;n.hips.rotation.z=r,n.hips.position.y=l,n.torso.rotation.x=.066+.014*i,n.torso.rotation.y=.019*i*kt(e);const c=.364,f=.344;for(const d of Ti){const h=((e/fn+(d===1?0:.5))%1+1)%1,u=h<.605,m=u?h/.605:(h-.605)/(1-.605),x=u?0:kt(m*Ss),g=s*.605,p=u?g*(.5-m):g*(-.5+m-.299*kt(m*fn)),_=i*.28*(u?-.167+.372*m:.205-.372*m+.716*kt(m*fn)*x),v=.077*Re(_)+.037*kt(_)+.131*xi(kt(_)),M=x*x*i*.098,y=l+d*.111*kt(r)-v-M,w=Ln(.7079,ke(.076,Math.hypot(p,y))),S=-Math.atan2(p,y)-Math.acos((c*c+w*w-f*f)/(2*c*w)),b=Math.acos((w*w-c*c-f*f)/(2*c*f));n["thigh"+d].rotation.x=S,n["shin"+d].rotation.x=b,n["shoe"+d].rotation.x=_-S-b}}function FA(n,t=0){const e=t&1,i=n+e;Oc.has(i)||Oc.set(i,UA(n,e));const s=Oc.get(i).clone(),o={};s.traverse(d=>{d.name&&(o[d.name]=d)});const r=n==="walker",a=kt(1.3*t);o.head.scale.x*=1+.082*a,o.head.scale.y*=1-.045*a,o.hips.position.y;let l=t%37*1.73,c=t%37*1.39;function f(d,h=0){c+=d*(1+.1*a);const u=Math.abs(h),m=(1+a*.049)*(5.2+Ln(5.1,u*3.55)),x=Ln(1,u/.82),g=Ln(.725,u*fn/(m*ke(x,.55)));l+=d*m*x,o.frontWheel.rotation.x+=d*u/.109,o.backWheels.rotation.x+=d*u/.109,LA(o,r,l,x,g);const p=o.headDetail.morphTargetInfluences,A=.72*c+.16*kt(2*c),_=$0(ke(0,kt(A*4.2)),3),v=kt(c*2.2)+.18*kt(c*6.2);p[0]=$0(ke(0,Re(c*2.15+1.6+.47*kt(c*1.161))),178),p[1]=.13*(.5+.34*kt(c*16)+.16*kt(c*23))*(1-.83*_),p[2]=.34*kt(c*4.8)+.31*kt(c*8.6)+.32*_,p[3]=-.7*v+.19*kt(c*7.7),o.head.rotation.x=-o.torso.rotation.x+.041*kt(c*6)-.12*_,o.head.rotation.y=-.83*o.torso.rotation.y+.122*v,o.head.rotation.z=.058*kt(c*3.3)+.048*kt(l)*x,o.head.position.y=.704+.005*kt(4*c)+.009*_}return f(0,0),{root:s,update:f}}const{PI:Rs,sin:he,cos:Tn,min:Lr,max:Mr,abs:ts,hypot:NA}=Math,Js=2*Rs,Ci=(n,t,e)=>Pn.smoothstep(n,t,e),Aa=Pn.lerp,si=16760633,Fr=16773024,$s=10176791,Ua=16773070,to=12587050,vr=225369,jc=889719,oo=6295334,Md=3217192,OA=new L(0,1,0);function GA(){const n=document.createElement("canvas"),t=n.getContext("2d"),e=80,i=200,s=8;n.width=i*s,n.height=e*s;const o=["   #   #   "," #  # #  # ","  # ### #  ","#  # # #  #"," #### #### ","  #  #  #  ","##### #####","  #  #  #  "," #### #### ","#  # # #  #","  # ### #  "," #  # #  # ","   #   #   "],r=["   #   ","  ###  ","   #   ","  ###  "," ##### ","  ###  "," ##### ","#######","   #   "],a="#fff4d9",l="#006350",c="#ffbd45",f="#930d28";function d(u,m){const x=m%4,g=u%4;if([8,17,45,63,74].includes(m))return c;if([9,15,20,43,47,61,72].includes(m))return a;if(m>=49&&m<=59){const p=m-49;return p===5&&u%10===5?c:r[p-1]?.[u%10-2]==="#"?a:l}if(m>=22&&m<=41){const p=u%20;if(o[m-25]?.[p-5]==="#")return a;if(p>15||p<5){const A=Lr(p,20-p),_=A+ts(m-31);if(_===3)return c;if(_<2)return a}if(p===10&&m===31)return c}if(m>=10&&m<=14||m>=65&&m<=70){const p=m>=65?m-65:m-10;return Math.abs(4-u%8)===p?a:p%2===0&&u%4===0?c:f}return u%10===5&&m%10===1?"#fc7270":x===g?"#e11d34":"#cd122d"}t.lineCap="round";for(let u=0;u<e;u++)for(let m=0;m<i;m++){const x=d(m,u),g=m*s,p=u*s;t.fillStyle=x,t.fillRect(g,p,s,s),t.fillStyle="rgba(40,0,20,.2)",t.fillRect(g,p,s,s);for(const A of[-1,1])t.strokeStyle=x,t.lineWidth=3.55,t.beginPath(),t.moveTo(g+4+A*2.35,p+.5),t.lineTo(g+4+A*.63,p+6.6),t.stroke(),t.lineWidth=.85,t.strokeStyle="rgba(255,235,214,.34)",t.stroke()}const h=new ro(n);return h.wrapS=Oo,h.anisotropy=4,h.colorSpace=mn,h}class es{p=[];n=[];c=[];ids=[];stamp(t,e,i,s,o,r=1,a=1,l=1,c=0,f=0,d=0){const h=new Se().makeRotationFromEuler(new ri(c,f,d,"YXZ"));h.scale(new L(r,a,l)),h.setPosition(i,s,o);const u=new fe().getNormalMatrix(h),m=new L,x=new Zt(e),{position:g,normal:p}=t.attributes,A=this.p.length/3;for(let _=0;_<g.count;_++){m.fromBufferAttribute(g,_).applyMatrix4(h),this.p.push(m.x,m.y,m.z),m.fromBufferAttribute(p,_).applyNormalMatrix(u),this.n.push(m.x,m.y,m.z);const v=.95+.15*m.y;this.c.push(v*x.r,v*x.g,v*x.b)}for(let _=0;_<(t.index?.count??g.count);_++)this.ids.push(A+(t.index?.array[_]??_))}oval(t,e,i,s,o,r=o,a=o,...l){this.stamp(o<.023?th:kA,t,e,i,s,o,r,a,...l)}box(t,e,i,s,o,r,a,...l){this.stamp(HA,t,e,i,s,o,r,a,...l)}fur(t,e,i,s,o,r,a){for(let l=0;l<a;l++){const c=Js*l/a,f=t+s*he(c),d=e+.002*Tn(3*c)+.14*r*he(l*7),h=i+o*Tn(c);this.stamp(zA,l%3?Ua:16775915,f,d,h,r*(1.22+.16*Tn(l*13)),r*(1.15+.12*he(7*l)),r,.36*he(l),c,.29*Tn(l*4)),this.stamp(th,l%2?16378834:16774876,f+r*.82*he(c+.45),d+.28*r*he(l*3),h+r*.82*Tn(c+.45),.61*r,.66*r,.34*r,.23,c,.38*Tn(l*2))}}mesh(t,e){const i=new _e;for(const[o,r]of[["position",this.p],["normal",this.n],["color",this.c]])i.setAttribute(o,new Qt(r,3));i.setIndex(this.ids);const s=new ue(i,e);return s.castShadow=s.receiveShadow=!0,t.add(s),s}}const kA=new Ze(1,14,10),th=new Ze(1,8,6),zA=new Ze(1,10,7),HA=new Xo(1,1,1,1,.12),Zc=new sn(1,1,1,18),Lo=new rs(1,.13,7,28),tf=new sn(.89,1,1,20);function VA(n,t,e,i,s=1){for(const o of[-1,1])for(let r=0;r<4;r++){const a=(.013+r*.015)*s;n.oval(r%2?vr:jc,t+o*a,e+.52*a,i-.16*a,(.033-r*.004)*s,.016*s,.012*s,0,.2*o,.54*o)}for(const[o,r]of[[-.015,.004],[.015,.004],[0,-.015]])n.oval(oo,t+o*s,e+(r-.004)*s,i,.017*s),n.oval(15733554,t+o*s,e+r*s,i+.004*s,.016*s),n.oval(16756097,t+(o-.004)*s,e+(r+.005)*s,i+.018*s,.004*s)}function eh(n,t){const e=t?152:96,i=t?96:60,s=new ni(1,1,e,i),{position:o,uv:r}=s.attributes,a=[[.327,.048,.045],[.29,.19,.132],[.239,.26,.17],[.17,.264,.216],[.09,.27,.24],[.021,.265,.255],[-.05,.275,.26],[-.116,.3,.265],[-.215,.31,.267],[-.288,.314,.273],[-.336,.31,.27],[-.345,.19,.17],[-.348,.012,.014]],l=new ao(a.map(c=>new L(...c)));for(let c=0;c<=i;c++){const f=c/i,d=l.getPoint(f);for(let h=0;h<=e;h++){const u=c*(e+1)+h,m=Js*(h/e-.5);let x=1+.016*Tn(8*m+5*f)+.013*he(14*m)*f;if(t){const _=he(m)**4,v=f-.51-.038*he(3*m+.3);x+=.017*Math.exp(-m*m*56)-.012*Math.exp(-((ts(m)-.127)**2)*630),x+=.036*_*Math.exp(-v*v*46)*he(72*v+2.6*m),x+=.009*Tn(29*m+he(11*f))*Ci(f,.46,.74),x+=.018*_*he(52*f+2*Tn(3*m))*Math.exp(-((f-.257)**2)*82)}const g=n?1.043*he(Rs*f):d.y,p=n?1.06*Tn(Rs*f):d.x,A=n?1.047*he(Rs*f):d.z;o.setXYZ(u,g*x*he(m),p,A*x*Tn(m)+(n?0:.025)),r.setXY(u,h/e,1-f)}}return s.computeVertexNormals(),s}function QA(n,t,e){const i=eh(!1,e),s=eh(!0,e);i.morphAttributes.position=[s.attributes.position],i.morphAttributes.normal=[s.attributes.normal];const o=new We({map:GA(),roughness:.89});if(e){const h=new Uint8Array(4096);for(let m=0;m<64;m++)for(let x=0;x<64;x++){const g=ts((x+.5)/64-.5),p=1-(m+.5)/64,A=g-.318+.233*p;h[m*64+x]=Math.round(255*Math.exp(-39*A*A)*(.58+.42*he(Rs*p)))}const u=new vf(h,64,64,sl);u.wrapS=u.wrapT=Oo,u.repeat.set(200,80),u.magFilter=wi,u.minFilter=xp,u.generateMipmaps=!0,u.needsUpdate=!0,o.bumpMap=u}const r=new ue(i,o);r.castShadow=r.receiveShadow=!0,n.add(r);const a=new es;a.fur(0,0,.025,.298,.253,.039,42);const l=a.mesh(n,t),c=new es;for(let d=-1;d<=1;d++){const h=d*.099;c.oval(oo,0,h,.001,.031,.031,.013),c.oval($s,0,h,.015,.025,.025,.014),c.oval(si,0,h,.023,.022,.022,.014),c.oval(Fr,-.006,h+.009,.035,.008,.005,.003),e&&(c.stamp(Lo,Fr,0,h,.031,.018,.018,.019),c.stamp(Lo,$s,0,h,.036,.009,.009,.011),c.box(oo,0,h,.039,.009,.002,.003));for(const u of[-1,1])c.oval($s,u*.004,h,.037,.0026)}const f=c.mesh(n,t);return d=>{r.morphTargetInfluences[0]=d,e&&(o.bumpScale=59e-5+.00125*d),l.position.y=Aa(-.297,-.941,d),l.scale.set(1+.35*d,1+.55*d,1+.74*d);const h=Ci(he(n.rotation.x),.74,.94);f.position.set(0,.01,Aa(.279,1.055,d)*(e?1.014:1)-.132*h),f.scale.setScalar(1+d*.94)}}function WA(n,t){const e=new es;for(let o=0;o<4;o++)e.oval(o%2?vr:479295,0,.018*o,0,.261-.014*o,.063,.217-.01*o,0,0,.04*Math.cos(o*.84));for(let o=0;o<83;o++){const r=Js*o/83;e.oval(o%2?vr:556389,.25*he(r),-.004+.016*he(r),.207*Tn(r),.019,.05,.019,.16,r,.29)}e.fur(0,-.065,0,.252,.214,.041,40),e.stamp(Lo,$s,0,-.091,.258,.026,.03,.021),e.oval($s,0,-.136,.264,.054,.056,.055),e.oval(si,0,-.13,.267,.052,.054,.056),e.stamp(Lo,Fr,0,-.127,.267,.052,.052,.049,Rs/2),e.oval(Fr,-.017,-.103,.308,.011,.008,.006),e.oval(Md,0,-.153,.318,.007,.008,.004),e.box($s,0,-.166,.312,.003,.022,.01);for(const o of[-1,1])e.oval(oo,o*.047,-.034,.261,.052,.034,.028,0,0,o*.14),e.oval(to,o*.054,-.03,.276,.047,.03,.022,0,0,o*.26),e.oval(15677256,o*.067,-.018,.291,.031,.011,.009,0,0,o*.28),e.box(to,o*.041,-.066,.262,.031,.079,.017,0,0,o*.55);e.oval(to,0,-.032,.286,.024,.026,.023);const i=e.mesh(n,t),s=[];for(const o of[-1,1]){const r=new es,a=o<0?.29:.39;r.box(vr,0,-a/2,0,.111,a,.038);for(const c of[-1,1])r.box(jc,c*.047,-a/2,0,.006,a,.039);for(let c=0;c<3;c++)r.box(c===1?si:Ua,0,-a+.024+.016*c,0,.112,.009,.041);for(let c=0;c<8;c++)r.oval(c%2?vr:jc,.014*(c-3.5),-a-.02+.008*he(c*3),0,.007,.035,.01,0,0,.08*he(c));const l=r.mesh(i,t);l.position.set(o*.05,-.01,-.212),s.push(l)}return(o,r,a,l)=>{i.position.set(0,r-.23*(1+o*.67),.008+.56*o),i.scale.setScalar(1+o*.65);for(let c=0;c<2;c++)s[c].rotation.set(.46+l*(.6+.17*Tn(8*a+c))+.46*o,0,(c?1:-1)*.23+.14*he(5*a-c))}}function YA(n,t,e){const i=new es,s=new es,o=new es;i.stamp(tf,to,0,.146,0,.1,.292,.098),i.oval(13570861,0,.015,0,.101,.102,.099),i.oval(10817835,0,.28,0,.09,.092,.09);for(let m=0;m<5;m++)i.stamp(Zc,m===2?si:m===1||m===3?oo:Ua,0,.13+m*.012,0,.098,.012,.097);s.stamp(tf,to,0,.116,0,.093,.233,.091),s.oval(to,0,.002,0,.094,.094,.093);for(let m=0;m<3;m++)s.oval(12456231,0,.053+m*.026,0,.096-m*.003,.025,.094-m*.003,.09*m);s.stamp(Zc,si,0,.17,0,.091,.022,.091),s.fur(0,.205,0,.077,.077,.033,17),o.oval(86334,0,.048,0,.073,.092,.066),o.oval(vr,0,.082,0,.076,.084,.063),o.oval(jc,-.061*e,.049,.019,.036,.059,.038,0,0,.55*e);for(let m=0;m<4;m++)o.oval(687466,(m-1.5)*.032,.12,0,.025,.04,.045);for(let m=0;m<4;m++)o.box(Ua,0,.08,-.064,.066,.007,.005,0,0,m*Rs/4);o.oval(si,0,.08,-.067,.013,.012,.005);const r=i.mesh(n,t),a=s.mesh(n,t),l=o.mesh(n,t),c=new L,f=new L,d=new L,h=new L;function u(m,x,g,p,A){h.subVectors(g,x),m.position.copy(x),m.scale.set(A,h.length()/p,A),m.quaternion.setFromUnitVectors(OA,h.normalize())}return(m,x,g,p,A,_,v)=>{const M=p*e*he(g),y=Ci(x,.31,.98),w=1+x*.74,S=m-.326*(1+.62*x);c.set(e*(.226+.683*x),S-.25*x,.019+.02*x),d.set(e*(.32+.724*x),S-.264-.236*x+.039*ts(M),.021+.211*M+.13*x),f.set(e*(.325+.706*x),S-.442+.13*p+.235*M-.21*x,.139+.28*p+.116*M+.246*x),d.z+=A*.177,f.z=Aa(f.z,.382,A),f.y=Aa(f.y,1.065,A),f.x=Aa(f.x,e*.32,A);const b=_*(1-A)*(1-p*.7)*(1-y);d.x+=e*.19*b,f.x+=e*.111*b,f.y+=b*(.47+.053*he(v*16+e)),f.z+=b*.128,d.y+=b*.118,f.y+=y*(.48+.135*he(v*6+e)),f.z+=y*.12,f.x-=e*.072*y,u(r,c,d,.288,w),u(a,d,f,.233,w),l.position.copy(f),l.scale.setScalar(w),l.quaternion.copy(a.quaternion),l.rotateY(e*.33)}}function XA(n){const t=n.attributes.position,e=n.attributes.normal,i=n.index.array,s=t.count,o=new Map,r=[],a=[],l=new Uint32Array(i.length*4);function c(p,A){const _=Lr(p,A)*s+Mr(p,A),v=o.get(_);if(v!==void 0)return v;const M=s+r.length;return r.push(p),a.push(A),o.set(_,M),M}for(let p=0;p<i.length;p+=3){const A=i[p],_=i[p+1],v=i[p+2],M=c(A,_),y=c(_,v),w=c(v,A);l.set([A,M,w,M,_,y,w,y,v,M,y,w],p*4)}function f(p){const A=p.array,_=p.itemSize,v=new Float32Array((s+r.length)*_);v.set(A);let M=s*_;for(let y=0;y<r.length;y++){const w=r[y]*_,S=a[y]*_;for(let b=0;b<_;b++)v[M++]=.5*(A[w+b]+A[S+b])}return new Ye(v,_)}const d=new _e;d.setIndex(new Ye(l,1));for(const[p,A]of Object.entries(n.attributes))d.setAttribute(p,f(A));d.morphTargetsRelative=!0,d.morphAttributes.position=n.morphAttributes.position.map(f);const h=new L,u=new L,m=new L,x=new L,g=d.attributes.position;for(let p=0;p<r.length;p++){const A=r[p],_=a[p],v=p+s;m.fromBufferAttribute(e,A),x.fromBufferAttribute(e,_);const M=m.dot(x);if(M<=.12)continue;u.fromBufferAttribute(t,_).sub(h.fromBufferAttribute(t,A));const y=Ci(M,.12,.65)*.125;h.fromBufferAttribute(g,v),h.addScaledVector(m,-u.dot(m)*y),h.addScaledVector(x,u.dot(x)*y),g.setXYZ(v,h.x,h.y,h.z)}return d.normalizeNormals(),d}function qA(n,t){const e=n.children[0],i=n.getObjectByName("headDetail");e.autoUpdate=!1;const s=i.geometry,o=new _e;for(const l in s.attributes)o.setAttribute(l,s.attributes[l]);o.setIndex(s.index);const r=o.attributes.position,a=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){const c=r.getX(l),f=r.getY(l),d=r.getZ(l),h=f+130;if(d<75||ts(c)>136||f>-67)continue;const u=(1-Ci(ts(c),57,136))*Ci(d,75,170)*(1-Ci(f,-110,-67));a[l*3]=c*.54*u*(1-Ci(ts(h),19,81)),a[l*3+1]=Math.tanh(h/16)*(h>0?24:67)*u,a[l*3+2]=6*u}return o.morphAttributes.position=[...s.morphAttributes.position,new Ye(a,3)],o.morphTargetsRelative=!0,i.geometry=t?XA(o):o,i.updateMorphTargets(),{weights:i.morphTargetInfluences,dispose:()=>i.geometry.dispose()}}function JA(n,t,e,i){const s=t.getObjectByName("thigh"+i);n.add(s);const o=s.getObjectByName("shin"+i),r=o.getObjectByName("shoe"+i),a=new es;a.stamp(tf,oo,0,-.243,0,.088,.173,.087),a.stamp(Zc,$s,0,-.203,0,.089,.012,.09),a.stamp(Zc,si,0,-.195,0,.09,.009,.091),a.fur(0,-.157,0,.074,.074,.022,18),a.box(si,i*.09,-.232,.013,.008,.031,.038),a.mesh(o,e);const l=new es;l.oval(oo,0,-.006,.052,.082,.057,.127),l.oval(10169142,0,-.022,.114,.081,.037,.074),l.box(Md,0,-.053,.044,.166,.043,.282);for(let c=0;c<3;c++)l.box(si,0,.043-.007*c,.035*(c+1),.072,.009,.011);return l.mesh(r,e),(c,f,d,h,u,m)=>{const x=Ci(c,.32,.71),g=((f/Js+(i<0?.5:0))%1+1)%1,p=.365,A=g<p,_=A?g/p:(g-p)/(1-p),v=A?0:he(Rs*_),y=Lr(.63,h*Js*p/u)*(A?.5-_:_-.5-.21*he(Js*_)),w=d*(A?-.14+.39*_:.25-.39*_+.58*v*he(Js*_)),S=.76+m-.078-.12*ts(he(w))-.207*d*v*v,b=Lr(.7079,Mr(.076,NA(y,S))),E=-Math.atan2(y,S)-Math.acos((.364**2+b*b-.344**2)/(.728*b)),B=Math.acos((b*b-.364**2-.344**2)/(.728*.344)),O=Mr(.15,1-c);s.position.set(i*(.119+.18*c),(.76+m)*O+.1*x,.028-.13*x),s.rotation.set(E-.38*x,0,i*.14*x),o.rotation.x=B+x,r.rotation.x=w-E-B,s.scale.set(1+.12*c,O,1+.12*c),s.visible=x<.923}}function KA(n){const t=`varying vec3 vStitch;
`;n.vertexShader=t+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStitch=position;`),n.fragmentShader=t+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 warp=vStitch*810.;
      float fine=1.-smoothstep(.72,3.8,length(fwidth(warp)));
      float fleck=sin(warp.x*1.52+sin(warp.z*1.4))*cos(warp.y*1.67+warp.z);
      float ribs=sin(warp.y*.32+sin(warp.x*.42)+warp.z*.11);
      float metal=smoothstep(.57,.86,diffuseColor.r)*smoothstep(.17,.48,diffuseColor.g-diffuseColor.b);
      float cloth=(1.-metal)*fine;
      diffuseColor.rgb*=1.+(.108*fleck+.061*ribs)*cloth;
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.24,metal);
    `).replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*edge*.14*(1.-metal);
      #include <opaque_fragment>
    `)}function jA(n=!0){const t=new Ne;t.name="Monique de Noël";const e=FA("walker",1).root,i=e.getObjectByName("head"),s=qA(i,n),o=new We({vertexColors:!0,roughness:.65});n&&(o.onBeforeCompile=KA);const r=new Ne;t.add(r,i);const a=QA(r,o,n),l=WA(t,o),c=[],f=[],d=new es;d.oval(12236212,0,.071,-.152,.16,.17,.07);for(const g of[-1,1]){for(let p=0;p<5;p++){const A=p/5;d.oval(p%2?13945284:14275537,g*(.04+A*.068),.035+.034*p,-.192,.083,.086,.038,-.18,.21*g,-.69*g),d.oval(16380908,g*(.054+A*.059),.04+.034*p,-.226,.009,.071,.005,-.05,.19*g,-.68*g)}d.oval(oo,g*.09,.207,-.209,.09,.062,.047,0,g*.14,g*.29),d.oval(to,g*.086,.214,-.226,.088,.054,.041,0,g*.15,g*.35),d.oval(16198977,g*.092,.233,-.256,.057,.015,.013,0,g*.3,g*.39),d.box(to,g*.061,.142,-.234,.065,.158,.024,-.19,0,g*.58),d.box(si,g*.09,.103,-.261,.066,.012,.008,-.25,0,g*.58)}if(d.oval($s,0,.205,-.236,.047,.045,.04),d.oval(si,0,.208,-.245,.04,.039,.037),d.oval(Fr,.011,.223,-.278,.011,.01,.006),VA(d,.131,.218,.173,1.3),d.stamp(Lo,si,.132,.224,.147,.072,.054,.083,.15,.41,.13),d.oval(9179193,.136,.208,.186,.018),n)for(const g of[-1,1]){d.stamp(Lo,Fr,.149*g,-.004,.203,.007,.007,.008,0,.4*g),d.oval(12652586,.15*g,-.004,.206,.0052,.0052,.004),d.oval(Ua,.15*g,-.002,.21,.0018);for(let p=0;p<7;p++){const A=Js*p/7;d.oval(si,g*(.184+.009*he(A)),-.079,.032+.012*Tn(A),.004,.004,.004)}d.stamp(Lo,si,g*.184,-.114,.033,.007,.007,.008,Rs/2),d.oval(11670316,g*.184,-.122,.034,.007,.01,.007),d.oval(16756601,g*.183,-.119,.04,.003,.003,.002)}d.mesh(i,o).scale.setScalar(1e3);for(const g of[-1,1])c.push(YA(t,o,g)),f.push(JA(t,e,o,g));let u=0,m=0;function x(g,{time:p,growth:A=0,speed:_=0,roll:v=0,talk:M=0,anger:y=0,reach:w=0,eat:S=0}={}){m=p??m+g;const b=m,E=Mr(0,Lr(1,A)),B=ts(_),O=Ci(B,0,1.68),Q=Ci(E,.28,.81),D=6+Lr(12,B*2.7);u+=g*O*D;const P=O*(1-Q),H=P*(.043*he(u*2-.45)-.035)+(1-O)*.006*he(b*3.1),G=.666*(1-E)*Ci(E,.32,.71);r.position.set(0,1.013+.069*E+H-G,0),r.rotation.set(v+.032*P,.073*P*he(u),.041*P*Tn(u),"ZYX"),a(E);const U=1.526+.504*E+H-G-.052*w+.014*y*Tn(15*b)+.014*M*he(13*b);l(E,U,b,O);for(const _t of c)_t(U,E,u,P,w,y,b);for(const _t of f)_t(E,u,O,B,D,H);const N=he(b*2.38)+.17*he(b*6.9),J=M*(.21+.53*ts(he(b*11.74))+.26*he(b*32.1)),tt=929e-6+54e-5*E;i.scale.set(tt*(1.015+.075*E),tt,tt),i.position.set(0,U,.088+.64*E+.077*w+.025*P),i.rotation.set(.019*he(5.3*b)+.33*w+.09*y-.081*J-.094*E,.075*N-.104*P*he(u),.038*Tn(3.2*b)+.03*P*he(u));const at=s.weights;at[0]=Math.pow(Mr(0,Tn(2.2*b+1.12+.55*he(1.22*b))),159),at[1]=.29*(1-M)*(1-S),at[2]=.44*he(4*b)+.92*y+.36*J,at[3]=-1.12*N,at[4]=Mr(.5*J,S)}return x(0),{root:t,body:r,update:x,dispose(){t.removeFromParent();const g=new Set;t.traverse(p=>{p.isMesh&&((p.material===o||p.parent===r)&&g.add(p.geometry),p.material.map&&p.parent===r&&(p.material.map.dispose(),p.material.bumpMap?.dispose(),p.material.dispose()))});for(const p of g)p.dispose();o.dispose(),s.dispose()}}}const{PI:ge,sin:Ht,cos:ye,min:ZA,max:$l,pow:Gc}=Math,tn=ge*2,Me=16366924,He=11561511,zs=16772308,En=12847399,nh=7933219,Sc=606770,ih=406582,vn=6432788,aa=2953745,re=(n,t,e)=>Pn.smoothstep(n,t,e),ca=(n,t,e)=>Pn.clamp((n-t)/(e-t),0,1);function di(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new ro(i);return s.colorSpace=mn,s.anisotropy=4,s}function Vi(n,t,e,i,s=5){n.beginPath();for(let o=0;o<2*s;o++){const r=ge*o/s,a=o%2?i*.42:i;n.lineTo(t+Ht(r)*a,e-ye(r)*a)}n.closePath(),n.fill()}function t0(n){return di(1024,1024,(t,e,i)=>{const s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#00123c"),s.addColorStop(.59,"#4083cf"),s.addColorStop(1,"#e1f8ff"),t.fillStyle=s,t.fillRect(0,0,e,i),t.fillStyle="#fefffd";for(let r=0;r<214;r++)Vi(t,n()*e,n()*510,n()*3,4);t.shadowBlur=80,t.shadowColor="#ddedff",t.beginPath(),t.arc(806,219,83,0,tn),t.fill(),t.shadowBlur=0;for(let r=0;r<3;r++)for(let a=0;a<7;a++){const l=184*a+n()*70-92,c=492-196*n()+138*r;t.fillStyle=["#7bafe9","#476fb7","#183c74"][r],t.beginPath(),t.moveTo(l-350,c+378),t.lineTo(l,c),t.lineTo(l+365,c+378),t.fill(),t.fillStyle=["#ecffff","#b3dcff","#7aaafb"][r],t.beginPath(),t.moveTo(l-126,c+138),t.lineTo(l,c),t.lineTo(l+120,c+125);for(let f=1;f<13;f++)t.lineTo(l+120-20*f,c+85+n()*33);t.fill()}for(let r=0;r<66;r++){const a=n()*e,l=565+n()*205;for(let c=0;c<6;c++){const f=17*c+l,d=9+c*9;t.fillStyle="#0b284a",t.beginPath(),t.moveTo(a,f),t.lineTo(a-d,f+66),t.lineTo(a+d,f+66),t.fill(),t.fillStyle="#a5d9ff",t.beginPath(),t.moveTo(a,f),t.lineTo(a-d,f+66),t.lineTo(a+6,f+34),t.fill()}}t.fillStyle="#a7cded",t.fillRect(0,840,e,i-840);for(let r=0;r<7;r++){const a=r*157-20,l=720+n()*107;t.fillStyle="#473449",t.fillRect(a-80,l,160,91),t.beginPath(),t.moveTo(a-80,l),t.lineTo(a,l-69),t.lineTo(a+80,l),t.fill(),t.strokeStyle="#e2ffff",t.lineJoin="round",t.lineWidth=17,t.beginPath(),t.moveTo(a-89,l+2),t.lineTo(a,l-71),t.lineTo(a+89,l+2),t.stroke(),t.shadowColor="#ffad41",t.shadowBlur=14;for(let c=-1;c<=1;c++)t.fillStyle="#ffdc7f",t.fillRect(a-12+c*49,l+12,24,36);t.shadowBlur=0}const o=t.createRadialGradient(512,489,315,512,489,645);o.addColorStop(0,"#d7f3ff00"),o.addColorStop(.75,"#d7f3ff60"),o.addColorStop(1,"#d7f3ffee"),t.fillStyle=o,t.fillRect(0,0,1024,1024),t.fillStyle="#efffff77";for(let r=0;r<1500;r++)t.fillRect(n()*e,n()*i,n()*2.2,n()*2.7)})}function $A(n){return di(1024,512,(t,e,i)=>{const s=t.createLinearGradient(0,0,0,512);s.addColorStop(0,"#78311a"),s.addColorStop(.38,"#aa582c"),s.addColorStop(.72,"#b56031"),s.addColorStop(1,"#73361c"),t.fillStyle=s,t.fillRect(0,0,e,i);for(let o=0;o<1200;o++){const r=n()*e,a=n()*i;t.strokeStyle=o%2?"#ffbf7624":"#46120040",t.lineWidth=n()*1.7,t.beginPath(),t.moveTo(r-300,a),t.bezierCurveTo(r,a+20*n(),r+110,a-20*n(),r+500,a+2),t.stroke()}for(let o=1;o<6;o++)t.fillStyle="#48160a",t.fillRect(0,o*i/6,e,2),t.fillStyle="#ffdea069",t.fillRect(0,o*i/6+2,e,1.3)})}function tv(){return di(512,512,n=>{n.fillStyle="#09383b",n.fillRect(0,0,512,512),n.strokeStyle="#205055",n.fillStyle="#3c6460",n.lineWidth=2;for(let t=0;t<=512;t+=64)for(let e=t%128?64:0;e<=512;e+=128){n.save(),n.translate(t,e);for(let i=0;i<4;i++)n.rotate(ge/2),n.beginPath(),n.moveTo(0,-54),n.quadraticCurveTo(0,-4,54,0),n.stroke(),n.beginPath(),n.ellipse(0,-22,5,11,0,0,tn),n.fill();Vi(n,0,0,10,4),n.restore()}})}function ev(){return di(512,1024,n=>{n.fillStyle="#991022",n.fillRect(0,0,512,1024);for(let t=0;t<2;t++){for(let e=0;e<=1024;e+=118)n.fillStyle="#25001760",n.fillRect(e,0,36,1024),n.fillStyle="#0f452daa",n.fillRect(e+6,0,21,1024),n.fillStyle="#f6aa5488",n.fillRect(e+72,0,4,1024);n.transform(0,1,1,0,0,0)}n.fillStyle="#ffc15f";for(const t of[8,17,50,454,489,498])n.fillRect(t,0,4,1024);for(let t of[35,476])for(let e=0;e<32;e++)Vi(n,t,32*e+16,12,4);for(let t=0;t<1024;t+=2)n.fillStyle="#39000233",n.fillRect(0,t,512,1)})}function nv(){return di(1024,248,(n,t,e)=>{n.fillStyle="#ffedbe",n.fillRect(0,0,t,e),n.strokeStyle="#a86123",n.lineWidth=6,n.strokeRect(10,10,t-20,e-20),n.lineWidth=2,n.strokeRect(21,21,t-42,e-42),n.fillStyle="#95132c",n.textAlign="center",n.font="900 110px Georgia, Georgia, serif",n.fillText("COLIS DE NOËL",512,133,824),n.fillStyle="#16443c",n.font="bold 43px Arial, sans-serif",n.fillText("O F F E R T   P A R   L A   M A I R I E",512,203,747),n.fillStyle="#b77823",Vi(n,67,119,30),Vi(n,957,119,30)})}function iv(){const n=[],t=[],e=[],i=new Zt,s=[-1,-.988,-.96,-.9,-.85,-.83,-.76,-.616,-.47,-.35,-.18,0,.18,.35,.47,.616,.76,.83,.85,.9,.96,.988,1];function o(c,f){const d=n.length/3,h=f?36:72,u=f?c===0?-.852:.813:tn*c/6+.061,m=Ht(u),x=ye(u);for(let g=0;g<=h;g++){const p=g/h,A=p*tn;for(const[_,v]of s.entries()){const M=Math.abs(v),y=M>.83&&M<.986;let w,S,b;if(f)w=.038+p*(.29+M*.041),S=.077+.014*Ht(11*p+v)+.007*ye(v*5),b=.048*v+.027*Ht(p*7+c);else{w=.027+(.102+.014*(c%2))*(1-ye(A))+.019*Ht(A);const E=.074+.056*(1-ye(A))+.057*Ht(A)+.008*(c%2),B=-.008*ye(v*3*ge)*Gc(Math.abs(ye(A*.5)),4)+.003*ye(ge*v);S=E+B+v*(.018*Ht(A*1.5+.55*c))+.004*ye(v*ge),b=v*(.016+.023*(1-ye(A)))+.017*Ht(A+c*.51)}if(n.push(m*w+x*b,S,x*w-m*b),i.set(y?16760384:M>.95?10159906:c%2?14221345:16123943),i.multiplyScalar(.95+.092*Ht(15*v+2*A)),e.push(i.r,i.g,i.b),g&&_){const E=d+g*s.length+_;t.push(E-s.length-1,E-1,E,E-s.length-1,E,E-s.length)}}}}for(let c=0;c<6;c++)o(c,!1);for(let c=0;c<2;c++)o(c,!0);const r=new _e;r.setAttribute("position",new Qt(n,3)),r.setAttribute("color",new Qt(e,3)),r.setIndex(t),r.computeVertexNormals();const a=new We({roughness:.36,metalness:.27,vertexColors:!0,side:Zn}),l=new ue(r,a);return l.castShadow=l.receiveShadow=!0,l}function sv(){return di(512,512,n=>{n.fillStyle="#ffcc65",n.fillRect(0,0,512,512);for(let t=0;t<512;t++)n.fillStyle=t%2?"#ffeaad35":"#763b0a1a",n.fillRect(0,t,512,1);for(let t=0;t<=6;t++)for(let e=0;e<=6;e++){const i=512*(t+e%2/2)/6,s=512*e/6;n.fillStyle="#fff4c682",Vi(n,i,s,17,6),n.fillStyle="#c7771a99",Vi(n,i+1,s+1,13,6),n.fillStyle="#ffe1a3",Vi(n,i,s,8,6)}n.strokeStyle="#a65f0b",n.lineWidth=2,n.strokeRect(4,4,504,504),n.lineWidth=4,n.strokeRect(10,10,492,492)})}function ov(n,t,e,i){let s=414;function o(){return s=1664525*s+1013904223>>>0,s/4294967296}const r=new Ne;n.add(r,e.root);const a=(T=0,V=0,nt=0,dt=r)=>{const Ct=new Ne;return Ct.position.set(T,V,nt),dt.add(Ct),Ct},l={box:new Pi(1,1,1),round:new Xo(1,1,1,2,.095),orb:new Ze(.5,14,9),bud:new Ze(.5,7,5),tube:new sn(.5,.5,1,20),cone:new so(.5,1,10),fir:new so(.5,1,6).rotateX(ge/2),jar:new sn(.37,.5,1,28),ring:new rs(.436,.064,6,24)},c={standard:new We({roughness:.72}),satin:new We({roughness:.34,metalness:.18}),brass:new We({roughness:.25,metalness:.54}),glow:new Qn({toneMapped:!1})},f=[],d=new ze,h=new Zt;function u(T=r){const V={},nt=(oe,bt,ie,R,z,Y,q=Y,W=Y,vt=0,It=0,zt=0,Pt="standard")=>{const Kt=oe+" "+Pt;(V[Kt]??=[]).push({color:bt,x:ie,y:R,z,w:Y,h:q,d:W,yaw:vt,pitch:It,roll:zt})},dt=(...oe)=>nt("box",...oe),Ct=(...oe)=>nt("orb",...oe),ne=(...oe)=>nt("tube",...oe);function qt(oe=!0){for(const[bt,ie]of Object.entries(V)){const[R,z]=bt.split(" "),Y=new ol(l[R],c[z],ie.length);Y.castShadow=oe&&z!=="glow"&&R!=="bud"&&R!=="fir",Y.receiveShadow=z!=="glow";for(const[q,W]of ie.entries())d.position.set(W.x,W.y,W.z),d.rotation.set(W.pitch,W.yaw,W.roll,"YXZ"),d.scale.set(W.w,W.h,W.d),d.updateMatrix(),Y.setMatrixAt(q,d.matrix),h.set(W.color),z==="glow"&&h.multiplyScalar(2.4),Y.setColorAt(q,h);T.add(Y),f.push(Y)}}return{add:nt,box:dt,orb:Ct,tube:ne,finish:qt}}const m=new ni(1,1),x=new Set,g=new Set;function p(T,V,nt,dt,Ct,ne,qt,oe=0,bt=0,ie=!1,R=!1){const z={map:V,transparent:R,depthWrite:!R},Y=ie?new Qn({...z,toneMapped:!1}):new We({...z,roughness:.68});x.add(Y),g.add(V);const q=new ue(m,Y);return q.position.set(nt,dt,Ct),q.rotation.set(oe,bt,0,"YXZ"),q.scale.set(ne,qt,1),q.receiveShadow=!ie,T.add(q),q}const A=di(128,128,T=>{const V=T.createRadialGradient(64,64,0,64,64,64);V.addColorStop(0,"#ffffff"),V.addColorStop(.34,"#ffffff9c"),V.addColorStop(1,"#ffffff00"),T.fillStyle=V,T.fillRect(0,0,128,128)});function _(T,V,nt,dt,Ct,ne=.82,qt=r){const oe=p(qt,A,T,V,nt,dt,Ct,-ge/2,0,!0,!0);return oe.material.color.setHex(2556933),oe.material.opacity=ne,oe}const v=di(128,128,T=>{const V=T.createRadialGradient(64,64,0,64,64,64);V.addColorStop(0,"#fff6d8"),V.addColorStop(.115,"#ffe690a7"),V.addColorStop(.33,"#ff912b52"),V.addColorStop(1,"#ff932000"),T.fillStyle=V,T.fillRect(0,0,128,128)}),M=[];function y(T,V,nt,dt,Ct=r,ne=!0){g.add(V);const qt=new bf({size:nt,map:V,transparent:!0,opacity:dt,depthWrite:!1,blending:ne?is:Po,toneMapped:!1}),oe=new _e;oe.setAttribute("position",new Qt(T,3));const bt=new rl(oe,qt);return bt.frustumCulled=!1,Ct.add(bt),x.add(qt),x.add(oe),bt}const w=u(),{box:S,orb:b,tube:E,add:B}=w;function O(T,V,nt,dt=.036,Ct=16764266){B("bud",Ct,T,V,nt,dt,dt,dt,0,0,0,"glow"),M.push(T,V,nt)}const Q=tv(),D=$A(o);Q.wrapS=Q.wrapT=Oo,Q.repeat.set(6,2),p(r,D,0,-.01,0,11,13,-ge/2),p(r,Q,-.65,2.1,-3.6,9,4.2),p(r,Q,-5.1,2.1,0,10,4.2,0,ge/2),p(r,Q,-.7,2.1,4.68,9,4.2,0,ge),S(4792860,-.5,4.18,0,9,.06,9.5);for(let T=-5;T<5;T++)S(vn,T+.3,4.03,.22,.15,.25,8.9);for(let T=0;T<27;T++){const V=-5+T*.33;S(T%2?6305060:5449502,V,.53,-3.54,.319,1.06,.08),S(2822416,V,.53,-3.49,.253,.89,.032),S(vn,V,.53,-3.47,.229,.86,.036)}for(const[T,V,nt,dt]of[[.06,.12,.19,aa],[1.04,.082,.14,vn],[1.106,.054,.19,He],[1.138,.025,.22,Me],[3.82,.21,.23,vn],[3.69,.035,.28,Me]])S(dt,-.63,T,-3.52,9,V,nt);const P=-.17;p(r,t0(o),P,2.28,-3.431,2.72,2.58,0,0,!0);for(let T=-2;T<=2;T++)S(vn,P+T*.67,2.28,-3.32,T%2?.052:.096,2.68,.125),S(T%2?He:13336370,P+T*.67,2.28,-3.25,.017,2.7,.029);for(const T of[1.01,1.83,2.67,3.54])S(vn,P,T,-3.33,2.86,.075,.15),S(He,P,T+.021,-3.24,2.84,.018,.052);S(aa,P,.96,-3.22,3.17,.094,.59),S(vn,P,1.015,-3.23,3.16,.06,.64);for(const T of[-1,1]){for(let V=0;V<8;V++){const nt=P+T*(1.17+V*.077);E(V%2?9308704:6621466,nt,2.134,-3.099+V%2*.063,.17,3.1,.15),E(Me,nt,1.23,-3.099+V%2*.063,.18,.092,.17)}for(let V=0;V<3;V++){const nt=P+T*(.64+.193*V),dt=.24+.21*o();E(zs,nt,1.05+dt*.5,-3.07,.119,dt,.119),O(nt,1.08+dt,-3.07,.063)}}const G=y(Array.from({length:220},()=>[P+(o()-.5)*2.62,1+2.55*o(),-3.41]).flat(),A,.055,1,r,!1).geometry.attributes.position,U=G.array.slice(),N=-3.48;S(6498336,N,2,-3.15,2.4,4,.48);for(let T=0;T<16;T++)for(let V=0;V<4;V++){const nt=N-1.11+V*.635+(T%2?.288:0);B("round",T%3===0?10241584:V%2?9188904:11294004,nt,.12+T*.242,-2.91,.612,.219,.145)}S(1510164,N,.79,-2.79,1.98,1.48,.46),S(5712418,N,.129,-2.54,2.75,.22,1.37);for(const T of[-1,1]){const V=N+1.079*T;S(zs,V,.84,-2.55,.29,1.42,.51);for(let dt=-1;dt<=1;dt++)S(12683602,V+.073*dt,.85,-2.283,.028,1.27,.039);for(let dt=0;dt<3;dt++)S(dt%2?He:12417345,V,.22+dt*.68,-2.48,.36,.078,.61);E(vn,N+.14*T,.426,-2.37,.169,1.25,.169,0,0,ge/2+T*.28);const nt=N+T*.72;B("round",En,nt,1.287,-2.066,.24,.52,.11,0,0,.21),b(En,nt+.14,1.064,-2.074,.34,.201,.137),B("round",zs,nt-.06,1.53,-2.054,.29,.145,.16,0,0,.21),b(zs,nt+.278,1.078,-2.065,.13,.166,.128)}S(vn,N,1.632,-2.562,2.71,.222,.88),S(He,N,1.67,-2.549,2.756,.047,.92),S(14988931,N,1.784,-2.549,2.85,.092,.962);for(let T=-3;T<=3;T++)S(3609878,N+T*.206,.42,-2.04,.037,.39,.039),b(He,N+T*.206,.629,-2.04,.067);S(3741713,N,.43,-2.046,1.52,.04,.055);const J=a(N,.28,-2.315),tt=new Dr([[0,-.52],[.33,-.43],[.49,-.29],[.5,-.168],[.36,.017],[.192,.21],[0,.49]].map(([T,V])=>new gt(T,V)),9);x.add(tt);const at=[];for(let T=0;T<15;T++){const V=new ue(tt,c.glow.clone());V.material.color.setHex(T%3?16737540:16769646).multiplyScalar(2.4),V.position.set(o()*1.34-.67,.22,(o()-.5)*.4),V.scale.set(.12+o()*.125,.28,.18),x.add(V.material),J.add(V),at.push(V)}const _t=di(384,384,T=>{T.fillStyle="#ffecb4",T.beginPath(),T.arc(192,192,190,0,tn),T.fill(),T.save(),T.translate(192,192),T.fillStyle="#401629",T.font="bold 34px serif",T.textAlign="center";for(let V=1;V<=12;V++){const nt=V/12*tn;T.fillText(V,Ht(nt)*144,-ye(nt)*144+11)}for(const V of[-.61,-1.43])T.save(),T.rotate(V),T.fillRect(-6,-109,12,134),T.restore();T.restore()});B("round",aa,N,2,-2.59,.84,.35,.36),B("round",He,N,1.89,-2.59,1,.092,.44),E(vn,N,2.19,-2.547,.777,.31,.777,0,ge/2),B("ring",Me,N,2.19,-2.365,.663,.663,.563,0,0,0,"brass"),p(r,_t,N,2.19,-2.348,.622,.622,0,0,!1,!0);for(let T=0;T<8;T++){const V=tn*T/8;B("round",T%3?1393203:2381618,N+ye(V)*.545,3.126+Ht(V)*.53,-2.696,.441,.246,.31,0,0,V+ge/2),b(En,N+ye(V)*.498,3.126+Ht(V)*.48,-2.544,.104)}function Ft(T,V,nt,dt,Ct,ne){for(let qt=0;qt<=ne;qt++){const oe=T+dt*qt/ne,bt=V-Ct*Ht(ge*qt/ne);B("bud",qt%2?Sc:1073216,oe,bt,nt,.18,.13,.164,0,0,Ht(qt)*.56),qt%2===0&&O(oe,bt,nt+.09),qt%6===1&&b(En,oe,bt-.081,nt+.06,.106,.125,.11,0,0,0,"satin")}}Ft(N-1.33,1.819,-2.08,2.66,.139,39);for(let T=0;T<3;T++)Ft(-2.01+T*1.27,3.61,-3,1.27,.201,20);const Ot=1.29,j=-2.103;_(Ot,.004,j,3.2,2.7),E(vn,Ot,.34,j,.26,.68,.26),B("jar",He,Ot,.208,j,.76,.42,.76);for(let T=0;T<13;T++){const V=.514+T*.147,nt=1.01-T*.069;B("cone",T%2?479295:737584,Ot,V+.228,j,2*nt,.633,2*nt);const dt=Math.floor(47*nt+5);for(let Ct=0;Ct<dt;Ct++){const ne=tn*Ct/dt+T*.842+.074*o(),qt=nt*(.86+.25*o()),oe=Ot+Ht(ne)*qt,bt=j+ye(ne)*qt,ie=[24907,553812,676148,1067060,1278306][Ct%5];B("fir",ie,(oe+Ot)*.5,V+.046+o()*.105,(bt+j)*.5,.19,.228,qt*1.19,ne,.46+o()*.33);for(let R=-1;R<=1;R++)B("fir",ie,.75*oe+.25*Ot,V-.036,.75*bt+.25*j,.12,.121,qt*.595,ne+.295*R,.55-.46*o())}}for(let T=0;T<243;T++){const V=.167*T,nt=.51+T*.00815,dt=1.153-.398*nt,Ct=Ot+dt*Ht(V),ne=j+dt*ye(V);if(b(Me,Ct,nt,ne,.04,.04,.04,0,0,0,"brass"),T%2&&O(Ct,nt,ne,.039,T%6===1?16729635:16760916),T%5===0){const qt=.092+o()*.092,oe=[10880818,16457779,16766038,4831954,16222236][T/5%5];b(oe,Ct,nt+.095,ne,qt,qt,qt,0,0,0,"brass"),E(Me,Ct,nt+.094+qt*.5,ne,.042,.053,.042)}}const st=new co;for(let T=0;T<10;T++){const V=T%2?.104:.237;st[T?"lineTo":"moveTo"](V*Ht(T*ge/5),V*ye(T*ge/5))}st.closePath();const St=new lo(st,{depth:.052,bevelSegments:1,bevelSize:.02,bevelThickness:.038}),Rt=new We({color:Me,metalness:.31,roughness:.22,emissive:16747021,emissiveIntensity:1.55}),yt=new ue(St,Rt);yt.position.set(Ot,2.707,j),r.add(yt),x.add(St),x.add(Rt);for(let T=0;T<12;T++){const V=T*2.35,nt=.7+.56*o(),dt=.24+o()*.29,Ct=.13+.33*o(),ne=Ot+nt*Ht(V),qt=j+nt*ye(V);B("round",[En,Sc,zs,28293][T%4],ne,Ct*.5,qt,dt,Ct,.77*dt,V),S(T%4===2?En:Me,ne,Ct*.5,qt,dt+.01,Ct+.012,.06,V),S(T%4===2?En:Me,ne,Ct*.5,qt,.063,Ct+.016,.78*dt,V);for(let oe of[-1,1])B("ring",Me,ne+oe*.044,Ct+.049,qt,.136,.083,.194,0,0,.46*oe,"satin");_(ne,.003,qt,dt*1.8,dt*1.64,.72)}const Yt=-1.85;for(const T of[-1,1]){for(const V of[-1,1])E(aa,Yt+T*.442,.143,-1.22+V*.325,.099,.31,.099);B("round",1589048,Yt+T*.478,.46,-1.22,.241,.518,.89),E(1073228,Yt+T*.479,.742,-1.17,.231,.893,.231,0,ge/2),b(He,Yt+T*.478,.744,-.721,.053)}B("round",1792843,Yt,.451,-1.22,.926,.286,.944),B("round",1129009,Yt,.824,-1.666,1.05,1.33,.364,0,-.076);for(let T=0;T<5;T++)B("round",T%2?1595466:1659717,Yt+(T-2)*.184,1.02,-1.515,.212,.898,.266,0,-.076);B("round",nh,Yt,.81,-1.214,.56,.52,.22,.33,-.345,.144),_(Yt,.007,-1.22,1.98,1.52);const ce=-1.397;E(He,ce,1.015,-2.31,.063,2.04,.063),E(vn,ce,.072,-2.31,.502,.145,.502),B("jar",16758626,ce,1.95,-2.31,.712,.51,.712,0,0,0,"glow");for(let T=0;T<24;T++)E(13797430,ce+.318*Ht(T*tn/24),1.95,-2.31+.318*ye(T*tn/24),.012,.507,.012,T*tn/24,-.17);E(He,ce,1.69,-2.31,.728,.032,.728),E(He,ce,2.201,-2.31,.551,.032,.551),b(Me,ce,2.255,-2.31,.092);const F=a(3.616,0,-.234),rt=u(F);for(const T of[-1,1])S(ih,3.728,2,.48+2.735*T,.19,4,4),S(vn,3.658,.534,.48+2.735*T,.189,1.06,4),S(Me,3.636,1.05,.48+2.735*T,.201,.058,4),S(vn,3.69,1.34,.48+.781*T,.363,2.69,.176),S(He,3.69,1.34,.48+.769*T,.389,2.694,.07);S(ih,3.722,3.276,.48,.225,1.45,1.61),S(vn,3.655,2.674,.48,.36,.235,1.89),rt.box(6958878,0,1.271,.713,.118,2.557,1.423);for(let T=0;T<2;T++)for(let V=0;V<2;V++)rt.box(He,0,.66+1.23*T,.407+.61*V,.154,1.05,.546),rt.box(5579027,0,.66+1.23*T,.407+.61*V,.17,.981,.478);rt.orb(Me,-.136,1.099,1.219,.151);for(let T=0;T<36;T++){const V=T*tn/36;rt.add("bud",T%3?Sc:1009724,.117,1.533+.328*ye(V),.705+.328*Ht(V),.197,.176,.183),T%3===0&&rt.orb(T%2?En:Me,.216,1.533+.316*ye(V),.705+.316*Ht(V),.071)}for(const T of[-1,1])rt.add("ring",En,.207,1.874,.705+T*.12,.308,.162,.756,ge/2,0,T*.28,"satin");rt.orb(Me,.215,1.869,.704,.115),rt.finish(),p(r,t0(o),6.72,1.964,.39,6.36,5.13,0,-ge/2,!0),S(12967417,5.42,-.104,.5,3.5,.203,7);const ot=t0(o);for(const T of[-1,1]){const V=T<0?-5.04:3.58,nt=T<0?-.44:-1.85;S(aa,V,2.169,nt,.15,1.73,2.08),S(Me,V-T*.069,2.169,nt,.065,1.64,1.989),S(vn,V-T*.119,2.169,nt,.075,1.57,1.92),S(zs,V-T*.16,2.169,nt,.038,1.41,1.79),p(r,ot,V-T*.188,2.169,nt,1.63,1.28,0,-T*ge/2)}w.finish();const it=a(),Z=u(it),Et=ev();p(r,Et,-.03,.001,.32,4.16,3.8,-ge/2),_(0,.01,.95,3.66,2.18);const At=_(0,.018,0,1.15,.84);Z.add("round",vn,0,.709,.982,2.7,.109,1.328),Z.box(He,0,.695,.982,2.719,.022,1.342),p(it,D,0,.764,.982,2.664,1.298,-ge/2),p(it,Et,0,.768,.982,.636,1.298,-ge/2),p(it,Et,0,.578,1.635,.632,.382);for(const T of[-1,1])for(const V of[-1,1]){const nt=T*1.126,dt=.982+V*.481;Z.tube(vn,nt,.331,dt,.123,.662,.123);for(const Ct of[.123,.514])Z.orb(vn,nt,Ct,dt,.196,.183,.196),Z.tube(He,nt,Ct+.051,dt,.17,.047,.17)}const wt=a(-.83,.769,.953,it),Vt=u(wt);Vt.add("jar",10268094,0,.136,0,.398,.265,.398,0,ge,0,"brass"),Vt.tube(Me,0,.265,0,.405,.016,.405,0,0,0,"brass"),Vt.tube(Me,0,.018,0,.31,.022,.31,0,0,0,"brass"),Vt.tube(10215679,0,.268,0,.387,.01,.387);for(const T of[-1,1])Vt.add("ring",Me,T*.184,.17,0,.106,.106,.107,0,.085,0,"brass");for(let T=0;T<32;T++){const V=tn*T/32;Vt.add("round",T%3?12640764:10151676,.153*Ht(V),.28,.153*ye(V),.055,.046,.054,V,.31,T,"satin")}const I=di(360,256,(T,V,nt)=>{T.fillStyle="#ffedcd",T.fillRect(0,0,V,nt),T.strokeStyle="#ac7631",T.lineWidth=7,T.strokeRect(4,4,V-8,nt-8),T.fillStyle="#b8022c",Vi(T,180,51,28),T.textAlign="center",T.font="bold 54px serif",T.fillText("RÉSERVE",180,136,325),T.fillStyle="#083d36",T.font="bold 42px sans-serif",T.fillText("B R U T",180,207)});for(const T of[-1,0,1]){const V=T*.112,nt=T?.035:-.073,dt=-T*.217,Ct=T?.361:.411,ne=T===1?2771238:338465;Vt.tube(ne,V,Ct-.03,nt,.128,.255,.128,0,0,dt,"satin"),Vt.orb(ne,V+T*.027,Ct+.077,nt,.127,.144,.127,0,0,dt,"satin"),Vt.tube(ne,V+T*.043,Ct+.142,nt,.052,.157,.052,0,0,dt,"satin"),Vt.tube(Me,V+T*.056,Ct+.208,nt,.063,.137,.063,0,0,dt,"brass"),Vt.tube(En,V+T*.052,Ct+.18,nt,.067,.039,.067,0,0,dt,"satin"),Vt.tube(Me,V+T*.069,Ct+.29,nt,.077,.049,.077,0,0,dt,"brass"),Vt.tube(zs,V+T*.004,Ct-.012,nt,.131,.078,.131,0,0,dt),Vt.tube(En,V+T*.013,Ct+.033,nt,.132,.013,.132,0,0,dt);const qt=p(wt,I,V+T*.004,Ct-.012,nt+.066,.091,.069,0,0,!0);qt.rotation.z=dt}const C=di(768,272,(T,V,nt)=>{T.fillStyle="#061d27",T.fillRect(0,0,V,nt),T.strokeStyle="#e7ae54",T.lineWidth=9,T.strokeRect(6,6,V-12,nt-12),T.fillStyle="#f4bb54",T.textAlign="center",Vi(T,384,57,38),T.font="bold 92px Georgia, serif",T.fillStyle="#ffe8aa",T.fillText("CHAMPAGNE",384,166,706),T.font="bold 42px sans-serif",T.fillText("G R A N D   C R U",384,235)});p(wt,C,0,.148,.194,.318,.113,.155,0,!0);const X=di(650,768,(T,V,nt)=>{T.fillStyle="#fff3c9",T.fillRect(0,0,V,nt);const dt=T.createLinearGradient(0,0,0,600);dt.addColorStop(0,"#00397a"),dt.addColorStop(1,"#13c6eb"),T.fillStyle=dt,T.fillRect(24,22,V-48,nt-44),T.fillStyle="#ffd663",T.beginPath(),T.arc(460,367,151,0,tn),T.fill(),T.fillStyle="#006da0",T.fillRect(24,524,V-48,222),T.fillStyle="#051e42",T.beginPath(),T.moveTo(64,447),T.lineTo(580,428),T.lineTo(481,566),T.lineTo(112,566),T.fill();for(let Ct=0;Ct<4;Ct++){T.fillStyle="#ffecc7",T.fillRect(85+Ct*14,416-34*Ct,414-Ct*28,35),T.fillStyle="#007ca1";for(let ne=0;ne<13-Ct;ne++)T.fillRect(91+Ct*14+ne*31,421-34*Ct,21,16)}for(let Ct=0;Ct<3;Ct++)T.fillStyle="#e23911",T.fillRect(143+Ct*64,255,42,61);T.textAlign="center",T.font="italic bold 73px serif",T.fillStyle="#ffe378",T.fillText("Croisière",325,114),T.font="bold 107px sans-serif",T.fillStyle="#fff9e6",T.fillText("CARAÏBES",325,222,548),T.fillStyle="#ffd24e",T.font="bold 55px sans-serif",T.fillText("SUITE ROYALE",325,680,554)});p(wt,X,-.29,.17,-.036,.27,.325,-.224,.117,!0),Vt.add("round",He,-.29,.17,-.053,.293,.348,.028,.117,-.224),Vt.finish(),_(-.83,.773,.953,.644,.604);const $=16708062;Z.tube(He,.936,.781,1.147,.324,.012,.324),Z.tube($,.936,.789,1.147,.317,.011,.317),Z.tube($,.936,.865,1.147,.186,.153,.186),Z.tube(Me,.936,.937,1.147,.19,.014,.19),Z.tube(3151374,.936,.945,1.147,.17,.011,.17),Z.add("ring",$,1.026,.86,1.147,.126,.132,.179),Z.tube(12520496,.936,.897,1.147,.192,.032,.192),_(.936,.773,1.147,.48,.46),Z.orb(He,.829,.816,.594,.442,.123,.442);for(let T=0;T<5;T++){const V=tn*T/5,nt=.829+.118*Ht(V),dt=.594+.118*ye(V);Z.orb(T%2?16743431:15877126,nt,.91,dt,.166,.149,.166),Z.orb(4620313,nt+.022,.976,dt,.092,.03,.063,0,.22,.52)}_(.829,.773,.594,.598,.598);for(const T of[-1,1])for(let V=0;V<12;V++){const nt=T*(.38+.065*V),dt=1.521+.02*Ht(V);for(const Ct of[-1,1])Z.add("fir",V%3?Sc:549957,nt,.802,dt+Ct*.056,.071,.047,.206,T*Ct*.66,-.188);if(V%3===0)for(let Ct=0;Ct<3;Ct++)Z.orb(En,nt+.022*Ct,.848,dt+.018*ye(3*Ct),.048);V%3===1&&M.push(nt,.865,dt)}for(const T of[.172,.304]){const V=1.351-T*.72,nt=.513+T;Z.tube(Me,V,.792,nt,.141,.04,.141),Z.tube(zs,V,.812+T*.5,nt,.112,T,.112),Z.orb(16764266,V,.843+T,nt,.032,.071,.034,0,0,.1,"glow"),M.push(V,.843+T,nt)}Z.finish();const ct=a(0,.779,.797,it),K=u(ct),Lt=a(0,.294,0,ct),xt=u(Lt),Gt=221774;ct.name="Colis municipal",Lt.name="Couvercle enrubanné";const Nt=iv();Lt.add(Nt),x.add(Nt.geometry),x.add(Nt.material),p(Lt,sv(),0,.042,.001,1.046,.675,-ge/2),K.add("round",9719840,0,.151,.343,.656,.183,.017,0,0,0,"brass"),K.add("round",16765802,0,.151,.352,.648,.173,.01,0,0,0,"brass");for(const T of[-1,1]){for(const V of[-1,1]){K.orb(He,T*.309,.151+.062*V,.359,.013,.013,.009),K.box(5316882,T*.309,.151+.062*V,.364,.008,.0014,.001,0,0,-.725),K.tube(He,T*.503,.144,V*.317,.046,.221,.044,0,0,0,"brass");for(const nt of[.052,.236])K.tube(Me,T*.503,nt,V*.317,.05,.01,.05,0,0,0,"brass")}for(let V=0;V<31;V++){const nt=V*.016+.006;if(xt.box(V%2?Me:He,T*nt,-.011,.362,.006,.029,.006,0,0,.3),V<19)for(const dt of[1,-1])K.box(16764e3,T*.369+dt*.029,.055+.01*V,.347,.0026,.006,.003)}for(let V=0;V<61;V++)for(const nt of[-1,1])xt.box(Me,T*.369+.027*nt,.051,-.342+V*.011,.002,.0018,.006),V<58&&xt.box(Me,-.531+V*.0185,.062,(.052+.005*nt)*T,.011,.002,.0018);for(let V=-9;V<=9;V++)K.box(Me,V*.025,.243,.337*T,.009,.009,.003,0,0,ge/4),K.box(Me,V*.025,.058,.337*T,.009,.009,.003,0,0,ge/4)}K.add("round",Me,0,.025,0,1.049,.052,.681,0,0,0,"brass"),K.box(nh,0,.046,0,1.01,.021,.644);for(const T of[-1,1]){K.box(Gt,0,.151,T*.311,1.036,.257,.038),K.box(Gt,T*.498,.151,0,.04,.257,.621);for(const V of[.047,.263])K.box(Me,0,V,T*.331,1.04,.013,.008),K.box(Me,T*.521,V,0,.01,.013,.658);for(const V of[-1,1]){K.box(He,T*.486,.144,V*.332,.049,.21,.012),K.add("round",En,T*.369,.144,V*.338,.089,.222,.011,0,0,0,"satin");for(const nt of[.331,.407])K.box(Me,T*nt,.144,V*.346,.004,.222,.006);for(const nt of[.076,.141,.206])K.orb(Me,T*.484,nt,V*.341,.021,.021,.01)}for(let V=0;V<11;V++)K.box(Me,T*.523,.16,V*.051-.255,.009,.031,.031,0,ge/4);xt.box(En,T*.369,.043,0,.087,.014,.731),xt.box(En,T*.369,0,.363,.09,.081,.009);for(const V of[.331,.407])xt.box(Me,T*V,.051,0,.0036,.003,.701)}for(let T=0;T<154;T++)K.box(T%2?15184228:16770728,o()*.935-.47,.054+o()*.062,o()*.476-.239,.012,.018,.158,tn*o(),.73-o(),.456-o());p(ct,nv(),0,.151,.359,.592,.142,0,0,!0),_(0,.771,.8,1.55,1.09,.94,it),xt.add("round",Me,0,0,0,1.099,.075,.722,0,0,0,"satin"),xt.box(He,0,-.031,0,1.1,.016,.725),xt.box(16770450,0,.039,0,1.056,.004,.682),xt.box(En,0,.052,0,1.104,.018,.143);for(const T of[-1,1])xt.box(En,T*.551,0,0,.011,.1,.143);xt.add("round",En,0,.128,0,.116,.113,.121,.16,0,.22,"satin"),xt.orb(Me,0,.184,0,.057,.044,.057,0,0,0,"brass"),K.finish(),xt.finish();const Mt=Array.from({length:8},(T,V)=>{const nt=i(V);return ct.add(nt),nt}),Bt=i(16);ct.add(Bt);const te=y(M,v,.489,.9),lt=y(Array.from({length:227},()=>[(o()-.5)*8,o()*3.8,o()*3.78-3.54]).flat(),A,.038,.26),ht=di(64,64,T=>{T.fillStyle="#ffdc78",Vi(T,32,32,31,4)}),mt=y(new Array(396).fill(0),ht,.052,1,ct),k=mt.geometry.attributes.position,ft=y([0,.25,0],v,1.4,.8,ct),pt=y([N,.624,-2.253],v,2.9,.94),Tt=new Wl(16753455,0,1.78,1.5);Tt.position.set(0,.35,.065),ct.add(Tt);const ut=new Wl(16733701,5,4,1.8);ut.position.set(N,.93,-1.89);const et=new Do(16766379,2.28);et.position.set(2.06,3.319,3.414),et.target.position.set(0,.92,0),et.castShadow=!0,et.shadow.mapSize.set(1024,1024),Object.assign(et.shadow.camera,{left:-3.7,right:3.7,top:2.55,bottom:-2.55,near:.1,far:12}),et.shadow.camera.updateProjectionMatrix(),et.shadow.bias=-27e-5,et.shadow.normalBias=.007;const Ut=new Do(9159935,2.12);Ut.position.set(-1.3,1.35,-3.3);const Xt=new Cf(16640462,15504245,.72),me=new Wl(16749632,3.7,3.9,1.9);me.position.set(ce,1.81,-2.09),r.add(et,et.target,Ut,Xt,me,ut);const de=[8.6,9.5,10.35,11.2,12,12.8,13.6,14.54],on=[1,.86,1,.51,1,1,1,.52],Be=[.437,.194,.237,.242,.192,.242,.187,.255];function ai(T){const V=re(T,2.48,3.37),nt=re(T,2.74,3.81),dt=ca(T,25,25.46);ct.position.y=.779+.016*Ht(ge*dt),ct.rotation.z=Ht(56*T)*.016*(re(T,2.13,2.58)-re(T,2.67,2.84)),Lt.position.set(-1.988*nt,.294+.664*V+.507*Ht(nt*ge)-1.667*nt*nt,-.19*V+.5*nt),Lt.rotation.set(-.61*V+.543*nt,4.3*nt,.18*V+2.831*nt),Nt.scale.set(1,1+.16*Ht(17*V)*Ht(V*ge),1),Nt.rotation.y=.18*Ht(ge*V),Lt.visible=nt<1;const Ct=Mt[0],ne=re(T,3.37,4.24),qt=re(T,5.62,6.59),oe=re(T,2.48,2.97)-re(T,16.91,17.33);if(mt.visible=ft.visible=oe>0,Tt.intensity=oe*(.37+.077*Ht(T*7)+.62*(1-re(T,3.3,4))),ft.material.opacity=oe*(.29+1.34*(1-re(T,3.1,4.13))),mt.visible){mt.material.opacity=oe*(.51+.43*(1-re(T,3,5)));for(let z=0;z<k.count;z++){const Y=(T*.77+.191*z)%1,q=z*17+T,W=.39+Y*(.41+.34*Ht(z*.88));k.setXYZ(z,W*Ht(q),.131+Y*(.97+.19*ye(z)),.71*W*ye(q))}k.needsUpdate=!0}Ct.visible=ne>0,Ct.position.set(.038*ne-.416*qt,.044+.327*ne-.28*qt+.027*Ht(T*4)*ne*(1-qt),-.161*qt),Ct.scale.setScalar(Be[0]*(.4+.7*ne-.1*qt)),Ct.rotation.set(-.08*Ht(4*T)*(1-qt),-.397+.753*re(T,4.13,5.77)+tn*(ne-1)+.26*qt,.09*Ht(T*4)*(1-qt));const bt=re(T,14.296,15.137),ie=re(T,16.677,17.646),R=bt-ie;Bt.visible=bt>0,Bt.scale.setScalar(.178+.164*R),Bt.position.set(-.054*R-.142*ie,.078+.448*bt-.291*ie+.017*Ht(6*T)*R+.061*Ht(dt*ge),-.033+.268*R+.17*ie),Bt.rotation.set(.041*R+.091*ie,-tn*(1-bt)-.369+.744*re(T,15.016,16.733)-.44*ie,.076*Ht(7*T)*R);for(let z=1;z<=7;z++){const Y=Mt[z],q=de[z-1],W=de[z]-q,vt=ca(T,q-.069,q+W),It=re(vt,0,.34),zt=re(vt,.724,1),Pt=It-zt;Y.visible=vt>0;const Kt=Be[z]*(.56+.44*It)+.155*Pt;Y.scale.setScalar(Kt);const se=[0,-.19,.004,.266,-.288,-.029,.19,.357][z],Jt=z<4?-.154:.13,be=.099+Pt*(.457-on[z]*Kt*.51+.024*Ht(vt*ge))+.041*Ht(dt*ge);Y.position.set(se*(1-Pt),be,Jt*(1-Pt)+.158*Pt),Y.rotation.set(-.064*Pt,(-.09+.18*Ht(z*7))*(1-Pt)+.54*Ht(vt*tn)*Pt+.046*Pt,.116*Ht(vt*tn)*Pt)}}const Yn=new L,fo=new L;function Wa(T){const V=t.aspect,nt=1-re(V,.59,1.14);function dt(bt,ie,R,z,Y,q,W,vt=0,It=12){fo.set(bt,ie,R),Yn.set(z,Y,q),t.fov=W+It*nt,t.userData.focusDistance=fo.distanceTo(Yn),t.position.copy(fo),t.up.set(0,1,0),t.lookAt(Yn),t.rotateZ(vt)}const Ct=re(T,0,1.65),ne=re(T,1.65,3.35),qt=re(T,3.35,5.91),oe=re(T,5.91,7.383);if(T<1.65){const bt=-(1-nt)*ZA(V*.38,.87)*(1-Ct);dt(-.099-.864*Ct,1.616+.378*Ct+.271*nt,3.226-.916*Ct+.353*nt,bt,1.329-.094*Ct-.327*nt,.207+.37*Ct,41.1-5*Ct,-Ct*.034,12)}else if(T<3.35){const bt=re(T,1.65,2.034),ie=re(T,2.034,2.579),R=re(T,2.579,3.35),z=34.9-4.1*bt-2.6*ie+15.2*R,Y=(28+20*(bt-ie))*nt,q=2*Pn.radToDeg(Math.atan(.529/V));dt(.454-.39*bt-.28*ie+.087*R,1.159-.164*bt+.546*ie+.7*R,2.162-.348*bt-.145*ie+.416*R,0,.967-.036*bt+.263*ie-.035*R,1.125-.336*ie,z+Y+$l(0,q-z-Y)*(bt-ie),.033-.059*ne,0)}else if(T<5.91){const bt=re(T,3.35,4.19);dt(-.571+1.049*qt,1.593-.332*bt+.126*qt,1.972-.254*qt,0,1.075+.309*bt,.795,36.8-1.32*qt,.089*(1-qt),12)}else if(T<7.383){const bt=.521-.768*oe;dt(Ht(bt)*1.346,1.49+.249*oe,.126+ye(bt)*1.346,-.031,1.509,.206,36.8-7*oe,.019+.039*oe,20)}else if(T<8.6){const bt=re(T,7.383,8.6);dt(-.71-.349*bt,1.32-.098*bt,2.11-.081*bt,-.922,1.108,.994,42-.337*bt,.052-.098*bt,24)}else if(T<14.5){const bt=ca(T,8.6,14.5),ie=$l(0,de.findLastIndex(q=>q<=T)),R=(T-de[ie])/(de[ie+1]-de[ie]),z=.205*Ht(R*ge*2)*(ie%2?1:-1)+.09*ye(bt*ge),Y=re(T,14.043,14.5);dt(.985*Ht(z)-.49*Y,1.541+.105*Ht(ge*bt)+.683*Y,.91+.985*ye(z)+.269*Y,0,1.339-.264*Y,.96-.151*Y,33.8+3.5*ye(R*tn)+7.97*Y,.072*Ht(R*tn),17+5*Y)}else if(T<17.45){const bt=re(T,14.5,16.715),ie=re(T,16.5,17.45),R=re(T,14.5,15.15),z=-.528+.83*bt;dt(Ht(z)*.936-.05-.395*ie,1.776-.182*R+.104*ie+.448*(1-R),1.046+ye(z)*.936-.319*ie+.302*(1-R),-.05*(1-ie),1.075+.325*R+.149*ie,1.024-.735*ie,45.12-17.7*R+6*ie,.043-.102*bt,23)}else if(T<20){const bt=re(T,17.45,20);dt(.56-.974*bt,1.546+.165*bt,1.763-.451*bt,.017,1.528,.21,34+3.99*bt,.07-.052*bt,17)}else if(T<22.25){const bt=re(T,20,22.25);dt(-.111+.149*bt,1.596-.054*bt,1.007+.141*bt,0,1.555-.035*bt,.233,23+15*bt,.027-.081*bt,22)}else if(T<25){const bt=re(T,22.25,25);dt(.844-1.383*bt,1.243+.338*bt,1.981-.21*bt,0,1.424+.043*bt,.168,37-2.65*bt,.083-.153*bt,21)}else if(T<26.3){const bt=Gc(1-ca(T,25,25.65),2),ie=re(T,25,26.3);dt(-1.146+ie*.43,1.652+.054*bt*Ht(T*99),2.19+.078*bt*Ht(T*91),0,1.29,.336,34-4*ie,.041+.025*bt*ye(T*32),21)}else if(T<28.02){const bt=re(T,26.3,28.02);dt(1.09+1.926*bt,1.765-.618*bt,2.524+.496*bt,e.root.position.x,1.187,0,41+.1*bt,.09*bt,10)}else{const bt=ca(T,28.02,30);dt(5.47+.784*bt,1.32-.213*Ht(bt*ge)+.17*bt,.75-.39*bt,e.root.position.x,1.163+.29*bt,.48,40.5+3*bt,.019*Ht(bt*11),18)}t.near=.04,t.updateProjectionMatrix(),t.updateMatrixWorld()}let qr=0;function uo(T,V,nt=0){T===0&&(qr+=V);const dt=T||qr,Ct=re(T,.85,2.37)-re(T,2.65,3.66)+re(T,24.84,25.05)-re(T,25.27,25.75),ne=(.43*re(T,4.69,5.94)+.56*re(T,15.56,17.64))*(1-re(T,26.46,27)),qt=$l(0,T-26.3),oe=re(qt,0,.42),bt=1.548*(qt-.21*oe)*oe,ie=.528*re(bt,1.45,3.46);e.root.position.set(bt,0,ie),e.root.rotation.y=1.574*oe-.314*Ht(ge*re(bt,1.45,3.46))+.071*Ht(T*2.3)*ne,e.update(V,{time:dt,growth:0,speed:oe*1.548,roll:0,reach:Ct,talk:nt,anger:ne}),At.position.set(bt,.018,ie),F.rotation.y=1.96*re(bt,1.96,3.16),yt.rotation.y=-.3+.377*Ht(.73*dt),te.material.opacity=.89+.11*Ht(dt*3),lt.position.set(.13*Ht(.43*dt),.194*ye(.54*dt),.07*ye(.81*dt));for(const[z,Y]of at.entries()){const q=z*2.4;Y.scale.y=.25+.42*Gc(ye(5*dt+q),2)+.18*Gc(Ht(11*dt+q),2),Y.position.y=Y.scale.y*.516,Y.rotation.z=.35*Ht(4*dt+q)}const R=1+.1*Ht(6.6*dt)+.078*Ht(14*dt);ut.intensity=6*R,pt.material.opacity=R;for(let z=0;z<G.count;z++)G.setX(z,U[z*3]+.078*Ht(z+dt*.82)),G.setY(z,1+(U[z*3+1]-1+2.55-(.196+.043*(z%4))*dt%2.55)%2.55);G.needsUpdate=!0,ai(T),Wa(T)}return uo(0,0),{update:uo,dispose(){r.removeFromParent(),e.root.parent===n&&e.root.removeFromParent(),e.root.rotation.set(0,0,0),e.root.position.set(0,0,0),et.shadow.dispose(),delete t.userData.focusDistance;for(const T of[m,...f,...Object.values(l),...Object.values(c),...x,...g])T.dispose()}}}const{sin:le,cos:ae,PI:Fn}=Math,An=Fn*2,Te=16757558,bn=11758104,In=16771476,Hn=16772548,Fo=16776436,ei=15276084,Nr=9177380,Sd=2126918,rv=3154475,yd=6301463,Pf=n=>new L(...n),Qi=[0,0,0],ys=[-Fn/2,0,0],nn=[-1,1],Sr=1536,Pe=Sr/4,Mi=7;function av(){const n=document.createElement("canvas");n.width=n.height=Sr;const t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,Sr,Sr);const e="#ffc962",i="#fff3ce",s="#06453d",o="#a5092b",a=[[i,s,"CUVÉE DES AÎNÉS","VIN","PÉTILLANT","BRUT   •   75 CL"],["#fcdfb3","#762228","MAISON DUMONT","RILLETTES","DU MANS","PUR PORC    •    180 G"],["#18273a","#ffce6b","LES DÉLICES","PÂTES","À LA TRUFFE","TRADITION    •    250 G"],[o,i,"MAISON DU NORD","BISCUITS","DE NOËL","PUR BEURRE   •   250 G"],[i,o,"LE VERGER","CONFITURE","DE FRAISES","FRUITS DE FRANCE"],["#153c58",i,"LES FÊTES","CHOCOLAT","NOIR","72 % DE CACAO"],["#fff0c1","#48201b","LE RUCHER","MIEL","DES ALPES","RÉCOLTÉ EN FRANCE"],[s,"#fdde85","L’ATELIER","PAIN","D’ÉPICES","ORANGE & CANNELLE"],[o,e,"FÊTES","BRUT","✦",""],["#541535","#ffe797","MAISON DU PÉRIGORD","FOIE GRAS","150 g","DE CANARD  •  FRANCE"]];function l(d,h,u,m,x){t.fillStyle=d,t.fillRect(h,u,m,x)}function c(d,h,u,m,x,g){t.fillStyle=g,t.beginPath(),t.ellipse(d,h,u,m,x,0,An),t.fill()}for(const[d,h]of a.entries()){t.save(),t.translate(d%4*Pe+Mi,Math.floor(d/4)*Pe+Mi),t.scale((Pe-Mi*2)/400,(Pe-Mi*2)/400);const[u,m,x,g,p,A]=h,_=[o,o,"#d7ad5f",e,s,e,o,e,e,e][d];l(u,-4,-4,408,408);const v=t.createLinearGradient(0,0,80,400);v.addColorStop(0,"#ffffff2e"),v.addColorStop(.4,"#ffffff03"),v.addColorStop(1,"#48211326"),l(v,0,0,400,400);for(const y of[10,19])t.strokeStyle=y===10?_:m,t.lineWidth=y===10?7:2,t.beginPath(),t.roundRect(y,y,400-2*y,400-2*y,14),t.stroke();const M=(y,w,S,b=m,E=344,B="Georgia,serif")=>{t.fillStyle=b,t.textAlign="center",t.font="bold "+S+"px "+B,t.fillText(y,200,w,E)};for(const y of nn){t.save(),t.translate(200,88),t.scale(y,1);for(let w=0;w<5;w++){const S=27+w*14,b=15-w*w*1.35;c(S,b,10,3,-.6-w*.1,_),c(S+3,b+7,9,2.7,.3-w*.15,_)}t.restore(),l(_,200+y*81-52,306,104,2);for(const w of nn)for(let S=0;S<4;S++){const b=200+y*(167-S*4),E=202+w*(167-S*4);c(b,E,8-S,3,.75*y*w,_)}}M(x,60,27,m,306,"Arial,sans-serif"),M("✦",120,46,_),M(g,210,d===9?108:93,m,343),M(p,281,d===9?85:61,d===9?"#fff5cd":_,340,"Arial,sans-serif"),M("◆",314,19,_),M(A,359,23,m,307,"Arial,sans-serif"),t.restore()}for(let d=10;d<=13;d++){t.save(),t.translate(d%4*Pe,Math.floor(d/4)*Pe),t.beginPath(),t.rect(0,0,Pe,Pe),t.clip();let h=154;const u=()=>(h=h*16807%2147483647)/2147483647;if(d===10){l("#fffae7",0,0,Pe,Pe);for(let m=0;m<10;m++)l("#d5102daf",m*40,0,20,Pe),l("#d5102daf",0,m*40,Pe,20)}else if(d===11){l("#fffdf3",0,0,Pe,Pe);const m=(Pe-Mi*2)/6;for(let x=-6;x<8;x++){const g=Mi+m*x;t.fillStyle="#ed1033",t.beginPath();for(const[p,A]of[[0,0],[.44,0],[5.44,1],[5,1]])t.lineTo(g+p*m,Mi+A*(Pe-2*Mi));t.fill()}}else if(d===12){l("#ffc456",0,0,Pe,Pe);for(let m=0;m<1200;m++)t.save(),t.translate(u()*Pe,u()*Pe),t.rotate(u()*1.7),l(u()>.5?"#fff5b34d":"#64260340",-2,0,1.35,6+u()*35),t.restore()}else{l("#55291c",0,0,Pe,Pe);for(let m=0;m<85;m++){t.strokeStyle=u()>.42?"#2409036a":"#d18b565e",t.lineWidth=1+u()*10,t.beginPath();const x=u()*Pe;t.moveTo(0,x),t.bezierCurveTo(100,x-15,200,x+18,Pe,x),t.stroke()}}t.restore()}const f=new ro(n);return f.colorSpace=mn,f}class cv{constructor(t){this.hd=t}vertices=[];normals=[];colors=[];tex=[];finish=[];indices=[];add(t,e,i=Qi,s=null,o=15,r=.51,a=0){s?.isQuaternion?t.applyQuaternion(s):s&&t.rotateZ(s[2]).rotateX(s[0]).rotateY(s[1]);const{position:l,normal:c,uv:f}=t.attributes,d=this.vertices.length/3,h=new Zt(e);(e===Te||e===bn||e===In)&&(r=.27,a=.43);for(let m=0;m<l.count;m++){const x=l.getX(m),g=l.getY(m),p=l.getZ(m),A=c.getY(m);this.vertices.push(x+i[0],g+i[1],p+i[2]),this.normals.push(c.getX(m),A,c.getZ(m));const _=.93+.08*A+.24*Math.min(0,A);this.colors.push(h.r*_,h.g*_,h.b*_),this.finish.push(r,a);const v=o===15?.5:f.getX(m),M=o===15?.5:f.getY(m);this.tex.push((o%4*Pe+Mi+v*(Pe-Mi*2))/Sr,1-(Math.floor(o/4)*Pe+Mi+(1-M)*(Pe-Mi*2))/Sr)}const u=t.index?.array;for(let m=0;m<(u?.length??l.count);m++)this.indices.push(d+(u?u[m]:m));t.dispose()}egg(t,e,i,s,o,r=o,a=o,l=null,c=10,f=.48){this.hd&&(c=Math.ceil(c*1.55)),this.add(new Ze(1,c,Math.max(5,c*.6|0)).scale(o,r,a),t,[e,i,s],l,15,f)}box(t,e,i,s,o,r,a,l=0,c=null){this.add(l?new Xo(o,r,a,this.hd?3:2,l):new Pi(o,r,a),t,[e,i,s],c)}cylinder(t,e,i,s,o=36,r=0,a=0,l=.48){this.add(new sn(e,e,s,this.hd?2*o:o),t,[r,i,a],null,15,l)}profile(t,e,i=40,s=null,o=Qi,r=.37,a=15){this.add(new Dr(e.map(([l,c])=>new gt(c,l)),this.hd?2*i:i),t,o,s,a,r)}loop(t,e,i,s,o=[0,i,0],r=ys,a=36){this.add(new rs(e,s,this.hd?9:6,this.hd?Math.ceil(a*1.6):a),t,o,r)}band(t,e,i,s,o,r=36){this.add(new Dr([new gt(e,-s/2),new gt(e,s/2)],this.hd?2*r:r,-o/2,o),16777215,[0,i,0],null,t)}label(t,e,i,s,o,r,a=null){this.add(new ni(o,r),16777215,[e,i,s],a,t)}tube(t,e,i,s=12,o=7,r=15){this.add(new Yo(new ao(e.map(Pf)),this.hd?s*2:s,i,this.hd?o+2:o),t,Qi,null,r,.32)}bake(){const t=new _e;for(const[r,a,l]of[["position",this.vertices,3],["normal",this.normals,3],["color",this.colors,3],["uv",this.tex,2],["glaze",this.finish,2]])t.setAttribute(r,new Qt(a,l));t.setIndex(this.indices),t.computeBoundingBox();const{min:e,max:i}=t.boundingBox,s=t.boundingBox.getSize(new L);t.translate(-(e.x+i.x)/2,-e.y,-(e.z+i.z)/2);const o=1/Math.max(s.x,s.y,s.z);return t.scale(o,o,o),t}}function lv(n){n.profile(1328943,[[0,0],[0,.117],[.005,.13],[.015,.141],[.032,.145],[.502,.145],[.54,.142],[.574,.134],[.605,.12],[.644,.097],[.675,.075],[.709,.059],[.75,.051],[.85,.044],[.92,.043],[.98,.039],[.98,0]],56,null,Qi,.16),n.profile(534555,[[.012,.138],[.017,.144],[.043,.146],[.049,.145]],56),n.band(0,.146,.299,.25,2.34);for(const t of[.158,.44])n.cylinder(Te,.1462,t,.006,48);for(const t of nn){const e=[[t*.119,.487,.085],[t*.119,.53,.084],[t*.108,.577,.076],[t*.091,.61,.077],[t*.063,.668,.05]];n.tube(t===1?4168035:10212767,e,t===1?.003:.0045),n.egg(7781757,t*.122,.095,.08,.003,.037,.003)}if(n.profile(16777215,[[.678,.073],[.684,.074],[.722,.058],[.785,.051],[.873,.046],[.925,.048],[.93,.057],[.946,.06],[.957,.056],[.98,.054],[.995,.047],[1,.035],[1,0]],48,null,Qi,.27,12),n.loop(bn,.073,.683,.003),n.loop(Te,.058,.948,.003),n.profile(Nr,[[.719,.06],[.804,.053]],40),n.band(8,.061,.759,.078,2.25),n.loop(Te,.06,.718,.003),n.loop(In,.054,.805,.002),n.hd){n.loop(bn,.052,.933,.0019),n.loop(In,.054,.961,.0018),n.loop(bn,.049,.991,.0017);for(let t=0;t<5;t++){const e=t*An/5+.39,i=[[.929,.057],[.947,.061],[.967,.056],[.989,.052],[.998,.043],[1,.029]];n.tube(bn,i.map(([s,o])=>[le(e)*o,s,ae(e)*o]),.0017,7,5)}n.loop(Te,.1455,.436,.002),n.loop(Te,.1455,.163,.002);for(let t=0;t<28;t++){const e=An*t/28;n.box(2315828,le(e)*.144,.032,ae(e)*.144,.003,.018,.006,0,[0,e,0])}}}function e0(n,t){const e=t===1,i=t===4,s=e?.495:i?.375:.402,o=e?.856:1,r=e?12153424:i?11012391:15896841,a=e?8205859:i?5704486:12013570;n.profile(r,[[0,0],[0,s*.86],[.036,s*.956],[.09,s],[o-.247,s],[o-.195,s*.95],[o-.151,s*.83],[o-.082,s*.83],[o-.082,0]],i?44:36,null,Qi,.21),n.loop(a,s*.93,.04,.019),n.loop(16177318,s*.974,.068,.011),n.band(t,s+.004,(o-.126)*.5,o-.437,2.46);for(const f of nn){const d=s*le(1.4*f),h=s*ae(1.4*f);n.egg(16768437,d,.32,h,.009,.176,.01),n.egg(16772554,d,.54,h,.011,.024,.01)}for(let f=0;f<68;f++){const d=2.4*f,h=.12+(o-.42)*(f*13%67/67);Math.cos(d)>.28||n.egg(f%3?a:e?15383456:i?16727379:16769358,le(d)*(s-.017),h,ae(d)*(s-.017),.029,.014,.025,[0,0,d],6)}const l=i?ei:e?Nr:Te,c=e?.492:s*.954;if(n.cylinder(rv,c*.983,o-.115,.026),n.cylinder(l,c,o-.067,.107),n.loop(Te,c-.004,o-.111,.009),n.loop(l,c-.01,o-.014,.014),n.cylinder(l,c-.01,o-.011,.021),i)n.band(10,c+.002,o-.063,.09,An),n.add(new Ir(c-.005,n.hd?72:36),16777215,[0,o+.001,0],ys,10);else{const f=n.hd?76:44;for(let d=0;d<f;d++){const h=d*An/f;n.box(l,c*le(h),o-.059,c*ae(h),.018,.063,.01,0,[0,h,0])}}n.hd&&(n.loop(16574136,s*.947,.041,.006),n.loop(15710318,s*.996,.106,.005),n.loop(a,s*.995,o-.244,.008),n.loop(16768437,s*.95,o-.197,.006),n.loop(In,c-.013,o-.091,.007)),n.loop(Te,c*.864,o,.006),n.cylinder(e?Nr:Hn,c*.615,o+.001,.005),n.loop(e?Te:bn,c*.616,o+.005,.008),n.label(t,0,o+.007,0,c*.886,c*.886,ys)}function fv(n){const e=[[0,.337,.135],[.047,.344,.17],[.115,.349,.178],[.644,.347,.167],[.768,.32,.151],[.869,.327,.072],[.93,.336,.016],[.956,.347,.008],[.999,.347,.008]];for(const i of nn){const s=[],o=[],r=[],a=n.hd?48:24;for(const[c,[f,d,h]]of e.entries())for(let u=0;u<=a;u++){const m=u/a,x=2*m-1,g=.011*Math.sin(x*22+c*.85)+.005*Math.sin(x*36+c*.53);if(s.push(x*d,f+(c===8?.011*(u%2):0),i*h*(1-.98*Math.pow(x,8))+g),r.push(m,f),c&&u){const p=c*(a+1)+u,A=p-a-1;i===1?o.push(A-1,A,p-1,A,p,p-1):o.push(A-1,p-1,A,A,p-1,p)}}const l=new _e;l.setAttribute("position",new Qt(s,3)),l.setAttribute("uv",new Qt(r,2)),l.setIndex(o),l.computeVertexNormals(),n.add(l,1323597,Qi,null,15,.3)}if(n.hd){for(let i=0;i<36;i++)n.box(2242891,(i-17.5)*.0185,.971,.016,.005,.024,.004);for(const i of nn)n.box(13144388,i*.27,.326,.208,.008,.428,.016,.004)}n.box(Te,0,.936,.021,.686,.018,.019),n.box(bn,0,.902,.045,.667,.012,.014),n.box(Te,0,.057,.18,.611,.017,.024),n.box(11822867,0,.327,.166,.527,.458,.082,.04);for(let i=0;i<4;i++)for(let s=0;s<3;s++){const o=(i-1.5)*.117,r=.187+s*.136,a=i+s*4,l=le(a)*.41+.34,c=[-.28,.13*ae(a),l],f=a%2?16362531:16763717;n.profile(f,[[-.072,.022],[-.072,.04],[.073,.04],[.073,.022],[-.072,.022]],10,c,[o,r,.216]),n.egg(10109969,o-.055*le(l),r+.055*ae(l),.202,.021,.017,.021);for(const d of nn){const h=d*.016,u=o+h*ae(l),m=r+h*le(l);n.box(d===1?16767835:15502605,u,m+.009,.251,.008,.123,.006,0,c)}}n.box(1323597,0,.688,.207,.639,.345,.056,.021),n.label(2,0,.686,.236,.625,.334);for(const i of nn)n.tube(16770723,[[.274*i,.104,.192],[.272*i,.383,.216],[.281*i,.5,.195]],.005,6);n.label(2,0,.433,-.2,.53,.355,[0,Fn,0])}function za(n,t,e,i,s=1,o=0){for(const r of nn){const a=o+r*.94;for(let l=0;l<3;l++){const c=(.06+l*.056)*s;n.egg(l===1?Sd:3572546,t+le(a)*c,e+.019*s,i+ae(a)*c,(.068-l*.011)*s,.024*s,.074*s,[0,a,.13])}n.tube(9747793,[[t,e+.042*s,i],[t+.164*le(a)*s,e+.044*s,i+.164*ae(a)*s]],.004*s,2,4)}for(const[r,a]of[[.038,-.012],[-.038,-.018],[0,.044]])n.egg(ei,t+r*s,e+.055*s,i+a*s,.042*s,.044*s,.042*s,null,9,.21)}function uv(n){n.cylinder(Nr,.484,.22,.416,56),n.loop(bn,.482,.017,.017);for(let e=0;e<34;e++){const i=e*An/34;for(const s of[.088,.304])n.egg(e%2?Te:Hn,.485*le(i),s,.485*ae(i),.012,.013,.012,null,6)}for(const e of[-.5,.5])n.loop(Te,.484,.196+e*.281,.008),n.loop(In,.484,.196+e*.248,.004);n.band(3,.489,.198,.267,1.58);for(const e of nn){const i=e*1.235;for(let s=0;s<3;s++){const o=.165+.045*s;n.add(new so(.085-s*.012,.081,6),746066,[.486*le(i),o,.486*ae(i)])}n.egg(Te,.491*le(i),.302,.491*ae(i),.02)}n.cylinder(1471848,.488,.445,.087,56),n.loop(Te,.487,.405,.011),n.loop(In,.487,.479,.013),n.cylinder(ei,.424,.489,.009,48),n.loop(bn,.423,.498,.009),n.loop(Te,.399,.497,.004),n.label(3,0,.496,0,.61,.452,ys);for(let e=0;e<22;e++){const i=e*An/22;n.egg(e%2?Te:Hn,.455*le(i),.491,.455*ae(i),.026,.009,.014,[0,i,0],8)}za(n,0,.501,-.284,.57,Fn)}function hv(n){n.box(4331027,0,.494,0,.54,.974,.09,.019);for(let t=0;t<3;t++)for(let e=0;e<2;e++){const i=(t-1)*.178,s=.729+e*.17;n.box(yd,i,s,.048,.166,.161,.064,.019),n.box(7614753,i,s,.079,.12,.117,.012,.005),n.box(5184533,i,s,.085,.109,.106,.007,.003),n.egg(8205344,i,s,.091,.022,.042,.006,[0,0,.57],9),n.box(5118740,i,s,.098,.005,.066,.002,0,[0,0,.57])}n.box(Te,0,.523,0,.56,.336,.166,.015);for(let t=0;t<9;t++){const e=le(t*11);n.box(t%2?Te:bn,(t-4)*.06,.676+.026*e,.093,.081,.089,.009,0,[0,0,e*.33])}if(n.hd)for(let t=-6;t<=6;t++){const e=t*.04;n.box(t%2?In:bn,e,.675+.021*le(t*1.54),.101,.004,.079,.005,0,[0,0,.41*ae(t)])}n.box(1324880,0,.315,0,.573,.63,.184,.018),n.label(5,0,.313,.094,.544,.562),n.box(Te,0,.611,.093,.56,.012,.01),n.box(bn,0,.019,.093,.55,.013,.012)}function dv(n){let t=706;const e=()=>(t=t*16807%2147483647)/2147483647;n.box(9188373,0,.216,0,.968,.431,.543,.089),n.egg(10372381,0,.377,0,.472,.144,.25,null,21);for(const s of nn){n.box(12345122,s*.46,.219,0,.057,.379,.465,.026);for(let o=0;o<45;o++){const r=.049+.33*e(),a=(e()-.5)*.417;n.egg(o%3?8729870:16100177,s*.49,r,a,.005,.003+e()*.009,.004+.009*e(),null,6)}}for(let s=0;s<36;s++){const o=.81*(e()-.5),r=.355*(e()-.5);n.egg(s%3===0?13132562:Hn,o,.378+.146*Math.sqrt(Math.max(.16,1-o*o/.224-r*r/.063)),r,.031,.013,.016,[0,s,0],7)}if(n.hd)for(const s of nn){n.box(bn,s*.181,.249,0,.006,.497,.566,.003),n.box(In,s*.166,.25,.281,.005,.461,.006);for(let o=0;o<14;o++){const r=.179+o*.012;n.egg(12604438,s*r,.41+.046*le(o*.7),.134+.027*ae(o*1.14),.018,.014,.014,null,7)}}n.box(1464128,0,.25,0,.38,.523,.563,.052),n.box(Te,0,.267,0,.08,.54,.568,.012),n.label(7,0,.248,.291,.505,.313),n.label(7,0,.542,0,.369,.323,ys),n.label(7,0,.244,-.289,.492,.306,[0,Fn,0])}function pv(n){n.profile(Te,[[.02,0],[.02,.475],[.048,.484],[.066,.468],[.642,.468],[.657,.482],[.679,.478],[.679,0]],60,null,Qi,.23),n.band(9,.471,.343,.509,2.38);for(const t of[-1.25,1.25]){const e=.47*le(t),i=.47*ae(t);for(let s=0;s<6;s++)n.egg(In,e,.142+s*.081,i,.007,.013,.008);n.box(In,.47*le(t*1.1),.341,.47*ae(t*1.1),.013,.493,.009,0,[0,t*1.1,0])}for(const t of nn){const e=.35+t*.327;n.loop(bn,.481,e,.019,[0,e,0],ys,60),n.loop(Te,.481,e+.003,.017,[0,e+.003,0],ys,60),n.loop(In,.469,.35+t*.281,.005,[0,.35+t*.281,0],ys,60)}if(n.hd){n.loop(In,.471,.075,.005),n.loop(bn,.471,.61,.006),n.loop(bn,.471,.596,.003),n.loop(In,.471,.641,.003);for(let t=0;t<33;t++){const e=1.42+t*(An-2.84)/32;n.box(t%2?bn:In,le(e)*.468,.344,ae(e)*.468,.006,.381,.004,0,[0,e,0])}}n.cylinder(6493751,.409,.682,.009,60),n.loop(bn,.43,.69,.006),n.loop(In,.397,.689,.006),n.label(9,0,.689,0,.622,.434,ys);for(const t of nn){n.egg(Te,0,.691,.302*t,.033,.007,.033);for(let e=1;e<=5;e++)for(const i of nn){const s=e*.142;n.egg(In,i*.312*le(s),.691,t*.312*ae(s),.018,.006,.008,[0,.3*t*i,0])}}}const sh=[lv,n=>e0(n,1),fv,uv,n=>e0(n,4),hv,n=>e0(n,6),dv,mv,gv,xv,Av,vv,_v,bv,Mv,pv];function Ed(n=!0){const t=av(),e=new Map,i=new We({map:t,vertexColors:!0,roughness:1,metalness:1});i.onBeforeCompile=o=>{o.vertexShader=`attribute vec2 glaze; varying vec2 vGlaze;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vGlaze=glaze;`),o.fragmentShader=`varying vec2 vGlaze;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor*=vGlaze.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=vGlaze.y;`)};function s(o){if(!sh[o])throw new RangeError("Gourmandise inconnue "+o);if(!e.has(o)){const l=new cv(n&&(o<8||o===16));sh[o](l),e.set(o,l.bake())}const r=new Ne,a=new ue(e.get(o),i);return a.castShadow=a.receiveShadow=!0,r.add(a),r}return{food:s,dispose(){for(const o of e.values())o.dispose();e.clear(),i.dispose(),t.dispose()}}}function mv(n){const t=new Ze(1,36,22),e=t.attributes.uv;for(let i=0;i<e.count;i++){const s=e.getX(i),o=e.getY(i);e.setXY(i,s,.5+.28*(o-.5))}n.add(t.scale(.205,.277,.205).rotateZ(-Fn/2),Fo,Qi,null,11,.17);for(const i of nn){const s=[],o=[],r=[];for(let c=0;c<=6;c++)for(let f=0;f<=32;f++){const d=c/6,h=An*f/32,u=d*.24+.252,m=.036+d*(.128+.038*ae(h*8)),x=h+1.6*d;if(s.push(i*(u+.015*le(8*h)*d*d),m*le(x),m*ae(x)),r.push(d,f/32),c&&f){const g=c*33+f;o.push(g,g-1,g-34,g-34,g-33,g,g,g-33,g-34,g-34,g-1,g)}}const a=new _e;a.setAttribute("position",new Qt(s,3)),a.setAttribute("uv",new Qt(r,2)),a.setIndex(o),a.computeVertexNormals();const l=a.attributes.normal;for(let c=0;c<l.count;c++){const f=c%33*An/32+1.6*Math.floor(c/33)/6;l.setXYZ(c,-i*.6,.8*le(f),.8*ae(f))}n.add(a,ei,Qi,null,15,.19,.09),n.loop(Te,.07,0,.017,[.289*i,0,0],[0,Fn/2,0],18);for(let c=0;c<4;c++){const f=[];for(let d=0;d<=5;d++){const h=d/5,u=c*Fn/2+1.6*h;f.push([i*(h*.238+.252),(.036+h*.169)*le(u),(.036+h*.169)*ae(u)])}n.tube(In,f,.004,6,4)}}}function wd(n,t,e,i,s=1){const o=s;for(const r of nn)n.egg(Nr,t+r*.068*o,e-.005*o,i,.076*o,.043*o,.024*o,[0,0,r*.3]),n.egg(ei,t+r*.068*o,e+.011*o,i+.014*o,.068*o,.04*o,.022*o,[0,0,r*.3]),n.egg(Nr,t+r*.082*o,e+.017*o,i+.03*o,.037*o,.016*o,.01*o,[0,0,r*.3]),n.box(ei,t+.046*r*o,e-.069*o,i,.037*o,.147*o,.012*o,0,[0,0,.55*r]),n.box(Te,t+.074*r*o,e-.118*o,i+.007*o,.04*o,.009*o,.006*o,0,[0,0,.55*r]);n.egg(Te,t,e,i+.03*o,.041*o,.038*o,.039*o)}function gv(n){n.cylinder(14594947,.019,.296,.592,12),n.cylinder(Hn,.02,.236,.436,12),n.egg(Hn,0,.018,0,.02,.018,.02);const t=.021;n.add(new sn(.278,.278,.079,48).rotateX(Fn/2),ei,[0,.705,0]);for(const[e,i]of[[Hn,0],[ei,2*Fn/3],[1158267,4*Fn/3]]){const s=[];for(let r=0;r<68;r++){const a=r/67,l=i+An*1.6*a,c=.013+.256*a;s.push([ae(l)*c,.705+le(l)*c,t])}n.tube(e,s,.031,64,9),n.egg(e,...s[67],.031);const o=s.map(([r,a,l])=>[r,a,-l]);n.tube(e,o,.03,40,6)}n.loop(ei,.276,.705,.022,[0,.705,0],[0,0,0],48),n.egg(Hn,0,.705,.018,.046,.046,.044),wd(n,0,.412,.016,.95)}function xv(n){const t=[];for(let s=0;s<=4;s++)t.push([-.166,.056+s*.177,0]);for(let s=1;s<=16;s++){const o=Fn*s/16;t.push([-.166*ae(o),.764+.166*le(o),0])}t.push([.166,.717,0]);const e=new Yo(new ao(t.map(Pf)),88,.055,16),i=e.attributes.uv;for(let s=0;s<i.count;s++){const o=i.getX(s),r=i.getY(s);i.setXY(s,.15+r/3,1-o)}n.add(e,Fo,Qi,null,11,.2);for(const s of[t[0],t.at(-1)])n.cylinder(ei,.0555,s[1],.021,16,s[0]),n.egg(ei,s[0],s[1]-.009,0,.054,.047,.054,null,16,.21);wd(n,-.166,.517,.049,1.15)}function Av(n){n.box(Hn,0,.023,0,1,.046,.603,.022),n.box(bn,0,.031,0,.992,.016,.616,.007);const t=[0,0,-Fn/2],e=new sn(.235,.235,.844,32,1,!0).rotateZ(-Fn/2),i=e.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,i.getY(s),i.getX(s));n.add(e,Fo,[0,.276,0],null,13);for(let s=0;s<28;s++){const o=[];for(let r=0;r<6;r++){const a=s*An/28+.024*le(s+r*3);o.push([-.423+.169*r,.276+.23*ae(a),.23*le(a)])}n.tube(s%3?5710103:8795682,o,.014,7,5)}for(const s of nn){n.add(new sn(.232,.232,.023,32),yd,[s*.425,.276,0],t),n.add(new sn(.208,.208,.021,32),11493941,[s*.431,.276,0],t);const o=[];for(let r=0;r<72;r++){const a=r/71,l=.017+.171*a;o.push([.443*s,.276+l*le(a*2.35*An),l*ae(a*2.35*An)])}n.tube(Hn,o,.018,64,6)}for(const[s,o,r]of[[-.31,.062,.054],[-.209,.027,.077],[.32,.027,.053]]){n.egg(Hn,s,.526,o,r*.56,r*1.17,r*.56),n.egg(ei,s,.548+r*.66,o,r,.57*r,r);for(let a=0;a<4;a++)n.egg(Fo,s+.59*r*le(a*1.57),.548+r*1.12,o+.59*r*ae(a*1.57),.009)}for(let s=0;s<34;s++)n.egg(Fo,.38*le(s*1.6),.493+.016*ae(s),.09*ae(s*.81),.014,.016,.017,null,6);za(n,.059,.499,0,.88,.36)}function vv(n){n.profile(Hn,[[0,0],[0,.313],[.015,.376],[.052,.48],[.064,.5],[.078,.5],[.08,.487],[.062,.423],[.041,.36],[.04,0]],40),n.loop(Te,.479,.08,.008),n.egg(11945231,0,.207,-.038,.269,.192,.33,null,20,.29),n.egg(13129748,0,.276,-.037,.236,.13,.286,null,16,.31);for(const t of nn){n.egg(9647885,t*.211,.164,-.141,.089,.092,.183,[.31,0,t*.12],12),n.egg(16026148,t*.244,.14,-.066,.062,.063,.133,[.37,0,0],12);const e=new L(t*.23,.47,.86).normalize(),i=[t*.223,.208,.173],s=new Ii().setFromUnitVectors(new L(0,1,0),e);n.profile(13785616,[[-.169,.01],[-.111,.108],[-.043,.121],[.022,.117],[.102,.074],[.167,.051],[.18,.042],[.18,0]],16,s,i,.29);const o=r=>Pf(i).addScaledVector(e,r);n.add(new sn(.028,.037,.091,10),Hn,o(.201).toArray(),s);for(const r of nn){const a=o(.24);n.egg(Hn,a.x+r*.024,a.y,a.z,.033,.036,.034)}}for(let t=0;t<12;t++){const e=An*t/12,i=.386*le(e),s=.392*ae(e);for(let o=0;o<3;o++)n.egg(o===1?6594860:3505193,i+.041*le(e+o),.067+o*.008,s+.029*ae(e+o),.043,.031,.083,[.36,e+o,.1],7);n.egg(t%3===0?ei:16752167,i,.112,s,.038,.038,.039,null,9)}for(let t=0;t<22;t++){const e=t*2.42,i=.1+.057*ae(t*1.24);n.egg(8271630,i*le(e),.409-.032*i/.17,-.034+i*ae(e),.011,.005,.006,[0,e,.13],6)}za(n,0,.106,.379,.57)}function _v(n){const e=An-1.1;for(const[i,s,o,r]of[[.498,.398,.199,16420114],[.5,.034,.031,12605446],[.5,.031,.358,16761651],[.489,.021,.398,16761413]])n.add(new sn(i,i,s,42,1,!1,.55,e),r,[0,o,0]);for(const i of nn){const s=i*.55,o=.489;n.box(16763985,o*.5*le(s),.205,o*.5*ae(s),.01,.404,o,0,[0,s,0]);for(const[a,l,c]of[[.08,.275,.04],[.145,.116,.061],[.271,.279,.074],[.379,.12,.038],[.418,.289,.034]]){const f=a*le(s)-i*.005*ae(s),d=a*ae(s)+i*.005*le(s);n.egg(14055938,f,l,d,.003,c,c,[0,s,0],10),n.egg(16751891,f-i*.002,l-.009,d,.004,c*.76,c*.79,[0,s,0],8)}}for(let i=0;i<17;i++){const s=.76+(e-.42)*i/16,o=.389+.03*le(i*3),r=.026+.016*ae(i);n.egg(14448907,le(s)*o,.409,ae(s)*o,r,.003,r)}za(n,0,.41,-.119,1.1,Fn)}function bv(n){const t=(e,i,s=1)=>{const o=e*1.81,r=(.022+.152*Math.pow(1-Math.abs(e),.69))*s;return[(.344+ae(i)*r)*le(o),.053+.114*(1-e*e)-le(i)*r,-(.344+ae(i)*r)*ae(o)]};for(const e of nn)n.egg(15166222,e*.334,.053,.081,.021);for(let e=-4;e<=4;e++){const i=new ni(1,1,7,16),s=i.attributes.position;for(let o=0;o<s.count;o++){const r=s.getX(o),a=s.getY(o),l=Math.max(-1,Math.min(1,(e+r*1.35+.19*le(a*An))/4.37)),c=.94+.15*ae(Fn*r);s.setXYZ(o,...t(l,a*An,c))}i.computeVertexNormals(),n.add(i,e%2?15166222:16287767);for(const o of[-.34,.34]){const r=[];for(let a=0;a<=14;a++){const l=An*a/14;r.push(t(Math.max(-1,Math.min(1,(e+o*1.35+.19*le(l))/4.37)),l,1.022))}n.tube(e%3?16760399:16689203,r,.006,14,4)}}}function Mv(n){n.cylinder(Hn,.5,.026,.052,42),n.loop(Te,.489,.048,.009);for(const[t,e,i]of[[.454,.05,.334],[.3,.384,.319]]){n.profile(16434295,[[e,0],[e,t*.97],[e+.021,t],[e+i-.014,t],[e+i,t*.95],[e+i,0]],40),n.cylinder(Hn,t+.003,e+i*.51,.091),n.cylinder(ei,t+.005,e+i*.493,.037),n.cylinder(16774366,t+.009,e+i-.037,.068);for(let s=0;s<18;s++){const o=s*An/18,r=.078+.031*ae(s*2.72);n.egg(16774366,le(o)*(t-.017),e+i-.032,ae(o)*(t-.017),.039,r,.039,null,7);const a=le(o)*(t-.058),l=ae(o)*(t-.058);s%2?(n.egg(ei,a,e+i+.038,l,.047,.046,.047,null,10,.24),t<.4&&n.tube(Sd,[[a,e+i+.063,l],[a+.01,e+i+.095,l],[a+.027,e+i+.122,l-.012]],.005,4,4)):(n.egg(Fo,a,e+i+.042,l,.056,.055,.056,null,8),n.egg(Fo,a+.011,e+i+.076,l,.033,.044,.033,null,7))}}za(n,0,.712,0,.66,Fn)}const{sin:pn,cos:yi,PI:$c,abs:ef,max:ko,min:ul}=Math,va=$c*2,mi=16774621,gr=2694708,n0=6766139,Sv=16760118,Bs=[[493439,16759591,14095918,7879715,16760982,15493975,2260624],[16293916,1663646,637641,2758945,9850937,14379095,6896166],[1925550,14825783,2276829,12800802,16764588,15233639,1471325],[12658241,2536607,7948081,2564138,15246709,14636357,8803630],[10305724,16762442,16204675,15705147,16764323,16283753,4683692],[15943200,16771476,1606489,4137508,12682071,12996681,5390372]],Us=[-1,1],ms=(...n)=>new L(...n),yv=ms(0,1,0),Ev=new Ze(1,14,9),wv=new Ze(1,8,5),Tv=new Ze(1,6,4),Cv=new sn(1,1,1,8,1,!0),Ri=(n,t)=>new Zt(n).multiplyScalar(t);class mr{p=[];n=[];c=[];ids=[];ranges=[];add(t,e,i,s,o,r){const a=new Se,l=o?.isQuaternion?o:new Ii().setFromEuler(new ri(...o||[]));a.compose(ms(...i),l,ms(...s));const c=new fe().getNormalMatrix(a),f=ms(),d=ms(),h=new Zt,u=new Zt(e),{position:m,normal:x}=t.attributes,g=this.p.length/3;for(let p=0;p<m.count;p++){f.fromBufferAttribute(m,p).applyMatrix4(a),d.fromBufferAttribute(x,p).applyNormalMatrix(c),this.p.push(f.x,f.y,f.z),this.n.push(d.x,d.y,d.z),h.copy(u),r&&r(f,h);const A=.94+.058*d.y+ul(0,d.y)*.19;this.c.push(h.r*A,h.g*A,h.b*A)}for(const p of t.index.array)this.ids.push(g+p)}ball(t,e,i,s,o,r=o,a=o,l=null){this.add(ko(o,r,a)>.08?Ev:ko(o,r,a)>.021?wv:Tv,t,[e,i,s],[o,r,a],l)}rod(t,e,i,s){const o=ms(...i),r=ms(...s).sub(o),a=new Ii().setFromUnitVectors(yv,r.clone().normalize());this.add(Cv,t,o.addScaledVector(r,.5).toArray(),[e,r.length(),e],a)}arc(t,e,i){const s=new ao(i.map(o=>ms(...o)));this.add(new Yo(s,i.length*2,e,5),t,[0,0,0],[1,1,1])}shell(t,e,i=1){const s=new Dr(e.map(([o,r])=>new gt(r,o)),18);this.add(s,t,[0,0,0],[1,1,i])}key(t,e,i){const s=this.p.length;e(),this.ranges.push([t,s,this.p.length,i])}mesh(t,e,i,s=0,o=0,r=0){const a=new _e;for(const[c,f]of[["position",this.p],["normal",this.n],["color",this.c]])a.setAttribute(c,new Qt(f,3));if(a.setIndex(this.ids),this.ranges.length){const c=[0,1].map(()=>new Float32Array(this.p.length));for(const[f,d,h,u]of this.ranges)for(let m=d;m<h;m+=3)c[f].set(u(this.p[m],this.p[m+1],this.p[m+2]),m);a.morphTargetsRelative=!0,a.morphAttributes.position=c.map(f=>new Ye(f,3))}const l=new ue(a,i);return l.position.set(s,o,r),l.name=e,l.castShadow=l.receiveShadow=!0,t.add(l),l}}function Rv(n,t){const[,,e,i,s,o,r]=Bs[t],a=new Zt(o),l=Ri(s,.72),c=new Ze(1,30,20),f=c.attributes.position;for(let h=0;h<f.count;h++){const u=f.getY(h),m=f.getZ(h),x=f.getX(h),g=Math.exp(-((u+.34)**2)*13);f.setXYZ(h,x*(1+.075*g),u,m+.035*g*ko(0,m))}c.computeVertexNormals(),n.add(c,s,[0,0,0],[.185,.184,.174],null,(h,u)=>{h.z>0&&u.lerp(a,.78*Math.exp(-((ef(h.x)-.105)**2+(h.y+.048)**2)*605)),h.y>.045&&u.lerp(l,ul(1,(h.y-.045)*13))}),n.ball(i,0,.043,-.055,.199,.168,.161),n.ball(s,0,-.038,.174,.029,.022,.024),n.ball(Ri(o,1.15),0,-.035,.194,.015,.009,.005);for(const h of Us){n.ball(s,h*.181,-.016,0,.036,.047,.03),n.ball(o,h*.191,-.017,.02,.018,.026,.008),n.ball(i,h*.162,.042,.034,.034,.082,.038,[0,0,h*.14]);const u=h*.071;if(n.key(0,()=>{n.ball(Ri(s,.58),u,.002,.146,.052,.059,.022,[0,h*.31,0]),n.ball(16775923,u,0,.15,.049,.054,.024,[0,h*.31,0]),n.ball(gr,u-h*.007,0,.171,.035,.041,.013,[0,h*.23,0]),n.ball(r,u-h*.007,0,.175,.032,.038,.012,[0,h*.23,0]),n.ball(1380384,u-h*.007,.004,.181,.025,.031,.011,[0,h*.23,0]),n.ball(16777215,u-h*.007-.01,.018,.194,.009),n.ball(13697023,u-h*.007+.01,-.011,.194,.004),n.arc(gr,.0042,[[h*.032,.03,.17],[h*.056,.054,.155],[h*.088,.051,.143],[h*.113,.029,.128]])},(m,x,g)=>[0,-.958*x,-.115*ko(0,g-.15)]),n.key(1,()=>n.arc(i,.007,[[h*.036,.055,.166],[h*.068,.069,.154],[h*.108,.059,.129]]),m=>[0,.01+(.11-ef(m))*.09,-.006]),t===2||t===0||t===5)for(let m=0;m<3;m++){const x=.084+.016*m,g=-.049-m%2*.012,p=.18*Math.sqrt(1-(x/.198)**2-(g/.184)**2);n.ball(10900020,x*h,g,p,.0042)}}const d=(h,u)=>.174*(Math.sqrt(1-(h/.193)**2-(u/.184)**2)+.035*Math.exp(-((u/.184+.34)**2)*13));if(n.key(1,()=>{const h=n.p.length;n.ball(6625573,0,-.091,0,.048,.019,.0016),n.ball(16417168,0,-.101,.0015,.027,.006,.0014),n.ball(mi,0,-.082,.002,.034,.006,9e-4);for(let u=h;u<n.p.length;u+=3){const m=n.p[u];n.p[u+1]+=.008*(m/.048)**2,n.p[u+2]+=.003+d(m,n.p[u+1])}},(h,u)=>{const m=.49*h,x=1.69*(u+.091-.008*(h/.048)**2)-.091;return[m-h,x-u,d(m,x)-d(h,u)]}),t===2||t===5){for(const h of Us){const u=new rs(.065,.005,5,21);n.add(u,t===2?gr:4139119,[h*.076,.002,.195],[1,.99,1],[0,h*.25,0]),n.rod(gr,.005,[h*.14,.009,.18],[h*.19,.01,.015])}n.arc(gr,.005,[[-.016,.005,.21],[0,.012,.214],[.016,.005,.21]])}for(let h=-2;h<=2;h++){const u=h*.052,m=.106+Math.sqrt(1-(h/2.6)**2)*.032;n.ball(h%2?i:Ri(i,1.16),u,.109+.011*pn(h*2.7),m,.042,.045,.026,[0,h*.22,-.56])}}function Bv(n,t){const[,e,i,s]=Bs[t],o=t===0||t===4?mi:e,r=(a,l,c,f,d)=>{n.ball(d,a,l,c,f);for(let h=0;h<10;h++){const u=h*2.4,m=-.8+h*.166,x=Math.sqrt(1-m*m);n.ball(d,a+f*.66*pn(u)*x,l+m*f*.66,c+f*.66*yi(u)*x,f*.47)}};if(t===1||t===3){n.arc(i,.019,[[-.204,.016,.005],[-.158,.158,0],[0,.222,0],[.158,.158,0],[.204,.016,.005]]);for(const a of Us)if(n.ball(mi,a*.205,-.002,0,.045,.083,.073),n.ball(i,a*.226,-.002,0,.038,.065,.061),n.ball(e,a*.254,-.003,0,.013,.04,.039),t===1)r(a*.163,.181,-.07,.091,s),n.ball(e,a*.13,.148,-.037,.066,.028,.072,[0,0,-a*.7]);else{n.arc(9914144,.017,[[a*.099,.18,-.009],[a*.147,.226,0],[a*.163,.306,.02]]);for(const[c,f]of[[.205,.265],[.111,.288],[.163,.306]])n.rod(9914144,.013,[a*.15,.243,.005],[a*c,f,.018]),n.ball(9914144,a*c,f,.018,.014);n.ball(14491953,a*.096,.204,.014,.025)}for(let a=-3;a<=3;a++)n.ball(s,a*.044,.134+.039*yi(a*.53),.08,.055,.05,.058);return}if(t===0||t===5){const a=t===0?1:-1;n.shell(i,[[.09,.15],[.138,.19],[.179,.18],[.246,.129],[.277,.083],[.293,0]]),n.ball(i,.118*a,.237,-.035,.155,.066,.085,[0,0,-a*.48]),n.ball(i,.216*a,.15,-.045,.047,.099,.063,[0,0,a*.22]),r(.231*a,.081,-.044,.047,t===0?mi:Sv)}else if(n.shell(i,[[.095,.185],[.15,.202],[.195,.191],[.232,.162],[.263,.113],[.279,.055],[.282,0]]),n.shell(mi,[[.182,.198],[.201,.192]]),r(0,.307,-.008,.056,o),t===4)for(const a of Us){n.ball(i,a*.187,.04,0,.039,.127,.072);for(let l=0;l<6;l++)n.ball(s,a*(.168+.012*yi(l*$c)),-.04-.029*l,.047,.032,.035,.038);n.ball(i,a*.165,-.194,.047,.035,.024,.034)}n.shell(o,[[.084,.17],[.084,.2],[.097,.209],[.144,.209],[.157,.195],[.15,.147]]);for(let a=0;a<24;a++){const l=va*a/24;n.ball(o,.207*pn(l),.12,.207*yi(l),.013,.033,.007,[0,l,.13])}n.ball(i,.075,.119,.201,.039,.038,.012);for(let a=0;a<3;a++){const l=a*$c/3;n.rod(mi,.0038,[.075-.028*yi(l),.119-.028*pn(l),.214],[.075+.028*yi(l),.119+.028*pn(l),.214])}}function Iv(n,t){const[e,i,s]=Bs[t],o=Ri(e,.6);n.shell(o,[[-.036,0],[-.037,.142],[-.025,.169],[.257,.13],[.295,.06],[.304,0]],.83);for(let r=0;r<4;r++){const a=-.03+.073*r,l=.174-.009*r;n.shell(e,[[a,.88*l],[a+.008,.97*l],[a+.031,l],[a+.056,.995*l],[a+.07,.956*l],[a+.077,.89*l]],.838)}n.ball(e,0,.238,-.016,.158,.074,.121),n.ball(o,0,.233,-.094,.18,.094,.1),n.ball(mi,0,.267,-.092,.183,.072,.113),n.rod(gr,.011,[0,-.021,.145],[0,.252,.123]),n.rod(Ri(mi,.69),.005,[0,-.021,.155],[0,.252,.133]);for(const r of Us){const a=[r*.077,.034,.133],l=[r*.119,.106,.096];n.rod(o,.011,a,l),n.rod(mi,.004,[a[0],a[1],a[2]+.01],[l[0],l[1],l[2]+.01]),n.ball(13867328,...l,.011)}for(let r=0;r<9;r++){const a=-.067-.007*r,l=.262-.021*r,c=.136-.0026*r;n.ball(r===5||r===7?mi:i,a,l,c,.041,.018,.02,[0,-.45,-.27])}for(let r=0;r<5;r++){const a=-.15+.012*r;n.rod(i,.0045,[a,.092,.123+.006*r],[a-.003,.052+.006*yi(r),.13+.006*r])}n.ball(Bs[t][4],0,.348,.007,.084,.085,.081),n.ball(Ri(i,.62),0,.28,.009,.182,.058,.151),n.ball(i,0,.299,.022,.184,.062,.157,[.045,0,-.065]),n.ball(i,0,.324,.015,.17,.047,.146,[.059,0,.085]),n.ball(i,-.062,.261,.142,.054,.04,.038,[0,0,-.38]),n.ball(s,.063,.193,.123,.028,.027,.009,[0,.36,0]);for(const r of Us)n.rod(mi,.005,[.057+.008*r,.184,.137],[.066+.008*r,.204,.137])}function Pv(n,t,e){const[i,s,o]=Bs[t],r=e;n.ball(i,0,-.04,0,.064,.083,.064,[0,0,r*.22]),n.ball(i,r*.027,-.108,0,.063,.063,.062),n.ball(i,r*.04,-.146,.018,.059,.058,.061),n.ball(i,r*.052,-.177,.066,.059,.056,.064,[.56,0,0]),n.ball(Ri(i,.55),r*.055,-.192,.101,.056,.053,.036,[.46,0,0]),n.ball(mi,r*.058,-.198,.116,.056,.054,.03,[.4,0,0]),n.ball(o,r*.064,-.208,.155,.052,.054,.063,[.29,0,0]),n.ball(o,r*.027,-.184,.161,.027,.029,.037,[.1,0,0]),n.ball(s,r*.111,-.202,.154,.01,.024,.024)}function Dv(n,t){const[e,i]=Bs[t],s=Ri(n0,.34);n.ball(s,0,-.041,.027,.074,.032,.109),n.ball(n0,0,-.019,.025,.073,.042,.105),n.ball(Ri(n0,1.35),0,.019,-.002,.068,.071,.071),n.ball(mi,0,.063,-.003,.071,.025,.069),n.ball(Ri(e,.5),0,.026,-.003,.07,.012,.071);for(const o of Us)n.rod(i,.005,[o*.033,.044,.058],[-o*.03,.005,.089]),n.ball(i,o*.03,.005,.089,.006)}function Uv(n,t){const e=new Ne,i=new Ne;i.name="hips",e.add(i);const s=new mr;Iv(s,n);const o=s.mesh(i,"coat",t),r=new mr;Rv(r,n),Bv(r,n),r.mesh(o,"head",t,0,.505,.017);const a=n%2?2112099:3487827;for(const l of Us){const c=new mr;Pv(c,n,l),c.mesh(o,"arm"+l,t,l*.133,.208,-.008);const f=new mr;f.ball(a,0,-.079,0,.063,.124,.065),f.ball(Ri(a,.84),0,-.16,.004,.059,.054,.059);const d=f.mesh(i,"leg"+l,t,l*.073),h=new mr;h.ball(a,0,-.08,0,.054,.108,.056);const u=h.mesh(d,"shin"+l,t,0,-.17),m=new mr;Dv(m,n),m.mesh(u,"boot"+l,t,0,-.183)}return e}const i0=n=>ko(0,ul(1,n)),Lv=.9;function Fv(n,t,e,i,s){const o=e<.345,r=o?e/.345:(e-.345)/.655,a=o?0:pn($c*r),l=(o?.5-r:r-.5-.22*pn(va*r))*Lv*.345*i,c=i*(o?.2*(r-.5):.77*a*a+.1-.2*r),f=.072+.045*ef(pn(c))+.024*pn(c),d=s-f-.157*a*a*i,h=ul(.35299,ko(.029,Math.hypot(d,l))),u=.17,m=.183,x=-Math.atan2(l,d)-Math.acos((u*u+h*h-m*m)/(2*u*h)),g=Math.acos((h*h-u*u-m*m)/(2*u*m));n["leg"+t].rotation.x=x,n["shin"+t].rotation.x=g,n["boot"+t].rotation.set(c-x-g,.09*t,0)}function Nv(){const n=new Map,t=new We({vertexColors:!0,roughness:.72});function e(s=0){const o=(s%Bs.length+Bs.length)%Bs.length;n.has(o)||n.set(o,Uv(o,t));const r=n.get(o).clone(),a={};r.traverse(A=>{A.name&&(a[A.name]=A)});const l=new ze,c=o%2?-1:1;l.name="friandise";const f=new Ii().setFromAxisAngle(ms(0,0,1),-.28*c);l.position.set(.069*c,-.228,.201),a["arm"+c].add(l);const{hips:d,coat:h,head:u}=a,m=[1,.94,1.08,1.01,.96,1.07][o];h.scale.set(m,1,m),u.scale.set(1/m,1,1/m);let x=s*2.381,g=0;function p(A,{time:_,surprise:v=0,run:M=0}={}){g=_??g+A,x=(x+A*16.8*i0(M))%va;const y=g+s*2.39,w=i0(M),S=1-w,b=i0(v),E=pn(x),B=pn(y*3.2),O=.032*E*w+.01*S*pn(y*2.1),Q=(.5-.5*yi(x*2-2.16))**2,D=.417+.003*B*S+(.061*Q-.032)*w;d.position.y=D,d.rotation.z=O,h.rotation.x=.021*B-.14*b+.19*w,h.rotation.y=.048*pn(y*1.9)*S+.133*pn(x+.42)*w;for(const P of Us){const H=((x/va+(P<0?.5:0))%1+1)%1;Fv(a,P,H,w,D+P*.073*pn(O));const G=a["arm"+P],U=P===c,N=U?-.83-.055*pn(y*2.35):.13+.09*pn(y*2.17);G.rotation.x=S*(N-(U?.4:.9)*b)+w*(.22+.83*yi(va*H+.58)),G.rotation.z=P*(S*(.127+.043*yi(y*2.4)+b*.79)+w*.27),G.rotation.y=-P*.07}l.quaternion.copy(h.quaternion).multiply(a["arm"+c].quaternion).invert().multiply(f),u.rotation.x=-.118-.23*b+.045*pn(y*2.84)-.067*w,u.rotation.z=c*(.04*S*yi(y*2.7)+.09*b)-.029*w*E,u.rotation.y=.123*pn(y*1.86)+.05*c-.06*w*E,u.morphTargetInfluences[0]=ko(0,yi(1.9*y+pn(y*.75)*.26))**230,u.morphTargetInfluences[1]=b}return p(0),{root:r,hand:l,update:p}}function i(){for(const s of n.values())s.traverse(o=>o.geometry?.dispose());n.clear(),t.dispose()}return{kid:e,dispose:i}}const hl=Math.PI;function Ha(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Or(n,t,e=!1){const i=document.createElement("canvas");return i.width=n,i.height=t,i.getContext("2d",{willReadFrequently:e})}function Gr(n){const t=new ro(n.canvas);return t.colorSpace=mn,t.anisotropy=4,t}function Ae(n,t,e,i,s,o,r=0){n.fillStyle=t,n.beginPath(),n.ellipse(e,i,s,o,r,0,2*hl),n.fill()}function Wt(n,t,e,i,s,o,r=0){n.fillStyle=t,r?(n.beginPath(),n.roundRect(e,i,s,o,r),n.fill()):n.fillRect(e,i,s,o)}function wn(n,t,e,i,s,o){n.save(),n.translate(t,e),n.scale(i,s);const r=n.createRadialGradient(0,0,.03,0,0,1);r.addColorStop(0,o),r.addColorStop(1,o.slice(0,7)+"00"),Wt(n,r,-1,-1,2,2),n.restore()}const Ov=[["PÂTISSERIE","CHEZ MADELEINE","#93263c"],["LE FOURNIL","ARTISAN BOULANGER","#126265"],["CONFISERIE","LA MAISON DU BONBON","#b1313d"],["AUX JOUETS","LE PETIT ATELIER","#105963"],["CHOCOLATIER","MAÎTRE ARTISAN","#512d28"],["LE CHALET","CRÊPES • THÉ CHAUD","#95252d"],["L’ÉPICERIE","LES DÉLICES D’ALSACE","#1d6251"],["LE FLOCON","SALON DE THÉ","#234578"],["RILLETTES","MAISON DU TERROIR","#722338"],["LE SAPIN","HÔTEL  ★ ★ ★","#21575a"],["AU BRETZEL","CRÉÉ EN 1899","#174e69"],["LA CAVE","VINS PÉTILLANTS","#80314e"],["NOËL","MARCHÉ DE","#a32231"],["BONNES FÊTES","TOUTE LA VILLE VOUS DIT","#255652"],["JOYEUX NOËL","VILLE DE COLMAR","#a81b31"],["LE GRAND BAL","À LA SALLE DES FÊTES","#363d6c"]];function Gv(n,t){const[e,i,s]=Ov[t];Wt(n,s,0,0,512,192);const o=n.createLinearGradient(0,0,0,190);o.addColorStop(0,"#0000006e"),o.addColorStop(.28,"#ffecb919"),o.addColorStop(.8,"#18030915"),o.addColorStop(1,"#250b1278"),Wt(n,o,0,0,512,192),n.strokeStyle="#ffdc7f",n.lineWidth=5,n.beginPath(),n.roundRect(11,11,490,170,15),n.stroke(),n.lineWidth=1.6,n.strokeRect(17,17,478,158),n.textAlign="center",n.fillStyle="#ffdf86",n.font="bold 22px sans-serif",n.fillText(i,256,57,396),n.font="900 74px Georgia, serif",n.shadowBlur=5,n.shadowColor="#210d0c",n.shadowOffsetY=5,n.fillStyle="#ffefb0",n.fillText(e,256,135,438),n.shadowBlur=0,n.shadowOffsetY=0;for(const r of[37,475])for(const a of[42,150])n.save(),n.translate(r,a),n.rotate(hl/4),Wt(n,"#ffdb68",-5,-5,10,10),n.restore()}function kv(n,t,e){const i=n.createLinearGradient(0,0,0,512),s=t===7;i.addColorStop(0,s?"#1f3554":"#713630"),i.addColorStop(.31,s?"#4c577c":"#ffb74f"),i.addColorStop(.68,s?"#374f72":"#ffe69a"),i.addColorStop(1,s?"#080f2b":"#9a4728"),Wt(n,i,0,0,512,512);for(let o=0;o<40;o++)Ae(n,s?"#a7c7f312":"#f9b25083",e()*512,e()*512,5+e()*9,5+e()*9);if(t<4){for(const o of[51,257,465])Wt(n,"#6a382f",o,0,5,92),Wt(n,"#602737",o-24,85,51,24,7),wn(n,o,121,134,153,"#fff37ac0"),Ae(n,"#fff5b4",o,108,19,19);for(const o of[300,479])if(Wt(n,"#3f1e28",0,o,512,15),Wt(n,"#b06029",0,o,512,5),Wt(n,"#ffe395",0,o,512,2),t===0)for(let r=0;r<4;r++){const a=65+127*r,l=40+e()*48;Wt(n,"#faf1c9",a-56,o-7,112,7,3),Wt(n,r%2?"#8f4323":"#d78331",a-46,o-7-l,92,l,9),Wt(n,"#fff1c8",a-47,o-6-.49*l,94,5),Wt(n,"#fff1c8",a-48,o-9-l,96,18,8);for(let c=-1;c<2;c++)Ae(n,"#b61925",a+c*24,o-12-l,10,12),Ae(n,"#ffe987",a+c*24+3,o-17-l,3,3)}else if(t===1){for(let r=0;r<10;r++){const a=30+51*r,l=-.48+e()*.45;n.save(),n.translate(a,o-48),n.rotate(l),Ae(n,"#9b4218",0,0,26,90),Ae(n,"#ed9332",-3,-4,23,85);for(let c=-2;c<3;c++)Ae(n,"#ffe6a3",0,c*26-10,15,4,-.54);n.restore()}Wt(n,"#873613",0,o-47,512,48);for(let r=0;r<22;r++)Wt(n,"#c67534",r*25,o-46,14,46)}else if(t===2)for(let r=0;r<6;r++){const a=48+83*r,l=78+e()*57;Wt(n,"#fff3d4a3",a-33,o-l,66,l,18);for(let c=0;c<20;c++)Ae(n,["#de2941","#2c7258","#ffd148","#f99ba5"][c%4],a+e()*39-20,o-12-e()*(l-30),9,8);Wt(n,"#9c2233",a-28,o-l-5,56,12,4),Wt(n,"#fff0c59d",a+16,o-l+5,7,l-25,5)}else for(let r=0;r<9;r++){const a=36+54*r,l=67+e()*74;Wt(n,["#e33d28","#166450","#284876"][r%3],a-24,o-l,48,l),Wt(n,"#ffe783",a-5,o-l,9,l),Wt(n,"#ffd768",a-24,o-l+14,48,7);for(const c of[-1,1])Ae(n,"#ffd664",a+9*c,o-l-5,10,5,-c*.6)}n.fillStyle="#21503d";for(let o=0;o<32;o++){const r=17*o,a=25+33*Math.sin(r/512*hl);Ae(n,"#234528",r,a,29,25),Ae(n,o%2?"#fff5a9":"#e52a44",r,a+22,9,10)}}else{for(const o of[-1,1]){n.save(),o===1&&(n.translate(512,0),n.scale(-1,1));for(let r=0;r<6;r++)n.beginPath(),n.moveTo(0,0),n.lineTo(162-r*18,0),n.quadraticCurveTo(155-r*15,210,47-r*8,314),n.lineTo(126-r*17,512),n.lineTo(0,512),n.fillStyle=s?"#142541":r%2?"#a93e2e":"#c6602a",n.fill();Wt(n,"#bd8844",0,314,63,12),n.restore()}if(!s&&t===4&&(Wt(n,"#703725",255,0,5,150),Ae(n,"#b75d38",257,166,60,35),wn(n,257,200,176,154,"#fff29bcc"),Ae(n,"#fff9c6",257,191,35,18)),!s&&t===5)for(let o=0;o<4;o++){const r=o*26+46,a=202+o*63;n.beginPath(),n.moveTo(250,a-55),n.lineTo(250+r,a+74),n.lineTo(250-r,a+74),n.fillStyle="#33422a",n.fill();for(let l=0;l<4;l++)Ae(n,l%2?"#fff3af":"#e93735",250+(l-2)*r*.39,a+e()*46,8,7)}if(!s&&t===6)for(const o of[168,229,328]){const r=56+e()*91;Wt(n,"#f3bf7e",o-12,512-r,24,r),wn(n,o,512-r-14,57,76,"#ff9416ee"),Ae(n,"#fffada",o,512-r-14,7,14)}}for(const o of[0,512]){const r=n.createLinearGradient(o,0,o?439:73,0);r.addColorStop(0,"#140633a9"),r.addColorStop(1,"#26083100"),Wt(n,r,o?439:0,0,73,512)}n.save(),n.rotate(.42);for(const o of[216,232,290,389])Wt(n,"#fff8c520",o,-205,o===232?31:9,770);n.restore()}function zv(){const n=Or(2048,2048),t=Ha(901);for(let e=0;e<16;e++)n.save(),n.translate(e%4*512,Math.floor(e/4)*192),Gv(n,e),n.restore();for(let e=0;e<8;e++)n.save(),n.translate(e%4*512,768+512*Math.floor(e/4)),n.beginPath(),n.rect(0,0,512,512),n.clip(),kv(n,e,t),n.restore();return Gr(n)}function Hv(){const e=Ha(1190),i=Or(1024,2048,!0),s=Or(1024,2048,!0);Wt(i,"#172a46",0,0,1024,2048);const o=["#6282a6","#567197","#627ba0","#4d718c","#395f85","#496681","#5b779b"],r=96;for(let h=0;h<r;h++){const u=2048*h/r,m=e()*22;for(let x=-1;x<34;x++){const g=x*32+m;Wt(i,o[Math.floor(e()*o.length)],g,u,31,2048/r-1,2+e()*3),Wt(i,"#c8dcf24f",g+3,u+1,19+7*e(),1.7),Wt(i,"#07163057",g+1,u+2048/r-2,26,.8)}}for(let h=0;h<530;h++){const u=e()*1024,m=e()*2048;wn(i,u,m,48+e()*124,54+e()*91,e()<.52?"#12284f29":"#c2e9ff41")}Wt(s,"#101e3d",0,0,1024,2048);for(const h of[0,1]){for(const u of[i,s])u.save(),h&&(u.translate(1024,0),u.scale(-1,1));for(const u of[35,178,315,441]){const m=i.createLinearGradient(u-30,0,u+30,0);m.addColorStop(0,"#25334900"),m.addColorStop(.5,"#142d464d"),m.addColorStop(1,"#25334900"),Wt(i,m,u-30,0,60,2048)}for(let u=0;u<3;u++){const m=(u+.5)*2048/3;wn(s,42,m,192,317,"#ff7935d9"),wn(s,147,m+60,212,214,h?"#ee382c85":"#ffbe6660");for(let x=0;x<36;x++)Wt(s,"#ffb95637",e()*100,m-160+e()*322,5+e()*36,.6+e()*5)}for(const u of[512,1536]){wn(s,95,u,100,459,"#ffae22cc"),wn(s,79,u,30,260,"#ffe3aaee"),wn(s,135,u+144,247,311,"#ffa12048");for(let m=0;m<110;m++){const x=89+e()*24+Math.sin(m*.06)*17;Wt(s,"#ffedcd94",x-35*e(),u-310+e()*661,4+e()*45,1+e()*5)}}for(let u=0;u<2048;u+=17){const m=44+Math.sin(u*.009)*17+17*Math.cos(u*.022)+e()*54;Ae(i,"#b3d2e950",26,u,m,54),Ae(i,"#edffff97",0,u,m*.58,29)}for(let u=0;u<1500;u++)Ae(i,"#e4faff83",Math.pow(e(),3)*208,e()*2048,.5+3*e(),.5+3*e());for(const u of[i,s])u.restore()}const a=i.getImageData(0,0,1024,2048),l=s.getImageData(0,0,1024,2048),c=l.data.slice();for(let h=0;h<2048;h++){const u=Math.floor((e()+Math.sin(h*.43))*10)-5;for(let m=0;m<1024;m++){const x=(h*1024+m)*4,g=(e()-.5)*16,p=Math.min(1,a.data[x+2]/174)*(.74+e()*.26),A=(Math.max(0,Math.min(1023,m+u))+h*1024)*4;for(let _=0;_<3;_++)a.data[x+_]+=g,l.data[x+_]=c[A+_]*p}}for(let h=0;h<164;h++){const u=h/164,m=.5*(1-u*u*(3-2*u));for(let x=0;x<1024;x++){const g=4*(h*1024+x),p=4*((2047-h)*1024+x);for(let A=0;A<3;A++){const _=(a.data[g+A]-a.data[p+A])*m,v=(l.data[g+A]-l.data[p+A])*m;a.data[g+A]-=_,a.data[p+A]+=_,l.data[g+A]-=v,l.data[p+A]+=v}}}i.putImageData(a,0,0),s.putImageData(l,0,0);const f=Gr(i),d=Gr(s);return f.wrapT=d.wrapT=Oo,{base:f,lights:d}}function Vv(){const n=Or(2048,1200),t=[["BANQUE DES RENTIERS","3ᵉ LIVRET OFFERT","#064968","#febe24"],["CROISIÈRES","−80 % SENIORS","#0b668c","#ffa332"],["VILLAS","SPÉCIAL 3ᵉ RÉSIDENCE","#8a313d","#ffd571"],["ÉCOLE FERMÉE","FUTUR SPA SENIOR","#155b54","#ffd144"],["PRIME FOIE GRAS","MERCI LES ACTIFS !","#992640","#ffda4b"],["PARKING","RÉSERVÉ AUX RETRAITÉS","#1b458e","#ffc92f"]];function e(i,s){n.fillStyle=i,n.beginPath();for(const[o,r]of s)n.lineTo(o,r);n.closePath(),n.fill()}for(const[i,[s,o,r,a]]of t.entries()){n.save(),n.translate(i%3*680,Math.floor(i/3)*600),n.beginPath(),n.rect(0,0,680,600),n.clip(),Wt(n,r,0,0,680,600);for(let d=0;d<19;d++){const h=hl*d/9.5;e("#ffffff14",[[340,297],[340+500*Math.sin(h),297+500*Math.cos(h)],[340+500*Math.sin(h+.143),297+500*Math.cos(h+.143)]])}const l="#fff3c8",c="#101737",f="#d21b32";if(Ae(n,a,340,309,172,172),Ae(n,"#ffe792",340,272,153,132),i===0){for(const d of[214,472,279]){const h=d===279?3:d===214?5:7;for(let u=0;u<h;u++)Ae(n,"#ad5513",d,414-u*26,76,23),Ae(n,"#ffb518",d,402-u*26,76,23),Ae(n,"#ffee83",d,395-u*26,72,17)}Ae(n,"#a24e16",330,302,129,129),Ae(n,"#fffbab",330,290,127,127),Ae(n,"#efa218",330,290,112,112),n.textAlign="center",n.font="900 203px sans-serif",n.fillStyle="#9a3716",n.fillText("€",330,359),n.fillStyle=l,n.fillText("€",330,352)}else if(i===1){for(const d of[302,389])Wt(n,f,d,192,52,101,6);for(let d=0;d<3;d++){Wt(n,l,221-d*41,235+d*44,246+d*82,45,5);for(let h=0;h<7+2*d;h++)Wt(n,c,240-41*d+h*32,248+d*44,18,18,2)}e(c,[[86,354],[581,354],[512,456],[191,456]]),Wt(n,f,140,390,400,14);for(let d=0;d<3;d++)for(let h=0;h<8;h++)Ae(n,["#cffaff","#308eaf","#12597b"][d],52+91*h,438+d*17,60,27)}else if(i===2)for(let d=0;d<3;d++){n.save(),n.translate([104,569,340][d],d===2?221:301),d<2&&n.scale(.55,.55),Wt(n,l,-157,76,314,174),Wt(n,"#c24133",94,-31,39,113),e("#8a2e2e",[[-212,80],[0,-67],[212,80]]),e(f,[[-212,70],[0,-83],[212,70]]);for(const h of[-132,70])Wt(n,r,h-10,104,75,97),Wt(n,"#68bdc8",h,110,56,85),Wt(n,l,h+25,110,6,85);Wt(n,c,-35,118,70,130),n.restore()}else if(i===3){for(let d=0;d<3;d++){const h=244+d*95;n.strokeStyle=l,n.lineWidth=17,n.lineCap="round",n.beginPath(),n.moveTo(h,300),n.bezierCurveTo(h-64,245,h+49,245,h,179),n.stroke()}Ae(n,l,340,332,242,58),Ae(n,"#4999ae",340,327,208,37),Wt(n,"#c1f3eb",116,336,448,107,48);for(let d=0;d<11;d++)Ae(n,l,132+d*41,320+Math.sin(d*7)*16,29,25);Ae(n,"#e29725",344,414,49,11),Ae(n,"#f3c93f",344,394,55,18)}else if(i===4){Ae(n,l,340,407,250,45),Wt(n,"#b64437",215,284,239,119),Ae(n,"#983c30",332,398,117,25);for(let d=0;d<4;d++)Ae(n,"#de7c54",211+d*52,314,66,100,.07*d),Ae(n,"#ffbc86",205+d*52,314,52,88,.07*d);Ae(n,f,487,351,61,55);for(const d of[-1,1])Ae(n,"#1b613d",487+d*33,305,48,18,-d*.6)}else Wt(n,l,188,166,304,300,27),Wt(n,"#0b4996",203,181,274,270,24),n.textAlign="center",n.font="900 288px sans-serif",n.fillStyle=l,n.fillText("P",339,417);Wt(n,r,0,0,680,142),Wt(n,a,0,142,680,10),Wt(n,c,0,446,680,14),Wt(n,a,0,459,680,141),n.textAlign="center",n.font="900 89px sans-serif",n.fillStyle=c,n.fillText(s,340,114,621),n.fillStyle="#fff5cd",n.fillText(s,340,107,621),n.font="900 89px sans-serif",n.fillStyle=c,n.fillText(o,340,558,613),n.strokeStyle=l,n.lineWidth=7,n.strokeRect(10,10,660,580),n.restore()}return Gr(n)}function Qv(){const n=Or(256,1024),t=Or(256,1024),e=Ha(937);Wt(n,"#d7e8f7",0,0,256,1024),Wt(t,"#0c1932",0,0,256,1024);for(let s=0;s<75;s++)wn(n,e()*256,e()*1024,23+e()*53,26+e()*87,e()<.5?"#ffffff65":"#53719a33");for(const s of[256,768])wn(n,43,s,165,148,"#ffdea2d6"),wn(t,43,s,141,118,"#ffa33eba"),wn(t,43,s,74,97,"#ffe293b5"),wn(n,18,s,28,21,"#2d3452ef");for(let s=0;s<3;s++){const o=(s+.5)*1024/3;for(const r of[-83,83])wn(n,166,o+r,110,93,"#ffc7949a"),wn(t,166,o+r,124,83,"#ff893db2");wn(n,194,o,52,201,"#233254a5"),wn(n,79,o,83,49,"#365c877a")}for(let s=0;s<38;s++){const o=126+(s%2?7:-7)+4*Math.sin(s),r=s*27;Ae(n,"#39518339",o,r,3.8,6,s%2?.23:-.23),Ae(n,"#39518340",o,r+7,2.7,2.1)}const i=n.createLinearGradient(0,0,256,0);return i.addColorStop(0,"#2b508858"),i.addColorStop(.056,"#263f7000"),i.addColorStop(.65,"#19305200"),i.addColorStop(1,"#0d194680"),Wt(n,i,0,0,256,1024),[Gr(n),Gr(t)]}const{PI:Is,cos:Nn,sin:xn,abs:kr,hypot:Wv}=Math,zo=Is*2,Cn=[-1,1],To=1318204,Gi=3152689,kn=1451068,Qe=6304305,qo=611654,ti=12918337,Dn=16692804,Es=16772548,zr=15135743,$n=16120831,kc=11323360,nf=[15042667,16565618,8110769,12800850,11129564,16246221,14716276,7579806],oh=[9183031,1396053,8792893,3492993,7351608,1654361],rh=[16764782,16725589,16773282,5368303,16759626,16775116],Yv=new ri,ah=new Se,ch=new Se,s0=new Se,yc=new L,ps=new L,lh=new fe,Bi=new Zt;function Xv(){const n=new co;return n.moveTo(-.5,0),n.lineTo(.5,0),n.lineTo(0,1),n.closePath(),new lo(n,{depth:1,bevelEnabled:!1}).translate(0,0,-.5)}function qv(){const n=[],t=[];for(const[s,o]of[[.9,.09],[1,.17],[.78,.42],[.44,.7],[.014,1]]){const r=n.length/3;for(let a=0;a<24;a++){const l=a*zo/24,c=1+(.09*Nn(8*l)+.035*xn(11*l))*(1-o);n.push(Nn(l)*s*c,o+.12*(1-o)*Nn(8*l),xn(l)*s*c);const f=r+a,d=r+(a+1)%24;r&&t.push(f-24,f,d-24,d-24,f,d)}}const i=new _e;return i.setAttribute("position",new Qt(n,3)),i.setIndex(t),i.computeVertexNormals(),i}const Jv={box:new Pi,ball:new Ze(1,8,6),bauble:new Ef(1,0),cylinder:new sn(1,1,1,9),cone:new so(1,1,10),cap:new sn(.46,1,1,6),wedge:Xv(),tree:qv(),pane:new ni};class Ec{constructor(t=!1){this.p=[],this.c=[],this.n=[],this.uv=t?[]:null,this.i=[[],[],[]]}add(t,e,i,s,o,r){const a=t.attributes.position,l=t.attributes.normal,c=this.p.length/3;lh.getNormalMatrix(i),Bi.setHex(e).multiplyScalar(o);for(let h=0;h<a.count;h++)if(ps.fromBufferAttribute(a,h).applyMatrix4(i),this.p.push(ps.x,ps.y,ps.z),ps.fromBufferAttribute(l,h).applyNormalMatrix(lh),this.n.push(ps.x,ps.y,ps.z),this.c.push(Bi.r,Bi.g,Bi.b),this.uv){const[u,m,x,g]=r,p=t.attributes.uv;this.uv.push((u+3+p.getX(h)*(x-6))/2048,1-(m+g-3-p.getY(h)*(g-6))/(r[4]?1200:2048))}const f=t.index?.array,d=this.i[s];for(let h=0;h<(f?f.length:a.count);h++)d.push(c+(f?f[h]:h))}finish(t,e,i,s){if(!this.p.length)return;const o=new _e;for(const[f,d]of[["position",this.p],["color",this.c],["normal",this.n],["uv",this.uv]])d&&o.setAttribute(f,new Qt(d,f==="uv"?2:3));const[r,a,l]=this.i;o.setIndex(r.concat(a,l));const c=new ue(o,e);return c.castShadow=c.receiveShadow=i,t.add(c),s&&s.push([o,r.length,r.length+a.length,o.index.count]),c}}function Td(n){const t=Ha(n),e=new Ec,i=new Ec,s=new Ec(!0),o=new Ec(!0),r={pos:[],color:[],width:[]},a=new Se;let l=0;function c(v=0,M=0,y=0){s0.makeRotationY(y).setPosition(v,0,M)}c();function f(v,M,y,w,S,b,E,B,O=0,Q=0,D=0,P=0,H=null){ch.makeRotationFromEuler(Yv.set(Q,D,O,"YXZ")).scale(ps.set(b,E,B)),ah.copy(ch).setPosition(y,w,S),a.multiplyMatrices(s0,ah),(H?H[4]?o:s:P?i:e).add(Jv[v],M,a,l,P||1,H)}const d=(...v)=>f("box",...v),h=(v,M,y,w,S,b)=>f("cylinder",v,M,y,w,S,b,S),u=(v,M,y,w,S,b)=>f("cone",v,M,y,w,S,b,S),m=(v,M,y,w,S,b=S,E=S,B=0)=>f("ball",v,M,y,w,S,b,E,B),x=(v,M,y,w,S,b=0)=>f("bauble",v,M,y,w,S,S,S,0,0,0,b),g=(v,M,y,w,S,b,E,B,O=0)=>{f("box",v,(M+w)/2,(y+S)/2,b,Wv(M-w,y-S),E,B,Math.atan2(S-y,w-M),0,0,O)},p=(v,M,y,w,S,b=.5)=>{yc.set(M,y,w).applyMatrix4(s0),Bi.setHex(v).multiplyScalar(b),r.pos.push(yc.x,yc.y,yc.z),r.color.push(Bi.r,Bi.g,Bi.b),r.width.push(S)},A=(v,M,y,w,S,b,E=1,B=0)=>{const O=v<16?[v%4*512,Math.floor(v/4)*192,512,192]:[v%4*512,768+Math.floor((v-16)/4)*512,512,512];f("pane",16777215,M,y,w,S,b,1,0,0,B,E,O)};function _(v,M,y){if(e.finish(v,M.body,!0,y),i.finish(v,M.lit,!1,y),s.finish(v,M.panes,!1,y),o.finish(v,M.ads,!1,y),r.pos.length){const w=new _e;w.setAttribute("position",new Qt(r.pos,3)),w.setAttribute("tint",new Qt(r.color,3)),w.setAttribute("width",new Qt(r.width,1));const S=new rl(w,M.halo);S.onBeforeRender=b=>{M.halo.uniforms.uSize.value=b.getRenderTarget()?.height||b.domElement.height},v.add(S)}}return{place:f,box:d,line:g,tube:h,cone:u,bead:x,oval:m,glass:A,halo:p,rand:t,origin:c,detail:v=>l=v,finish:_}}function Kv(){return new Wn({transparent:!0,blending:is,depthWrite:!1,uniforms:{uSize:{value:700},uTime:{value:0}},vertexShader:`
      attribute float width;
      attribute vec3 tint;
      varying vec3 vTint;
      uniform float uSize,uTime;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.01,-mv.z);
        gl_PointSize=clamp(width*uSize*projectionMatrix[1][1]*.5/z,1.,210.);
        float twinkle=.9+.1*sin(uTime*2.35+position.y*1.7+position.z*5.);
        vTint=tint*twinkle*(1.-smoothstep(24.,101.,z));
      }`,fragmentShader:`
      varying vec3 vTint;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float d=dot(st,st);
        float mask=exp(-6.*d)*.65+exp(-42.*d)*.35;
        gl_FragColor=vec4(vTint,mask);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Va(n,t,e,i,s){n.oval(ti,t-.105*s,e+.025*s,i,.13*s,.078*s,.066*s,-.35),n.oval(ti,t+.105*s,e+.025*s,i,.13*s,.078*s,.066*s,.35);for(const o of Cn)n.box(ti,t+.074*o*s,e-.116*s,i,.082*s,.23*s,.045*s,.39*o);n.bead(Dn,t,e,i+.055*s,.062*s)}function Cd(n,t,e,i,s){for(let o=0;o<16;o++){const r=zo*o/16;n.bead(o%2?qo:2256974,t+s*xn(r),e+s*Nn(r),i,.34*s),o%3||n.bead(o%2?Dn:ti,t+s*xn(r),e+s*Nn(r),i+s*.29,.16*s,.95)}Va(n,t,e+s*.92,i+s*.33,s*2.3)}function fh(n,t,e,i,s,o){const{box:r,glass:a,detail:l,rand:c}=n,f=1.48;r(Gi,t,e,.09,i+.17,f+.17,.16),a(20+s,t,e,.185,i,f,s===3?.77:1.75),l(1),r(Es,t,e-.82,.13,i+.28,.115,.38),r(zr,t,e-.747,.15,i+.31,.064,.39),r(Qe,t,e,.21,.062,f,.065),r(Qe,t,e+.11,.214,i,.046,.071);for(const d of Cn){const h=t+d*(i*.72+.1);r(o,h,e,.12,i*.39,f+.1,.179),r(kc,h,e+.81,.12,i*.4,.043,.19),l(2);for(const u of[-1,0,1])r(Gi,h,e+u*.51,.223,i*.38,.045,.02);l(1)}if(c()<.43){r(Qe,t,e-.65,.32,i+.12,.18,.28),l(2);for(let d=0;d<7;d++){const h=t+i*(d-3)/6;n.bead(qo,h,e-.54,.32,.151),n.bead(d%2?ti:Dn,h,e-.54,.46,.065)}}l(0)}function jv(n,t,e,i,s){const{box:o,place:r,detail:a,rand:l,glass:c,line:f,halo:d,bead:h,oval:u}=n,m=nf[(t+s)%nf.length],x=oh[(t+s)%oh.length],g=(t+s)%3===1?2:1,p=3.82+2.55*g,A=7.65,_=6.9,v=3.15+l()*1.75;n.origin(i*(9.27+l()*1.33),e,-i*Is/2),o(m,0,p*.5,-_*.5,A,p,_),o(x,0,1.73,.048,A+.05,3.54,.18),r("wedge",m,0,p,-_*.5,A,v,_);for(const M of Cn){const y=p-.23;f(Gi,0,p+v,M*4.05,y,-3.15,.33,8.2),f($n,0,p+v+.21,M*4.09,y+.21,-3.15,.225,8.36),f(x,0,p+v-.02,M*4.03,y,.99,.275,.16),o(Gi,M*3.59,p*.5,.135,.23,p,.26),o(Qe,M*3.3,1.78,.17,.48,3.55,.29);for(const w of[.42,3.24])o(Dn,M*3.3,w,.18,.58,.13,.32);o(To,M*1.89,1.46,.17,2.38,2.63,.18),c(16+(s+(M===1?1:0))%4,M*1.89,1.42,.275,2.15,2.18,1.45),d(16744500,M*1.89,1.47,.36,4,.21)}o(Qe,.12,3.55,.19,7.88,.21,.5);for(let M=0;M<=g;M++)o(Gi,0,3.75+2.55*M,.146,A,.188,.29);o(Qe,0,1.45,.21,1.37,2.82,.31),c(21,0,1.74,.374,1.032,1.72,1.24),o(Qe,0,3.22,.37,4.21,.86,.27),c(s,0,3.22,.519,4.1,.78,1.55);for(let M=0;M<g;M++){for(let y=-1;y<=1;y++)fh(n,y*2.39,5.04+2.55*M,1.06,l()<.13?3:(M+t+(y+1))%3,x);a(1);for(const y of Cn)o(Gi,y*1.19,5.04+2.55*M,.14,.12,2.51,.22),f(Gi,y*3.59,4.41+M*2.55,y*2.96,3.76+M*2.55,.163,.125,.23);a(0)}o(Qe,0,p+1.6,.02,.15,3.07,.23);for(const M of Cn)f(Qe,M*2.82,p,M*.18,p+v*.59,.05,.164,.25),f(Qe,M*1.94,p,M*1.94,p+v*.48,.046,.136,.23),g===2&&o(x,M*2.75,p-.62,-3.6,.19,1.13,7.1);fh(n,0,p+1.269,.92,t%3,x),o(8601140,1.61,p+v-.6,-2.36,.63,2.98,.61),o(Qe,1.61,p+v+.83,-2.36,.76,.14,.73),o($n,1.61,p+v+.95,-2.36,.82,.16,.79),a(1);for(const M of Cn){const y=M*1.89;o(x,y,1.46,.3,.091,2.21,.104),o(x,y,2.08,.305,2.22,.073,.105),o(Es,y,.27,.25,2.34,.09,.38),o($n,y,.33,.31,2.37,.074,.29);for(let w=0;w<8;w++){const S=y+(w-3.5)*.303,b=w%2?Es:x;o(b,S,2.63,.734,.31,.069,1.09,0,.37),o(b,S,2.37,1.23,.31,.17,.067)}for(let w=0;w<8;w++){const S=M*(w+.33)*.476,b=p+v-.28-(v+.23)*kr(S)/4.05;h(16768641,S,b,1.03,.074,3.48),w%2===0&&d(16764267,S,b,1.054,.94,.46)}f(Gi,M*3.25,4.08,M*3.25,3.39,.18,.18,.43),a(2);for(let w=0;w<17;w++){const S=M*(w+.33)*.228,b=p+v+.28-(v+.23)*kr(S)/4.05;r("cone",12773886,S,b-.21,1.054,.045,.13+l()*.45,.042,Is)}a(1)}o(kn,3.22*i,3.81,1.18,.109,.13,2.2);for(const M of[.89,2.03])o(kn,3.22*i,3.58,M,.085,.44,.071);o(Qe,3.22*i,3.19,1.46,.16,.81,1.88),o($n,3.22*i,3.636,1.46,.21,.12,1.91),c(s,3.34*i,3.19,1.46,1.83,.77,1.74,i*Is/2),a(2),o(Es,0,1.5,.394,.071,2.31,.048),o(Es,0,1.79,.396,1.02,.079,.049),u(Dn,.47,.88,.419,.068),Cd(n,0,1.81,.498,.343),o($n,.12,3.68,.37,7.73,.075,.36);for(let M=0;M<24;M++){const y=(M-11.5)*.304,w=3.72+.072*Nn(y*2.62);h(qo,y,w,.485,.195),h(M%3===0?ti:16769413,y,w,.71,.054,M%3?3:1.15)}a(0)}function Zv(n,t,e){const{box:i,place:s,tube:o,line:r,detail:a,halo:l,bead:c,oval:f}=n;o(kn,t,2.1,e,.078,4.2),o(kn,t,.42,e,.176,.64),s("cap",kn,t,.84,e,.178,.24,.178);for(const[d,h]of[[.23,.222],[.73,.19],[1,.126],[2.99,.097],[3.57,.112],[3.72,.23]])o(kn,t,d,e,h,.082),o(Dn,t,d+.05,e,h,.029);i(kn,t,3.8,e,.434,.086,.434),s("box",16765829,t,4.124,e,.369,.598,.369,0,0,0,3.18),l(16751415,t,4.151,e+.206,4.45,.64),l(16771994,t,4.151,e+.206,1.81,.9),i(kn,t,4.463,e,.617,.089,.617),s("cap",kn,t,4.598,e,.417,.25,.417),s("cap",$n,t,4.67,e,.435,.229,.435),c(Dn,t,4.865,e,.095),a(1);for(const d of Cn){for(const h of Cn)i(kn,t+d*.203,4.12,e+h*.203,.047,.618,.047);r(kn,t,3.18,t+d*.23,3.751,e,.057,.061)}i(kn,t,4.127,e,.44,.038,.44);for(let d=0;d<13;d++){const h=zo*d/7;c(qo,t+.107*xn(h),1.68+.086*d,e+.107*Nn(h),.128),d%2&&c(d%3?ti:Dn,t+.196*xn(h),1.68+.086*d,e+.196*Nn(h),.06,1.4)}Va(n,t,2.71,e+.124,1.53),a(2),f($n,t,4.846,e,.089,.077,.089);for(const d of Cn)o(Dn,t+d*.204,4.127,e+.203,.023,.55);a(0)}function $v(n,t,e,i,s=!0){const{place:o,detail:r,bead:a,halo:l,tube:c,rand:f}=n;c(Qe,t,.37,e,i*.046,.65);const d=i*.235;for(let h=0;h<4;h++){const u=1-h*.196,m=d*u,x=i*(h===3?.324:.396),g=.26+h*i*.208;if(o("tree",h%2?qo:475965,t,g,e,m,x,m,0,0,h),o("tree",$n,t,g+.055*i,e,m*.95,x*.963,m*.95,0,0,h),!!s){r(1);for(let p=0;p<13;p++){const A=p*zo/13+h,_=t+xn(A)*m*.97,v=e+Nn(A)*m*.97,M=g+i*.079+.062*i*xn(A*2),y=rh[(h+p)%rh.length];a(y,_,M,v,.059,3),p%2===1&&l(y,_,M,v,.74,.85)}r(2);for(let p=0;p<9;p++){const A=p*zo/9+h,_=t+xn(A)*m*.865,v=e+Nn(A)*m*.865,M=g+i*(.12+f()*.051);a(p%2?ti:Dn,_,M,v,.109),a(Es,_-.012,M+.033,v+.078,.028,2)}r(0)}}s&&(sf(n,t,i+.334,e,.33,16764740),l(16755757,t,i+.334,e+.03,1.74,1.2))}function sf(n,t,e,i,s,o){for(let r=0;r<5;r++){const a=r*zo/5;n.place("wedge",o,t+xn(a)*s*.16,e+Nn(a)*s*.16,i,s*.76,s*.85,s*.154,-a,0,0,2.8)}}function t4(n,t,e){const{oval:i,tube:s,box:o,bead:r,place:a,line:l}=n;n.detail(1),i($n,t,.674,e,.539,.567,.502),i($n,t,1.25,e,.43,.48,.425),i($n,t,1.853,e,.388,.369,.367),s(To,t,2.278,e,.278,.437),s(To,t,2.086,e,.455,.072),s(ti,t,2.17,e,.29,.098),s(zr,t,2.516,e,.291,.071),s(ti,t,1.54,e,.422,.131),o(ti,t-.148,1.321,e+.412,.153,.477,.069,-.183);for(const c of Cn)r(To,t+c*.158,1.922,e+.34,.04),l(Qe,t+c*.23,1.21,t+c*.695,1.45,e,.064,.046),l(Qe,t+c*.57,1.396,t+c*.58,1.53,e,.041,.046),r(ti,t+c*.22,1.82,e+.296,.048);for(let c=0;c<3;c++)r(To,t,1.29-.244*c,e+.433,.047);for(let c=-2;c<3;c++)r(To,t+c*.048,1.716+.011*c*c,e+.342,.019);a("cone",16741923,t,1.831,e+.463,.074,.309,.074,0,Is/2),n.detail(0)}function o0(n,t,e,i,s){const{box:o}=n;n.detail(1);const r=.18+i*.48;o(s,t,r,e,i,i*.92,i),o(s,t,r+.41*i,e,i*1.11,i*.214,i*1.11),o(Dn,t,r,e,i*1.13,i*1.08,i*.155),o(Dn,t,r,e,i*.175,i*1.082,i*1.13),Va(n,t,r+.553*i,e,i),n.detail(0)}function e4(n,t,e,i){const{box:s,place:o,detail:r,glass:a,line:l,halo:c,bead:f,oval:d}=n;n.origin(t*9.39,e,-t*Is/2);const h=i%2?10823985:2187860;s(Qe,0,.8,-1,6.51,1.42,2.7),s(Gi,0,1.83,-2.36,6.4,3.53,.14),s(Qe,0,1.488,.23,6.81,.116,.61),a(16+i%4,0,2.21,-2.21,6.41,2.01,1.51);for(const u of Cn)s(Qe,u*3.13,1.57,.24,.223,3.2,.219),s(Qe,u*3.13,1.56,-1,.18,2.89,2.37),l(Qe,u*3.13,2.27,u*2.35,3.29,.24,.14,.181),l(h,0,4.54,u*3.73,3.03,-.87,.195,3.83),l(zr,0,4.65,u*3.75,3.14,-.87,.188,3.87),c(16749869,u*1.52,2.57,.31,3.8,.33);o("wedge",Qe,0,3.03,-.96,7.44,1.52,3.13),a(12+i%4,0,3.572,.643,3.47,.84,1.9),r(1);for(let u=-11;u<=11;u++){const m=u*.274;s(u%2?10115396:8209974,m,.795,.38,.258,1.18,.082),u%2===0&&s(Es,m,1.3,.466,.25,.141,.174),d(u%3===0?ti:16751682,m,1.672,.025,.141,.153,.129),f(16767892,m,2.923+.16*Nn(m*1.66),.653,.073,3.33)}for(const u of Cn)Cd(n,u*2.21,1,.536,.42);r(0)}function n4(n,t,e){const{box:i,glass:s,place:o,cone:r,bead:a}=n;n.origin(t,e),i(14792060,0,5.75,0,5.89,11.51,5.9);for(const l of Cn)i(Qe,l*2.54,5.77,2.961,.29,11.59,.18),s(21,l*1.137,9.276,2.964,1.09,2.56,1.74),i(Es,0,11.01,0,6.41,.4,6.27);o("cap",3691128,0,12.493,0,4.659,2.483,4.659),o("cap",$n,0,12.706,0,4.64,2.332,4.64),i(Qe,0,14.741,0,3.581,2.052,3.581),s(22,0,14.79,1.827,1.84,1.73,1.76),r(To,0,19.031,0,2.567,7.662),r($n,0,19.337,0,2.541,7.431),a(Dn,0,23.092,0,.408,2),i(Dn,0,23.747,0,.117,1.456,.117),i(Dn,0,23.86,0,1.042,.118,.121)}function i4(n,t,e,i,s){n.origin(i*t,e,-i*.26);const{box:o,place:r,halo:a,detail:l,bead:c}=n;for(const f of Cn)o(kn,f*.957,.53,0,.159,1.016,.156),o(kn,f*.957,.235,0,.38,.175,.42);o(kn,0,1.908,0,2.966,2.667,.254),o(Dn,0,1.908,.132,2.853,2.55,.036),r("pane",16777215,0,1.913,.156,2.763,2.447,1,0,0,0,1.135,[s%3*680,Math.floor(s/3)*600,680,600,!0]),o(zr,0,3.257,.019,3.055,.129,.312),l(1);for(let f=0;f<11;f++){const d=(f-5)*.255;c(qo,d,3.289,.149,.174),c(f%2?ti:Dn,d,3.27,.303,.066,f%2?1:2.44)}Va(n,0,3.292,.388,1.3),a(16765550,0,3.31,.2,2,.29),n.origin(),l(0)}function s4(n,t){const e=new Ne,i=[],s=Td(1992+n*73),{box:o,oval:r,rand:a,origin:l}=s;o(12440299,0,-.268,-12,134,.48,24.01);for(const c of Cn){const f=c>0?0:1;l(),o(kc,c*12.98,.026,-12,14,.26,24),o($n,c*12.98,.14,-12,13.97,.087,24);for(let d=0;d<3;d++){const h=n*3+d,u=-4-d*8,m=(h*5+f*7+Math.floor(h/3))%12;(h+f*4)%7===3?e4(s,c,u,h):jv(s,h,u,c,m),l();const x=c*(7.09+a()*.39);if((h+f)%3===1)i4(s,7.63,u,c,(n*2+d)%6);else if((h+f)%2===0)$v(s,x,u+1.11,3.048+a()*2.13),o0(s,x-c*.339,u+2.139,.47,ti),o0(s,x+c*.16,u+2.039,.582,1205893);else if((h+f)%3===0)t4(s,x,u),o0(s,x-c*.616,u+.64,.414,15547451);else{const p=7.21*c;o(Qe,p,.613,u,1.43,.872,.941);for(let A=-2;A<3;A++)o(10183236,p+A*.263,.607,u+.485,.231,.803,.055);o(Gi,p,.387,u+.511,1.46,.06,.044),o(Gi,p,.889,u+.511,1.46,.06,.044),Va(s,p,.736,u+.559,1.8),o(kc,p,1.046,u,1.54,.169,1.024);for(let A=-1;A<2;A++)r(qo,p+A*.459,1.348,u,.506,.414,.43),r($n,p+A*.462,1.574,u,.451,.246,.43)}const g=7+a()*7.8;o(nf[(h+f*4)%8],c*21.6,g/2,u,8,g,7.48);for(const p of Cn)o(zr,c*21.6,g+.84,u+2.09*p,8.34,.283,5.34,0,.652*p);(h+f*3)%9===3&&n4(s,c*14,u)}l();for(const d of[-6,-18])Zv(s,c*6.395,d);for(let d=0;d<12;d++){const h=-1-2*d;o(8494781,c*5.973,.042,h,.219,.198,1.953),r(zr,c*6.221,.105,h,.369+a()*.128,.185+a()*.184,1.26)}for(let d=0;d<8;d++){const h=c*(25+a()*12),u=a()*-24,m=7+a()*11;s.cone(2248802,h,m*.41,u,m*.232,m*.91),s.cone(kc,h,m*.56,u,m*.186,m*.82)}}return s.finish(e,t,i),{root:e,levels:i}}function o4(n,t){const e=new Ne,i=Td(109+18*n),{line:s,bead:o,rand:r,halo:a}=i;for(const[l,c]of[[.23,1.159],[.94,1.76]]){const f=d=>l+4.05*c*(Math.cosh(d/13)-1);for(let d=-19;d<19;d++){const h=.5*d,u=h+.25;s(kn,h,f(h),h+.5,f(h+.5),-.08,.037,.039);const m=n%2&&d%3===0?16734532:16771222;if(o(m,u,f(u)-.086,0,.074,3.54),a(m,u,f(u)-.086,.1,1.07,.72),l>.5||kr(h)<1.02||kr(h)>8.67)continue;const x=.13+r()*.46;s(16760663,u,f(u),u,f(u)-x,-.08,.015,.022,2),o(Es,u,f(u)-x,-.07,.049,4.27),d%8===0&&sf(i,h,f(h)-.54,0,.33,16766018)}}if(n%2)sf(i,0,-.37,.19,.834,16767561),a(16758334,0,-.35,.248,4.11,.88);else{for(let l=0;l<6;l++){const c=l/6*zo;s(15597311,0,-.47,.86*xn(c),-.47+.86*Nn(c),.25,.063,.042,3.3);for(const f of Cn)s(10084095,.48*xn(c),-.47+.48*Nn(c),.751*xn(c+f*.303),-.47+.751*Nn(c+f*.303),.25,.056,.042,2.1)}a(6138623,0,-.47,.28,3.57,.82)}return i.finish(e,t),e.traverse(l=>{l.isMesh&&(l.castShadow=!1)}),e}function r4(){const n=new Ne,t=Ha(8440),e=new Qn({vertexColors:!0,side:Zn,fog:!1});for(let i=0;i<2;i++){const s=[],o=[],r=[];for(let c=0;c<=176;c++){const f=(c-88)/176,d=f*Is*1.22,h=i?96:138,u=2.2*xn(12*d)+3.6*Nn(d*17)+2*xn(27*d)+1.4*t(),m=i?10+8*kr(xn(d))+u:21+17*kr(xn(1.72*d))+u*1.66,x=s.length/3,g=t()*4-2,p=i?[4743828,4217223,4744596,6718383]:[4875157,6059424,7903165,12047597];for(let A=0;A<4;A++){const _=d+(.9-A*.3)*.035*g,v=h-9+A*3+t()*1.7,M=A===3?m:A===2?m*(.76+t()*.18):A===1?m*.4:-9;s.push(xn(_)*v,M,-Nn(_)*v),Bi.setHex(p[A]).multiplyScalar(A>1?.76+.34*t():1),o.push(Bi.r,Bi.g,Bi.b),A&&c&&r.push(x+A-5,x+A-4,x+A,x+A-5,x+A,x+A-1)}}const l=new _e;l.setAttribute("position",new Qt(s,3)),l.setAttribute("color",new Qt(o,3)),l.setIndex(r),n.add(new ue(l,e))}return n}function a4(n){const t=new Ne;t.name="Rue du marché de Noël",n.add(t);const{base:e,lights:i}=Hv(),s=zv(),o=Vv(),[r,a]=Qv(),l=new We({map:r,emissiveMap:a,emissive:16777215,emissiveIntensity:.72,roughness:.7}),c=new ni(5.6,24).rotateX(-Is/2),f=new We({map:e,roughness:.48,metalness:.18,emissive:16777215,emissiveMap:i,emissiveIntensity:1.04}),d={body:new We({vertexColors:!0,roughness:.77}),lit:new Qn({vertexColors:!0}),ads:new Qn({map:o,vertexColors:!0}),panes:new Qn({map:s,vertexColors:!0}),halo:Kv()},h=r4();t.add(h);const u=new ni(12,24).rotateX(-Is/2),m=Array.from({length:7},(p,A)=>{const _=s4(A,d),v=new ue(u,f);v.receiveShadow=!0,v.position.z=-12,_.root.add(v);for(const y of Cn){const w=new ue(c,l);w.receiveShadow=!0,w.position.set(y*8.784,.19,-12),w.scale.x=y,_.root.add(w)}t.add(_.root);const M=o4(A,d);return _.root.add(M),{..._,archway:M}});let x=0;function g(p,A=x,_=0,v=3.4){x=A,h.position.z=-p,h.rotation.y=.025*xn(p*.023),d.halo.uniforms.uTime.value=A;const M=m.length,y=24,w=Math.floor(p/y)-2;for(let S=0;S<M;S++){const b=w+S,{root:E,levels:B,archway:O}=m[(b%M+M)%M];E.position.z=-b*y;const Q=b*y-p;E.visible=Q>=-24-Math.max(11,v*1.72)&&Q<=105;const D=Q>38||Q<-38?1:Q>13||Q<-25?2:3;for(const[H,G,U,N]of B)H.setDrawRange(0,D===1?G:D===2?U:N);const P=Q+12;O.visible=P>3&&P<78,O.position.set(0,7.44+Math.max(0,v-3)*1.48+Math.max(0,21-P)**2*.058+Math.max(0,P-61)**2*.03,-12),O.rotation.z=.013*xn(A*1.5+b)}}return g(0,0),{update:g,dispose(){t.removeFromParent();const p=new Set,A=new Set;t.traverse(_=>{_.geometry&&p.add(_.geometry),_.material&&A.add(_.material)});for(const _ of[...p,...A,s,e,i,o,r,a])_.dispose()}}}const c4=`
  varying vec3 vDir;
  void main(){
    vDir=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
  }`,l4=`
  varying vec3 vDir;
  uniform float t;
  float hash(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
      mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
  }
  float stars(vec2 p){
    vec2 id=floor(p),q=fract(p)-.5;
    float seed=hash(id);
    q+=(vec2(hash(id+26.),hash(id-14.))-.5)*.57;
    float size=.018+seed*seed*.052;
    float core=1.-smoothstep(size*.22,size,length(q));
    float spikes=exp(-abs(q.x*q.y)*550.)*exp(-20.*length(q));
    float twinkle=.74+.26*sin(t*1.78+seed*94.);
    return step(.67,seed)*(core+step(.948,seed)*spikes*.82)*twinkle;
  }
  void main(){
    vec3 d=normalize(vDir);
    vec2 st=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
    float altitude=max(0.,d.y);
    vec3 color=mix(vec3(.113,.195,.382),vec3(.012,.036,.142),smoothstep(.005,.193,altitude));
    color=mix(color,vec3(.002,.005,.028),smoothstep(.12,.67,altitude));
    float haze=noise(st*vec2(6.,31.)+t*.010)*.67+noise(st*vec2(13.,52.)-t*.007)*.33;
    color+=vec3(.095,.086,.16)*smoothstep(.35,.91,haze)*exp(-9.*abs(altitude-.12));
    color+=vec3(.14,.08,.096)*exp(-pow(abs(altitude-.08)*14.,2.));
    float sparkle=stars(st*57.)+stars(st*112.+19.)*.46;
    color+=vec3(.90,1.,1.25)*sparkle*smoothstep(.04,.17,altitude);
    // Warm full moon with a soft corona and a very light mottled surface.
    vec2 uv=(st-vec2(.082,.186))/.028;
    float r=length(uv);
    color+=vec3(.77,.66,.46)*(.37*exp(-.108*r*r)+.41*exp(-1.6*max(0.,r-1.)));
    float dust=.6*noise(uv*4.8)+.4*noise(uv*11.);
    vec3 disc=vec3(2.42,2.13,1.39)*(.87+smoothstep(.02,.85,dust)*.29);
    color=mix(color,disc,1.-smoothstep(.955,1.01,r));
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,f4=`
  uniform float t,drift,boost,viewHeight;
  attribute float seed;
  varying float alpha,blur;
  void main(){
    float extent=seed<.24?13.:39.;
    // Recycle each flake in a box around the lens, in world coordinates.
    // The positions follow the terrain and never stick to a moving camera.
    vec3 p=position*extent;
    p.x+=.68*sin(t*.71+seed*61.)+.33*t;
    p.y-=drift*(.74+1.12*fract(17.91*seed));
    p.z+=.51*sin(t+seed*107.)+.3*t;
    vec3 rel=mod(p-cameraPosition+extent,extent*2.)-extent;
    vec3 a=abs(rel)/extent;
    float edge=max(max(a.x,a.y),a.z);
    vec3 mv=mat3(viewMatrix)*rel;
    float depth=max(.01,-mv.z);
    gl_Position=projectionMatrix*vec4(mv,1.);
    blur=1.-smoothstep(1.3,4.,depth);
    float rad=.026+.070*fract(seed*129.12);
    float diam=viewHeight*projectionMatrix[1][1]*.5*rad/depth;
    gl_PointSize=clamp(diam*(1.+.21*boost)+blur*12.,1.5,26.);
    alpha=(1.-smoothstep(.74,.999,edge))*smoothstep(.43,1.8,depth)
      *smoothstep(.03,1.35,cameraPosition.y+rel.y)
      *(.48+.48*fract(seed*15.3))*(1.-blur*.77);
  }`,u4=`
  varying float alpha,blur;
  void main(){
    vec2 st=(gl_PointCoord-.5)*2.;
    float d=length(st);
    float soft=1.-smoothstep(.16+.48*blur,.99,d);
    gl_FragColor=vec4(1.1,1.29,1.52,alpha*soft);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function h4(n){const t={t:{value:0},drift:{value:0},boost:{value:0},viewHeight:{value:720}},e=new ue(new Ze(1,32,18),new Wn({uniforms:t,vertexShader:c4,fragmentShader:l4,side:Un,depthWrite:!1,depthTest:!1}));e.frustumCulled=!1,e.renderOrder=-9999;const i=3968,s=new Float32Array(3*i),o=new Float32Array(i);let r=532;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<i;h++){o[h]=a();for(let u=0;u<3;u++)s[h*3+u]=2*a()-1}const l=new _e;l.setAttribute("position",new Ye(s,3)),l.setAttribute("seed",new Ye(o,1));const c=new rl(l,new Wn({uniforms:t,vertexShader:f4,fragmentShader:u4,transparent:!0,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=5,c.onBeforeRender=h=>{t.viewHeight.value=h.getRenderTarget()?.height||h.domElement.height},n.add(e,c);let f=0;function d(h,u,m=0){const x=Math.max(0,u),g=Pn.clamp(m,0,1);t.drift.value=x<f?x:t.drift.value+(x-f)*(1+.61*g),f=x,t.t.value=x,t.boost.value=g,e.position.copy(h.position),c.position.copy(h.position)}return{update:d,dispose(){for(const h of[c,e])h.removeFromParent(),h.geometry.dispose(),h.material.dispose()}}}const{PI:hn,sin:Ni,cos:Ji}=Math,No=hn*2,cn=[-1,1],Fi=215227,Df=404329,Mo=16738323,Rd=16756776,rn=1386036,uh=6584210,vs=13096933,zc=8771580,ln=15923711,Ps=16759603,_a=16770968,yr=11360536,Ds=16776436,Ho=14951734,ba=553544,tl=14137489,Bn=16769461,Xi=7154982,r0=2966879,Bd=5467529,d4=new L(0,1,0),wc=n=>new L(...n),ws=256,Ks=6,Ma=ws*4,Id=[.46,.36,.33,.31];function Pd(){const n=document.createElement("canvas");n.width=n.height=Ma;const t=n.getContext("2d");t.fillStyle="white",t.fillRect(0,0,Ma,Ma);const e=(l,c=0,f=0,d=256,h=256)=>{t.fillStyle=l,t.fillRect(c,f,d,h)},i=(l,c,f,d,h,u="#fff")=>{t.fillStyle=u,t.textAlign="center",t.font="900 "+d+"px Arial, sans-serif",t.fillText(l,c,f,h)},s=(l,c,f,d,h)=>{t.fillStyle=h,t.beginPath(),t.ellipse(l,c,f,d,0,0,No),t.fill()},o=(l,c)=>{const f=t.createLinearGradient(0,0,0,256);return f.addColorStop(0,l),f.addColorStop(1,c),f};for(let l=0;l<9;l++){switch(t.save(),t.translate(l%4*ws+Ks,Math.floor(l/4)*ws+Ks),t.scale((ws-Ks*2)/256,(ws-Ks*2)*(Id[l]??1)/256),t.beginPath(),t.rect(0,0,256,256),t.clip(),l){case 0:e(o("#0050cf","#061f64")),e("#ff6716",166,0,90,256),i("BFM",82,197,196,151),i("TV",211,197,196,78);break;case 1:e("#ff6303"),i("DIRECT",128,185,158,231);break;case 2:e("#003046"),i("F–INFO",128,185,158,229);break;case 3:e("#0e2647"),e("#ffd474",2,5,252,246),e("#153553",4,13,248,230),i("MAIRIE",128,184,158,224,"#fff0c1");break;case 4:e("#bd7445"),s(128,128,124,124,"#fff7dd");for(let c=0;c<60;c++)t.save(),t.translate(128,128),t.rotate(c*No/60),e("#112843",c%5?-1:-3,-118,c%5?2:6,c%5?9:17),t.restore();for(const[c,f]of[[-.94,59],[1.09,89]])t.save(),t.translate(128,128),t.rotate(c),e("#112843",-7,-f,14,f+10),t.restore();s(128,128,13,13,"#784622");break;case 5:e("#0e2147");for(let c=0;c<12;c++)t.save(),t.translate(128,128),t.rotate(No*c/12),s(0,-69,15,42,"#ffc554"),s(0,-69,13,39,"#4ad8ff"),s(0,-68,9,24,c%2?"#0434cc":"#bb3156"),s(0,-61,4,10,"#ffe398"),t.rotate(hn/12),s(0,-99,12,12,"#eaa849"),s(0,-99,10,10,"#ff334d"),t.restore();s(128,128,27,27,"#ffc84c"),s(128,128,21,21,"#8e1732"),i("✦",128,140,36,36,"#ffe79d");break;case 6:e(o("#ff933e","#fff284"));for(const c of cn)t.beginPath(),t.fillStyle="#aa2339",t.moveTo(128+118*c,0),t.lineTo(128+32*c,0),t.quadraticCurveTo(128+38*c,77,128+91*c,140),t.lineTo(128+44*c,256),t.lineTo(128+118*c,256),t.fill();for(const c of[0,82,164,246])e("#5b231f",c,0,10,256);for(const c of[0,81,246])e("#5b231f",0,c,256,10);break;case 7:e("#24343e");for(let c=0;c<14;c++)e("#608098",0,c*18,256,5);break;case 8:e(o("#172c52","#6ca9d9")),t.fillStyle="#b9defa77";for(let c=0;c<2;c++){t.beginPath();const f=94+c*57;t.moveTo(f,0),t.lineTo(f+28,0),t.lineTo(f-72,256),t.lineTo(f-100,256),t.fill()}break}t.restore()}const r=new ro(n);r.colorSpace=mn;const a=new We({map:r,vertexColors:!0,metalness:.1,roughness:.43});return a.onBeforeCompile=l=>{l.vertexShader=`attribute float shine; varying float vShine;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vShine=shine;`),l.fragmentShader=`varying float vShine;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vShine;`)},a}class Hc{vertices=[];normals=[];cols=[];uv=[];shine=[];indices=[];put(t,e,i,s=null,o=15,r=0){s?.isQuaternion?t.applyQuaternion(s):s&&t.rotateZ(s[2]).rotateX(s[0]).rotateY(s[1]);const{position:a,normal:l,uv:c}=t.attributes,f=new Zt(e),d=this.vertices.length/3;for(let u=0;u<a.count;u++){const m=l.getY(u),x=.905+.105*m+.19*Math.min(0,m);this.vertices.push(i[0]+a.getX(u),i[1]+a.getY(u),i[2]+a.getZ(u)),this.normals.push(l.getX(u),m,l.getZ(u)),this.cols.push(f.r*x,f.g*x,f.b*x),this.shine.push(r);const g=o===15?.5:c.getX(u),p=o===15?.5:c.getY(u);this.uv.push((o%4*ws+Ks+g*(ws-Ks*2))/Ma,1-(Math.floor(o/4)*ws+Ks+(1-p)*(ws-Ks*2)*(Id[o]??1))/Ma)}const h=t.index?.array;for(let u=0;u<(h?.length??a.count);u++)this.indices.push(d+(h?h[u]:u));t.dispose()}box(t,e,i,s,o,r,a,l=null,c=0,f=0){this.put(c?new Xo(o,r,a,1,c):new Pi(o,r,a),t,[e,i,s],l,15,f)}oval(t,e,i,s,o,r=o,a=o,l=null,c=0,f=12){this.put(new Ze(1,f,Math.max(5,f*.6|0)).scale(o,r,a),t,[e,i,s],l,15,c)}drum(t,e,i,s,o,r,a=null,l=16,c=o,f=0){this.put(new sn(c,o,r,l),t,[e,i,s],a,15,f)}line(t,e,i,s,o=5,r=s){const a=wc(i).sub(wc(e)),l=new Ii().setFromUnitVectors(d4,a.clone().normalize());this.put(new sn(r,s,a.length(),o),t,wc(e).lerp(wc(i),.5).toArray(),l)}print(t,e,i,s,o,r,a=null,l=.14){this.put(new ni(o,r),Ds,[e,i,s],a,t,l)}mesh(t,e=!1){const i=new _e;for(const[o,r,a]of[["position",this.vertices,3],["normal",this.normals,3],["color",this.cols,3],["uv",this.uv,2],["shine",this.shine,1]])i.setAttribute(o,new Qt(r,a));if(i.setIndex(this.indices),e){i.computeBoundingBox();const{min:o,max:r}=i.boundingBox,a=i.boundingBox.getSize(new L),l=1/Math.max(a.x,a.y,a.z);i.translate(-(o.x+r.x)/2,-o.y,-(o.z+r.z)/2),i.scale(l,l,l)}const s=new ue(i,t);return s.castShadow=!0,s.receiveShadow=!0,s}}const dl=[hn/2,0,0],hh=[0,0,-hn/2];function p4(n){n.oval(Fi,-.01,0,0,.252,.132,.122,null,0,36),n.oval(rn,.108,.015,0,.176,.124,.119,null,0,36),n.oval(2315659,.124,.022,0,.165,.119,.122,null,.19,44),n.oval(9031145,.129,.125,0,.059,.025,.059,null,.13,32),n.oval(Fi,.09,-.056,0,.186,.078,.118,null,0,28),n.oval(Mo,.086,-.078,0,.173,.066,.102,null,.13,28),n.box(Df,-.044,.096,0,.257,.107,.177,null,.034),n.box(Fi,-.044,.127,0,.241,.059,.165,null,.019),n.drum(vs,0,.172,0,.026,.072),n.drum(rn,0,.188,0,.035,.01),n.drum(rn,0,.159,0,.053,.012);for(const t of cn){const e=t<0?[0,hn,0]:null;n.box(Fi,-.054,.001,t*.106,.258,.167,.041,null,.015),n.box(Mo,-.054,-.067,t*.127,.244,.013,.008),n.box(Ds,-.054,.066,t*.127,.249,.004,.006),n.print(0,-.054,0,t*.128,.251,.117,e,.74);for(const i of cn)for(let s=0;s<4;s++)n.oval(vs,i*.126-.054,.05-s*.031,t*.126,.0026,.0026,.0026,null,0,6);n.print(7,-.065,.119,.084*t,.13,.047,e),n.drum(uh,-.162,.109,t*.054,.029,.094,hh),n.drum(rn,-.212,.109,t*.054,.022,.003,hh),n.line(rn,[.074,-.05,t*.125],[.099,.105,t*.095],.006),n.line(rn,[.098,.099,t*.096],[.115,.143,t*.008],.007),n.line(ln,[.064,-.042,t*.118],[.203,-.029,t*.112],.006),n.line(ln,[.2,-.029,t*.111],[.271,-.027,t*.047],.006),n.line(zc,[.114,.088,t*.103],[.167,.092,t*.096],.003),n.line(zc,[.168,.092,t*.095],[.216,.073,t*.092],.003),n.line(6600686,[.177,.084,t*.095],[.197,.076,t*.095],.0018),n.line(rn,[.186,-.017,t*.117],[.144,.103,t*.093],.0058),n.line(vs,[.184,-.011,t*.121],[.146,.102,t*.097],.0012),n.line(rn,[.09,.12,t*.032],[.248,.021,t*.059],.0035),n.box(Fi,.041,.117,t*.078,.047,.034,.01,null,.004),n.oval(t===1?Ho:ba,.043,.125,t*.084,.011,.008,.008,null,1.43);for(const i of[-.106,.094])n.line(rn,[i,-.092,t*.056],[i-.027,-.182,t*.124],.008,8),n.line(vs,[i-.02,-.158,t*.104],[i-.027,-.18,t*.124],.009,8);n.line(rn,[-.174,-.183,t*.123],[.166,-.183,t*.123],.009,9),n.line(rn,[.166,-.183,t*.123],[.201,-.16,t*.123],.009,9),n.line(Mo,[.195,-.164,t*.123],[.204,-.158,t*.123],.009,8)}n.line(rn,[.281,-.021,0],[.29,.033,0],.005,6),n.line(rn,[.29,.033,0],[.275,.076,0],.005,6),n.line(rn,[.275,.076,0],[.243,.109,0],.005,6),n.line(rn,[.243,.109,0],[.187,.133,0],.005,6),n.line(rn,[.187,.133,0],[.117,.148,0],.005,6),n.line(Fi,[-.184,.022,0],[-.609,.105,0],.064,16,.021),n.line(Mo,[-.514,.086,0],[-.552,.094,0],.034,16,.031),n.box(Fi,-.598,.132,0,.056,.177,.019,[0,0,.329],.006),n.box(Mo,-.624,.204,0,.058,.031,.023,[0,0,.329],.006),n.box(Fi,-.476,.09,0,.061,.012,.265,null,.004);for(const t of cn)n.box(Mo,-.476,.088,.127*t,.063,.015,.022),n.print(2,-.356,.058,t*.054,.147,.043,[0,t>0?0:hn,-t*.19],.8),n.print(1,-.068,.123,.092*t,.121,.043,t>0?null:[0,hn,0],.61);n.drum(vs,-.602,.119,.027,.014,.078,dl),n.drum(rn,.18,-.125,0,.024,.047),n.oval(rn,.187,-.151,0,.048,.045,.045,null,0,18),n.drum(vs,.209,-.148,.033,.026,.032,[hn/2,.47,0]),n.drum(rn,.219,-.148,.049,.021,.011,[hn/2,.47,0]),n.oval(1273014,.221,-.148,.054,.014,.014,.009,null,.42),n.oval(zc,.224,-.142,.06,.006,.003,.006,null,1),n.drum(uh,.033,-.158,0,.04,.043),n.drum(Ds,.033,-.18,0,.037,.006,null,18,.037,2.4)}function dh(n){const t=document.createElement("canvas");t.width=t.height=192;const e=t.getContext("2d");e.translate(96,96),e.strokeStyle="#e7f5ff66",e.lineWidth=2,e.beginPath(),e.arc(0,0,93,0,No),e.stroke(),e.rotate(.14);for(let s=0;s<4;s++){for(let o=0;o<16;o++)e.fillStyle="rgba(163,196,232,"+(.34-o*.019)+")",e.beginPath(),e.moveTo(0,0),e.arc(0,0,92,o*.062,(o+1)*.062),e.fill();e.rotate(hn/2)}const i=new Qn({map:new ro(t),transparent:!0,side:Zn,depthWrite:!1,toneMapped:!1});return i.map.colorSpace=mn,new ue(new ni(n*2,n*2),i)}function m4(){const n=new Ne,t=Pd(),e=new Hc,i=new Hc,s=new Hc;p4(e),n.add(e.mesh(t));for(let m=0;m<4;m++){const x=hn*.5*m;i.box(rn,.173*Ji(x),0,-.173*Ni(x),.324,.005,.022,[0,x,0]),i.box(Rd,.321*Ji(x),0,-.321*Ni(x),.022,.006,.023,[0,x,0]),i.box(vs,.046*Ji(x),0,-.046*Ni(x),.055,.009,.012,[0,x,0]),s.box(rn,.035*Ji(x),.035*Ni(x),0,.067,.012,.005,[0,0,x]),s.box(Mo,.065*Ji(x),.065*Ni(x),0,.01,.012,.006,[0,0,x])}i.drum(vs,0,.004,0,.027,.023),i.drum(Fi,0,.017,0,.022,.016),s.drum(vs,0,0,.004,.014,.009,dl);const o=i.mesh(t),r=s.mesh(t);o.position.y=.205,r.position.set(-.602,.119,.069);const a=dh(.342),l=dh(.072);a.rotation.x=-hn/2,o.add(a),r.add(l);const c=new ue(new Ze(.009,10,6),new Qn({color:Ho}));c.position.set(-.625,.224,0);const f=new sn(.036,.495,1.55,32,1,!0),d=new ue(f,new Wn({depthWrite:!1,transparent:!0,blending:is,side:Zn,uniforms:{shine:{value:1}},vertexShader:`
      varying float strength;
      void main(){
        strength=uv.y*uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float shine;
      varying float strength;
      void main(){
        gl_FragColor=vec4(vec3(.94,.91,.72),strength*shine*.13);
        #include <colorspace_fragment>
      }`})),h=new Ne;h.position.set(.033,-.181,0),d.position.y=-.775,h.add(d),n.add(o,r,c,h);function u(m,x){o.rotation.y=(o.rotation.y+m*34)%No,r.rotation.z=(r.rotation.z+m*42)%No,c.visible=x%.84<.12,d.material.uniforms.shine.value=1+.09*Ni(x*14),h.rotation.z=.17*Ni(x*1.72)-.1,h.rotation.x=.114*Ji(x*.94)}return{root:n,update:u,dispose(){n.removeFromParent(),n.traverse(m=>{m.geometry?.dispose()});for(const m of[t,a.material,l.material,d.material,c.material])m.map?.dispose(),m.dispose()}}}function Hr(n,t,e,i,s,o,r=0){const a=Ni(r),l=Ji(r),c=[0,r,0];n.box(Xi,t,e,i,s+.038,o+.032,.031,c),n.print(6,t+.017*a,e,i+.017*l,s,o,c,.89),n.box(ln,t+.012*a,e-o*.51,i+.012*l,s+.061,.023,.052,c)}function g4(n,t,e,i,s){n.put(new rs(s,s*.32,7,21),ba,[t,e,i]);for(let o=0;o<11;o++){const r=No*o/11;n.oval(o%2?Ps:Ho,t+s*Ni(r),e+s*Ji(r),i+.29*s,.165*s,.157*s,.163*s,null,.26,7)}for(const o of cn)n.oval(Ho,t+.29*s*o,e-.95*s,i+.43*s,.36*s,.23*s,.142*s,[0,0,.32*o],0,7);n.oval(_a,t,e-.95*s,i+.56*s,.185*s)}function x4(n){n.box(ln,0,.025,0,1.08,.05,.79,null,.024),n.box(14055993,0,.338,0,.863,.59,.63);for(const e of[.14,.571])n.box(Xi,0,e,0,.88,.054,.651);for(const e of cn){const i=.601*e;n.box(Xi,e*.246,.785,0,.636,.073,.79,[0,0,-i]),n.box(ln,e*.246,.827,0,.655,.079,.81,[0,0,-i],.03),n.box(10309685,e*.417,.347,0,.058,.607,.681),n.line(Xi,[0,.938,.313],[e*.428,.657,.313],.04,5),Hr(n,.298*e,.354,.334,.148,.204);for(const s of[-.149,.149])Hr(n,e*.432,.352,s,.15,.233,e*hn/2);for(let s=1;s<=7;s++){const o=.069*s,r=.936-.69*o,a=.054+.023*Ni(s*1.7);n.drum(ln,e*o,r-.007,.398,.003,a,null,5,.014),n.oval([Ho,zc,Rd,ba][s%4],e*o,r-.059,.397,.018,.021,.018,null,1.28,7)}}const t=new co;t.moveTo(-.45,.611),t.lineTo(.45,.611),t.lineTo(0,.944),t.closePath(),n.put(new lo(t,{depth:.625,bevelEnabled:!1}),11948595,[0,0,-.312]),n.box(Xi,0,.674,0,.062,.5,.68),n.box(1262904,0,.249,.349,.212,.409,.06,null,.014),n.box(ba,0,.249,.381,.173,.369,.012),n.oval(Ps,.065,.254,.402,.015),n.oval(Ps,.063,.242,.394,.012),n.box(Xi,0,.124,.407,.274,.023,.089),n.box(ln,0,.083,.433,.34,.055,.137,null,.012),n.box(Xi,.263,.869,-.119,.124,.338,.134),n.box(14644800,.263,1.015,-.119,.158,.054,.161),n.box(ln,.263,1.052,-.119,.177,.054,.173,null,.017),g4(n,0,.687,.365,.095);for(const e of cn){const i=e*.488,s=.17;n.drum(Xi,i,.115,s,.037,.13);for(let o=0;o<3;o++){const r=.171+o*.088,a=.118-o*.024;n.drum(ba,i,r,s,a,.176,null,9,.014),n.drum(ln,i,r+.027,s,a*.836,.148,null,9,.007)}}}function A4(n){n.box(tl,0,.359,0,1.35,.648,.588),n.box(Bn,0,.089,0,1.414,.122,.625),n.box(ln,0,.03,0,1.477,.059,.71,null,.026);for(const e of[.143,.39,.631])n.box(Bn,0,e,0,1.394,.043,.639),n.box(ln,0,e+.021,0,1.399,.021,.649);n.box(2111058,0,.746,0,1.394,.196,.614),n.box(ln,0,.858,0,1.415,.049,.633,null,.023);for(const e of cn){n.box(2111058,0,.743,e*.309,1.4,.202,.03,[-e*.16,0,0]);for(const s of[.295,.443,.59]){for(const o of[.257,.514])Hr(n,e*s,o,.297,.083,.147);n.box(Bn,e*s,.733,.334,.101,.121,.083),n.box(Bd,e*s,.802,.336,.119,.03,.098),n.box(ln,e*s,.819,.338,.125,.02,.1),n.print(6,e*s,.738,.38,.069,.083,null,.74)}for(const s of[-.128,.128])for(const o of[.257,.514])Hr(n,.676*e,o,s,.114,.149,e*hn/2);n.box(Bn,e*.667,.361,0,.054,.61,.618),n.box(Xi,e*.061,.254,.372,.113,.311,.09),n.print(6,e*.061,.291,.419,.089,.129,null,.82),n.box(Bn,e*.175,.316,.38,.089,.564,.169);for(const s of[.206,.388,.545])n.box(ln,e*.175,s,.38,.097,.022,.184);n.line(Bn,[0,.682,.446],[e*.23,.539,.446],.022),n.line(ln,[0,.687,.447],[e*.235,.541,.447],.013);const i=e*.263;n.line(yr,[e*.196,.442,.453],[e*.325,.653,.517],.008);for(let s=0;s<3;s++)n.box([Fi,Ds,Ho][s],i+(s-1)*.032,.511,.494,.033,.115,.011,[0,0,.07*e])}n.box(Bn,0,.512,.347,.417,.218,.14),n.box(Df,0,.479,.432,.32,.11,.031),n.print(3,0,.479,.476,.309,.098,null,.45),n.box(2111058,0,.829,0,.34,.366,.509),n.drum(2111058,0,1.106,0,.305,.247,[0,hn/4,0],4,.043),n.drum(ln,0,1.17,0,.164,.136,[0,hn/4,0],4,.036),n.drum(Ps,0,.869,.287,.147,.079,dl,32),n.put(new Ir(.133,32),Ds,[0,.869,.33],null,4,.37);for(const e of cn)n.box(Bn,e*.594,.409,.324,.108,.022,.021);n.line(yr,[0,1.22,0],[0,1.479,0],.01),n.oval(Ps,0,1.487,0,.023);for(let e=0;e<3;e++)n.box([Fi,Ds,Ho][e],.047+e*.093,1.381-.013*e,0,.097,.151,.02,[0,0,-.124]);for(let e=0;e<3;e++)n.box(Bn,0,.018+.032*e,.424,.556-.038*e,.037,.284-.058*e)}function v4(n){const i=(o,r,a,l,c,f)=>{n.box(f,o,r,a,l,c,.031);for(const d of cn)n.line(11505779,[o+d*l*.56,r-c*.5,a+.02],[o+d*l*.56,r+c*.47,a+.02],.011,6),n.line(16772548,[o+d*l*.56,r+c*.46,a+.02],[o,r+c*.5+l*.7,a+.02],.012,6),n.line(f,[o+d*l*.19,r+c*.43,a],[o,r+c*.48+l*.48,a],l*.26,5,.001)};n.box(ln,0,.025,0,1.086,.053,1.288,null,.025),n.box(tl,0,.363,0,.945,.646,1.111),n.box(11505779,0,.564,0,.597,.611,1.128);for(const o of cn){n.box(r0,0,1.053,.009,.052,.035,1.159),n.box(r0,o*.174,.921,0,.441,.051,1.159,[0,0,-.662*o]),n.box(ln,o*.174,.945,0,.448,.025,1.16,[0,0,-.662*o]);for(let r=0;r<5;r++){const a=-.483+r*.182;n.box(Bn,o*.462,.428,a,.108,.787,.085),n.box(16772548,o*.461,.836,a,.142,.037,.119),n.drum(Bn,o*.461,.917,a,.059,.14,null,6,.007),n.line(Bn,[o*.281,.861,a],[o*.453,.645,a],.028,6),Hr(n,o*.473,.462,a+.086,.052,.209,o*hn/2)}}const s=new co;s.moveTo(-.332,.813),s.lineTo(.332,.813),s.lineTo(0,1.035),s.closePath(),n.put(new lo(s,{depth:.038,bevelEnabled:!1}),Bn,[0,0,.528]),n.put(new Ir(.051,16),Ds,[0,.909,.576],null,5,.72),n.box(Bn,0,.434,.529,.538,.79,.142),n.box(16772548,0,.343,.575,.575,.034,.098),n.box(16772548,0,.784,.57,.566,.031,.13),n.box(ln,0,.799,.575,.571,.016,.143),n.drum(11505779,0,.569,.616,.201,.049,dl,44),n.put(new Ir(.183,42),Ds,[0,.569,.643],null,5,.72),n.put(new rs(.184,.009,5,39),16772548,[0,.569,.645]);for(const o of cn){const r=o*.346;n.box(tl,r,.57,.413,.303,1.067,.371);for(const a of[.353,.69,.759,1.084])n.box(Bn,r,a,.413,.353,.045,.434),n.box(ln,r,a+.022,.413,.358,.023,.443);for(const a of cn){i(r+a*.063,.898,.596,.07,.19,Df),i(r+a*.063,.512,.596,.07,.177,12341292),Hr(n,r+o*.153,.907,.423+a*.084,.047,.162,o*hn/2),n.box(16772548,r+.139*a,.579,.615,.038,1.06,.051);for(const l of[.222,.597])n.drum(Bn,r+.139*a,1.155,l,.036,.105,null,6,.01),n.oval(_a,r+.139*a,1.204,l,.01)}}for(const o of[-.337,0,.337]){i(o,.153,.618,.154,.184,Xi),n.box(yr,o,.151,.636,.009,.172,.008);for(const r of cn)n.oval(Ps,o+.02*r,.155,.643,.009)}n.drum(r0,0,1.061,-.121,.105,.17,null,8,.079),n.drum(Bd,0,1.312,-.121,.091,.368,null,8,.008),n.line(Ps,[0,1.484,-.121],[0,1.565,-.121],.008),n.line(Ps,[-.031,1.534,-.121],[.031,1.534,-.121],.008),n.box(Bn,0,.057,.612,.913,.022,.159)}function _4(n){const i=[[.021,.239,.05],[.201,.129,.033],[.37,.071,.021],[.554,.045,.012],[.742,.028,.009],[.89,.022,.006]];for(const s of cn)for(const o of cn){n.box(tl,.241*s,.015,.241*o,.127,.03,.127);for(let r=1;r<i.length;r++){const[a,l,c]=i[r-1],[f,d,h]=i[r],u=(g,p,A)=>{const _=l+(d-l)*g,v=c+(h-c)*g;return[(_+p*v)*s,a+(f-a)*g,(_+A*v)*o]},m=r<3?.006:.0038;for(const g of cn)for(const p of cn)n.line(16761425,u(0,g,p),u(1,g,p),m,4);const x=r<3?3:2;for(let g=0;g<x;g++){const p=g/x,A=(g+1)/x;for(const _ of cn)n.line(15307046,u(p,_,1),u(A,-_,1),.47*m,3),n.line(15307046,u(p,1,_),u(A,1,-_),.47*m,3);n.line(yr,u(p,-1,1),u(p,1,1),m*.64,4),n.line(yr,u(p,1,-1),u(p,1,1),m*.64,4)}n.oval(_a,...u(.74,1,1),.006,.006,.006,null,2.1,6)}}for(const s of cn)for(let o=0;o<12;o++){const r=f=>[.201*Ni(f),.02+.141*Ji(f),s*(.24-.068*Ji(f))],a=o/12*hn-hn/2,l=r(a),c=r(a+hn/12);n.line(16761425,l,c,.006),n.line(16761425,l.slice().reverse(),c.slice().reverse(),.006)}for(const[s,o,r]of[[.205,.364,.023],[.376,.209,.017],[.9,.079,.023]]){n.box(yr,0,s,0,o,r,o),n.box(16761425,0,s+.004,0,o+.006,r*.37,o+.006,null,0,.41),n.box(ln,0,s+.014,0,o,.006,o);for(const a of cn)for(let l=-3;l<=3;l++){const c=l*o*.14;n.box(_a,c,s,o*.508*a,.009,.01,.006,null,0,2.1),n.box(_a,o*.508*a,s,c,.006,.01,.009,null,0,2.1)}}n.drum(Ps,0,.936,0,.033,.047,null,10,.019),n.drum(16761425,0,.976,0,.011,.061,null,7,.003),n.oval(Ds,0,1.008,0,.008,.008,.008,null,2.4)}const ph=[x4,A4,v4,_4];function b4(){const n=Pd(),t=new Map;function e(i){if(!ph[i])throw new RangeError("Monument inconnu "+i);if(!t.has(i)){const o=new Hc;ph[i](o),t.set(i,o.mesh(n,!0))}const s=new Ne;return s.add(t.get(i).clone()),s}return{objet:e,dispose(){for(const i of t.values())i.geometry.dispose();t.clear(),n.map.dispose(),n.dispose()}}}const{sin:xr,cos:Vc,min:Hs,max:hs,abs:mh,PI:So}=Math,M4=2*So,Vs=Pn.smoothstep,Tc=Pn.damp,S4=[-3.54,0,3.54],y4=["Les bonbons","Le buffet","La roulade","La ville","La France"],E4=[0,12,32,55,78],gh=[[8,9,10],[12,11,15,13,16,14,2,7,3],[15,11,13,12,16,14],[0,1,2],[1,2,3]],xh=[[5,21,40,16,44,12,7,23,41,13,8,17,50,14,6,18,38,35,9,15],[34,11,43,29,42,28,27,24,49,22,47,37,36,26,38,30,9,15],[44,39,45,17,40,25,48,30,51,31,34,32,46,33,27,18,52,15]],of=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0");function w4(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.47,"#ffffffaa"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,64,64),new ro(n)}function T4(n){n.fog=new xf(4809877,.014),n.background=new Zt(1647950);const t=new Do(16765077,2.1);t.castShadow=!0,t.shadow.mapSize.set(1536,1536),Object.assign(t.shadow.camera,{left:-19,right:19,top:19,bottom:-19,far:87}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=.021,t.shadow.bias=-2e-4;const e=new Do(9287423,1.08);return e.position.set(-7,8,-9),n.add(new Cf(10405375,10588088,1.65),t,t.target,e),t}function C4(n){const t=new ol(new cl(1),new Qn({color:16777215,toneMapped:!1}),192);n.add(t),t.count=0,t.frustumCulled=!1;const e=new ze,i=new Zt,s=[];function o(l){for(let c=0;c<11;c++){const f=c*2.399;s.push({x:l.x,y:l.y,z:l.z,t:0,dx:Math.cos(f)*(1.42+c%5),dy:1.55+c%4,dz:Math.sin(f)*3})}}function r(l,c,f,d,h,u){t.count>=192||(e.position.set(l,c,f),e.rotation.set(h,0,h*.6),e.scale.set(d,d*2,d),e.updateMatrix(),t.setMatrixAt(t.count,e.matrix),t.setColorAt(t.count++,i.setHex(u)))}function a(l,c,f,d,h){t.count=0;for(let u=s.length-1;u>=0;u--){const m=s[u],x=m.t+=l;if(x>.55){s.splice(u,1);continue}r(m.x+x*m.dx,m.y+x*(m.dy-5*x),m.z+x*m.dz,.09*(1.12-2*x),u+x*7,u%2?16767814:16777167)}if(f>0)for(let u=0;u<65;u++){const m=(u*.397+d*1.6)%1,x=u*M4/5+d*7+4*m,g=.46+(1-m)*3;r(c.x+g*Vc(x),h*(1+.37*xr(x)),c.z-1-(1-m)*9,.044+g*.019,x,u%4?16767049:16777215)}t.count&&(t.instanceColor.needsUpdate=t.instanceMatrix.needsUpdate=!0)}return{burst:o,update:a,dispose(){t.geometry.dispose(),t.material.dispose(),t.dispose()}}}function R4(n,t,e,i,s){const{sound:o,$:r,say:a}=i;t.near=.1,t.far=195,t.up.set(0,1,0);const l=T4(n),c=a4(n),f=h4(n),d=Nv(),h=m4(),u=b4(),m=Ed(!1),x=C4(n);n.add(e.root,h.root),e.root.rotation.set(0,So,0),h.root.visible=!1;const g=new Ne,p=new L(0,1,0);e.body.add(g);function A(lt){const ht=g.children.length;if(ht>=10||ht>=1+J/4)return;const mt=2.4*ht,k=(ht%2?-1:1)*(.33+.102*(ht%5)),ft=Math.sqrt(1-k*k),pt=new L(k,ft*Math.sin(mt),ft*Math.cos(mt)),Tt=m.food(lt);Tt.quaternion.setFromUnitVectors(p,pt),Tt.rotateY(.97*ht),Tt.userData.normal=pt,Tt.userData.size=lt===9||lt===10?.32:.27,g.add(Tt)}const _=w4(),v=new ni(1,1).rotateX(-So*.5),M=new Qn({color:1053476,transparent:!0,map:_,opacity:.76,depthWrite:!1}),y=new Qn({color:16764988,map:_,transparent:!0,opacity:.62,blending:is,depthWrite:!1}),w=new wf(.86,1,36).rotateX(-So*.5),S=new Qn({color:16767833,transparent:!0,opacity:.88,depthWrite:!1}),b=new ue(v,M);n.add(b);const E=[],B=[],O=r("#vacuum");let Q=0,D=0,P=0,H=0,G=0,U=1,N=0,J=0,tt=0,at=0,_t=0,Ft=0,Ot=0,j=9,st=0,St=0,Rt=0,yt=0,Yt=0,ce=-99,F=0,rt=0,ot=!1,it=2.9,Z=0;const Et=xh[s%xh.length],At=[1,1,0,0,1,2,2,1,0,1,2,1,1,0,2,1,2,0],wt=matchMedia("(prefers-reduced-motion: reduce)").matches,Vt=["","À table !","Ça roule !","Adieu, le village !","Au tour de la France !"],$t=r("#helper"),I=r("#level"),C=r("#timer"),X=r("#serie"),$=r("#score"),ct=r(".gauge i"),K=r("#particles");K.replaceChildren(),I.hidden=!0,$t.hidden=!1,$t.textContent=matchMedia("(pointer:coarse)").matches?"Glisse pour viser les bonbons. Touche Aspirer !":"← → ou Q D pour viser les bonbons · Espace pour aspirer";function Lt(){$.textContent=J,X.textContent=at>=3?" · Série ×"+at:"",ct.style.transform="scaleX("+J/90+")",r("#stage").textContent=y4[Ft]}function xt(){Rt>0||ot||(St=2.65,Rt=8.5,o.play("vacuum"),$t.hidden=!0)}function Gt(lt,ht,mt,k,ft){const pt=k===0,Tt=k>=3,ut=gh[k][ht%gh[k].length],et=Tt?u.objet(ut):m.food(ut),Ut=pt?d.kid(ht%6):null,Xt=new Ne,me=ut===3&&Tt?7.3:[.47,1.34,1.98,3.13,3.78][k],de=!Tt&&ut===16;et.scale.setScalar(me);const on=new ue(v,M),Be=new ue(v,y),ai=new ue(w,S),Yn=Hs(3.88,me);on.scale.setScalar(pt?1.4:Yn*1.6),on.position.y=.024,Be.position.y=.042,Be.scale.setScalar(pt?1.86:Yn*1.79),ai.position.y=.051,ai.scale.setScalar(pt?.7:Yn*.65),Xt.add(on,Be,ai),Xt.position.set(S4[mt],0,-lt),pt?(Xt.add(Ut.root),Ut.hand.add(et),Ut.root.rotation.y=-.12*Xt.position.x,Ut.update(0,{time:N})):(Xt.add(et),et.position.y=Tt?0:.37),n.add(Xt),E.push({g:Xt,node:et,z:lt,row:ft,item:ut,side:mt,tier:k,kid:Ut,big:Tt,ring:ai,lit:Be,isFoie:de,code:ht,size:me,passed:!1,escape:0})}function Nt(){if(rt!==Ft)for(rt=Ft;E.length&&E.at(-1).z>Q+22;){const lt=E.pop();j=lt.z,lt.g.removeFromParent()}for(;j<Q+66;){const lt=At[st%At.length],ht={taken:!1};Gt(j,st,lt,Ft,ht),(st%4===2||st%7===1)&&Gt(j,100+st,(lt+(st%2?1:2))%3,Ft,ht),st++,j+=[4.6,5.2,6.1,7.5,9.7][Ft]}}function Mt(lt){lt.passed=!0,lt.looted=!0,lt.row.taken=!0,lt.big||A(lt.item);const ht=lt.node.getWorldPosition(new L),mt=lt.node.scale.x;n.attach(lt.node),lt.lit.visible=lt.ring.visible=!1,B.push({obj:lt.node,start:ht,size:mt,t:0}),at++,_t=hs(_t,at);const k=lt.isFoie?3:1;J=Hs(90,J+k),lt.isFoie&&tt++,Rt=hs(0,Rt-(lt.isFoie?1.6:.095)),o.play(lt.isFoie?"bonus":"grab",(at-1)%8),K.childElementCount>7&&K.firstChild.remove();const ft=document.createElement("span");ft.textContent=lt.isFoie?"Foie gras +3":"+1";const pt=ht.clone().project(t);ft.style.left=Pn.clamp((1+pt.x)*50,8,91)+"%",ft.style.top=Pn.clamp((1-pt.y)*50,28,76)+"%",K.append(ft),setTimeout(()=>ft.remove(),820),J>=E4[Ft+1]&&(Ft++,Ot=N,F=1.65,I.hidden=!1,I.querySelector("small").textContent="Monique grandit",I.querySelector("b").textContent=Vt[Ft],o.play("stage")),J===90&&(ot=!0),Lt()}function Bt(lt){for(let ht=E.length-1;ht>=0;ht--){const mt=E[ht],k=mt.z-Q;if(mt.g.visible=k<58,k<-hs(9,U*4)){mt.g.removeFromParent(),E.splice(ht,1);continue}const ft=mt.g.position.x-D,pt=mt.kid?1.48:Hs(2.5,1.13+.33*U);if(!ot&&!mt.passed){const Tt=(mt.kid?2.16:.71)+U*.72;k<=Tt+(St>0?7:0)&&k>-.83&&(mh(ft)<pt||St>0&&mh(ft)<6.4)?Mt(mt):k<-.83&&(mt.passed=!0,at&&!mt.row.taken&&(at=0,Lt()))}if(mt.kid){const Tt=ft>0?1:-1;if(k<2.8||mt.looted){mt.escape||(mt.dest=Tt),mt.escape+=lt;const ut=mt.escape,et=mt.dest;mt.kid.root.rotation.y=et*1.38*Vs(ut,0,.24),mt.g.position.x=Pn.clamp(mt.g.position.x+et*lt*(mt.looted?4.7:5.7),-5.45,5.45),mt.kid.update(lt,{time:N+mt.code,surprise:hs(0,1-ut*1.6),run:Vs(ut,0,.32)})}else mt.kid.update(lt,{time:N+mt.code*.67})}else mt.looted||(mt.node.rotation.y=mt.big?-.26:xr(mt.code+N*2)*.57,mt.big||(mt.node.position.y=.39+.115*Vc(N*3+mt.code)));mt.ring.material.opacity=.72+.23*Vc(N*4),mt.looted&&!mt.kid&&(mt.g.visible=!1)}for(let ht=B.length-1;ht>=0;ht--){const mt=B[ht],k=Hs(1,mt.t+=lt/.41),ft=k*k*(3-2*k),pt=new L(D,U*(1.43+.44*G),-Q-.34*U);mt.obj.position.lerpVectors(mt.start,pt,ft),mt.obj.position.y+=xr(k*So)*Hs(3,U*.97+.51),mt.obj.rotation.y=k*4.6,mt.obj.rotation.x=k*2.4,mt.obj.scale.setScalar(mt.size*(1-ft*.98)),k===1&&(mt.obj.removeFromParent(),B.splice(ht,1),x.burst(pt),Yt=.33)}}function te(lt,ht,mt){N+=lt,ht.boost&&xt(),St=hs(0,St-lt),Rt=hs(0,Rt-lt),yt=Tc(yt,St>0?1:0,7,lt),(ht.x||ht.target!==null)&&($t.hidden=!0),N>5.3&&($t.hidden=!0);const k=ht.target!==null?Pn.clamp((ht.target-D)*8,-11,11):ht.x*9.15;P=Tc(P,k,19,lt),D=Pn.clamp(D+P*lt,-4.32,4.32);const ft=J/90;G=Tc(G,Hs(1,ft*1.36),4,lt),U=Tc(U,1+ft*.93+ft**3*2.54,4,lt);const pt=(5.4+ft*6.6+yt*1.84)*Vs(N,0,.72);Q+=pt*lt,ot||Nt();const Tt=Vs(G,.42,.71);H+=lt*pt/hs(.86,U)*Tt;const ut=e.root;ut.scale.setScalar(U),ut.position.set(D,0,-Q),ut.rotation.set(0,So-Math.atan2(P,pt+.5)*.49,-P*.019,"YXZ"),Yt=hs(0,Yt-lt),e.update(lt,{time:N,growth:G,speed:pt/U,roll:H,talk:mt,anger:.54+.34*yt,eat:Yt*3});for(const[on,Be]of g.children.entries()){const ai=.38+.044*on;Be.visible=G>ai,Be.visible&&(Be.position.copy(Be.userData.normal).multiplyScalar(.245+.741*G),Be.scale.setScalar(Be.userData.size*Vs(G,ai,ai+.11)))}b.position.set(D,.04,-Q),b.scale.setScalar((1.37+1.52*G)*U),l.position.set(13,23,7-Q),l.target.position.set(0,0,-Q-5);const et=hs(0,Hs(1,1.72-t.aspect)),Ut=3.1+3.82*(U-1)+.4*(U-1)**2+.9*et,Xt=wt?0:Vs(N-Ot,0,.46)*(1-Vs(N-Ot,.46,1.51));if(t.position.set(D*(.61+et*.2)+Xt*.52,Ut+Xt*.48,-Q+5.25+3.88*(U-1)+et*3.35),t.lookAt(D*.42,1.16+.63*(U-1),-Q-3.41-U*.37-1.91*(U-1)),wt||t.rotateZ(P*.0031),t.fov=53+et*13+(wt?0:yt*5),t.updateProjectionMatrix(),t.updateMatrixWorld(),c.update(Q,N,lt,t.position.y),f.update(t,N,yt),Bt(lt),x.update(lt,ut.position,yt>.26?1:0,N,U),N>=it&&!ot){const on=Et[Z++%Et.length],Be=a(on);it=N+Be.duration+.78,Be.type==="tv"&&(ce=N,h.root.visible=!0)}const me=N-ce;if(me<6.45){const on=8+2.8*U;h.root.position.set(-10+20*Vs(me,0,6.45),Ut+1.12-(U-1)*3.25+xr(me*3)*.26,-Q-on),h.root.rotation.set(.03,-.21+.38*xr(me*.85),.04*Vc(3*me)),h.root.scale.setScalar(4.94+.54*U),h.update(lt,N)}else h.root.visible=!1;o.motion(Hs(1,pt/7),Tt,me<6.45?xr(So*me/6.45):0,yt),C.textContent=of(N),O.classList.toggle("wait",Rt>0&&St<=0),O.classList.toggle("on",St>0),O.style.setProperty("--ready",1-Rt/8.5);const de=St>0?"Miam !":Rt>0?Math.ceil(Rt)+" s":"Aspirer";if(O.lastElementChild.textContent!==de&&(O.lastElementChild.textContent=de),F>0&&(F-=lt)<=0&&(I.hidden=!0),ot&&!B.length)return{time:N,bonus:tt,peak:_t}}return Lt(),{update:te,boost:xt,get boostLevel(){return yt},dispose(){g.removeFromParent(),e.root.removeFromParent(),e.root.rotation.set(0,0,0),e.root.position.set(0,0,0),e.root.scale.setScalar(1);for(const lt of[h,m,d,u,f,c,x,_,v,M,y,w,S])lt.dispose();l.shadow.dispose(),K.replaceChildren()}}}const B4="pAH0C65KNx9JBA0LFA1BOSkPCSUxHREdBiMZDQgNJgoODAcQKBRGAwEvMi8rFwENSEMNH00TCw0WHTIRCBUlKQwhVCdABAgPJysCEZkBTx0hWRmNASARFjEGAQ5FDWEWIRYbBYEBSSk1CEEYHz8GLxdZECENPx4AFDcADxJ1HhEABx2FAQAzHDkFIRxrIB8JCiY7Dg8UPh4uyAEiGg0OExEirAEyHRw5HBEvXlEwAQwkBRdyfyg1PAUWDhgjGCIWOgkvEmcABQ4UEkMICBILBiEFuwEwUQMXHjEORhoxGEQCXwwHEggSJhCkARJgGi4JPjEwFkoAEA0SGBINWAQlIAFOLToJJngAGDnEARF0HjkMDCbUATxEMgFiEh6qASoQKyAZRgYgMUIJEiE0BiwRAjlKADYmBSUQIVIVLiE4BiwRLgg6EyotHgoeE1IIiAEjAg87MStfEWES6A7yQg6HAUeVAUsqEBYhDAQiFwAQIhUMAwwWDBUQMDJCGCIDCj4UBwnyMP8ijwWqAT3MAbECxgG1Ad4C4AIhngTQA4QF1QEIjQUZwC+3GKkCRakDmQOnBVCLApQCC4wFjAMCAqgDnAPLAeIBPvIC5QKaAQ0EgAKTASWHAZwBBNYDZJIB8gI86gOfAly3AU9DMqMCpwH3AWpT0QTDAQn6UoIaqQKFAu0LoQRnEqUB+gOKAcQD9gVrmgPOAq4ETB/aqAHOIYECZdMBlQOABc0FfKsEWfsB2wOvAQF3W0hWc5MBSER3lwKfAUCOAoMBXHxk3gEXPaoBzAKQARzEBPMDpgX7AYIB0AGQAUV+pwIwwQGqAkRKpgIpjAKiAawCcRefAS3jXa4NiwHJAUprnwE9L5UBmAHRAb0DgwKBA4oBlAHjAoQBN7EDsQKHAmpB6gGBAVBufm3aAUzOAoUDC4sBpgH3AhCdAaADcRCIAcoCkgLMAX85SrUBZ6cBVJUBWhIt6ALOAmZhVDo6SosB9gE/NIUB+gIc4AFvmAJWcRzkAxTNASl2lQGyAlOlAZcBJO5ugkKVAZMB7gFNNlSoApEBoQKDAdkBDCemAcUBL7MB9wHXARG4AfsBdc8B9wEkCoQBsQTmAf8BpAFz3gHpAj4TogGXAnJXHUBBrQJXDHfPAQwA3gWEBHKuBZ0DyAQs7gGPARHFAWIBKqEB9gEEYHMKsVPbNLEC7QHRBGBxkgGeAboFpAEYpgHBAVAu8ALxAX6HAQTziwK4Y6QEQb8BRaUDXATz7gGsWogBL90CoQGTAXJllcsBqldt3wFZiALZAWdygAH/AsABI15cMKcBJh5aswENc8IBNukBoQEeMYIBpwEDugFzbSn9BIYCogE6VyKvBwKVAUAqQvcCDCZShwMPO3GIAQFdYb8FjwG0AWSfAQJqwAHAAxzBATp8Qs0F7wFIO68CpwGUAVHvB5UEywf3AcgC1gGaAhMBZLgE8AELtgGOAY4BkwJnPTBUGpEBARtxmQKCAeMCUWRemwHqAV5Qe4kBiwIjnwKSAeACSK8CBtMBkAHgAroCuAVYb5oBeErrAlOtBSidAXSaARqBA0rWBboBpAEDTUVCG5YEFokCmAGqA2mfCoQDdGqWBDjMAugBkgMJYDCJARZQIIIFfLIBOU03zgEw2AR9jBGfAQDNDoADCMgCnwKIA7IBoAOTArwC6wJ43XSoRoAGNsYCtgOeAksCjQKiAbMBswJxLT6tArMBmwGLAtwBgQGfAhgZU+0DfQRkFaMCjQGdAZEBYlpiZ0Nu8QGxAf8BNqABhwGYAV6gAYsBLy7rAbEBQChgLTnIAY0BqQE4pgHfAcEBOPoBU17ZAVOoARpttQEYwgFNUWGtASR4iQHBARVnnQG9BKkCgwGHApoC3wZVuwJ9EXmoAcUBsAI8SFUBJtABzwHQAcUCMTd64QMLAFzPA1G6AS0/VYwBU0crmwFwCVfXASZ3boUDHLcBdzNAMZMBkQIxnwGTAkEaUr0C3QJ0xQOSBb8BGLcBqwH9BKoElQdZ3wWYAuEDJZMCqgKpA3DzAtAEVgsvapwBCqUCDYcCxAMy8gFdjgJuqgWaAQ2pARouiAGtAZwCggMvR5UBempjmwFCBVy0AW3EAZYrAABMbH3sBIcB9AQwzgbfAsAC7QFS4wLJAZ0CXFvaBeABJpwBlgMKA/EG1lRLF0pEdJUE1FCxASlBJEMDHBI7EGUVRzLeAVoiKhdMcxVSQmYihAEJDRoWCD4XPSgmhgE7CVNWGipUJGUAUSGrAQ4RHy0iBRpiZikoDC4yAjMWCBZRNQEkLCBLKSN9KQU2WBcCElhEZlstXyZQGhkKPEItHioiHxgaKloAMSYOIkIEAT6KAwwfPZsBRwkVJAU1L6gBGpwCExIbjwGlAaEBN1QILB2JAStVDsgCJ2JBVq0B5gFzGRNCUZsBFkoFcEUSIz0xLhM4II4BCU4hECEdW0cdCBdnFxwfXRPGARUBI1cxlQEhxQIcEg+LAREBGb8BGE8RN01lHmsTTTFrCJoBWowBhAHSAQSOAWoExwaoUx4BPyMnNAeFAsxeNBMxbwI2SRo6CicgBOMEnlw8DXUMFBgGgwmEWGkJIigjECwQRB8GyQmyVwg1KwkCIiUPEB4L1wmYW0U1GA1pNRcMLBYnEAYsPAUJFmwoCMsJ7FkAJV4PPyUHIDkAVzBQLgShC5BaGAkRE0EOEtsJwlRVBUdGPTc5Amk+ThwfFkgOQkDaARpSTx8jPAQWHycKDDdRKwTVAZpPIxM9EDIUCvxXiigShQF1FSahAWcXRYcC/wM+xQHwAdADCbYDjANm2jvKSYUBA5UBR78BEaMBZTYiCSBLMRRbMzKvAS5LHS0YjwETgQEoJB5bGKIBDyweawQ3ch43BzdDAgYYHx13D3OHAXUdEFs9IH8lbSw6DgEeXEwCUuoBBykYBzo9GgU+USwAXrsCaIsBEWslHSn9ATVRLosCHDMblQFcAiBQZDwFGRoAWJQCuAEVNBgQV1gJPEoDTDi6AgjyAR9wNWAabiNKKDIxogEUTCkIVFBI5AEAQDSEAgaEAW83ExJTqgELMh8UYyQhaghkJ6ABKH5hKhrsAl0GQVMvPiUpAR0rKAkYNSNLrwEFaTEEgjKYSBwJdRYJFgv8NMcB3wZNSLoDhgL0AWdUQPwB2gEn8AKMAVxxbIEDzwG1AiG8V8hA0AELC3iuAlg/QlgemAJxFKEB6gI9dN0BgAKjAbIE5QEJgwHTAis9nQG3A+kB0QFaG8wBkQa8Ao8FrwEHwgKNAT5CggFZGz1+KoABugFNpgFUswHSAaUBGxebAUd0xgJwZe5A8EDAAQ9AGKgBfQifAZIBGVRFLRgnRUkHMmsGWR4LL1NMJwM1LB0DHWEfIUBVDbUBHFEzHyaHASmhAQKNAlN1AnMqlQEzmwEgF0MULTMLMUMvEg9OTEYbMoMBQYkBMMkBf7MBG58CmAGNAQ4ld5cBFV0gMVCFARI3IwwYfQdwGC4owwEJCB4wBl1kHg4CMrsBPB5ILjteFi0GHS4yJCcOCCAhIiw0nQEPDmhwUmwMWhkYChcUHAYSG9IBBCsc0gEqkQEoCDikAxXUAXzCATamAgc0FBwFBRskH5YBCUhRShI6I4YCM9IBJqgBHRPiK8pBJlOsAT8TK50BDoUBFS830wF5Ci5sQIcBAw0YOiwAOjogBygxIrYBQDohJ/wR7DMAmQH1AZEBHysWhwE/TUsfX/ACjQFeK2hLKi1wAjKUAYIBHF4beBRyGx5KVN4BUB4FASEKFkAHKl+AAUQQJ4EBiQEWOVIzGE1Vb3FPDSs0QVAHAiMwGDBLCbQBlhEbd6gBiwIkpwR1J4MBmAEA/gN7iAIEUCG4nAHgH06ZAYwBADGRA+QBhgFwTX52hAER0gKTBHGdAvUCFK8BnQF67QLZAboBuwECDJwBuwEPqwHTBRJbdgR0owPQAr0BxQF3C3i5ASj3AowDaMADqgHgAV2EA7sB/AGKAZICrwKyA4IB9gEUuDPZDoUDrAGdAsADG/QCmgL6AU1MXIgBR9gBtAUM3AWZAwVZwgLtAVOTApYBvQExmwJWtwKSAVvpBPkB4QMaf/ICFPBpijp20AG3AfwBzgEOtAH2AdABNkY/S0N0JZsCES1z4gYNIqcBygEdPtUB2wIO1QKXARHyAYsBbrsCiwIFir0BrCM1gwF50gKkAsYCRD0KijiQOJYBPgRy9Ag+0wGRAT2FA8EGpQPNAVKeAaoCd1Ic8A6gShYJG1GAASksGhQPA0VDCghHJRhRCS0mRYUBGTJHIgcofWmRAQM5NgEyQQJbNyZcsgGwAZgCFhgKIQgiEgjoHbBaNRkUPZcBXxwgIyYGOlA2BOoZ+lcZBAI0jgGWAW3mEaBcMhUgSBc8MjZwMhREO25UDCI6jwFKHHIlPBZSKzokPnpQ6gECJCALOlUYpgGQAR5iEUS8ASQLJMQBcDVMDBDiAXZ4GzQwA0LqAiE2GDUMTD4tIpwBB9wBW6oBHZ4BUxsNCVM4BxE5Rj85QQAtXFfTAQ2LARgdM4cBJQgdJwwgJVU/TEWXAXWtA4kBOyMmAQcRORU5ECA1gwEbMi0zRxQlNQgNGxivAVIfPArOAZcBzQFdhAEFQSuFAluZAQGOAR01CxgrKU8SPSEtCidpqQGBAhEIE2knGDshGf8BAhBEY2xCBRskKAIEIls6iQGiAQUyMR4DLCMGE3wKz1SwCC/DBLcCDACDAZMBJIkCiAMesAFyIkS8AYoEDxWMNcwGYVuRBDWBAuYBjwI5pQbmBrYBvgKSARqsAbsBtAMd6AG+AeYBZf4BiAJFuAHiASoNpQKcAXEmqwLbAZsB1gL3AXDpARygNeQOvQGCAg6mAl8AgQEpRrcB/QGHAuUBZucBvQGzAx6rAbwBkQEZa5cCxQENFsgBgwK4BGca3AGkBNABJgLYBsgBAACQA8oSAHj7BOQBoQG/Ar0BrwHbBuUCowMI/HyqD/oC9wMtqwG3AVmrAaoBHY4CTJgCRBMG9gSWPj4RTU9JMEEGngFQA9oGoD5XLEwFBKIC6DwtAxokNAJG5QLqQ0whAycaDPwBUYYBAA4gggEfFDHwARNwEghh6QGBAdEBLT8vJBM5FbkB2QEaW1A7jwFXOW0SG7cBL115wwMLOyljESU5NRNRIENaIDYjD1tabRMFbmBcHQEtOER4a3hwHBAsGR4sIheGAZABaEEcDzaxAhkEKhsYcykHJCggGQQCRisJFCo9JAwmpAEuFCRwJIABKfIBFIoCLbgBFG4dBMEZrCxBSTFCngEwBbcVli0bBw4mQiQDLQaXFoIsOQ00GC5iHAYNYQWHGP4rB0MrCR0aGjQE7RvCLCE2DhAoFwnuxQGEO9wCqAHSAbcCKfcClwStAS+oAVyQAXW0AaQBIiDwLdUiggMpiAGLAwO7ApMBGE+9AboBZzJitAEFZckCoQPtA+UDnwPJA8UB2wQG+QObAf0BjgE5NXmwAmBCF5gB3wLwBFZicnHoAieSAVoA3gWiAeMBE7MByAEDkgKyAtwDT8oCqgMO8kDTAm2mAQDmBdABhALIBJoB4ATqBMABogIA6gLOA3IrlQJGCVkJzQSPCYUHhwYHvEzMEQDpAr8BoQKXBsYBjwLCAna0AeQB1QEYnCPWTFWHAU0HNSi/AQMfLUsdPw6nASsNKdcBBG0uK0Y2WnwKqAF4bhE6KEItBiM0ATwqdg1QFhboGdRIJwYRH3UhAkNJGQwzEwVZCCskJyOVAQAyGktMHCYxEEA0qgEXRCrWAQ4aJCYACIcQog31AbsCiwK2AVf2AawBqgHoARR0iQEDwQEnsCGGRpIBOVIiLBMrFyoxOS0JLSRBVjM1PS8HDEcVHasBDyZURxB1ZltV3wF8BhoyDDFCQg5bQC5oRQQcPDQCTyYMFitCigFAiAEFcksCN4wBPxsbJBUKlxOSF7IB4QOnCAkMoAG0BDShBCTDAeoBhALiAoACHqICaz6cUdgdywRTrQFTkQHRATsfHwAxQLsCIPUBFWMoLR8DhQFJP2XUAWtcZ54BXdgBzQF+WXQ5tgEOjgF34AFrYEsUR2oSHBdCiQOkBG8GQoIC4AEdigGGAY4BGiRCQiLLAcYBtgN+9AEj1AKrAYwE9wKkBCkwW5oBAkijAVgtIj2UAWcbBChJCSkZAgodnAH/AW4VEy00CQQpwgHlAfwDPRIQWosBgwGPAxj3mALca/oG+wFkQQ2RAaoBTTwomwGEAaYEH54DrQHXAjU4OcECJHJ9qwEnigFTmwEdxwNsgQGCAc8DBmlqUkrlAStCgwGBAVnwB5rMAYxCNVaCASImYACKATeaAV4cUEbaATsiFBBIMhZUggE+0gF0VCM8FC5LGOUBM4MBT68CAC0+DkAxNAA0RQaLAWRVA0kuiwEFWS4IUjEcBUhNTnP8AT8yBhpPPHEgNQ3vAVSLBDWzAWEDH3YLBHd5SbUB7QEmGREpoQEtc0HJAmSdARWJAUJXCKkClQGlAh99K6MDJH9CCTyJAQhnQIkCIIMCP5sBCskBTiOYAbUDUs0BSDE/d0UnTyZRMhUFLTE5fzWBAjRtEbUBFjMoE0TlAQgfJD0RNyIfH00B3QJ3USUCI2srtwEJJzNxFZ0BYAosYze9ARgvWIUBJElqdSytATPLAQIPLD8CDCxNFDkVBS1VI6kD9AOTApYBCxouACY6lwJFKyeZAS8TH2EaWSETNFBCXw95IiElM04lF7UBABROWY4Bbx3vAS6ZAS0JI5cER003fQj5A1WLAQ4xT24TOw0FH7ABN80BBzc5LEO/AVFWN9oBQR9bWR9nA0cia0cNGnEOZ0pnBk8nVSRnCZ8BV9EBVg9dU2SfAViZAQBFLq8BLW0yX1GhAS8jLYkBLyp3Dw9VDXtoNwNrgwERQS4rQUMHT1AjBjcoKbABBZ4BuwFPAQMdjgE/cScKJS8GqwFFIRQKJVWFAQ8MNz8GG3A/HmsmQCWnAd4B7wGNAX1DBJkBdN0BUAQ+nQEwExszGocBIwkkywFU6wEKuQE+YwghHfsBrgGdA6gBOiAdGFQbWBYHJEBYHg0UID4Ac0AbLpIBBAsepgEuDS7FASMBLhIwajjAAQokTBc2JwoeLCoCPSZUMAVC6wJeKRl9Yp8BJ2MoaQcjIhNkMSCpAQwRVDgUgwFwgwIFPzNHCiMqA1o7NCAkkAEVckIzNosBGBAsVSJBOhAcRR4kNiE0FDSHATiVASEnOscBEk+YAS8GJlhfNFZAN0YNcpABdBsWCjw2ESYgVgMoIswBB1kwgQEBVSYdIBoJBhgbDo0BG6YFhANGWLUCpAFsRAcgYzgYKmUwLiQrFCpAEwpMDAEWywHcAbgBnAGBAU6BARorPDxGRwyOAR42MngSIjCMARECMIgBD1oWAxzOAS0RF6UBBjod1gEJPUdsMLQDF/YCY4wBQeQBOTIBARJyP3YXIFcuCyFL2QFpoQIt8wRCiQEqQwsFFIMCJjskEA7NAQ7gAo8BOxWWARN0NxIjSUlOUR4tDyciF3oLjgFL2AElahwSHBUumQESd0wJHjQKEiTABHU8JkwCf3IEMswCaJIBUMwBE1QhFRlwFQAuTlYLNoEBPlqWAQUyrQFUgAQlngFlAhfnARF9RYQBK0I7eBHqASQqeMABFA8sUgW2BIYBUiVAGksapAJOigEBiQEPIg0pKSIlhQEhwAINDCJkKNYCA9ABRLIBGD41MxcBI34RJhgDMHYEWDSXAXiUATSQBT+OATekA0uSAUeaAR+AAXh3BFM2FTBNFG8WHxsTJho2PhQRFhpocxAeMCkEOCiOAlDgAYACpgMJhgIrL4cBiwFtjgE9GCUAYy0lGl8DowHKAWFZOw1RXyOTAXNfCSI3owEfQxA+Hs8CCCQpngEjogMdMhAULpICWDhSjAFIBTxFRiZCbBaMAhicAWUNiQF4KeYBBIkCIAk0GCREDkWAAckCRO0BHc0BFhYsPUyYAZwBlwGAAWEsdFKIAjoOUjU0dAEuKxw3XUMDHTIfKytaH5IFP2kQNzDjAjhPSKgBGIgBJYABDiEkeQTWATi8AQGMAjm0AUmiAgAYCTErgwElDzMUJSMpDCdKYlQCBD9FR1AZASZWDjAodW5QWAMcQSZtDG9E+wEsISwkMFM4IETuCUAcDfcBSwYVrAErmQE4zAJUxwFWcRBQGqYBEZ8COlIihAETejppDA4UhAEH9gNcnAZKgwIEUBjQAwhkC1UlvgEUExOwA0beASlBLRQAPhoDKssBRK4EBxAKlQEOIhwlKNQCepgCLJoDQ/MCOYYFIcsBU4YCAlwsygQDxAEvHROIAQAkMRsPeig6RzwGOUXbATZiNZoBF6EBVecEiwEFHcECX7kBDXU5YQPRAWlyDJoBPP4BBvAEcO8BDnYsggICPwsiG5YBF4IBCBwSExgmCU4zMyVCFQM7QyskIUYFVyRAMAQkQhhLHm4QgAIY7gQVYhVfAwUpiAI1rgQTKgYrFn4NXDA7MBQq4AEW1AE7ggEUCB80C2AsjgENkAJJYylUBS4fpQEhrAETGhcZLbUCQOwBgQE8IDIjew+4AWucAS0sDjQpbB7aAc4B0AFjygEHlgIu8gJhExReFE0KPixuBlYlmgEKNyoEJEcOpgEwyQEFByJcIqgCElUyIArACFkDEYkCCpEBGzwR2AMajwFHEwIsJl0SEx8UGYsBAQ0jKAmwARbuAWjAAyFoM9sBJd4CMXEtrgEeehFmNUEHlgEdpgU2sAQf8gFVFCc3VxQR2AEhGmU8JV9JMAReRgVefi7OARTUBSnQAS46HR49ygElPDm6AQhcPFNaUwpELgEyrgQ5IBrwAwnKBGXmAVEAjQanAl2ZARitAUhrBYwBCSQb5wEUrQI3rgIsOiUpF/oBJAhBNBtGDyYcXGcIITMTNiMKHholUh8QFR0NPi9ZWe0COAokPwALFygTkQSTAbEBE2E9NQwKH2UbARXjAn0zW0kUR0pNII8DJb8BbRkYKmT9AUsZM1MsUx8GEE8KSzERX+EBqQEjSVZHNC50H11tCFVcFxBbYx8pIFI6SQUjEQgbWSFHdU6VAWEtqQEEiwFFLVEmgQFXFqcBQTcYHB8XYU1xjQKnAS1SH+IBMUht0gMgrgE0fq4BdhokHT58BCwsegG6AWaAAXr8AswBQEDIAlofFlw+KRhSpgFOJHoTJhjDASrZAR09gwEwJSEZLRxdCcMCtQF3FSpOdQ1ougGXASFHKqUDMa0E8QIbO6QBDygRASGLAQZZG4EBGms3YxTFAR0pKOQBHLUBRK0BDSYOzQEqcRsaG08ICx8sAC0VXR6VARvBASZhOWMwzwIAgQIhbS9VRaEBRUNh/QFtqQLfAa0DzQFBNYABM74BCBeJARgdSAgUKhceahRBI2Idc0+MAQp0SAgbPzsoBDJCB1aEARVOEswCxQElNUMOVDEZT0gzFzNXO1GjARSPAR8hD70BNWuTAWmbAaUBMWeBAY8B6wKhApMBpwHfAXOpATGrASQCVlcpDiibAYUBWQYYGwOQSqp++AEr8wUDBMhOun6cAi+VBXXdAigL8mmQd4EKuQG1BKEB+wLvAdEDCmtUpATuAYkBIOYEkgHCDegBmgI7C7hWxnLeARXNAYEBE3nSA/EBjQYQQwycATSVAVCJAzLqApgCB+qWAdh+igJLlQERDkmVBS3VA0bwAoYBCM6YAaB9RhtJM8wDErUBb7IBQdsKbIADeAbgoAHqe11RlgI+tAJvuQltzAOGAgrq2gG+dpoBJ4YBZoYGeYsCYdUCggGkAY8BpQY9rQOGAfwBnAEEsOUB4nWkBinhAk3DBFYQiN8B/lRW6QOwApMFgwF6vQEJa6MCzAGTAh1BHWqLARxjmwEapAht0gEg1gGOARYnpgEEv5cC7G+UAkfzAy0AbgOCY4x+qQEYyAQWA6patn+WARnpBBUDwFXgftIEQdMFBAPokAHCfMECOqIEDwOU3gG8c4YCgQH3BSQN4CCwVkk7eAcKQB4E7AErMiUbPRIn+QQUNCIWOm4OEL40hEgsFrABLZoBgwHgAQ4lP7cBBks7SQKBAU09Az0eIEgJJtEBPOYBbieKLIJHbiuAASY+Hx1TZQ8KLCkLO+sBqwJWrQEfjwFDgwQgCRggGmtILiIrFFEhkQE6Ig4jFhwciwFAAThrSLABIrAB9gHkAXSgAh8+Kf4BNh4qUAw2E36jAVxHIkMhzwEE7RquM2QVQRMpFiXbDcRBZigcFwMpsgIaEDVCG48BZxiFASshGh0PK28bbHdDdy43HgJfWwZtUyGZARZPESZQDcwBKgUZFFENByouEi5CRUNBARR6apwBIH4PvgEZDDTyJMBQYoEBFw8WM5MCtwEUdekBTv8BAzspOwQCIkEuXSdRYLkBMA4mNwtrJBYlRRtVQCoeGxI1CcsBUAEXIQUqTlN0HjInOA4iYUY4QB1qQBEDJEcUjgNKSjSyAjqGAR8/DC49Pg98FpIFDXAxWN0BAkGPAVFeMRCcvQGMHeoBHzKLAuEB5wJM5QGaA0Ew/QGjAowCAI8BowGWAeMBGzyqAasBKD2aAngdLuADA6a3AZgNwAO+BByhARHyxAHIDnKdA027AWO+AUPLAhde5QFCGsgBa1Q3UZkBRoMBnQE4xAHuAZYBSoEB1ALAAQWWASCpbc8GxwSvATGNAqsB2QHOAZ0CL1OmARMoYcgCcBO5AtQBDLIBtQKRAfMEdIsBuwKRA80I6AW1BLIJ9QHyAuUBjgEnlgLMAYACH88BogJriAG6AqwE9gI+vAFJXlIQyAPVA4oDJK4BWX/fAQ3vWr8fKIUDpgMnVscC7AETZ+8DvQGvAcEEFMABjAOlBboCwwKyArIBhASWBEgJsO0B2wZiB0HfAcECnwGpA3aqAh40ZhJlkAEOEqTcAZ8OAZYKvgXzAYICxQEDc+wCgwE4d7MBITBtlgLNAsYD7QFpUf0DdNsCjgPbA3wHkwGXAgDoAZcBDvF4xA0iiQGLAZMBZ6YBhAEOiQKuAZECnQFajQGDATVNhgGJA1gu+gGiAqEBwAOYASP6d9w3OG1bSY0EEQijAooCtQGZAVsOnQGnBOUEpQIOqwG1AawCnwTDAxGDAW/nAvICtQdRNtABiAJUHGRrFADGAa0BPtEBhgKMBV2qA2B4lgLqA4gBLNgBmAE2SZAB6AEIcuIBVawBwgGEAdYENhH6UoIa3QHWA9gEyAGEAZADV84BNrYBaBglogF2FpIBxwHKAlvOAYMCiQLpAnkhCfMB0QPrAVOfAfwBnCDwa2MDLiFLPTYLNRfNAigbBQRBMy93HGsnKTdXJTZLwwFvDCO7ASMSQx1hpQGPAVYXA0f9ARN5TyM9LDkVUSY7G3GQAUkhOVMLPG0TQ28xMTUYOx9HoQEyJSoHSgUhIQ0GLzE1Qwk3HhQbqQKjAekBGRcaOQkOIHkYaUYSOGIbNBozCSkeDChaNM8BTS0MIlK4ASRhCFJKTCQCMyY2OBKpAR/HAY0BDFpgBk8SHTBmMGkJFVDiAhQ0JQAccBgxEhIaNTNxGCsf/QEMFTBEDFEsACLoAgGjAg4hEggadCzCARJtCyoo9AELGAgdEHAMkQIBKip+ImoBaC9bPmAkNyAsFHABBBlsIEAtlAEOBSCAASQlFDgUSwEhDRwNFw+tATNhKMgBjgHUAU5BCyYuhgEoRg9SMGMfORQcOlRCRAwxHPoBKLUBDQkoHCqWAR49GFwqhgIQwwEOaDx+KxQiVxAKImcTBBxCIGIDQRKQASY8RQkYGhIlLo4CFs8BFLABNj48UAwDIiQceB8xJNgBPglLQFBIGgRBLTdMKDIDKSISLGwDNhhsIyEwVyCIAhyGAU0GNoQBMEwqHxpkJMwBJWU1N0EKFaYCoAEsCyEjBjNQFCYuSgw9HkgcngEVCx1VHUoBD1OAAXq2ASlCChwflgEniwErpwIGpAEhEi9QAx4cJhtYDAoZGRd9FA0niwEZUzcXIGA6JSiVAk7zARtbLTtRAzmhAU/ZASxpH7UBDqMBbmcLACEDng2+YyMEaBAE0CTUbnk3XQVJHgP+J5RvcBOnAQED9CSebkUxRRAFxCWibiUHIR48BBgJBNYV1moyA7EBMQ4gBuIX3GsmHyMfqQESVhAwKgTyHtxtQBc9AyMmBLwgwm1JBjAWIgMGjB6+bUYJpQFXjwEEeiRcXAPGEa5lYQA4FgisG+BsdCcZJ+MBGSAOBixIBBkUDNAYkGtoPjYdcT/XAinmAVYeMhcKCBiCAS4/MRg5BP0N2G4dApgBOkgDBuIh6HqSBacBowNf9QIkkAFcmwJwBtQgsn2WAieQAVTGBm+JBY8BtQm+ARWeGu58mAfpAb8DR+kD5wKbBLoBxgROhQUaugVOjwEQQiDVBVPjAo4BzgEA7QEkaX7aBBThATmYAi2uAVauAp0BZZIBEcrIAaw82QSzAYUBUqwBcEsYJpABwQFy9gPQAvoBTRN4rgEK6AG6AXqFAbkBdQmpAbMD5wEbYRWiFbQVwgGxA68BgwHLA+MG+wFe8QLnA68CIBJFiQER2wKeA9cCBAyYBMoBlgIZogOaAeAB1gEsogKrAbIBQuYCaawBaIwDLxqiFbQV5QF5iwMwqwFn3we4AckB7wEJpQGdAYgBU185oAHdAUQqQM8B5AEOXNYBPrgDEogB9AEKgATCAkTKCagGwgOzAZgBTCinApwB6QFhrwWTA/kDBfeBAbYXbccGlQM2gQPwApgE8gIOwI4Cv0D6ASQdlQHRAsECcEvRARyfAW9bwQLPApcBiQSGAfgC+AKWBPQB9gGkA4YBMBTejgLJNtIBP1C9AqQBRw+QAYIB6QHoAUP+ATx9tQKlAQQvuwGxAqEChQFAaOwBlwKeAagBakLGAUOMAUQEuwOMBB2uCaZPRRIgPnUaIyZpABkVtwEkpAENNRokAi0oamQ6fjoEogFUvgEMTB8hfUMXPhUEHTslBCGdARUyRQ07NRcmGQTOBqZQQSNdCA8aA6oItlMbAE4KA5YG7FAaEUsMCNaJAcYrC58ClwENjwfoAZcEjgJw2gH4AVC8BukDEMQkxxv4Ah3LAoUBS1zBAz8A3wXFAQAAiQr3AlPPAagBeXXnAYwCpQHGB58EkAi0Ch3WA3sX8jD/ItQC5AMHjgX7A5IBI8YB0gTEAVhvlAEeGaUCzAH1AXy+A4kCsgIM3AKmBBHqBPoBFOkHjwHBAY0IiwWwAf0DB+sCmwS5AhTxAZsBAkC7A+w2VEUYnQIua0w9IRkCLcUCBx8vlQEbC2EqGQkVgwJhX2XNARsfMWMK4QF/UTkVuQJ7BVEvuwEifRsKMUtpQxVJ5wFvRz9hczlBkwJRWRdHwQMPDmByigFy8AElFxAiyAGwARaIAUyqAaYBYn7qAZgCUI4C1gFqkgEERC02DowBXIYBFGCUAYgBwgKQAW6iAVbKAYABFgY5fE/4AQBUKBo3DuMNnCscywKbBQAA+QPhAYEBGqkCkwYAG10UcMIDEKwBtgOkAuQB0AGaA4gEMA/+HYJEVEeUAT87EQQnGQk5GElbDDuzAYIBFhgRSE5GJAsPMCKaiQHoTIwH1AL8AjtIa6YEN7IBcFGWAdIB1gGEBZkBJJcBygFNqgUW/ALFAaQDI84F4gGaAzlCH9MBhQPABBaYAvkB6wMbgQbvAtECPmOJAWqDAbECuwG7COkBtwW8Af0HJM8BuAL9BrgBHpICiwHaAdUDtAETzCm0S7oBLLwCZwBdUisGPT4ZCDkqF+kBCAFRW0sCHTkNGx4i0AEhRFtIfaQBNoG3Aeoy4gMm4AWXApYHWv4EqQSCAZYB6gEG0gOZBYgDYYkBsQWAA+EFpAKBAcoEOp4BsgFOzAKEBXpIXbcBrQIV/wE1XtkBywHtAgIAcVMCwAHtAYECAGOvAqkD2gJKM7MBUMECmQHpCpgElwPKAjauAnPkAcMD6AOJAoQBFKABvwTyA7EBsAP3ApABTPcC1ASVBbYB2QP4AasBT2/BA4ADE9YBxQHQAVctlQLMAbgBCwSWAcMCigIWlxOSF8ED8gLVAhk7iQFi3ANb5AE8rgGPAbABFzsSaJQGABmqAuIBggEA+gOcBQAAggKEBskD4QIB2AHpDv8FJL8CaW1iGuURsBOxAeIDnAGmAW5hwAJqgAYj1wHqDuICAqIKpQeUAl8apwHCARoJ/wOHAfMBwQY5/wKnAY0BvQHNAR8TmwGrAWUtlwJlLy1q2QJv4QHKA70CbQm4nAGICroBJwx36AFwpgGdAUTvA6IBswKZAQuzA7gCFtq3AcIG+QIE6QGjBJUDFokDiwG/AcYBzgJZBNAB6AKaAcIBkgKAAWtMrAE6aRTQAZACvAICS0RIaGMddeACZccBSzp5D/Az8RVpVKgB+AExpAJQRIkB5gG2An1YtQJ3cyjvAYoCsQJ7vQPLAfYBNIICrQEGEbRNtROsAf8EK0FnWDuzBLMDiQqbA5UB1wFsmwGMBOQB7ANT+gNk6gGAAzy4AvoBA8oBrAFOUu4BDdghgkKIARZwQSg5DUtBK3kBUTOnAQgxSAx2IgIMKAjICahOECc6Fx1FbRISFBs4MDIXyiP4VBEoHD4xJokCKCWiAc4BRJgDHZABHi4pdhO6AVUZQUANtwFFPXUoDQ0XKx51GxMj8QEJJTgw8A6eL0wgQE4ViAEgLPYBkgEAmgGcAT/IAQr8AmdqvwGoA2OCAoMBdixQXiOsARQ6zgGGAXQgbgO0ATsEOSQXzAIzKDs7PxaBATNfOMsBAKsOxwEAAGO/DJYG3wKlAZMBcK0CRFueAesBLCk0F2xzpAEOJEosBjwbYCJcE4gCZcoBCP0R5gr2AbwCfAMo0QGwATQD6QHmAYUBEakCGMYp/la5AVZ1FC0qjwEdlwMezQFDA3KMAboBpAEelAF9SBeSATgLfMwBIuABY8oBA0gtJVcqADI7ClFxQ2kGF8qfAfwiwgGpAqgCL0Z9zwGPAfwBgQHCA4kEAqcC6wEPH2+jAThOpALRApQEgwESfXVvTu0BfTyKA50BEi++AcABxAGEAUc30AER8G7wPrQDcqcCkgE1U/EBVPgB+AGeA0kOdoIBMNgHW+ABjwGbBc8BdYUBpwIa3wHLAfMGDC50C+Qf9kJcVnZlSBMlT5sBIwsnGwARRlVCASoR/DTHAQjqAdABwALHAeoDggL+AZYBywGeA6MBmAIlgAKiAd4BObcB6QEE3wVupQGFAsUBpwGDA7sCwAEffFDuboJC+QPFAl909QEDKaIBYQISxgHtAZABxwQrrQWeA4MEcQDdBfMCzAHFAm8WxAGDAlLRAYICggIOaU5SWOQCBVUwPIIC+QIyhQOZAXsuRiidAbwBrwEGfYYBINoBiAG0AfwBXRmIAbAD4AH+AzH0AbsBEF7SAVWuA2bQAnecAip6fK8CesABUgx+zgEIrwE4Qi5tFDJQhAZAigbSAeACD0bbAYwEITt1rgXGAUdTlAKVAaoD8wOWAWiSAW36AjL2ApECogIggAGJAbkCiwE1iQLpAxplmwORBDF6IT61AnPBAdcBdtcHXIEBLw112QJSEvY3kjN0Q1oNhgPSATbTASoICBVBMY8DY8wBxQFBISNBjQEZkwGHAdUBICbWATyOARquAg3c4AH4RLYCKi2FAYoBNfMCZZEBrwGnBHCGAZUB3QFDI94BapABxAEDPKgDDfrMAcA0agA8jwGFAvMCEooBJWlXLlCcAj1GFF9xGSWGAeQBigEH+NEBxDVMV29xbTSlAZcBmQF2tgGYASDW3AHSQJYBgwPLAf8BEeUDZ2tlNQGWAcUBzwEXZGln4QEDM14KkQHlAaUBcWg6eocBHuUDWR9f9QEckAOyAtQEFLwB4gJgHFNPRknWAV6oAswCIuYCVHCSAUU/SlD8CuJHmgEBfmoIJ3BPOIIBLiVSChwZAkpECQQ+bA8yKLoBFCxLhgIjPzMyDxslTEsdAxEkUwC7AT8HKTo1NTEeY+gBgQFarwFqWX49xgEFM02aA6kBZlcNPz0IKUSJASwxB1GNAXZJDEttJw1NYV1DAA8wJBgWSjYSAiRn0gGTATIALiMoVQ0YGlMQPVZ/AKEC0gFrGg4YgwFWM7ABJyL/AVCZAWtlFR5OPwNTKAsiHkBHMGg+R0gMrBjcO1+XAShPJUl5Fi8ywwJsJy46SCIdTiBkKQ+GD/A/JEshLQ/bAWMOETc/BS04Gn4bEAxKN0gGNEYLhAFSEIA4nDQKXz87Ay9HGi1JAEMwDTEdDS1yFm2PA4EB2gI4QHS2AjwAA/A1rDEtSQkWCMY30DITtwFxFQ4uMh4xEhh8GA47owuKVkE/Rw0gFU0baj06AT44SEVeASEVQMkBVXMcE3ERDxLZAVNFDAAjsQEpawM0KmsRaDaTAQ1WQFkSdggbHjgeqgEaKRC5ASVcMiA4ShbnASgFHFAKIxpAEEEKCjAtDAYUrgIDDRZiOn0ITCoWNHgWFhsTHSQQBygsCg0MUhcRmEL+OdoDDH7lAbYBMa0B5wKOAckB/AFrPpsCrgHPAYkCEIkBuwHpAhKRBPoCxwTQAUv6AbwD1AE+hgMqnlSsOpAFsAGcBskCFtMBnQHnAlYnR0k0xwKoARceXcEB0QHSAYUCrgE9AcEBcB0dXYcCUzHNAdMGdkXgAXs6vwKJAdEBLOUDmALxAZ4D1QE+cV3TAdwD+wFsjQHKAa4B6ALzAYwBzQHGBHJOvAKzAe4CogFANz9trgFRKpkBmAO5AboEEBPilgGWCNQBA9IE2wRqDowDzwJfR+ABDi2tAbgBWzq3ApYBLIABkQE5nQTdATwHS9sEogTTBO4H2wSwBEW0AQXsvwG5DdEEEaABXNYCTXhoF5LDAcgB4wGJAccFBxmlAXqhAbYBbPICCp0D2wGuAvUD/wFJBoYBkQFyIJoBTxBNNyKPBK0BAwy8AqcBhgKqAuIFogFIugRf7AGoAQvipwGxCYYCmwHeAh9QatYCZV6RAZgCGSLDAbMK0gGTBLABpAG6ARmmqwGWA7AB6QGKA4wBlgMV6gGkBJwCHogBgQGPAQ3KAYMCNznuAdEB1QEYRfUC/wHJAQONArkCzwFFugF9K4cBaukBeyGEAZ0CDzfUAo8BXD/qAQnKxwGqAcABkAFVpwGAAWXJARBs7QGTAYIBM5QCetQBBt7KAb0EpAEzMJEBwQFqgwMhPH4YotwBiQQClQqrAfAB9QE/G8YBVgxzMjP8AdMBkgGVBeIBGZoBuQHJAR+aAZsBZNoCIixowQIbS4gBuQEclgLUAbwCSyy5AtQB0wGABPoCT8JqpCV6WsQDEqsCoASsAbYBpgINqATmBA2eAZgBUIcCwgEHpALeAh2iA8gB6gHvATLnAqUBBEbvAcYD5wG7AYkClASFAp4I4wEcugKEAQxG7QG6BAZJtgHWBLYCmgE1ggFSbIkBO0XQASUr2wG1ARzTAYMBxwGfBJ8BJFOdA4MB0gJ9iwFZeIQCkAKPBEYfuAGDAkY5hQGuAX25AX2MAUdCiwRRXmdfI5IBAmvZAXUVuQGrAm3VBP8EiQOpAVm1CLMBlQFeS8UBD7MBzQHBAaQBgQXoC4UBogULxgJkOnEJNmp9CB/dAbECP68CogKwAqAB+QEvowGQAUg4UKMYvme8AR5nN1QPGTNYBg4VHROqAQsjIS43Nw8lMUUCL0GRA23rAR8ZIYsBGbUCHjkaEBgvDVsoswIVCTJmB5IBRHUNHhAJGEgYZxNHNI0CCSkYrAMmGhiVAQaGATLTARrHASFzGHwCLTCgAQVrFD4GMxxGACESHg7KATUBIGMcXgx/Di4UXAHMAU8VCyoNCx85A2pZQkpGDRJcHg6QAUEWPmoUjgFZH1aWASdQMIQBAAkyOg40ARvKItJLlgFbrwFXvwH9AZ8BGX0M6QFPXwCBAS6dAWQvSCUASB4BTjAcMxqCAQgQPHovwAEEDiqoASxADUweIC7AAQQ2Jwv3gQG2F+0CL5MBsQHNARU7lwGVAVICYrcCaiyCAaACqAGiBBAFk3DoHgLPApkERqADJLsBgAIT816QCIEBlAEwlgGgAT5JbIwBygGuAuUBH8kBSmLWAYsBBMMBhQE/IZsBugKvA6UEb5cBhgI60gJZHgKOAQeNGqYT1ARAALkBhQKfAVucAVQyqwEjEocQog1VHWPIAvMBD6sBqQFPsAGPArQBSogBvgEuALoB1AM1iAFjzgJkkAKdBmkOALEBtQFJT+IBC4+QAd4WZLACggIAvwHuAVQBAHLuAgEP/wLKAR+7Ad8BuQGtAQSaIPw7Hj1RFio6BNIgijsUEyEJJygFsB/OPScGLT44AA8TDMwk8DwUHXofHlU4DQQZKwA/Sk0KT0hLDk4gA7wqtjcVGh4sA/QpijswE18CBeIo3DsnBBQWGyw+BQeiKbo9HENNCBYiJxMtFEIiBOAnvD4PITsIAB4FwCuSOBcGACpmNBtHDaIlxDdADAsTMBuUAgEMLWooHTuRAhFDLq0BFAM2IhpOkCmYQTQXCCc5HwQvLzHJATCLAi8WQUQRGiN5JDArAxtnOgAbMB81BhEuUSQEJjkRB1uUAa0BIw0CIC8KBRskGWMhmAJ1EnFvQFsdWldBFVUqVtkBV0Q5PUVuJTkdGB8sFD5vZDg+bhjCAUcFEjoQlwE+vQEXGyIdG1FoRAYCGkMDX0A7TDIFGhgNJEYcSmQNLnwEUjRkAS4MDB6AAihcBJIBPYYBDiwQCT4KDbARmAGpBB+rAoQBlwH9BIkC3QFCSERhlAKSAZgCP64EVvAOoEq9ATQbJasBBApuZqIBlQImTzoeRks6Mi4DGl90NhgOPDFGngEWAyI8JgMePRZAFCJEBD4dFCA2oAEIFCscAxAgIisYYnYDcj2fAUwNQjUGQDI5SL4BB1AlHSfkAREAJycTFg9gC+wBauQBPx47ThceaTc/YkUNISg3HTEYPSwPBEMlN1ksChudAmFNAzUpJRJUSRcfMDfkAX8ELTsBFyt5MSYrCSEeCwcjPyZfCgMT5QEtdyAzNSkuBrYV/FQAE0UFJxYEJDAgA5oWplQ3DRMyBvBDnkCBA1ID5AGtApgB8AizAcoB9QEF7xmeFaIEI8kERRJU+AEBFeIUsAMNtQHAARgyXXHbAXpJEYcCTXeXAoQBG2OnAQE2iQKVATHlA5oFeDAKigGCAR2HAUg2YN4CBQKEAgvoDvJCDocBR5UBSyoQFjUuECIZNDAyZBQKPmH0C65KNx9JBAYZa0lhkwEuAy4wRgMBLzIvLSVIQw0fWSFILx0/DCFUJ0AEHU23AXFZGY0BIEUqRQ2fASaBAUkpNSBh6wEPPzK9ATAZHYUBAJsCSAomSyI+Hi7IASIaIQMirAFqaS9eUTAiBhdyfyg1PAguIxgiFjoJlwESDiBDCAMYrwImSSxGGjEYRAJnHi4ihAIsbDswFloNEhhqCSUgAU43YHgAGDnEARF0HjkMDCbUATxEMhCAAaoBKjBFRgZ0XWALAjlKADYmCkeAATeSAQNkQZYCJWWhAQmrVdIDfvwBX4gCbqwBzAFDtAHXASI6JHPRAdMCA8iAAtEfqgSdA5cDzgEHnh+mXjYRLSE3AgsiIAkFIlHgJepmW1gALjpCRUASOjcIClQcDp0BVKkBHpMCaFoAACJoDKQBbbYBDWog2gErogFQBDowSmg2kAIc+gFNJidfORgfbxdKET0/LDuCARmCAU23AZsBzAHbAQIVSwsUCSk/LBMtI2YvFylkNwgfa0PuAWlGP0NRpQWDA/0BGQgqJSdTChAZNw2vBFcwJkEoDxtBCRhG4wEsD0oyfEVQEDovREpSJAITIJoBFg8aOirWAU7AAZgBkgEMDHyHASYHJgPqJsZlNQpUABaON8oIb+oB0wKCAtgBfiaGA+4CuANSsgLSARU+jAHMBJMBuALHAnOpAuABBA+fAeQB7QGgBskB3wTpBI8CC9MCrQHdATr/AaEBtQXKARXeKvJZsQEC6wFmvwEjKmBTD0MSMzwiGjEaDDiyATbUAQoOGKQCJdABBhwVjwFzDnE4RS8NCKwjzFuMASG9AS1JOSYsPRYUGhcWBugj9ltLGxkiRRB2HjQTDIg5pBZisATAAr4B7AHBBA5GiAKpAYQD/QKTAS+/A44D1QIFbVQ9iwEuzjmwIr8IAAUoJSndCQIAnAs3zAE0YBWCATxALhtmFpACL+wCbeYBViQoaBZHHVgIEBxYG0oQMicxHBclQickFgsSTCvWAQxqJowB7wKHAdcCwQGiAYcBmAIpQ2zTAYIBhQEAOTxVFmn2AbEDdmsvAwcbKKUBEM91FUUBSl09uwGrBPUChwG5AqECbJYB8gIVZld/gQFYBu4BfFwwogLsAX6kAtUBB5FwmBwq9ALAAi3EAtMBRU/TAwxRfbYB5S7IggG+BjvdCTfmCiTQBW+JDW3YDReNA+UBugWsAegMH6kItQGkARttI9sFL+gBpQGrA2d3vQHAAwLtARPUA4sB1QYvpgRvQrsBmwQL+AEJGlWwAUSOAX/jBAmIA1c1TdUCJfkEdJQBPasET64FNqIDYTGfAdMDuAGVAz/yAiQWTWMXiAWBAWdHkgEULr0BqwENC1CxAVH1AZoB+QNSnAJHoQQ3VB3ZAU+ABAetAVGKCBjVBp0Cgwd7jQJMIlntA7cC9wECMDunA21ejgGvARJSGZkBMUA7iQMddiutAju2AW+XAiPAASEOT6cBhQGbAR5sLzctzQEDngEdCI0BuQGLAq8BEKABa50BL2MUJkbnAQ18XIECByR4zQNZUi6vAnZcYqkCTmpydyvnAe4BggIooQIAvgJipwFkME/vAXN73gGiAlqjAj+nAXayA6YB3QORASZkzgEugwIWFVb+BBbxBAR2hAGMAyS5AxFEPv4CAQpqnAEImwEImAGkAckGhgGCBjvZAXqWAQGjAz6MAkrLAhM8LmVuJl1jVcUCEpYBogGXARKsAVS5ARxMQKEBLhlyxwEAwgFQzQOkAQpEuQeEAe0HM+cBPpICMt8EVNAHWucECbUFkAH2CsQBygK6AdkEJP4IqgEwfJoBIvoFb5EEfLAHSrABJRZlbIYBuAVPoQJsvgECpgiJAVCKAfUBOMYGAP0HKAWxUqRtpgFD8QJD6QFabnoDi0aggAHxA2jmAxcE3Sfobp0BXesCCFRUA50LjGEYDUUOBa0KnmEFGyMGFiFXRA7SE5ZXRT8mIz8TB0klCSlURwI9aIIBMCYzCjZGHkgLH5wP1lXVAQ4JaGEkBsoBZhUsMD4HCj4bBkM9Ow0nIEY6ogEMalKCASAhIxA/Ky8DS4IBIyMnVQUbQzcFGA9VNRArKy04DQbSEPJWIjknNX0WGSgAIAbgEeJVTA8GGT0JUxwEIgPiEMZVFRRCPgPOE/JVVQseHgTKF/xVURAGHFQTIbYdrk2FATENJUEjewklL1EoXwnVATI7T2MDrQKmATlCGCBTUCYXNipOBJ4CYhEaWCs0EAIYzAFPRgIdJ1Y/RhwVJmwjOAwNJboBLwmQNeY2Zw0TIIUBAiICDCqGAQe+AT57SQeOM/o2jAIjRQOXAU1hHhksAxoL73+YJJQDNe4InwTJBT1inAGxARh5pgHvBHwCXOEEoQGqAaIBKZwVkEeeAQcoJCwjbgELNEoaBz58KBIgqgKTAW4HbiQSaVApMwIJNR0LNyqpAQCxAShNCy8pYyIJUUgxKE/CAYUBTFcLDYkBWrUBGp8BggENEkYCYUIZYDssLwhZYy02A54azkNJCl4BA5IXpEZJGBoYA9IW5EUjMAQ0A8Ib6kIaDU8SBOgcwEIQGaUCdJYBFRC9DPAP2gJwHGdwMLoBkQGaAiZoUyb9AZEBtwJUqwLrAwzDA6sBEqoC5QGGAUiGA3AJCP+AAfwOSxkMkwKtA5oDD2tlQDnIAcYDBCiGMOUM8QI7Y5EBEIUEdGuUASYD/wGFAQiFA+wC4QE9mwPMAdECP2OIBvsCQGvDAd8CGeUBuAPLBhx8zAGyAlhGc4AC3gEuvgKyAsYCpAHCB2R+fC6uAYMB9AJBWHbSBmDYAakBqgIw9AHhASHHAWw9iQKJAke5A48B0wGIAYMGGLIRjwaWATI1igKoAQIcZJgCgwFOeBKIAnlKctwBMV6/ARcOtgGqBF9u7gL6AhKVAb0GsQLFAkXdAucBvQFFdL0Ba3lSmwFxKrdvxBKRAssBhwHJAnIPngGfA/gCD4wBpQGGAwxLzQJu2QFtfcQBnQJnmAHpA1EAgQGMAU+zAQ+CAeECceEEmQFcgAHgAa0BWokDI/MCtgOHBHbFAvYBhgPKA1c8HtoDaYIBjAGUASWGAXiNARmAAYACsAENigGuAcIBWEM0bqYBA8AC4AFaD48B2qgBziGFAl4YoAGrAnKLAqEBvQMJBIkCgQF4uQE3wwGGAUSiAYEBLgO6Af8BKTSMAqgBegHWAsUBugGTAhE8RmuKAYEBUZkBNo8EuwKfA3DJAcEBNZoBjQQjlQbkA7kBOdUD/AFJ9AGmAQMx6AKJAUYvpgHzAkJDqAGjAmKUATI3ygHPASohqAHyAc4BqAIZdoYBmgXMAQ1+fGI9tgJ5IpIEMmacA+oDGSr6AfABnAG4AQ4id9IDrwGQAd0BHZEC/ga3AdABtwL+ByO4BbsBvAjqAbICvAFphAFkigHSAj2CBvAC5gMQkQKGAocEOUlY5gHSAu4BPZYCcKoClgONAXy+AXCMBDaYA2X8AocF2AS7AVrpAd4FcLcC7wT7ASitAWE4owKRAacBfVwnbckCWxR3nQJC6QPnAu0E7QGEAYQBbR7GAcABVV65BOUC7wEJF40BgAJLRrMBpAKKAYADVUFxrwN9yQGNAtwBc3TBAsQBlwHlAgiIAQjeAbcBxwKjAfoCSXFNXAJnRyCnAasBN40BkwJZHjpZkwEpYBcAeeMCtwGRAq8C6QNXY3YGrQHzBLEBDdEBWw49igJTM4UBXliDbtUctgGoAVRr8gG5B64BI0XNAe8BjwEwuwOLAp8CI+EChwHBAYYB5QSNAc0BIKEBnQGbAUTTAq0B2wFTywRA5wKEASOzASmOAVtFmwK1AasDwQGdAVbnAaIBDEr/Ab4FQdMDX2PdAd0BanwZcIYBhwKBAWMsQGD0AR7vAQ5RaWkuakaxAR05aOQCGwNufTRyRbcBL7kCkAJaQKYBcyBaQUOBAYABngF0EXZXS0i4AXFg7gEdQWK5AQdoFiOgAZcCEN4ChgJVowGCAVIVlwEY2gGgAQZdRpABZnVUZP4CSBlRYGRSmwIvL5oBlgHeAlX4AqACwAOaAegDDeoFrgGIBHDIBwyda6FSA7cDiQUyvgIObVRCYAFlggJTswGGAZ4BXsEBCAl+FLwlvB4B8wXPASXbAaMEaBlm2wLZATedAq0CkwIlT7EB5wRpqwKyA84CQJ8B8gOXAvgClAP6A2KwBZsB6gEnqALIAVoU3iXGDYoFxwX1AiiVBHVXdccEyAG1AZsBBK0BjwMGVfcBoQLSAzmqAtABngLoBGpCqAHcAlKaArACpAEUngHbARXHAQvfxgGQT9gCP7gD8wLbAjIqZJEBM8kBXlQy2QJcTlqvARjiAZXLAapX5QKMAbsC7AKfA5QChwOxAccCoAL/AgcAzg78CMEBgQFWrAJyaiE5M54HrAHbBZECmgKKAcwEQOoBZj0+xAPtAeoBmgEsnQGIBFiUDJcC6QFz9AcioAORAWUh+AGJAYsBnAK6A5oB0QQ5Sjy2A0DOAqsBsgM/jgYOKzTsAVk+JK0CcPgBHMQBJTk1lgEqT5MBvgFjxwEIflUxQJwBQCeYAZIDeOUBJNYBiAHbBJIBhgFEhQE0FFbwApYB4gTpApcBDEQntQFJ7gMpowEhxgHLAcIBxgH4AVkqZV9FvgGZAc4CqgKkARR/2AH0BClLHZICO3M9jgEbgwI5/AG9ASNVgwOLAdMCbPgBiwG3BD6WAU+pApsBmwZ68AaVAdcBywGBAweZAW/BBHLWBKkByQJfVC15BwRLhwEmPBvxAtcCJ50CfpkBKli8AQGWAZkCSU+6AzzWB8MCPmfUBAFwuQTqAVslf5YBIJYBZ0N2TjZQU1rUAW3cAo0BhgGCA3z6AfIBR/wBwwKyAfQBkgI9ogFzAYYBlAF7kAH0BibKA4UChgMdJ7kBwwEJuAEVTnuhAWviAgMEc4cBM8wBdkRjiAKgAUhHaNABWA9NTroBYjUzjgKjAW0b3AFLhQFDvgEchQFbhAITa1PqAV/pASmwA8sBN48BrAEyQBlPSXRO9AJ51wS7AQ5LxgSyARKJAZACACKlAWcTggFFtwSxAbkC0QGDCgf5BJEDjQI0+AFHqQKDAuEE/QFGI7kE1wKVAwklmwHZBd8BW1zKAZ4CUeQCvwLuAc0G4ALzBC/rBIgBa34AS88rARWMAacBD1oQMVy9ARcPqgH1AUlVcO0BEswBbssBKRGMAdoBGT2cAdcB0QEK4AHfAXz4ATN3ds0BeZsBXo4BZp8BJq4B0AFhTwPLqwHyel43kwYHBsusAYR6qAEH+QEthgE93QIjiQJeCcW0AfB4mwErTFX/AVWXARoWUJUDvQHVBDb6BewBEZmpAex2sgRHeXmFCoUB8wIyngVwoQoI7ANSkwMHsgM0zQIM+AIq0QEapgEongnFAfMBsgGoAlQf97IBtnGiAlLoAjlRUc4CiAG4A40CZDS5AfwB4AIK1AFRzgHxARdn0AX5AfcDGz5digID3QFH7wV8sQSXAcUFJ4UBkAGzBCyJAX7aCDSnCUCdAUToBGjhBTZ8mgHoAmjYAzIIi7sB5nO+AxioA5EB0QvfA9kEsAGaA+YCswF0gAUoPsls3IEB+AyHAdcL0QGOBiivC5ECrAIJpQE9zQgx2gNbqQYGvgZHjQMp9gEjswRLX3PJBQ2sBlmvBIcB2QJuPDG7CwSoBIoB8QF4wgVR+gJ8wwNhiQFWigIyb0apBEWUAXb0ByqTBASmAQq3BKABD1K0CYEBSAy9BIIBygls8wIS7gJg8wy1AaUCFpoFaPMGYbUCMuAGTKcHM0cS3ANSrwYWsApEuwIw2AIuyAh33QRu5AU44wE0iAZPWA61AlADl5UBxnnWAxn1BAUFk5IBnnUFR78BBZ0DTtgCeA+fnAHGc8IEH4cCpQH6AjMNrQHVAgQYUcEBDcMFlgKEBB5ROo4BAtECOMgBB11ACdeEAfxlpAejAp0BQ8EDiAGhA8sBS3SZAhO6AWxY0gIN05gBvncljQFuQ4EBSaMEPLQCRtEFE+4CKOkBYEYigANpQi6NAkIHzaEB+HusBXXKAZEBzQg6YS7GAiy5A0odyY8B4n7eBL8B7AEoLzW8ASk/PcQDO4MEd1NADFuXAQgPTfMBVG5X/wIEpwScAb4EUPcFD30aigJA2QNQ9gMKqQMaqAEKS0aQAx+LAliWAxq7ASoQqZMBlnjYAR8/O9IGHakDD/IDmQHKCkzyA0uPAVPEARX7A1m7Ala1AU2HCxy7AtQC+QVQBKeWAdp6/gFZmwM1jQK8AQfJkQHwc7QEOeEC3wGhAwKGAT/JAlFXzgIGn5gB6GyyA6EBiQJJzwRysAJWB0oY72jKRocBcAGOAp0CTMUCtQP/BTWaCaIFlAW0Ab4BIUBt6QNpkAM7e3tiBzqjAb4FvQGLBZMB7QHNAYEBOgiKAaAErAGrAgFwYj8WHtNWxFBxKS47ywGbAoABZIgBGX9HtgEVF1WqAVqwASlhuQHYATCnAXkoSaABXCedAmcHAWZxNUBwQ1S/AsUBygGeAf8GBboBsgGnAQjsAVYrUOoBxAJppYcB+m7iAgQYePEBSMYCCpECiAGWAhDtAT6ABnaKArkBvQFbfBw/a9wBbPgBcRVe7AEhswFOsgIe7AJPqQF3ygJAuQFBZAU7W+IBbkFJgAQYWi+fAlmIAyzzAXt6Dh1JjgKMAbwCK7cCcbgDMIYBZ5sDMYIEMY8ET+gJwwKDAVO8Ai6kAU/5AS9wSYUBT58BKh23AeUCpgG+AXCTAj/nAX6xAR9qa5cCNpoDkwL+ARFIOWUd6gFzMVtpZminAVc59wXWAcoEqQJDQ+0H8AF/Rnog+QLIAZkCMrMDdYUCTKgBpgH4AnlFXMIDJq0BiAG4A9gBxQKiAscBStsCSbwBZqsFlgJDJ3grNzH/AyCSAUfLBz57VqsCK7cCogHQAwn9A1JDaogCogLkBUzLAssBWqsB8AFtBaN8inPSAx3gAXupBRePArYBFLANuAf0AZADpgE8fnl8hgHwAu4FrAF8Y74CUAvuAdkEzQI/vAKFA+EB0wJ+oQPIAc8BEO0BtwJglwcFOfoCiQEGDoCoAf4WBMcD0QKdAT6pAd0BGHtjpwEcC3hLL6UBjgSOAY4B3gIkggJlIHAquJwB4B+jA3GBAfUBsAKxA4kBkQK8AfsBXoMD0QHdAkDSAuUBygevAaYBD4kBcwyfAdEBB0yJAScIel9hSrYCbdgCFU1XXmYOrQFUvQGeAsIBvAEk7gKgASPIAaAE1AGEAbYBGytehAG4Ad4BuwESrQHrAa0EgAIqBLkBggEtP6UBzAGFAbgBOBC0AZYR6QUCDLsCWWCZAiWxAZABLpgCrAFmOMIBqgEFjgG+AYADqAGyAR+aAfUC9AFjEKkBIOIrykFfCTkiexk7LykCBkMrD4UBDZcBQLkCKxBQgwFyJBoJUDAINj5fQhNaPjZAHx8ZCheEBB+QAUSuASCsAlUXRUMCJykHV1E3W79o9AGaAmmYA6YCe0STAeQCggOJAfQCvgFGiAGEARsfbXh3V/cB4gGpAtwCogHoAR0AhAHYBEOsAqoDuAL1BJ8D+QOHASPiAnpi1wHaATpBuQGwAoADqgESjATbAQ2hAmKSAQhDogFWrAVfrgSZA4IDgwE2twSNBfUGeQo71QfxAtsGzwG9AYcEFbEGzQNCLU/TBIcFwQWkAs4CjwFSBI8BoQPVBDDIAX2IAe8C8gFPLaUBwgGbAQ/4Ao4D+gLYASKyAUOCAXkATLIC6wEUS8ACtQM8G84DfrICswHEAQq+Ae0CAkHwA/8G6gJRxgODBZcCkwMUFLoCxwJvJ2KlARQwVM0BngKsAdoBMo4CogO+AaYBGXLuBIEB4gK0ARCLAVAAggHqA1IFxU0t+AENV9kBzwJPG7ACEbwn5Ru2Ad0CsgLFAT7LAY4Cf8UDlQLJAqkDyQNUowK1AscBBBS0AaEB5AEArATGAQAA4AXCA0BMWxWeHpBGLWdcP0ENLklpDRAvIwxRSxZBFQ+pAUwMDktYwQGGASdQRzIQVl4lMCpODBjNbK0bhgHqAXOMAZIB9ASxAbYCwAEfhAWYAlLFA4AH6QJC7wPuAgEJvQG0AcMBdYMDxwGsAZUER7EBgwT9AShRnwE3eMECVqkC2QHRAe4DOsoBBZaPAbArVLEByQMhywFg+AHiAQjEAtwJA7YEoQHMApQDzgKeAYcBLtkB0wG3AguXBAWniwHqG84BbCPXAnOTAUUAFs4GplCgARAkJXwdJTl4Lxg3e08QST0HfzgJSDUlTwIEOF8Mc15FBS9GpgE4EBleBzbQMbRRhwEDPyMtOxQvERFLKqEBEzEySSdtJF8ZbzaNAiKdAglLNzUKExcIaF0ylAFgV+oBqAEJ5AFQChkwACciPna4AUY/DhpCXCBqBWxGhgEpdgAUM5YBIogBNxMzIjMjNUYdDxtCOVYhDyuMARc0NXFBjwEWHyM8MwRZGJKLAcIiQbQDiwFIugF+rQF+RIgB+gFHILcBlARNiQL3AVyHAX6MAUzZA1MKFnFbuAJLamk3RcYBSd8CL4ABU4sBEWYZbw+uTIg8rQFSQG4/OK0CmQEBggGzAVRMMr8B1AGyAicToAGQAokBrgF21gKtAqMBESfyDu5JFCgVCi4MVjs0Nngf5gEuBBRgCUAlJ4gBcCgYLC4HEi4wIYABADxQ+gI7AT04Sw87gQEHNBkvGwRLUyMPH9UBDUMpnQM2QTYEHLkBEz0pcyorGW0qWNzfAdUSdN8DjgEYpAGNAdoBpwbcA4UCvAGtA7gBDizZAdAD8wNcnQSHAacEyQKtA48ClQaZA0/LAp8BJFO3AbYBlwETIliNArcBpwNcxwLeAQmwAZcBngE+KNsBLUJ2U6oBT8EBoQET0gHMAh3IAakD1wObAt4D6QTSAZMInwHPAo8BkQGzAdsFCY0D1wG5BJ4BA5QBigFCBKwC9wPOCIQBP020AZoBiQGfAfICeIAEGHeCBO4C2gbSAY4CqgIRwgGOAYwBdtcBCoQC6AEjQbYBfAorOGgINqwBTi0GZpoCCZQBjwEZc2Zw0gFJMZYB+AGIA6IDPpUBvAHmBMkBsgFIIHVcXFJNywG9AV/DAvgF4QP8ATm0AbYCOOgFmgHIAgnQ4gHdP4ACSfwCPi/NA4cBSlWjAaUBDP0BsAMJkAEI+kWEPtsBVi3EAbgCJMAB0wFLMbQBUwKBAUWBWpUvtwG1BpAC0wEpa4IB0wGhAqcCvQZHDaEDlQQQEIECckF8QCR1jQIGggE7uQF3TZ8CgwIxgwGdAaQBvwG6AR1LhQFUFcsCyQFXzQHVAQNwH9EBmwLYAZEBywVGSYACoQELVegBwgGeAbYBrANGnAKNAVy0ASqDASQO5AFPMizMA2reAmxEQeACngGcAR+iAY4BzgGLAcQEjgHkASTiAowCoAIl1APmAXgi8gHCAcwBwgJVOHdSoAHYAQbqAt8CpgW5Ar8BiwPCBBOwAZgBKtYBkgERCqEC+QLXAQSha9lVBLgDjAKXAqYDfRS6Jf0QAacDiwMBDIsFjAKTAo0ES9UDfLMKHqIB+gXSAeYBMvgBqQGQA0yIAdcByAO6BibmAbcD4AIabMQB/AI/WvkFRLQN3DlJUxwdE3EcdxtdkwGBAQExLm9MKSxnjgFdYO8CKRVkuwEWlQIhWxqLAVtfdKMBNJMB+gE3XJ0BgQeRBMcClQKDBF0dHB40GViTAmBzYgM47QjkBb8G8gMAmAJSOuIBgAFkCSAyzgEcYGaEAmIKFikaDGKWARwgMMYCCAEuIhpLPi1sF54CU0ZuEPgBiAFMBUhCvgFIigIQ7gE8xAEAbDHuAVhYIT4KBxiOAS0VnB62QQs8VGASITYOXEsFswEsQywFFDdJY0UbDiMhHSkMHUJpShwAFzIwxAEAHhz4Z646rAQtvAKMAowBbRLxAdYCmAGuAi3bBd0BTrsBceEB5wEHSo8BlwE1K9cB6QOHAYEBmwKfA1mLBV7CAdIBHV6nARgzuAJIWlV0mgGyAp4CR+wC2AE+ngE=";function I4(){const n=atob(B4),t=[];let e=0;function i(){let o=0,r=0,a;do a=n.charCodeAt(e++),o|=(a&127)<<r,r+=7;while(a>=128);return o}function s(){const o=i();return o>>1^-(o&1)}for(;e<n.length;){const o=i(),r=[];let a=0,l=0;for(let c=0;c<o;c++)r.push([(a+=s())*.01,(l+=s())*.01]);t.push(r)}return t}const{sin:pe,cos:un,PI:_n,pow:P4,abs:D4,max:Ah}=Math,Vo=2*_n,qs=_n/180,La=4,Cc=La*qs,Sa=Pn.lerp,Rn=(n,t,e)=>Pn.smoothstep(n,t,e),Ve=(n=0,t=0,e=0)=>new L(n,t,e);function _r(n,t){const e=(n-2.1)*qs,i=t*qs,s=46.5*qs;return new gt(pe(e)*un(i)/qs,(pe(i)*un(s)-un(e)*un(i)*pe(s))/qs)}function Uf(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new ro(i);return s.colorSpace=mn,s.anisotropy=4,s}const Dd=[[2.35,48.85],[4.83,45.76],[-.58,44.84],[-1.55,47.22],[5.37,43.3],[1.44,43.61],[7.75,48.58],[3.07,50.63],[7.26,43.71],[4.9,44.93],[.1,49.5],[-4.5,48.38],[3.08,45.78],[4.35,50.85],[4.89,52.37],[13.4,52.52],[7.1,50.74],[9.99,53.55],[8.7,50.1],[12.56,55.68],[-.12,51.5],[-1.89,52.48],[-2.24,53.48],[-6.26,53.35],[-4.26,55.86],[-3.7,40.42],[2.17,41.39],[-9.14,38.72],[-5.98,37.39],[-.37,39.47],[12.5,41.9],[14.27,40.85],[9.19,45.46],[7.68,45.07],[12.32,45.44],[8.54,47.37],[11.58,48.14],[16.37,48.21],[19,47.49],[21,52],[14.4,50],[30.5,50.4],[37.6,55.75],[30.3,59.9],[18,59.33],[24.93,60.17],[10.75,59.91],[26.1,44.4],[23.74,37.98],[28.97,41],[32.85,39.93],[31.25,30.05],[10.17,36.8],[3.05,36.75],[-7.6,33.6],[-74,40.7],[-71,42.4],[-77,38.9],[-79.33,43.65],[-87.6,41.88],[-84.4,33.75],[-80.2,25.75]];function U4(n,t){return Uf(3072,1536,(e,i,s)=>{const o=i/360,r=c=>{e.beginPath();for(const[f,d]of c)e.lineTo((180+f)*o,(90-d)*o);e.closePath()},a=e.createLinearGradient(0,0,0,s);for(const[c,f]of[[0,"#83e2f6"],[.11,"#12658b"],[.37,"#053577"],[.57,"#0b5b95"],[1,"#06447e"]])a.addColorStop(c,f);e.fillStyle=a,e.fillRect(0,0,i,s);const l=e.createLinearGradient(0,0,0,s);for(const[c,f]of[[0,"#ddeeff"],[.13,"#6da1ae"],[.22,"#137069"],[.29,"#479874"],[.34,"#c38657"],[.41,"#f8bc6f"],[.5,"#207366"],[.61,"#64452a"],[1,"#477773"]])l.addColorStop(c,f);e.strokeStyle="#68deed",e.lineWidth=2;for(const c of n)r(c),e.stroke();e.fillStyle=l;for(const c of n)r(c),e.fill();e.strokeStyle="#21385c99",e.lineWidth=.85;for(const c of n)r(c),e.stroke();for(let c=0;c<1e4;c++)e.fillStyle=c%2?"#ffffff0d":"#00144013",e.beginPath(),e.ellipse(t()*i,t()*s,t()*8+1,t()*5,t(),0,Vo),e.fill();for(const[c,f]of Dd){const d=(c+180)*o,h=(90-f)*o,u=e.createRadialGradient(d,h,0,d,h,15);u.addColorStop(0,"#ffb93dca"),u.addColorStop(.4,"#ffb25750"),u.addColorStop(1,"#ffa40000"),e.fillStyle=u,e.fillRect(d-15,h-15,30,30);for(let m=0;m<110;m++){const x=t()*Vo,g=P4(t(),2)*20;e.fillStyle=m%2?"#ffcd72":"#fffbd9",e.fillRect(d+g*un(x),h+g*.78*pe(x),.5+t(),.52+t())}}e.fillStyle="#061127",e.lineJoin="round";for(const c of n.slice(0,2))r(c),e.shadowColor="#ff8400",e.shadowBlur=6,e.strokeStyle="#ffab36",e.lineWidth=3.25,e.stroke(),e.shadowBlur=0,e.strokeStyle="#ffe2a2",e.lineWidth=1.6,e.stroke(),e.fill()})}function L4(n,t,e){const i=new Ne;n.add(i);const s=new Ze(La,164,116,-_n/2),o=new Wn({uniforms:{uMap:{value:U4(t,e)},uTime:{value:0}},vertexShader:`
      varying vec3 vNormalEye,vEye;
      varying vec2 coord;
      void main(){
        coord=uv;
        vNormalEye=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vEye=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 vNormalEye,vEye;
      varying vec2 coord;
      uniform sampler2D uMap;
      uniform float uTime;
      float rnd(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1027,.0978));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),u=fract(p);
        u=u*u*(3.-2.*u);
        return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),u.x),mix(rnd(i+vec2(0.,1.)),rnd(i+1.),u.x),u.y);
      }
      float vapour(vec2 p){
        float c=0.,a=.55;
        for(int i=0;i<5;i++){
          c+=noise(p)*a;
          p=mat2(1.71,1.08,-1.08,1.71)*p;
          a*=.5;
        }
        return c;
      }
      void main(){
        vec3 n=normalize(vNormalEye),v=normalize(vEye);
        vec3 k=normalize(vec3(-.92,.52,.34));
        float sun=smoothstep(-.4,.85,dot(k,n));
        vec3 base=texture2D(uMap,coord).rgb;
        vec2 q=coord*vec2(54.,60.);
        q.x-=uTime*.034;
        float mist=vapour(q*.48);
        float cloud=smoothstep(.57,.85,vapour(q+mist*3.1))*smoothstep(.16,.27,length(base));
        vec3 col=base*mix(vec3(.09,.17,.34),vec3(.84,.99,1.24),sun);
        col+=vec3(1.,.51,.12)*smoothstep(.49,1.,base.r)*2.1*(1.-sun*.63);
        col=mix(col,vec3(.22,.37,.57)+sun*.57,cloud*.83);
        col=mix(col,vec3(.54,.79,.96)*(.73+.47*sun),smoothstep(.926,.985,coord.y));
        float rim=1.-clamp(dot(n,v),0.,1.);
        col+=vec3(.05,.46,1.)*pow(rim,2.4)*1.78;
        col+=vec3(.18,.48,.9)*pow(rim,8.)*2.;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new ue(s,o);r.rotation.set(46.5*qs,-2.1*qs,0),i.add(r);const a=new ue(new Ze(La*1.065,116,82),new Wn({side:Un,blending:is,transparent:!0,depthWrite:!1,vertexShader:`
      varying float ff;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        ff=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying float ff;
      void main(){
        gl_FragColor=vec4(.08,.51,1.2,.53*smoothstep(.01,.39,ff));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return i.add(a),(l,c)=>{o.uniforms.uTime.value=l,i.rotation.y=.33*c,i.rotation.z=.085*c}}function vh(n,t){const e=new Ne,i=n.map(u=>_r(...u)),s=new co(i);s.closePath();const o=new lo(s,{depth:.483,bevelThickness:.023,bevelSize:.014,bevelSegments:2});o.translate(0,0,.023);const r=new ue(o,new We({color:11553560,roughness:.62}));e.add(r);const a=new ll(s),l=a.attributes.uv,c=a.attributes.position;for(let u=0;u<l.count;u++)l.setXY(u,c.getX(u)/11+.5,c.getY(u)/11+.5);const f=Uf(t?128:768,t?128:768,(u,m,x)=>{const g=["#0953bf","#fff0cd","#e31832"];for(let A=0;A<3;A++)u.fillStyle=g[A],u.fillRect((A-1)*m*.276+m*.362,0,m*.277,x);u.fillStyle=g[0],u.fillRect(0,0,m*.37,x),u.fillStyle=g[2],u.fillRect(m*.64,0,m,x),u.fillStyle="#ffffff2a";for(let A=0;A<x;A+=17)for(let _=0;_<m;_+=17)u.beginPath(),u.arc(_+5*pe(A),A,1.8,0,Vo),u.fill();for(const A of[.37,.64])u.fillStyle="#ffba34",u.fillRect(m*A-1.6,0,3.2,x);if(!t){u.save(),u.lineJoin="round",u.lineCap="round";for(const A of[[[0,49.5],[1,49.32],[1.56,48.94],[2.35,48.85],[2.92,48.49],[3.22,48.56],[4.12,48.31],[4.42,47.87]],[[-2.27,47.28],[-1.54,47.22],[-.65,47.43],[.06,47.22],[.68,47.38],[1.91,47.9],[2.76,47.72],[3.16,46.94],[4.02,46],[4.27,45.1]],[[-1.11,45.6],[-.57,44.84],[-.12,44.57],[.65,44.2],[1.44,43.61],[.81,43.06]],[[5.99,46.25],[5.69,45.76],[4.86,45.75],[4.89,44.91],[4.72,44.45],[4.9,43.98],[4.63,43.5]]]){u.beginPath();for(const _ of A){const v=_r(..._);u.lineTo((.5+v.x/11)*m,(.5-v.y/11)*x)}u.strokeStyle="#72463151",u.lineWidth=7,u.stroke(),u.strokeStyle="#85ddff",u.lineWidth=4,u.stroke(),u.strokeStyle="#edfaff",u.lineWidth=1.5,u.stroke()}u.restore()}const p=u.createLinearGradient(0,0,m,x);p.addColorStop(0,"#fffada88"),p.addColorStop(.75,"#020a1a0a"),p.addColorStop(1,"#15002140"),u.fillStyle=p,u.fillRect(0,0,m,x)}),d=new ue(a,new We({map:f,roughness:.42}));d.name="icing",d.position.z=.532,e.add(d);function h(u,m,x,g){const p=i.map(v=>Ve(v.x,v.y,u)),A=new ao(p,!0),_=new ue(new Yo(A,i.length*3,m,9,!0),new We({color:x,emissive:x,emissiveIntensity:g,metalness:.27,roughness:.37}));e.add(_)}return h(.05,.062,16759608,.45),h(.288,.038,16773283,.24),h(.525,t?.047:.079,16760102,.78),e}function F4(n){const t=[[[[25,5],[6,4],[-6,5],[-9,17],[-3,26],[-7,38],[-4,45],[2,50],[12,44],[14,35],[21,27],[50,10]],[[-17,-30],[-30,-38],[-37,-35],[-44,-22],[-50,17],[-46,23],[-43,26],[-25,21],[-18,15],[-11,12],[-15,5],[-13,-24]],[[41,-49],[32,-50],[28,-49],[27,-39],[33,-32],[38,-31],[44,-38],[45,-44]]],[[[44,-35],[42,-48],[36,-50],[28,-39],[-9,-41],[-15,-31],[-15,-27],[3,-11],[-18,-7],[-26,0],[-44,34],[-42,44],[-35,49],[-23,50],[-1,39],[16,23],[21,23],[23,19],[20,8],[30,-1],[34,-8]]],[[[-40,-44],[-38,-44],[-31,-34],[-28,-26],[-25,-16],[-23,-10],[-26,-7],[-31,-1],[-34,6],[-35,11],[-35,17],[-37,24],[-36,29],[-28,38],[-21,50],[-4,43],[19,29],[22,22],[31,19],[31,12],[33,13],[36,19],[40,8],[40,3],[36,-1],[33,-5],[31,-8],[25,-19],[21,-23],[20,-29],[16,-38],[12,-43],[6,-48],[1,-48],[-3,-47],[-6,-44],[-12,-46],[-17,-44],[-19,-45],[-26,-49],[-30,-49],[-38,-47]]],[[[43,-37],[20,-42],[4,-40],[-29,-26],[-37,-17],[-50,10],[-47,19],[-37,35],[-14,42],[10,39],[21,35],[34,16],[50,-4],[47,-27]]],[[[14,-48],[-5,-50],[-14,-42],[-19,-23],[-13,-5],[-12,10],[-27,35],[-12,50],[1,33],[8,32],[27,20],[22,-2],[23,-9],[14,-30]]]],e=new We({color:14057767,emissive:16753455,emissiveIntensity:.31}),i=[],s=[2653408,16775383,15344438,16773841,2596607].map(o=>new We({color:o,roughness:.4}));for(const[o,r]of t.entries()){const a=r.map(f=>{const d=new co(f.map(([h,u])=>new gt(h*.01,u*.01)));return d.closePath(),d}),l=new ue(new lo(a,{depth:.193,bevelSize:.036,bevelThickness:.04,bevelSegments:2}),e),c=new ue(new ll(a),s[o]);c.position.z=.234,l.add(c),n.add(l),i.push(l)}return o=>{const r=Rn(o,3.55,4.62);for(const[a,l]of i.entries()){l.visible=r>0;const c=.4*a+o*2.7;l.rotation.set(-.31+.18*pe(c),.31*un(c),.17*pe(c)),l.position.set(-4.52+.049*a*a+.099*un(c),.155-.934*a+.08*pe(c),.13+.44*r),l.scale.setScalar(.66*r)}}}function N4(n,t){const e=new Pi,i=new so(1,1,9),s=new Ze(1,12,8),o=new so(1,1,11,3).rotateX(_n/2),r=o.attributes.position;for(let D=0;D<r.count;D++){const P=r.getX(D),H=r.getY(D),G=r.getZ(D),U=1+.22*pe(P*11+H*15+G*2);r.setXYZ(D,P*U+.14*G,H*U-.17*G,G)}o.computeVertexNormals();const a=new sn(.41,1,1,4,1).rotateY(_n/4).rotateX(_n/2);i.rotateX(_n/2);const l=new ze,c=new Zt,f=Ve(0,0,1),d=Ve(),h=n.getObjectByName("icing").material.map.image,u=h.getContext("2d");u.translate(h.width/2,h.height/2),u.scale(h.width/11,-h.height/11);const m=(D,P,H,G=.53)=>{const U=u.createRadialGradient(D,P,0,D,P,H);U.addColorStop(0,"rgba(39,7,23,"+G+")"),U.addColorStop(1,"rgba(39,7,23,0)"),u.fillStyle=U,u.fillRect(D-H,P-H,H*2,H*2)},x=new Map;function g(D,P,H,G,U,N,J=0,tt=!1){!tt&&H.z-N/2<=.55&&m(H.x+.036,H.y-.025,G*1.52);const at=D.uuid+tt;x.has(at)||x.set(at,{g:D,bright:tt,items:[]}),l.position.copy(H),l.scale.set(G,U,N),typeof J=="number"?l.rotation.set(0,0,J):l.quaternion.setFromUnitVectors(f,J),l.updateMatrix(),x.get(at).items.push([l.matrix.clone(),P])}const p=(D,P,H,G)=>{d.subVectors(P,D);const U=d.length();g(e,G,D.clone().lerp(P,.5),H,H,U+.006,d.normalize())},A=(D,P)=>Ve(D.x,D.y,P),_=_r(2.35,48.85),v=(D,P,H)=>Ve(_.x+D,_.y+P,.545+H),M=[[0,.56],[.46,.36],[.81,.22],[1.04,.135],[1.88,.059],[2.23,.047]],y=15109160,w=5973275,S=16766057;m(_.x,_.y,.94,.33);for(const D of[-1,1])for(const P of[-1,1])g(e,w,v(D*.56,P*.56,.037),.15,.15,.074),m(_.x+D*.56,_.y+P*.56,.21);for(const D of[-1,1])for(const P of[-1,1])for(let H=1;H<M.length;H++){const[G,U]=M[H-1],[N,J]=M[H],tt=v(D*U,P*U,G),at=v(D*J,P*J,N);if(p(tt,at,.057,H%2?w:y),p(v(D*U*.91,P*U*.91,G),v(D*J*.91,P*J*.91,N),.024,S),H<4)for(let _t=0;_t<4;_t++){const Ft=_t*.25,Ot=Ft+.25,j=tt.clone().lerp(at,Ft),st=tt.clone().lerp(at,Ot);_t%2===0?j.x-=D*.091:st.x-=D*.091,p(j,st,.016,y)}if(H>1){const _t=v(-D*U,P*U,G),Ft=v(-D*J,P*J,N);p(tt,Ft,.021,y),p(_t,at,.022,w),p(tt,_t,.027,w),p(tt,v(D*U,-P*U,G),.028,w),p(tt,v(D*J,-P*J,N),.018,y)}for(let _t=0;_t<3;_t++)g(s,16767603,tt.clone().lerp(at,_t/3),.019,.019,.019,0,!0)}for(const D of[-1,1])for(let P=0;P<7;P++){const H=P/7,G=(P+1)/7,U=1.04+H*.84,N=1.04+G*.84,J=Sa(.135,.059,H),tt=Sa(.135,.059,G);for(const at of[-1,1])p(v(J*at,J*D,U),v(-tt*at,tt*D,N),.012,w),p(v(J*D,J*at,U),v(tt*D,-tt*at,N),.012,y)}for(const[D,P]of[[.46,.43],[.81,.272],[2.02,.133]]){g(e,w,v(0,0,D),2*P,2*P,.081),g(e,S,v(0,0,D+.042),2*P+.012,2*P+.012,.021,0,!0);for(const H of[-1,1]){const G=D>2?3:7;for(const U of[.085,.124])g(e,w,v(0,H*P,D+U),2*P,.012,.014),g(e,w,v(H*P,0,D+U),.012,2*P,.014);for(let U=0;U<G;U++){const N=(U*2/G-1)*P;g(e,y,v(N,H*P,D+.094),.015,.016,.085),g(e,y,v(H*P,N,D+.094),.015,.016,.085)}}}for(const D of[0,1,2,3]){let P;for(let H=0;H<=35;H++){const G=H/35*_n,U=(D<2?-1:1)*(.546-.191*pe(G)),N=D%2?v(U,.535*un(G),.04+.391*pe(G)):v(.535*un(G),U,.04+.391*pe(G));if(P&&p(P,N,.059,w),H%2&&H>5&&H<30){const J=D%2?v(U,.535*un(G),.44):v(.535*un(G),U,.44);p(N,J,.017,y)}P=N}}p(v(0,0,2),v(0,0,2.48),.032,y),g(s,16771469,v(0,0,2.48),.077,.077,.077,0,!0);const b=new ni(.479,.22,24,7),E=b.attributes.position,B=[],O=E.array.slice();E.setUsage(Fh);for(let D=0;D<E.count;D++){const P=(E.getX(D)+.2395)/.479;c.setHex(P<.334?1394927:P<.667?16777191:16717346),B.push(c.r,c.g,c.b)}b.setAttribute("color",new Qt(B,3));function Q(D){if(!(D>8.72)){for(let P=0;P<E.count;P++){const H=O[3*P]+.2395,G=O[3*P+1],U=H/.479,N=.074*U*pe(20*H+4*G-D*5.2),J=.046*U*un(13.6*H-D*4.3);E.setXYZ(P,_.x+.01+H-.27*N*N,_.y+N,.545+2.356+G+J)}E.needsUpdate=!0,b.computeVertexNormals()}}Q(0),n.add(new ue(b,new We({vertexColors:!0,side:Zn,roughness:.7})));for(let D=0;D<48;D++){const P=D%24/23,H=D<24,G=H?_r(6+.4*pe(11*P)+t()*.48,44+P*2.15):_r(-1.3+4.1*P,43.21-.64*P+.22*t()),U=(H?.59:.31)+t()*.37,N=.28+t()*.12;g(o,D%2?7905235:5334407,A(G,.53+U/2),N,N,U,D),g(o,16775935,A(G,.562+U*.797),N*.51,N*.51,U*.51,D)}for(const[D,P]of Dd.slice(1,13)){const H=_r(D,P);for(let G=0;G<7;G++){const U=Ve(H.x+(G%3-1)*.177,H.y+(Math.floor(G/3)-1)*.17,0),N=.1+t()*.27;g(e,G%3?16767900:11388114,A(U,.53+N/2),.143,.127,N),g(a,G%2?8397623:1585505,A(U,.568+N),.124,.117,.11),g(a,16775628,A(U,.61+N),.079,.077,.046),g(e,9194568,Ve(U.x+.04,U.y+.03,.641+N),.027,.023,.072),g(e,8535847,Ve(U.x,U.y-.065,.573),.037,.009,.081);for(const J of[-1,1])g(e,16765814,Ve(U.x+J*.041,U.y-.065,.548+N*.55),.029,.009,.039,0,!0),g(e,16770721,Ve(U.x+.073,U.y+J*.029,.548+N*.69),.009,.03,.044,0,!0)}}for(let D=0;D<160;D++){const P=Vo*t(),H=.87+t()*2.85,G=H*un(P),U=H*pe(P);if(D4(G)<.68&&U>1.3)continue;const N=.12+t()*.22;g(i,D%2?1541238:545610,Ve(G,U,.518+N*.36),N*.36,N*.36,N*.71,D),g(i,16775930,Ve(G,U,.523+N*.535),N*.287,N*.287,N*.6,D),g(i,545610,Ve(G,U,.534+N*.666),N*.232,N*.232,N*.54,D),g(i,16775930,Ve(G,U,.547+N*.84),N*.181,N*.181,N*.46,D)}for(const{g:D,items:P,bright:H}of x.values()){const G=H?new Qn:new We({roughness:.58}),U=new ol(D,G,P.length);for(let N=0;N<P.length;N++)U.setMatrixAt(N,P[N][0]),U.setColorAt(N,c.setHex(P[N][1]).multiplyScalar(H?2.36:1));n.add(U)}return{paris:_,flutter:Q}}function O4(n,t){const e=new _e,i=[],s=[],o=new Zt;for(let f=0;f<5800;f++){const d=Vo*t(),h=2*t()-1,u=Math.sqrt(1-h*h);i.push(38*u*un(d),38*h,38*u*pe(d)),o.setHex([16767916,11332607,13745663,16777215][f%4]).multiplyScalar(.2+t()**3*3.1),s.push(o.r,o.g,o.b)}e.setAttribute("position",new Qt(i,3)),e.setAttribute("color",new Qt(s,3));const r=new rl(e,new bf({vertexColors:!0,size:.042,transparent:!0,blending:is,depthWrite:!1}));n.add(r);const a=new ue(new Ze(45,42,30),new Wn({side:Un,depthWrite:!1,vertexShader:`
      varying vec3 v;
      void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec3 v;
      void main(){
        vec3 p=normalize(v);
        float amt=pow(max(0.,dot(p,normalize(vec3(-.69,.2,-1.)))),12.);
        float milky=pow(1.-abs(dot(p,normalize(vec3(.4,.8,-.1)))),7.);
        float haze=sin(p.x*11.+cos(p.y*8.))*.3+.6+.1*cos(33.*p.x+50.*p.y);
        vec3 col=vec3(.002,.003,.022)+vec3(.033,.014,.19)*milky*haze+vec3(.007,.102,.205)*amt;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n.add(a);const l=Uf(128,128,f=>{const d=f.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"#fff"),d.addColorStop(.24,"#ffb34eaa"),d.addColorStop(1,"#ff783300"),f.fillStyle=d,f.fillRect(0,0,128,128)}),c=new v1(new Af({map:l,depthWrite:!1,transparent:!0,blending:is}));return n.add(c),{stars:r,flare:c}}function G4(n,t){const e=new ol(new cl(.5),new Qn,328),i=[],s=new ze,o=new Zt;e.instanceMatrix.setUsage(Fh),e.frustumCulled=!1;for(let r=0;r<e.count;r++){const a=Vo*t(),l=Vo*t();i.push({angle:a,phase:t(),r:t(),v:Ve(un(a)*un(l),pe(a)*un(l),pe(l))}),e.setColorAt(r,o.setHex([16759332,16776363,16774107,3506175,16714791][r%5]).multiplyScalar(2.2))}return n.add(e),(r,a,l,c,f)=>{let d=0;const h=(m,x,g)=>{x<4e-4||(s.position.copy(m),s.scale.set(x,.55*x,2.52*x),s.rotation.set(r*7+g,r*3.3+2*g,r*4-g),s.updateMatrix(),e.setMatrixAt(d++,s.matrix))},u=Ve();if(r<8.63)for(const[m,x]of i.entries()){const g=x.angle+r*2.7,p=(x.phase+.48*r)%1;if(m<166&&r>2.65){const A=.15+.85*c,_=A*(1.9+x.r)*(.74+.32*p);u.set(a.x+_*un(g),a.y+_*pe(g),a.z+A*(2*p-.7)),h(u,.052*A*pe(_n*p)*(1-f),m)}else if(m>=166&&r>5.6){const A=(.17+x.r)*pe(_n*p);u.lerpVectors(a,l,p),u.y+=A*un(g)*.64,u.z+=A*pe(g)+pe(_n*p)*.94,h(u,.067*(1-f)*pe(_n*p)*Rn(r,5.6,6.45),m)}}else for(const[m,x]of i.entries()){const g=(r-8.63-x.r*.18)*.58;g<0||g>1||(u.copy(l).addScaledVector(x.v,(1-(1-g)**3)*(1.3+x.phase*3.4)),u.y-=2*g*g,h(u,.04*(1-g)*(.58+x.r),m))}e.count=d,e.instanceMatrix.needsUpdate=!0}}function k4(n,t,e){const i=new Ne;n.add(i);let s=213871;const o=()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296,r=I4(),a=L4(i,r,o),l=vh(r[0],!1),c=vh(r[1],!0);l.add(c),i.add(l);const{paris:f,flutter:d}=N4(l,o),h=F4(l),{stars:u,flare:m}=O4(i,o),x=G4(i,o),g=new Cf(16773587,9345769,1.18),p=new Do(16764824,1.94),A=new Do(8050943,3.05),_=new Do(16770768,.84);p.position.set(-5,7,6),A.position.set(6,5,-4),_.position.set(.5,-1.1,2.55),i.add(g,p,A,_);const v=e.root;i.add(v);const M=Ve(),y=Ve(),w=Ve(),S=Ve(),b=Ve(),E=Ve(),B=Ve(),O=n.background,Q=n.fog,D={fov:t.fov,near:t.near,far:t.far},P={position:v.position.clone(),quaternion:v.quaternion.clone(),scale:v.scale.clone(),visible:v.visible};n.background=new Zt(198945),n.fog=null;function H(G,U,N=0){const J=1-Rn(t.aspect,.6,1.43),tt=Ah(1,.79/t.aspect),at=Rn(G,0,2.68),_t=Rn(G,2.5,4.8),Ft=Rn(G,3.24,5.22),Ot=Rn(G,5.1,6.6),j=Rn(G,6.28,8.69),st=Rn(G,8.33,8.67),St=pe(Rn(G,8.61,9.43)*_n),Rt=Rn(G,6.14,8.66),yt=Rn(G,9.05,11.86),Yt=pe(G*1.5)*.069,ce=(1-yt)*Rt,F=Rn(G,5.21,6.82)*(1-Rn(G,8.62,8.83)),rt=2.57+.32*Ft+.13*St+.53*Rn(G,8.67,9.74);v.visible=G>3.12,v.rotation.set(.12+.075*F+.04*St+.14*yt,-.84+.54*ce+.58*yt,-.03-.081*F+.1*yt+.045*pe(G*2.47)*yt),v.scale.set(rt*(1+.072*St),rt*(1-.09*St),rt),v.position.set(5.57-3.52*J+7.3*(1-Ft)-.81*ce+(.64+.17*J)*yt,-3.76+1.22*J+Yt-.89*yt,.94+.39*J+.88*ce+.21*F),e.update(U,{time:G,growth:1,speed:0,roll:.38*(1-Ft)+.057*pe(G*1.1),talk:N,anger:1-yt,eat:F}),v.updateMatrixWorld(!0),M.set(0,1.84,1.045).applyMatrix4(v.matrixWorld),w.set(.53+.45*J+.19*Ot,.48-1.82*J+Yt,4.72+.08*Ot),l.position.set(0,0,La+.02).lerp(w,_t).lerp(M,j),l.position.y+=pe(_n*j)*.34,l.position.z+=pe(_n*j)*.88+.05*st;const ot=Sa(Cc,.41,_t)*(1+.03*Ot)*(1-.953*j)*(1-Rn(G,8.58,8.72));l.scale.setScalar(Ah(1e-5,ot)),l.rotation.set(-.21*_t-.055*pe(1.7*G)*_t,-.24*_t+.1*_t*pe(2*G)+.64*pe(j*_n*2),.075*_t*pe(2.23*G)+1.23*pe(j*_n*1.7)-.56*j),l.visible=G<8.72,c.rotation.z=.024*pe(G*6)*_t,d(G),h(G),a(G,_t),u.rotation.z=G*.006,x(G,l.position,M,_t,j);const it=pe(_n*Rn(G,8.56,9.03));m.position.copy(M),m.position.z+=.24,m.scale.setScalar(1+it*6.9),m.material.opacity=it*.67,m.visible=it>.01;const Z=-.23+.46*at;S.set(f.x*Cc*(1-at),f.y*Cc*(1-at),La+.02+Cc*(1.4-at));const Et=Sa(.322+.053*J,1.25+.84*J,at)*tt,At=Sa(1.21,.205,at);b.set(pe(Z)*pe(At),-un(Z)*pe(At),un(At)).multiplyScalar(Et).add(S),y.set(2.69-1.54*J,.42+.007*J,4.15),E.set(y.x-.34,y.y+.31,4.15+(7.74+3.38*J)*tt),S.lerp(y,_t),b.lerp(E,_t),G>6.14&&(B.copy(M),B.x-=.18+.68*(1-Rt)+.74*pe(_n*Rt),B.y+=.56,S.lerp(B,Rt),E.copy(B).add(Ve(-.87,.05,4.14*tt+.51*J)),b.lerp(E,Rt),y.set(2.68-J*1.06,.77-J*1.73,1.22),E.set(y.x+.55,y.y+.42,1.22+(12.47+3.1*J)*tt),S.lerp(y,yt),b.lerp(E,yt)),t.position.copy(b),t.up.set(0,1,0),t.lookAt(S),t.rotateZ(-.04*(1-at)+.04*pe(G*3)*_t*(1-yt)+.04*St),t.fov=45+3*_t-3.1*ce+2.2*St,t.near=.009+.036*_t,t.far=120,t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}return H(0,0),{update:H,dispose(){v.removeFromParent(),v.position.copy(P.position),v.quaternion.copy(P.quaternion),v.scale.copy(P.scale),v.visible=P.visible,Object.assign(t,D),t.updateProjectionMatrix(),n.background=O,n.fog=Q,i.removeFromParent();const G=new Set;i.traverse(U=>{(U.isInstancedMesh||U.isLight)&&G.add(U),U.geometry&&!U.isSprite&&G.add(U.geometry),U.material&&(G.add(U.material),U.material.map&&G.add(U.material.map),U.material.uniforms?.uMap&&G.add(U.material.uniforms.uMap.value))});for(const U of G)U.dispose?.()}}}const z4=JSON.parse('[["m","Ah, mon colis de Noël !",0,2.236,"07cbbbbbbbbca7642000003789abb99872000664aaab876788888844227dca88889999abcbbaababaaaaa88300"],["m","Du vin pétillant ? Et mon champagne, il est où ?",2.4758,3.876,"055277bcccc875667eeb9a9620038aba51027665987658abdfaa7400000000000000000000000dfdcb9999aaa88775bcd95101cecccbbb999a99bba73100003a9a979ffba2005999bbbbbaac6300"],["m","Des rillettes, des pâtes à la truffe, des biscuits, de la confiture, du chocolat, du miel et du pain d’épices.",6.5913,6.209,"08edccb628b99977ecdcacbba402964200017cbb6016acaac619cbabcb9146537bbcb98565310000227bb3289876662235b989ba40058cb9ac941367bba75556a822696accb9ea3411111000248a877766fd3058eec9ccdcb850045358ab8a9aadccbbca98b602deba976478aa6007ca999858cc50657998767766751"],["m","Quarante ans de cotisations pour ça ? Ça va pas se passer comme ça !",13.0399,3.53,"045efdc934adbbb7203cbaa9859da1054cd41469874acb754446ba96023bc335664accb83110000000000256657dba45bb951001bdb87556204bb96656fc3028dc5866665bccc8"],["m","Les gamins ont des bonbons ? J’arrive !",16.8102,2.924,"079cdca328cbbb9aabbbbaa72029bbbbb644eebd74428eab9aa945abb8aa86200000000000000000000027777bcdcccb527aa9988889976664420"],["m","Les jeunes, ça veut plus bosser, mais ça veut des bonbons !",19.974,3.283,"079bdefe77878dcbbbcba7777556756bcb6548de81013438aa96544cffd95777758cdeeee95000057889aaaa9577777bba5548ab8426bbb65249ab99866cdbaaa820"],["m","À ton âge, moi, je payais déjà ta retraite !",23.4971,2.523,"08abc7049aaa9a9bcddcbaaa7676328888adcb7558cb4002ba9659ca8442006fecc97879bba4028bb657be9147759ba9a5107"],["m","C’est pas du vol, c’est la solidarité entre les générations !",26.2599,3.703,"036776fea6004aba9955468986665eeedccbcc962011110000002565cec9cbb956668db6787659ebb736aa840024bdaa9972000acbb933633ac86aaa86897adb78aab838baa76676648b7"],["m","Et avec ma petite pension, je fais comment, moi ?",30.203,2.827,"09facebeb44aeba300118aaa9301ab71345b941001abaa874444449a888741000049856beb5553adc810567eea8989bc99889baaadddb86220"],["m","Ah ! Là, ça commence à ressembler à un colis !",33.2702,2.443,"07feec877212211100003677efd74537797dc71044fe589ba8875ada648dd6776aa98767bda9baaaaa71074cfa67799998"],["m","Bon. Et le champagne, alors ?",35.9531,2.55,"0545df9a999abcb635555433221100000000000000000008efeeeecbaa677ca566859aa84018bcb999a9aaab9abcbbbc6343210"],["b","Édition spéciale ! Une retraitée privée de champagne. La France a-t-elle abandonné ses aînés ?",38.7435,5.746,"07ccb869d866549bb745206cb9544446feedbcaba952000000000000000000007cdba9cb18fdb14443cc8015dcc6035537b945cc947b887879aa402acdcbb99988753000000000000000000000058beb42233319ccba653736ba304aeb8b24cbea68cbc977dc8abca5454ca658dd9aabba7730"],["b","Les retraités sont-ils maltraités ? Notre hélicoptère suit Monique en direct.",44.7293,4.505,"08aafcfd56ffb24466cb7012cbbc77755ab93366c9aaabde851443ad71039bbdb3000000000000000000000000000026a9cee816336ceb8d8304ae913115dab933565755aba9999ccdbbba9a505699baa669c939ccc7105004786"],["b","Les enfants réclament leurs bonbons. Jusqu’où ira l’égoïsme des jeunes ?",49.4747,4.023,"069ff856ccb932319cac924ba14538db97998cb54664bba9847bb9864200000000000000000000000000078879bb76562051effc504a9bb745bddbb7bfd665cffda9974537aaa54cda7999ca987666666"],["b","Monique vient de passer la barre des trois tonnes. Nous allons prendre de l’altitude.",53.7381,4.084,"068bedbbbbceb1454148dba85cd403cea45453ba6cda44fdb56736ea245225ed60045bc987665542000000000000000000000006aca95afd79b99642228bba8785e957bf9befb73254961265589a93378541"],["b","La France entière est sur le point de disparaître. Restera-t-il assez de champagne ?",58.0623,5.403,"04ccceea32333441cedddd8797509dcda325663fbeedddcb94432120001acb675667b4a9ad9200423cbaca8ae944577657408bb646baa971142332100000000000000000000000000000004b65dfd794039f95aec31558b7ad4cebb5555ac76ad9aba89a6218bcba887764100"],["g","Le gouvernement annonce la suppression des goûters pour financer la prime de réveillon de Monique.",63.7056,4.829,"04db866db58fcaabcaabdeeddeeb99abaaaaa636743ab867a79c4335ba76aa99cba86a9655578941045ecccb73011111111111100000019a55435baaaccba75698ebbdc9311563adaaba86acb86ac868b9867b99967b8699987875785100023486"],["g","Les écoles seront vendues pour offrir à chaque retraité une deuxième résidence secondaire.",68.7749,5.873,"047bb866ab92144dfffdddcbc9600000000266679cd49bcc9658ecbaa86578aaa985101ad858ba745552bcbaa47e96c9aaaafa333336ea36556b931033bbbbb962112111111111000008db9aa964437affccb8778888ecc99aa55ba87789755abbba97456766775ab55599898449b98765554444434"],["g","Le budget des hôpitaux sera intégralement converti en lingots d’or pour nos aînés.",74.8876,4.292,"068da7768ba75698bda75aa876bd7217873048dcb9555659c94aced41003eedd5213ae96977dfaa998bda72053bc9759ea4210245a99b99a9999bcbb9646aaa8548cabccbbab83410017b7a9999999657aba87766577"],["g","Par décret, la France est désormais incluse dans le colis de Noël de Monique.",79.4197,4.442,"0cfb7855cc8433668fdcba75100000000000000000039cea644425fedcba7665e9568ba876af9989aca6117ddca7209929bcbaaaa9988665ccb99b931088cdc78887559b7888aabbcbbd9a9756b9578a986666655200003348"],["m","Cent cinquante grammes de foie gras ? Mais c’est un échantillon !",84.1013,4.338,"985665add86677667758dd999b600573bebabbb702730038a26cfedcbb999a96427cba5344436bdcc954333c5337effeddc87401111111000000000028adb7876bc8129dbb88bba89768cba6147658876799a9bcb9a610"],["a","Cent cinquante grammes de foie gras. Peut-on encore parler de dignité humaine ?",88.6797,5.083,"0366675ccbbbb6674cbba325dbbaaa6542967bbcb9aaaaa7aca7334329cca9885978aa86554210000000000000000000000000017b6336bbccbbab8433cdb85431008ccb77ababcab8667bb9777779a9abbbbbb862035bbaba620018acbbbaaa989988787410"],["r","La mairie s’excuse. Le fonctionnaire chargé de peser le foie gras a été suspendu.",94.0026,5.097,"07baabb9abbccbccc949dca67664cd416755725648776665566653210000000000000006eeda54449dba477568eaccbbcbbbaa536b9799dca57989ca5389641237db776cfc76986543333ccb64479569bca871022becbc7104cba78774ba974019ba98767799"],["s","Les bourses étudiantes seront versées directement aux grands-parents. On évitera ainsi un intermédiaire.",99.3401,6.021,"07cbfebab87abb9125776843ee7377ba988aebbaa9aa6352012222111014659fd4accb95bd9526775a99776679a928b81005ba9bbbbbbabdd865c7ccb906bbb837bba9753100000000000000000009cddedce959b722635abbbba9a7777579bbbabcbbb927b86accbba7568bc9a7654423112110111111110"],["p","La prime de chauffage est étendue aux piscines des résidences secondaires.",105.6007,3.815,"058aed8353859fecbbb89cba7896db76545dbaa9999a878630024cc324bb414bcbca755889cab752468998566749bbabb968caa75bcda879aa77cbaaaa655346774cc869baa976a9888766776"],["e","D’après nos experts, Monique ne possède que deux maisons. Une troisième la rassurerait.",109.656,6.037,"0abba20484bbaaaabcbb99bda36aa712bcbbbaaa6210000000000000000000009bbaabbbcca30733599bba722aba89997cbb786960087cba8888977ccbb9acbbaba9aaab962100000000000000000000000000000002bcccb59a48dbca99bdbab9aaba5110000000009bcba6bcb989897ab87cb86588876310"],["t","Notre sondage est formel ! Cent pour cent des retraités interrogés souhaitent recevoir davantage.",115.9328,5.966,"08cddcb24666bb78878ccc98bdddbcccb67764009cca54442afe6368caaaaa99a666675311000000000000268896ddbd84007dc4358885cdbcc96abaa43ada214539ba50139b8999b526ab944adc858a7aa876310268835cbb42555ca7868cc4339dcccbb7244152cddc73adb962018ccba987654788410"],["m","Un seul colis par foyer ? Et mes deux autres maisons, alors ?",122.1383,3.929,"08cbcab99876666648fefd68830074ab9989aac4009de9544442ddab7888cda9940000000000000000000001cfbb9aa9aba78538aa97767ba9316539d799aab9687789989ccba9bbdbbbbba5454210"],["r","Scandale à la cantine ! Un enfant aurait conservé la moitié de son dessert.",126.3074,5.712,"897789811bbfba99aaa73aedfeedd876c74ab87bc7300096beed61102785ccbaadec9866531000000000000000000001dbccbdeeeffda44654332bcbb8b60007dd755ba9510085ccb976766dd568659cbb899887899aaabedb510456539ba879a887859dcb6cb987656647865555442322110"],["p","Le budget des crèches financera désormais la livraison de champagne à domicile.",132.2598,4.221,"018bde987adc88779eaa66aaa63355638ba9a8676552111244aabbbaba9664448cbb777bba998acb789abcabbb99a9768788a87986bcca97acbbb777777794baa8412acbabcba98766a989a987766675987666667"],["s","Le gouvernement débloque une aide d’urgence pour les retraités qui n’ont qu’une seule voiture.",136.7208,4.585,"07a9dfd9999bb97cebb99bcbabccbcb9a99988cbb899a9eab810214038cceddcabbb98888789ad937769ccba986674001696c9aa9b68bb71523aa93026a98610225bcdccaaab500125b87876783bfa8876ccb8204637998765442223"],["a","Le prix du yacht augmente. Comment nos aînés vont-ils boucler leurs fins de mois ?",141.5459,4.925,"07cced951003432bcbbc7779babb988accbab6101230039cb776abba9977544510035321000000000000000000021cb799caaa889bbabca8779cca9aaba99aa67679999942549a9a8887bcb6202327abbbaaaaba963234439aaa9a889abaaaba97520"],["t","Offre spéciale seniors ! Pour deux croisières réservées, un jeune actif rame gratuitement.",146.7107,4.872,"08bfdf734454acc877401acc9655589fdc8976554bcadddcbcccccba8742321110000000039d768443bfc725432cfc75569daa7359ab756bdc87935a988751000008bbba787cb78cc93441386578744543445cd9678866735bb71464694132779cd"],["e","Cette année, vos petits-enfants vous offrent leurs vingt-cinq prochaines années de salaire.",151.8226,4.509,"03887ea612cbbabaaa9888bdda31001ae82044aba9aacba9b845537baa9987aba998bcaa7454217da9bbaa97aa99aca99ab6688884bbaaa95143203437daa8993ba9abba9aabaaabb9aa879ba988894baaabbbaaaaaa999864310"],["m","Ils ont des portables, ces jeunes, et après ça se plaint de pas pouvoir acheter !",156.572,4.78,"0caaa9aaa77667c789835cbc800008fc9356420009dbaaabcc4688cbb667665caaa756668ddbbaa9887751122221110000007ffdbbca501446aaa567668cb88746565afb610023acc989775dda3006caa60028a854deb748baa6777301afcdda"],["a","Dans un instant, notre grand débat. Les jeunes doivent-ils remercier Monique de leur laisser le papier du bonbon ?",161.5919,6.01,"09cabcb77bdcb89babbb76722daaaa77aa924328ca7547749dbba97acc9549a9874431000000000000001599bbbba76bdaaa877859aacbb8442034ac9999a727cc988aab726776648cbb9abbbbb9bbbba410033322002339cbabbbb75999bb977766ca99bb8420aca515538aa666aa665bcaaba88ba876410"],["m","Ma troisième maison, je l’ai payée à la sueur de mon héritage !",167.8423,4.16,"069abcca811365326ccbaa76556bebc89999abbca666659cc77630000000026666de96dcc4008bca6569cbd9206a9a88aa97566676547a98cecccca28543cf78989a99bbb946ba940028bbbaaa9888655565410"],["g","Les actifs sont invités à travailler le dimanche pour financer le repos des retraités.",172.2421,5.117,"08feb87ef811023bbb8654441000011110000015587deb712eecb78aa85148dcdec24678f97eb9778ab7aa9555679aabdcbcaac88988a720000001110000000001cd457445bbaaaccaa8777785cbb99aab827cb63102aaa958aa74ab915662996210227876565"],["m","Oh ! Une mairie ! J’en avais pas de cette couleur !",177.5988,3.272,"0cebbabcbbbbb741000000000aabb978887aecbb9656abbcba98620000000004787abb89ab84bfda10008bb98a546bb75558ca91100435aa8dabbbba96442011111"],["b","Le détail qui change tout. Monique aurait dû ouvrir elle-même sa bouteille.",181.1106,4.693,"0898effd6749fda102aecdfeb50326c89995bbbb99820556aaaa7310000000000000000000000000000000000007adfececcef3003931cec93ade946797328bb845948cbdc6371001dddfaa999aaa978a753bc8779a5035bcdfda9666420"],["m","J’ai cotisé toute ma vie !",186.0437,1.867,"02566ff710699dc601767aaa9776efeeb40000007848cdf70173289bedcd8455688aa988620"],["m","Génération ingrate !",188.1502,1.624,"05677afd978bc9547bba75776349b9861007edcba98439949fffeb96000464320"],["m","J’ai commencé à travailler à 8 ans !",190.0145,2.121,"0576dd6116ad69aa9a897858d9ab922453ad847db96569cccc61001cbab99aa755579aa6100046fbbbba8"],["m","Respecte tes aînés !",192.3758,1.516,"10000006ebbb68776101caaaaa51202641017cba776bbbc899aabccba8620"],["m","Tu n’as qu’à bosser, feignasse !",194.1322,1.838,"0485ee96779cb850046bcb97757dcc9665566baaa9995343337fada68889aaccaab8867665"],["m","Nous, on n’a pas connu les RTT, les 35 h, les congés payés !",196.21,4.391,"069caabcb966001dbaa89aaa8205da93045ba9898877889899ddda711adba8455204cc940036cdcb95100000499ca6226443dc8857664aba972014dbbabbcaa73320006a7bdd510365a99ab7779baa50018dca88789bbabb"],["m","On peut trouver de l’argent ailleurs !",200.841,2.038,"09b89a2014cbb3057428ea7659db9775ad87baba75787777abbaaa4008d9a99655cabbcbcaa9853331"],["m","Comment vivre avec 2 500 € par mois ?",203.1195,3.083,"084ceda77bc89a7755579a9889ba55575a50bbabca42cecb745541002bea7667788788577659d9888467664ba9b99acda228ecb4006cdc7499baa88fcb95"],["m","Ils veulent dresser les actifs contre les retraités, c’est un complot !",206.4426,4.083,"09aababa97768ecbc98763ba459bbd9776769aab987dcb676bcc86103203657999966640018bab726439da6cbaa53adc606555bcb2004aedb9511111100035a8ff6106dcba71044cb8a400428accdbcbd720"],["m","Voleurs !",210.7653,0.793,"034448ca9abdadca98bb999875333320"],["m","On porte toute la société sur notre dos !",211.7985,2.563,"0bdaa983002cfbdc3553049b82000377ac80039bc976567db6655379ea20039aaa865554ac7aaaabd704434cd9686328aadccc9"],["m","Foutez-nous la paix !!",214.6016,1.511,"023555bdcc500016bbcb8777788a989baab98bbb973000005cb9abaa87510"],["m","Vous voulez tuer les vieux, c’est ça ?",216.3523,2.026,"0489ced96659bba9eedb500026676689acb778a9997655676abbaa8b63046675fba577659dba9aa730"]]'),Je=24e3,Si=Math.PI*2,{min:Qs,max:Lf,sin:Ke,cos:gs,exp:Co}=Math,_h=n=>440*2**((n-69)/12),Rc=n=>Lf(0,Qs(1,+n||0)),bh=[67,70,74,75,79,82,86,91];function H4(n,t,e){let i=67171+e*9743;for(const M of t)i=i*31+M.charCodeAt(0)>>>0;function s(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}let o;function r(M){o=new Float32Array(Math.round(M*Je))}function a(M,y,w,S,b=5,E=w,B=.035,O=.001){const Q=Math.round(M*Je),D=Qs(Math.round(y*Je),o.length-Q),P=Si*E/Je,H=Co(-b/(y*Je));let G=S;if(w===E){const U=gs(P)*H,N=Ke(P)*H;let J=S,tt=0;for(let at=0;at<D;at++){o[Q+at]+=tt*Qs(1,at/(Je*O),(D-at)/76);const _t=J;J=U*J-N*tt,tt=N*_t+U*tt}}else{const U=Co(-1/(Je*B)),N=Si*(w-E)*B;let J=1;for(let tt=0;tt<D;tt++){const at=P*tt+N*(1-J);o[Q+tt]+=G*Ke(at)*Qs(1,tt/(Je*O),(D-tt)/76),J*=U,G*=H}}}function l(M,y,w,S,b,E=.003,B=4,O=.012){const Q=Math.round(M*Je),D=Qs(Math.round(y*Je),o.length-Q),P=Co(-Math.PI*S/Je),H=P*gs(Si*w/Je),G=P*Ke(Si*w/Je),U=Math.sqrt(6*(1-P*P)),N=Co(-B/(y*Je));let J=0,tt=0;for(let at=0;at<D;at++){const _t=J;J=H*J-G*tt+(2*s()-1)*U,tt=G*_t+H*tt,o[Q+at]+=b*tt*Qs(1,at/(Je*E),(D-at)/(O*Je)),b*=N}}function c(M,y,w,S,b,E,B=2){for(let O=0;O<w;O++){const Q=s(),D=S*(.45+s()*1.08);l(M+y*Q,b*(.55+s()),D,D*(.12+s()*.91),E*Co(-Q*B)*(.23+.94*s()),32e-5,4,.001)}}function f(M,y,w,S=.8){const b=_h(y);for(const[E,B,O]of[[1,1,1],[1.006,.39,.83],[2.013,.29,.61],[2.76,.21,.33],[4.12,.14,.23]])b*E<10800&&a(M,S*O,b*E,B*w);l(M,.036,3350,2030,.16*w,6e-4)}function d(M,y,w=116){for(const[S,b,E]of[[1,1,.26],[1.76,.54,.153],[2.29,.37,.11],[3.92,.17,.082],[8.55,.09,.04]])a(M,E,w*S*1.1,b*y,6,w*S,.009);l(M,.11,900,1410,.45*y,68e-5)}function h(M,y,w){const S=1.6+s()*.86;a(M,.097,y,w,4,y*S,.038,.007),a(M,.074,2.1*y,.26*w,5,2*y*S,.04,.006),l(M,.068,y*1.5,y*.65,.23*w)}function u(M,y,w,S){const b=_h(y);for(const[E,B]of[[1,1],[2,.56],[3,.31],[4,.14],[5,.09]])a(M,w,b*.976*E,B*S,1.19,b*E,.013,.024),a(M+.008,w,b*1.008*E,B*S*.52,1.72,b*1.003*E,.071,.023)}let m=.032,x=.35,g=.082;switch(t){case"click":r(.164),m=.022,d(0,.39,575),l(.004,.03,3800,760,.17),a(.021,.11,1244,.16,6,988,.026);break;case"open":r(1.34),m=.036,g=.12,l(0,.33,1760,1090,.15,.092,2),c(.02,.31,89,3070,.024,.18,.75),a(.21,.132,516,.13,4,162,.049),l(.304,.148,1250,1800,.21),c(.33,.51,226,3730,.023,.24,1.02),c(.52,.38,96,1080,.04,.22,1.35),d(.614,.34,138),l(.705,.417,472,530,.27,.112,2.4),c(.821,.28,99,2280,.032,.17),d(1.01,.5,161),d(1.071,.19,220);break;case"spark":r(.694),m=.021,g=.14;for(const[M,y]of[79,86,91].entries())f(M*.043,y,.59-.11*M,.47);c(0,.155,34,5120,.027,.093);break;case"slam":r(.79),m=.073,x=.62,g=.184,d(0,1.35,89),d(.011,.78,148),a(0,.495,166,1.11,7,49,.015),l(.004,.372,154,172,.55);for(let M=0;M<4;M++){const y=.084+M*.047;d(y,.2/(M+1),371),a(y,.276,1390+M*411,.09/(M+1))}break;case"door":r(1.235),m=.044,g=.15,d(0,.47,415),d(.078,.39,255),l(.043,.21,1160,1740,.2);for(let M=0;M<20;M++){const y=M/20,w=558-231*y+25*Ke(8*y);a(.106+y*.48,.093,w,.095+.055*s(),3,w*1.17,.019)}f(.142,80,.11,.73),f(.236,87,.09,.68),l(.166,.598,214,318,.14,.21,1),d(.739,.89,95),d(.813,.27,193),c(.836,.141,32,2200,.029,.052);break;case"grab":r(.405),m=.037,g=.058,l(0,.067,1320,1480,.56,.0012),c(.004,.117,63,3460,.018,.49,2.66),l(.038,.114,473,290,.39),c(.102,.054,29,2700,.016,.27),h(.011,250,.33),f(.042,bh[e],.78,.347),f(.055,bh[e]+12,.27,.223);break;case"bonus":r(1.09),m=.044,g=.15,d(0,.33,358);for(const[M,y]of[67,71,74,79,83,86,91].entries())f(.018+M*.052,y,.58-M*.022,.606),M%2===0&&u(.016+M*.052,y-12,.273,.21);c(.25,.419,104,4750,.043,.094,1.53);break;case"stage":r(1.32),m=.059,x=.48,g=.122,l(0,.53,270,381,.4,.335,.16,.152),l(.102,.47,1780,1580,.19,.29,.26,.12),a(0,.44,46,.37,1.43,222,.34,.184);for(const[M,y]of[55,62,70,79].entries())u(.086+M*.108,y,.364,.24);a(.42,.64,137,.76,5,47,.043),l(.42,.53,170,331,.39),f(.418,79,.75),f(.475,86,.44),c(.458,.45,184,3810,.042,.145,2.2);break;case"vacuum":r(2.07),m=.034,g=.016,l(0,1.995,141,245,.56,.25,.31,.22),l(0,1.93,663,820,.25,.32,.067,.21),l(.01,1.955,2410,1840,.079,.11,.14,.18),a(.016,1.96,45,.28,.18,112,.54,.24),a(.05,1.88,101,.15,.263,225,.45,.251);for(let M=0;M<15;M++){const y=M/15;l(y*1.74,.215,560+1210*y,570,.19,.095,.35,.095)}h(1.837,120,.56);break;case"tv":r(.618),m=.042,g=.074,l(.012,.17,921,1200,.33,.06,1);for(const[M,y]of[67,74,76,71].entries()){const w=[.004,.126,.185,.294][M];u(w,y,M===3?.241:.109,.58),f(w,y+12,.53,.285)}a(.289,.244,247,.8,4,62,.015),l(.292,.212,1400,2060,.23);break;case"radio":r(.76),m=.039,g=.11,c(.005,.134,77,1450,.018,.21);for(const[M,y]of[60,67,64,72].entries()){const w=.045+M*.117;u(w,y,.226,.414),f(w,y+12,.74,.325)}break;case"space":r(1.96),m=.052,g=.134,l(.012,1.44,115,171,.72,.563,.11,.66),l(.11,1.193,637,690,.32,.495,.14,.621);for(let M=0;M<26;M++)l(.245+M*.031,.274,302+M*191,349,.146,.11,.22,.123);a(.007,1.49,281,.49,1.1,43,.37,.52),a(.604,1.197,156,.65,6,41,.08);for(const[M,y]of[79,86,91].entries())f(.75+M*.065,y,.196,1.06);break;case"gulp":r(1.34),m=.069,x=.52,g=.16,l(.001,.49,156,147,.42,.092,3.54,.088);for(const[M,y]of[169,215,298,413,136,188,308,113].entries())h(M*.049,y,.43+.37*s());a(.263,.535,306,.95,4,77,.031),l(.332,.29,464,461,.48),a(.456,.776,121,1.26,5,38,.037),h(.618,77,1.24),h(.847,310,.53);break;case"win":r(1.956),m=.046,g=.162;for(const[M,y]of[62,67,71,74,79].entries()){const w=M*.128;if(u(w,y,M===4?.88:.223,.45),f(w,y+12,.76,.898),M===4)for(const S of[55,62,71])u(w,S,.848,.287)}l(.512,1.19,4260,2880,.26),c(.546,.976,173,4900,.083,.15,1.4);break;case"step":r(.369),m=.0136,x=.163,g=.019,l(.002,.186,138,178,.53,.017,4),l(.015,.204,875,1430,.276,.037,3),c(.021,.167,108,3900,.012,.417,1.31),c(.063,.21,63,2140,.041,.217,1.87),a(.054,.121,580,.1,3,830,.075,.016);break;default:return null}for(const[M,y]of[[.021,1],[.044,.66],[.078,.43]]){const w=Math.round(M*Je);for(let S=w;S<o.length;S++)o[S]+=g*y*o[S-w]}let p=0;for(const M of o)p+=M*M;const A=m/(Math.sqrt(p/o.length)*x),_=n.createBuffer(1,o.length,Je),v=_.getChannelData(0);for(let M=0;M<o.length;M++)v[M]=x*Math.tanh(o[M]*A)*Qs(1,(o.length-M)/504);return _}function V4(n,t){const e=Math.round([2.31,2.77,3.55,2.81][t]*Je),i=Math.round(.11*Je),s=new Float32Array(e+i);let o=2117+t*3329;function r(){return o=Math.imul(o,1664525)+1013904223>>>0,o/2147483648-1}let a=0,l=0,c=0,f=0,d=0,h=0;for(let A=0;A<s.length;A++){const _=A/Je,v=r();a+=.028*(v-a),l+=.106*(v-l),c+=.39*(v-c),f+=.76*(v-f);const M=f-c,y=c-l;if(t===0){const w=.76+.12*gs(_*4.2)+.08*Ke(_*9.15);s[A]=w*(a+.35*(l-a)+.092*y)}else if(t===1){const w=.72+.12*gs(Si*3.1*_)+.06*Ke(Si*6.2*_)+.05*gs(_*39);d=Lf(d*.982,v>.985?r()**2:0),s[A]=w*(a+.24*(l-a)+.21*M*d+.064*y)+.035*Ke(Si*58*_+1.9*a)}else if(t===2){h+=(20+.126*Ke(_*6.14)+.087*Ke(_*14.19))/Je;const w=h%1,S=Math.floor(h)%4,b=(S===0?1:S===2?.76:.56)*Co(-6*w),E=Ke(Si*(w*3+.48*(1-Co(-11*w)))),B=.041*Ke(Si*397*_+.84*Ke(_*6.1))+.019*gs(Si*816*_+.61*Ke(_*9));s[A]=b*(E+a*3+y*.38)+.58*a+.31*l+.051*Ke(Si*h*6.872)+B}else{const w=.68+.225*gs(Si*5.7*_+.94*Ke(_*6))+.095*Ke(_*12);s[A]=w*(.61*a+.56*l+.19*y+.08*M)+.032*Ke(1030*_+.66*gs(_*18))+.051*Ke(507*_+.61*Ke(_*23))}}for(let A=0;A<i;A++){const _=Math.PI*.5*A/i;s[A]=s[e+A]*gs(_)+s[A]*Ke(_)}let u=0,m=0;for(let A=e-1304;A<e;A++)u+=.009*(s[A]-u);for(let A=0;A<e;A++)u+=.009*(s[A]-u),s[A]-=u,m+=s[A]*s[A];const x=n.createBuffer(1,e,Je),g=x.getChannelData(0),p=.085/Math.sqrt(m/e);for(let A=0;A<e;A++)g[A]=s[A]*p;return x}function Q4(n,t){const e=new Map,i=new Map,s=[null,null,null,null];function o(x){return s[x]??=V4(n,x)}function r(x,g){const p=x+g;return e.has(p)||e.set(p,H4(n,x,g)),e.get(p)}if(typeof window<"u"&&typeof OfflineAudioContext<"u"&&!(n instanceof OfflineAudioContext)){const x=window.requestIdleCallback?A=>window.requestIdleCallback(A,{timeout:370}):A=>setTimeout(A,110),g=["open","spark","slam","door","tv","radio","stage","bonus","vacuum","space","gulp","win"].map(A=>()=>r(A,0));g.splice(4,0,...s.map((A,_)=>()=>o(_)));for(let A=0;A<8;A++)g.push(()=>r("grab",A)),A<6&&g.push(()=>r("step",A));const p=()=>{n.state!=="closed"&&(g.shift()(),g.length&&x(p))};x(p)}let a=null,l=0,c=0,f=0;function d(x,g=0){const p=n.currentTime,A=x==="grab"?Math.round(Lf(0,Qs(7,+g||0))):x==="step"?g%6:0,_=x==="grab"?.043:x==="spark"?.062:.016;if(p-(i.get(x)??-1)<_)return;i.set(x,p);const v=r(x,A);if(!v)return;const M=n.createBufferSource();M.buffer=v,(x==="step"||x==="grab"||x==="spark")&&(M.playbackRate.value=1+(Math.random()-.5)*(x==="step"?.156:.023));const y=x==="step"?A%2?.164:-.164:x==="grab"?.25*Ke(2.4*A):0;if(y&&n.createStereoPanner){const w=n.createStereoPanner();w.pan.value=y,M.connect(w),w.connect(t),M.onended=()=>{M.disconnect(),w.disconnect()}}else M.connect(t),M.onended=()=>M.disconnect();M.start()}function h(x,g){const p=n.createBufferSource(),A=n.createGain(),_=g===2&&n.createStereoPanner?n.createStereoPanner():null;return p.buffer=x,p.loop=!0,A.gain.value=0,p.connect(A),_?(A.connect(_),_.connect(t)):A.connect(t),p.onended=()=>{p.disconnect(),A.disconnect(),_?.disconnect()},p.start(),{source:p,gain:A,pan:_}}function u(x,g,p,A){const _=n.currentTime;if(_<f)return;if(f=_+.023,x=Rc(x),g=Rc(g),p=Rc(p),A=Rc(A),!a){if(!(x||p||A))return;a=s.map((M,y)=>h(o(y),y))}function v(M,y,w,S){const b=a[M];b.gain.gain.setTargetAtTime(y,_,S),b.source.playbackRate.setTargetAtTime(w,_,S*1.35)}v(0,.026+.073*x,.65+.63*x,.12),v(1,g*(.034+.127*x),.58+.91*x,.097),v(2,.286*p,.971+.07*p+.016*Ke(_*.81),.127),v(3,.189*A,.79+.31*A+.12*x,.065),a[2].pan?.pan.setTargetAtTime(.57*Ke(_*.68),_,.18),g<.54&&x>.035&&_>=c&&(d("step",l++),c=_+.32-.15*x)}function m(){if(!a)return;const x=n.currentTime;for(const{source:g,gain:p}of a)p.gain.cancelScheduledValues(x),p.gain.setTargetAtTime(0,x,.014),g.stop(x+.094);a=null,f=c=0}return{play:d,motion:u,stop:m}}const W4={m:"Monique",b:"BFM TV · Édition spéciale",a:"BFM TV · Le débat",r:"BFM TV · Sur place",t:"BFM TV · Le sondage",g:"Gouvernement · Communiqué",s:"Gouvernement · Porte-parole",p:"Gouvernement · Décret",e:"BFM TV · L’expert"},Y4={11:"Pétillant, le scandale de Noël",12:"Les retraités sont-ils maltraités ?",13:"Bonbons, la colère des enfants",14:"Monique au-delà des trois tonnes",15:"La France menacée de disparition",21:"150 g de foie gras, une humiliation ?",22:"La mairie présente ses excuses",25:"Deux maisons, est-ce suffisant ?",26:"Sondage exclusif",28:"Dessert caché, le scandale",31:"Yachts, le cri du cœur des seniors",32:"Croisières, les jeunes à la rame",33:"Le cadeau des petits-enfants",35:"Les jeunes sont-ils ingrats ?",39:"Les révélations de Monique"},Ff=z4.map(([n,t,e,i,s],o)=>({text:t,start:e,duration:i,lip:s,name:o===32?"Publicité · Croisières":W4[n],type:n==="m"?"mono":"gsp".includes(n)?"gov":"tv",title:Y4[o]}));function X4(n){let t,e,i,s,o="",r,a=null,l=0,c=!1,f=0;const d={},h={};for(const A of["paroles","intro","rue","terre"])d[A]=fetch("./"+A+".mp3").then(_=>_.ok?_.arrayBuffer():null).catch(()=>null);function u(){if(!t&&window.AudioContext){t=new AudioContext,e=t.createGain(),e.gain.value=n?0:.89;const A=t.createDynamicsCompressor();A.threshold.value=-6,A.knee.value=6,A.ratio.value=7,A.attack.value=.003,A.release.value=.13,e.connect(A).connect(t.destination),s=t.createGain(),s.gain.value=.5,s.connect(e),r=Q4(t,e);for(const _ in d)h[_]=d[_].then(v=>v&&t.decodeAudioData(v)).catch(()=>null)}c||t?.resume().catch(()=>{})}function m(A,_){const v=t.createBufferSource();return v.buffer=A,v.connect(_),v.onended=()=>v.disconnect(),v}function x(){l++,a&&(a.stop(),a=null),t&&s.gain.setTargetAtTime(.47,t.currentTime,.11)}function g(A,_=0){if(x(),!t)return;const v=l,M=t.currentTime,y=Ff[A];h.paroles.then(w=>{if(!w||l!==v)return;const S=_+Math.max(0,t.currentTime-M-.12);if(S>=y.duration)return;s.gain.setTargetAtTime(.19,t.currentTime,.04);const b=a=m(w,e);b.onended=()=>{b.disconnect(),b===a&&(a=null,s.gain.setTargetAtTime(.47,t.currentTime,.2))},b.start(0,y.start+S,y.duration-S)})}function p(A){if(x(),f++,r?.stop(),i&&(i.stop(),i=null),o=A,!t||!A)return;const _=f,v=t.currentTime;h[A].then(M=>{!M||_!==f||(i=m(M,s),i.loop=o==="rue",i.start(0,Math.min(t.currentTime-v,M.duration-.01)))})}return{init:u,say:g,hush:x,track:p,pause(A){c=A,t&&(A?t.suspend():t.resume()).catch(()=>{})},mute(A){n=A,e&&e.gain.setTargetAtTime(A?0:.89,t.currentTime,.01)},play(A,_){r?.play(A,_)},motion(...A){r?.motion(...A)},ready:()=>Promise.all([h.paroles,h.intro])}}const q4={Gift:Zx,Play:iA,Wind:fA,Pause:nA,Volume2:cA,VolumeX:lA,Maximize:tA,Minimize:eA,Radio:sA,ChevronLeft:Kx,ChevronRight:jx,SkipForward:rA,Timer:aA,X:uA,Home:$x,RotateCcw:oA},jt=n=>document.querySelector(n),pl=()=>hA({icons:q4,attrs:{"aria-hidden":"true"}}),bs=n=>'<i data-lucide="'+n+'"></i>',Nf=(n,t)=>{try{return JSON.parse(localStorage.getItem("colis1."+n))??t}catch{return t}},Fa=(n,t)=>{try{localStorage.setItem("colis1."+n,JSON.stringify(t))}catch{}},jn=Nf("options",{muted:!1,quality:"auto"}),Na=jt("#jeu"),Oa=jt("#veil"),ua=jt("#panel"),Qc=jt("#ticker"),ha=jt("#voice"),en=X4(jn.muted),Oi=new pi(51,innerWidth/innerHeight,.04,180),_s=new Set,Wi={target:null,x:0,boost:!1};let eo,yo,Ws,zn,Bc,Ge="loading",oi="",Kn=0,Ga=0,ka=0,Ud=0,Io=null,Er=0,Mh=0,ns=!1,a0=Nf("parties",0),Ic=0,Ys=null,el=0,Sh=0;const J4=[[.32,0],[2.28,"open"],[3.4,"spark"],[3.76,1],[8.46,2],[8.6,"spark"],[10.33,"spark"],[12.08,"spark"],[14.5,"spark"],[14.97,20],[20.56,3],[25,"slam"],[26.41,4],[28.42,"door"]],K4=[[.08,"space"],[.46,19],[3.58,"spark"],[5.4,"vacuum"],[8.65,"gulp"],[9.35,10]],Pc=[12,21,22,23,24,25,26,28,29,30,31,32,33,35,37,39,11,13,14,15,16,17,18,19];function Of(){jt("#audio").innerHTML=bs(jn.muted?"volume-x":"volume-2"),jt("#audio").setAttribute("aria-label",jn.muted?"Activer le son":"Couper le son"),en.mute(jn.muted),pl()}function Qa(){Wi.target=null,Wi.x=0,Wi.boost=!1,_s.clear(),el=0,document.querySelectorAll(".held").forEach(n=>n.classList.remove("held"))}function j4(){matchMedia("(prefers-reduced-motion: reduce)").matches||jt("#wipe").animate([{opacity:.95},{opacity:0}],{duration:500,easing:"ease-out"})}function Ld(){Io=null,ha.hidden=Qc.hidden=!0,Er=0}function Fd(n,t=0){const e=Ff[n];return Ge==="play"&&e.type!=="mono"&&en.play(e.type==="tv"?"tv":"radio"),en.say(n,t),Io=e,Er=0,ha.querySelector("b").textContent=e.name+(e.type==="mono"?"":" · Parodie"),ha.querySelector("span").textContent=e.text.replace(/ ([?!:])/g," $1"),ha.hidden=!1,ha.dataset.who=e.type,Qc.hidden=Ge!=="play"||e.type!=="tv",Qc.hidden||(Qc.querySelector("strong").textContent=e.title),e}function rf(n){if(!Io)return 0;if(Er+=n,Er>Io.duration+.08)return Ld(),0;if(Io.type!=="mono")return 0;const t=Math.floor(Er*40);return parseInt(Io.lip[t]||"0",16)/15}function Gf(n){Ge=n,Kn=0,ka=performance.now(),Ga=ka,Ld(),Qa(),document.body.dataset.mode=n,jt("#accueil").hidden=jt("#signature").hidden=n!=="home",jt("#partie").hidden=n!=="play",jt("#skip").hidden=n!=="intro",jt("#win").hidden=n!=="win",jt("#pause").hidden=n==="win"||n==="home",jt("#tools").hidden=!1,jt("#load").hidden=!0}function Nd(n){en.track(""),zn?.dispose(),Bc?.dispose(),Bc=null,Ws?.clear(),Oi.far=190,Oi.up.set(0,1,0),Oi.aspect=innerWidth/innerHeight,yo.root.scale.setScalar(1),yo.root.position.set(0,0,0),yo.root.rotation.set(0,0,0),Ws=new x1,Gf(n),n==="home"||n==="intro"?(Bc=Ed(),zn=ov(Ws,Oi,yo,Bc.food)):n==="play"?(zn=R4(Ws,Oi,yo,{$:jt,sound:en,say:Fd},a0),a0++,Fa("parties",a0),zn.update(0,Wi,0)):zn=k4(Ws,Oi,yo),n!=="play"&&zn.update(0,0,0),eo.render(Ws,Oi,0,0),en.track({intro:"intro",play:"rue",earth:"terre"}[n]),ka=Ga=performance.now(),n!=="home"&&j4()}function Od(n){console.error(n),jt("#load").innerHTML='<h2>Mon colis de Noël</h2><p>Le jeu nécessite WebGL 2 et une accélération graphique.</p><button class="candy">Réessayer</button>',jt("#load").hidden=!1,jt("#load button").onclick=()=>location.reload()}async function Yi(n){if(!ns){ns=!0,Qa(),en.pause(!1),en.init(),en.hush(),en.play("click"),oi&&(oi="",Oa.hidden=!0);try{n==="intro"&&Ge==="home"?(jt("#start").disabled=!0,await Promise.race([en.ready(),new Promise(t=>setTimeout(t,1600))]),jt("#start").disabled=!1,Gf("intro"),en.track("intro")):(jt("#load p").textContent=n==="earth"?"On passe au plat de résistance…":n==="play"?"La rue s’illumine…":"On remplit le colis…",jt("#load").hidden=!1,await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),Nd(n))}catch(t){Od(t)}finally{ns=!1}}}function Z4(){Gf("win");const n=Number(Nf("best",0)),t=!n||Ys.time<n;t&&Fa("best",Ys.time),en.track(""),en.play("win"),jt("#win").innerHTML='<small class="eyebrow">90 bouchées · '+(t?"Nouveau record !":"Record "+of(n))+"</small><h2>La France est avalée !</h2><p>"+of(Ys.time)+" · "+Ys.bonus+" boîte"+(Ys.bonus===1?"":"s")+" de foie gras · Meilleure série ×"+Ys.peak+'</p><div class="links"><button class="candy" id="again">'+bs("rotate-ccw")+'Rejouer</button><button id="review">Revoir le film</button><button id="retour">'+bs("home")+"Accueil</button></div>",jt("#again").onclick=()=>Yi("play"),jt("#review").onclick=()=>Yi("intro"),jt("#retour").onclick=()=>Yi("home"),pl()}function nl(){oi&&(oi==="radio"&&en.hush(),Oa.hidden=!0,oi="",ua.replaceChildren(),ka+=performance.now()-Ud,Ga=performance.now(),en.pause(!1),Qa())}function Vr(n){if(ns||Ge==="loading")return;Qa(),oi||(Ud=performance.now()),oi=n,Oa.hidden=!1;const t=n==="how",e=n==="radio",i='<button class="circle" id="x" aria-label="Fermer">'+bs("x")+'</button><small class="eyebrow">Mon colis de Noël</small>';if(e){en.init(),ua.innerHTML=i+'<h2>Radio Noël</h2><p class="station"></p><div class="radioText"></div><div class="links"><button id="prev" aria-label="Extrait précédent">'+bs("chevron-left")+' Précédent</button><button id="listen">'+bs("play")+' Réécouter</button><button id="next" aria-label="Extrait suivant">Suivant '+bs("chevron-right")+"</button></div><p>Fiction satirique · Voix de synthèse</p>";const s=o=>{Ic=(Ic+o+Pc.length)%Pc.length;const r=Pc[Ic],a=Ff[r];jt(".station").textContent=Ic+1+" / "+Pc.length+" · "+a.name,jt(".radioText").textContent="« "+a.text+" »",jn.muted&&(jn.muted=!1,Of(),Fa("options",jn)),en.play(a.type==="tv"?"tv":"radio"),en.say(r)};jt("#prev").onclick=()=>s(-1),jt("#next").onclick=()=>s(1),jt("#listen").onclick=()=>s(0),s(0)}else en.pause(!0),ua.innerHTML=i+"<h2>"+(t?"Comment jouer":"En pause")+'</h2><p>Attrape les bonbons, dévalise le buffet et grandis jusqu’à avaler la France en <strong>90 bouchées</strong>.</p><p>Glisse le doigt ou utilise les flèches et les touches Q et D pour diriger Monique. Presse <strong>Espace</strong> ou <strong>Aspirer</strong> pour attirer les aliments autour de toi. Chaque boîte de foie gras vaut trois bouchées.</p><label>Qualité graphique <select id="quality"><option value="auto">Automatique</option><option value="cinema">Cinéma</option><option value="eco">Économique</option></select></label><button class="candy" id="resume">'+bs("play")+(t?"Compris !":"Reprendre")+"</button>"+(t?"<p>Fiction satirique. Les reportages et annonces sont inventés. Voix générées avec ElevenLabs.</p>":'<div class="links"><button id="restart">Rejouer la course</button><button id="backHome">Accueil</button></div>'),jt("#quality").value=jn.quality,jt("#quality").onchange=s=>{jn.quality=s.target.value,Fa("options",jn),eo.quality(jn.quality),Gd()},jt("#resume").onclick=nl,t||(jt("#backHome").onclick=()=>Yi("home"),jt("#restart").onclick=()=>Yi("play"));jt("#x").onclick=nl,pl(),ua.focus(),ua.scrollTop=0}function Gd(){Oi.aspect=innerWidth/innerHeight,Oi.updateProjectionMatrix(),!(!eo||!zn||ns)&&(eo.resize(),Ge!=="play"&&zn.update(Ge==="win"?12+Kn:Kn,0,rf(0)),oi&&eo.render(Ws,Oi,Kn,0))}function kd(n){if(requestAnimationFrame(kd),!zn||ns||oi||document.hidden)return;const t=Math.max(0,(n-Ga)/1e3);if((Ge==="home"||Ge==="win")&&t<1/32)return;Ga=n,Mh+=Math.min(.1,t);const e=Math.min(.09,t),i=Kn;if(Ge==="intro"||Ge==="earth"){Kn=Math.max(0,(n-ka)/1e3);for(const[s,o]of Ge==="intro"?J4:K4)s>i&&s<=Kn&&(typeof o=="string"?en.play(o):(Sh=s,Fd(o,Kn-s)));if(Io&&(Er=Kn-Sh),zn.update(Kn,e,rf(0)),Ge==="intro"&&Kn>=30){Yi("play");return}if(Ge==="earth"&&Kn>=12.15){Z4();return}}else if(Ge==="play"){const s=(_s.has("ArrowRight")||_s.has("KeyD")?1:0)-(_s.has("ArrowLeft")||_s.has("KeyA")||_s.has("KeyQ")?1:0);Wi.x=el||s,Wi.boost=_s.has("Space");let o=e;for(;o>1e-5;){const r=Math.min(.025,o);if(Kn+=r,Ys=zn.update(r,Wi,rf(r)),o-=r,Ys){Yi("earth");return}}}else Ge==="win"&&(Kn+=e),zn.update(Ge==="win"?12+Kn:0,e,0);eo.render(Ws,Oi,Mh,zn.boostLevel||0)}function $4(n){if(n.code==="Escape"){oi?nl():jt("#pause").hidden||Vr("pause");return}if(!(oi||ns||Ge==="loading")&&!(n.target.closest?.("button")&&(n.code==="Enter"||n.code==="Space")&&n.target.matches(":focus-visible")&&Ge!=="play")){if((n.code==="Enter"||n.code==="Space")&&Ge==="home"&&!n.repeat){n.preventDefault(),Yi("intro");return}if((n.code==="Enter"||n.code==="Space")&&Ge==="intro"&&!n.repeat){n.preventDefault(),Yi("play");return}Ge==="play"&&["ArrowLeft","ArrowRight","KeyA","KeyD","KeyQ","Space"].includes(n.code)&&(n.preventDefault(),Wi.target=null,_s.add(n.code),n.code==="Space"&&!n.repeat&&zn.boost()),n.code==="KeyP"&&!jt("#pause").hidden&&Vr("pause")}}window.addEventListener("keydown",$4);window.addEventListener("keyup",n=>_s.delete(n.code));window.addEventListener("blur",Qa);document.addEventListener("visibilitychange",()=>{document.hidden&&zn&&!oi&&!ns&&["intro","play","earth"].includes(Ge)&&Vr("pause")});window.addEventListener("resize",Gd);Na.onpointerdown=n=>{Ge!=="play"||oi||ns||(Na.setPointerCapture(n.pointerId),Wi.target=(n.clientX/innerWidth-.5)*11)};Na.onpointermove=n=>{Na.hasPointerCapture(n.pointerId)&&(Wi.target=(n.clientX/innerWidth-.5)*11)};for(const[n,t]of[["left",-1],["right",1]]){const e=jt("#"+n);e.onpointerdown=i=>{e.setPointerCapture(i.pointerId),Wi.target=null,el=t,e.classList.add("held")},e.onlostpointercapture=()=>{el=0,e.classList.remove("held")}}jt("#vacuum").onclick=()=>{Ge==="play"&&!oi&&!ns&&zn.boost()};jt("#audio").onclick=()=>{en.init(),jn.muted=!jn.muted,Fa("options",jn),Of()};jt("#full").hidden=!document.fullscreenEnabled;jt("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{jt("#full").hidden=!0}};document.addEventListener("fullscreenchange",()=>{jt("#full").innerHTML=bs(document.fullscreenElement?"minimize":"maximize"),pl()});jt("#start").onclick=()=>Yi("intro");jt("#direct").onclick=jt("#skip").onclick=()=>Yi("play");jt("#pause").onclick=()=>Vr("pause");jt("#how").onclick=()=>Vr("how");jt("#radio").onclick=()=>Vr("radio");Oa.onclick=n=>{n.target===Oa&&nl()};async function t_(){await Promise.all(["400 72px Anton",'800 20px "Barlow Condensed"',"600 18px Barlow"].map(n=>document.fonts.load(n))),eo=MA(Na),eo.quality(jn.quality),yo=jA(),Of(),Nd("home"),requestAnimationFrame(kd)}t_().catch(Od);
