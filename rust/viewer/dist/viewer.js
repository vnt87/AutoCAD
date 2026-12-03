(()=>{var En={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vp=0,_u=1,Gp=2;var wu=1,Wp=2,vi=3,hn=0,qt=1,Rt=2,qi=0,Os=1,Mu=2,Eu=3,Su=4,Xp=5,as=100,qp=101,$p=102,Yp=103,Kp=104,jp=200,Zp=201,Jp=202,Qp=203,Pl=204,Il=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,om=212,am=213,lm=214,ql=0,$l=1,Yl=2,Bs=3,Kl=4,jl=5,Zl=6,Jl=7,Tu=0,cm=1,hm=2,$i=0,um=1,dm=2,fm=3,pm=4,mm=5,gm=6,xm=7,hu="attached",vm="detached",Au=300,Xs=301,qs=302,Ql=303,ec=304,Ma=306,ci=1e3,Hn=1001,ls=1002,Xt=1003,qr=1004;var Yi=1005;var Qt=1006,xs=1007;var Dn=1008;var ii=1009,Ru=1010,Cu=1011,$r=1012,tc=1013,vs=1014,Vn=1015,Yr=1016,nc=1017,ic=1018,Kr=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,xn=1023,Nr=1026,jr=1027,sc=1028,rc=1029,Nu=1030,oc=1031;var ac=1033,Ea=33776,Sa=33777,Ta=33778,Aa=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,xc=37810,vc=37811,yc=37812,bc=37813,_c=37814,wc=37815,Mc=37816,Ec=37817,Sc=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,Nc=36285,kc=36286;var Ui=2300,Oi=2301,Cl=2302,uu=2400,du=2401,fu=2402,ym=2500;var ku=0,Ra=1,Zr=2,bm=3200,_m=3201;var Uu=0,wm=1,si="",Pt="srgb",en="srgb-linear",Ko="linear",gt="srgb";var Us=7680,Ca=7681;var Ou=34055,Bu=34056;var Fu=517;var jo=519,Mm=512,Em=513,Sm=514,Hu=515,Tm=516,Am=517,Rm=518,Cm=519,Ll=35044;var zu="300 es",Jn=2e3,Zo=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,Lr=Math.PI/180,Fs=180/Math.PI;function Qn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Xe(r,e,t){return Math.max(e,Math.min(t,r))}function Vu(r,e){return(r%e+e)%e}function f0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function p0(r,e,t){return r!==e?(t-r)/(e-r):0}function Yo(r,e,t){return(1-t)*r+t*e}function m0(r,e,t,n){return Yo(r,e,1-Math.exp(-t*n))}function g0(r,e=1){return e-Math.abs(Vu(r,e*2)-e)}function x0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function v0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function y0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function b0(r,e){return r+Math.random()*(e-r)}function _0(r){return r*(.5-Math.random())}function w0(r){r!==void 0&&(ep=r);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function M0(r){return r*Lr}function E0(r){return r*Fs}function S0(r){return(r&r-1)===0&&r!==0}function T0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function A0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function R0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function mt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Sn={DEG2RAD:Lr,RAD2DEG:Fs,generateUUID:Qn,clamp:Xe,euclideanModulo:Vu,mapLinear:f0,inverseLerp:p0,lerp:Yo,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:v0,randInt:y0,randFloat:b0,randFloatSpread:_0,seededRandom:w0,degToRad:M0,radToDeg:E0,isPowerOfTwo:S0,ceilPowerOfTwo:T0,floorPowerOfTwo:A0,setQuaternionFromProperEuler:R0,normalize:mt,denormalize:Zn},me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*x,y=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let _=Math.sqrt(b),E=Math.atan2(_,m*y);p=Math.sin(p*E)/_,a=Math.sin(a*E)/_}let v=a*y;if(l=l*p+d*v,c=c*p+f*v,h=h*p+g*v,u=u*p+x*v,p===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new T,tp=new Lt,$e=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],y=i[1],b=i[4],v=i[7],_=i[2],E=i[5],S=i[8];return s[0]=o*x+a*y+l*_,s[3]=o*p+a*b+l*E,s[6]=o*m+a*v+l*S,s[1]=c*x+h*y+u*_,s[4]=c*p+h*b+u*E,s[7]=c*m+h*v+u*S,s[2]=d*x+f*y+g*_,s[5]=d*p+f*b+g*E,s[8]=d*m+f*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kh.makeScale(e,t)),this}rotate(e){return this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new $e;function Gu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function kr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pm(){let r=kr("canvas");return r.style.display="block",r}var np={};function Ur(r){r in np||(np[r]=!0,console.warn(r))}function Im(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ip=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){let r={enabled:!0,workingColorSpace:en,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[en]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:ip,fromXYZ:sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),r}var st=C0();function ki(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var dr,Or=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=kr("canvas")),dr.width=e.width,dr.height=e.height;let i=dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ki(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Uh(i[o].image)):s.push(Uh(i[o]))}else s=Uh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Uh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Or.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var I0=0,Oh=new T,Gt=class r extends hi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Hn,i=Hn,s=Qt,o=Dn,a=xn,l=ii,c=r.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Qn(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Au;Gt.DEFAULT_ANISOTROPY=1;var Qe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,_=(m+1)/2,E=(h+d)/4,S=(u+x)/4,A=(g+p)/4;return b>v&&b>_?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=E/n,s=S/n):v>_?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=A/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=S/s,i=A/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Gt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jo=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),Qa.subVectors(this.max,Oo),fr.subVectors(e.a,Oo),pr.subVectors(e.b,Oo),mr.subVectors(e.c,Oo),ts.subVectors(pr,fr),ns.subVectors(mr,pr),Ls.subVectors(fr,mr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Ls.z,Ls.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Ls.z,0,-Ls.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Ls.y,Ls.x,0];return!Bh(t,fr,pr,mr,Qa)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,fr,pr,mr,Qa))?!1:(el.crossVectors(ts,ns),t=[el.x,el.y,el.z],Bh(t,fr,pr,mr,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new T,new T,new T,new T,new T,new T,new T,new T],Yn=new T,Ja=new je,fr=new T,pr=new T,mr=new T,ts=new T,ns=new T,Ls=new T,Oo=new T,Qa=new T,el=new T,Ds=new T;function Bh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ds.fromArray(r,s);let a=i.x*Math.abs(Ds.x)+i.y*Math.abs(Ds.y)+i.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var L0=new je,Bo=new T,Fh=new T,Wt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Fh)),this.expandByPoint(Bo.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new T,Hh=new T,tl=new T,is=new T,zh=new T,nl=new T,Vh=new T,_n=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hh.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),is.copy(this.origin).sub(Hh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=is.dot(this.direction),l=-is.dot(tl),c=is.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hh).addScaledVector(tl,d),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,i,s){zh.subVectors(t,e),nl.subVectors(n,e),Vh.crossVectors(zh,nl);let o=this.direction.dot(Vh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,e);let l=a*this.direction.dot(nl.crossVectors(is,nl));if(l<0)return null;let c=a*this.direction.dot(zh.cross(is));if(c<0||l+c>o)return null;let h=-a*is.dot(Vh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,p)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),s=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D0,e,N0)}lookAt(e,t,n){let i=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ss.crossVectors(n,Cn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ss.crossVectors(n,Cn)),ss.normalize(),il.crossVectors(Cn,ss),i[0]=ss.x,i[4]=il.x,i[8]=Cn.x,i[1]=ss.y,i[5]=il.y,i[9]=Cn.y,i[2]=ss.z,i[6]=il.z,i[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],b=n[7],v=n[11],_=n[15],E=i[0],S=i[4],A=i[8],w=i[12],M=i[1],C=i[5],I=i[9],N=i[13],k=i[2],U=i[6],F=i[10],Q=i[14],X=i[3],Z=i[7],se=i[11],ue=i[15];return s[0]=o*E+a*M+l*k+c*X,s[4]=o*S+a*C+l*U+c*Z,s[8]=o*A+a*I+l*F+c*se,s[12]=o*w+a*N+l*Q+c*ue,s[1]=h*E+u*M+d*k+f*X,s[5]=h*S+u*C+d*U+f*Z,s[9]=h*A+u*I+d*F+f*se,s[13]=h*w+u*N+d*Q+f*ue,s[2]=g*E+x*M+p*k+m*X,s[6]=g*S+x*C+p*U+m*Z,s[10]=g*A+x*I+p*F+m*se,s[14]=g*w+x*N+p*Q+m*ue,s[3]=y*E+b*M+v*k+_*X,s[7]=y*S+b*C+v*U+_*Z,s[11]=y*A+b*I+v*F+_*se,s[15]=y*w+b*N+v*Q+_*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+p*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,b=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*m+o*u*m,_=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,E=t*y+n*b+i*v+s*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=y*S,e[1]=(x*d*s-u*p*s-x*i*f+n*p*f+u*i*m-n*d*m)*S,e[2]=(a*p*s-x*l*s+x*i*c-n*p*c-a*i*m+n*l*m)*S,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*S,e[4]=b*S,e[5]=(h*p*s-g*d*s+g*i*f-t*p*f-h*i*m+t*d*m)*S,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*m-t*l*m)*S,e[7]=(o*d*s-h*l*s+h*i*c-t*d*c-o*i*f+t*l*f)*S,e[8]=v*S,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*m-t*u*m)*S,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*m+t*a*m)*S,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=_*S,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*p+t*u*p)*S,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*p-t*a*p)*S,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,p=o*u,m=a*u,y=l*c,b=l*h,v=l*u,_=n.x,E=n.y,S=n.z;return i[0]=(1-(x+m))*_,i[1]=(f+v)*_,i[2]=(g-b)*_,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+m))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(g+b)*S,i[9]=(p-y)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),a=gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Kn.copy(this);let c=1/s,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Jn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Jn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Zo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Jn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Zo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new T,Kn=new Ae,D0=new T(0,0,0),N0=new T(1,1,1),ss=new T,il=new T,Cn=new T,rp=new Ae,op=new Lt,ei=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,ap=new T,xr=new Lt,Ii=new Ae,sl=new T,Fo=new T,U0=new T,O0=new Lt,lp=new T(1,0,0),cp=new T(0,1,0),hp=new T(0,0,1),up={type:"added"},B0={type:"removed"},vr={type:"childadded",child:null},Gh={type:"childremoved",child:null},Mt=class r extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new ei,n=new Lt,i=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ae},normalMatrix:{value:new $e}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Fo,sl,this.up):Ii.lookAt(sl,Fo,this.up),this.quaternion.setFromRotationMatrix(Ii),i&&(Ii.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ii),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Mt.DEFAULT_UP=new T(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new T,Li=new T,Wh=new T,Di=new T,yr=new T,br=new T,dp=new T,Xh=new T,qh=new T,$h=new T,Yh=new Qe,Kh=new Qe,jh=new Qe,Jt=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jn.subVectors(e,t),i.cross(jn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){jn.subVectors(i,t),Li.subVectors(n,t),Wh.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Li),l=jn.dot(Wh),c=Li.dot(Li),h=Li.dot(Wh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Yh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Yh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Yh,s.x),o.addScaledVector(Kh,s.y),o.addScaledVector(jh,s.z),o}static isFrontFacing(e,t,n,i){return jn.subVectors(n,t),Li.subVectors(e,t),jn.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;yr.subVectors(i,n),br.subVectors(s,n),Xh.subVectors(e,n);let l=yr.dot(Xh),c=br.dot(Xh);if(l<=0&&c<=0)return t.copy(n);qh.subVectors(e,i);let h=yr.dot(qh),u=br.dot(qh);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(yr,o);$h.subVectors(e,s);let f=yr.dot($h),g=br.dot($h);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(br,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return dp.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(dp,a);let m=1/(p+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(yr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Zh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Vu(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Zh(o,s,e+1/3),this.g=Zh(o,s,e),this.b=Zh(o,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return st.workingToColorSpace(cn.copy(this),e),Math.round(Xe(cn.r*255,0,255))*65536+Math.round(Xe(cn.g*255,0,255))*256+Math.round(Xe(cn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,s=cn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Pt){st.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(rl);let n=Yo(rs.h,rl.h,t),i=Yo(rs.s,rl.s,t),s=Yo(rs.l,rl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ke;ke.NAMES=Lm;var F0=0,gn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Os,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new T,ol=new me,H0=0,Ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}};var Qo=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},z0=0,Fn=new Ae,Jh=new Mt,_r=new T,Pn=new je,Ho=new je,jt=new T,vt=class r extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Jh.lookAt(e),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Pn.min,Ho.min),Pn.expandByPoint(jt),jt.addVectors(Pn.max,Ho.max),Pn.expandByPoint(jt)):(Pn.expandByPoint(Ho.min),Pn.expandByPoint(Ho.max))}Pn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),jt.add(_r)),i=Math.max(i,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new T,l[A]=new T;let c=new T,h=new T,u=new T,d=new me,f=new me,g=new me,x=new T,p=new T;function m(A,w,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(x),a[w].add(x),a[M].add(x),l[A].add(p),l[w].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,w=y.length;A<w;++A){let M=y[A],C=M.start,I=M.count;for(let N=C,k=C+I;N<k;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new T,v=new T,_=new T,E=new T;function S(A){_.fromBufferAttribute(i,A),E.copy(_);let w=a[A];b.copy(w),b.sub(_.multiplyScalar(_.dot(w))).normalize(),v.crossVectors(E,w);let C=v.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,C)}for(let A=0,w=y.length;A<w;++A){let M=y[A],C=M.start,I=M.count;for(let N=C,k=C+I;N<k;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,s=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fp=new Ae,Ns=new _n,al=new Wt,pp=new T,ll=new T,cl=new T,hl=new T,Qh=new T,ul=new T,mp=new T,dl=new T,ht=class extends Mt{constructor(e=new vt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ul.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Qh.fromBufferAttribute(u,e),o?ul.addScaledVector(Qh,h):ul.addScaledVector(Qh.sub(t),h))}t.add(ul)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),Ns.copy(e.ray).recast(e.near),!(al.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(al,pp)===null||Ns.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(fp.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(fp),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,_=b;v<_;v+=3){let E=a.getX(v),S=a.getX(v+1),A=a.getX(v+2);i=fl(this,m,e,n,c,h,u,E,S,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);i=fl(this,o,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,_=b;v<_;v+=3){let E=v,S=v+1,A=v+2;i=fl(this,m,e,n,c,h,u,E,S,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,b=p+1,v=p+2;i=fl(this,o,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function V0(r,e,t,n,i,s,o,a){let l;if(e.side===qt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===hn,a),l===null)return null;dl.copy(a),dl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(dl);return c<t.near||c>t.far?null:{distance:c,point:dl.clone(),object:r}}function fl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,ll),r.getVertexPosition(l,cl),r.getVertexPosition(c,hl);let h=V0(r,e,t,n,ll,cl,hl,mp);if(h){let u=new T;Jt.getBarycoord(mp,ll,cl,hl,u),i&&(h.uv=Jt.getInterpolatedAttribute(i,a,l,c,u,new me)),s&&(h.uv1=Jt.getInterpolatedAttribute(s,a,l,c,u,new me)),o&&(h.normal=Jt.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};Jt.getNormal(ll,cl,hl,d.normal),h.face=d,h.barycoord=u}return h}var di=class r extends vt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function g(x,p,m,y,b,v,_,E,S,A,w){let M=v/S,C=_/A,I=v/2,N=_/2,k=E/2,U=S+1,F=A+1,Q=0,X=0,Z=new T;for(let se=0;se<F;se++){let ue=se*C-N;for(let Me=0;Me<U;Me++){let Ue=Me*M-I;Z[x]=Ue*y,Z[p]=ue*b,Z[m]=k,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[m]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Me/S),u.push(1-se/A),Q+=1}}for(let se=0;se<A;se++)for(let ue=0;ue<S;ue++){let Me=d+ue+U*se,Ue=d+ue+U*(se+1),ye=d+(ue+1)+U*(se+1),Oe=d+(ue+1)+U*se;l.push(Me,Ue,Oe),l.push(Ue,ye,Oe),X+=6}a.addGroup(f,X,w),f+=X,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function dn(r){let e={};for(let t=0;t<r.length;t++){let n=$s(r[t]);for(let i in n)e[i]=n[i]}return e}function G0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Pa={clone:$s,merge:dn},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=G0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ta=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new T,gp=new me,xp=new me,Vt=class extends ta{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Mr=1,kl=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(wr,Mr,e,t);i.layers=this.layers,this.add(i);let s=new Vt(wr,Mr,e,t);s.layers=this.layers,this.add(s);let o=new Vt(wr,Mr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(wr,Mr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(wr,Mr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(wr,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},na=class extends Gt{constructor(e=[],t=Xs,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ul=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new na(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new di(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:qi});s.uniforms.tEquirect.value=t;let o=new ht(i,s),a=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Qt),new kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},It=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var fi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new T,un=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hr=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,zo=new T,Sr=new T,Tr=new T,Ar=new me,Vo=new me,Dm=new Ae,pl=new T,Go=new T,ml=new T,vp=new me,eu=new me,yp=new me,ia=class extends Mt{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hs(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new un(n,3,0,!1)),Er.setAttribute("uv",new un(n,2,3,!1))}this.geometry=Er,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Dm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Tr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;gl(pl.set(-.5,-.5,0),Tr,o,Sr,i,s),gl(Go.set(.5,-.5,0),Tr,o,Sr,i,s),gl(ml.set(.5,.5,0),Tr,o,Sr,i,s),vp.set(0,0),eu.set(1,0),yp.set(1,1);let a=e.ray.intersectTriangle(pl,Go,ml,!1,zo);if(a===null&&(gl(Go.set(-.5,.5,0),Tr,o,Sr,i,s),eu.set(0,1),a=e.ray.intersectTriangle(pl,ml,Go,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Jt.getInterpolation(zo,pl,Go,ml,vp,eu,yp,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function gl(r,e,t,n,i,s){Ar.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Vo.x=s*Ar.x-i*Ar.y,Vo.y=i*Ar.x+s*Ar.y):Vo.copy(Ar),r.copy(e),r.x+=Vo.x,r.y+=Vo.y,r.applyMatrix4(Dm)}var bp=new T,_p=new Qe,wp=new Qe,$0=new T,Mp=new Ae,xl=new T,tu=new Wt,Ep=new Ae,nu=new _n,sa=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hu,this.bindMatrix=new Ae,this.bindMatrixInverse=new Ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new je),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(i),e.ray.intersectsSphere(tu)!==!1&&(Ep.copy(i).invert(),nu.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;_p.fromBufferAttribute(i.attributes.skinIndex,e),wp.fromBufferAttribute(i.attributes.skinWeight,e),bp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=wp.getComponent(s);if(o!==0){let a=_p.getComponent(s);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($0.copy(bp).applyMatrix4(Mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ra=class extends Gt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Xt,h=Xt,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new Ae,Y0=new Ae,oa=class r{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ae)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ae;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Y0;Sp.multiplyMatrices(a,t[s]),Sp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ra(t,e,e,xn,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zr),this.bones.push(o),this.boneInverses.push(new Ae().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},us=class extends Ke{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Ae,Tp=new Ae,vl=[],Ap=new je,K0=new Ae,Wo=new ht,Xo=new Wt,aa=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new je),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Ap.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Xo.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Rr),Tp.multiplyMatrices(n,Rr),Wo.matrixWorld=Tp,Wo.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=s,l.object=this,t.push(l)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(i*this.count),i,this.count,sc,Vn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new T,j0=new T,Z0=new $e,Zt=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=iu.subVectors(n,t).cross(j0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(iu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z0.getNormalMatrix(e),i=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Wt,J0=new me(.5,.5),yl=new T,ds=class{constructor(e=new Zt,t=new Zt,n=new Zt,i=new Zt,s=new Zt,o=new Zt){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],p=s[10],m=s[11],y=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-o,f-h,m-g,_-y).normalize(),i[1].setComponents(c+o,f+h,m+g,_+y).normalize(),i[2].setComponents(c+a,f+u,m+x,_+b).normalize(),i[3].setComponents(c-a,f-u,m-x,_-b).normalize(),n)i[4].setComponents(l,d,p,v).normalize(),i[5].setComponents(c-l,f-d,m-p,_-v).normalize();else if(i[4].setComponents(c-l,f-d,m-p,_-v).normalize(),t===Jn)i[5].setComponents(c+l,f+d,m+p,_+v).normalize();else if(t===Zo)i[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=J0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yl.x=i.normal.x>0?e.max.x:e.min.x,yl.y=i.normal.y>0?e.max.y:e.min.y,yl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ln=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ol=new T,Bl=new T,Rp=new Ae,qo=new _n,bl=new Wt,su=new T,Cp=new T,Bi=class extends Mt{constructor(e=new vt,t=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ol.fromBufferAttribute(t,i-1),Bl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ol.distanceTo(Bl);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(i),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;Rp.copy(i).invert(),qo.copy(e.ray).applyMatrix4(Rp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=h.getX(x),y=h.getX(x+1),b=_l(this,e,qo,l,m,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(f),m=_l(this,e,qo,l,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=_l(this,e,qo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=_l(this,e,qo,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _l(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Ol.fromBufferAttribute(a,i),Bl.fromBufferAttribute(a,s),t.distanceSqToSegment(Ol,Bl,su,Cp)>n)return;su.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(su);if(!(c<e.near||c>e.far))return{distance:c,point:Cp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Pp=new T,Ip=new T,Fi=class extends Bi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Pp.fromBufferAttribute(t,i),Ip.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Pp.distanceTo(Ip);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},la=class extends Bi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pi=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lp=new Ae,pu=new _n,wl=new Wt,Ml=new T,Hi=class extends Mt{constructor(e=new vt,t=new pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),wl.radius+=s,e.ray.intersectsSphere(wl)===!1)return;Lp.copy(i).invert(),pu.copy(e.ray).applyMatrix4(Lp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let p=c.getX(g);Ml.fromBufferAttribute(u,p),Dp(Ml,p,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ml.fromBufferAttribute(u,g),Dp(Ml,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dp(r,e,t,n,i,s,o){let a=pu.distanceSqToPoint(r);if(a<t){let l=new T;pu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hs=class extends Gt{constructor(e,t,n,i,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var fs=class extends Gt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends Gt{constructor(e,t,n=vs,i,s,o,a=Xt,l=Xt,c,h=Nr,u=1){if(h!==Nr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ha=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Vr=class r extends vt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function y(){let v=new T,_=new T,E=0,S=(t-e)/n;for(let A=0;A<=s;A++){let w=[],M=A/s,C=M*(t-e)+e;for(let I=0;I<=i;I++){let N=I/i,k=N*l+a,U=Math.sin(k),F=Math.cos(k);_.x=C*U,_.y=-M*n+p,_.z=C*F,u.push(_.x,_.y,_.z),v.set(U,S,F).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-M),w.push(g++)}x.push(w)}for(let A=0;A<i;A++)for(let w=0;w<s;w++){let M=x[w][A],C=x[w+1][A],I=x[w+1][A+1],N=x[w][A+1];(e>0||w!==0)&&(h.push(M,C,N),E+=3),(t>0||w!==s-1)&&(h.push(C,I,N),E+=3)}c.addGroup(m,E,0),m+=E}function b(v){let _=g,E=new me,S=new T,A=0,w=v===!0?e:t,M=v===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=i;I++){let k=I/i*l+a,U=Math.cos(k),F=Math.sin(k);S.x=w*F,S.y=p*M,S.z=w*U,u.push(S.x,S.y,S.z),d.push(0,M,0),E.x=U*.5+.5,E.y=F*.5*M+.5,f.push(E.x,E.y),g++}for(let I=0;I<i;I++){let N=_+I,k=C+I;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ua=class r extends Vr{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var El=new T,Sl=new T,ru=new T,Tl=new Jt,zs=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Lr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:p,c:m}=Tl;if(x.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Tl.getNormal(ru),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let b=(y+1)%3,v=u[y],_=u[b],E=Tl[h[y]],S=Tl[h[b]],A=`${v}_${_}`,w=`${_}_${v}`;w in d&&d[w]?(ru.dot(d[w].normal)<=s&&(f.push(E.x,E.y,E.z),f.push(S.x,S.y,S.z)),d[w]=null):A in d||(d[A]={index0:c[y],index1:c[b],normal:ru.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:p}=d[g];El.fromBufferAttribute(a,x),Sl.fromBufferAttribute(a,p),f.push(El.x,El.y,El.z),f.push(Sl.x,Sl.y,Sl.z)}this.setAttribute("position",new wt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var zi=class r extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let b=0;b<c;b++){let v=b*u-s;g.push(v,-y,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let b=y+c*m,v=y+c*(m+1),_=y+1+c*(m+1),E=y+1+c*m;f.push(b,v,E),f.push(v,_,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var da=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new T,s=new T;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,x=d+f;g<x;g+=3)for(let p=0;p<3;p++){let m=a.getX(g+p),y=a.getX(g+(p+1)%3);i.fromBufferAttribute(o,m),s.fromBufferAttribute(o,y),Np(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),Np(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new wt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Np(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var ti=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Al(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Q0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ev(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Nm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:s=e,a=2*t-n;break;case fu:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case du:o=e,l=2*n-t;break;case fu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let _=0;_!==a;++_)s[_]=m*o[h+_]+y*o[c+_]+b*o[l+_]+v*o[u+_];return s}},Gr=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Vl=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Al(t,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Al(e.times,Array),values:Al(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ui:t=this.InterpolantFactoryMethodDiscrete;break;case Oi:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return Oi;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Q0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Cl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Oi;var Gi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ui;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};fa.prototype.ValueTypeName="color";var mi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};mi.prototype.ValueTypeName="number";var Wr=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Lt.slerpFlat(s,0,o,c-a,o,c,l);return s}},zn=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wr(this.times,this.values,this.getValueSize(),e)}};zn.prototype.ValueTypeName="quaternion";zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ui;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends Mn{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="vector";var pa=class{constructor(e="",t=-1,n=[],i=ym){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(nv(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Mn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=ev(l);l=kp(l,1,h),c=kp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let p=[],m=[];Nm(f,p,m,g),p.length!==0&&x.push(new u(d,p,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];p.push(b.time),m.push(b.morphTarget===x?1:0)}i.push(new mi(".morphTargetInfluence["+x+"]",p,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(gi,f+".position",d,"pos",i),n(zn,f+".quaternion",d,"rot",i),n(gi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return fa;case"quaternion":return zn;case"bool":case"boolean":return Gi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function nv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tv(r.type);if(r.times===void 0){let t=[],n=[];Nm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var li={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Gl=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},km=new Gl,xi=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},mu=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=li.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:i});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ni[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,p=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{x+=v.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,S=h.length;E<S;E++){let A=h[E];A.onProgress&&A.onProgress(_)}m.enqueue(v),y()}},b=>{m.error(b)})}}});return new Response(p)}else throw new mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{li.add(`file:${e}`,c);let h=Ni[e];delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,Wl=class extends xi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Cr.get(o);u===void 0&&(u=[],Cr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=kr("img");function l(){h(),t&&t(this);let u=Cr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),li.remove(`image:${e}`);let d=Cr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),li.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ma=class extends xi{constructor(e){super(e)}load(e,t,n,i){let s=new Gt,o=new Wl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Vs=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ga=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ou=new Ae,Up=new T,Op=new T,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=class extends xa{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},va=class extends Vs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bp=new Ae,$o=new T,au=new T,xu=class extends xa{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$o.setFromMatrixPosition(e.matrixWorld),n.position.copy($o),au.copy(n.position),au.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(au),n.updateMatrixWorld(),i.makeTranslation(-$o.x,-$o.y,-$o.z),Bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bp,n.coordinateSystem,n.reversedDepth)}},ya=class extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ni=class extends ta{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends xa{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ba=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lu=new WeakMap,_a=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=li.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(lu.has(o)===!0)i&&i(lu.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),lu.set(l,c),li.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xu="\\[\\]\\.:\\/",iv=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",sv="[^"+Xu.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",qu),ov=/(WCOD+)?/.source.replace("WCOD",sv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),cv=new RegExp("^"+rv+ov+av+lv+"$"),hv=["material","materials","bones","map"],yu=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);hv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=yu;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);var ps=class extends hs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Fp=new Ae,Ws=class{constructor(e,t,n=0,i=1/0){this.ray=new _n(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(e,t=!0,n=[]){return bu(e,this,n,t),n.sort(Hp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)bu(e[i],this,n,t);return n.sort(Hp),n}};function Hp(r,e){return r.distance-e.distance}function bu(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)bu(s[o],e,t,!0)}}var ms=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zp=new T,Rl=new T,Pr=new T,Ir=new T,cu=new T,uv=new T,dv=new T,tn=class{constructor(e=new T,t=new T){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zp.subVectors(e,this.start),Rl.subVectors(this.end,this.start);let n=Rl.dot(Rl),s=Rl.dot(zp)/n;return t&&(s=Xe(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=uv,n=dv){let i=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,h=e.end;Pr.subVectors(c,a),Ir.subVectors(h,l),cu.subVectors(a,l);let u=Pr.dot(Pr),d=Ir.dot(Ir),f=Ir.dot(cu);if(u<=i&&d<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=i)s=0,o=f/d,o=Xe(o,0,1);else{let g=Pr.dot(cu);if(d<=i)o=0,s=Xe(-g/u,0,1);else{let x=Pr.dot(Ir),p=u*d-x*x;p!==0?s=Xe((x*f-g*d)/p,0,1):s=0,o=(x*s+f)/d,o<0?(o=0,s=Xe(-g/u,0,1)):o>1&&(o=1,s=Xe((x-g)/u,0,1))}}return t.copy(a).add(Pr.multiplyScalar(s)),n.copy(l).add(Ir.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var wa=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $u(r,e,t,n){let i=fv(n);switch(t){case Lu:return r*e;case sc:return r*e/i.components*i.byteLength;case rc:return r*e/i.components*i.byteLength;case Nu:return r*e*2/i.components*i.byteLength;case oc:return r*e*2/i.components*i.byteLength;case Du:return r*e*3/i.components*i.byteLength;case xn:return r*e*4/i.components*i.byteLength;case ac:return r*e*4/i.components*i.byteLength;case Ea:case Sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(r,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(r,8)*Math.max(e,8)/2;case dc:case fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Nc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fv(r){switch(r){case ii:case Ru:return{byteLength:1,components:1};case $r:case Cu:case Yr:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case vs:case tc:case Vn:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rg(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function pv(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gv=`#ifdef USE_ALPHAHASH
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
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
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
#endif`,wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,Ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rv=`#ifdef USE_IRIDESCENCE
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
#endif`,Cv=`#ifdef USE_BUMPMAP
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ov=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bv=`#define PI 3.141592653589793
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
} // validated`,Fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hv=`vec3 transformedNormal = objectNormal;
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
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$v=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,fy=`struct PhysicalMaterial {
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ib=`#ifdef USE_SKINNING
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
#endif`,sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mb=`uniform sampler2D t2D;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,wb=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Pb=`#define LAMBERT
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
}`,Ib=`#define LAMBERT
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
}`,Lb=`#define MATCAP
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,Ub=`#define PHONG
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
}`,Ob=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,Fb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,zb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Wb=`#include <common>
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
}`,Xb=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:mv,alphahash_pars_fragment:gv,alphamap_fragment:xv,alphamap_pars_fragment:vv,alphatest_fragment:yv,alphatest_pars_fragment:bv,aomap_fragment:_v,aomap_pars_fragment:wv,batching_pars_vertex:Mv,batching_vertex:Ev,begin_vertex:Sv,beginnormal_vertex:Tv,bsdfs:Av,iridescence_fragment:Rv,bumpmap_pars_fragment:Cv,clipping_planes_fragment:Pv,clipping_planes_pars_fragment:Iv,clipping_planes_pars_vertex:Lv,clipping_planes_vertex:Dv,color_fragment:Nv,color_pars_fragment:kv,color_pars_vertex:Uv,color_vertex:Ov,common:Bv,cube_uv_reflection_fragment:Fv,defaultnormal_vertex:Hv,displacementmap_pars_vertex:zv,displacementmap_vertex:Vv,emissivemap_fragment:Gv,emissivemap_pars_fragment:Wv,colorspace_fragment:Xv,colorspace_pars_fragment:qv,envmap_fragment:$v,envmap_common_pars_fragment:Yv,envmap_pars_fragment:Kv,envmap_pars_vertex:jv,envmap_physical_pars_fragment:ay,envmap_vertex:Zv,fog_vertex:Jv,fog_pars_vertex:Qv,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:hy,lights_phong_pars_fragment:uy,lights_physical_fragment:dy,lights_physical_pars_fragment:fy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:by,map_fragment:_y,map_pars_fragment:wy,map_particle_fragment:My,map_particle_pars_fragment:Ey,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ay,morphcolor_vertex:Ry,morphnormal_vertex:Cy,morphtarget_pars_vertex:Py,morphtarget_vertex:Iy,normal_fragment_begin:Ly,normal_fragment_maps:Dy,normal_pars_fragment:Ny,normal_pars_vertex:ky,normal_vertex:Uy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:zy,opaque_fragment:Vy,packing:Gy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:$y,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Zy,shadowmap_vertex:Jy,shadowmask_pars_fragment:Qy,skinbase_vertex:eb,skinning_pars_vertex:tb,skinning_vertex:nb,skinnormal_vertex:ib,specularmap_fragment:sb,specularmap_pars_fragment:rb,tonemapping_fragment:ob,tonemapping_pars_fragment:ab,transmission_fragment:lb,transmission_pars_fragment:cb,uv_pars_fragment:hb,uv_pars_vertex:ub,uv_vertex:db,worldpos_vertex:fb,background_vert:pb,background_frag:mb,backgroundCube_vert:gb,backgroundCube_frag:xb,cube_vert:vb,cube_frag:yb,depth_vert:bb,depth_frag:_b,distanceRGBA_vert:wb,distanceRGBA_frag:Mb,equirect_vert:Eb,equirect_frag:Sb,linedashed_vert:Tb,linedashed_frag:Ab,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:Pb,meshlambert_frag:Ib,meshmatcap_vert:Lb,meshmatcap_frag:Db,meshnormal_vert:Nb,meshnormal_frag:kb,meshphong_vert:Ub,meshphong_frag:Ob,meshphysical_vert:Bb,meshphysical_frag:Fb,meshtoon_vert:Hb,meshtoon_frag:zb,points_vert:Vb,points_frag:Gb,shadow_vert:Wb,shadow_frag:Xb,sprite_vert:qb,sprite_frag:$b},xe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},vn={basic:{uniforms:dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:dn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:dn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:dn([xe.points,xe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:dn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:dn([xe.common,xe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:dn([xe.sprite,xe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:dn([xe.common,xe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:dn([xe.lights,xe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};vn.physical={uniforms:dn([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Uc={r:0,b:0,g:0},Ys=new ei,Yb=new Ae;function Kb(r,e,t,n,i,s,o){let a=new ke(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,_=g(b);_===null?m(a,l):_&&_.isColor&&(m(_,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(b,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Ma)?(h===void 0&&(h=new ht(new di(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:$s(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ys.copy(v.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(Ys)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==gt,(u!==_||d!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ht(new zi(2,2),new In({name:"BackgroundMaterial",uniforms:$s(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,v){b.getRGB(Uc,Wu(r)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:p,dispose:y}}function jb(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,C,I,N,k){let U=!1,F=u(N,I,C);s!==F&&(s=F,c(s.object)),U=f(M,N,I,k),U&&g(M,N,I,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(M,C,I,N),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,C,I){let N=I.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let F=U[N];return F===void 0&&(F=d(l()),U[N]=F),F}function d(M){let C=[],I=[],N=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,C,I,N){let k=s.attributes,U=C.attributes,F=0,Q=I.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=k[X],ue=U[X];if(ue===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),se===void 0||se.attribute!==ue||ue&&se.data!==ue.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function g(M,C,I,N){let k={},U=C.attributes,F=0,Q=I.getAttributes();for(let X in Q)if(Q[X].location>=0){let se=U[X];se===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(se=M.instanceColor));let ue={};ue.attribute=se,se&&se.data&&(ue.data=se.data),k[X]=ue,F++}s.attributes=k,s.attributesNum=F,s.index=N}function x(){let M=s.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){let I=s.newAttributes,N=s.enabledAttributes,k=s.attributeDivisors;I[M]=1,N[M]===0&&(r.enableVertexAttribArray(M),N[M]=1),k[M]!==C&&(r.vertexAttribDivisor(M,C),k[M]=C)}function y(){let M=s.newAttributes,C=s.enabledAttributes;for(let I=0,N=C.length;I<N;I++)C[I]!==M[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function b(M,C,I,N,k,U,F){F===!0?r.vertexAttribIPointer(M,C,I,k,U):r.vertexAttribPointer(M,C,I,N,k,U)}function v(M,C,I,N){x();let k=N.attributes,U=I.getAttributes(),F=C.defaultAttributeValues;for(let Q in U){let X=U[Q];if(X.location>=0){let Z=k[Q];if(Z===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let se=Z.normalized,ue=Z.itemSize,Me=e.get(Z);if(Me===void 0)continue;let Ue=Me.buffer,ye=Me.type,Oe=Me.bytesPerElement,K=ye===r.INT||ye===r.UNSIGNED_INT||Z.gpuType===tc;if(Z.isInterleavedBufferAttribute){let te=Z.data,we=te.stride,Ne=Z.offset;if(te.isInstancedInterleavedBuffer){for(let Te=0;Te<X.locationSize;Te++)m(X.location+Te,te.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<X.locationSize;Te++)p(X.location+Te);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let Te=0;Te<X.locationSize;Te++)b(X.location+Te,ue/X.locationSize,ye,se,we*Oe,(Ne+ue/X.locationSize*Te)*Oe,K)}else{if(Z.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)m(X.location+te,Z.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<X.locationSize;te++)p(X.location+te);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let te=0;te<X.locationSize;te++)b(X.location+te,ue/X.locationSize,ye,se,ue*Oe,ue/X.locationSize*te*Oe,K)}}else if(F!==void 0){let se=F[Q];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(X.location,se);break;case 3:r.vertexAttrib3fv(X.location,se);break;case 4:r.vertexAttrib4fv(X.location,se);break;default:r.vertexAttrib1fv(X.location,se)}}}}y()}function _(){A();for(let M in n){let C=n[M];for(let I in C){let N=C[I];for(let k in N)h(N[k].object),delete N[k];delete C[I]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let I in C){let N=C[I];for(let k in N)h(N[k].object),delete N[k];delete C[I]}delete n[M.id]}function S(M){for(let C in n){let I=n[C];if(I[M.id]===void 0)continue;let N=I[M.id];for(let k in N)h(N[k].object),delete N[k];delete I[M.id]}}function A(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Zb(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==xn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ii&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Vn&&!A)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:_,maxSamples:E}}function Qb(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Zt,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{let y=s?0:n,b=y*4,v=m.clippingState||null;l.value=v,v=h(g,d,b,f);for(let _=0;_!==b;++_)v[_]=t[_];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,v=f;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function e_(r){let e=new WeakMap;function t(o,a){return a===Ql?o.mapping=Xs:a===ec&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===ec)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Qr=4,Um=[.125,.215,.35,.446,.526,.582],Zs=20,Yu=new ni,Om=new ke,Ku=null,ju=0,Zu=0,Ju=!1,js=(1+Math.sqrt(5))/2,Jr=1/js,Bm=[new T(-js,Jr,0),new T(js,Jr,0),new T(-Jr,0,js),new T(Jr,0,js),new T(0,js,-Jr),new T(0,js,Jr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],t_=new T,Fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=t_}=s;Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,ju,Zu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,Oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Yr,format:xn,colorSpace:en,depthBuffer:!1},i=Fm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(s)),this._blurMaterial=i_(s,e,t)}return i}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Yu)}_sceneToCubeUV(e,t,n,i,s){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Om),u.toneMapping=$i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ot({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),p=new ht(new di,x),m=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,m=!0):(x.color.copy(Om),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let _=this._cubeSize;Oc(i,v*_,b>2?_:0,_,_),u.setRenderTarget(i),m&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Xs||e.mapping===qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Oc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Yu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Bm[(i-s-1)%Bm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zs-1),x=s/g,p=isFinite(s)?1+Math.floor(h*x):Zs;p>Zs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zs}`);let m=[],y=0;for(let S=0;S<Zs;++S){let A=S/x,w=Math.exp(-A*A/2);m.push(w),S===0?y+=w:S<p&&(y+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],_=3*v*(i>b-Qr?i-b+Qr:0),E=4*(this._cubeSize-v);Oc(t,_,E,3*v,2*v),l.setRenderTarget(t),l.render(u,Yu)}};function n_(r){let e=[],t=[],n=[],i=r,s=r-Qr+1+Um.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Qr?l=Um[o-r+Qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),b=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,A=E>2?0:-1,w=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];y.set(w,x*g*E),b.set(d,p*g*E);let M=[E,E,E,E,E,E];v.set(M,m*g*E)}let _=new vt;_.setAttribute("position",new Ke(y,x)),_.setAttribute("uv",new Ke(b,p)),_.setAttribute("faceIndex",new Ke(v,m)),e.push(_),i>Qr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fm(r,e,t){let n=new ui(r,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function i_(r,e,t){let n=new Float32Array(Zs),i=new T(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ld(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Hm(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ld(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function zm(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ld(){return`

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
	`}function s_(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===ec,h=l===Xs||l===qs;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fc(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Fc(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function r_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function o_(r,e,t,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let b=0,v=y.length;b<v;b+=3){let _=y[b+0],E=y[b+1],S=y[b+2];d.push(_,E,E,S,S,_)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let _=b+0,E=b+1,S=b+2;d.push(_,E,E,S,S,_)}}else return;let p=new(Gu(d)?ea:Qo)(d,1);p.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function a_(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*x[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function c_(r,e,t){let n=new WeakMap,i=new Qe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*_*4*u),S=new Jo(E,v,_,u);S.type=Vn,S.needsUpdate=!0;let A=b*4;for(let M=0;M<u;M++){let C=p[M],I=m[M],N=y[M],k=v*_*4*M;for(let U=0;U<C.count;U++){let F=U*A;f===!0&&(i.fromBufferAttribute(C,U),E[k+F+0]=i.x,E[k+F+1]=i.y,E[k+F+2]=i.z,E[k+F+3]=0),g===!0&&(i.fromBufferAttribute(I,U),E[k+F+4]=i.x,E[k+F+5]=i.y,E[k+F+6]=i.z,E[k+F+7]=0),x===!0&&(i.fromBufferAttribute(N,U),E[k+F+8]=i.x,E[k+F+9]=i.y,E[k+F+10]=i.z,E[k+F+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new me(v,_)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function h_(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var og=new Gt,Vm=new ca(1,1),ag=new Jo,lg=new Nl,cg=new na,Gm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),$m=new Float32Array(4);function io(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Gm[i];if(s===void 0&&(s=new Float32Array(i),Gm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function $t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Hc(r,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function u_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function d_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function f_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function p_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function m_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;$m.set(n),r.uniformMatrix2fv(this.addr,!1,$m),Yt(t,n)}}function g_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;qm.set(n),r.uniformMatrix3fv(this.addr,!1,qm),Yt(t,n)}}function x_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if($t(t,n))return;Xm.set(n),r.uniformMatrix4fv(this.addr,!1,Xm),Yt(t,n)}}function v_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function b_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function __(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function w_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function M_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function E_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function S_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function T_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Vm.compareFunction=Hu,s=Vm):s=og,t.setTexture2D(e||s,i)}function A_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lg,i)}function R_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cg,i)}function C_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ag,i)}function P_(r){switch(r){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return __;case 5125:return w_;case 36294:return M_;case 36295:return E_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function I_(r,e){r.uniform1fv(this.addr,e)}function L_(r,e){let t=io(e,this.size,2);r.uniform2fv(this.addr,t)}function D_(r,e){let t=io(e,this.size,3);r.uniform3fv(this.addr,t)}function N_(r,e){let t=io(e,this.size,4);r.uniform4fv(this.addr,t)}function k_(r,e){let t=io(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function U_(r,e){let t=io(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function O_(r,e){let t=io(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function B_(r,e){r.uniform1iv(this.addr,e)}function F_(r,e){r.uniform2iv(this.addr,e)}function H_(r,e){r.uniform3iv(this.addr,e)}function z_(r,e){r.uniform4iv(this.addr,e)}function V_(r,e){r.uniform1uiv(this.addr,e)}function G_(r,e){r.uniform2uiv(this.addr,e)}function W_(r,e){r.uniform3uiv(this.addr,e)}function X_(r,e){r.uniform4uiv(this.addr,e)}function q_(r,e,t){let n=this.cache,i=e.length,s=Hc(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||og,s[o])}function $_(r,e,t){let n=this.cache,i=e.length,s=Hc(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||lg,s[o])}function Y_(r,e,t){let n=this.cache,i=e.length,s=Hc(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||cg,s[o])}function K_(r,e,t){let n=this.cache,i=e.length,s=Hc(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ag,s[o])}function j_(r){switch(r){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return k_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return F_;case 35668:case 35672:return H_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return K_}}var ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}},td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Ym(r,e){r.seq.push(e),r.map[e.id]=e}function Z_(r,e,t){let n=r.name,i=n.length;for(Qu.lastIndex=0;;){let s=Qu.exec(n),o=Qu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ym(t,c===void 0?new ed(a,r,e):new td(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new nd(a),Ym(t,u)),t=u}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Z_(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Km(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var J_=37297,Q_=0;function ew(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jm=new $e;function tw(r){st._getMatrix(jm,st.workingColorSpace,r);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case Ko:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Zm(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ew(r.getShaderSource(e),a)}else return s}function nw(r,e){let t=tw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iw(r,e){let t;switch(e){case um:t="Linear";break;case dm:t="Reinhard";break;case fm:t="Cineon";break;case pm:t="ACESFilmic";break;case gm:t="AgX";break;case xm:t="Neutral";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new T;function sw(){st.getLuminanceCoefficients(Bc);let r=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function ow(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ia(r){return r!==""}function Jm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(r){return r.replace(lw,hw)}var cw=new Map;function hw(r,e){let t=Ze[e];if(t===void 0){let n=cw.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return id(t)}var uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(r){return r.replace(uw,dw)}function dw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function tg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Wp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function pw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mw(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function gw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Tu:e="ENVMAP_BLENDING_MULTIPLY";break;case cm:e="ENVMAP_BLENDING_MIX";break;case hm:e="ENVMAP_BLENDING_ADD";break}return e}function xw(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vw(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fw(t),c=pw(t),h=mw(t),u=gw(t),d=xw(t),f=rw(t),g=ow(s),x=i.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(p=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Ze.tonemapping_pars_fragment:"",t.toneMapping!==$i?iw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,nw("linearToOutputTexel",t.outputColorSpace),sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=id(o),o=Jm(o,t),o=Qm(o,t),a=id(a),a=Jm(a,t),a=Qm(a,t),o=eg(o),a=eg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+p+o,v=y+m+a,_=Km(i,i.VERTEX_SHADER,b),E=Km(i,i.FRAGMENT_SHADER,v);i.attachShader(x,_),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(C){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(_)||"",k=i.getShaderInfoLog(E)||"",U=I.trim(),F=N.trim(),Q=k.trim(),X=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,_,E);else{let se=Zm(i,_,"vertex"),ue=Zm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+se+`
`+ue)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||Q==="")&&(Z=!1);Z&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:F,prefix:p},fragmentShader:{log:Q,prefix:m}})}i.deleteShader(_),i.deleteShader(E),A=new eo(i,x),w=aw(i,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,J_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}var yw=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=yw++,this.code=e,this.usedTimes=0}};function bw(r,e,t,n,i,s,o){let a=new Br,l=new sd,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,M,C,I,N){let k=I.fog,U=N.geometry,F=w.isMeshStandardMaterial?I.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),X=Q&&Q.mapping===Ma?Q.image.height:null,Z=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ue=se!==void 0?se.length:0,Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let Ue,ye,Oe,K;if(Z){let ft=vn[Z];Ue=ft.vertexShader,ye=ft.fragmentShader}else Ue=w.vertexShader,ye=w.fragmentShader,l.update(w),Oe=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let te=r.getRenderTarget(),we=r.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,He=!!w.map,B=!!w.matcap,L=!!Q,be=!!w.aoMap,de=!!w.lightMap,ge=!!w.bumpMap,ce=!!w.normalMap,Ye=!!w.displacementMap,Se=!!w.emissiveMap,Ve=!!w.metalnessMap,ot=!!w.roughnessMap,at=w.anisotropy>0,D=w.clearcoat>0,R=w.dispersion>0,V=w.iridescence>0,J=w.sheen>0,oe=w.transmission>0,j=at&&!!w.anisotropyMap,De=D&&!!w.clearcoatMap,fe=D&&!!w.clearcoatNormalMap,Ie=D&&!!w.clearcoatRoughnessMap,G=V&&!!w.iridescenceMap,$=V&&!!w.iridescenceThicknessMap,ne=J&&!!w.sheenColorMap,_e=J&&!!w.sheenRoughnessMap,pe=!!w.specularMap,re=!!w.specularColorMap,We=!!w.specularIntensityMap,O=oe&&!!w.transmissionMap,ae=oe&&!!w.thicknessMap,ve=!!w.gradientMap,Ce=!!w.alphaMap,le=w.alphaTest>0,ie=!!w.alphaHash,Le=!!w.extensions,qe=$i;w.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=r.toneMapping);let At={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:Ue,fragmentShader:ye,defines:w.defines,customVertexShaderID:Oe,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?r.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:en,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:B,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:X,aoMap:be,lightMap:de,bumpMap:ge,normalMap:ce,displacementMap:d&&Ye,emissiveMap:Se,normalMapObjectSpace:ce&&w.normalMapType===wm,normalMapTangentSpace:ce&&w.normalMapType===Uu,metalnessMap:Ve,roughnessMap:ot,anisotropy:at,anisotropyMap:j,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:R,iridescence:V,iridescenceMap:G,iridescenceThicknessMap:$,sheen:J,sheenColorMap:ne,sheenRoughnessMap:_e,specularMap:pe,specularColorMap:re,specularIntensityMap:We,transmission:oe,transmissionMap:O,thicknessMap:ae,gradientMap:ve,opaque:w.transparent===!1&&w.blending===Os&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:ie,combine:w.combine,mapUv:He&&x(w.map.channel),aoMapUv:be&&x(w.aoMap.channel),lightMapUv:de&&x(w.lightMap.channel),bumpMapUv:ge&&x(w.bumpMap.channel),normalMapUv:ce&&x(w.normalMap.channel),displacementMapUv:Ye&&x(w.displacementMap.channel),emissiveMapUv:Se&&x(w.emissiveMap.channel),metalnessMapUv:Ve&&x(w.metalnessMap.channel),roughnessMapUv:ot&&x(w.roughnessMap.channel),anisotropyMapUv:j&&x(w.anisotropyMap.channel),clearcoatMapUv:De&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(w.sheenRoughnessMap.channel),specularMapUv:pe&&x(w.specularMap.channel),specularColorMapUv:re&&x(w.specularColorMap.channel),specularIntensityMapUv:We&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:ae&&x(w.thicknessMap.channel),alphaMapUv:Ce&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ce||at),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(He||Ce),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:qe,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&st.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:Se&&w.emissiveMap.isVideoTexture===!0&&st.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rt,flipSided:w.side===qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],C;if(M){let I=vn[M];C=Pa.clone(I.uniforms)}else C=w.uniforms;return C}function _(w,M){let C;for(let I=0,N=h.length;I<N;I++){let k=h[I];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new vw(r,M,w,s),h.push(C)),C}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:_,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:A}}function _w(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ww(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ng(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ig(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,p){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},r[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,g,x,p){let m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||ww),n.length>1&&n.sort(d||ng),i.length>1&&i.sort(d||ng)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Mw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new ig,r.set(n,[o])):i>=s.length?(o=new ig,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Ew(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ke};break;case"SpotLight":t={position:new T,direction:new T,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new T,halfWidth:new T,halfHeight:new T};break}return r[e.id]=t,t}}}function Sw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Tw=0;function Aw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Rw(r){let e=new Ew,t=Sw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let i=new T,s=new Ae,o=new Ae;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,y=0,b=0,v=0,_=0,E=0,S=0;c.sort(Aw);for(let w=0,M=c.length;w<M;w++){let C=c[w],I=C.color,N=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],N);S++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=F,f++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[x]=F;let Q=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,Q.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=U,v++}x++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(I).multiplyScalar(N),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=F,p++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let Q=C.shadow,X=t.get(C);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(N),F.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=F,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==_||A.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=_,A.numLightProbes=S,n.version=Tw++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let b=c[m];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function sg(r){let e=new Rw(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Cw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new sg(r),e.set(i,[a])):s>=o.length?(a=new sg(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iw=`uniform sampler2D shadow_pass;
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
}`;function Lw(r,e,t){let n=new ds,i=new me,s=new me,o=new Qe,a=new Fl({depthPacking:_m}),l=new Hl,c={},h=t.maxTextureSize,u={[hn]:qt,[qt]:hn,[Rt]:Rt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Pw,fragmentShader:Iw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let m=this.type;this.render=function(E,S,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let w=r.getRenderTarget(),M=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(qi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=m!==vi&&this.type===vi,k=m===vi&&this.type!==vi;for(let U=0,F=E.length;U<F;U++){let Q=E[U],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let Z=X.getFrameExtents();if(i.multiply(Z),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,X.mapSize.y=s.y)),X.map===null||N===!0||k===!0){let ue=this.type!==vi?{minFilter:Xt,magFilter:Xt}:{};X.map!==null&&X.map.dispose(),X.map=new ui(i.x,i.y,ue),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();let se=X.getViewportCount();for(let ue=0;ue<se;ue++){let Me=X.getViewport(ue);o.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),I.viewport(o),X.updateMatrices(Q,ue),n=X.getFrustum(),v(S,A,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===vi&&y(X,A),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(w,M,C)};function y(E,S){let A=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ui(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(S,null,A,f,x,null)}function b(E,S,A,w){let M=null,C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=M.uuid,N=S.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let U=k[N];U===void 0&&(U=M.clone(),k[N]=U,S.addEventListener("dispose",_)),M=U}if(M.visible=S.visible,M.wireframe=S.wireframe,w===vi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=r.properties.get(M);I.light=A}return M}function v(E,S,A,w,M){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let N=e.update(E),k=E.material;if(Array.isArray(k)){let U=N.groups;for(let F=0,Q=U.length;F<Q;F++){let X=U[F],Z=k[X.materialIndex];if(Z&&Z.visible){let se=b(E,Z,w,M);E.onBeforeShadow(r,E,S,A,N,se,X),r.renderBufferDirect(A,null,N,se,E,X),E.onAfterShadow(r,E,S,A,N,se,X)}}}else if(k.visible){let U=b(E,k,w,M);E.onBeforeShadow(r,E,S,A,N,U,null),r.renderBufferDirect(A,null,N,U,E,null),E.onAfterShadow(r,E,S,A,N,U,null)}}let I=E.children;for(let N=0,k=I.length;N<k;N++)v(I[N],S,A,w,M)}function _(E){E.target.removeEventListener("dispose",_);for(let A in c){let w=c[A],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Dw={[ql]:$l,[Yl]:Zl,[Kl]:Jl,[Bs]:jl,[$l]:ql,[Zl]:Yl,[Jl]:Kl,[jl]:Bs};function Nw(r,e){function t(){let O=!1,ae=new Qe,ve=null,Ce=new Qe(0,0,0,0);return{setMask:function(le){ve!==le&&!O&&(r.colorMask(le,le,le,le),ve=le)},setLocked:function(le){O=le},setClear:function(le,ie,Le,qe,At){At===!0&&(le*=qe,ie*=qe,Le*=qe),ae.set(le,ie,Le,qe),Ce.equals(ae)===!1&&(r.clearColor(le,ie,Le,qe),Ce.copy(ae))},reset:function(){O=!1,ve=null,Ce.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,ve=null,Ce=null,le=null;return{setReversed:function(ie){if(ae!==ie){let Le=e.get("EXT_clip_control");ie?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ae=ie;let qe=le;le=null,this.setClear(qe)}},getReversed:function(){return ae},setTest:function(ie){ie?te(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(ie){ve!==ie&&!O&&(r.depthMask(ie),ve=ie)},setFunc:function(ie){if(ae&&(ie=Dw[ie]),Ce!==ie){switch(ie){case ql:r.depthFunc(r.NEVER);break;case $l:r.depthFunc(r.ALWAYS);break;case Yl:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case Kl:r.depthFunc(r.EQUAL);break;case jl:r.depthFunc(r.GEQUAL);break;case Zl:r.depthFunc(r.GREATER);break;case Jl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ce=ie}},setLocked:function(ie){O=ie},setClear:function(ie){le!==ie&&(ae&&(ie=1-ie),r.clearDepth(ie),le=ie)},reset:function(){O=!1,ve=null,Ce=null,le=null,ae=!1}}}function i(){let O=!1,ae=null,ve=null,Ce=null,le=null,ie=null,Le=null,qe=null,At=null;return{setTest:function(ft){O||(ft?te(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(ft){ae!==ft&&!O&&(r.stencilMask(ft),ae=ft)},setFunc:function(ft,Ri,ai){(ve!==ft||Ce!==Ri||le!==ai)&&(r.stencilFunc(ft,Ri,ai),ve=ft,Ce=Ri,le=ai)},setOp:function(ft,Ri,ai){(ie!==ft||Le!==Ri||qe!==ai)&&(r.stencilOp(ft,Ri,ai),ie=ft,Le=Ri,qe=ai)},setLocked:function(ft){O=ft},setClear:function(ft){At!==ft&&(r.clearStencil(ft),At=ft)},reset:function(){O=!1,ae=null,ve=null,Ce=null,le=null,ie=null,Le=null,qe=null,At=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,y=null,b=null,v=null,_=null,E=null,S=new ke(0,0,0),A=0,w=!1,M=null,C=null,I=null,N=null,k=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=Q>=2);let Z=null,se={},ue=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),Ue=new Qe().fromArray(ue),ye=new Qe().fromArray(Me);function Oe(O,ae,ve,Ce){let le=new Uint8Array(4),ie=r.createTexture();r.bindTexture(O,ie),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<ve;Le++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,Ce,0,r.RGBA,r.UNSIGNED_BYTE,le):r.texImage2D(ae+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,le);return ie}let K={};K[r.TEXTURE_2D]=Oe(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=Oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=Oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=Oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(r.DEPTH_TEST),o.setFunc(Bs),ge(!1),ce(_u),te(r.CULL_FACE),be(qi);function te(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function we(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Ne(O,ae){return u[O]!==ae?(r.bindFramebuffer(O,ae),u[O]=ae,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ae),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ae),!0):!1}function Te(O,ae){let ve=f,Ce=!1;if(O){ve=d.get(ae),ve===void 0&&(ve=[],d.set(ae,ve));let le=O.textures;if(ve.length!==le.length||ve[0]!==r.COLOR_ATTACHMENT0){for(let ie=0,Le=le.length;ie<Le;ie++)ve[ie]=r.COLOR_ATTACHMENT0+ie;ve.length=le.length,Ce=!0}}else ve[0]!==r.BACK&&(ve[0]=r.BACK,Ce=!0);Ce&&r.drawBuffers(ve)}function He(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let B={[as]:r.FUNC_ADD,[qp]:r.FUNC_SUBTRACT,[$p]:r.FUNC_REVERSE_SUBTRACT};B[Yp]=r.MIN,B[Kp]=r.MAX;let L={[jp]:r.ZERO,[Zp]:r.ONE,[Jp]:r.SRC_COLOR,[Pl]:r.SRC_ALPHA,[sm]:r.SRC_ALPHA_SATURATE,[nm]:r.DST_COLOR,[em]:r.DST_ALPHA,[Qp]:r.ONE_MINUS_SRC_COLOR,[Il]:r.ONE_MINUS_SRC_ALPHA,[im]:r.ONE_MINUS_DST_COLOR,[tm]:r.ONE_MINUS_DST_ALPHA,[rm]:r.CONSTANT_COLOR,[om]:r.ONE_MINUS_CONSTANT_COLOR,[am]:r.CONSTANT_ALPHA,[lm]:r.ONE_MINUS_CONSTANT_ALPHA};function be(O,ae,ve,Ce,le,ie,Le,qe,At,ft){if(O===qi){x===!0&&(we(r.BLEND),x=!1);return}if(x===!1&&(te(r.BLEND),x=!0),O!==Xp){if(O!==p||ft!==w){if((m!==as||v!==as)&&(r.blendEquation(r.FUNC_ADD),m=as,v=as),ft)switch(O){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Mu:r.blendFunc(r.ONE,r.ONE);break;case Eu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Su:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Mu:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,b=null,_=null,E=null,S.set(0,0,0),A=0,p=O,w=ft}return}le=le||ae,ie=ie||ve,Le=Le||Ce,(ae!==m||le!==v)&&(r.blendEquationSeparate(B[ae],B[le]),m=ae,v=le),(ve!==y||Ce!==b||ie!==_||Le!==E)&&(r.blendFuncSeparate(L[ve],L[Ce],L[ie],L[Le]),y=ve,b=Ce,_=ie,E=Le),(qe.equals(S)===!1||At!==A)&&(r.blendColor(qe.r,qe.g,qe.b,At),S.copy(qe),A=At),p=O,w=!1}function de(O,ae){O.side===Rt?we(r.CULL_FACE):te(r.CULL_FACE);let ve=O.side===qt;ae&&(ve=!ve),ge(ve),O.blending===Os&&O.transparent===!1?be(qi):be(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Ce=O.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?te(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function ge(O){M!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),M=O)}function ce(O){O!==Vp?(te(r.CULL_FACE),O!==C&&(O===_u?r.cullFace(r.BACK):O===Gp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),C=O}function Ye(O){O!==I&&(F&&r.lineWidth(O),I=O)}function Se(O,ae,ve){O?(te(r.POLYGON_OFFSET_FILL),(N!==ae||k!==ve)&&(r.polygonOffset(ae,ve),N=ae,k=ve)):we(r.POLYGON_OFFSET_FILL)}function Ve(O){O?te(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function ot(O){O===void 0&&(O=r.TEXTURE0+U-1),Z!==O&&(r.activeTexture(O),Z=O)}function at(O,ae,ve){ve===void 0&&(Z===null?ve=r.TEXTURE0+U-1:ve=Z);let Ce=se[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},se[ve]=Ce),(Ce.type!==O||Ce.texture!==ae)&&(Z!==ve&&(r.activeTexture(ve),Z=ve),r.bindTexture(O,ae||K[O]),Ce.type=O,Ce.texture=ae)}function D(){let O=se[Z];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function R(){try{r.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{r.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{r.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{r.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{r.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{r.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{r.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{r.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(O){Ue.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Ue.copy(O))}function _e(O){ye.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ye.copy(O))}function pe(O,ae){let ve=c.get(ae);ve===void 0&&(ve=new WeakMap,c.set(ae,ve));let Ce=ve.get(O);Ce===void 0&&(Ce=r.getUniformBlockIndex(ae,O.name),ve.set(O,Ce))}function re(O,ae){let Ce=c.get(ae).get(O);l.get(ae)!==Ce&&(r.uniformBlockBinding(ae,Ce,O.__bindingPointIndex),l.set(ae,Ce))}function We(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,se={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,y=null,b=null,v=null,_=null,E=null,S=new ke(0,0,0),A=0,w=!1,M=null,C=null,I=null,N=null,k=null,Ue.set(0,0,r.canvas.width,r.canvas.height),ye.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:we,bindFramebuffer:Ne,drawBuffers:Te,useProgram:He,setBlending:be,setMaterial:de,setFlipSided:ge,setCullFace:ce,setLineWidth:Ye,setPolygonOffset:Se,setScissorTest:Ve,activeTexture:ot,bindTexture:at,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:V,texImage2D:G,texImage3D:$,updateUBOMapping:pe,uniformBlockBinding:re,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:J,texSubImage3D:oe,compressedTexSubImage2D:j,compressedTexSubImage3D:De,scissor:ne,viewport:_e,reset:We}}function kw(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return f?new OffscreenCanvas(D,R):kr("canvas")}function x(D,R,V){let J=1,oe=at(D);if((oe.width>V||oe.height>V)&&(J=V/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(J*oe.width),De=Math.floor(J*oe.height);u===void 0&&(u=g(j,De));let fe=R?g(j,De):u;return fe.width=j,fe.height=De,fe.getContext("2d").drawImage(D,0,0,j,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+j+"x"+De+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){r.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(D,R,V,J,oe=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=R;if(R===r.RED&&(V===r.FLOAT&&(j=r.R32F),V===r.HALF_FLOAT&&(j=r.R16F),V===r.UNSIGNED_BYTE&&(j=r.R8)),R===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(j=r.R8UI),V===r.UNSIGNED_SHORT&&(j=r.R16UI),V===r.UNSIGNED_INT&&(j=r.R32UI),V===r.BYTE&&(j=r.R8I),V===r.SHORT&&(j=r.R16I),V===r.INT&&(j=r.R32I)),R===r.RG&&(V===r.FLOAT&&(j=r.RG32F),V===r.HALF_FLOAT&&(j=r.RG16F),V===r.UNSIGNED_BYTE&&(j=r.RG8)),R===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(j=r.RG8UI),V===r.UNSIGNED_SHORT&&(j=r.RG16UI),V===r.UNSIGNED_INT&&(j=r.RG32UI),V===r.BYTE&&(j=r.RG8I),V===r.SHORT&&(j=r.RG16I),V===r.INT&&(j=r.RG32I)),R===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(j=r.RGB8UI),V===r.UNSIGNED_SHORT&&(j=r.RGB16UI),V===r.UNSIGNED_INT&&(j=r.RGB32UI),V===r.BYTE&&(j=r.RGB8I),V===r.SHORT&&(j=r.RGB16I),V===r.INT&&(j=r.RGB32I)),R===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),V===r.UNSIGNED_INT&&(j=r.RGBA32UI),V===r.BYTE&&(j=r.RGBA8I),V===r.SHORT&&(j=r.RGBA16I),V===r.INT&&(j=r.RGBA32I)),R===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),R===r.RGBA){let De=oe?Ko:st.getTransfer(J);V===r.FLOAT&&(j=r.RGBA32F),V===r.HALF_FLOAT&&(j=r.RGBA16F),V===r.UNSIGNED_BYTE&&(j=De===gt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(D,R){let V;return D?R===null||R===vs||R===Kr?V=r.DEPTH24_STENCIL8:R===Vn?V=r.DEPTH32F_STENCIL8:R===$r&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vs||R===Kr?V=r.DEPTH_COMPONENT24:R===Vn?V=r.DEPTH_COMPONENT32F:R===$r&&(V=r.DEPTH_COMPONENT16),V}function _(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==Qt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=D.target;R.removeEventListener("dispose",E),A(R),R.isVideoTexture&&h.delete(R)}function S(D){let R=D.target;R.removeEventListener("dispose",S),M(R)}function A(D){let R=n.get(D);if(R.__webglInit===void 0)return;let V=D.source,J=d.get(V);if(J){let oe=J[R.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(D),Object.keys(J).length===0&&d.delete(V)}n.remove(D)}function w(D){let R=n.get(D);r.deleteTexture(R.__webglTexture);let V=D.source,J=d.get(V);delete J[R.__cacheKey],o.memory.textures--}function M(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let oe=0;oe<R.__webglFramebuffer[J].length;oe++)r.deleteFramebuffer(R.__webglFramebuffer[J][oe]);else r.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)r.deleteFramebuffer(R.__webglFramebuffer[J]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=D.textures;for(let J=0,oe=V.length;J<oe;J++){let j=n.get(V[J]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(D)}let C=0;function I(){C=0}function N(){let D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function k(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){let V=n.get(D);if(D.isVideoTexture&&Ve(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,D,R);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+R)}function F(D,R){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){K(V,D,R);return}t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+R)}function Q(D,R){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){K(V,D,R);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+R)}function X(D,R){let V=n.get(D);if(D.version>0&&V.__version!==D.version){te(V,D,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+R)}let Z={[ci]:r.REPEAT,[Hn]:r.CLAMP_TO_EDGE,[ls]:r.MIRRORED_REPEAT},se={[Xt]:r.NEAREST,[qr]:r.NEAREST_MIPMAP_NEAREST,[Yi]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[xs]:r.LINEAR_MIPMAP_NEAREST,[Dn]:r.LINEAR_MIPMAP_LINEAR},ue={[Mm]:r.NEVER,[Cm]:r.ALWAYS,[Em]:r.LESS,[Hu]:r.LEQUAL,[Sm]:r.EQUAL,[Rm]:r.GEQUAL,[Tm]:r.GREATER,[Am]:r.NOTEQUAL};function Me(D,R){if(R.type===Vn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Qt||R.magFilter===xs||R.magFilter===Yi||R.magFilter===Dn||R.minFilter===Qt||R.minFilter===xs||R.minFilter===Yi||R.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Z[R.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Z[R.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Z[R.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,se[R.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,se[R.minFilter]),R.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,ue[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Xt||R.minFilter!==Yi&&R.minFilter!==Dn||R.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ue(D,R){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",E));let J=R.source,oe=d.get(J);oe===void 0&&(oe={},d.set(J,oe));let j=k(R);if(j!==D.__cacheKey){oe[j]===void 0&&(oe[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[j].usedTimes++;let De=oe[D.__cacheKey];De!==void 0&&(oe[D.__cacheKey].usedTimes--,De.usedTimes===0&&w(R)),D.__cacheKey=j,D.__webglTexture=oe[j].texture}return V}function ye(D,R,V){return Math.floor(Math.floor(D/V)/R)}function Oe(D,R,V,J){let j=D.updateRanges;if(j.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,V,J,R.data);else{j.sort(($,ne)=>$.start-ne.start);let De=0;for(let $=1;$<j.length;$++){let ne=j[De],_e=j[$],pe=ne.start+ne.count,re=ye(_e.start,R.width,4),We=ye(ne.start,R.width,4);_e.start<=pe+1&&re===We&&ye(_e.start+_e.count-1,R.width,4)===re?ne.count=Math.max(ne.count,_e.start+_e.count-ne.start):(++De,j[De]=_e)}j.length=De+1;let fe=r.getParameter(r.UNPACK_ROW_LENGTH),Ie=r.getParameter(r.UNPACK_SKIP_PIXELS),G=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let $=0,ne=j.length;$<ne;$++){let _e=j[$],pe=Math.floor(_e.start/4),re=Math.ceil(_e.count/4),We=pe%R.width,O=Math.floor(pe/R.width),ae=re,ve=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,We),r.pixelStorei(r.UNPACK_SKIP_ROWS,O),t.texSubImage2D(r.TEXTURE_2D,0,We,O,ae,ve,V,J,R.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,fe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ie),r.pixelStorei(r.UNPACK_SKIP_ROWS,G)}}function K(D,R,V){let J=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=r.TEXTURE_3D);let oe=Ue(D,R),j=R.source;t.bindTexture(J,D.__webglTexture,r.TEXTURE0+V);let De=n.get(j);if(j.version!==De.__version||oe===!0){t.activeTexture(r.TEXTURE0+V);let fe=st.getPrimaries(st.workingColorSpace),Ie=R.colorSpace===si?null:st.getPrimaries(R.colorSpace),G=R.colorSpace===si||fe===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let $=x(R.image,!1,i.maxTextureSize);$=ot(R,$);let ne=s.convert(R.format,R.colorSpace),_e=s.convert(R.type),pe=b(R.internalFormat,ne,_e,R.colorSpace,R.isVideoTexture);Me(J,R);let re,We=R.mipmaps,O=R.isVideoTexture!==!0,ae=De.__version===void 0||oe===!0,ve=j.dataReady,Ce=_(R,$);if(R.isDepthTexture)pe=v(R.format===jr,R.type),ae&&(O?t.texStorage2D(r.TEXTURE_2D,1,pe,$.width,$.height):t.texImage2D(r.TEXTURE_2D,0,pe,$.width,$.height,0,ne,_e,null));else if(R.isDataTexture)if(We.length>0){O&&ae&&t.texStorage2D(r.TEXTURE_2D,Ce,pe,We[0].width,We[0].height);for(let le=0,ie=We.length;le<ie;le++)re=We[le],O?ve&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,re.width,re.height,ne,_e,re.data):t.texImage2D(r.TEXTURE_2D,le,pe,re.width,re.height,0,ne,_e,re.data);R.generateMipmaps=!1}else O?(ae&&t.texStorage2D(r.TEXTURE_2D,Ce,pe,$.width,$.height),ve&&Oe(R,$,ne,_e)):t.texImage2D(r.TEXTURE_2D,0,pe,$.width,$.height,0,ne,_e,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){O&&ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,pe,We[0].width,We[0].height,$.depth);for(let le=0,ie=We.length;le<ie;le++)if(re=We[le],R.format!==xn)if(ne!==null)if(O){if(ve)if(R.layerUpdates.size>0){let Le=$u(re.width,re.height,R.format,R.type);for(let qe of R.layerUpdates){let At=re.data.subarray(qe*Le/re.data.BYTES_PER_ELEMENT,(qe+1)*Le/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,qe,re.width,re.height,1,ne,At)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,$.depth,ne,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,le,pe,re.width,re.height,$.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ve&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,le,0,0,0,re.width,re.height,$.depth,ne,_e,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,le,pe,re.width,re.height,$.depth,0,ne,_e,re.data)}else{O&&ae&&t.texStorage2D(r.TEXTURE_2D,Ce,pe,We[0].width,We[0].height);for(let le=0,ie=We.length;le<ie;le++)re=We[le],R.format!==xn?ne!==null?O?ve&&t.compressedTexSubImage2D(r.TEXTURE_2D,le,0,0,re.width,re.height,ne,re.data):t.compressedTexImage2D(r.TEXTURE_2D,le,pe,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ve&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,re.width,re.height,ne,_e,re.data):t.texImage2D(r.TEXTURE_2D,le,pe,re.width,re.height,0,ne,_e,re.data)}else if(R.isDataArrayTexture)if(O){if(ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,pe,$.width,$.height,$.depth),ve)if(R.layerUpdates.size>0){let le=$u($.width,$.height,R.format,R.type);for(let ie of R.layerUpdates){let Le=$.data.subarray(ie*le/$.data.BYTES_PER_ELEMENT,(ie+1)*le/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,ne,_e,Le)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ne,_e,$.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,$.width,$.height,$.depth,0,ne,_e,$.data);else if(R.isData3DTexture)O?(ae&&t.texStorage3D(r.TEXTURE_3D,Ce,pe,$.width,$.height,$.depth),ve&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ne,_e,$.data)):t.texImage3D(r.TEXTURE_3D,0,pe,$.width,$.height,$.depth,0,ne,_e,$.data);else if(R.isFramebufferTexture){if(ae)if(O)t.texStorage2D(r.TEXTURE_2D,Ce,pe,$.width,$.height);else{let le=$.width,ie=$.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(r.TEXTURE_2D,Le,pe,le,ie,0,ne,_e,null),le>>=1,ie>>=1}}else if(We.length>0){if(O&&ae){let le=at(We[0]);t.texStorage2D(r.TEXTURE_2D,Ce,pe,le.width,le.height)}for(let le=0,ie=We.length;le<ie;le++)re=We[le],O?ve&&t.texSubImage2D(r.TEXTURE_2D,le,0,0,ne,_e,re):t.texImage2D(r.TEXTURE_2D,le,pe,ne,_e,re);R.generateMipmaps=!1}else if(O){if(ae){let le=at($);t.texStorage2D(r.TEXTURE_2D,Ce,pe,le.width,le.height)}ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,_e,$)}else t.texImage2D(r.TEXTURE_2D,0,pe,ne,_e,$);p(R)&&m(J),De.__version=j.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function te(D,R,V){if(R.image.length!==6)return;let J=Ue(D,R),oe=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+V);let j=n.get(oe);if(oe.version!==j.__version||J===!0){t.activeTexture(r.TEXTURE0+V);let De=st.getPrimaries(st.workingColorSpace),fe=R.colorSpace===si?null:st.getPrimaries(R.colorSpace),Ie=R.colorSpace===si||De===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let G=R.isCompressedTexture||R.image[0].isCompressedTexture,$=R.image[0]&&R.image[0].isDataTexture,ne=[];for(let ie=0;ie<6;ie++)!G&&!$?ne[ie]=x(R.image[ie],!0,i.maxCubemapSize):ne[ie]=$?R.image[ie].image:R.image[ie],ne[ie]=ot(R,ne[ie]);let _e=ne[0],pe=s.convert(R.format,R.colorSpace),re=s.convert(R.type),We=b(R.internalFormat,pe,re,R.colorSpace),O=R.isVideoTexture!==!0,ae=j.__version===void 0||J===!0,ve=oe.dataReady,Ce=_(R,_e);Me(r.TEXTURE_CUBE_MAP,R);let le;if(G){O&&ae&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,We,_e.width,_e.height);for(let ie=0;ie<6;ie++){le=ne[ie].mipmaps;for(let Le=0;Le<le.length;Le++){let qe=le[Le];R.format!==xn?pe!==null?O?ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,qe.width,qe.height,pe,qe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,We,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,qe.width,qe.height,pe,re,qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,We,qe.width,qe.height,0,pe,re,qe.data)}}}else{if(le=R.mipmaps,O&&ae){le.length>0&&Ce++;let ie=at(ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,We,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if($){O?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ne[ie].width,ne[ie].height,pe,re,ne[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,ne[ie].width,ne[ie].height,0,pe,re,ne[ie].data);for(let Le=0;Le<le.length;Le++){let At=le[Le].image[ie].image;O?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,At.width,At.height,pe,re,At.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,We,At.width,At.height,0,pe,re,At.data)}}else{O?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe,re,ne[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,pe,re,ne[ie]);for(let Le=0;Le<le.length;Le++){let qe=le[Le];O?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,pe,re,qe.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,We,pe,re,qe.image[ie])}}}p(R)&&m(r.TEXTURE_CUBE_MAP),j.__version=oe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function we(D,R,V,J,oe,j){let De=s.convert(V.format,V.colorSpace),fe=s.convert(V.type),Ie=b(V.internalFormat,De,fe,V.colorSpace),G=n.get(R),$=n.get(V);if($.__renderTarget=R,!G.__hasExternalTextures){let ne=Math.max(1,R.width>>j),_e=Math.max(1,R.height>>j);oe===r.TEXTURE_3D||oe===r.TEXTURE_2D_ARRAY?t.texImage3D(oe,j,Ie,ne,_e,R.depth,0,De,fe,null):t.texImage2D(oe,j,Ie,ne,_e,0,De,fe,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Se(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,oe,$.__webglTexture,0,Ye(R)):(oe===r.TEXTURE_2D||oe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,oe,$.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(D,R,V){if(r.bindRenderbuffer(r.RENDERBUFFER,D),R.depthBuffer){let J=R.depthTexture,oe=J&&J.isDepthTexture?J.type:null,j=v(R.stencilBuffer,oe),De=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=Ye(R);Se(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe,j,R.width,R.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe,j,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,D)}else{let J=R.textures;for(let oe=0;oe<J.length;oe++){let j=J[oe],De=s.convert(j.format,j.colorSpace),fe=s.convert(j.type),Ie=b(j.internalFormat,De,fe,j.colorSpace),G=Ye(R);V&&Se(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,G,Ie,R.width,R.height):Se(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,G,Ie,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Ie,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let oe=J.__webglTexture,j=Ye(R);if(R.depthTexture.format===Nr)Se(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0);else if(R.depthTexture.format===jr)Se(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function He(D){let R=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let oe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),R.__depthDisposeCallback=oe}R.__boundDepthTexture=J}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=D.texture.mipmaps;J&&J.length>0?Te(R.__webglFramebuffer[0],D):Te(R.__webglFramebuffer,D)}else if(V){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=r.createRenderbuffer(),Ne(R.__webglDepthbuffer[J],D,!1);else{let oe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,j)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),Ne(R.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,j)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function B(D,R,V){let J=n.get(D);R!==void 0&&we(J.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&He(D)}function L(D){let R=D.texture,V=n.get(D),J=n.get(R);D.addEventListener("dispose",S);let oe=D.textures,j=D.isWebGLCubeRenderTarget===!0,De=oe.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=R.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<R.mipmaps.length;Ie++)V.__webglFramebuffer[fe][Ie]=r.createFramebuffer()}else V.__webglFramebuffer[fe]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<R.mipmaps.length;fe++)V.__webglFramebuffer[fe]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(De)for(let fe=0,Ie=oe.length;fe<Ie;fe++){let G=n.get(oe[fe]);G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&Se(D)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<oe.length;fe++){let Ie=oe[fe];V.__webglColorRenderbuffer[fe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let G=s.convert(Ie.format,Ie.colorSpace),$=s.convert(Ie.type),ne=b(Ie.internalFormat,G,$,Ie.colorSpace,D.isXRRenderTarget===!0),_e=Ye(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,ne,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Ne(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Me(r.TEXTURE_CUBE_MAP,R);for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)we(V.__webglFramebuffer[fe][Ie],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else we(V.__webglFramebuffer[fe],D,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(R)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let fe=0,Ie=oe.length;fe<Ie;fe++){let G=oe[fe],$=n.get(G),ne=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ne,$.__webglTexture),Me(ne,G),we(V.__webglFramebuffer,D,G,r.COLOR_ATTACHMENT0+fe,ne,0),p(G)&&m(ne)}t.unbindTexture()}else{let fe=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Me(fe,R),R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)we(V.__webglFramebuffer[Ie],D,R,r.COLOR_ATTACHMENT0,fe,Ie);else we(V.__webglFramebuffer,D,R,r.COLOR_ATTACHMENT0,fe,0);p(R)&&m(fe),t.unbindTexture()}D.depthBuffer&&He(D)}function be(D){let R=D.textures;for(let V=0,J=R.length;V<J;V++){let oe=R[V];if(p(oe)){let j=y(D),De=n.get(oe).__webglTexture;t.bindTexture(j,De),m(j),t.unbindTexture()}}}let de=[],ge=[];function ce(D){if(D.samples>0){if(Se(D)===!1){let R=D.textures,V=D.width,J=D.height,oe=r.COLOR_BUFFER_BIT,j=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=n.get(D),fe=R.length>1;if(fe)for(let G=0;G<R.length;G++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ie=D.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let G=0;G<R.length;G++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=r.STENCIL_BUFFER_BIT)),fe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[G]);let $=n.get(R[G]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0)}r.blitFramebuffer(0,0,V,J,0,0,V,J,oe,r.NEAREST),l===!0&&(de.length=0,ge.length=0,de.push(r.COLOR_ATTACHMENT0+G),D.depthBuffer&&D.resolveDepthBuffer===!1&&(de.push(j),ge.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ge)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),fe)for(let G=0;G<R.length;G++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.RENDERBUFFER,De.__webglColorRenderbuffer[G]);let $=n.get(R[G]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+G,r.TEXTURE_2D,$,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Ye(D){return Math.min(i.maxSamples,D.samples)}function Se(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ve(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function ot(D,R){let V=D.colorSpace,J=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==en&&V!==si&&(st.getTransfer(V)===gt?(J!==xn||oe!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function at(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=B,this.setupRenderTarget=L,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Se}function Uw(r,e){function t(n,i=si){let s,o=st.getTransfer(i);if(n===ii)return r.UNSIGNED_BYTE;if(n===nc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return r.BYTE;if(n===Cu)return r.SHORT;if(n===$r)return r.UNSIGNED_SHORT;if(n===tc)return r.INT;if(n===vs)return r.UNSIGNED_INT;if(n===Vn)return r.FLOAT;if(n===Yr)return r.HALF_FLOAT;if(n===Lu)return r.ALPHA;if(n===Du)return r.RGB;if(n===xn)return r.RGBA;if(n===Nr)return r.DEPTH_COMPONENT;if(n===jr)return r.DEPTH_STENCIL;if(n===sc)return r.RED;if(n===rc)return r.RED_INTEGER;if(n===Nu)return r.RG;if(n===oc)return r.RG_INTEGER;if(n===ac)return r.RGBA_INTEGER;if(n===Ea||n===Sa||n===Ta||n===Aa)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dc||n===fc)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===xc||n===vc||n===yc||n===bc||n===_c||n===wc||n===Mc||n===Ec||n===Sc||n===Tc||n===Ac||n===Rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===mc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Ic)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Cc)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Nc||n===kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Lc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bw=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:Ow,fragmentShader:Bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends hi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new od,m={},y=t.getContextAttributes(),b=null,v=null,_=[],E=[],S=new me,A=null,w=new Vt;w.viewport=new Qe;let M=new Vt;M.viewport=new Qe;let C=[w,M],I=new Xl,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=_[K];return te===void 0&&(te=new Fr,_[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=_[K];return te===void 0&&(te=new Fr,_[K]=te),te.getGripSpace()},this.getHand=function(K){let te=_[K];return te===void 0&&(te=new Fr,_[K]=te),te.getHandSpace()};function U(K){let te=E.indexOf(K.inputSource);if(te===-1)return;let we=_[te];we!==void 0&&(we.update(K.inputSource,K.frame,c||o),we.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<_.length;K++){let te=E[K];te!==null&&(E[K]=null,_[K].disconnect(te))}N=null,k=null,p.reset();for(let K in m)delete m[K];e.setRenderTarget(b),f=null,d=null,u=null,i=null,v=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?jr:Nr,Ne=y.stencil?Kr:vs);let He={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ui(d.textureWidth,d.textureHeight,{format:xn,type:ii,depthTexture:new ca(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ui(f.framebufferWidth,f.framebufferHeight,{format:xn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(K){for(let te=0;te<K.removed.length;te++){let we=K.removed[te],Ne=E.indexOf(we);Ne>=0&&(E[Ne]=null,_[Ne].disconnect(we))}for(let te=0;te<K.added.length;te++){let we=K.added[te],Ne=E.indexOf(we);if(Ne===-1){for(let He=0;He<_.length;He++)if(He>=E.length){E.push(we),Ne=He;break}else if(E[He]===null){E[He]=we,Ne=He;break}if(Ne===-1)break}let Te=_[Ne];Te&&Te.connect(we)}}let X=new T,Z=new T;function se(K,te,we){X.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(we.matrixWorld);let Ne=X.distanceTo(Z),Te=te.projectionMatrix.elements,He=we.projectionMatrix.elements,B=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),be=(Te[9]+1)/Te[5],de=(Te[9]-1)/Te[5],ge=(Te[8]-1)/Te[0],ce=(He[8]+1)/He[0],Ye=B*ge,Se=B*ce,Ve=Ne/(-ge+ce),ot=Ve*-ge;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ot),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let at=B+Ve,D=L+Ve,R=Ye-ot,V=Se+(Ne-ot),J=be*L/D*at,oe=de*L/D*at;K.projectionMatrix.makePerspective(R,V,J,oe,at,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let te=K.near,we=K.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(we=p.depthFar)),I.near=M.near=w.near=te,I.far=M.far=w.far=we,(N!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,k=I.far),I.layers.mask=K.layers.mask|6,w.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let Ne=K.parent,Te=I.cameras;ue(I,Ne);for(let He=0;He<Te.length;He++)ue(Te[He],Ne);Te.length===2?se(I,w,M):I.projectionMatrix.copy(w.projectionMatrix),Me(K,I,Ne)};function Me(K,te,we){we===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(K){return m[K]};let Ue=null;function ye(K,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ne=!1;we.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let L=0;L<we.length;L++){let be=we[L],de=null;if(f!==null)de=f.getViewport(be);else{let ce=u.getViewSubImage(d,be);de=ce.viewport,L===0&&(e.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(v))}let ge=C[L];ge===void 0&&(ge=new Vt,ge.layers.enable(L),ge.viewport=new Qe,C[L]=ge),ge.matrix.fromArray(be.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(be.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(de.x,de.y,de.width,de.height),L===0&&(I.matrix.copy(ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(ge)}let Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(we[0]);L&&L.isValid&&L.texture&&p.init(L,i.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<we.length;L++){let be=we[L].camera;if(be){let de=m[be];de||(de=new ha,m[be]=de);let ge=u.getCameraImage(be);de.sourceTexture=ge}}}}for(let we=0;we<_.length;we++){let Ne=E[we],Te=_[we];Ne!==null&&Te!==void 0&&Te.update(Ne,te,c||o)}Ue&&Ue(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Oe=new rg;Oe.setAnimationLoop(ye),this.setAnimationLoop=function(K){Ue=K},this.dispose=function(){}}},Ks=new ei,Fw=new Ae;function Hw(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Wu(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,Ks.copy(v),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),p.envMapRotation.value.setFromMatrix4(Fw.makeRotationFromEuler(Ks)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zw(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",p));let _=b.program;n.updateUBOMapping(y,_);let E=e.render.frame;s[y.id]!==E&&(d(y),s[y.id]=E)}function h(y){let b=u();y.__bindingPointIndex=b;let v=r.createBuffer(),_=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],v=y.uniforms,_=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let E=0,S=v.length;E<S;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=A.length;w<M;w++){let C=A[w];if(f(C,E,w,_)===!0){let I=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<N.length;U++){let F=N[U],Q=x(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,I+k,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,b,v,_){let E=y.value,S=b+"_"+v;if(_[S]===void 0)return typeof E=="number"||typeof E=="boolean"?_[S]=E:_[S]=E.clone(),!0;{let A=_[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return _[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(y){let b=y.uniforms,v=0,_=16;for(let S=0,A=b.length;S<A;S++){let w=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,C=w.length;M<C;M++){let I=w[M],N=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=N.length;k<U;k++){let F=N[k],Q=x(F),X=v%_,Z=X%Q.boundary,se=X+Z;v+=Z,se!==0&&_-se<Q.storage&&(v+=_-se),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Q.storage}}}let E=v%_;return E>0&&(v+=_-E),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var to=class{constructor(e={}){let{canvas:t=Pm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Pt;let E=0,S=0,A=null,w=-1,M=null,C=new Qe,I=new Qe,N=null,k=new ke(0),U=0,F=t.width,Q=t.height,X=1,Z=null,se=null,ue=new Qe(0,0,F,Q),Me=new Qe(0,0,F,Q),Ue=!1,ye=new ds,Oe=!1,K=!1,te=new Ae,we=new T,Ne=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function B(){return A===null?X:1}let L=n;function be(P,H){return t.getContext(P,H)}try{let P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),L===null){let H="webgl2";if(L=be(H,P),L===null)throw be(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let de,ge,ce,Ye,Se,Ve,ot,at,D,R,V,J,oe,j,De,fe,Ie,G,$,ne,_e,pe,re,We;function O(){de=new r_(L),de.init(),pe=new Uw(L,de),ge=new Jb(L,de,e,pe),ce=new Nw(L,de),ge.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ye=new l_(L),Se=new _w,Ve=new kw(L,de,ce,Se,ge,pe,Ye),ot=new e_(v),at=new s_(v),D=new pv(L),re=new jb(L,D),R=new o_(L,D,Ye,re),V=new h_(L,R,D,Ye),$=new c_(L,ge,Ve),fe=new Qb(Se),J=new bw(v,ot,at,de,ge,re,fe),oe=new Hw(v,Se),j=new Mw,De=new Cw(de),G=new Kb(v,ot,at,ce,V,f,l),Ie=new Lw(v,V,ge),We=new zw(L,Ye,ge,ce),ne=new Zb(L,de,Ye),_e=new a_(L,de,Ye),Ye.programs=J.programs,v.capabilities=ge,v.extensions=de,v.properties=Se,v.renderLists=j,v.shadowMap=Ie,v.state=ce,v.info=Ye}O();let ae=new ad(v,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=de.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=de.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(P){P!==void 0&&(X=P,this.setSize(F,Q,!1))},this.getSize=function(P){return P.set(F,Q)},this.setSize=function(P,H,q=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,Q=H,t.width=Math.floor(P*X),t.height=Math.floor(H*X),q===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(F*X,Q*X).floor()},this.setDrawingBufferSize=function(P,H,q){F=P,Q=H,X=q,t.width=Math.floor(P*q),t.height=Math.floor(H*q),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ue)},this.setViewport=function(P,H,q,Y){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,H,q,Y),ce.viewport(C.copy(ue).multiplyScalar(X).round())},this.getScissor=function(P){return P.copy(Me)},this.setScissor=function(P,H,q,Y){P.isVector4?Me.set(P.x,P.y,P.z,P.w):Me.set(P,H,q,Y),ce.scissor(I.copy(Me).multiplyScalar(X).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(P){ce.setScissorTest(Ue=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,q=!0){let Y=0;if(P){let z=!1;if(A!==null){let he=A.texture.format;z=he===ac||he===oc||he===rc}if(z){let he=A.texture.type,Ee=he===ii||he===vs||he===$r||he===Kr||he===nc||he===ic,Pe=G.getClearColor(),Re=G.getClearAlpha(),ze=Pe.r,Ge=Pe.g,Be=Pe.b;Ee?(g[0]=ze,g[1]=Ge,g[2]=Be,g[3]=Re,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=ze,x[1]=Ge,x[2]=Be,x[3]=Re,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}H&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),G.dispose(),j.dispose(),De.dispose(),Se.dispose(),ot.dispose(),at.dispose(),V.dispose(),re.dispose(),We.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ai),ae.removeEventListener("sessionend",Yf),Ps.stop()};function ve(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let P=Ye.autoReset,H=Ie.enabled,q=Ie.autoUpdate,Y=Ie.needsUpdate,z=Ie.type;O(),Ye.autoReset=P,Ie.enabled=H,Ie.autoUpdate=q,Ie.needsUpdate=Y,Ie.type=z}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ie(P){let H=P.target;H.removeEventListener("dispose",ie),Le(H)}function Le(P){qe(P),Se.remove(P)}function qe(P){let H=Se.get(P).programs;H!==void 0&&(H.forEach(function(q){J.releaseProgram(q)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,q,Y,z,he){H===null&&(H=Te);let Ee=z.isMesh&&z.matrixWorld.determinant()<0,Pe=a0(P,H,q,Y,z);ce.setMaterial(Y,Ee);let Re=q.index,ze=1;if(Y.wireframe===!0){if(Re=R.getWireframeAttribute(q),Re===void 0)return;ze=2}let Ge=q.drawRange,Be=q.attributes.position,it=Ge.start*ze,xt=(Ge.start+Ge.count)*ze;he!==null&&(it=Math.max(it,he.start*ze),xt=Math.min(xt,(he.start+he.count)*ze)),Re!==null?(it=Math.max(it,0),xt=Math.min(xt,Re.count)):Be!=null&&(it=Math.max(it,0),xt=Math.min(xt,Be.count));let Ut=xt-it;if(Ut<0||Ut===1/0)return;re.setup(z,Y,Pe,q,Re);let Ct,_t=ne;if(Re!==null&&(Ct=D.get(Re),_t=_e,_t.setIndex(Ct)),z.isMesh)Y.wireframe===!0?(ce.setLineWidth(Y.wireframeLinewidth*B()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(z.isLine){let Fe=Y.linewidth;Fe===void 0&&(Fe=1),ce.setLineWidth(Fe*B()),z.isLineSegments?_t.setMode(L.LINES):z.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else z.isPoints?_t.setMode(L.POINTS):z.isSprite&&_t.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))_t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Fe=z._multiDrawStarts,Dt=z._multiDrawCounts,lt=z._multiDrawCount,An=Re?D.get(Re).bytesPerElement:1,ur=Se.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<lt;Rn++)ur.setValue(L,"_gl_DrawID",Rn),_t.render(Fe[Rn]/An,Dt[Rn])}else if(z.isInstancedMesh)_t.renderInstances(it,Ut,z.count);else if(q.isInstancedBufferGeometry){let Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Fe);_t.renderInstances(it,Ut,Dt)}else _t.render(it,Ut)};function At(P,H,q){P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=qt,P.needsUpdate=!0,Za(P,H,q),P.side=hn,P.needsUpdate=!0,Za(P,H,q),P.side=Rt):Za(P,H,q)}this.compile=function(P,H,q=null){q===null&&(q=P),m=De.get(q),m.init(H),b.push(m),q.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),P!==q&&P.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let Y=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let Ee=0;Ee<he.length;Ee++){let Pe=he[Ee];At(Pe,q,z),Y.add(Pe)}else At(he,q,z),Y.add(he)}),m=b.pop(),Y},this.compileAsync=function(P,H,q=null){let Y=this.compile(P,H,q);return new Promise(z=>{function he(){if(Y.forEach(function(Ee){Se.get(Ee).currentProgram.isReady()&&Y.delete(Ee)}),Y.size===0){z(P);return}setTimeout(he,10)}de.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ft=null;function Ri(P){ft&&ft(P)}function ai(){Ps.stop()}function Yf(){Ps.start()}let Ps=new rg;Ps.setAnimationLoop(Ri),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(P){ft=P,ae.setAnimationLoop(P),P===null?Ps.stop():Ps.start()},ae.addEventListener("sessionstart",ai),ae.addEventListener("sessionend",Yf),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(H),H=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,H,A),m=De.get(P,b.length),m.init(H),b.push(m),te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ye.setFromProjectionMatrix(te,Jn,H.reversedDepth),K=this.localClippingEnabled,Oe=fe.init(this.clippingPlanes,K),p=j.get(P,y.length),p.init(),y.push(p),ae.enabled===!0&&ae.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Lh(he,H,-1/0,v.sortObjects)}Lh(P,H,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Z,se),He=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,He&&G.addToRenderList(p,P),this.info.render.frame++,Oe===!0&&fe.beginShadows();let q=m.state.shadowsArray;Ie.render(q,P,H),Oe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(m.setupLights(),H.isArrayCamera){let he=H.cameras;if(z.length>0)for(let Ee=0,Pe=he.length;Ee<Pe;Ee++){let Re=he[Ee];jf(Y,z,P,Re)}He&&G.render(P);for(let Ee=0,Pe=he.length;Ee<Pe;Ee++){let Re=he[Ee];Kf(p,P,Re,Re.viewport)}}else z.length>0&&jf(Y,z,P,H),He&&G.render(P),Kf(p,P,H);A!==null&&S===0&&(Ve.updateMultisampleRenderTarget(A),Ve.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(v,P,H),re.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],Oe===!0&&fe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Lh(P,H,q,Y){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ye.intersectsSprite(P)){Y&&Ne.setFromMatrixPosition(P.matrixWorld).applyMatrix4(te);let Ee=V.update(P),Pe=P.material;Pe.visible&&p.push(P,Ee,Pe,q,Ne.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ye.intersectsObject(P))){let Ee=V.update(P),Pe=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ne.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ne.copy(Ee.boundingSphere.center)),Ne.applyMatrix4(P.matrixWorld).applyMatrix4(te)),Array.isArray(Pe)){let Re=Ee.groups;for(let ze=0,Ge=Re.length;ze<Ge;ze++){let Be=Re[ze],it=Pe[Be.materialIndex];it&&it.visible&&p.push(P,Ee,it,q,Ne.z,Be)}}else Pe.visible&&p.push(P,Ee,Pe,q,Ne.z,null)}}let he=P.children;for(let Ee=0,Pe=he.length;Ee<Pe;Ee++)Lh(he[Ee],H,q,Y)}function Kf(P,H,q,Y){let z=P.opaque,he=P.transmissive,Ee=P.transparent;m.setupLightsView(q),Oe===!0&&fe.setGlobalState(v.clippingPlanes,q),Y&&ce.viewport(C.copy(Y)),z.length>0&&ja(z,H,q),he.length>0&&ja(he,H,q),Ee.length>0&&ja(Ee,H,q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function jf(P,H,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new ui(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Yr:ii,minFilter:Dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let he=m.state.transmissionRenderTarget[Y.id],Ee=Y.viewport||C;he.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);let Pe=v.getRenderTarget(),Re=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(he),v.getClearColor(k),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),He&&G.render(q);let Ge=v.toneMapping;v.toneMapping=$i;let Be=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Oe===!0&&fe.setGlobalState(v.clippingPlanes,Y),ja(P,q,Y),Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he),de.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let xt=0,Ut=H.length;xt<Ut;xt++){let Ct=H[xt],_t=Ct.object,Fe=Ct.geometry,Dt=Ct.material,lt=Ct.group;if(Dt.side===Rt&&_t.layers.test(Y.layers)){let An=Dt.side;Dt.side=qt,Dt.needsUpdate=!0,Zf(_t,q,Y,Fe,Dt,lt),Dt.side=An,Dt.needsUpdate=!0,it=!0}}it===!0&&(Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he))}v.setRenderTarget(Pe,Re,ze),v.setClearColor(k,U),Be!==void 0&&(Y.viewport=Be),v.toneMapping=Ge}function ja(P,H,q){let Y=H.isScene===!0?H.overrideMaterial:null;for(let z=0,he=P.length;z<he;z++){let Ee=P[z],Pe=Ee.object,Re=Ee.geometry,ze=Ee.group,Ge=Ee.material;Ge.allowOverride===!0&&Y!==null&&(Ge=Y),Pe.layers.test(q.layers)&&Zf(Pe,H,q,Re,Ge,ze)}}function Zf(P,H,q,Y,z,he){P.onBeforeRender(v,H,q,Y,z,he),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(v,H,q,Y,P,he),z.transparent===!0&&z.side===Rt&&z.forceSinglePass===!1?(z.side=qt,z.needsUpdate=!0,v.renderBufferDirect(q,H,Y,z,P,he),z.side=hn,z.needsUpdate=!0,v.renderBufferDirect(q,H,Y,z,P,he),z.side=Rt):v.renderBufferDirect(q,H,Y,z,P,he),P.onAfterRender(v,H,q,Y,z,he)}function Za(P,H,q){H.isScene!==!0&&(H=Te);let Y=Se.get(P),z=m.state.lights,he=m.state.shadowsArray,Ee=z.state.version,Pe=J.getParameters(P,z.state,he,H,q),Re=J.getProgramCacheKey(Pe),ze=Y.programs;Y.environment=P.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(P.isMeshStandardMaterial?at:ot).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,ze===void 0&&(P.addEventListener("dispose",ie),ze=new Map,Y.programs=ze);let Ge=ze.get(Re);if(Ge!==void 0){if(Y.currentProgram===Ge&&Y.lightsStateVersion===Ee)return Qf(P,Pe),Ge}else Pe.uniforms=J.getUniforms(P),P.onBeforeCompile(Pe,v),Ge=J.acquireProgram(Pe,Re),ze.set(Re,Ge),Y.uniforms=Pe.uniforms;let Be=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Be.clippingPlanes=fe.uniform),Qf(P,Pe),Y.needsLights=c0(P),Y.lightsStateVersion=Ee,Y.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.lightProbe.value=z.state.probe,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.directionalShadowMap.value=z.state.directionalShadowMap,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotShadowMap.value=z.state.spotShadowMap,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMap.value=z.state.pointShadowMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ge,Y.uniformsList=null,Ge}function Jf(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=eo.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Qf(P,H){let q=Se.get(P);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function a0(P,H,q,Y,z){H.isScene!==!0&&(H=Te),Ve.resetTextureUnits();let he=H.fog,Ee=Y.isMeshStandardMaterial?H.environment:null,Pe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:en,Re=(Y.isMeshStandardMaterial?at:ot).get(Y.envMap||Ee),ze=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ge=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,xt=!!q.morphAttributes.color,Ut=$i;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=Ct!==void 0?Ct.length:0,Fe=Se.get(Y),Dt=m.state.lights;if(Oe===!0&&(K===!0||P!==M)){let pn=P===M&&Y.id===w;fe.setState(Y,P,pn)}let lt=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Dt.state.version||Fe.outputColorSpace!==Pe||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Re||Y.fog===!0&&Fe.fog!==he||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==ze||Fe.vertexTangents!==Ge||Fe.morphTargets!==Be||Fe.morphNormals!==it||Fe.morphColors!==xt||Fe.toneMapping!==Ut||Fe.morphTargetsCount!==_t)&&(lt=!0):(lt=!0,Fe.__version=Y.version);let An=Fe.currentProgram;lt===!0&&(An=Za(Y,H,z));let ur=!1,Rn=!1,Uo=!1,Nt=An.getUniforms(),On=Fe.uniforms;if(ce.useProgram(An.program)&&(ur=!0,Rn=!0,Uo=!0),Y.id!==w&&(w=Y.id,Rn=!0),ur||M!==P){ce.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Nt.setValue(L,"projectionMatrix",P.projectionMatrix),Nt.setValue(L,"viewMatrix",P.matrixWorldInverse);let bn=Nt.map.cameraPosition;bn!==void 0&&bn.setValue(L,we.setFromMatrixPosition(P.matrixWorld)),ge.logarithmicDepthBuffer&&Nt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Rn=!0,Uo=!0)}if(z.isSkinnedMesh){Nt.setOptional(L,z,"bindMatrix"),Nt.setOptional(L,z,"bindMatrixInverse");let pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Nt.setValue(L,"boneTexture",pn.boneTexture,Ve))}z.isBatchedMesh&&(Nt.setOptional(L,z,"batchingTexture"),Nt.setValue(L,"batchingTexture",z._matricesTexture,Ve),Nt.setOptional(L,z,"batchingIdTexture"),Nt.setValue(L,"batchingIdTexture",z._indirectTexture,Ve),Nt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(L,"batchingColorTexture",z._colorsTexture,Ve));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&$.update(z,q,An),(Rn||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,Nt.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(On.envMap.value=Re,On.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(On.envMapIntensity.value=H.environmentIntensity),Rn&&(Nt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&l0(On,Uo),he&&Y.fog===!0&&oe.refreshFogUniforms(On,he),oe.refreshMaterialUniforms(On,Y,X,Q,m.state.transmissionRenderTarget[P.id]),eo.upload(L,Jf(Fe),On,Ve)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(eo.upload(L,Jf(Fe),On,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(L,"center",z.center),Nt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(L,"normalMatrix",z.normalMatrix),Nt.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let pn=Y.uniformsGroups;for(let bn=0,Dh=pn.length;bn<Dh;bn++){let Is=pn[bn];We.update(Is,An),We.bind(Is,An)}}return An}function l0(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function c0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,H,q){let Y=Se.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Se.get(P.texture).__webglTexture=H,Se.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let q=Se.get(P);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let h0=L.createFramebuffer();this.setRenderTarget=function(P,H=0,q=0){A=P,E=H,S=q;let Y=!0,z=null,he=!1,Ee=!1;if(P){let Re=Se.get(P);if(Re.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)Ve.setupRenderTarget(P);else if(Re.__hasExternalTextures)Ve.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Be=P.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&Se.has(Be)&&(P.width!==Be.image.width||P.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(P)}}let ze=P.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ee=!0);let Ge=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ge[H])?z=Ge[H][q]:z=Ge[H],he=!0):P.samples>0&&Ve.useMultisampledRTT(P)===!1?z=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[q]:z=Ge,C.copy(P.viewport),I.copy(P.scissor),N=P.scissorTest}else C.copy(ue).multiplyScalar(X).floor(),I.copy(Me).multiplyScalar(X).floor(),N=Ue;if(q!==0&&(z=h0),ce.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&ce.drawBuffers(P,z),ce.viewport(C),ce.scissor(I),ce.setScissorTest(N),he){let Re=Se.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,q)}else if(Ee){let Re=H;for(let ze=0;ze<P.textures.length;ze++){let Ge=Se.get(P.textures[ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,q,Re)}}else if(P!==null&&q!==0){let Re=Se.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(P,H,q,Y,z,he,Ee,Pe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){ce.bindFramebuffer(L.FRAMEBUFFER,Re);try{let ze=P.textures[Pe],Ge=ze.format,Be=ze.type;if(!ge.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Y&&q>=0&&q<=P.height-z&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(H,q,Y,z,pe.convert(Ge),pe.convert(Be),he))}finally{let ze=A!==null?Se.get(A).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(P,H,q,Y,z,he,Ee,Pe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(H>=0&&H<=P.width-Y&&q>=0&&q<=P.height-z){ce.bindFramebuffer(L.FRAMEBUFFER,Re);let ze=P.textures[Pe],Ge=ze.format,Be=ze.type;if(!ge.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(H,q,Y,z,pe.convert(Ge),pe.convert(Be),0);let xt=A!==null?Se.get(A).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,xt);let Ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Im(L,Ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(it),L.deleteSync(Ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,q=0){let Y=Math.pow(2,-q),z=Math.floor(P.image.width*Y),he=Math.floor(P.image.height*Y),Ee=H!==null?H.x:0,Pe=H!==null?H.y:0;Ve.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ee,Pe,z,he),ce.unbindTexture()};let u0=L.createFramebuffer(),d0=L.createFramebuffer();this.copyTextureToTexture=function(P,H,q=null,Y=null,z=0,he=null){he===null&&(z!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=z,z=0):he=0);let Ee,Pe,Re,ze,Ge,Be,it,xt,Ut,Ct=P.isCompressedTexture?P.mipmaps[he]:P.image;if(q!==null)Ee=q.max.x-q.min.x,Pe=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,Ge=q.min.y,Be=q.isBox3?q.min.z:0;else{let Bn=Math.pow(2,-z);Ee=Math.floor(Ct.width*Bn),Pe=Math.floor(Ct.height*Bn),P.isDataArrayTexture?Re=Ct.depth:P.isData3DTexture?Re=Math.floor(Ct.depth*Bn):Re=1,ze=0,Ge=0,Be=0}Y!==null?(it=Y.x,xt=Y.y,Ut=Y.z):(it=0,xt=0,Ut=0);let _t=pe.convert(H.format),Fe=pe.convert(H.type),Dt;H.isData3DTexture?(Ve.setTexture3D(H,0),Dt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ve.setTexture2DArray(H,0),Dt=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(H,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),An=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ur=L.getParameter(L.UNPACK_SKIP_PIXELS),Rn=L.getParameter(L.UNPACK_SKIP_ROWS),Uo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let Nt=P.isDataArrayTexture||P.isData3DTexture,On=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let Bn=Se.get(P),pn=Se.get(H),bn=Se.get(Bn.__renderTarget),Dh=Se.get(pn.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,bn.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let Is=0;Is<Re;Is++)Nt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,z,Be+Is),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(H).__webglTexture,he,Ut+Is)),L.blitFramebuffer(ze,Ge,Ee,Pe,it,xt,Ee,Pe,L.DEPTH_BUFFER_BIT,L.NEAREST);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||Se.has(P)){let Bn=Se.get(P),pn=Se.get(H);ce.bindFramebuffer(L.READ_FRAMEBUFFER,u0),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,d0);for(let bn=0;bn<Re;bn++)Nt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,z,Be+bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,z),On?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,he,Ut+bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,he),z!==0?L.blitFramebuffer(ze,Ge,Ee,Pe,it,xt,Ee,Pe,L.COLOR_BUFFER_BIT,L.NEAREST):On?L.copyTexSubImage3D(Dt,he,it,xt,Ut+bn,ze,Ge,Ee,Pe):L.copyTexSubImage2D(Dt,he,it,xt,ze,Ge,Ee,Pe);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else On?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Dt,he,it,xt,Ut,Ee,Pe,Re,_t,Fe,Ct.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,he,it,xt,Ut,Ee,Pe,Re,_t,Ct.data):L.texSubImage3D(Dt,he,it,xt,Ut,Ee,Pe,Re,_t,Fe,Ct):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,it,xt,Ee,Pe,_t,Fe,Ct.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,it,xt,Ct.width,Ct.height,_t,Ct.data):L.texSubImage2D(L.TEXTURE_2D,he,it,xt,Ee,Pe,_t,Fe,Ct);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,An),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ur),L.pixelStorei(L.UNPACK_SKIP_ROWS,Rn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Uo),he===0&&H.generateMipmaps&&L.generateMipmap(Dt),ce.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&Ve.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ve.setTextureCube(P,0):P.isData3DTexture?Ve.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ve.setTexture2DArray(P,0):Ve.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,ce.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var hg={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Qs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new dd(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new Sd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let s=new ud,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](s));s.setPlugins(o),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,i,s,t)})}},et={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},cd="KHR_mesh_quantization",Nn={};Nn[Xt]=et.NEAREST;Nn[qr]=et.NEAREST_MIPMAP_NEAREST;Nn[Yi]=et.NEAREST_MIPMAP_LINEAR;Nn[Qt]=et.LINEAR;Nn[xs]=et.LINEAR_MIPMAP_NEAREST;Nn[Dn]=et.LINEAR_MIPMAP_LINEAR;Nn[Hn]=et.CLAMP_TO_EDGE;Nn[ci]=et.REPEAT;Nn[ls]=et.MIRRORED_REPEAT;var ug={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Vw=new ke,dg=12,Gw=1179937895,Ww=2,fg=8,Xw=1313821514,qw=5130562;function La(r,e){return r.length===e.length&&r.every(function(t,n){return t===e[n]})}function $w(r){return new TextEncoder().encode(r).buffer}function Yw(r){return La(r.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function Kw(r,e,t){let n={min:new Array(r.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(r.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let s=0;s<r.itemSize;s++){let o;r.itemSize>4?o=r.array[i*r.itemSize+s]:(s===0?o=r.getX(i):s===1?o=r.getY(i):s===2?o=r.getZ(i):s===3&&(o=r.getW(i)),r.normalized===!0&&(o=Sn.normalize(o,r.array))),n.min[s]=Math.min(n.min[s],o),n.max[s]=Math.max(n.max[s],o)}return n}function mg(r){return Math.ceil(r/4)*4}function hd(r,e=0){let t=mg(r.byteLength);if(t!==r.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(r)),e!==0)for(let i=r.byteLength;i<t;i++)n[i]=e;return n.buffer}return r}function pg(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function jw(r,e){if(typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),r.convertToBlob({type:e,quality:t})}else return new Promise(t=>r.toBlob(t,e))}var ud=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let i=this,s=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let f=hd(d.result),g=new DataView(new ArrayBuffer(fg));g.setUint32(0,f.byteLength,!0),g.setUint32(4,qw,!0);let x=hd($w(JSON.stringify(o)),32),p=new DataView(new ArrayBuffer(fg));p.setUint32(0,x.byteLength,!0),p.setUint32(4,Xw,!0);let m=new ArrayBuffer(dg),y=new DataView(m);y.setUint32(0,Gw,!0),y.setUint32(4,Ww,!0);let b=dg+p.byteLength+x.byteLength+g.byteLength+f.byteLength;y.setUint32(8,b,!0);let v=new Blob([m,p,x,g,f],{type:"application/octet-stream"}),_=new FileReader;_.readAsArrayBuffer(v),_.onloadend=function(){t(_.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let f=d.result;o.buffers[0].uri=f,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in s.gltfExtensions)t.extensions[o]=s.gltfExtensions[o],i[o]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new T;for(let i=0,s=e.count;i<s;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new T;for(let s=0,o=n.count;s<o;s++)i.fromBufferAttribute(n,s),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(s,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===Pt?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Hs&&(e=await this.decompressTextureAsync(e)),t instanceof Hs&&(t=await this.decompressTextureAsync(t));let i=e?e.image:null,s=t?t.image:null,o=Math.max(i?i.width:0,s?s.width:0),a=Math.max(i?i.height:0,s?s.height:0),l=pg();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let f=n(e),g=c.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)h.data[x]=f(g[x]/256)*256}if(s){c.drawImage(s,0,0,o,a);let f=n(t),g=c.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)h.data[x]=f(g[x]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new cs(l),d.colorSpace=si,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,s){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case et.BYTE:case et.UNSIGNED_BYTE:a=1;break;case et.SHORT:case et.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;s===et.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=mg(i*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let g=n;g<n+i;g++){for(let x=0;x<e.itemSize;x++){let p;e.itemSize>4?p=e.array[g*e.itemSize+x]:(x===0?p=e.getX(g):x===1?p=e.getY(g):x===2?p=e.getZ(g):x===3&&(p=e.getW(g)),e.normalized===!0&&(p=Sn.normalize(p,e.array))),t===et.FLOAT?h.setFloat32(u,p,!0):t===et.INT?h.setInt32(u,p,!0):t===et.UNSIGNED_INT?h.setUint32(u,p,!0):t===et.SHORT?h.setInt16(u,p,!0):t===et.UNSIGNED_SHORT?h.setUint16(u,p,!0):t===et.BYTE?h.setInt8(u,p):t===et.UNSIGNED_BYTE&&h.setUint8(u,p),u+=a}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(d.target=s),s===et.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let o=hd(s.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let s=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=et.FLOAT;else if(e.array.constructor===Int32Array)a=et.INT;else if(e.array.constructor===Uint32Array)a=et.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=et.SHORT;else if(e.array.constructor===Uint16Array)a=et.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=et.BYTE;else if(e.array.constructor===Uint8Array)a=et.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;let l=Kw(e,n,i),c;t!==void 0&&(c=e===t.index?et.ELEMENT_ARRAY_BUFFER:et.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,i,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(u)-1}processImage(e,t,n,i="image/png"){if(e!==null){let s=this,o=s.cache,a=s.json,l=s.options,c=s.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=i+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:i},f=pg();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let g=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,f.height),g.scale(1,-1)),e.data!==void 0){t!==xn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let p=new Uint8ClampedArray(e.height*e.width*4);for(let m=0;m<p.length;m+=4)p[m+0]=e.data[m+0],p[m+1]=e.data[m+1],p[m+2]=e.data[m+2],p[m+3]=e.data[m+3];g.putImageData(new ImageData(p,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(jw(f,i).then(p=>s.processBufferViewImage(p)).then(p=>{d.bufferView=p})):d.uri=Or.getDataURL(f,i);let x=a.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Nn[e.magFilter],minFilter:Nn[e.minFilter],wrapS:Nn[e.wrapS],wrapT:Nn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,s=this.json;if(i.textures.has(e))return i.textures.get(e);s.textures||(s.textures=[]),e instanceof Hs&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=s.textures.push(a)-1;return i.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let i={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let s=e.color.toArray().concat([e.opacity]);if(La(s,[1,1,1,1])||(i.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(i.pbrMetallicRoughness.metallicFactor=e.metalness,i.pbrMetallicRoughness.roughnessFactor=e.roughness):(i.pbrMetallicRoughness.metallicFactor=0,i.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),i.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),i.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(i.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),i.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),i.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),i.occlusionTexture=a}e.transparent?i.alphaMode="BLEND":e.alphaTest>0&&(i.alphaMode="MASK",i.alphaCutoff=e.alphaTest),e.side===Rt&&(i.doubleSided=!0),e.name!==""&&(i.name=e.name),this.serializeUserData(e,i),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,i)});let o=n.materials.push(i)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,_=e.material.length;v<_;v++)i.push(e.material[v].uuid);else i.push(e.material.uuid);let s=i.join(":");if(t.meshes.has(s))return t.meshes.get(s);let o=e.geometry,a;e.isLineSegments?a=et.LINES:e.isLineLoop?a=et.LINE_LOOP:e.isLine?a=et.LINE_STRIP:e.isPoints?a=et.POINTS:a=e.material.wireframe?et.LINES:et.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let g=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let _=o.attributes[v];if(v=d[v]||v.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)||(v="_"+v),t.attributes.has(this.getUID(_))){c[v]=t.attributes.get(this.getUID(_));continue}g=null;let S=_.array;v==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Ke(new Uint16Array(S),_.itemSize,_.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=Qs.Utils.toFloat32BufferAttribute(_));let A=this.processAccessor(g||_,o);A!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,_),c[v]=A,t.attributes.set(this.getUID(_),A))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],_=[],E={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)E[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let A={},w=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[M][S],I=M.toUpperCase(),N=o.attributes[M];if(t.attributes.has(this.getUID(C,!0))){A[I]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let U=0,F=C.count;U<F;U++)for(let Q=0;Q<C.itemSize;Q++)Q===0&&k.setX(U,C.getX(U)-N.getX(U)),Q===1&&k.setY(U,C.getY(U)-N.getY(U)),Q===2&&k.setZ(U,C.getZ(U)-N.getZ(U)),Q===3&&k.setW(U,C.getW(U)-N.getW(U));A[I]=this.processAccessor(k,o),t.attributes.set(this.getUID(N,!0),A[I])}u.push(A),v.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&_.push(E[S])}l.weights=v,_.length>0&&(l.extras={},l.extras.targetNames=_)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let p=!1;if(x&&o.index===null){let v=[];for(let _=0,E=o.attributes.position.count;_<E;_++)v[_]=_;o.setIndex(v),p=!0}let m=x?e.material:[e.material],y=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,_=y.length;v<_;v++){let E={mode:a,attributes:c};if(this.serializeUserData(o,E),u.length>0&&(E.targets=u),o.index!==null){let A=this.getUID(o.index);(y[v].start!==void 0||y[v].count!==void 0)&&(A+=":"+y[v].start+":"+y[v].count),t.attributes.has(A)?E.indices=t.attributes.get(A):(E.indices=this.processAccessor(o.index,o,y[v].start,y[v].count),t.attributes.set(A,E.indices)),E.indices===null&&delete E.indices}let S=await this.processMaterialAsync(m[y[v].materialIndex]);S!==null&&(E.material=S),h.push(E)}p===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(s,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[cd])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let i=e.split("_",1)[0];hg[i]&&hg[i].includes(n)&&(this.extensionsUsed[cd]=!0,this.extensionsRequired[cd]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:Sn.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.type),t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=Qs.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,o=[],a=[];for(let c=0;c<s.length;++c){let h=s[c],u=ct.parseTrackName(h.name),d=ct.findNode(t,u.nodeName),f=ug[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let g=1,x=h.values.length/h.times.length;f===ug.morphTargetInfluences&&(x/=d.morphTargetInfluences.length);let p;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(p="CUBICSPLINE",x/=3):h.getInterpolation()===Ui?p="STEP":p="LINEAR",a.push({input:this.processAccessor(new Ke(h.times,g)),output:this.processAccessor(new Ke(h.values,x)),interpolation:p}),o.push({sampler:a.length-1,target:{node:i.get(d),path:f}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(s.bones.length*16),c=new Ae;for(let u=0;u<s.bones.length;++u)a.push(n.get(s.bones[u])),c.copy(s.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Ke(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;t.nodes||(t.nodes=[]);let s={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();La(a,[0,0,0,1])||(s.rotation=a),La(l,[0,0,0])||(s.translation=l),La(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),Yw(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(s.mesh=a)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(s)-1;if(i.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(s.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,s)}),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);let s=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(i.nodes=s),this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new fi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)e[i]instanceof fi?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},dd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,i=n.json,s=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},s[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},fd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},pd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),s.clearcoatTexture=o}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),s.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},md=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},gd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),s.iridescenceTexture=o}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},xd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),s.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},vd=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),s.thicknessTexture=o}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},yd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},bd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Vw)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),s.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),s.specularColorTexture=o}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},_d=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),s.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),s.sheenColorTexture=o}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},wd=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),s.anisotropyTexture=o}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Md=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Ed=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),s.bumpTexture=o}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Sd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,s=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new Ae,c=new T,h=new Lt,u=new T;for(let f=0;f<i.count;f++)i.getMatrixAt(f,l),l.decompose(c,h,u),c.toArray(s,f*3),h.toArray(o,f*4),u.toArray(a,f*3);let d={TRANSLATION:n.processAccessor(new Ke(s,3)),ROTATION:n.processAccessor(new Ke(o,4)),SCALE:n.processAccessor(new Ke(a,3))};i.instanceColor&&(d._COLOR_0=n.processAccessor(i.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Qs.Utils={insertKeyframe:function(r,e){let n=r.getValueSize(),i=new r.TimeBufferType(r.times.length+1),s=new r.ValueBufferType(r.values.length+n),o=r.createInterpolant(new r.ValueBufferType(n)),a;if(r.times.length===0){i[0]=e;for(let l=0;l<n;l++)s[l]=0;a=0}else if(e<r.times[0]){if(Math.abs(r.times[0]-e)<.001)return 0;i[0]=e,i.set(r.times,1),s.set(o.evaluate(e),0),s.set(r.values,n),a=0}else if(e>r.times[r.times.length-1]){if(Math.abs(r.times[r.times.length-1]-e)<.001)return r.times.length-1;i[i.length-1]=e,i.set(r.times,0),s.set(r.values,0),s.set(o.evaluate(e),r.values.length),a=i.length-1}else for(let l=0;l<r.times.length;l++){if(Math.abs(r.times[l]-e)<.001)return l;if(r.times[l]<e&&r.times[l+1]>e){i.set(r.times.slice(0,l+1),0),i[l+1]=e,i.set(r.times.slice(l+1),l+2),s.set(r.values.slice(0,(l+1)*n),0),s.set(o.evaluate(e),(l+1)*n),s.set(r.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return r.times=i,r.values=s,a},mergeMorphTargetTracks:function(r,e){let t=[],n={},i=r.tracks;for(let s=0;s<i.length;++s){let o=i[s],a=ct.parseTrackName(o.name),l=ct.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Oi)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let f=new u.ValueBufferType(c*u.times.length);for(let g=0;g<u.times.length;g++)f[g*c+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=d.evaluate(u.times[f]);for(let f=0;f<o.times.length;f++){let g=this.insertKeyframe(u,o.times[f]);u.values[g*c+h]=o.values[f]}}return r.tracks=t,r},toFloat32BufferAttribute:function(r){let e=new Ke(new Float32Array(r.count*r.itemSize),r.itemSize,!1);if(!r.normalized&&!r.isInterleavedBufferAttribute)return e.array.set(r.array),e;for(let t=0,n=r.count;t<n;t++)for(let i=0;i<r.itemSize;i++)e.setComponent(t,i,r.getComponent(t,i));return e}};var kt=25.4,Zw={mm:1,cm:10,m:1e3,\u00B5m:.001,um:.001,in:kt,inch:kt,inches:kt,'"':kt,"\u2033":kt,ft:304.8,foot:304.8,feet:304.8,"'":304.8,"\u2032":304.8},gg=r=>r?Zw[r.trim().toLowerCase()]??null:null,Da=r=>Math.min(6,r+2);function xg(r,e){let t=gg(e),n=r.trim().replace(/[−–]/g,"-").replace(/[×x](?=\s*[\d.(])/gi,"*").replace(/÷/g,"/");if(n=n.includes(".")?n.replace(/(\d),(?=\d{3}\b)/g,"$1"):n.replace(/(\d),(\d)/g,"$1.$2"),!n)return{ok:!1,error:"Enter a number."};let i=t===kt?"":'(?=\\s*(?:inch(?:es)?\\b|in\\b|["\u2033]))';n=n.replace(new RegExp(`(?<![\\d.,/])(\\d+)(?:-|\\s+)(\\d+)\\/(\\d+)(?![\\d.])${i}`,"g"),"($1+$2/$3)");let s=[],o=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[+\-*/()]|[a-zµ]+|["″'′])/giy,a,l=0;for(;l<n.length&&(a=o.exec(n));)s.push(a[1]),l=o.lastIndex;if(n.slice(l).trim())return{ok:!1,error:`Cannot read \u201C${n.slice(l).trim()}\u201D.`};let c=0,h=!1,u=()=>s[c],d=m=>m!==void 0&&/^([a-zµ]+|["″'′])$/i.test(m),f=m=>{throw new Error(m)},g=()=>{let m=s[c++];if(m===void 0)return f("The calculation ends too early.");if(m==="-")return-g();if(m==="+")return g();if(m==="("){let b=p();return s[c++]!==")"&&f("A bracket is not closed."),b}let y=Number(m);return Number.isFinite(y)||f(`Cannot read \u201C${m}\u201D.`),y},x=()=>{let m=g();for(;;){let y=u();if(y==="*"||y==="/"){c++;let b=g();y==="/"&&b===0&&f("Division by zero."),m=y==="*"?m*b:m/b}else if(d(y)){c++;let b=gg(y);b===null&&f(`\u201C${y}\u201D is not a unit SOMA knows. Lengths: mm, cm, m, in, ft.`),t===null&&f(e?`This field is in ${e}, not a length.`:"This field has no unit, leave out the unit."),m=m*b/t,h=!0}else return m}},p=()=>{let m=x();for(;u()==="+"||u()==="-";)m=s[c++]==="+"?m+x():m-x();return m};try{let m=p();return c<s.length?{ok:!1,error:s[c]===")"?"A bracket is closed that was not opened.":`Cannot read \u201C${s.slice(c).join(" ")}\u201D.`}:Number.isFinite(m)?{ok:!0,value:m,units:h}:{ok:!1,error:"The result is not a number."}}catch(m){return{ok:!1,error:m instanceof Error?m.message:String(m)}}}var nA={mm:{unit:"in",k:1/kt,digits:1},"mm\xB2":{unit:"in\xB2",k:1/kt**2,digits:2},"mm\xB3":{unit:"in\xB3",k:1/kt**3,digits:2},MPa:{unit:"psi",k:145.0377377,digits:-2},N:{unit:"lbf",k:.2248089431,digits:0}};var so=r=>r.split(",").map(e=>{let[t,n,i]=e.trim().split(" ");return{mod:t==="-"?"":t,button:n,action:i}}),Na=[{id:"soma",label:"SOMA",bindings:so("- left rotate, shift left pan, ctrl left pan, - right pan, shift right rotate, ctrl right rotate, - middle zoom, shift middle zoom, ctrl middle zoom")},{id:"solidworks",label:"SolidWorks",bindings:so("- middle rotate, ctrl middle pan, shift middle zoom")},{id:"fusion",label:"Fusion 360, Inventor",bindings:so("- middle pan, shift middle rotate")},{id:"onshape",label:"Onshape",bindings:so("- right rotate, ctrl right pan, - middle pan")},{id:"creo",label:"Creo, NX, Blender",bindings:so("- middle rotate, shift middle pan, ctrl middle zoom")},{id:"rhino",label:"Rhino",bindings:so("- right rotate, shift right pan, ctrl right zoom")}],Jw=r=>Na.find(e=>e.id===r)??Na[0];function vg(r,e,t){return Jw(r).bindings.find(n=>n.button===e&&n.mod===t)?.action??null}var Qw={cube:'<path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="M3.5 7.2 12 12l8.5-4.8M12 12v9.5"/>',logo:'<path d="M12 2.6 19.9 7.1 12 11.6 4.1 7.1z" fill="currentColor"/><path d="M12 2.6 19.9 7.1v9L12 20.6l-4.3-2.45-5.3 3.2 1.7-7.5V7.1z"/><path d="M4.1 7.1 12 11.6l7.9-4.5M12 11.6v9"/>',down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',key:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',tree:'<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="13" y="10.5" width="8" height="4.5" rx="1"/><rect x="13" y="17" width="8" height="4.5" rx="1"/><path d="M6.5 8v11.2H13M6.5 12.7H13"/>',okcirc:'<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.8 2.8L16.2 9.6"/>',xcirc:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',force:'<path d="M12 20.5V4.5M6.5 10 12 4.5l5.5 5.5"/>',more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.5"/><path d="M20 3.5v5h-5"/>',export:'<path d="M12 15V4M7 9l5-5 5 5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',import:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',book:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',pkg:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',cog:'<path d="M21.42 10.17L21.42 13.83L18.89 14.11L18.36 15.38L19.96 17.37L17.37 19.96L15.38 18.36L14.11 18.89L13.83 21.42L10.17 21.42L9.89 18.89L8.62 18.36L6.63 19.96L4.04 17.37L5.64 15.38L5.11 14.11L2.58 13.83L2.58 10.17L5.11 9.89L5.64 8.62L4.04 6.63L6.63 4.04L8.62 5.64L9.89 5.11L10.17 2.58L13.83 2.58L14.11 5.11L15.38 5.64L17.37 4.04L19.96 6.63L18.36 8.62L18.89 9.89Z"/><circle cx="12" cy="12" r="3"/>',reset:'<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5"/><path d="M4 3.5v5h5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',ruler:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',section:'<path d="M5 9 12 5l7 4v8l-7 4-7-4z"/><path d="M2 13h20"/>',explode:'<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M4 4l3 3M20 4l-3 3M4 20l3-3M20 20l-3-3M4 8V4h4M16 4h4v4M4 16v4h4M20 16v4h-4"/>',flip:'<path d="M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',axes:'<path d="M6 18V4M6 18h14M6 18l7.5-7.5"/><path d="m3.5 6.5 2.5-2.5 2.5 2.5M17.5 15.5l2.5 2.5-2.5 2.5"/><circle cx="6" cy="18" r="1.4" fill="currentColor"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',send:'<path d="M5 12h14M13 6l6 6-6 6"/>',history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',term:'<path d="m5 8 4 4-4 4M12 16h7"/>',panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',sidel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',route:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',wrench:'<path d="M15 4.5a4.5 4.5 0 0 0-4.3 5.8L4 17a2.1 2.1 0 0 0 3 3l6.7-6.7A4.5 4.5 0 0 0 19.5 9l-2.8 2.8-3.2-.7-.7-3.2z"/>',compass:'<circle cx="12" cy="4.5" r="2"/><path d="m10.9 6.3-5.4 14.2M13.1 6.3l5.4 14.2M7.8 14.5h8.4"/>',target:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',"f-py":'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',"f-text":'<path d="M5 6h14M5 10h14M5 14h14M5 18h9"/>',"f-table":'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>',"f-data":'<path d="M9 4C7 4 6.5 5 6.5 7s0 3.5-2.5 5c2.5 1.5 2.5 3 2.5 5s.5 3 2.5 3M15 4c2 0 2.5 1 2.5 3s0 3.5 2.5 5c-2.5 1.5-2.5 3-2.5 5s-.5 3-2.5 3"/>',"f-cad":'<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',"f-mesh":'<path d="M12 3.5 21 19.5H3z"/><path d="M7.5 11.5h9M12 19.5l-4.5-8M12 19.5l4.5-8"/>',"f-draw":'<path d="M12 3 5.5 13.5 12 21l6.5-7.5z"/><circle cx="12" cy="13" r="2"/><path d="M12 3v8"/>',"f-image":'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',"f-pdf":'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9.5 18v-7H12a2 2 0 0 1 0 4H9.5"/>',"f-zip":'<rect x="3.5" y="4" width="17" height="5" rx="1"/><path d="M5 9v10.5h14V9M10 13h4"/>',"f-lock":'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',fileplus:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6M9 14h6"/>',folderplus:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10.5v6M9 13.5h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>',arrowup:'<path d="M12 19V5M5 12l7-7 7 7"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',openext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',disk:'<path d="M3 14 6 5h12l3 9"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 17h.01M11 17h6"/>',spin:'<path d="M12 3a9 9 0 1 1-9 9"/>',play:'<path d="M7 5v14l11-7z"/>',pause:'<path d="M8 5v14M16 5v14"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4"/>',volumelow:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',anim:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',drawing:'<rect x="2.5" y="4.5" width="19" height="15" rx="1"/><path d="M13 19.5v-4.5h8.5"/><rect x="5.5" y="8" width="5" height="4.5"/><path d="M13.5 10.2h4.5"/>',gauge:'<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 14 4.5-5"/><circle cx="12" cy="14" r="1.2"/>',stepback:'<path d="M18 6v12l-8-6zM6 6v12"/>',stepfwd:'<path d="M6 6v12l8-6zM18 6v12"/>',loop:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',"f-video":'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',pointer:'<path d="M6 3v16l4.2-4.1 2.9 6.2 2.6-1.2-2.9-6.1H18.5z"/>',ghost:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".45"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',arrow:'<path d="M5 19 19 5M9 5h10v10"/>',line:'<path d="M5 19 19 5"/>',grid:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>',square:'<rect x="4" y="4" width="16" height="16" rx="1.5"/>',circle:'<circle cx="12" cy="12" r="8"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',pages:'<rect x="6" y="2.5" width="12" height="8" rx="1"/><rect x="6" y="13.5" width="12" height="8" rx="1"/>',page1:'<rect x="5.5" y="3" width="13" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',thumbs:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.3 8h1.4M5.3 12h1.4M5.3 16h1.4"/>',fitw:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 12h10M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5"/>',fitp:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><rect x="7.5" y="6" width="9" height="12" rx="1"/>',sparkle:'<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/>',clip:'<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',chatplus:'<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',wifioff:'<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.5-1.8M2 9.5a15 15 0 0 1 4.5-2.8M22 9.5A15 15 0 0 0 12 5.5c-.7 0-1.4 0-2 .1"/><path d="M12 20h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',apikey:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14.5 8.5l2 2"/>',download:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'};function Et(r,e=16,t=1.8){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("width",String(e)),n.setAttribute("height",String(e)),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width",String(t)),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true"),n.classList.add("ic"),n.innerHTML=Qw[r]??"",n}function zc(r=document){r.querySelectorAll("i[data-icon]").forEach(e=>{e.replaceWith(Et(e.dataset.icon,Number(e.dataset.size??16),Number(e.dataset.stroke??1.8)))})}var W=r=>document.getElementById(r);function ee(r,e={},...t){let n=Object.assign(document.createElement(r),e);for(let i of t)i&&n.append(i);return n}var yg;function ro(r,e="ok"){let t=W("toast");t.replaceChildren(ee("span",{className:"ti"},Et(e==="error"?"alert":e==="info"?"info":"check",16,2.1)),ee("span",{},r)),t.className=e,t.hidden=!1,clearTimeout(yg),yg=setTimeout(()=>{t.hidden=!0},e==="error"?12e3:6e3)}function bg(r,e=!1){let t=new Date(r),n=new Date,i=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});if(t.toDateString()===n.toDateString())return e?`today ${i}`:i;let s=new Date(n);return s.setDate(n.getDate()-1),t.toDateString()===s.toDateString()?`yesterday ${i}`:`${t.toLocaleDateString("en-GB",{day:"numeric",month:"short"})} ${i}`}var Td=class{cur=null;constructor(){document.addEventListener("pointerdown",e=>{let t=this.cur;t&&!t.menu.contains(e.target)&&!t.anchor?.contains(e.target)&&this.close()},!0),document.addEventListener("keydown",e=>{e.key==="Escape"&&this.cur&&(e.stopPropagation(),this.close())},!0),document.addEventListener("click",e=>{let t=e.target.closest?.(".menu .mi");t&&!t.classList.contains("keep")&&this.cur?.menu.contains(t)&&this.close()}),window.addEventListener("resize",()=>this.close()),window.addEventListener("blur",()=>this.close())}isOpen(e){return this.cur?.menu===e}toggle(e,t,n="left",i){if(this.isOpen(e)){this.close();return}let s=t.getBoundingClientRect();n==="beside"?this.show(e,s.left-8,s.top,t,"right",i):this.show(e,n==="left"?s.left:s.right,s.bottom+6,t,n,i)}at(e,t,n,i){this.show(e,t,n,null,"left",i)}close(){let e=this.cur;e&&(this.cur=null,e.menu.hidden=!0,e.anchor?.setAttribute("aria-expanded","false"),e.onClose?.())}show(e,t,n,i,s,o){this.close(),e.hidden=!1,e.style.left="0px",e.style.top="0px";let a=e.offsetWidth,l=e.offsetHeight,c=s==="left"?t:t-a;c=Math.max(8,Math.min(c,innerWidth-a-8));let h=n;h+l>innerHeight-8&&(h=Math.max(8,(i?i.getBoundingClientRect().top-6:n)-l)),e.style.left=`${c}px`,e.style.top=`${h}px`,i?.setAttribute("aria-expanded","true"),this.cur={menu:e,anchor:i,onClose:o}}},yi=new Td;function Bt(r,e={}){let t=ee("button",{className:"mi"+(e.cls?" "+e.cls:""),disabled:!!e.disabled},e.icon?Et(e.icon,15):ee("span",{className:"noico"}),ee("span",{textContent:r}),e.sub?ee("span",{className:"sub",textContent:e.sub}):null,e.kbd?ee("span",{className:"k",textContent:e.kbd}):null);return t.setAttribute("role","menuitem"),e.onClick&&t.addEventListener("click",e.onClick),t}var cA=Promise.resolve();var eM=200,Vc=class{owner=0;cancel=null;timer;t0=0;tick;root=W("viewer-busy");title=W("viewer-busy-title");sub=W("viewer-busy-detail");time=W("viewer-busy-time");bar=W("viewer-busy-bar");fill=W("viewer-busy-fill");constructor(){W("btn-busy-cancel").addEventListener("click",()=>this.abort()),window.addEventListener("keydown",e=>{this.root.hidden||e.key!=="Escape"||e.defaultPrevented||e.target?.closest?.("#terminals, #code-view, input, textarea, .menu")||(e.preventDefault(),this.abort())},!0)}show(e,t){let n=++this.owner;this.cancel=t,this.title.textContent=e,this.sub.textContent="",this.time.textContent="",this.setProgress(null),clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0,this.t0=performance.now(),this.timer=setTimeout(()=>{n===this.owner&&(this.root.hidden=!1,this.tick=setInterval(()=>{this.time.textContent=`${Math.round((performance.now()-this.t0)/1e3)} s`},1e3))},eM);let i=()=>n===this.owner;return{progress:s=>{i()&&this.setProgress(s)},detail:s=>{i()&&(this.sub.textContent=s)},close:()=>{i()&&this.hide()}}}get visible(){return!this.root.hidden}state(){if(!this.cancel)return null;let e=this.fill.style.width;return{title:this.title.textContent??"",detail:this.sub.textContent??"",progress:this.bar.classList.contains("indet")?null:parseFloat(e)/100}}setProgress(e){this.bar.classList.toggle("indet",e===null),this.fill.style.width=e===null?"":`${Math.round(Math.min(1,Math.max(0,e))*100)}%`}abort(){let e=this.cancel;this.hide(),e?.()}hide(){this.owner++,this.cancel=null,clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0}};var _g=.05,oo=.5,tM=3,wg=450,nM=700,iM=[.25,.5,1,2],sM=.001,rM=.1,oM=.004,aM=.5,lM=600,cM=.9,hM={x:[1,0,0],y:[0,1,0],z:[0,0,1]},Ad={x:0,y:1,z:2},ka=(r,e)=>r.map((t,n)=>t+e[n]),Tg=(r,e)=>r.map((t,n)=>t-e[n]),Ki=(r,e)=>r.map(t=>t*e),Gn=(r,e)=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2],Mg=r=>r.min.map((e,t)=>(e+r.max[t])/2),Gc=r=>(r.max[0]-r.min[0])*(r.max[1]-r.min[1])*(r.max[2]-r.min[2]);function Wc(r){if(!r.length)return 1;let e=[0,1,2].map(n=>Math.min(...r.map(i=>i.min[n]))),t=[0,1,2].map(n=>Math.max(...r.map(i=>i.max[n])));return Math.max(Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),1e-6)}var Xc=(r,e,t,n)=>Math.min(e,n)-Math.max(r,t);function uM(r){let e=r.filter(a=>a.role!=="reference"),t=a=>{let l=null;for(let c of["z","x","y"])a[Ad[c]]>0&&(!l||a[Ad[c]]>a[Ad[l]])&&(l=c);return l},n=[0,0,0];for(let a of e){if(!a.axis)continue;let l=[0,1,2].reduce((c,h)=>Math.abs(a.axis[h])>Math.abs(a.axis[c])?h:c,0);Math.abs(a.axis[l])>cM&&n[l]++}let i=t(n);if(i)return i;if(e.length<2)return"z";let s=Wc(e)*.001,o=[0,0,0];for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++){let c=e[a],h=e[l];for(let u=0;u<3;u++){let[d,f]=[0,1,2].filter(p=>p!==u),g=Xc(c.min[d],c.max[d],h.min[d],h.max[d]),x=Xc(c.min[f],c.max[f],h.min[f],h.max[f]);g<=s||x<=s||(Math.abs(c.max[u]-h.min[u])<=s||Math.abs(h.max[u]-c.min[u])<=s)&&(o[u]+=g*x)}}return t(o)??"z"}var dM=12,fM=6;function pM(r){let e=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],t=s=>e.some(o=>Math.abs(Gn(o,s))>.9995),n=s=>{e.push(s,Ki(s,-1))};for(let s of r)s.axis&&!t(s.axis)&&n(s.axis);let i=[];for(let s of r)if(!s.axis)for(let o of s.dirs){if(t(o))continue;let a=i.find(l=>Math.abs(Gn(l.d,o))>.9995);a?a.n++:i.push({d:o,n:1})}for(let s of i.sort((o,a)=>a.n-o.n).slice(0,dM))n(s.d);return{dirs:e,opp:e.map(s=>e.findIndex(o=>Gn(o,s)<-.9995))}}function mM(r,e){let t=0,n=new Map,i=new Map,s=[],o=new Set,a=[],l=c=>{n.set(c,t),i.set(c,t),t++,s.push(c),o.add(c);for(let h of e(c))n.has(h)?o.has(h)&&i.set(c,Math.min(i.get(c),n.get(h))):(l(h),i.set(c,Math.min(i.get(c),i.get(h))));if(i.get(c)===n.get(c)){let h=[],u;do u=s.pop(),o.delete(u),h.push(u);while(u!==c);a.push(h)}};for(let c of r)n.has(c)||l(c);return a}var Eg=r=>({min:[0,1,2].map(e=>Math.min(...r.map(t=>t.min[e]))),max:[0,1,2].map(e=>Math.max(...r.map(t=>t.max[e])))}),Rd=(r,e)=>{for(let t=0;t<r.length;t++)if(r[t]!==e[t])return r[t]>e[t];return!1};function gM(r,e,t,n,i){let s=r.filter(o=>o.role!=="reference");return Ag(s.map(o=>o.id),{byId:new Map(s.map(o=>[o.id,o])),dirs:e,opp:t,block:n,prefer:i,units:0})}function Ag(r,e){let{byId:t,dirs:n,opp:i,block:s,prefer:o}=e,a=new Map;if(!r.length)return{base:null,steps:a,dirs:n};let l=r.map(v=>t.get(v)),c=l.filter(v=>!v.axis),h=(c.length?c:l).reduce((v,_)=>Gc(_)>Gc(v)?_:v).id,u=new Set(r),d=(v,_)=>s.some(E=>(E.get(v)?.get(_)?.inside??0)>0),f=(v,_)=>{let E=t.get(v).axis,S=!!E&&Gn(n[_],E)>.999;return[...s[_].get(v)?.keys()??[]].filter(A=>u.has(A)&&!(S&&d(v,A)))},g=(v,_)=>v.some(E=>[...s[_].get(E)??[]].some(([S,A])=>u.has(S)&&!v.includes(S)&&A.touch>0)),x=Mg(t.get(h)),p=(v,_)=>_<fM||v.some(E=>{let S=t.get(E);return(S.axis?[S.axis]:S.dirs).some(A=>Math.abs(Gn(A,n[_]))>.9995)}),m=(v,_)=>{let E=n[_],S=v.length===1?t.get(v[0]):null;return[S?.axis&&Gn(E,S.axis)>.999?1:0,g(v,i[_])?1:0,Math.abs(Gn(E,o))>.999?1:0,Gn(E,Tg(Mg(Eg(v.map(A=>t.get(A)))),x))]},y=0;for(;u.size>1;){let v=[];for(let E of u){if(E===h)continue;let S=-1;for(let A=0;A<n.length;A++)p([E],A)&&!f(E,A).length&&(S<0||Rd(m([E],A),m([E],S)))&&(S=A);S>=0&&v.push({members:[E],dir:S})}if(!v.length){let E=null,S=[];for(let A=0;A<n.length;A++)for(let w of mM([...u],M=>f(M,A))){if(w.length<2||w.includes(h)||!p(w,A))continue;let M=new Set(w);if(!w.every(I=>f(I,A).every(N=>M.has(N))))continue;let C=[-w.length,...m(w,A),-Gc(Eg(w.map(I=>t.get(I))))];(!E||Rd(C,S))&&(E={members:w,dir:A},S=C)}E&&(v=[E])}let _=!1;if(!v.length){let E=null,S=[];for(let A of u)if(A!==h)for(let w=0;w<n.length;w++){if(!p([A],w))continue;let M=[-f(A,w).length,...m([A],w),-Gc(t.get(A))];(!E||Rd(M,S))&&(E={members:[A],dir:w},S=M)}v=[E],_=!0}for(let E of v){let S=E.members.length===1?E.members[0]:`#${++e.units}`;a.set(S,{id:S,members:E.members,dir:E.dir,parent:h,level:y,forced:_})}for(let E of v)for(let S of E.members)u.delete(S);y++}let b=new Map([[h,h]]);for(let[v,_]of a)for(let E of _.members)b.set(E,v);for(let v of a.values()){let _=n[v.dir],E=new Map;for(let A of v.members)for(let w=0;w<n.length;w++)for(let[M,C]of s[w].get(A)??[]){let I=b.get(M);if(!I||I===v.id)continue;let N=a.get(I);if(I!==h&&!(N&&N.level>v.level&&Gn(n[N.dir],_)>-.1))continue;let k=E.get(I)??{sides:new Set,touch:0,dist:1/0};C.touch>0&&(k.sides.add(w),k.touch+=C.touch),w===i[v.dir]&&(k.dist=Math.min(k.dist,C.dist)),E.set(I,k)}let S=[...E].filter(([A,w])=>{if(!(w.touch>0||w.dist<1/0))return!1;let M=a.get(A);return A===h||M&&Gn(n[M.dir],_)>.99||w.sides.size>=3}).sort((A,w)=>w[1].sides.size-A[1].sides.size||w[1].touch-A[1].touch||A[1].dist-w[1].dist)[0];S&&(v.parent=S[0])}for(let v of a.values())v.members.length>1&&(v.sub=Ag(v.members,e));return{base:h,steps:a,dirs:n}}function Sg(r,e,t){let n=new Map(r.map(p=>[p.id,p])),i=Wc(r)*.001,s=p=>[0,1,2,3,4,5,6,7].map(m=>[m&1?p.max[0]:p.min[0],m&2?p.max[1]:p.min[1],m&4?p.max[2]:p.min[2]]),o=(p,m)=>{let y=s(p).map(b=>Gn(b,m));return[Math.min(...y),Math.max(...y)]},a=p=>{let m=Math.abs(p[0])<.9?[1,0,0]:[0,1,0],y=Tg(m,Ki(p,Gn(m,p))),b=Ki(y,1/Math.hypot(y[0],y[1],y[2]));return[b,[p[1]*b[2]-p[2]*b[1],p[2]*b[0]-p[0]*b[2],p[0]*b[1]-p[1]*b[0]]]},l=(p,m,y)=>a(y).every(b=>{let[v,_]=o(p,b),[E,S]=o(m,b);return Xc(v,_,E,S)>i}),c=(p,m)=>({min:ka(p.min,m),max:ka(p.max,m)}),h=(p,m)=>({min:p.min.map((y,b)=>Math.min(y,m.min[b])),max:p.max.map((y,b)=>Math.max(y,m.max[b]))}),u=(p,m)=>[0,1,2].every(y=>Xc(p.min[y],p.max[y],m.min[y],m.max[y])>i),d=p=>{let m=n.get(p);return{off:new Map([[p,[0,0,0]]]),legs:new Map,box:{min:m.min,max:m.max}}},f=new Map,g=p=>{let m=new Map,y=new Map;if(!p.base)return{off:m,legs:y,box:{min:[0,0,0],max:[0,0,0]}};let b=new Map([[p.base,d(p.base)]]);for(let[w,M]of p.steps)b.set(w,M.sub?g(M.sub):d(w));let v=new Map;for(let w of p.steps.values())v.set(w.parent,[...v.get(w.parent)??[],w]);let _=new Map,E=w=>{let M=b.get(w).box,C=M,I=[{box:M,dir:-1}];for(let N of[...v.get(w)??[]].sort((k,U)=>U.level-k.level)){let k=p.dirs[N.dir],U=E(N.id),F=o(U,k)[0],Q=-1/0;for(let Z of I)(Z.dir<0||Z.dir===N.dir)&&l(U,Z.box,k)&&(Q=Math.max(Q,o(Z.box,k)[1]-F+t));Q=Q===-1/0?t:Math.max(Q,t/2);for(let Z=0;Z<I.length;Z++){let se=I.find(ue=>ue.dir>=0&&ue.dir!==N.dir&&u(c(U,Ki(k,Q)),ue.box)&&l(U,ue.box,k));if(!se)break;Q=Math.max(Q,o(se.box,k)[1]-F+t)}_.set(N.id,Ki(k,Q));let X=c(U,Ki(k,Q));I.push({box:X,dir:N.dir}),C=h(C,X)}return C},S=E(p.base);for(let[w,M]of _)f.set(w,M);let A=(w,M)=>{let C=b.get(w);for(let[k,U]of C.off)m.set(k,ka(M,U));for(let[k,U]of C.legs)y.set(k,U);let I=_.get(w),N=p.steps.get(w);I&&N&&y.set(N.sub?.base??w,I);for(let k of v.get(w)??[])A(k.id,ka(M,_.get(k.id)))};return A(p.base,[0,0,0]),{off:m,legs:y,box:S}},x=g(e);return{offsets:x.off,legs:x.legs,rel:f}}function xM(r){let e=[],t=n=>{let i=new Map;for(let s of n.steps.values())i.set(s.level,[...i.get(s.level)??[],s]);for(let s of[...i.keys()].sort((o,a)=>o-a)){let o=i.get(s);e.push(o.map(a=>a.id));for(let a of o)a.sub&&t(a.sub)}};return t(r),e}function vM(r){let e=new Map,t=(n,i)=>{if(!n.base)return;let s=o=>{let a=n.steps.get(o);return a?[o,...s(a.parent)]:[]};e.set(n.base,i);for(let[o,a]of n.steps){let l=[...s(o),...i];a.sub?t(a.sub,l):e.set(o,l)}};return t(r,[]),e}var qc=class{constructor(e,t){this.deps=t;let n=i=>{let s=e.card.querySelector(`#${i}`);if(!s)throw new Error(`Exploded view card: #${i} is missing in index.html`);return s};this.ui={...e,assemble:e.assemble??n("btn-explode-assemble"),speed:e.speed??n("explode-speed"),names:e.names??n("explode-names")},e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.range.addEventListener("input",()=>{this.amount=Math.min(1,Math.max(0,Number(e.range.value)/100)),this.stopAnim(),this.stepPos=null,this.show(this.amount),this.render()}),e.range.addEventListener("change",()=>this.deps.settled()),e.trails.addEventListener("click",()=>{this.trails=!this.trails,this.deps.viewer.setTrails(this.trails),this.render()}),e.fit.addEventListener("click",()=>this.deps.viewer.setView("fit")),e.next.addEventListener("click",()=>this.stepBy(1)),e.back.addEventListener("click",()=>this.stepBy(-1)),e.play.addEventListener("click",()=>this.togglePlay(1)),this.ui.assemble.addEventListener("click",()=>this.togglePlay(-1)),this.ui.speed.addEventListener("change",()=>this.setSpeed(Number(this.ui.speed.value))),e.send.addEventListener("click",()=>{let i=this.orderText();i&&this.deps.insert(i)}),this.deps.viewer.setTrails(this.trails),this.render()}active=!1;amount=oo;shown=0;axis="z";analysis=null;plan=null;near={offsets:new Map,legs:new Map,rel:new Map};far={offsets:new Map,legs:new Map,rel:new Map};order=[];index=new Map;chain=new Map;stepPos=null;playing=!1;playDir=1;speed=1;moving=0;forced=0;refs=0;trails=!0;anim=null;loading=null;ui;get isActive(){return this.active}setActive(e,t=!0){if(e!==this.active){if(this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.viewerEl.classList.toggle("exploding",e),this.stepPos=null,e){if(this.deps.beforeOn(),!this.analysis){this.ui.card.hidden=!0,this.prepare(()=>{this.compute(),this.ui.card.hidden=!1,this.goTo(!0,t)});return}this.compute()}else this.cancelLoad();this.ui.card.hidden=!e}this.loading||this.goTo(e,t)}goTo(e,t){let n=e?this.amount:0;t?this.moveTo(n):(this.anim||this.shown!==n)&&(this.stopAnim(),this.show(n),this.deps.settled()),this.render()}refresh(){if(this.analysis=null,this.cancelLoad(),!this.active){this.shown>0&&(this.stopAnim(),this.show(0)),this.plan=null;return}this.anim?.goal&&this.stopAnim(),this.prepare(()=>{this.compute(),this.shown>0&&this.show(this.shown),this.render(),this.deps.settled()})}async prepare(e){this.cancelLoad();let t=new AbortController;this.loading=t;let{viewer:n}=this.deps,i=this.deps.busy.show("Preparing the exploded view",()=>this.setActive(!1,!1));try{this.shown>0&&n.setOffsets(null);let s=n.explodeParts().filter(u=>u.role!=="reference"),o=Wc(s),a=performance.now(),{dirs:l,opp:c}=pM(s);i.detail(`${s.length} ${s.length===1?"part":"parts"}: what blocks what?`);let h=await n.explodeRays(s.map(u=>u.id),l,c,{eps:Math.max(rM,sM*o),touch:Math.max(aM,oM*o),samples:lM},{signal:t.signal,progress:u=>i.progress(u)});if(!h||this.loading!==t)return;this.analysis={dirs:l,opp:c,block:h,ms:performance.now()-a},this.loading=null,e()}finally{this.loading===t&&(this.loading=null),i.close()}}cancelLoad(){this.loading?.abort(),this.loading=null}agentText(){if(!this.active||this.shown<=0||!this.moving)return null;let e=this.stepPos===null?"":`, step ${this.shownStep()} of ${this.order.length} of the disassembly`;return`exploded view (${Math.round(this.shown*100)} %${e}): the parts are only pulled apart for display, their position in the picture is not the assembled position`}compute(){let{viewer:e}=this.deps;if(!this.analysis)return;this.anim?.goal&&this.stopAnim(),this.shown>0&&e.setOffsets(null);let t=e.explodeParts(),n=t.filter(c=>c.role!=="reference"),i=Wc(n);this.axis=uM(t);let{dirs:s,opp:o,block:a}=this.analysis;this.plan=gM(n,s,o,a,hM[this.axis]),this.near=Sg(n,this.plan,_g*i),this.far=Sg(n,this.plan,_g*tM*i),this.order=xM(this.plan),this.index=new Map(this.order.flatMap((c,h)=>c.map(u=>[u,h]))),this.chain=vM(this.plan),this.stepPos=null,this.refs=t.length-n.length;let l=c=>[...c.steps.values()].reduce((h,u)=>h+(u.forced?u.members.length:0)+(u.sub?l(u.sub):0),0);this.forced=l(this.plan),this.moving=[...this.near.offsets.values()].filter(c=>Math.hypot(c[0],c[1],c[2])>1e-6).length}show(e){if(this.shown=e,e<=0){this.deps.viewer.setOffsets(null);return}let t=(e-oo)/(1-oo),n=(c,h)=>{let u=new Map;for(let[d,f]of c){let g=h.get(d)??f;u.set(d,e<=oo?Ki(f,e/oo):f.map((x,p)=>x+(g[p]-x)*t))}return u};if(this.stepPos===null){this.deps.viewer.setOffsets(n(this.near.offsets,this.far.offsets),n(this.near.legs,this.far.legs));return}let i=n(this.near.rel,this.far.rel),s=this.stepPos,o=c=>{let h=Math.min(1,Math.max(0,s-(this.index.get(c)??0)));return h<.5?2*h*h:1-(-2*h+2)**2/2},a=new Map,l=new Map;for(let[c,h]of this.chain){let u=[0,0,0];for(let d of h)u=ka(u,Ki(i.get(d)??[0,0,0],o(d)));a.set(c,u),h.length&&l.set(c,Ki(i.get(h[0])??[0,0,0],o(h[0])))}this.deps.viewer.setOffsets(a,l)}shownStep(){let e=this.order.length;return this.stepPos===null?this.amount>0?e:0:Math.min(e,Math.max(0,Math.ceil(this.stepPos-1e-6)))}enterSteps(){this.stepPos===null&&(this.stepPos=this.amount>0?this.order.length:0),this.amount<=0&&(this.amount=oo),this.show(this.amount)}stepBy(e){if(!this.active||!this.order.length)return;this.stopAnim(),this.enterSteps();let t=this.order.length,n=this.stepPos;this.stepTo(e>0?Math.min(t,Math.floor(n+1e-6)+1):Math.max(0,Math.ceil(n-1e-6)-1))}togglePlay(e){if(!this.active||!this.order.length)return;let t=this.order.length;if(this.playing&&this.playDir===e){this.stopAnim();let i=this.stepPos??0;this.stepTo(e>0?Math.ceil(i-1e-6):Math.floor(i+1e-6));return}this.stopAnim(),this.enterSteps();let n=e>0?t:0;Math.abs(this.stepPos-n)<1e-6&&(this.stepPos=t-n,this.show(this.amount)),this.playDir=e,this.stepTo(n,!0)}setSpeed(e){this.speed=iM.includes(e)?e:1;let t=this.anim?.goal;t?this.stepTo(t.target,t.play):this.render()}stepTo(e,t=!1){this.stopAnim();let n=this.stepPos??0,i=Math.abs(e-n)*nM/this.speed;if(i<1){this.stepPos=e,this.show(this.amount),this.render();return}let s=performance.now(),o=()=>n+(e-n)*Math.min(1,(performance.now()-s)/i),a=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(a),clearTimeout(d),this.stepPos!==null&&(this.stepPos=o()),this.anim===f&&(this.anim=null),this.playing=!1)},h=()=>{l||(c(),this.stepPos=e,this.show(this.amount),this.render(),this.deps.settled())},u=()=>{if(!l){if(performance.now()-s>=i){h();return}this.stepPos=o(),this.show(this.amount),this.render(),a=requestAnimationFrame(u)}},d=setTimeout(h,i+60),f={stop:c,goal:{target:e,play:t}};this.anim=f,this.playing=t,this.render(),a=requestAnimationFrame(u)}label(e,t){let n=s=>{for(let o of s?.steps.values()??[]){if(o.id===e)return o;let a=n(o.sub);if(a)return a}},i=n(this.plan??void 0);return i&&i.members.length>1?i.members.map(s=>t.get(s)??s).join(" + "):t.get(e)??e}orderText(){let e=this.plan;if(!e?.base||!this.order.length)return null;let t=new Map(this.deps.viewer.partList().map(l=>[l.id,l.name])),n=l=>`"${t.get(l)??l}"`,i=new Map,s=l=>{for(let c of l.steps.values())i.set(c.id,{st:c,pl:l}),c.sub&&s(c.sub)};s(e);let o=l=>{let c=l.findIndex(h=>Math.abs(h)>.999);return c>=0?`${l[c]>0?"+":"-"}${"XYZ"[c]}`:`(${l.map(h=>+h.toFixed(3)).join(", ")})`},a=this.order.map((l,c)=>`${c+1}. ${l.map(h=>{let{st:u,pl:d}=i.get(h);return`${u.members.length>1?`assembly of ${u.members.map(n).join(", ")}`:n(h)} towards ${o(d.dirs[u.dir])}${u.forced?" (stuck)":""}`}).join("; ")}`);return`Disassembly order from the exploded view (ray test on the mesh, not guaranteed; read backwards to assemble). Stays in place: ${n(e.base)}.
${a.join(`
`)}
`}moveTo(e){this.stopAnim();let t=this.shown;if(Math.abs(e-t)<1e-9){this.show(e);return}let n=performance.now(),i=0,s=!1,o=()=>{s=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{s||(o(),this.show(e),this.deps.settled())},l=()=>{if(s)return;let u=Math.min(1,(performance.now()-n)/wg);if(u>=1){a();return}this.show(t+(e-t)*(u<.5?2*u*u:1-(-2*u+2)**2/2)),i=requestAnimationFrame(l)},c=setTimeout(a,wg+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}stopAnim(){this.anim?.stop(),this.playing=!1}render(){let{ui:e}=this,t=Math.round(this.amount*100);e.range.min="0",e.range.max="100",e.range.step="1",e.range.value=String(t),e.value.textContent=`${t} %`,e.trails.setAttribute("aria-pressed",String(this.trails));let n=this.order.length,i=(c,h,u,d)=>{c.replaceChildren(Et(h?"pause":"play",15)),c.classList.toggle("on",h),c.setAttribute("aria-label",h?"Pause":u),c.title=h?"Pause (the current step still finishes)":d};i(e.play,this.playing&&this.playDir>0,"Play disassembly","Play the disassembly step by step"),i(e.assemble,this.playing&&this.playDir<0,"Play assembly","Play the assembly step by step");let s=this.stepPos??this.shownStep();e.back.disabled=!n||s<=1e-6,e.next.disabled=!n||s>=n-1e-6,e.play.disabled=e.assemble.disabled=e.speed.disabled=e.send.disabled=!n,e.speed.value!==String(this.speed)&&(e.speed.value=String(this.speed));let o=this.shownStep();e.step.textContent=n?`Step ${o} of ${n}`:"";let a="";if(n)if(o===0)a="Assembled";else if(this.stepPos===null)a="All steps at once";else{let c=new Map(this.deps.viewer.partList().map(h=>[h.id,h.name]));a=this.order[o-1].map(h=>this.label(h,c)).join(", ")}if(e.names.textContent=a,e.names.title=a,e.names.hidden=!a,e.step.title=a?`${e.step.textContent}: ${a}`:e.step.textContent,!this.active)return;let l=[];this.plan?.base?this.moving||l.push("Only one part, nothing moves apart."):l.push("No parts to pull apart."),this.forced&&l.push(`${this.forced===1?"One part is":`${this.forced} parts are`} stuck (jammed or enclosed) and ${this.forced===1?"moves":"move"} through others.`),this.refs&&this.plan?.base&&l.push("Reference parts stay in place."),e.hint.textContent=l.join(" "),e.hint.hidden=!l.length,e.hint.classList.toggle("warn",this.forced>0),e.viewerEl.style.setProperty("--excard-h",`${e.card.offsetHeight}px`)}state(){let e=(i,s=null,o={})=>{for(let[a,l]of i.steps)o[a]={members:l.members,dir:i.dirs[l.dir].map(c=>+c.toFixed(4)),parent:l.parent,level:l.level,forced:l.forced,unit:s,base:l.sub?.base??null},l.sub&&e(l.sub,a,o);return o},t=i=>Object.fromEntries([...i].map(([s,o])=>[s,o.map(a=>+a.toFixed(4))])),n=this.plan;return{active:this.active,amount:this.amount,shown:this.shown,trails:this.trails,axis:this.axis,moving:this.moving,forced:this.forced,animating:!!this.anim||!!this.loading,loading:!!this.loading,analysisMs:this.analysis?Math.round(this.analysis.ms):null,base:n?.base??null,steps:n?e(n):{},spreads:t(this.near.offsets),far:t(this.far.offsets),order:this.order,stepPos:this.stepPos,playing:this.playing,chains:Object.fromEntries(this.chain),orderText:this.orderText(),direction:this.playing?this.playDir>0?"apart":"together":null,speed:this.speed,shownStep:this.order.length?this.shownStep():null,hint:this.ui.hint.hidden?null:this.ui.hint.textContent,text:this.ui.card.innerText,agent:this.agentText()}}};var yM=3,er=19,ao=[5,3],bi=6,bM=24,_M=9,wM=6,lo=20,Rg=5,MM=8,co=r=>getComputedStyle(document.documentElement).getPropertyValue(r).trim(),Ua=r=>structuredClone(r),ho=(r,e,t)=>[e*Math.cos(r)-t*Math.sin(r),e*Math.sin(r)+t*Math.cos(r)],ys=(r,e)=>Math.hypot(r[0]-e[0],r[1]-e[1]),$c=class{constructor(e,t=()=>{}){this.ui=e;this.closed=t;this.color=co("--mk-orange")||"#f29a38",e.tools.querySelectorAll("[data-tool]").forEach(n=>n.addEventListener("click",()=>this.setTool(n.dataset.tool))),e.colorBtn.addEventListener("click",()=>yi.toggle(e.palette,e.colorBtn)),e.palette.querySelectorAll("[data-color]").forEach(n=>n.addEventListener("click",()=>{this.setColor(co(`--mk-${n.dataset.color}`)||this.color,n.dataset.color),yi.close()})),e.custom.addEventListener("change",()=>this.setColor(e.custom.value,null)),e.undo.addEventListener("click",()=>this.undo()),e.del.addEventListener("click",()=>this.removeSelected()),e.blank.addEventListener("click",()=>{this.blankBg=!this.blankBg||!this.bg,this.renderUi(),this.draw()}),e.grid.addEventListener("click",()=>{this.grid=!this.grid,this.renderUi(),this.draw()}),this.installPointer(),e.text.addEventListener("keydown",n=>{n.key==="Enter"?(n.preventDefault(),this.commitText()):n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),this.cancelText())}),window.addEventListener("keydown",n=>{if(!this.active||n.target===e.text||n.target?.closest?.("#terminals"))return;let i=n.key.length===1?n.key.toLowerCase():n.key;i==="Escape"?(n.preventDefault(),this.escape()):n.ctrlKey&&!n.altKey&&(i==="y"||i==="z"&&n.shiftKey)?(n.preventDefault(),this.redo()):n.ctrlKey&&!n.altKey&&i==="z"?(n.preventDefault(),this.undo()):(i==="Delete"||i==="Backspace")&&this.selected!=null?(n.preventDefault(),this.removeSelected()):i.startsWith("Arrow")&&this.selected!=null&&!n.ctrlKey&&!n.altKey?(n.preventDefault(),this.nudge(i,n.shiftKey?10:1)):n.ctrlKey&&!n.altKey&&i==="0"&&(n.preventDefault(),this.fit())}),new ResizeObserver(()=>{this.active&&this.layout()}).observe(e.layer)}shapes=[];history=[];future=[];nextId=1;selected=null;drag=null;tool="pen";color;colorName="orange";bg=null;blankBg=!1;grid=!1;scale=1;size=[0,0];zoom=1;pan=[0,0];k=1;off=[0,0];panning=null;takenAt=Date.now();sourceFile=null;editing=null;escUntil=0;lastPress=null;input=null;get active(){return!this.ui.layer.hidden}get drawn(){return this.shapes.length>0||!!this.editing&&!!this.ui.text.value.trim()}get source(){return this.blankBg?null:this.sourceFile}open(e,t=null){let n=this.ui.viewer.clientWidth,i=this.ui.viewer.clientHeight;this.bg=e&&e.width&&e.height?e:null,this.scale=this.bg?this.bg.width/n:window.devicePixelRatio||1,this.size=[n,i],this.reset(),this.blankBg=!this.bg,this.takenAt=Date.now(),this.sourceFile=this.bg?t:null;let s=this.ui.canvas;s.width=this.bg?this.bg.width:Math.round(n*this.scale),s.height=this.bg?this.bg.height:Math.round(i*this.scale),this.zoom=1,this.pan=[0,0],this.ui.layer.hidden=!1,this.layout(),this.ui.viewer.classList.add("marking"),this.ui.blank.disabled=!this.bg,this.renderUi(),this.draw()}close(){yi.isOpen(this.ui.palette)&&yi.close();let e=!this.ui.layer.hidden;this.reset(),this.bg=null,this.ui.layer.hidden=!0,this.ui.viewer.classList.remove("marking"),this.ui.canvas.width=0,this.ui.canvas.height=0,e&&this.closed()}reset(){this.shapes=[],this.history=[],this.future=[],this.selected=null,this.drag=null,this.editing=null,this.lastPress=null,this.escUntil=0,this.panning=null,this.input=null,this.ui.text.hidden=!0}layout(){let e=this.ui.layer.clientWidth,t=this.ui.layer.clientHeight,[n,i]=this.size;if(!e||!t||!n||!i)return;this.k=Math.min(e/n,t/i)*this.zoom;let s=n*this.k,o=i*this.k,a=(l,c)=>l>=0?l/2:Math.max(l,Math.min(0,l/2+c));this.off=[a(e-s,this.pan[0]),a(t-o,this.pan[1])],this.pan=[e-s>=0?0:this.off[0]-(e-s)/2,t-o>=0?0:this.off[1]-(t-o)/2],Object.assign(this.ui.canvas.style,{left:`${this.off[0]}px`,top:`${this.off[1]}px`,width:`${s}px`,height:`${o}px`}),this.placeInput()}zoomAt(e,t,n){let i=Math.max(1,Math.min(MM,this.zoom*e));if(i===this.zoom)return;let s=[(t-this.off[0])/this.k,(n-this.off[1])/this.k],o=this.ui.layer.clientWidth,a=this.ui.layer.clientHeight,[l,c]=this.size,h=Math.min(o/l,a/c)*i;this.zoom=i,this.pan=[t-s[0]*h-(o-l*h)/2,n-s[1]*h-(a-c*h)/2],this.layout()}fit(){this.zoom=1,this.pan=[0,0],this.layout()}undo(){if(this.editing){this.cancelText();return}let e=this.history.pop();e&&(this.future.push(Ua(this.shapes)),this.shapes=e,this.changed())}redo(){let e=this.future.pop();e&&(this.history.push(Ua(this.shapes)),this.shapes=e,this.changed())}async image(){this.commitText(),this.drag=null,this.draw(!1);let e=await new Promise(t=>this.ui.canvas.toBlob(t,"image/png"));if(this.draw(),!e)throw new Error("Could not create the image.");return new Uint8Array(await e.arrayBuffer())}sel(){return this.selected==null?void 0:this.shapes.find(e=>e.id===this.selected)}remember(e=Ua(this.shapes)){this.history.push(e),this.future=[]}changed(){this.sel()||(this.selected=null),this.renderUi(),this.draw()}setTool(e){this.tool=e,e!=="select"&&(this.selected=null),this.renderUi(),this.draw()}setColor(e,t){this.color=e,this.colorName=t;let n=this.sel();n&&n.color!==e&&(this.remember(),n.color=e),this.editing&&(this.editing.color=e,this.ui.text.style.color=e),this.renderUi(),this.draw()}removeSelected(){let e=this.sel();e&&(this.remember(),this.shapes=this.shapes.filter(t=>t!==e),this.changed())}nudge(e,t){let n=this.sel();n&&(this.remember(),e==="ArrowLeft"?n.x-=t:e==="ArrowRight"?n.x+=t:e==="ArrowUp"?n.y-=t:e==="ArrowDown"&&(n.y+=t),this.changed())}escape(){if(this.selected!=null){this.selected=null,this.changed();return}if(!this.shapes.length||Date.now()<this.escUntil){this.close();return}this.escUntil=Date.now()+3e3,ro("Press Escape again to discard the drawing.","info")}makeShape(e,t,n,i=0){let s=n.map(c=>c[0]),o=n.map(c=>c[1]),a=(Math.min(...s)+Math.max(...s))/2,l=(Math.min(...o)+Math.max(...o))/2;return{id:i,tool:e,color:t,pts:n.map(c=>[c[0]-a,c[1]-l]),x:a,y:l,rot:0,sx:1,sy:1}}bounds(e){if(e.box)return[-e.box[0]/2,-e.box[1]/2,e.box[0]/2,e.box[1]/2];let t=e.pts.map(i=>i[0]),n=e.pts.map(i=>i[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}world(e,t){let[n,i]=ho(e.rot,t[0]*e.sx,t[1]*e.sy);return[e.x+n,e.y+i]}outline(e){if(e.tool==="pen"||e.tool==="line"||e.tool==="arrow")return e.pts.map(h=>this.world(e,h));let[t,n,i,s]=this.bounds(e);if(e.tool==="rect")return[[t,n],[i,n],[i,s],[t,s],[t,n]].map(h=>this.world(e,h));let o=(t+i)/2,a=(n+s)/2,l=(i-t)/2,c=(s-n)/2;return Array.from({length:73},(h,u)=>this.world(e,[o+l*Math.cos(u/72*2*Math.PI),a+c*Math.sin(u/72*2*Math.PI)]))}frame(e){let[t,n,i,s]=this.bounds(e),o=t*e.sx-bi,a=i*e.sx+bi,l=n*e.sy-bi,c=s*e.sy+bi,h=(u,d)=>{let[f,g]=ho(e.rot,u,d);return[e.x+f,e.y+g]};return{corners:[h(o,l),h(a,l),h(a,c),h(o,c)],top:h((o+a)/2,l),rotate:h((o+a)/2,l-bM),rect:[o,l,a,c]}}hits(e,t){if(e.tool==="text"){let[s,o,a,l]=this.bounds(e),[c,h]=ho(-e.rot,t[0]-e.x,t[1]-e.y);return c/e.sx>=s&&c/e.sx<=a&&h/e.sy>=o&&h/e.sy<=l}let n=this.outline(e),i=wM/this.k;if(n.length===1)return ys(t,n[0])<=i;for(let s=1;s<n.length;s++)if(TM(t,n[s-1],n[s])<=i)return!0;return!1}hit(e){for(let t=this.shapes.length-1;t>=0;t--)if(this.hits(this.shapes[t],e))return this.shapes[t]}handleAt(e,t){let n=this.frame(e),i=_M/this.k;if(ys(t,n.rotate)<=i)return{kind:"rotate"};let s=n.corners.findIndex(d=>ys(t,d)<=i);if(s>=0)return{kind:"scale",corner:s};let[o,a]=ho(-e.rot,t[0]-e.x,t[1]-e.y),[l,c,h,u]=n.rect;return o>=l&&o<=h&&a>=c&&a<=u?{kind:"move"}:null}scaleTo(e,t,n,i,s){let[o,a,l,c]=this.bounds(t),h=l-o,u=c-a,d=this.frame(t).corners[(n+2)%4],f=n===1||n===2?1:-1,g=n>=2?1:-1,[x,p]=ho(-t.rot,i[0]-d[0],i[1]-d[1]),m=h>1?Math.max(.05,(f*x-2*bi)/h):t.sx,y=u>1?Math.max(.05,(g*p-2*bi)/u):t.sy;if(s||t.tool==="text"){let _=Math.max(h>1?m/t.sx:0,u>1?y/t.sy:0)||1;m=t.sx*_,y=t.sy*_}let[b,v]=ho(t.rot,f>0?o*m-bi:l*m+bi,g>0?a*y-bi:c*y+bi);e.sx=m,e.sy=y,e.x=d[0]-b,e.y=d[1]-v}at(e){let t=this.ui.canvas.getBoundingClientRect(),n=(e.clientX-t.left)/(t.width||1)*this.size[0],i=(e.clientY-t.top)/(t.height||1)*this.size[1];return[Math.max(0,Math.min(this.size[0],n)),Math.max(0,Math.min(this.size[1],i))]}installPointer(){let e=this.ui.canvas,t=this.ui.layer,n=s=>!!s.target.closest(".float, .mk-actions, .mk-text");t.addEventListener("wheel",s=>{if(n(s))return;s.preventDefault();let o=t.getBoundingClientRect();this.zoomAt(Math.exp(-s.deltaY*.0015),s.clientX-o.left,s.clientY-o.top)},{passive:!1}),t.addEventListener("pointerdown",s=>{if(!(s.button!==1&&s.button!==2||n(s))){s.preventDefault(),this.panning={id:s.pointerId,x:s.clientX,y:s.clientY,pan:[...this.pan]};try{t.setPointerCapture(s.pointerId)}catch{}t.style.cursor="grabbing"}}),t.addEventListener("pointermove",s=>{let o=this.panning;!o||o.id!==s.pointerId||(this.pan=[o.pan[0]+s.clientX-o.x,o.pan[1]+s.clientY-o.y],this.layout())});let i=s=>{this.panning?.id===s.pointerId&&(this.panning=null,t.style.cursor="")};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("contextmenu",s=>{n(s)||s.preventDefault()}),e.addEventListener("pointerdown",s=>{if(s.button!==0||this.panning)return;s.preventDefault(),this.commitText();let o=this.at(s);if(this.tool==="select")this.pressSelect(o);else if(this.tool==="text"){let a=this.hit(o);a?.tool==="text"?this.editText(a):this.openText(o);return}else this.drag={kind:"draw",tool:this.tool,color:this.color,raw:[this.tool==="pen"?o:this.snap(o,s.altKey)]};if(this.drag)try{e.setPointerCapture(s.pointerId)}catch{}this.draw()}),e.addEventListener("pointermove",s=>{if(this.panning)return;let o=this.at(s);if(!this.drag){this.tool==="select"&&(e.style.cursor=this.cursorAt(o));return}this.dragTo(o,s.shiftKey,s.altKey),this.draw()}),e.addEventListener("pointerup",s=>{let o=this.drag;if(o){if(this.dragTo(this.at(s),s.shiftKey,s.altKey),this.drag=null,o.kind==="draw"){let[a,l=a]=o.raw;(o.tool==="pen"||ys(a,l)>=4)&&(this.remember(),this.shapes.push(this.makeShape(o.tool,o.color,o.raw,this.nextId++)))}else o.moved&&this.remember(o.before);this.renderUi(),this.draw()}}),e.addEventListener("pointercancel",()=>{let s=this.drag;this.drag=null,s&&s.kind!=="draw"&&s.moved&&(this.shapes=s.before),this.changed()})}pressSelect(e){let t=this.sel(),n=t,i=t?this.handleAt(t,e):null;if(i||(n=this.hit(e),i=n?{kind:"move"}:null),!n||!i){this.selected=null,this.lastPress=null,this.renderUi();return}let s=Date.now();if(i.kind==="move"&&n.tool==="text"&&this.lastPress?.id===n.id&&s-this.lastPress.t<450){this.lastPress=null,this.editText(n);return}this.lastPress={id:n.id,t:s},this.selected=n.id,this.drag={kind:i.kind,corner:i.kind==="scale"?i.corner:0,id:n.id,start:e,orig:Ua(n),before:Ua(this.shapes),moved:!1},this.renderUi()}dragTo(e,t,n=!1){let i=this.drag;if(i.kind==="draw"){i.tool==="pen"?ys(e,i.raw[i.raw.length-1])>=1.5&&i.raw.push(e):t&&(i.tool==="line"||i.tool==="arrow")?i.raw[1]=SM(i.raw[0],e):t?i.raw[1]=EM(i.raw[0],this.snap(e,n)):i.raw[1]=this.snap(e,n);return}let s=this.shapes.find(a=>a.id===i.id);if(!s||!i.moved&&ys(e,i.start)<1)return;i.moved=!0;let o=i.orig;if(i.kind==="move")s.x=o.x+e[0]-i.start[0],s.y=o.y+e[1]-i.start[1];else if(i.kind==="rotate"){let a=o.rot+Math.atan2(e[1]-o.y,e[0]-o.x)-Math.atan2(i.start[1]-o.y,i.start[0]-o.x);t&&(a=Math.round(a/(Math.PI/12))*(Math.PI/12)),s.rot=a}else this.scaleTo(s,o,i.corner,e,t)}snap(e,t){if(!this.grid||t)return e;let n=(i,s)=>Math.max(0,Math.min(s,Math.round(i/lo)*lo));return[n(e[0],this.size[0]),n(e[1],this.size[1])]}cursorAt(e){let t=this.sel(),n=t?this.handleAt(t,e):null;if(n?.kind==="rotate")return"grab";if(n?.kind==="scale"){let i=this.frame(t).corners[n.corner],s=(Math.atan2(i[1]-t.y,i[0]-t.x)*180/Math.PI+180)%180;return["ew-resize","nwse-resize","ns-resize","nesw-resize"][Math.round(s/45)%4]}return n||this.hit(e)?"move":"default"}font(){return`600 ${er}px ${co("--sans")||"sans-serif"}`}textBox(e){let t=this.ui.canvas.getContext("2d");if(!t)return[e.length*er*.6+2*ao[0],er+2*ao[1]];t.save(),t.font=this.font();let n=t.measureText(e).width;return t.restore(),[n+2*ao[0],er+2*ao[1]]}openText(e){this.editing={id:null,p:e,color:this.color},this.showInput("",e,"",er)}editText(e){this.editing={id:e.id,p:[e.x,e.y],color:e.color},this.showInput(e.text??"",[e.x,e.y],"translate(-50%, -50%)",er*e.sx),this.draw()}showInput(e,t,n,i){let s=this.ui.text;s.value=e,Object.assign(s.style,{fontSize:`${i}px`,color:this.editing.color}),this.input={p:t,transform:n},this.placeInput(),s.hidden=!1,setTimeout(()=>{s.focus(),s.setSelectionRange(s.value.length,s.value.length)},0)}placeInput(){let e=this.input;e&&Object.assign(this.ui.text.style,{left:`${this.off[0]+e.p[0]*this.k}px`,top:`${this.off[1]+e.p[1]*this.k}px`,transformOrigin:"0 0",transform:`scale(${this.k}) ${e.transform}`})}commitText(){let e=this.editing;if(!e)return;this.editing=null,this.input=null;let t=this.ui.text.value.trim();if(this.ui.text.hidden=!0,e.id!=null){let n=this.shapes.find(i=>i.id===e.id);n&&(t!==n.text||e.color!==n.color)&&(this.remember(),t?(n.text=t,n.color=e.color,n.box=this.textBox(t)):this.shapes=this.shapes.filter(i=>i!==n))}else if(t){this.remember();let n=this.textBox(t);this.shapes.push({id:this.nextId++,tool:"text",color:e.color,pts:[],text:t,box:n,x:e.p[0]+n[0]/2,y:e.p[1]+n[1]/2,rot:0,sx:1,sy:1})}this.changed()}cancelText(){this.editing=null,this.input=null,this.ui.text.hidden=!0,this.draw()}draw(e=!0){let t=this.ui.canvas,n=t.getContext("2d");if(!n||!t.width)return;n.setTransform(1,0,0,1,0,0),this.bg&&!this.blankBg?n.drawImage(this.bg,0,0):(n.fillStyle=co("--s2")||"#1b1e23",n.fillRect(0,0,t.width,t.height)),n.setTransform(this.scale,0,0,this.scale,0,0),this.grid&&this.paintGrid(n);for(let o of this.shapes)o.id!==this.editing?.id&&this.paint(n,o);let i=this.drag;i?.kind==="draw"&&this.paint(n,this.makeShape(i.tool,i.color,i.raw));let s=e&&this.tool==="select"?this.sel():void 0;s&&s.id!==this.editing?.id&&this.paintSelection(n,s)}paint(e,t){if(e.save(),e.strokeStyle=e.fillStyle=t.color,e.lineWidth=yM,e.lineCap="round",e.lineJoin="round",e.shadowColor="rgba(0,0,0,.55)",e.shadowBlur=3*this.scale,t.tool==="text"&&t.text&&t.box){e.translate(t.x,t.y),e.rotate(t.rot),e.scale(t.sx,t.sy),e.font=this.font();let o=e.measureText(t.text),a=o.fontBoundingBoxAscent,l=o.fontBoundingBoxDescent;e.fillText(t.text,-t.box[0]/2+ao[0],-t.box[1]/2+ao[1]+(er-a-l)/2+a),e.restore();return}let n=this.outline(t),[i,s=i]=n;if(e.beginPath(),e.moveTo(i[0],i[1]),t.tool==="pen"){n.length===1&&e.lineTo(i[0]+.01,i[1]);for(let o=1;o<n.length-1;o++)e.quadraticCurveTo(n[o][0],n[o][1],(n[o][0]+n[o+1][0])/2,(n[o][1]+n[o+1][1])/2);n.length>1&&e.lineTo(n[n.length-1][0],n[n.length-1][1])}else if(t.tool==="line")e.lineTo(s[0],s[1]);else if(t.tool==="arrow"){let o=Math.atan2(s[1]-i[1],s[0]-i[0]),a=Math.min(16,ys(i,s)*.4);e.lineTo(s[0],s[1]);for(let l of[-.5,.5])e.moveTo(s[0],s[1]),e.lineTo(s[0]-a*Math.cos(o+l),s[1]-a*Math.sin(o+l))}else{for(let o of n.slice(1))e.lineTo(o[0],o[1]);e.closePath()}e.stroke(),e.restore()}paintGrid(e){let[t,n]=this.size;e.save();let i=s=>(Math.round(s*this.scale)+.5)/this.scale;for(let s of[!1,!0]){e.beginPath();for(let o=0;o*lo<=t;o++)if(o%Rg===0===s){let a=i(o*lo);e.moveTo(a,0),e.lineTo(a,n)}for(let o=0;o*lo<=n;o++)if(o%Rg===0===s){let a=i(o*lo);e.moveTo(0,a),e.lineTo(t,a)}e.strokeStyle=s?"rgba(150,158,170,.42)":"rgba(150,158,170,.2)",e.lineWidth=1/this.scale,e.stroke()}e.restore()}paintSelection(e,t){let n=this.frame(t);e.save(),e.strokeStyle=co("--acc")||"#f29a38",e.fillStyle=co("--tx")||"#e6e8eb",e.lineWidth=1,e.setLineDash([4,3]),e.beginPath(),n.corners.forEach((i,s)=>s?e.lineTo(i[0],i[1]):e.moveTo(i[0],i[1])),e.closePath(),e.moveTo(n.top[0],n.top[1]),e.lineTo(n.rotate[0],n.rotate[1]),e.stroke(),e.setLineDash([]),e.lineWidth=1.5;for(let i of n.corners)e.fillRect(i[0]-4,i[1]-4,8,8),e.strokeRect(i[0]-4,i[1]-4,8,8);e.beginPath(),e.arc(n.rotate[0],n.rotate[1],5,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}renderUi(){let e=this.ui;e.tools.querySelectorAll("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.tool===this.tool))),e.palette.querySelectorAll("[data-color]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.color===this.colorName))),e.colorSwatch.style.setProperty("--c",this.color),/^#[0-9a-f]{6}$/i.test(this.color)&&(e.custom.value=this.color),e.undo.disabled=!this.history.length&&!this.editing,e.del.disabled=this.selected==null,e.blank.setAttribute("aria-pressed",String(this.blankBg)),e.grid.setAttribute("aria-pressed",String(this.grid)),e.canvas.style.cursor=this.tool==="select"?"default":this.tool==="text"?"text":"crosshair";let t=this.blankBg?"Blank canvas. The image is saved in ":this.sourceFile?`Image ${this.sourceFile}. The markup is saved as a new file in `:`Viewer image from ${bg(this.takenAt)}. It is saved in `;e.hint.replaceChildren(t,ee("code",{textContent:".soma/feedback/"}),", and its path goes into the agent\u2019s input. Scroll to zoom, drag with the right mouse button to pan, Ctrl 0 fits.")}state(){let e=(t,n=2)=>+t.toFixed(n);return{active:this.active,source:this.source,zoom:+this.zoom.toFixed(3),view:[+this.k.toFixed(3),+this.off[0].toFixed(1),+this.off[1].toFixed(1)],tool:this.tool,color:this.color,blank:this.blankBg,grid:this.grid,size:this.size,pixels:[this.ui.canvas.width,this.ui.canvas.height],shapes:this.shapes.map(t=>t.tool),items:this.shapes.map(t=>({tool:t.tool,color:t.color,text:t.text??null,x:e(t.x),y:e(t.y),rot:e(t.rot,4),sx:e(t.sx,3),sy:e(t.sy,3)})),selected:this.shapes.findIndex(t=>t.id===this.selected),editing:!!this.editing,undo:this.history.length,redo:this.future.length}}relayout(){this.active&&this.layout()}handles(){let e=this.sel();if(!e)return null;let t=this.frame(e);return{corners:t.corners,rotate:t.rotate,center:[e.x,e.y]}}pixel(e,t){let n=this.ui.canvas.getContext("2d");return n?[...n.getImageData(Math.round(e*this.scale),Math.round(t*this.scale),1,1).data]:[]}};function EM(r,e){let t=Math.max(Math.abs(e[0]-r[0]),Math.abs(e[1]-r[1]));return[r[0]+Math.sign(e[0]-r[0]||1)*t,r[1]+Math.sign(e[1]-r[1]||1)*t]}function SM(r,e){let t=Math.PI/12,n=Math.round(Math.atan2(e[1]-r[1],e[0]-r[0])/t)*t,i=ys(r,e);return[r[0]+i*Math.cos(n),r[1]+i*Math.sin(n)]}function TM(r,e,t){let n=t[0]-e[0],i=t[1]-e[1],s=n*n+i*i,o=s?Math.max(0,Math.min(1,((r[0]-e[0])*n+(r[1]-e[1])*i)/s)):0;return Math.hypot(r[0]-e[0]-o*n,r[1]-e[1]-o*i)}var AM={x:[1,0,0],y:[0,1,0],z:[0,0,1]},RM={x:1,y:-1,z:1},Cg=(r,e=2)=>(Math.abs(r)<5e-4?0:r).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:Math.max(3,e),useGrouping:!1}).replace(/^-/,"\u2212"),Yc=r=>(Math.abs(r)<5e-4?0:r).toFixed(3),Pg=r=>`(${r.map(e=>+(Math.abs(e)<5e-7?0:e).toFixed(4)).join(", ")})`,Ig=(r,e)=>r[0]*e[0]+r[1]*e[1]+r[2]*e[2];function CM(r){let e=Math.max(r/500,1e-4),t=10**Math.floor(Math.log10(e));return[1,2,5,10].map(n=>n*t).find(n=>n>=e)??t*10}var Kc=class{constructor(e,t){this.ui=e;this.deps=t;e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.axes.querySelectorAll("[data-axis]").forEach(n=>n.addEventListener("click",()=>{let i=n.dataset.axis;i==="face"?this.startPick():this.setAxis(i)})),e.range.addEventListener("input",()=>this.setShown(Number(e.range.value))),e.value.addEventListener("change",()=>this.takeInput()),e.value.addEventListener("blur",()=>this.showValue()),e.value.addEventListener("keydown",n=>{if(n.key==="Enter")n.preventDefault(),this.takeInput(),this.showValue(),e.value.select();else if(n.key==="Escape")n.preventDefault(),n.stopPropagation(),this.showValue(),e.value.blur();else if(n.key==="ArrowUp"||n.key==="ArrowDown"){n.preventDefault();let i=(n.shiftKey?10:n.altKey?.1:1)*(this.units==="in"?.1*kt:1)*(n.key==="ArrowUp"?1:-1);this.setShown(this.shown()+i),this.showValue(),e.value.select()}}),e.flip.addEventListener("click",()=>{this.flipped=!this.flipped,this.apply()}),e.look.addEventListener("click",()=>this.deps.viewer.lookFrom(this.removedDir())),window.addEventListener("keydown",n=>{!this.picking||n.key!=="Escape"||n.target?.closest?.("#terminals, #code-view, .menu")||(n.preventDefault(),n.stopPropagation(),this.cancelPick())},!0),this.render()}active=!1;axis="x";value=0;flipped=!1;face=null;range=[0,1];picking=!1;note="";units="mm";get isActive(){return this.active}setUnits(e){e!==this.units&&(this.units=e,this.ui.unit.textContent=e,this.ui.value.title=e==="in"?"Enter a value or a calculation (1/4 + 0.1, 1-1/2, 6 mm) and press Enter. Arrow keys: 0.1 in, with Shift 1 in, with Alt 0.01 in":"Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm",this.render())}len(e){return this.units==="in"?Cg(e/kt,Da(2)):Cg(e)}setActive(e){e!==this.active&&(this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.card.hidden=!e,this.stopPick(),this.note="",e?(this.updateRange(),this.value=this.mid(),this.apply()):this.deps.viewer.setSection(null),this.render())}showPlane(e,t,n){let i=Math.hypot(t[0],t[1],t[2]);if(!(i>1e-9))return;this.stopPick();let s=t.map(o=>o/i);this.axis="face",this.flipped=!1,this.note="",this.face={normal:s,point:[...e],name:n,base:Ig(s,e),drawing:!0},this.active||(this.active=!0,this.ui.button.setAttribute("aria-pressed","true"),this.ui.card.hidden=!1),this.updateRange(),this.value=this.face.base,this.apply()}get fromDrawing(){return this.active&&this.axis==="face"&&!!this.face?.drawing}refresh(){this.active&&(this.updateRange(),this.apply())}agentText(){if(!this.active)return null;if(this.axis!=="face"){let n=this.axis.toUpperCase(),i=this.removedSign()>0?">":"<";return`section view at ${n} = ${Yc(this.value)} mm, ${n} ${i} ${Yc(this.value)} is cut away`}let e=this.removedDir(),t=this.planePoint();return this.face.drawing?`section view as ${this.face.name}, plane through (${t.map(Yc).join(", ")}) mm, the side towards ${Pg(e)} is cut away`:`section view, plane through (${t.map(Yc).join(", ")}) mm parallel to a face of "${this.face.name}", the side towards ${Pg(e)} is cut away`}dir(){return this.axis==="face"?this.face.normal:AM[this.axis]}removedSign(){let e=this.axis==="face"?1:RM[this.axis];return this.flipped?-e:e}removedDir(){return this.dir().map(e=>e*this.removedSign())}planePoint(){let e=this.dir();if(this.axis!=="face")return e.map(n=>n*this.value);let t=this.value-this.face.base;return this.face.point.map((n,i)=>n+e[i]*t)}shown(){return this.axis==="face"?this.face.base-this.value:this.value}setShown(e){Number.isFinite(e)&&(this.value=this.axis==="face"?this.face.base-e:e,this.apply())}showValue(){this.active&&(this.ui.value.value=this.len(this.shown()))}takeInput(){let e=xg(this.ui.value.value,this.units);if(!e.ok){this.render();return}this.setShown(this.units==="in"?e.value*kt:e.value)}updateRange(){this.range=this.deps.viewer.extent(this.dir())??[-1,1]}mid(){return(this.range[0]+this.range[1])/2}setAxis(e){if(this.stopPick(),this.note="",this.axis===e){this.render();return}this.axis=e,this.flipped=!1,this.updateRange(),this.value=this.mid(),this.apply()}startPick(){this.picking=!0,this.note="",this.deps.viewer.pickPlane(e=>this.picked(e)),this.render()}picked(e){if(!this.picking)return;if(!e||e.surface!=="PLANE"){this.note=e?"That is not a planar face. Please click a planar face.":"There is no face there. Please click a planar face.",this.deps.viewer.pickPlane(n=>this.picked(n)),this.render();return}this.picking=!1,this.note="",this.axis="face",this.flipped=!1,this.face={normal:e.normal,point:e.point,name:e.name,base:Ig(e.normal,e.point)},this.updateRange();let t=this.deps.viewer.extent(e.normal,[e.partId]);this.value=t?(t[0]+t[1])/2:this.mid(),this.apply()}cancelPick(){this.stopPick(),this.note="",this.render()}stopPick(){this.picking&&(this.picking=!1,this.deps.viewer.pickPlane(null))}apply(){if(!this.active)return;let e=this.removedSign(),t=this.dir().map(n=>-e*n);this.deps.viewer.setSection({normal:t,constant:e*this.value}),this.render()}render(){let{ui:e}=this;if(e.axes.querySelectorAll("[data-axis]").forEach(l=>{let c=l.dataset.axis,h=this.picking?c==="face":c===this.axis;l.setAttribute("aria-checked",String(h)),l.classList.toggle("waiting",this.picking&&c==="face")}),!this.active)return;let t=this.axis==="face"&&!!this.face,[n,i]=t?[this.face.base-this.range[1],this.face.base-this.range[0]]:this.range,s=this.shown(),o=CM(i-n);e.range.min=String(Math.min(n,s)),e.range.max=String(Math.max(i,s)),e.range.step=String(o),e.range.value=String(s),document.activeElement!==e.value&&this.showValue(),e.label.textContent=t?"Depth":`${this.axis.toUpperCase()} =`,e.flip.disabled=e.look.disabled=this.picking,e.range.disabled=e.value.disabled=this.picking;let a;this.picking?a=this.note||"Click a planar face in the model. Escape cancels.":t&&this.face.drawing?a=`As ${this.face.name}, depth from its cutting plane.`:t?a=`Parallel to a face of \u201C${this.face.name}\u201D, depth from the face.`:a=`Cut away: ${this.axis.toUpperCase()} ${this.removedSign()>0?">":"<"} ${this.len(this.value)} ${this.units}`,e.hint.textContent=a,e.hint.classList.toggle("warn",!!this.note)}state(){return{active:this.active,axis:this.axis,value:this.value,shown:this.active?this.shown():null,flipped:this.flipped,picking:this.picking,range:this.range,face:this.face,text:this.ui.card.innerText,agent:this.agentText()}}};var Oa="ref",jc=class r{constructor(e,t){this.root=e;this.hooks=t;let n=ee("button",{className:"hb",title:"Close the search (Escape)",ariaLabel:"Close the search"},Et("x",13,2));n.addEventListener("click",()=>this.setSearching(!1)),this.search.append(Et("search",14,1.9),this.input,this.hits,n),this.input.addEventListener("input",()=>{this.filter=this.input.value.trim().toLowerCase(),this.render()}),this.input.addEventListener("keydown",i=>{i.key==="Escape"&&(i.stopPropagation(),this.setSearching(!1))}),e.replaceChildren(this.head,this.note,this.search,this.rowsEl,this.foot),window.addEventListener("pointerup",()=>{this.painting=null}),window.addEventListener("pointercancel",()=>{this.painting=null}),this.render()}parts=[];only=null;selected=new Set;anchor=null;painting=null;open=!1;searching=!1;filter="";placeholder="";title="";expanded=new Set;comps=new Map;head=ee("div",{className:"tr-hd"});note=ee("div",{className:"tr-note",hidden:!0});search=ee("div",{className:"tr-search",hidden:!0});input=ee("input",{type:"search",placeholder:"Search part",ariaLabel:"Search part",spellcheck:!1});hits=ee("span",{className:"tr-hits"});rowsEl=ee("div",{className:"tr-rows",role:"tree"});foot=ee("div",{className:"tr-ft",hidden:!0});setTitle(e){this.title=e,this.render()}message(e){this.placeholder=e,this.parts=[],this.render()}setComponents(e){this.comps=new Map(e.map(t=>[t.folder.replace(/^components\//,""),t])),this.render()}set(e,t){this.parts=e,this.selected=new Set(t),this.placeholder="",this.render()}select(e){this.selected=new Set(e),e.length===1&&(this.anchor=e[0]),this.render(),this.rowsEl.querySelector(".tr-row.sel")?.scrollIntoView({block:"nearest"})}limit(e){this.only=e?new Set(e):null,this.render()}get isOpen(){return this.open}setOpen(e){e!==this.open&&(this.open=e,e||this.setSearching(!1,!1),this.render(),this.hooks.resized())}names(){return this.shown().map(e=>e.name)}shown(){let e=this.parts.filter(n=>n.role!=="reference"&&(!this.only||this.only.has(n.name))),t=this.parts.filter(n=>n.role==="reference"&&(!this.only||this.only.has(n.name)));return[...r.flat(r.build("own",e)),...r.flat(r.build(Oa,t))]}setSearching(e,t=!0){this.searching=e,this.search.hidden=!e,this.head.hidden=e,e||(this.input.value="",this.filter=""),t&&this.render(),e&&this.input.focus()}render(){let e=this.parts.filter(l=>!this.only||this.only.has(l.name)),t=e.filter(l=>!this.hooks.isVisible(l.id)).length;if(this.root.classList.toggle("open",this.open),this.renderHead(e.length,t),this.renderNote(),this.rowsEl.hidden=!this.open,this.foot.hidden=!this.open||!t,!this.open)return;let n=ee("button",{textContent:"Show all",title:"Show all hidden parts again"});if(n.addEventListener("click",()=>{this.hooks.showAll(),this.render()}),this.foot.replaceChildren(Et("eyeoff",13,1.8),ee("span",{textContent:`${t} hidden`}),n),!e.length){this.rowsEl.replaceChildren(ee("div",{className:"tr-hint",textContent:this.placeholder||"No parts yet."})),this.hits.textContent="";return}let i=l=>!this.filter||l.name.toLowerCase().includes(this.filter)||(l.group??"").toLowerCase().includes(this.filter),s=r.build("own",e.filter(l=>l.role!=="reference"&&i(l))),o=r.build(Oa,e.filter(l=>l.role==="reference"&&i(l)));o.items.length&&s.items.push({group:{...o,name:"References"}});let a=this.rows(s,[]);this.hits.textContent=this.filter?`${r.ids(s).length} of ${e.length}`:"",a.length||a.push(ee("div",{className:"tr-hint",textContent:"No part matches the search."})),this.rowsEl.replaceChildren(...a)}renderHead(e,t){let n=ee("button",{className:"tr-toggle",title:this.open?"Collapse the structure tree (F3)":"Show the parts of the model (F3)"},ee("span",{className:"chev"},Et(this.open?"down":"right",13,2)),ee("span",{className:"ico"},Et("tree",15,1.8)),ee("b",{textContent:this.title||"Model"}),!this.open&&t?ee("span",{className:"n",textContent:`\xB7 ${t} hidden`}):null);n.setAttribute("aria-expanded",String(this.open)),n.addEventListener("click",()=>this.setOpen(!this.open));let i=[n];if(this.open&&e){let s=ee("button",{className:"hb",title:"Search parts",ariaLabel:"Search parts"},Et("search",14,1.9));s.addEventListener("click",()=>this.setSearching(!0)),i.push(ee("span",{className:"sp"}),s)}this.head.replaceChildren(...i)}renderNote(){let e=[...this.comps.values()].filter(s=>s.mode==="link"),t=e.filter(s=>s.state==="outdated"),n=e.filter(s=>s.state==="missing");if(this.note.hidden=!t.length&&!n.length,this.note.hidden){this.note.replaceChildren();return}let i=[];if(t.length){let s=t.map(a=>a.name).join(", "),o=ee("button",{className:"tr-upd",textContent:t.length>1?"Update all":"Update",title:"Copy the current state of the original into this model"});o.addEventListener("click",()=>this.hooks.updateComponents(null)),i.push(ee("div",{className:"tr-note-row warn"},Et("alert",13,2),ee("span",{textContent:t.length>1?`${t.length} components out of date: ${s}`:`${s}: the original has changed`,title:t.map(a=>a.source??"").join(`
`)}),o))}for(let s of n)i.push(ee("div",{className:"tr-note-row miss"},Et("link",13,2),ee("span",{textContent:`${s.name}: original not found`,title:`${s.message??""}
The component keeps working with its copy.`.trim()})));this.note.replaceChildren(...i)}static build(e,t){let n={key:e,name:"",items:[]};for(let i of t){let s=n,o=[];for(let a of(i.group??"").split("/").filter(Boolean)){o.push(a);let l=s.items.find(c=>"group"in c&&c.group.name===a)?.group;l||(l={key:`${s.key}/${a}`,name:a,items:[]},s.items.push({group:l})),i.component&&e!==Oa&&i.componentGroup===o.join("/")&&(l.component=i.component),s=l}s.items.push({part:i})}return n}static flat(e){return e.items.flatMap(t=>"part"in t?[t.part]:r.flat(t.group))}static ids(e){return r.flat(e).map(t=>t.id)}rows(e,t){let n=[];return e.items.forEach((i,s)=>{let o=s===e.items.length-1;if("part"in i){n.push(this.row(i.part,t,o));return}let a=i.group,l=!!this.filter||this.expanded.has(a.key);n.push(this.groupRow(a,t,o,l)),l&&n.push(...this.rows(a,[...t,!o]))}),n}static branches(e,t,n){let i=ee("span",{className:"br"});for(let s of e)i.append(ee("i",{className:s?"v":""}));return i.append(ee("i",{className:t?"l":"t"})),n&&i.append(ee("i",{className:"h"})),i}groupRow(e,t,n,i){let s=r.ids(e),o=s.some(g=>this.hooks.isVisible(g)),a=s.filter(g=>this.hooks.isGhost(g)).length,l=()=>{i?this.expanded.delete(e.key):this.expanded.add(e.key),this.render()},c=!i&&s.some(g=>this.selected.has(g)),h=ee("button",{className:"chev",title:i?"Collapse group":"Expand group",ariaLabel:`${i?"Collapse":"Expand"} group ${e.name}`},Et(i?"down":"right",12,2));h.setAttribute("aria-expanded",String(i)),h.addEventListener("click",l);let u=ee("button",{className:"nm",textContent:e.name,title:i?"Collapse group":"Expand group"});u.addEventListener("click",l);let d=e.component?this.comps.get(e.component)??null:null,f=ee("div",{className:"tr-row gr"+(o?"":" off")+(c?" sel":"")},r.branches(t,n,!1),h,this.eyeButton(`group ${e.name}`,e.key,o,g=>this.hooks.setVisible(s,!g)),this.ghostButton(`group ${e.name}`,e.key,a===s.length,a>0&&a<s.length,g=>this.hooks.setGhost(s,g)),u,e.component?this.componentChip(e.component,d):null,ee("span",{className:"cnt",textContent:String(s.length)}));return f.setAttribute("role","treeitem"),f.dataset.group=e.key,e.component&&(f.dataset.component=e.component),f.addEventListener("contextmenu",g=>{g.preventDefault(),this.hooks.groupContext(s,e.name,g.clientX,g.clientY,d)}),f}row(e,t,n){let i=this.hooks.isVisible(e.id),s=this.hooks.isGhost(e.id),o=ee("button",{className:"nm",textContent:e.name,title:`${e.name}: select and show the code location. Ctrl adds or removes, Shift selects a range. Right-click for more.`});o.addEventListener("click",l=>this.clickName(e.id,l));let a=ee("div",{className:"tr-row"+(this.selected.has(e.id)?" sel":"")+(i?"":" off")},r.branches(t,n,!0),this.eyeButton(e.name,e.id,i,l=>this.hooks.setVisible([e.id],!l)),this.ghostButton(e.name,e.id,s,!1,l=>this.hooks.setGhost([e.id],l)),o);return a.setAttribute("role","treeitem"),a.dataset.id=e.id,a.addEventListener("contextmenu",l=>{l.preventDefault(),this.hooks.context(e.id,l.clientX,l.clientY)}),a}componentChip(e,t){let n=t?.mode==="link",i=t?.state??"copy",s=t?{copy:"Independent copy of another model",current:"Linked to another model, up to date",outdated:"Linked, the original has changed: click to update",missing:"Linked, the original is not found"}[i]+(t.source?`
${t.source}`:"")+(t.changed?`
Changed in this model`:""):`Component (${e})`,o=ee("button",{className:`tr-comp ${i}`,title:s,ariaLabel:s},Et(n?"link":"copy",12,2),i==="outdated"?ee("span",{textContent:"Update"}):null);return o.tabIndex=i==="outdated"?0:-1,o.addEventListener("click",a=>{a.stopPropagation(),i==="outdated"&&t&&this.hooks.updateComponents(t.name)}),o}clickName(e,t){if(t.shiftKey&&this.anchor){let n=[...this.rowsEl.querySelectorAll(".tr-row[data-id]")].map(o=>o.dataset.id),i=n.indexOf(this.anchor),s=n.indexOf(e);if(i>=0&&s>=0){this.hooks.select({how:"range",id:e,ids:n.slice(Math.min(i,s),Math.max(i,s)+1)});return}}this.anchor=e,this.hooks.select({how:t.ctrlKey||t.metaKey?"toggle":"replace",id:e})}paintable(e,t,n,i,s){return e.dataset.paint=t,e.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),this.painting={kind:t,on:!i,done:new Set([n])},s(!i),this.render())}),e.addEventListener("pointerover",o=>{let a=this.painting;!a||a.kind!==t||a.done.has(n)||!(o.buttons&1)||(a.done.add(n),i!==a.on&&(s(a.on),this.render()))}),e.addEventListener("click",o=>{o.detail===0&&(s(!i),this.render())}),e}eyeButton(e,t,n,i){let s=ee("button",{className:"tg eye"+(n?"":" on"),title:n?"Hide (drag across eyes: several)":"Show (drag across eyes: several)"},Et(n?"eye":"eyeoff",14,1.8));return s.setAttribute("aria-label",`${n?"Hide":"Show"} ${e}`),this.paintable(s,"eye",t,!n,i)}ghostButton(e,t,n,i,s){let o=ee("button",{className:"tg gh"+(n?" on":i?" partly":""),title:n?"Not transparent":"Make transparent"},Et("ghost",14,1.8));return o.setAttribute("aria-label",`${n?"Make opaque":"Make transparent"}: ${e}`),o.setAttribute("aria-pressed",String(n)),this.paintable(o,"gh",t,n,s)}expandAll(){let e=t=>t.items.forEach(n=>{"group"in n&&(this.expanded.add(n.group.key),e(n.group))});e(r.build("own",this.parts.filter(t=>t.role!=="reference"))),e(r.build(Oa,this.parts.filter(t=>t.role==="reference"))),this.expanded.add(Oa),this.render()}state(){return{open:this.open,searching:this.searching,title:this.title,names:this.names(),head:this.head.textContent,note:this.note.hidden?"":this.note.textContent,hits:this.hits.textContent,foot:this.foot.hidden?"":this.foot.textContent,rows:[...this.rowsEl.querySelectorAll(".tr-row")].map(e=>({name:e.querySelector(".nm")?.textContent??"",group:e.classList.contains("gr"),depth:e.querySelectorAll(".br i").length-(e.classList.contains("gr")?1:2),hidden:e.classList.contains("off"),ghost:!!e.querySelector(".gh.on"),partly:!!e.querySelector(".gh.partly"),sel:e.classList.contains("sel"),count:e.querySelector(".cnt")?.textContent??null,component:e.dataset.component??null,compState:e.querySelector(".tr-comp")?.classList[1]??null}))}}};var Lg={type:"change"},Pd={type:"start"},Ng={type:"end"},Zc=new _n,Dg=new Zt,PM=Math.cos(70*Sn.DEG2RAD),Kt=new T,Tn=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cd=1e-6,Jc=class extends wa{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:En.ROTATE,MIDDLE:En.DOLLY,RIGHT:En.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Lt,this._lastTargetPosition=new T,this._quat=new Lt().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new T,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new T,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LM.bind(this),this._onPointerDown=IM.bind(this),this._onPointerUp=DM.bind(this),this._onContextMenu=HM.bind(this),this._onMouseWheel=UM.bind(this),this._onKeyDown=OM.bind(this),this._onTouchStart=BM.bind(this),this._onTouchMove=FM.bind(this),this._onMouseDown=NM.bind(this),this._onMouseMove=kM.bind(this),this._interceptControlDown=zM.bind(this),this._interceptControlUp=VM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lg),this.update(),this.state=yt.NONE}update(e=null){let t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Kt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zc.origin.copy(this.object.position),Zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zc.direction))<PM?this.object.lookAt(this.target):(Dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zc.intersectPlane(Dg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cd||this._lastTargetPosition.distanceToSquared(this.target)>Cd?(this.dispatchEvent(Lg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Kt.copy(i).sub(this.target);let s=Kt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function IM(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function LM(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function DM(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ng),this.state=yt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function NM(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case En.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=yt.DOLLY;break;case En.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=yt.ROTATE}break;case En.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Pd)}function kM(r){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function UM(r){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(r.preventDefault(),this.dispatchEvent(Pd),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Ng))}function OM(r){this.enabled!==!1&&this._handleKeyDown(r)}function BM(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=yt.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=yt.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Pd)}function FM(r){switch(this._trackPointer(r),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=yt.NONE}}function HM(r){this.enabled!==!1&&r.preventDefault()}function zM(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function VM(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Id(r,e){if(e===ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Zr||e===Ra){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Zr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var _s=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Jd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xi.extractUrlBase(e);o=Xi.resolveURL(c,this.path)}else o=Xi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fg){try{o[tt.KHR_BINARY_GLTF]=new Qd(e)}catch(u){i&&i(u);return}s=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new af(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new Ud;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ef(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new tf;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new nf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function GM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ya(h),c.distance=u;break;case"spot":c=new va(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),_i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ud=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(i)}},Od=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Bd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],en),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Xd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Kd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},jd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Zd=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Jd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Ae,p=new T,m=new Lt,y=new T(1,1,1),b=new aa(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(p,m,y));for(let v in l)if(v==="_COLOR_0"){let _=l[v];b.instanceColor=new us(_.array,_.itemSize,_.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Mt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Fg="glTF",Ba=12,kg={JSON:1313821514,BIN:5130562},Qd=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ba,s=new DataView(e,Ba),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===kg.JSON){let c=new Uint8Array(e,Ba+o,a);this.content=n.decode(c)}else if(l===kg.BIN){let c=Ba+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ef=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=rf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=rf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=uo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(f)},a,c,en,d)})})}},tf=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},nf=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Qc=class extends Vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,p=-2*f+3*d,m=f-d,y=1-p,b=m-d+u;for(let v=0;v!==a;v++){let _=o[x+v+a],E=o[x+v+l]*h,S=o[g+v+a],A=o[g+v]*h;s[v]=y*_+b*E+p*S+m*A}return s}},WM=new Lt,sf=class extends Qc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return WM.fromArray(s).normalize().toArray(s),s}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ug={9728:Xt,9729:Qt,9984:qr,9985:xs,9986:Yi,9987:Dn},Og={33071:Hn,33648:ls,10497:ci},Ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:Oi,STEP:Ui},Dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hn})),r.DefaultMaterial}function tr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $M(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function YM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KM(r){let e,t=r.extensions&&r.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Nd(t.attributes):e=r.indices+":"+Nd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Nd(r.targets[n]);return e}function Nd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function of(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ZM=new Ae,af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new GM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new _a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return tr(s,a,i),_i(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Xi.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ld[i.type],a=uo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ke(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Ld[i.type],c=uo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,p;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=t.cache.get(y);b||(x=new c(a,m*f,i.count*f/h),b=new hs(x,f/h),t.cache.add(y,b)),p=new un(b,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),p=new Ke(x,l,g);if(i.sparse!==void 0){let m=Ld.SCALAR,y=uo[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new y(o[1],b,i.sparse.count*m),E=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Ke(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,A=_.length;S<A;S++){let w=_[S];if(p.setX(w,E[S*l]),l>=2&&p.setY(w,E[S*l+1]),l>=3&&p.setZ(w,E[S*l+2]),l>=4&&p.setW(w,E[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Ug[d.magFilter]||Qt,h.minFilter=Ug[d.minFilter]||Dn,h.wrapS=Og[d.wrapS]||ci,h.wrapT=Og[d.wrapT]||ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==Qt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Gt(x);p.needsUpdate=!0,d(p)}),t.load(Xi.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),_i(u,o),u.userData.mimeType=o.mimeType||jM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new pi,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ln,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ti}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=i[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],en),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Rt);let h=s.alphaMode||Dd.OPAQUE;if(h===Dd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Dd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ot&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ot&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ot){let u=s.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&o!==Ot&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),_i(u,s),t.associations.set(u,{materials:e}),s.extensions&&tr(i,u,s),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=KM(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Bg(new vt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?qM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],p=o[f],m,y=c[f];if(p.mode===Wn.TRIANGLES||p.mode===Wn.TRIANGLE_STRIP||p.mode===Wn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new sa(x,y):new ht(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Wn.TRIANGLE_STRIP?m.geometry=Id(m.geometry,Ra):p.mode===Wn.TRIANGLE_FAN&&(m.geometry=Id(m.geometry,Zr));else if(p.mode===Wn.LINES)m=new Fi(x,y);else if(p.mode===Wn.LINE_STRIP)m=new Bi(x,y);else if(p.mode===Wn.LINE_LOOP)m=new la(x,y);else if(p.mode===Wn.POINTS)m=new Hi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&YM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),_i(m,s),p.extensions&&tr(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&tr(i,u[0],s),u[0];let d=new It;s.extensions&&tr(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Sn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ni(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ae;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oa(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let b=0,v=d.length;b<v;b++){let _=d[b],E=f[b],S=g[b],A=x[b],w=p[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,E,S,A,w);if(M)for(let C=0;C<M.length;C++)m.push(M[C])}let y=new pa(s,void 0,m);return _i(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ZM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new zr:c.length>1?h=new It:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),_i(h,s),s.extensions&&tr(n,h,s),s.matrix!==void 0){let u=new Ae;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new It;n.name&&(s.name=i.createUniqueName(n.name)),_i(s,n),n.extensions&&tr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof gn||d instanceof Gt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];bs[s.path]===bs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(bs[s.path]){case bs.weights:c=mi;break;case bs.rotation:c=zn;break;case bs.translation:case bs.scale:c=gi;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=gi;break}break}let h=i.interpolation!==void 0?XM[i.interpolation]:Oi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+bs[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=of(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zn?sf:Qc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function JM(r,e,t){let n=e.attributes,i=new je;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){let h=of(uo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new T,l=new T;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=of(uo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Wt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Bg(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=rf[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return st.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),_i(r,e),JM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?$M(r,e.targets,t):r})}xe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new me(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};vn.line={uniforms:Pa.merge([xe.common,xe.fog,xe.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ji=class extends In{constructor(e){super({type:"LineMaterial",uniforms:Pa.clone(vn.line.uniforms),vertexShader:vn.line.vertexShader,fragmentShader:vn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Hg=new je,eh=new T,ws=class extends ba{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new wt(e,3)),this.setAttribute("uv",new wt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ps(t,6,1);return this.setAttribute("instanceStart",new un(n,3,0)),this.setAttribute("instanceEnd",new un(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ps(t,6,1);return this.setAttribute("instanceColorStart",new un(n,3,0)),this.setAttribute("instanceColorEnd",new un(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new da(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Hg.setFromBufferAttribute(t),this.boundingBox.union(Hg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)eh.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(eh)),eh.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(eh));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var lf=new Qe,zg=new T,Vg=new T,nn=new Qe,sn=new Qe,wi=new Qe,cf=new T,hf=new Ae,rn=new tn,Gg=new T,th=new je,nh=new Wt,Mi=new Qe,Ei,nr;function Wg(r,e,t){return Mi.set(0,0,-e,1).applyMatrix4(r.projectionMatrix),Mi.multiplyScalar(1/Mi.w),Mi.x=nr/t.width,Mi.y=nr/t.height,Mi.applyMatrix4(r.projectionMatrixInverse),Mi.multiplyScalar(1/Mi.w),Math.abs(Math.max(Mi.x,Mi.y))}function QM(r,e){let t=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){rn.start.fromBufferAttribute(i,a),rn.end.fromBufferAttribute(s,a),rn.applyMatrix4(t);let c=new T,h=new T;Ei.distanceSqToSegment(rn.start,rn.end,h,c),h.distanceTo(c)<nr*.5&&e.push({point:h,pointOnLine:c,distance:Ei.origin.distanceTo(h),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function eE(r,e,t){let n=e.projectionMatrix,s=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-e.near;Ei.at(1,wi),wi.w=1,wi.applyMatrix4(e.matrixWorldInverse),wi.applyMatrix4(n),wi.multiplyScalar(1/wi.w),wi.x*=s.x/2,wi.y*=s.y/2,wi.z=0,cf.copy(wi),hf.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(nn.fromBufferAttribute(l,d),sn.fromBufferAttribute(c,d),nn.w=1,sn.w=1,nn.applyMatrix4(hf),sn.applyMatrix4(hf),nn.z>u&&sn.z>u)continue;if(nn.z>u){let b=nn.z-sn.z,v=(nn.z-u)/b;nn.lerp(sn,v)}else if(sn.z>u){let b=sn.z-nn.z,v=(sn.z-u)/b;sn.lerp(nn,v)}nn.applyMatrix4(n),sn.applyMatrix4(n),nn.multiplyScalar(1/nn.w),sn.multiplyScalar(1/sn.w),nn.x*=s.x/2,nn.y*=s.y/2,sn.x*=s.x/2,sn.y*=s.y/2,rn.start.copy(nn),rn.start.z=0,rn.end.copy(sn),rn.end.z=0;let x=rn.closestPointToPointParameter(cf,!0);rn.at(x,Gg);let p=Sn.lerp(nn.z,sn.z,x),m=p>=-1&&p<=1,y=cf.distanceTo(Gg)<nr*.5;if(m&&y){rn.start.fromBufferAttribute(l,d),rn.end.fromBufferAttribute(c,d),rn.start.applyMatrix4(o),rn.end.applyMatrix4(o);let b=new T,v=new T;Ei.distanceSqToSegment(rn.start,rn.end,v,b),t.push({point:v,pointOnLine:b,distance:Ei.origin.distanceTo(v),object:r,face:null,faceIndex:d,uv:null,uv1:null})}}}var fo=class extends ht{constructor(e=new ws,t=new ji({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)zg.fromBufferAttribute(t,o),Vg.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+zg.distanceTo(Vg);let s=new ps(i,2,1);return e.setAttribute("instanceDistanceStart",new un(s,1,0)),e.setAttribute("instanceDistanceEnd",new un(s,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ei=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;nr=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),nh.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=nr*.5;else{let u=Math.max(i.near,nh.distanceToPoint(Ei.origin));c=Wg(i,u,l.resolution)}if(nh.radius+=c,Ei.intersectsSphere(nh)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),th.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=nr*.5;else{let u=Math.max(i.near,th.distanceToPoint(Ei.origin));h=Wg(i,u,l.resolution)}th.expandByScalar(h),Ei.intersectsBox(th)!==!1&&(n?QM(this,t):eE(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(lf),this.material.uniforms.resolution.value.set(lf.z,lf.w))}};var po=Math.pow(2,-24),Fa=Symbol("SKIP_GENERATION"),ih={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Fa]:!1};function St(r,e,t){return t.min.x=e[r],t.min.y=e[r+1],t.min.z=e[r+2],t.max.x=e[r+3],t.max.y=e[r+4],t.max.z=e[r+5],t}function Ha(r){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=r[n+3]-r[n];i>t&&(t=i,e=n)}return e}function uf(r,e,t){for(let n=0;n<3;n++){let i=e[r+2*n],s=e[r+2*n+1],o=i-s,a=i+s;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function sh(r){let e=r[3]-r[0],t=r[4]-r[1],n=r[5]-r[2];return 2*(e*t+t*n+n*e)}function rt(r,e){return e[r+15]===65535}function pt(r,e){return e[r+6]}function bt(r,e){return e[r+14]}function ut(r){return r+8}function dt(r,e){let t=e[r+6];return r+t*8}function mo(r,e){return e[r+7]}function rh(r,e,t,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,g=-1/0,x=-1/0,p=-1/0,m=r.offset||0;for(let y=(e-m)*6,b=(e+t-m)*6;y<b;y+=6){let v=r[y+0],_=r[y+1],E=v-_,S=v+_;E<s&&(s=E),S>l&&(l=S),v<u&&(u=v),v>g&&(g=v);let A=r[y+2],w=r[y+3],M=A-w,C=A+w;M<o&&(o=M),C>c&&(c=C),A<d&&(d=A),A>x&&(x=A);let I=r[y+4],N=r[y+5],k=I-N,U=I+N;k<a&&(a=k),U>h&&(h=U),I<f&&(f=I),I>p&&(p=I)}n[0]=s,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=u,i[1]=d,i[2]=f,i[3]=g,i[4]=x,i[5]=p}var Ti=8,ff=8,df=new Int32Array(Ti),Si=new Float32Array(Ti*6),go=new Float32Array(Ti*6),ri=new Float32Array(6),oh=new Float32Array(6),Ms=new Int32Array(ff),qg=new Float32Array(ff*6);function iE(r,e,t,n){for(let i=0;i<3;i++){let s=e[r+2*i],o=e[r+2*i+1],a=s-o,l=s+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function $g(r,e){let t=r[e+3]-r[e],n=r[e+4]-r[e+1],i=r[e+5]-r[e+2];return 2*(t*n+n*i+i*t)}function Yg(r,e,t,n,i,s){let o=-1,a=0;if(s===0)o=Ha(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=Ha(r),o!==-1&&(a=sE(t,n,i,o));else if(s===2){let l=sh(r),c=1.25*i,h=t.offset||0,u=(n-h)*6,d=(n+i-h)*6;for(let f=0;f<3;f++){let g=e[f],m=(e[f+3]-g)/Ti;if(i<ff){for(let y=0;y<i;y++){let b=u+y*6,v=t[b+2*f],_=y;for(;_>0&&t[Ms[_-1]+2*f]>v;)Ms[_]=Ms[_-1],_--;Ms[_]=b}for(let y=0;y<3;y++)ri[y]=1/0,ri[y+3]=-1/0,oh[y]=1/0,oh[y+3]=-1/0;for(let y=i-1;y>=0;y--)uf(Ms[y],t,oh),qg.set(oh,y*6);for(let y=0;y<i-1;y++){uf(Ms[y],t,ri);let b=t[Ms[y+1]+2*f];if(t[Ms[y]+2*f]===b)continue;let v=y+1,_=i-v,E=sh(ri)/l,S=$g(qg,v*6)/l,A=1+1.25*(E*v+S*_);A<c&&(o=f,c=A,a=b)}}else{for(let v=0;v<Ti;v++){df[v]=0;for(let _=0;_<3;_++)Si[v*6+_]=1/0,Si[v*6+_+3]=-1/0}for(let v=u;v<d;v+=6){let S=~~((t[v+2*f]-g)/m);S>=Ti&&(S=Ti-1),df[S]++,iE(v,t,Si,S*6)}let y=(Ti-1)*6;for(let v=0;v<6;v++)go[y+v]=Si[y+v];for(let v=Ti-2;v>=0;v--){let _=v*6,E=_+6;for(let S=0;S<3;S++)go[_+S]=Math.min(Si[_+S],go[E+S]),go[_+S+3]=Math.max(Si[_+S+3],go[E+S+3])}let b=0;for(let v=0;v<Ti-1;v++){let _=v*6,E=df[v];if(E!==0)for(let C=0;C<3;C++)b===0?(ri[C]=Si[_+C],ri[C+3]=Si[_+C+3]):(ri[C]=Math.min(ri[C],Si[_+C]),ri[C+3]=Math.max(ri[C+3],Si[_+C+3]));b+=E;let S=0,A=0;b!==0&&(S=sh(ri)/l);let w=i-b;w!==0&&(A=$g(go,_+6)/l);let M=1+1.25*(S*b+A*w);M<c&&(o=f,c=M,a=g+m+v*m)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function sE(r,e,t,n){let i=0,s=r.offset;for(let o=e,a=e+t;o<a;o++)i+=r[(o-s)*6+n*2];return i/t}function Kg(r,e,t,n,i,s){let o=n,a=n+i-1,l=s.pos,c=s.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let d=r[o*e+u];r[o*e+u]=r[a*e+u],r[a*e+u]=d}for(let u=0;u<6;u++){let d=o-h,f=a-h,g=t[d*6+u];t[d*6+u]=t[f*6+u],t[f*6+u]=g}o++,a--}else return o}}var rE=Math.pow(2,32),xo=new Float32Array(6),ah=new Float32Array(6);function oE(r,e,t,n,i,s){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=i,f=r.primitiveBuffer,g=r.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,p=new x(32*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(p),y=new Uint32Array(p),b=new Uint16Array(p),v=0,_=!1;return rh(e,t,n,xo,ah),A(t,n,0),p.slice(0,v*32);function E(w){u&&u((w-s.offset)/s.count)}function S(w,M,C){let I=w*2;y[w+6]=M,b[I+14]=C,b[I+15]=65535,E(M+C)}function A(w,M,C){let I=v++,N=I*8;m.set(xo,N),!_&&C>=o&&(_=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let k=M>c;if(M<=l&&!k||C>=o){S(N,w,M);return}let U=Yg(xo,ah,e,w,M,h),F=U.axis===-1?-1:Kg(f,g,e,w,M,U);if(U.axis===-1||F===w||F===w+M){if(!k){S(N,w,M);return}U.axis=Math.max(0,Ha(xo)),F=w+Math.max(1,Math.floor(M/2))}y[N+7]=U.axis;let Q=F-w;rh(e,w,Q,xo,ah),A(w,Q,C+1);let X=v-I;if(X>rE)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[N+6]=X;let Z=M-Q;rh(e,F,Z,xo,ah),A(F,Z,C+1)}}function jg(r,e){let t=r.getRootRanges(e.range),n=t[0],i=t[t.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=t.map(a=>oE(r,o,a.offset,a.count,e,s))}var Es=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var pf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},nt=new pf;var Ss,yo,vo=[],lh=new Es(()=>new je);function Zg(r,e,t,n,i,s){Ss=lh.getPrimitive(),yo=lh.getPrimitive(),vo.push(Ss,yo),nt.setBuffer(r._roots[e]);let o=mf(0,r.geometry,t,n,i,s);nt.clearBuffer(),lh.releasePrimitive(Ss),lh.releasePrimitive(yo),vo.pop(),vo.pop();let a=vo.length;return a>0&&(yo=vo[a-1],Ss=vo[a-2]),o}function mf(r,e,t,n,i=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=nt,h=r*2;if(rt(h,l)){let d=pt(r,c),f=bt(h,l);return St(r,a,Ss),n(d,f,!1,o,s+r/8,Ss)}else{let M=function(I){let{uint16Array:N,uint32Array:k}=nt,U=I*2;for(;!rt(U,N);)I=ut(I),U=I*2;return pt(I,k)},C=function(I){let{uint16Array:N,uint32Array:k}=nt,U=I*2;for(;!rt(U,N);)I=dt(I,k),U=I*2;return pt(I,k)+bt(U,N)},d=ut(r),f=dt(r,c),g=d,x=f,p,m,y,b;if(i&&(y=Ss,b=yo,St(g,a,y),St(x,a,b),p=i(y),m=i(b),m<p)){g=f,x=d;let I=p;p=m,m=I,y=b}y||(y=Ss,St(g,a,y));let v=rt(g*2,l),_=t(y,v,p,o+1,s+g/8),E;if(_===2){let I=M(g),k=C(g)-I;E=n(I,k,!0,o+1,s+g/8,y)}else E=_&&mf(g,e,t,n,i,s,o+1);if(E)return!0;b=yo,St(x,a,b);let S=rt(x*2,l),A=t(b,S,m,o+1,s+x/8),w;if(A===2){let I=M(x),k=C(x)-I;w=n(I,k,!0,o+1,s+x/8,b)}else w=A&&mf(x,e,t,n,i,s,o+1);return!!w}}var za=new nt.constructor,ch=new nt.constructor,Ts=new Es(()=>new je),bo=new je,_o=new je,xf=new je,vf=new je,yf=!1;function Jg(r,e,t,n){if(yf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");yf=!0;let i=r._roots,s=e._roots,o,a=0,l=0,c=new Ae().copy(t).invert();for(let h=0,u=i.length;h<u;h++){za.setBuffer(i[h]),l=0;let d=Ts.getPrimitive();St(0,za.float32Array,d),d.applyMatrix4(c);for(let f=0,g=s.length;f<g&&(ch.setBuffer(s[f]),o=oi(0,0,t,c,n,a,l,0,0,d),ch.clearBuffer(),l+=s[f].byteLength/32,!o);f++);if(Ts.releasePrimitive(d),za.clearBuffer(),a+=i[h].byteLength/32,o)break}return yf=!1,o}function oi(r,e,t,n,i,s=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=ch,d=za):(u=za,d=ch);let f=u.float32Array,g=u.uint32Array,x=u.uint16Array,p=d.float32Array,m=d.uint32Array,y=d.uint16Array,b=r*2,v=e*2,_=rt(b,x),E=rt(v,y),S=!1;if(E&&_)h?S=i(pt(e,m),bt(e*2,y),pt(r,g),bt(r*2,x),l,o+e/8,a,s+r/8):S=i(pt(r,g),bt(r*2,x),pt(e,m),bt(e*2,y),a,s+r/8,l,o+e/8);else if(E){let A=Ts.getPrimitive();St(e,p,A),A.applyMatrix4(t);let w=ut(r),M=dt(r,g);St(w,f,bo),St(M,f,_o);let C=A.intersectsBox(bo),I=A.intersectsBox(_o);S=C&&oi(e,w,n,t,i,o,s,l,a+1,A,!h)||I&&oi(e,M,n,t,i,o,s,l,a+1,A,!h),Ts.releasePrimitive(A)}else{let A=ut(e),w=dt(e,m);St(A,p,xf),St(w,p,vf);let M=c.intersectsBox(xf),C=c.intersectsBox(vf);if(M&&C)S=oi(r,A,t,n,i,s,o,a,l+1,c,h)||oi(r,w,t,n,i,s,o,a,l+1,c,h);else if(M)if(_)S=oi(r,A,t,n,i,s,o,a,l+1,c,h);else{let I=Ts.getPrimitive();I.copy(xf).applyMatrix4(t);let N=ut(r),k=dt(r,g);St(N,f,bo),St(k,f,_o);let U=I.intersectsBox(bo),F=I.intersectsBox(_o);S=U&&oi(A,N,n,t,i,o,s,l,a+1,I,!h)||F&&oi(A,k,n,t,i,o,s,l,a+1,I,!h),Ts.releasePrimitive(I)}else if(C)if(_)S=oi(r,w,t,n,i,s,o,a,l+1,c,h);else{let I=Ts.getPrimitive();I.copy(vf).applyMatrix4(t);let N=ut(r),k=dt(r,g);St(N,f,bo),St(k,f,_o);let U=I.intersectsBox(bo),F=I.intersectsBox(_o);S=U&&oi(w,N,n,t,i,o,s,l,a+1,I,!h)||F&&oi(w,k,n,t,i,o,s,l,a+1,I,!h),Ts.releasePrimitive(I)}}return S}var hh=new class{constructor(){let r=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=t=new Uint16Array(r),this.uint32Array=e=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let o=s*2;for(;!rt(o,t);)s=ut(s),o=s*2;return pt(s,e)},this.getRangeEnd=s=>{let o=s*2;for(;!rt(o,t);)s=dt(s,e),o=s*2;return pt(s,e)+bt(o,t)};let i=(s,o,a)=>{let l=o*2,c=rt(l,t);if(!s(a,c,o)&&!c){let u=ut(o),d=dt(o,e);i(s,u,a+1),i(s,d,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return s(o,a,new Float32Array(r,l*4,6),h,u)}else{let c=mo(l,e);return s(o,a,new Float32Array(r,l*4,6),c)}})}}};var Qg=new je,wo=new Float32Array(6),uh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...ih,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),jg(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,d=e+t;u<d;u++){this.writePrimitiveBounds(u,wo,0);let[f,g,x,p,m,y]=wo;f<s&&(s=f),p>l&&(l=p),g<o&&(o=g),m>c&&(c=m),x<a&&(a=x),y>h&&(h=y)}return n[i+0]=s,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let s=e,o=e+t;s<o;s++){this.writePrimitiveBounds(s,wo,0);let[a,l,c,h,u,d]=wo,f=(a+h)/2,g=(l+u)/2,x=(c+d)/2,p=(h-a)/2,m=(u-l)/2,y=(d-c)/2,b=(s-i)*6;n[b+0]=f,n[b+1]=p+(Math.abs(f)+p)*po,n[b+2]=g,n[b+3]=m+(Math.abs(g)+m)*po,n[b+4]=x,n[b+5]=y+(Math.abs(x)+y)*po}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,i=t.length;n<i;n++)t[n]+=e;else{let n=this._roots;for(let i=0;i<n.length;i++){let s=n[i],o=new Uint32Array(s),a=new Uint16Array(s),l=s.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;rt(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){hh.setBVH(this,t),hh.traverse(e),hh.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],s=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(rt(u,o)){let f=pt(h,s),g=bt(u,o);this.writePrimitiveRangeBounds(f,g,wo,0),a.set(wo,h)}else{let f=ut(h),g=dt(h,s);for(let x=0;x<3;x++){let p=a[f+x],m=a[f+x+3],y=a[g+x],b=a[g+x+3];a[h+x]=p<y?p:y,a[h+x+3]=m>b?m:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{St(0,new Float32Array(n),Qg),e.union(Qg)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=e;if(i&&s){let u=i;i=(d,f,g,x,p)=>u(d,f,g,x,p)?!0:a(d,f,this,s,g,x,o)}else i||(s?i=(u,d,f,g)=>a(u,d,this,s,f,g,o):i=(u,d,f)=>f);let l=!1,c=0,h=this._roots;for(let u=0,d=h.length;u<d;u++){let f=h[u];if(l=Zg(this,u,n,i,t,c),l)break;c+=f.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return Jg(this,e,t,i)}};function ex(){return typeof SharedArrayBuffer<"u"}function bf(r){return r.index?r.index.count:r.attributes.position.count}function As(r){return bf(r)/3}function lE(r,e=ArrayBuffer){return r>65535?new Uint32Array(new e(4*r)):new Uint16Array(new e(2*r))}function tx(r,e){if(!r.index){let t=r.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=lE(t,n);r.setIndex(new Ke(i,1));for(let s=0;s<t;s++)i[s]=s}}function cE(r,e,t){let n=bf(r)/t,i=e||r.drawRange,s=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,s),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function hE(r,e){return r.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function _f(r,e,t){let n=cE(r,e,t),i=hE(r,t);if(!i.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,l=bf(r)/t,c=[];for(let d of i){let{offset:f,count:g}=d,x=f,p=isFinite(g)?g:l-f,m=f+p;x<a&&m>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(let d of c){let f=d.pos;h!==0&&f!==u&&s.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return s}function uE(r,e){let t=r[r.length-1],n=t.offset+t.count>2**16,i=r.reduce((c,h)=>c+h.count,0),s=n?4:2,o=e?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<r.length;c++){let{offset:h,count:u}=r[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}var dh=class extends uh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!ex())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...ih,...t},t[Fa]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=_f(t,e.range,n),s=uE(i,e.useSharedArrayBuffer);this._indirectBuffer=s}else tx(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new je))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:_f(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Un=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let s=0,o=e.length;s<o;s++){let l=e[s][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Un.prototype.setFromBox=(function(){let r=new T;return function(t,n){let i=n.min,s=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){r.x=i.x*l+s.x*(1-l),r.y=i.y*c+s.y*(1-c),r.z=i.z*h+s.z*(1-h);let u=t.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var dE=(function(){let r=new T,e=new T,t=new T;return function(i,s,o){let a=i.start,l=r,c=s.start,h=e;t.subVectors(a,c),r.subVectors(i.end,i.start),e.subVectors(s.end,s.start);let u=t.dot(h),d=h.dot(l),f=h.dot(h),g=t.dot(l),p=l.dot(l)*f-d*d,m,y;p!==0?m=(u*d-g*f)/p:m=0,y=(u+m*d)/f,o.x=m,o.y=y}})(),Va=(function(){let r=new me,e=new T,t=new T;return function(i,s,o,a){dE(i,s,r);let l=r.x,c=r.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let u;c<0?u=s.start:u=s.end;let d=e,f=t;if(i.closestPointToPoint(u,!0,e),s.closestPointToPoint(h,!0,t),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),nx=(function(){let r=new T,e=new T,t=new Zt,n=new tn;return function(s,o){let{radius:a,center:l}=s,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let m=x.projectPoint(l,e);if(o.containsPoint(m))return!0}return!1}})();var fE=["x","y","z"],Zi=1e-15,ix=Zi*Zi;function Xn(r){return Math.abs(r)<Zi}var on=class extends Jt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new T),this.satBounds=new Array(4).fill().map(()=>new Un),this.points=[this.a,this.b,this.c],this.plane=new Zt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new tn,this.needsUpdate=!0}intersectsSphere(e){return nx(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);let c=s[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,i);let u=s[2],d=o[2];u.subVectors(t,n),d.setFromPoints(u,i);let f=s[3],g=o[3];f.subVectors(n,e),g.setFromPoints(f,i);let x=c.length(),p=u.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Zi?p<Zi||m<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):p<Zi?m<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<Zi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};on.prototype.closestPointToSegment=(function(){let r=new T,e=new T,t=new tn;return function(i,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,h,u=1/0,d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){let x=(g+1)%3;t.start.copy(c[g]),t.end.copy(c[x]),Va(t,i,r,e),h=r.distanceToSquared(e),h<u&&(u=h,s&&s.copy(r),o&&o.copy(e))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(l,r),h=l.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(l)),Math.sqrt(u)}})();on.prototype.intersectsTriangle=(function(){let r=new on,e=new Un,t=new Un,n=new T,i=new T,s=new T,o=new T,a=new tn,l=new tn,c=new T,h=new me,u=new me;function d(b,v,_,E){let S=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?S.copy(b.plane.normal):S.copy(v.plane.normal);let A=b.satBounds,w=b.satAxes;for(let I=1;I<4;I++){let N=A[I],k=w[I];if(e.setFromPoints(k,v.points),N.isSeparated(e)||(o.copy(S).cross(k),e.setFromPoints(o,b.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}let M=v.satBounds,C=v.satAxes;for(let I=1;I<4;I++){let N=M[I],k=C[I];if(e.setFromPoints(k,b.points),N.isSeparated(e)||(o.crossVectors(S,k),e.setFromPoints(o,b.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}return _&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),_.start.set(0,0,0),_.end.set(0,0,0)),!0}function f(b,v,_,E,S,A,w,M,C,I,N){let k=w/(w-M);I.x=E+(S-E)*k,N.start.subVectors(v,b).multiplyScalar(k).add(b),k=w/(w-C),I.y=E+(A-E)*k,N.end.subVectors(_,b).multiplyScalar(k).add(b)}function g(b,v,_,E,S,A,w,M,C,I,N){if(S>0)f(b.c,b.a,b.b,E,v,_,C,w,M,I,N);else if(A>0)f(b.b,b.a,b.c,_,v,E,M,w,C,I,N);else if(M*C>0||w!=0)f(b.a,b.b,b.c,v,_,E,w,M,C,I,N);else if(M!=0)f(b.b,b.a,b.c,_,v,E,M,w,C,I,N);else if(C!=0)f(b.c,b.a,b.b,E,v,_,C,w,M,I,N);else return!0;return!1}function x(b,v,_,E){let S=v.degenerateSegment,A=b.plane.distanceToPoint(S.start),w=b.plane.distanceToPoint(S.end);return Xn(A)?Xn(w)?d(b,v,_,E):(_&&(_.start.copy(S.start),_.end.copy(S.start)),b.containsPoint(S.start)):Xn(w)?(_&&(_.start.copy(S.end),_.end.copy(S.end)),b.containsPoint(S.end)):b.plane.intersectLine(S,n)!=null?(_&&(_.start.copy(n),_.end.copy(n)),b.containsPoint(n)):!1}function p(b,v,_){let E=v.a;return Xn(b.plane.distanceToPoint(E))&&b.containsPoint(E)?(_&&(_.start.copy(E),_.end.copy(E)),!0):!1}function m(b,v,_){let E=b.degenerateSegment,S=v.a;return E.closestPointToPoint(S,!0,n),S.distanceToSquared(n)<ix?(_&&(_.start.copy(S),_.end.copy(S)),!0):!1}function y(b,v,_,E){if(b.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let S=b.degenerateSegment,A=v.degenerateSegment,w=i,M=s;S.delta(w),A.delta(M);let C=n.subVectors(A.start,S.start),I=w.x*M.y-w.y*M.x;if(Xn(I))return!1;let N=(C.x*M.y-C.y*M.x)/I,k=-(w.x*C.y-w.y*C.x)/I;if(N<0||N>1||k<0||k>1)return!1;let U=S.start.z+w.z*N,F=A.start.z+M.z*k;return Xn(U-F)?(_&&(_.start.copy(S.start).addScaledVector(w,N),_.end.copy(S.start).addScaledVector(w,N)),!0):!1}else return v.isDegenerateIntoPoint?m(b,v,_):x(v,b,_,E);else{if(b.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(b.a)<ix?(_&&(_.start.copy(b.a),_.end.copy(b.a)),!0):!1:v.isDegenerateIntoSegment?m(v,b,_):p(v,b,_);if(v.isDegenerateIntoPoint)return p(b,v,_);if(v.isDegenerateIntoSegment)return x(b,v,_,E)}}return function(v,_=null,E=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(r.copy(v),r.update(),v=r);let S=y(this,v,_,E);if(S!==void 0)return S;let A=this.plane,w=v.plane,M=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),I=w.distanceToPoint(this.c);Xn(M)&&(M=0),Xn(C)&&(C=0),Xn(I)&&(I=0);let N=M*C,k=M*I;if(N>0&&k>0)return!1;let U=A.distanceToPoint(v.a),F=A.distanceToPoint(v.b),Q=A.distanceToPoint(v.c);Xn(U)&&(U=0),Xn(F)&&(F=0),Xn(Q)&&(Q=0);let X=U*F,Z=U*Q;if(X>0&&Z>0)return!1;i.copy(A.normal),s.copy(w.normal);let se=i.cross(s),ue=0,Me=Math.abs(se.x),Ue=Math.abs(se.y);Ue>Me&&(Me=Ue,ue=1),Math.abs(se.z)>Me&&(ue=2);let Oe=fE[ue],K=this.a[Oe],te=this.b[Oe],we=this.c[Oe],Ne=v.a[Oe],Te=v.b[Oe],He=v.c[Oe];if(g(this,K,te,we,N,k,M,C,I,h,a))return d(this,v,_,E);if(g(v,Ne,Te,He,X,Z,U,F,Q,u,l))return d(this,v,_,E);if(h.y<h.x){let B=h.y;h.y=h.x,h.x=B,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let B=u.y;u.y=u.x,u.x=B,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(_&&(u.x>h.x?_.start.copy(l.start):_.start.copy(a.start),u.y<h.y?_.end.copy(l.end):_.end.copy(a.end)),!0)}})();on.prototype.distanceToPoint=(function(){let r=new T;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();on.prototype.distanceToTriangle=(function(){let r=new T,e=new T,t=["a","b","c"],n=new tn,i=new tn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d,f=t[u],g=o[f];this.closestPointToPoint(g,r),d=g.distanceToSquared(r),d<h&&(h=d,a&&a.copy(r),l&&l.copy(g));let x=this[f];o.closestPointToPoint(x,r),d=x.distanceToSquared(r),d<h&&(h=d,a&&a.copy(x),l&&l.copy(r))}for(let u=0;u<3;u++){let d=t[u],f=t[(u+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){let x=t[g],p=t[(g+1)%3];i.set(o[x],o[p]),Va(n,i,r,e);let m=r.distanceToSquared(e);m<h&&(h=m,a&&a.copy(r),l&&l.copy(e))}}return Math.sqrt(h)}})();var Ft=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new T,this.max=new T,this.matrix=new Ae,this.invMatrix=new Ae,this.points=new Array(8).fill().map(()=>new T),this.satAxes=new Array(3).fill().map(()=>new T),this.satBounds=new Array(3).fill().map(()=>new Un),this.alignedSatBounds=new Array(3).fill().map(()=>new Un),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ft.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let d=1*c|2*h|4*u,f=i[d];f.x=c?n.x:t.x,f.y=h?n.y:t.y,f.z=u?n.z:t.z,f.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){let h=o[c],u=s[c],d=1<<c,f=i[d];h.subVectors(a,f),u.setFromPoints(h,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ft.prototype.intersectsBox=(function(){let r=new Un;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,a[0].isSeparated(r)||(r.min=n.y,r.max=i.y,a[1].isSeparated(r))||(r.min=n.z,r.max=i.z,a[2].isSeparated(r)))return!1;for(let l=0;l<3;l++){let c=o[l],h=s[l];if(r.setFromBox(c,t),h.isSeparated(r))return!1}return!0}})();Ft.prototype.intersectsTriangle=(function(){let r=new on,e=new Array(3),t=new Un,n=new Un,i=new T;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){let f=a[d],g=l[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){let f=c[d],g=h[d];if(t.setFromPoints(g,u),f.isSeparated(t))return!1}for(let d=0;d<3;d++){let f=l[d];for(let g=0;g<4;g++){let x=h[g];if(i.crossVectors(f,x),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}})();Ft.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Ft.prototype.distanceToPoint=(function(){let r=new T;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();Ft.prototype.distanceToBox=(function(){let r=["x","y","z"],e=new Array(12).fill().map(()=>new tn),t=new Array(12).fill().map(()=>new tn),n=new T,i=new T;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let h=a*a,u=o.min,d=o.max,f=this.points,g=1/0;for(let p=0;p<8;p++){let m=f[p];i.copy(m).clamp(u,d);let y=m.distanceToSquared(i);if(y<g&&(g=y,l&&l.copy(m),c&&c.copy(i),y<h))return Math.sqrt(y)}let x=0;for(let p=0;p<3;p++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){let b=(p+1)%3,v=(p+2)%3,_=m<<b|y<<v,E=1<<p|m<<b|y<<v,S=f[_],A=f[E];e[x].set(S,A);let M=r[p],C=r[b],I=r[v],N=t[x],k=N.start,U=N.end;k[M]=u[M],k[C]=m?u[C]:d[C],k[I]=y?u[I]:d[I],U[M]=d[M],U[C]=m?u[C]:d[C],U[I]=y?u[I]:d[I],x++}for(let p=0;p<=1;p++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){i.x=p?d.x:u.x,i.y=m?d.y:u.y,i.z=y?d.z:u.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<g&&(g=b,l&&l.copy(n),c&&c.copy(i),b<h))return Math.sqrt(b)}for(let p=0;p<12;p++){let m=e[p];for(let y=0;y<12;y++){let b=t[y];Va(m,b,n,i);let v=n.distanceToSquared(i);if(v<g&&(g=v,l&&l.copy(n),c&&c.copy(i),v<h))return Math.sqrt(v)}}return Math.sqrt(g)}})();var wf=class extends Es{constructor(){super(()=>new on)}},yn=new wf;var Ga=new T,Mf=new T;function sx(r,e,t={},n=0,i=1/0){let s=n*n,o=i*i,a=1/0,l=null;if(r.shapecast({boundsTraverseOrder:h=>(Ga.copy(e).clamp(h.min,h.max),Ga.distanceToSquared(e)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,Ga);let d=e.distanceToSquared(Ga);return d<a&&(Mf.copy(Ga),a=d,l=u),d<s}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(Mf):t.point=Mf.clone(),t.distance=c,t.faceIndex=l,t}var fh=parseInt("180")>=169,pE=parseInt("180")<=161,ir=new T,sr=new T,rr=new T,ph=new me,mh=new me,gh=new me,rx=new T,ox=new T,ax=new T,Wa=new T;function mE(r,e,t,n,i,s,o,a){let l;if(s===qt?l=r.intersectTriangle(n,t,e,!0,i):l=r.intersectTriangle(e,t,n,s!==Rt,i),l===null)return null;let c=r.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function lx(r,e,t,n,i,s,o,a,l,c,h){ir.fromBufferAttribute(e,s),sr.fromBufferAttribute(e,o),rr.fromBufferAttribute(e,a);let u=mE(r,ir,sr,rr,Wa,l,c,h);if(u){if(n){ph.fromBufferAttribute(n,s),mh.fromBufferAttribute(n,o),gh.fromBufferAttribute(n,a),u.uv=new me;let f=Jt.getInterpolation(Wa,ir,sr,rr,ph,mh,gh,u.uv);fh||(u.uv=f)}if(i){ph.fromBufferAttribute(i,s),mh.fromBufferAttribute(i,o),gh.fromBufferAttribute(i,a),u.uv1=new me;let f=Jt.getInterpolation(Wa,ir,sr,rr,ph,mh,gh,u.uv1);fh||(u.uv1=f),pE&&(u.uv2=u.uv1)}if(t){rx.fromBufferAttribute(t,s),ox.fromBufferAttribute(t,o),ax.fromBufferAttribute(t,a),u.normal=new T;let f=Jt.getInterpolation(Wa,ir,sr,rr,rx,ox,ax,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),fh||(u.normal=f)}let d={a:s,b:o,c:a,normal:new T,materialIndex:0};if(Jt.getNormal(ir,sr,rr,d.normal),u.face=d,u.faceIndex=s,fh){let f=new T;Jt.getBarycoord(Wa,ir,sr,rr,f),u.barycoord=f}}return u}function cx(r){return r&&r.isMaterial?r.side:r}function Mo(r,e,t,n,i,s,o){let a=n*3,l=a+0,c=a+1,h=a+2,{index:u,groups:d}=r;r.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:f,normal:g,uv:x,uv1:p}=r.attributes;if(Array.isArray(e)){let m=n*3;for(let y=0,b=d.length;y<b;y++){let{start:v,count:_,materialIndex:E}=d[y];if(m>=v&&m<v+_){let S=cx(e[E]),A=lx(t,f,g,x,p,l,c,h,S,s,o);if(A)if(A.faceIndex=n,A.face.materialIndex=E,i)i.push(A);else return A}}}else{let m=cx(e),y=lx(t,f,g,x,p,l,c,h,m,s,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,i)i.push(y);else return y}return null}function Tt(r,e,t,n){let i=r.a,s=r.b,o=r.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),s.x=n.getX(l),s.y=n.getY(l),s.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function hx(r,e,t,n,i,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++)Mo(l,e,t,h,s,o,a)}function ux(r,e,t,n,i,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=Mo(a,e,t,u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function dx(r,e,t,n,i,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=r,u=e+r;h<u;h++){let d;if(d=h,Tt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function fx(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position,s,o,a,l,c=0,h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){let x=d*2;if(rt(x,a)){let p=pt(d,o),m=bt(x,a),y=1/0,b=1/0,v=1/0,_=-1/0,E=-1/0,S=-1/0;for(let A=3*p,w=3*(p+m);A<w;A++){let M=n[A],C=i.getX(M),I=i.getY(M),N=i.getZ(M);C<y&&(y=C),C>_&&(_=C),I<b&&(b=I),I>E&&(E=I),N<v&&(v=N),N>S&&(S=N)}return l[d+0]!==y||l[d+1]!==b||l[d+2]!==v||l[d+3]!==_||l[d+4]!==E||l[d+5]!==S?(l[d+0]=y,l[d+1]=b,l[d+2]=v,l[d+3]=_,l[d+4]=E,l[d+5]=S,!0):!1}else{let p=ut(d),m=dt(d,o),y=g,b=!1,v=!1;if(e){if(!y){let M=p/8+f/32,C=m/8+f/32;b=e.has(M),v=e.has(C),y=!b&&!v}}else b=!0,v=!0;let _=y||b,E=y||v,S=!1;_&&(S=u(p,f,y));let A=!1;E&&(A=u(m,f,y));let w=S||A;if(w)for(let M=0;M<3;M++){let C=p+M,I=m+M,N=l[C],k=l[C+3],U=l[I],F=l[I+3];l[d+M]=N<U?N:U,l[d+M+3]=k>F?k:F}return w}}}function fn(r,e,t,n,i){let s,o,a,l,c,h,u=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,x=t.origin.y,p=t.origin.z,m=e[r],y=e[r+3],b=e[r+1],v=e[r+3+1],_=e[r+2],E=e[r+3+2];return u>=0?(s=(m-g)*u,o=(y-g)*u):(s=(y-g)*u,o=(m-g)*u),d>=0?(a=(b-x)*d,l=(v-x)*d):(a=(v-x)*d,l=(b-x)*d),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(_-p)*f,h=(E-p)*f):(c=(E-p)*f,h=(_-p)*f),s>h||c>o)?!1:((c>s||s!==s)&&(s=c),(h<o||o!==o)&&(o=h),s<=i&&o>=n)}function px(r,e,t,n,i,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++){let d=c?c[h]:h;Mo(l,e,t,d,s,o,a)}}function mx(r,e,t,n,i,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=Mo(a,e,t,l?l[u]:u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function gx(r,e,t,n,i,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=r,u=e+r;h<u;h++){let d;if(d=t.resolveTriangleIndex(h),Tt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function xx(r,e,t,n,i,s,o){nt.setBuffer(r._roots[e]),fn(0,nt.float32Array,n,s,o)&&Ef(0,r,t,n,i,s,o),nt.clearBuffer()}function Ef(r,e,t,n,i,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=nt,h=r*2;if(rt(h,l)){let d=pt(r,c),f=bt(h,l);hx(e,t,n,d,f,i,s,o)}else{let d=ut(r);fn(d,a,n,s,o)&&Ef(d,e,t,n,i,s,o);let f=dt(r,c);fn(f,a,n,s,o)&&Ef(f,e,t,n,i,s,o)}}var gE=["x","y","z"];function vx(r,e,t,n,i,s){nt.setBuffer(r._roots[e]);let o=null;return fn(0,nt.float32Array,n,i,s)&&(o=Sf(0,r,t,n,i,s)),nt.clearBuffer(),o}function Sf(r,e,t,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:l}=nt,c=r*2;if(rt(c,a)){let u=pt(r,l),d=bt(c,a);return ux(e,t,n,u,d,i,s)}else{let u=mo(r,l),d=gE[u],g=n.direction[d]>=0,x,p;g?(x=ut(r),p=dt(r,l)):(x=dt(r,l),p=ut(r));let y=fn(x,o,n,i,s)?Sf(x,e,t,n,i,s):null;if(y){let _=y.point[d];if(g?_<=o[p+u]:_>=o[p+u+3])return y}let v=fn(p,o,n,i,s)?Sf(p,e,t,n,i,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var xh=new je,Eo=new on,So=new on,Xa=new Ae,yx=new Ft,vh=new Ft;function bx(r,e,t,n){nt.setBuffer(r._roots[e]);let i=Tf(0,r,t,n);return nt.clearBuffer(),i}function Tf(r,e,t,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=nt,l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),yx.set(t.boundingBox.min,t.boundingBox.max,n),i=yx),rt(l,o)){let h=e.geometry,u=h.index,d=h.attributes.position,f=t.index,g=t.attributes.position,x=pt(r,a),p=bt(l,o);if(Xa.copy(n).invert(),t.boundsTree)return St(r,s,vh),vh.matrix.copy(Xa),vh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>vh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=x*3,v=(p+x)*3;b<v;b+=3)if(Tt(So,b,u,d),So.needsUpdate=!0,y.intersectsTriangle(So))return!0;return!1}});{let m=As(t);for(let y=x*3,b=(p+x)*3;y<b;y+=3){Tt(Eo,y,u,d),Eo.a.applyMatrix4(Xa),Eo.b.applyMatrix4(Xa),Eo.c.applyMatrix4(Xa),Eo.needsUpdate=!0;for(let v=0,_=m*3;v<_;v+=3)if(Tt(So,v,f,g),So.needsUpdate=!0,Eo.intersectsTriangle(So))return!0}}}else{let h=ut(r),u=dt(r,a);return St(h,s,xh),!!(i.intersectsBox(xh)&&Tf(h,e,t,n,i)||(St(u,s,xh),i.intersectsBox(xh)&&Tf(u,e,t,n,i)))}}var yh=new Ae,Af=new Ft,qa=new Ft,xE=new T,vE=new T,yE=new T,bE=new T;function _x(r,e,t,n={},i={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Af.set(e.boundingBox.min,e.boundingBox.max,t),Af.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=yn.getPrimitive(),f=yn.getPrimitive(),g=xE,x=vE,p=null,m=null;i&&(p=yE,m=bE);let y=1/0,b=null,v=null;return yh.copy(t).invert(),qa.matrix.copy(yh),r.shapecast({boundsTraverseOrder:_=>Af.distanceToBox(_),intersectsBounds:(_,E,S)=>S<y&&S<o?(E&&(qa.min.copy(_.min),qa.max.copy(_.max),qa.needsUpdate=!0),!0):!1,intersectsRange:(_,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:A=>qa.distanceToBox(A),intersectsBounds:(A,w,M)=>M<y&&M<o,intersectsRange:(A,w)=>{for(let M=A,C=A+w;M<C;M++){Tt(f,3*M,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=_,N=_+E;I<N;I++){Tt(d,3*I,c,l),d.needsUpdate=!0;let k=d.distanceToTriangle(f,g,p);if(k<y&&(x.copy(g),m&&m.copy(p),y=k,b=I,v=M),k<s)return!0}}}});{let S=As(e);for(let A=0,w=S;A<w;A++){Tt(f,3*A,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let M=_,C=_+E;M<C;M++){Tt(d,3*M,c,l),d.needsUpdate=!0;let I=d.distanceToTriangle(f,g,p);if(I<y&&(x.copy(g),m&&m.copy(p),y=I,b=M,v=A),I<s)return!0}}}}}),yn.releasePrimitive(d),yn.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(m):i.point=m.clone(),i.point.applyMatrix4(yh),x.applyMatrix4(yh),i.distance=x.sub(i.point).length(),i.faceIndex=v),n)}function wx(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position,s,o,a,l,c=0,h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){let x=d*2;if(rt(x,a)){let p=pt(d,o),m=bt(x,a),y=1/0,b=1/0,v=1/0,_=-1/0,E=-1/0,S=-1/0;for(let A=p,w=p+m;A<w;A++){let M=3*r.resolveTriangleIndex(A);for(let C=0;C<3;C++){let I=M+C;I=n?n[I]:I;let N=i.getX(I),k=i.getY(I),U=i.getZ(I);N<y&&(y=N),N>_&&(_=N),k<b&&(b=k),k>E&&(E=k),U<v&&(v=U),U>S&&(S=U)}}return l[d+0]!==y||l[d+1]!==b||l[d+2]!==v||l[d+3]!==_||l[d+4]!==E||l[d+5]!==S?(l[d+0]=y,l[d+1]=b,l[d+2]=v,l[d+3]=_,l[d+4]=E,l[d+5]=S,!0):!1}else{let p=ut(d),m=dt(d,o),y=g,b=!1,v=!1;if(e){if(!y){let M=p/8+f/32,C=m/8+f/32;b=e.has(M),v=e.has(C),y=!b&&!v}}else b=!0,v=!0;let _=y||b,E=y||v,S=!1;_&&(S=u(p,f,y));let A=!1;E&&(A=u(m,f,y));let w=S||A;if(w)for(let M=0;M<3;M++){let C=p+M,I=m+M,N=l[C],k=l[C+3],U=l[I],F=l[I+3];l[d+M]=N<U?N:U,l[d+M+3]=k>F?k:F}return w}}}function Mx(r,e,t,n,i,s,o){nt.setBuffer(r._roots[e]),fn(0,nt.float32Array,n,s,o)&&Rf(0,r,t,n,i,s,o),nt.clearBuffer()}function Rf(r,e,t,n,i,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=nt,h=r*2;if(rt(h,l)){let d=pt(r,c),f=bt(h,l);px(e,t,n,d,f,i,s,o)}else{let d=ut(r);fn(d,a,n,s,o)&&Rf(d,e,t,n,i,s,o);let f=dt(r,c);fn(f,a,n,s,o)&&Rf(f,e,t,n,i,s,o)}}var _E=["x","y","z"];function Ex(r,e,t,n,i,s){nt.setBuffer(r._roots[e]);let o=null;return fn(0,nt.float32Array,n,i,s)&&(o=Cf(0,r,t,n,i,s)),nt.clearBuffer(),o}function Cf(r,e,t,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:l}=nt,c=r*2;if(rt(c,a)){let u=pt(r,l),d=bt(c,a);return mx(e,t,n,u,d,i,s)}else{let u=mo(r,l),d=_E[u],g=n.direction[d]>=0,x,p;g?(x=ut(r),p=dt(r,l)):(x=dt(r,l),p=ut(r));let y=fn(x,o,n,i,s)?Cf(x,e,t,n,i,s):null;if(y){let _=y.point[d];if(g?_<=o[p+u]:_>=o[p+u+3])return y}let v=fn(p,o,n,i,s)?Cf(p,e,t,n,i,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var bh=new je,To=new on,Ao=new on,$a=new Ae,Sx=new Ft,_h=new Ft;function Tx(r,e,t,n){nt.setBuffer(r._roots[e]);let i=Pf(0,r,t,n);return nt.clearBuffer(),i}function Pf(r,e,t,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=nt,l=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Sx.set(t.boundingBox.min,t.boundingBox.max,n),i=Sx),rt(l,o)){let h=e.geometry,u=h.index,d=h.attributes.position,f=t.index,g=t.attributes.position,x=pt(r,a),p=bt(l,o);if($a.copy(n).invert(),t.boundsTree)return St(r,s,_h),_h.matrix.copy($a),_h.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>_h.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=x,v=p+x;b<v;b++)if(Tt(Ao,3*e.resolveTriangleIndex(b),u,d),Ao.needsUpdate=!0,y.intersectsTriangle(Ao))return!0;return!1}});{let m=As(t);for(let y=x,b=p+x;y<b;y++){let v=e.resolveTriangleIndex(y);Tt(To,3*v,u,d),To.a.applyMatrix4($a),To.b.applyMatrix4($a),To.c.applyMatrix4($a),To.needsUpdate=!0;for(let _=0,E=m*3;_<E;_+=3)if(Tt(Ao,_,f,g),Ao.needsUpdate=!0,To.intersectsTriangle(Ao))return!0}}}else{let h=ut(r),u=dt(r,a);return St(h,s,bh),!!(i.intersectsBox(bh)&&Pf(h,e,t,n,i)||(St(u,s,bh),i.intersectsBox(bh)&&Pf(u,e,t,n,i)))}}var wh=new Ae,If=new Ft,Ya=new Ft,wE=new T,ME=new T,EE=new T,SE=new T;function Ax(r,e,t,n={},i={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),If.set(e.boundingBox.min,e.boundingBox.max,t),If.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=yn.getPrimitive(),f=yn.getPrimitive(),g=wE,x=ME,p=null,m=null;i&&(p=EE,m=SE);let y=1/0,b=null,v=null;return wh.copy(t).invert(),Ya.matrix.copy(wh),r.shapecast({boundsTraverseOrder:_=>If.distanceToBox(_),intersectsBounds:(_,E,S)=>S<y&&S<o?(E&&(Ya.min.copy(_.min),Ya.max.copy(_.max),Ya.needsUpdate=!0),!0):!1,intersectsRange:(_,E)=>{if(e.boundsTree){let S=e.boundsTree;return S.shapecast({boundsTraverseOrder:A=>Ya.distanceToBox(A),intersectsBounds:(A,w,M)=>M<y&&M<o,intersectsRange:(A,w)=>{for(let M=A,C=A+w;M<C;M++){let I=S.resolveTriangleIndex(M);Tt(f,3*I,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let N=_,k=_+E;N<k;N++){let U=r.resolveTriangleIndex(N);Tt(d,3*U,c,l),d.needsUpdate=!0;let F=d.distanceToTriangle(f,g,p);if(F<y&&(x.copy(g),m&&m.copy(p),y=F,b=N,v=M),F<s)return!0}}}})}else{let S=As(e);for(let A=0,w=S;A<w;A++){Tt(f,3*A,u,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let M=_,C=_+E;M<C;M++){let I=r.resolveTriangleIndex(M);Tt(d,3*I,c,l),d.needsUpdate=!0;let N=d.distanceToTriangle(f,g,p);if(N<y&&(x.copy(g),m&&m.copy(p),y=N,b=M,v=A),N<s)return!0}}}}}),yn.releasePrimitive(d),yn.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(m):i.point=m.clone(),i.point.applyMatrix4(wh),x.applyMatrix4(wh),i.distance=x.sub(i.point).length(),i.faceIndex=v),n)}function Lf(r,e,t){return r===null?null:(r.point.applyMatrix4(e.matrixWorld),r.distance=r.point.distanceTo(t.ray.origin),r.object=e,r)}var Mh=new Ft,Eh=new _n,Rx=new T,Cx=new Ae,Px=new T,Df=["getX","getY","getZ"],Sh=class r extends dh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,s=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:s,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(s));let a=new r(t,{...n,[Fa]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let h=new Ke(e.index,1,!1);t.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let g=0,x=u.byteLength/32;g<x;g++){let p=8*g,m=2*p;rt(m,f)||(d[p+6]=d[p+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(s?s[e]:e)*3,h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){let g=o[Df[f]](h),x=o[Df[f]](u),p=o[Df[f]](d),m=g;x<m&&(m=x),p<m&&(m=p);let y=g;x>y&&(y=x),p>y&&(y=p),t[n+f]=m,t[n+f+3]=y}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let d=["getX","getY","getZ"],f=n.offset;for(let g=e,x=e+t;g<x;g++){let m=(s?s[g]:g)*3,y=(g-f)*6,b=m+0,v=m+1,_=m+2;a&&(b=a[b],v=a[v],_=a[_]),l||(b=b*u+h,v=v*u+h,_=_*u+h);for(let E=0;E<3;E++){let S,A,w;l?(S=o[d[E]](b),A=o[d[E]](v),w=o[d[E]](_)):(S=c[b+E],A=c[v+E],w=c[_+E]);let M=S;A<M&&(M=A),w<M&&(M=w);let C=S;A>C&&(C=A),w>C&&(C=w);let I=(C-M)/2,N=E*2;n[y+N+0]=M+I,n[y+N+1]=I+(Math.abs(M)+I)*po}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;Cx.copy(e.matrixWorld).invert(),Eh.copy(t.ray).applyMatrix4(Cx),Px.setFromMatrixScale(e.matrixWorld),Rx.copy(Eh.direction).multiply(Px);let s=Rx.length(),o=t.near/s,a=t.far/s;if(t.firstHitOnly===!0){let l=this.raycastFirst(Eh,i,o,a);l=Lf(l,e,t),l&&n.push(l)}else{let l=this.raycast(Eh,i,o,a);for(let c=0,h=l.length;c<h;c++){let u=Lf(l[c],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?wx:fx)(this,e)}raycast(e,t=hn,n=0,i=1/0){let s=this._roots,o=[],a=this.indirect?Mx:xx;for(let l=0,c=s.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=hn,n=0,i=1/0){let s=this._roots,o=null,a=this.indirect?Ex:vx;for(let l=0,c=s.length;l<c;l++){let h=a(this,l,t,e,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let n=!1,i=this._roots,s=this.indirect?Tx:bx;for(let o=0,a=i.length;o<a&&(n=s(this,o,e,t),!n);o++);return n}shapecast(e){let t=yn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?gx:dx});return yn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:s}=n,o=yn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Tt(o,x*3,a,l)}:g=>{Tt(o,g*3,a,l)},h=yn.getPrimitive(),u=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?g=>{let x=e.resolveTriangleIndex(g);Tt(h,x*3,u,d)}:g=>{Tt(h,g*3,u,d)};if(s){if(!(e instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(x,p,m,y,b,v,_,E)=>{for(let S=m,A=m+y;S<A;S++){f(S),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let w=x,M=x+p;w<M;w++)if(c(w),o.needsUpdate=!0,s(o,h,w,S,b,v,_,E))return!0}return!1};if(i){let x=i;i=function(p,m,y,b,v,_,E,S){return x(p,m,y,b,v,_,E,S)?!0:g(p,m,y,b,v,_,E,S)}}else i=g}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Mh.set(e.min,e.max,t),Mh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Mh.intersectsBox(n),intersectsTriangle:n=>Mh.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},s=0,o=1/0){return(this.indirect?Ax:_x)(this,e,t,n,i,s,o)}closestPointToPoint(e,t={},n=0,i=1/0){return sx(this,e,t,n,i)}};var TE=[{n:[0,0,1],up:[0,1,0],text:"TOP",bg:"#2b3139"},{n:[0,0,-1],up:[0,-1,0],text:"BOTTOM",bg:"#2b3139"},{n:[0,-1,0],up:[0,0,1],text:"FRONT",bg:"#262b33"},{n:[0,1,0],up:[0,0,1],text:"BACK",bg:"#262b33"},{n:[1,0,0],up:[0,0,1],text:"RIGHT",bg:"#20252c"},{n:[-1,0,0],up:[0,0,1],text:"LEFT",bg:"#20252c"}],Ro=.62,Nf=116,AE=3,RE=[{dir:[1,0,0],color:"#e5534b",label:"X"},{dir:[0,1,0],color:"#57ab5a",label:"Y"},{dir:[0,0,1],color:"#539bf5",label:"Z"}];function CE(r){let t=[r[2]>0?"top":r[2]<0?"bottom":"",r[1]<0?"front":r[1]>0?"back":"",r[0]>0?"right":r[0]<0?"left":""].filter(Boolean).join(" ");return t.charAt(0).toUpperCase()+t.slice(1)}var Th=class{constructor(e,t){this.el=e;this.host=t;this.renderer=new to({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(Nf,Nf),this.renderer.setClearColor(0,0),e.appendChild(this.renderer.domElement),this.build(),this.installPointer(),document.fonts?.ready.then(()=>{for(let n of this.textures)n.draw(),n.tex.needsUpdate=!0;this.render()})}renderer;scene=new fi;cam=new ni(-2.05,2.05,2.05,-2.05,.1,20);faces=[];textures=[];hl=new It;hoverKey="";raycaster=new Ws;build(){for(let n of TE){let i=document.createElement("canvas");i.width=i.height=256;let s=()=>{let u=i.getContext("2d");u.fillStyle=n.bg,u.fillRect(0,0,256,256),u.fillStyle="#c9ced4",u.font='600 44px "IBM Plex Sans", "Segoe UI", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(n.text,128,132)};s();let o=new fs(i);o.colorSpace=Pt,o.anisotropy=4,this.textures.push({tex:o,draw:s});let a=new T(...n.n),l=new T(...n.up),c=l.clone().cross(a),h=new ht(new zi(2,2),new Ot({map:o}));h.applyMatrix4(new Ae().makeBasis(c,l,a).setPosition(a)),h.userData.normal=a,this.faces.push(h),this.scene.add(h)}let e=new Fi(new zs(new di(2.01,2.01,2.01)),new Ln({color:5660780}));this.scene.add(e,this.hl);let t=new T(-1.02,-1.02,-1.02);for(let n of RE){let i=new T(...n.dir),s=new vt().setFromPoints([t,t.clone().addScaledVector(i,2.4)]);this.scene.add(new Bi(s,new Ln({color:n.color})));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d");a.fillStyle=n.color,a.font='700 44px "IBM Plex Sans", "Segoe UI", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(n.label,32,34);let l=new ia(new Hr({map:new fs(o),depthTest:!1}));l.position.copy(t).addScaledVector(i,2.66),l.scale.setScalar(.38),this.scene.add(l)}}render(){let e=this.host.camera(),t=e.position.clone().sub(this.host.target());t.lengthSq()<1e-18||(this.cam.position.copy(t.normalize().multiplyScalar(6)),this.cam.up.copy(e.up),this.cam.lookAt(0,0,0),this.renderer.render(this.scene,this.cam))}regionAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.cam);let i=this.raycaster.intersectObjects(this.faces,!1)[0];if(!i)return null;let s=i.point,o=i.object.userData.normal;return[s.x,s.y,s.z].map((a,l)=>o.getComponent(l)!==0?o.getComponent(l):a>Ro?1:a<-Ro?-1:0)}installPointer(){let e=this.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{if(n.button===0){n.preventDefault(),t={x:n.clientX,y:n.clientY,lx:n.clientX,ly:n.clientY,dragged:!1};try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(t){if(!t.dragged&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>AE&&(t.dragged=!0,this.setHover(null)),t.dragged){let i=2*Math.PI/(Nf*3);this.host.orbit(-(n.clientX-t.lx)*i,-(n.clientY-t.ly)*i),t.lx=n.clientX,t.ly=n.clientY}return}this.setHover(this.regionAt(n.clientX,n.clientY))}),e.addEventListener("pointerup",n=>{let i=t;if(t=null,!i||i.dragged)return;let s=this.regionAt(n.clientX,n.clientY);s&&this.host.orient(new T(s[0],s[1],s[2]))}),e.addEventListener("pointerleave",()=>{t||this.setHover(null)})}setHover(e){let t=e?e.join(","):"";if(t!==this.hoverKey){this.hoverKey=t;for(let n of[...this.hl.children])this.hl.remove(n),n.geometry.dispose(),n.material.dispose();if(this.el.title=e?`${CE(e)}: view from there (click). Drag to rotate.`:"Click a face, edge or corner to view from there. Drag to rotate the view.",e){let n=i=>i<0?[-1,-Ro]:i>0?[Ro,1]:[-Ro,Ro];for(let i=0;i<3;i++){if(!e[i])continue;let[s,o]=[0,1,2].filter(g=>g!==i),[a,l]=n(e[s]),[c,h]=n(e[o]),u=(g,x)=>{let p=[0,0,0];return p[i]=e[i]*1.004,p[s]=g,p[o]=x,p},d=[...u(a,c),...u(l,c),...u(l,h),...u(a,c),...u(l,h),...u(a,h)],f=new vt;f.setAttribute("position",new wt(d,3)),this.hl.add(new ht(f,new Ot({color:15899192,transparent:!0,opacity:.6,side:Rt})))}}this.renderer.domElement.style.cursor=e?"pointer":"grab",this.render()}}screenOf(e){this.render();let t=new T(e[0],e[1],e[2]).project(this.cam),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height}}};Mt.DEFAULT_UP.set(0,0,1);var PE=.2,IE=30,Ix=[[1/3,1/3,1/3],[.7,.15,.15],[.15,.7,.15],[.15,.15,.7],[.425,.425,.15],[.15,.425,.425],[.425,.15,.425]],Lx=7,LE=9,kf=15899192,Dx=100,DE=1e5,NE=855826,kE=new ke(7107194),UE={0:"left",1:"middle",2:"right"},OE={left:"LEFT",middle:"MIDDLE",right:"RIGHT"},or=-1,BE=[{dir:[1,0,0],color:15029067,label:"X"},{dir:[0,1,0],color:5745498,label:"Y"},{dir:[0,0,1],color:5479413,label:"Z"}],Co=class r{constructor(e,t={}){this.container=e;this.opts=t;this.renderer=new to({antialias:!0,preserveDrawingBuffer:!0,alpha:!0,stencil:!0}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(t.pixelRatio??window.devicePixelRatio),this.renderer.setClearColor(0,0),e.appendChild(this.renderer.domElement),this.paint=document.createElement("canvas"),this.paint.className="v-paint",this.paint.style.pointerEvents="none",e.appendChild(this.paint),this.persp.up.set(0,0,1),this.ortho.up.set(0,0,1),this.scene.add(new ga(16777215,4478310,1.6));let n=new Gs(16777215,2.2);n.position.set(80,-120,200),this.scene.add(n,this.highlight,this.hover,this.marks,this.caps,this.trails,this.axes),this.overlay=document.createElement("div"),this.overlay.className="v-overlay",e.appendChild(this.overlay),this.controls=new Jc(this.camera,this.renderer.domElement),this.controls.enableDamping=!1,this.controls.zoomToCursor=!0,this.controls.minDistance=.05,this.controls.addEventListener("change",()=>{this.fitClip(),this.requestRender()}),this.controls.addEventListener("start",()=>{this.anim?.stop(),this.showPivot(!0)}),this.controls.addEventListener("end",()=>this.showPivot(!1,350)),e.addEventListener("pointerdown",s=>this.routeButton(s),!0);let i=new vt;i.setAttribute("position",new wt([0,0,0],3)),this.pivot=new Hi(i,new pi({color:15132907,size:11,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1})),this.pivot.renderOrder=12,this.pivot.visible=!1,this.scene.add(this.pivot),new ResizeObserver(()=>this.resize()).observe(e),this.resize(),this.installPicking()}renderer;scene=new fi;persp=new Vt(35,1,.5,2e4);ortho=new ni(-1,1,1,-1,0,2e4);camera=this.persp;controls;nav="soma";model=null;parts=new Map;highlight=new It;hidden=new Set;ghosted=new Set;raycaster=new Ws;renderQueued=!1;hasFitted=!1;edges=!0;wire=!1;ghost=!1;axes=new It;showAxes=!1;axisItems=[];selectedId=null;selectedIds=new Set;box=null;mode="select";hover=new It;marks=new It;hoverKey="";lineMats=new Set;overlay;overlayItems=[];tagItems=[];center=new T;radius=1;cube=null;anim=null;pivot;pivotTimer;clip=[];plane=new Zt(new T(1,0,0),0);caps=new It;contour=null;contourOf=[];contourDirty=!1;trails=new It;showTrails=!0;legs=null;planePick=null;animHidden=new Set;animGhost=new Set;animHighlight=new Set;modelHidden=!1;standIns=[];paint;painter=null;onPick=()=>{};onContext=()=>{};onBox=()=>{};onMeasurePick=()=>{};onMeasureCut=()=>{};async load(e){let t=await new _s().parseAsync(e,""),n=this.hasFitted?this.visibleSphere():null,i=n?this.sphereInView(n):"out",s=new Map;t.scene.traverse(o=>{let a=o.userData.soma;if(!a)return;let l=[],c=[];o.traverse(h=>{h.isMesh&&l.push(h),h.isLineSegments&&c.push(h)});for(let h of c)h.material=h.material.clone(),h.material.clippingPlanes=this.clip;for(let h of l){let u=h.material.clone();u.clippingPlanes=this.clip,h.material=u,u.polygonOffset=!0,u.polygonOffsetFactor=1,u.polygonOffsetUnits=1,u.userData.baseOpacity=u.opacity,u.userData.baseTransparent=u.transparent,u.userData.seeThrough=a.role==="reference"&&u.opacity<1,u.userData.seeThrough&&(u.depthWrite=!1,h.renderOrder=1)}s.set(a.partId,{group:o,meta:a,meshes:l,lines:c,base:o.position.clone(),offset:new T})}),this.clearCaps(),this.disposeModel(),this.model=t.scene,this.parts=s,this.linkStandIns(),this.scene.add(t.scene);for(let o of[...this.hidden])this.parts.has(o)||this.hidden.delete(o);for(let o of[...this.ghosted])this.parts.has(o)||this.ghosted.delete(o);this.applyVisibility(),this.applyDisplay(),this.highlight.clear(),this.clearGroup(this.hover),this.hoverKey="",this.selectedId&&!this.parts.has(this.selectedId)&&(this.selectedId=null);for(let o of[...this.selectedIds])this.parts.has(o)||this.selectedIds.delete(o);this.applySelection(),this.updateExtent(),this.buildAxes(),!this.hasFitted&&this.parts.size?(this.setView("iso"),this.hasFitted=!0):n&&this.outgrown(n,i)&&this.setView("fit"),this.fitClip(),this.syncSection(),this.requestRender()}outgrown(e,t){let n=this.visibleSphere();if(!n)return!1;let i=n.radius/e.radius;if(i>3||i<1/3)return!0;let s=this.sphereInView(n);return t==="in"&&s!=="in"||t!=="out"&&s==="out"}visibleSphere(){let e=this.bounds();return e.isEmpty()?null:new Wt(e.getCenter(new T),Math.max(e.getSize(new T).length()/2,1))}sphereInView(e){this.camera.updateMatrixWorld();let t=new Ae().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),n=new ds().setFromProjectionMatrix(t).planes,i=!0;for(let s of[0,1,2,3,5]){let o=n[s].distanceToPoint(e.center);if(o<-e.radius)return"out";s<4&&o<e.radius*.85&&(i=!1)}return i?"in":"part"}clear(){this.clearCaps(),this.disposeModel(),this.parts.clear(),this.linkStandIns(),this.hidden.clear(),this.ghosted.clear(),this.hasFitted=!1,this.highlight.clear(),this.clearGroup(this.hover),this.clearGroup(this.trails),this.setMeasureMarks(null),this.applyStandIns(),this.syncSection(),this.requestRender()}disposeModel(){this.model&&(this.scene.remove(this.model),this.model.traverse(e=>{let t=e;t.geometry?.dispose(),(Array.isArray(t.material)?t.material:t.material?[t.material]:[]).forEach(i=>i.dispose())}),this.model=null)}partList(){return[...this.parts.values()].map(e=>({id:e.meta.partId,name:e.meta.name,role:e.meta.role,group:e.meta.group??null,component:e.meta.component??null,componentGroup:e.meta.componentGroup??null,color:e.meshes[0]?"#"+e.meshes[0].material.color.getHexString():"#888"}))}isVisible(e){return!this.hidden.has(e)}setVisible(e,t){for(let n of typeof e=="string"?[e]:e)t?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isolate(e){let t=new Set(typeof e=="string"?[e]:e);for(let n of this.parts.keys())t.has(n)?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isGhosted(e){return this.ghosted.has(e)}setGhosted(e,t){for(let n of typeof e=="string"?[e]:e)t?this.ghosted.add(n):this.ghosted.delete(n);this.applyDisplay(),this.requestRender()}showAll(){this.hidden.clear(),this.applyVisibility(),this.requestRender()}get hiddenCount(){return this.hidden.size}applyVisibility(){for(let[e,t]of this.parts)t.group.visible=!this.hidden.has(e)&&!this.animHidden.has(e)&&!this.modelHidden;this.applyStandIns(),this.syncTrails(),this.syncSection()}ownGhost(e){return this.ghosted.has(e)||this.animGhost.has(e)}applyStandIns(){for(let e of this.standIns){let t=e.part?.meta.partId,n=!t||!this.hidden.has(t)&&!this.animHidden.has(t),i=!!t&&this.ownGhost(t);e.mesh.visible=n;let s=e.mesh.material;s.wireframe=this.wire,s.opacity=i?.18:this.ghost?.35:1,s.transparent=i||this.ghost,s.depthWrite=!i,e.mesh.renderOrder=i?2:0,s.needsUpdate=!0;for(let o of e.lines){o.visible=n&&this.edges;let a=o.material;a.transparent=i,a.opacity=i?.3:1}}}setEdges(e){this.edges=e,this.applyDisplay(),this.requestRender()}setWireframe(e){this.wire=e,this.applyDisplay(),this.requestRender()}setGhost(e){this.ghost=e,this.applyDisplay(),this.requestRender()}setAxes(e){this.showAxes=e,this.buildAxes(),this.fitClip(),this.requestRender()}buildAxes(){this.clearGroup(this.axes);for(let o of this.axisItems)o.el.remove();if(this.axisItems=[],!this.showAxes)return;let e=Math.max(this.radius*.3,1),t=10**Math.floor(Math.log10(e)),n=[1,2,5,10].map(o=>o*t).find(o=>o>=e*.75)??e;for(let o of BE){let a=o.dir.map(h=>h*n),l=this.fatLines([0,0,0,...a],o.color,2,!1);l.renderOrder=11,this.axes.add(l);let c=document.createElement("div");c.className="v-axis",c.textContent=o.label,c.style.color=`#${o.color.toString(16).padStart(6,"0")}`,this.overlay.appendChild(c),this.axisItems.push({el:c,at:new T(...o.dir.map(h=>h*n*1.08))})}let i=new vt;i.setAttribute("position",new wt([0,0,0],3));let s=new Hi(i,new pi({color:15132907,size:7,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1}));s.renderOrder=11,this.axes.add(s)}applyDisplay(){for(let[e,t]of this.parts){let n=this.ghosted.has(e)||this.animGhost.has(e);for(let i of t.lines){i.visible=this.edges;let s=i.material;s.transparent=n,s.opacity=n?.3:1}for(let i of t.meshes){let s=i.material;s.wireframe=this.wire;let o=s.userData.baseOpacity??1;s.opacity=n?Math.min(o,.18):this.ghost?Math.min(o,.35):o,s.transparent=n||this.ghost||s.userData.baseTransparent;let a=s.userData.seeThrough;s.depthWrite=!n&&!a,i.renderOrder=n?2:a?1:0,s.needsUpdate=!0}}this.applyStandIns(),this.syncSection()}pickSets(){let e=this.modelHidden?this.standIns.flatMap(t=>t.part&&t.mesh.visible?[t.part]:[]):[...this.parts.values()].filter(t=>t.group.visible);return[e.filter(t=>!this.ghosted.has(t.meta.partId)),e.filter(t=>this.ghosted.has(t.meta.partId))]}firstHit(){let[e,t]=this.pickSets();return this.visibleHit(e.flatMap(n=>n.meshes))??this.visibleHit(t.flatMap(n=>n.meshes))}partOf(e){return[...this.parts.values()].find(t=>t.meshes.includes(e))}visibleHit(e){let t=this.raycaster.intersectObjects(e,!1);if(!this.clip.length)return t[0];let n=t.find(l=>!this.clipped(l.point));if(!n?.face)return n;let i=this.raycaster.ray,s=i.intersectPlane(this.plane,new T);if(!s)return n;let o=s.distanceTo(i.origin),a=n.face.normal.clone().transformDirection(n.object.matrixWorld).dot(i.direction)>0;return o<n.distance&&a&&this.capShown(n.object)?{...n,point:s,distance:o,face:null,faceIndex:void 0,cut:!0}:n}capShown(e){let t=this.partOf(e);return t?!!t.cap?.plate.visible||this.standIns.some(n=>n.part===t&&!!n.cap?.plate.visible):this.standIns.some(n=>n.mesh===e&&!!n.cap?.plate.visible)}clipped(e){return this.clip.length>0&&this.plane.distanceToPoint(e)<-Math.max(1e-6,this.radius*1e-7)}bounds(e){let t=new je;for(let[n,i]of this.parts)e&&!e.includes(n)||!e&&!i.group.visible||t.expandByObject(i.group);if(!e)for(let n of this.standIns)n.mesh.visible&&t.expandByObject(n.mesh);return t}updateExtent(){let e=this.bounds([...this.parts.keys()]);for(let t of this.standIns)e.expandByObject(t.mesh);e.isEmpty()||(e.getCenter(this.center),this.radius=Math.max(e.getSize(new T).length()/2,1))}setView(e,t){this.viewFrom({iso:new T(.8,-1.2,.9),front:new T(0,-1,0),back:new T(0,1,0),top:new T(0,-1e-4,1),bottom:new T(0,-1e-4,-1),right:new T(1,0,0),left:new T(-1,0,0),fit:this.camera.position.clone().sub(this.controls.target)}[e],t)}viewFrom(e,t,n=1){let i=this.bounds(t);if(i.isEmpty()||e.lengthSq()<1e-18)return;let s=i.getCenter(new T),o=Math.max(i.getSize(new T).length()/2,1),a=e.clone().normalize();Math.abs(a.z)>.99999&&a.set(0,-1e-4,Math.sign(a.z)).normalize();let l=this.fitDist(o)/Math.max(n,.01);this.anim?.stop(),this.placeAt(s,a,l),this.controls.update(),this.fitClip(),this.requestRender()}frame(e,t,n){if(e.lengthSq()<1e-18||!(n>0))return;let i=e.clone().normalize();Math.abs(i.z)>.99999&&i.set(0,-1e-4,Math.sign(i.z)).normalize(),this.anim?.stop(),this.placeAt(t,i,this.fitDist(n)),this.controls.update(),this.fitClip(),this.requestRender()}get halfTan(){return Math.tan(Sn.degToRad(this.persp.fov/2))}fitDist(e){let t=Math.min(Sn.degToRad(this.persp.fov/2),Math.atan(this.halfTan*this.persp.aspect));return e/Math.sin(t)*1.05}placeAt(e,t,n){this.controls.target.copy(e),this.camera.position.copy(e).addScaledVector(t,n),this.camera===this.ortho&&(this.ortho.zoom=this.ortho.top/Math.max(n*this.halfTan,1e-6),this.ortho.updateProjectionMatrix())}viewDist(){return this.camera===this.ortho?this.ortho.top/this.ortho.zoom/this.halfTan:this.camera.position.distanceTo(this.controls.target)}get projection(){return this.camera===this.ortho?"orthographic":"perspective"}setProjection(e){if(e===this.projection)return;this.anim?.stop();let t=this.controls.target.clone(),n=this.camera.position.clone().sub(t),i=n.lengthSq()>1e-18?n.normalize():new T(.8,-1.2,.9).normalize(),s=this.viewDist()||100;this.camera=e==="orthographic"?this.ortho:this.persp,this.controls.object=this.camera,this.placeAt(t,i,s),this.controls.update(),this.resize(),this.fitClip(),this.requestRender()}setNavigation(e,t){this.nav=e,this.controls.zoomSpeed=t?-1:1}routeButton(e){if(e.pointerType==="touch"||e.target!==this.renderer.domElement)return;if(e.altKey&&e.button===0&&!this.modelHidden&&this.mode==="select"&&!this.planePick){this.controls.mouseButtons={LEFT:or,MIDDLE:or,RIGHT:or},this.startBox(e);return}let t=UE[e.button];if(!t)return;let n=e.ctrlKey||e.metaKey||e.shiftKey,i=vg(this.nav,t,e.ctrlKey||e.metaKey?"ctrl":e.shiftKey?"shift":""),s=i==="zoom"?En.DOLLY:i==="rotate"?n?En.PAN:En.ROTATE:i==="pan"?n?En.ROTATE:En.PAN:or;this.controls.mouseButtons={LEFT:or,MIDDLE:or,RIGHT:or,[OE[t]]:s},e.button===1&&e.preventDefault()}attachCube(e){this.cube=new Th(e,{camera:()=>this.camera,target:()=>this.controls.target,orient:t=>this.orient(t),orbit:(t,n)=>this.orbit(t,n)}),this.cube.render()}orient(e){let t=this.controls.target.clone(),n=this.camera.position.distanceTo(t),i=this.camera.position.clone().sub(t).normalize(),s=e.clone().normalize();Math.abs(s.z)>.999999&&s.set(0,-1e-4,Math.sign(s.z)).normalize();let o=new Lt().setFromUnitVectors(i,s),a=new Lt;this.animate(280,l=>{this.camera.position.copy(t).addScaledVector(i.clone().applyQuaternion(a.clone().slerp(o,l)),n),this.controls.update()})}lookFrom(e){this.orient(new T(e[0],e[1],e[2]))}orbit(e,t){this.anim?.stop();let n=this.controls.target,i=new Lt().setFromUnitVectors(this.camera.up,new T(0,1,0)),s=this.camera.position.clone().sub(n).applyQuaternion(i),o=new ms().setFromVector3(s);o.theta+=e,o.phi=Math.min(Math.PI-1e-4,Math.max(1e-4,o.phi+t)),s.setFromSpherical(o).applyQuaternion(i.invert()),this.camera.position.copy(n).add(s),this.controls.update()}setPivot(e){let t=this.controls.target.clone(),n=this.camera.position.clone(),i=e.clone().sub(t);this.animate(250,s=>{this.controls.target.copy(t).addScaledVector(i,s),this.camera.position.copy(n).addScaledVector(i,s),this.controls.update()}),this.showPivot(!0),this.showPivot(!1,900)}animate(e,t){this.anim?.stop();let n=performance.now(),i=0,s=!1,o=()=>{s=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{s||(o(),t(1))},l=()=>{if(s)return;let u=Math.min(1,(performance.now()-n)/e);if(u>=1){a();return}t(u<.5?2*u*u:1-(-2*u+2)**2/2),i=requestAnimationFrame(l)},c=setTimeout(a,e+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}showPivot(e,t=0){clearTimeout(this.pivotTimer);let n=()=>{this.pivot.visible=e&&this.parts.size>0,this.requestRender()};t?this.pivotTimer=setTimeout(n,t):n()}fitClip(){if(this.camera===this.ortho){this.fitOrtho();return}let e=Math.max(this.camera.position.distanceTo(this.controls.target),.001),t=Math.max(e/200,.001),n=this.showAxes?this.camera.position.length()+this.radius:0,i=Math.max(this.camera.position.distanceTo(this.center)+this.radius*2,n,t*100);(Math.abs(t-this.camera.near)>t*.02||Math.abs(i-this.camera.far)>i*.02)&&(this.camera.near=t,this.camera.far=i,this.camera.updateProjectionMatrix())}fitOrtho(){let e=this.controls.target,t=Math.max(e.distanceTo(this.center),this.showAxes?e.length():0)+this.radius*2+1,n=this.ortho.position.clone().sub(e);n.lengthSq()<1e-18&&n.set(.8,-1.2,.9),n.length()<t&&this.ortho.position.copy(e).addScaledVector(n.normalize(),t);let i=this.ortho.position.distanceTo(this.center)+this.radius*2;(this.ortho.near!==0||Math.abs(i-this.ortho.far)>i*.02)&&(this.ortho.near=0,this.ortho.far=i,this.ortho.updateProjectionMatrix())}focusPart(e){this.parts.has(e)&&this.setView("fit",[e])}static faceOfTriangle(e,t){let n=0,i=e.length-1,s=-1;for(;n<=i;){let o=n+i>>1;e[o].triStart<=t?(s=o,n=o+1):i=o-1}for(;s>=0&&!(t<e[s].triStart+e[s].triCount);)s--;return s>=0?e[s]:null}pickAt(e,t){this.raycaster.setFromCamera(new me(e,t),this.camera);let n=this.modelHidden?void 0:this.firstHit();if(this.highlight.clear(),!n)return this.selectedId=null,this.selectedIds.clear(),this.applySelection(),this.requestRender(),null;let i=this.partOf(n.object),s=n.faceIndex!=null?r.faceOfTriangle(i.meta.faces,n.faceIndex):null;return this.selectedId=i.meta.partId,this.selectedIds=new Set([i.meta.partId]),this.applySelection(),s&&s.triCount&&this.highlightFace(i,s),this.requestRender(),{partId:i.meta.partId,name:i.meta.name,role:i.meta.role,faceId:s?.id??null,surface:s?.surface??null,area:s?.area??null,point:this.restPoint(i,n.point).toArray().map(o=>+o.toFixed(3)),...n.cut?{cut:!0}:{}}}highlightFace(e,t){let n=e.meshes.find(o=>o.geometry.index);if(!n)return;let i=new vt;i.setAttribute("position",n.geometry.getAttribute("position")),i.setIndex(Array.from(n.geometry.index.array.slice(t.triStart*3,(t.triStart+t.triCount)*3)));let s=new ht(i,new Ot({color:15899192,transparent:!0,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Rt,clippingPlanes:this.clip}));s.renderOrder=2,this.attach(s,n),this.highlight.add(s)}attach(e,t){e.matrixAutoUpdate=!1,e.userData.follow=t,t.updateMatrixWorld(),e.matrix.copy(t.matrixWorld)}follow(){for(let e of[this.highlight,this.hover,this.marks])for(let t of e.children){let n=t.userData.follow;n&&(t.matrix.copy(n.matrixWorld),t.matrixWorldNeedsUpdate=!0)}}installPicking(){let e=this.renderer.domElement,t=null,n=null;e.addEventListener("pointerdown",s=>{t=s.button===0&&!s.altKey?[s.clientX,s.clientY]:null,n=s.button===2?[s.clientX,s.clientY]:null}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("pointerup",s=>{s.button!==2||!n||Math.hypot(s.clientX-n[0],s.clientY-n[1])>4||(n=null,!(this.mode!=="select"||this.planePick)&&this.onContext(this.partAt(s.clientX,s.clientY),s.clientX,s.clientY))}),e.addEventListener("pointerup",s=>{if(!t||s.button!==0||Math.hypot(s.clientX-t[0],s.clientY-t[1])>4)return;if(this.planePick){let a=this.planePick;this.pickPlane(null),a(this.planeAt(s.clientX,s.clientY));return}if(this.mode==="measure"){let a=this.probeAt(s.clientX,s.clientY);a==="cut"?this.onMeasureCut():this.onMeasurePick(a);return}let o=e.getBoundingClientRect();this.onPick(this.pickAt((s.clientX-o.left)/o.width*2-1,-((s.clientY-o.top)/o.height)*2+1),{shift:s.shiftKey,ctrl:s.ctrlKey||s.metaKey})});let i=null;e.addEventListener("pointermove",s=>{this.mode!=="measure"&&!this.planePick||s.buttons||(i||requestAnimationFrame(()=>{let o=i;if(i=null,!!o)if(this.planePick){let a=this.planeAt(o[0],o[1]);this.showHover(a?{partId:a.partId,name:a.name,kind:"face",id:a.faceId,type:a.surface,size:null,point:a.point}:null)}else this.mode==="measure"&&this.showHover(this.probe(o[0],o[1]))}),i=[s.clientX,s.clientY])}),e.addEventListener("pointerleave",()=>this.showHover(null)),e.addEventListener("dblclick",s=>{let o=e.getBoundingClientRect();this.raycaster.setFromCamera(new me((s.clientX-o.left)/o.width*2-1,-((s.clientY-o.top)/o.height)*2+1),this.camera);let a=this.firstHit();a&&this.setPivot(a.point.clone())})}setMode(e){this.mode=e,this.updateCursor(),e!=="measure"&&this.showHover(null)}updateCursor(){this.renderer.domElement.style.cursor=this.mode==="measure"||this.planePick?"crosshair":""}probe(e,t){let n=this.probeAt(e,t);return n==="cut"?null:n}probeAt(e,t){let i=this.renderer.domElement.getBoundingClientRect();if(!i.width||!i.height)return null;let s=e-i.left,o=t-i.top;this.camera.updateMatrixWorld();let[a,l]=this.pickSets();return this.probeIn(s,o,i.width,i.height,a)??this.probeIn(s,o,i.width,i.height,l)}probeIn(e,t,n,i,s){if(!s.length)return null;let o=s.flatMap(f=>f.meshes);this.raycaster.setFromCamera(new me(e/n*2-1,-(t/i)*2+1),this.camera);let a=this.visibleHit(o),l=this.nearestVertex(e,t,n,i,s,o);if(l)return l;let c=this.nearestEdge(e,t,n,i,s,o);if(c)return c;let h=this.nearestContour(e,t,n,i,s,o);if(h)return h;if(!a)return null;if(a.cut)return"cut";let u=this.partOf(a.object),d=a.faceIndex!=null?r.faceOfTriangle(u.meta.faces,a.faceIndex):null;return d?{partId:u.meta.partId,name:u.meta.name,kind:"face",id:d.id,type:d.surface,size:d.area??null,point:a.point.toArray()}:null}occluded(e,t){let n=this.camera.position,i=n.distanceTo(e);if(this.camera===this.ortho){let o=this.ortho.getWorldDirection(new T);i=o.dot(e.clone().sub(n)),n=e.clone().addScaledVector(o,-i)}this.raycaster.set(n,e.clone().sub(n).normalize());let s=this.visibleHit(t);return!!s&&s.distance<i-Math.max(.5,i*.002)}nearestVertex(e,t,n,i,s,o){let a=new T,l=new T,c=[];for(let h of s)if(!(!h.meta.vertices?.length||!h.lines.some(u=>u.visible))){h.group.updateMatrixWorld();for(let u of h.meta.vertices){if(a.set(u.p[0],u.p[1],u.p[2]).applyMatrix4(h.group.matrixWorld),this.clipped(a)||(l.copy(a).project(this.camera),l.z>1))continue;let d=Math.hypot((l.x+1)/2*n-e,(1-l.y)/2*i-t);d<=LE&&c.push({part:h,vx:u,d,point:a.clone()})}}c.sort((h,u)=>h.d-u.d);for(let h of c.slice(0,8))if(!this.occluded(h.point,o))return{partId:h.part.meta.partId,name:h.part.meta.name,kind:"vertex",id:h.vx.id,type:"VERTEX",size:null,point:h.point.toArray()};return null}nearestEdge(e,t,n,i,s,o){let a=new T,l=new T,c=new T,h=new T,u=[];for(let d of s)if(d.meta.edges?.length)for(let f of d.lines){if(!f.visible)continue;let g=f.geometry.getAttribute("position");f.updateMatrixWorld();for(let x=0;x+1<g.count;x+=2){if(a.fromBufferAttribute(g,x).applyMatrix4(f.matrixWorld),l.fromBufferAttribute(g,x+1).applyMatrix4(f.matrixWorld),c.copy(a).project(this.camera),h.copy(l).project(this.camera),c.z>1||h.z>1)continue;let p=(c.x+1)/2*n,m=(1-c.y)/2*i,y=(h.x+1)/2*n,b=(1-h.y)/2*i,v=y-p,_=b-m,E=v*v+_*_,S=E?Math.max(0,Math.min(1,((e-p)*v+(t-m)*_)/E)):0,A=Math.hypot(e-p-S*v,t-m-S*_);A<=Lx&&u.push({part:d,seg:x/2,d:A,point:a.clone().lerp(l,S)})}}u.sort((d,f)=>d.d-f.d);for(let d of u.slice(0,8)){if(this.clipped(d.point)||this.occluded(d.point,o))continue;let f=r.edgeOfSegment(d.part.meta.edges,d.seg);if(f)return{partId:d.part.meta.partId,name:d.part.meta.name,kind:"edge",id:f.id,type:f.curve,size:f.length??null,point:d.point.toArray()}}return null}nearestContour(e,t,n,i,s,o){if(!this.clip.length||(this.prepareSection(),!this.contour))return null;let a=this.contour.geometry.getAttribute("instanceStart"),l=this.contour.geometry.getAttribute("instanceEnd"),c=new Set(s),h=new T,u=new T,d=new T,f=new T,g=[];for(let x=0;x<this.contourOf.length;x++){let p=this.contourOf[x].part;if(!p||!c.has(p)||(h.fromBufferAttribute(a,x),u.fromBufferAttribute(l,x),d.copy(h).project(this.camera),f.copy(u).project(this.camera),d.z>1||f.z>1))continue;let m=(d.x+1)/2*n,y=(1-d.y)/2*i,b=(f.x+1)/2*n,v=(1-f.y)/2*i,_=b-m,E=v-y,S=_*_+E*E,A=S?Math.max(0,Math.min(1,((e-m)*_+(t-y)*E)/S)):0,w=Math.hypot(e-m-A*_,t-y-A*E);w<=Lx&&g.push({k:x,d:w,point:h.clone().lerp(u,A)})}g.sort((x,p)=>x.d-p.d);for(let x of g.slice(0,8)){if(this.occluded(x.point,o))continue;let{part:p,face:m}=this.contourOf[x.k],y=p?.meta.faces.find(b=>b.id===m);if(!(!p||!y))return{partId:p.meta.partId,name:p.meta.name,kind:"face",id:y.id,type:y.surface,size:y.area??null,point:x.point.toArray()}}return null}static edgeOfSegment(e,t){let n=0,i=e.length-1,s=-1;for(;n<=i;){let o=n+i>>1;e[o].segStart<=t?(s=o,n=o+1):i=o-1}return s>=0&&t<e[s].segStart+e[s].segCount?e[s]:null}showHover(e){let t=e?`${e.partId}|${e.kind}|${e.id}`:"";t!==this.hoverKey&&(this.hoverKey=t,this.clearGroup(this.hover),e&&this.addEntity(this.hover,e.partId,e.kind,e.id,16777215,.22,2),this.requestRender())}setMeasureMarks(e){this.clearGroup(this.marks);for(let t of this.overlayItems)t.el.remove();if(this.overlayItems=[],e){for(let t of e.entities)this.addEntity(this.marks,t.partId,t.kind,t.id,kf,.5,3);for(let t of e.lines)this.marks.add(this.fatLines([...t.a,...t.b],t.primary?kf:15132907,t.primary?2.5:1.5,!t.primary));for(let t of e.points)this.addOverlay("v-pt","",t);e.label&&this.addOverlay("v-label",e.label.text,e.label.at)}this.requestRender()}addOverlay(e,t,n){let i=document.createElement("div");i.className=e,i.textContent=t,this.overlay.appendChild(i),this.overlayItems.push({el:i,at:new T(...n)})}addEntity(e,t,n,i,s,o,a){let l=this.parts.get(t);if(!l)return;if(n==="vertex"){let g=l.meta.vertices?.find(y=>y.id===i);if(!g)return;let x=new vt;x.setAttribute("position",new wt(g.p.slice(0,3),3));let p=new pi({color:s,size:6+a*3,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1}),m=new Hi(x,p);m.renderOrder=11,this.attach(m,l.group),e.add(m);return}if(n==="face"){let g=l.meta.faces.find(_=>_.id===i),x=l.meshes.find(_=>_.geometry.index);if(!g||!g.triCount||!x)return;let p=x.geometry.getAttribute("position"),m=x.geometry.index,y=new Float32Array(g.triCount*9);for(let _=0;_<g.triCount*3;_++){let E=m.getX(g.triStart*3+_);y[_*3]=p.getX(E),y[_*3+1]=p.getY(E),y[_*3+2]=p.getZ(E)}let b=new vt;b.setAttribute("position",new Ke(y,3));let v=new ht(b,new Ot({color:s,transparent:!0,opacity:o,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Rt,clippingPlanes:this.clip}));v.renderOrder=3,this.attach(v,x),e.add(v);return}let c=l.meta.edges?.find(g=>g.id===i),h=l.lines[0];if(!c||!h)return;let u=h.geometry.getAttribute("position"),d=[];for(let g=c.segStart;g<c.segStart+c.segCount;g++)for(let x of[g*2,g*2+1])d.push(u.getX(x),u.getY(x),u.getZ(x));let f=this.fatLines(d,s,a,!1,!0);this.attach(f,h),e.add(f)}static dotTexture=null;static dot(){if(!r.dotTexture){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.beginPath(),t.arc(32,32,26,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.lineWidth=8,t.strokeStyle="rgba(0,0,0,0.65)",t.stroke(),r.dotTexture=new fs(e)}return r.dotTexture}fatLines(e,t,n,i,s=!1){let o=new ws;o.setPositions(e);let a=new ji({color:t,linewidth:n,depthTest:!1,transparent:!0,dashed:i,dashSize:1.2,gapSize:.9});s&&(a.clippingPlanes=this.clip),a.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(a);let l=new fo(o,a);return i&&l.computeLineDistances(),l.renderOrder=10,l}clearGroup(e){for(let t of[...e.children]){e.remove(t);let n=t;n.geometry?.dispose();let i=n.material;i&&(i instanceof ji&&this.lineMats.delete(i),i.dispose())}}setTags(e){for(let t of this.tagItems)t.el.remove();this.tagItems=(e??[]).map(t=>({el:t.el,at:new T(...t.at)}));for(let t of this.tagItems)this.overlay.appendChild(t.el);this.requestRender()}placeOverlay(){if(!this.overlayItems.length&&!this.tagItems.length&&!this.axisItems.length)return;let e=this.container.clientWidth,t=this.container.clientHeight,n=new T;for(let i of[...this.overlayItems,...this.tagItems,...this.axisItems]){n.copy(i.at).project(this.camera);let s=n.z>1||n.x<-1.2||n.x>1.2||n.y<-1.2||n.y>1.2;i.el.hidden=s,s||(i.el.style.transform=`translate(${(n.x+1)/2*e}px, ${(1-n.y)/2*t}px)`)}}select(e){this.setSelection(e?[e]:[],e)}setSelection(e,t){(t!==this.selectedId||e.length!==1)&&this.highlight.clear(),this.selectedIds=new Set(e.filter(n=>this.parts.has(n))),this.selectedId=t&&this.selectedIds.has(t)?t:null,this.applySelection(),this.requestRender()}get selectionIds(){return[...this.selectedIds]}partAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;if(this.modelHidden){let s=this.pickLayer(e,t);return s?this.standIns.find(o=>o.mesh===s.object)?.part?.meta.partId??null:null}this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();return i?this.partOf(i.object)?.meta.partId??null:null}startBox(e){let t=this.container.getBoundingClientRect(),n=document.createElement("div");n.className="v-box",this.container.appendChild(n),this.box={x:e.clientX-t.left,y:e.clientY-t.top,el:n,id:e.pointerId};let i=this.renderer.domElement;try{i.setPointerCapture(e.pointerId)}catch{}let s=a=>this.drawBox(a.clientX-t.left,a.clientY-t.top),o=a=>{i.removeEventListener("pointermove",s),i.removeEventListener("pointerup",o),i.removeEventListener("pointercancel",o);let l=this.box;if(this.box=null,n.remove(),!l||a.type==="pointercancel")return;let c=a.clientX-t.left,h=a.clientY-t.top;Math.hypot(c-l.x,h-l.y)<4||this.onBox(this.partsInRect(Math.min(l.x,c),Math.min(l.y,h),Math.max(l.x,c),Math.max(l.y,h),c<l.x),a.shiftKey||a.ctrlKey||a.metaKey)};i.addEventListener("pointermove",s),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),this.drawBox(this.box.x,this.box.y)}drawBox(e,t){let n=this.box;n&&(n.el.style.left=`${Math.min(n.x,e)}px`,n.el.style.top=`${Math.min(n.y,t)}px`,n.el.style.width=`${Math.abs(e-n.x)}px`,n.el.style.height=`${Math.abs(t-n.y)}px`,n.el.classList.toggle("cross",e<n.x))}partsInRect(e,t,n,i,s){let o=this.container.clientWidth,a=this.container.clientHeight;this.camera.updateMatrixWorld();let l=new T,c=new Set;for(let[h,u]of this.parts){if(!u.group.visible)continue;let d=!1,f=!0,g=0;for(let x of u.meshes){let p=x.geometry.getAttribute("position");if(!p)continue;x.updateMatrixWorld();let m=Math.max(1,Math.floor(p.count/3e3));for(let y=0;y<p.count;y+=m){l.fromBufferAttribute(p,y).applyMatrix4(x.matrixWorld).project(this.camera);let b=(l.x+1)/2*o,v=(1-l.y)/2*a,_=l.z<=1&&b>=e&&b<=n&&v>=t&&v<=i;if(g++,_?d=!0:f=!1,s&&d||!s&&!f)break}if(s&&d||!s&&!f)break}g&&(s?d:f)&&c.add(h)}if(s)for(let u=0;u<=12;u++)for(let d=0;d<=12;d++){let f=e+(n-e)*u/12,g=t+(i-t)*d/12;this.raycaster.setFromCamera(new me(f/o*2-1,-(g/a)*2+1),this.camera);let x=this.firstHit(),p=x?this.partOf(x.object)?.meta.partId:void 0;p&&c.add(p)}return[...this.parts.keys()].filter(h=>c.has(h))}applySelection(){for(let[e,t]of this.parts)for(let n of t.meshes){let i=n.material;i.emissive?.setHex(this.selectedIds.has(e)?5910016:0);let s=i.userData.baseColor,o=s instanceof ke?s:i.userData.baseColor=i.color.clone();this.animHighlight.has(e)?i.color.copy(o).lerp(r.highlightColor,.65):i.color.copy(o)}}get selection(){return this.selectedId}resize(){let e=this.container.clientWidth,t=this.container.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1);let n=this.renderer.getPixelRatio();this.paint.width=Math.round(e*n),this.paint.height=Math.round(t*n);for(let i of this.lineMats)i.resolution.set(e,t);this.persp.aspect=e/t,this.persp.updateProjectionMatrix(),this.ortho.left=-e/t,this.ortho.right=e/t,this.ortho.updateProjectionMatrix(),this.requestRender()}requestRender(){this.renderQueued||(this.renderQueued=!0,requestAnimationFrame(()=>{this.renderQueued=!1,this.pivot.position.copy(this.controls.target),this.prepareSection(),this.renderer.render(this.scene,this.camera),this.placeOverlay(),this.paintLive(),this.cube?.render()}))}snapshot(){let e=this.selectedId,t=this.selectedIds;this.selectedId=null,this.selectedIds=new Set,this.applySelection(),this.highlight.visible=!1,this.hover.visible=!1,this.marks.visible=!1;let n=this.pivot.visible;this.pivot.visible=!1,this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=document.createElement("canvas");try{this.paintSnapshot(i)}finally{this.selectedId=e,this.selectedIds=t,this.applySelection(),this.highlight.visible=!this.modelHidden,this.hover.visible=!0,this.marks.visible=!0,this.pivot.visible=n,this.requestRender()}return i}paintSnapshot(e){let t=this.renderer.domElement;e.width=t.width,e.height=t.height;let n=e.getContext("2d");if(!n||!e.width||!e.height)return;let i=e.width,s=e.height,o=i*.52,a=s*.44,l=Math.min(o,i-o)/Math.min(a,s-a),c=Math.hypot(Math.max(o,i-o)/l,Math.max(a,s-a)),h=c*l;n.save(),n.translate(o,a),n.scale(1,c/h);let u=n.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,"#272c34"),u.addColorStop(.6,"#1b1e23"),u.addColorStop(1,"#16181c"),n.fillStyle=u,n.fillRect(-o,-a*h/c,i,s*h/c),n.restore(),n.drawImage(t,0,0),this.painter&&this.painter(n,i,s,d=>this.project(d,i,s))}thumbnail(e=360,t=240){let n=this.renderer.domElement;if(!this.parts.size||!n.width||!n.height)return null;let i=this.clip.length>0;i&&(this.clip.length=0,this.caps.visible=!1,this.contour&&(this.contour.visible=!1)),this.renderer.render(this.scene,this.camera),i&&(this.clip.push(this.plane),this.caps.visible=!0,this.contour&&(this.contour.visible=!0),this.requestRender());let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d");if(!o)return null;let a=o.createRadialGradient(e/2,t*.45,0,e/2,t*.45,e*.7);a.addColorStop(0,"#272c34"),a.addColorStop(1,"#1b1e23"),o.fillStyle=a,o.fillRect(0,0,e,t);let l=Math.min(e/n.width,t/n.height),c=n.width*l,h=n.height*l;return o.drawImage(n,0,0,n.width,n.height,(e-c)/2,(t-h)/2,c,h),s.toDataURL("image/jpeg",.82)}setSection(e){e?(this.plane.normal.set(e.normal[0],e.normal[1],e.normal[2]).normalize(),this.plane.constant=e.constant,this.clip.length||this.clip.push(this.plane)):this.clip.length=0,this.syncSection(),this.requestRender()}get section(){return this.clip.length?{normal:this.plane.normal.toArray(),constant:this.plane.constant}:null}extent(e,t){let n=new T(e[0],e[1],e[2]).normalize(),i=1/0,s=-1/0,o=a=>{for(let l of a){let c=l.pos;for(let h=0;h<c.length;h+=3){let u=n.x*c[h]+n.y*c[h+1]+n.z*c[h+2];u<i&&(i=u),u>s&&(s=u)}}};for(let[a,l]of this.parts)(t?!t.includes(a):!l.group.visible)||o(this.worldOf(l));if(!t)for(let a of this.standIns)a.mesh.visible&&o(this.standInWorld(a));return i<=s?[i,s]:null}pickPlane(e){this.planePick=e,this.updateCursor(),e||this.showHover(null)}get pickingPlane(){return!!this.planePick}planeAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();if(!i||i.cut||!i.face||i.faceIndex==null)return null;let s=this.partOf(i.object),o=r.faceOfTriangle(s.meta.faces,i.faceIndex);if(!o)return null;let a=i.face.normal.clone().transformDirection(i.object.matrixWorld),l=a.toArray().map(h=>Math.abs(h)<1e-6?0:Math.abs(Math.abs(h)-1)<1e-6?Math.sign(h):h);a.fromArray(l).normalize();let c=o.center&&o.surface==="PLANE"?new T(...o.center).applyMatrix4(s.group.matrixWorld):i.point;return{partId:s.meta.partId,name:s.meta.name,faceId:o.id,surface:o.surface,normal:a.toArray(),point:c.toArray()}}worldOf(e){return e.world||(e.group.updateMatrixWorld(!0),e.world=r.worldTriangles(e.meshes,e.meshes.find(t=>t.geometry.index))),e.world}standInWorld(e){return e.world||(e.mesh.updateWorldMatrix(!0,!1),e.world=r.worldTriangles([e.mesh])),e.world}static worldTriangles(e,t){let n=new T;return e.map(i=>{let s=i.geometry.getAttribute("position"),o=new Float32Array(s.count*3);for(let l=0;l<s.count;l++)n.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),o[l*3]=n.x,o[l*3+1]=n.y,o[l*3+2]=n.z;let a=i.geometry.index?i.geometry.index.array:Array.from({length:s.count},(l,c)=>c);return{pos:o,idx:a,faces:i===t}})}syncSection(){let e=this.clip.length>0,t=0,n=(i,s)=>{for(let o of i.stencils)o.visible=s,o.renderOrder=Dx+2*t;i.plate.visible=s,i.plate.renderOrder=Dx+2*t+1,s&&t++};for(let[i,s]of this.parts){let o=s.meshes[0]?.material,a=e&&!this.wire&&s.group.visible&&s.meta.solid!==!1&&!this.ghosted.has(i)&&!!o&&!o.userData.baseTransparent;a&&!s.cap&&(s.cap=this.makeCap(s.meshes,o.color)),s.cap&&n(s.cap,a)}for(let i of this.standIns){let s=e&&!this.wire&&i.mesh.visible&&i.part?.meta.solid!==!1&&!(i.part&&this.ownGhost(i.part.meta.partId));s&&!i.cap&&(i.cap=this.makeCap([i.mesh],kE)),i.cap&&n(i.cap,s)}e&&this.placeCaps(),this.contourDirty=!0}makeCap(e,t){let n=[];for(let l of e)for(let c of[!0,!1]){let h=c?Ou:Bu,u=new Ot({side:c?qt:hn,depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:jo,stencilFail:h,stencilZFail:h,stencilZPass:h});u.clippingPlanes=this.clip;let d=new ht(l.geometry,u);d.raycast=()=>{},l.add(d),n.push(d)}let i=new Ot({color:t.clone().multiplyScalar(.72),side:Rt,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,stencilWrite:!0,stencilRef:0,stencilFunc:Fu,stencilFail:Ca,stencilZFail:Ca,stencilZPass:Ca}),s=window.devicePixelRatio||1,o=new T(this.caps.children.length%2?-1:1,7*s,.6*s);i.onBeforeCompile=l=>{l.uniforms.uHatch={value:o},l.fragmentShader=`uniform vec3 uHatch;
`+l.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float hu = (gl_FragCoord.x * uHatch.x + gl_FragCoord.y) * 0.70710678;
        float hd = abs(mod(hu, uHatch.y) - 0.5 * uHatch.y);
        gl_FragColor.rgb *= 1.0 - 0.45 * smoothstep(0.5 * uHatch.y - uHatch.z - 0.6, 0.5 * uHatch.y - uHatch.z + 0.6, hd);`)};let a=new ht(r.plateGeometry,i);return a.raycast=()=>{},a.onAfterRender=l=>l.clearStencil(),this.caps.add(a),{stencils:n,plate:a}}static plateGeometry=new zi(1,1);placeCaps(){let e=this.plane.projectPoint(this.center,new T),t=new Lt().setFromUnitVectors(new T(0,0,1),this.plane.normal),n=this.radius*4;for(let i of this.caps.children)i.position.copy(e),i.quaternion.copy(t),i.scale.set(n,n,1)}clearCaps(){for(let e of[...this.parts.values(),...this.standIns])e.cap&&(r.dropCap(e.cap),e.cap=void 0);this.caps.clear(),this.setContour(null)}static dropCap(e){for(let t of e.stencils)t.removeFromParent(),t.material.dispose();e.plate.removeFromParent(),e.plate.material.dispose()}prepareSection(){this.contourDirty&&(this.contourDirty=!1,this.setContour(this.clip.length?this.computeContour():null))}computeContour(){let e=this.plane.normal,t=this.plane.constant,n=[],i=[],s=(a,l,c,h,u)=>{let d=h/(h-u);n.push(a[l]+(a[c]-a[l])*d,a[l+1]+(a[c+1]-a[l+1])*d,a[l+2]+(a[c+2]-a[l+2])*d)},o=(a,l)=>{for(let c of a){let{pos:h,idx:u}=c,d=null;for(let f=0;f+2<u.length;f+=3){let g=u[f]*3,x=u[f+1]*3,p=u[f+2]*3,m=e.x*h[g]+e.y*h[g+1]+e.z*h[g+2]+t,y=e.x*h[x]+e.y*h[x+1]+e.z*h[x+2]+t,b=e.x*h[p]+e.y*h[p+1]+e.z*h[p+2]+t,v=m>=0,_=y>=0,E=b>=0;if(v===_&&_===E)continue;v!==_&&s(h,g,x,m,y),_!==E&&s(h,x,p,y,b),E!==v&&s(h,p,g,b,m);let S=f/3;l&&c.faces&&!(d&&S>=d.triStart&&S<d.triStart+d.triCount)&&(d=r.faceOfTriangle(l.meta.faces,S)),i.push({part:l,face:l&&c.faces&&d?d.id:-1})}}};for(let[a,l]of this.parts)!l.group.visible||this.ghosted.has(a)||o(this.worldOf(l),l);for(let a of this.standIns)!a.mesh.visible||a.part&&this.ownGhost(a.part.meta.partId)||o(this.standInWorld(a),null);return{flat:n,of:i}}setContour(e){if(this.contour&&(this.scene.remove(this.contour),this.contour.geometry.dispose(),this.lineMats.delete(this.contour.material),this.contour.material.dispose(),this.contour=null),this.contourOf=e?.of??[],!e||!e.flat.length)return;let t=new ws;t.setPositions(e.flat);let n=new ji({color:NE,linewidth:1.6});n.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(n),this.contour=new fo(t,n),this.contour.renderOrder=DE,this.contour.raycast=()=>{},this.scene.add(this.contour)}explodeParts(){return[...this.parts.values()].map(e=>{let t=new je().setFromObject(e.group).translate(e.offset.clone().negate()),n=e.meta.axis,i=Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&Math.hypot(n[0],n[1],n[2])>1e-9?new T(n[0],n[1],n[2]).normalize():null,s=null;if(i){let h=1/0,u=-1/0,d=i.dot(e.offset);for(let f of this.worldOf(e))for(let g=0;g<f.pos.length;g+=3){let x=i.x*f.pos[g]+i.y*f.pos[g+1]+i.z*f.pos[g+2]-d;x<h&&(h=x),x>u&&(u=x)}h<=u&&(s=[h,u])}let o=[],a=h=>{if(!Array.isArray(h)||h.length!==3||!h.every(Number.isFinite))return;let u=Math.hypot(h[0],h[1],h[2]);if(u<1e-9)return;let d=h.map(f=>f/u);o.some(f=>Math.abs(f[0]*d[0]+f[1]*d[1]+f[2]*d[2])>.9995)||o.push(d)},l=e.meta.faces.filter(h=>h.surface==="PLANE"&&h.normal&&h.area),c=Math.max(0,...l.map(h=>h.area));for(let h of e.meta.faces)(h.surface==="CYLINDER"||h.surface==="CONE")&&a(h.axis);for(let h of l)h.area>=PE*c&&a(h.normal);return{id:e.meta.partId,group:e.meta.group??null,role:e.meta.role,min:t.min.toArray(),max:t.max.toArray(),axis:i?i.toArray():null,span:s,dirs:o}})}async explodeRays(e,t,n,i,s={}){let o=performance.now(),a=()=>performance.now()-o>=IE,l=async Z=>(s.progress?.(Z),await new Promise(se=>setTimeout(se,0)),o=performance.now(),!s.signal?.aborted),c=e.flatMap(Z=>{let se=this.parts.get(Z);return se?[{id:Z,p:se,w:this.worldOf(se)}]:[]}),h=0,u=0;for(let Z of c)for(let se of Z.w)h+=se.pos.length/3,u+=se.idx.length;let d=new Float32Array(h*3),f=new Uint32Array(u),g=[],x=[],p=0,m=0;for(let Z of c){g.push(p);let se=m,ue=Z.p.offset;for(let Me of Z.w){for(let Ue=0;Ue<Me.pos.length;Ue+=3)d[p*3+Ue]=Me.pos[Ue]-ue.x,d[p*3+Ue+1]=Me.pos[Ue+1]-ue.y,d[p*3+Ue+2]=Me.pos[Ue+2]-ue.z;for(let Ue=0;Ue<Me.idx.length;Ue++)f[m+Ue]=Me.idx[Ue]+p;p+=Me.pos.length/3,m+=Me.idx.length}x.push({id:Z.id,i0:se,i1:m})}let y=Z=>{let se=0,ue=g.length-1;for(;se<ue;){let Me=se+ue+1>>1;g[Me]<=Z?se=Me:ue=Me-1}return c[se].id},b=t.map(()=>new Map);if(!u)return b;if(!await l(0))return null;let v=f.slice(),_=new vt;_.setAttribute("position",new Ke(d,3)),_.setIndex(new Ke(f,1));let E=new Sh(_),S=x.reduce((Z,se)=>{let ue=(se.i1-se.i0)/3;return Z+(ue?Math.ceil(ue/Math.max(1,Math.ceil(ue/i.samples))):0)},0)||1,A=0,w=(Z,se,ue,Me,Ue,ye)=>{let Oe=Z.get(se);Oe||(Oe=new Map,Z.set(se,Oe));let K=Oe.get(ue);K?(K.dist=Math.min(K.dist,Me),K.touch+=Ue,K.inside+=ye):Oe.set(ue,{dist:Me,touch:Ue,inside:ye})},M=new Set,C=t.map(Z=>new T(Z[0],Z[1],Z[2]).normalize()),I=new _n,N=new T,k=new T,U=new T,F=new T,Q=new T,X=new T;for(let Z of x){let se=(Z.i1-Z.i0)/3;if(!se)continue;let ue=Math.max(1,Math.min(Ix.length,Math.floor(i.samples/se))),Me=Math.max(1,Math.ceil(se/i.samples));for(let Ue=0;Ue<se;Ue+=Me){if(a()&&!await l(A/S))return _.dispose(),null;A++;let ye=Z.i0+Ue*3;N.fromArray(d,v[ye]*3),k.fromArray(d,v[ye+1]*3),U.fromArray(d,v[ye+2]*3),F.subVectors(k,N).cross(Q.subVectors(U,N));let Oe=F.length();if(!(Oe<1e-12)){F.divideScalar(Oe);for(let K=0;K<ue;K++){let[te,we,Ne]=Ix[K];X.set(0,0,0).addScaledVector(N,te).addScaledVector(k,we).addScaledVector(U,Ne).addScaledVector(F,-i.eps);for(let Te=0;Te<C.length;Te++){I.origin.copy(X),I.direction.copy(C[Te]),M.clear();for(let He of E.raycast(I,Rt).sort((B,L)=>B.distance-L.distance)){if(!He.face)continue;let B=y(He.face.a);if(B===Z.id)continue;let L=!M.has(B)&&He.face.normal.dot(C[Te])>0?1:0;M.add(B),w(b[Te],Z.id,B,He.distance,He.distance<i.touch?1:0,L),w(b[n[Te]],B,Z.id,He.distance,0,L)}}}}}}return _.dispose(),b}setOffsets(e,t=null){for(let[n,i]of this.parts){let s=e?.get(n),o=new T(s?.[0]??0,s?.[1]??0,s?.[2]??0);o.equals(i.offset)||(i.offset.copy(o),i.group.position.copy(i.base).add(i.offset),i.group.updateMatrixWorld(!0),i.world=void 0)}this.legs=e?t:null,this.follow(),this.updateExtent(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender()}setTrails(e){this.showTrails=e,this.syncTrails(),this.requestRender()}syncTrails(){if(this.clearGroup(this.trails),!this.showTrails)return;let e=[],t=new T;for(let[o,a]of this.parts){let l=this.legs?.get(o),c=l?new T(l[0],l[1],l[2]):a.offset;!a.group.visible||c.length()<this.radius*.001||(new je().setFromObject(a.group).getCenter(t),e.push(t.x-c.x,t.y-c.y,t.z-c.z,t.x,t.y,t.z))}if(!e.length)return;let n=new ws;n.setPositions(e);let i=new ji({color:9279395,linewidth:1.2,transparent:!0,opacity:.85,dashed:!0,dashSize:this.radius/50,gapSize:this.radius/70});i.clippingPlanes=this.clip,i.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(i);let s=new fo(n,i);s.computeLineDistances(),s.raycast=()=>{},this.trails.add(s)}static highlightColor=new ke(kf);setPoses(e){let t=new T,n=new Lt,i=new T,s=!1;for(let o of this.parts.values()){let a=e?.get(o.meta.partId)??null;!a&&!o.pose||a&&o.pose&&a.equals(o.pose)||(o.pose=a?a.clone():void 0,a?a.decompose(t,n,i):(t.set(0,0,0),n.identity()),o.group.position.copy(o.base).add(t).add(o.offset),o.group.quaternion.copy(n),o.group.updateMatrixWorld(!0),o.world=void 0,s=!0)}s&&(this.follow(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender())}setAnimState(e){let t=(i,s)=>i.size===s.size&&[...i].every(o=>s.has(o)),n=e??{hidden:new Set,ghost:new Set,highlight:new Set};t(n.hidden,this.animHidden)&&t(n.ghost,this.animGhost)&&t(n.highlight,this.animHighlight)||(this.animHidden=new Set(n.hidden),this.animGhost=new Set(n.ghost),this.animHighlight=new Set(n.highlight),this.applyVisibility(),this.applyDisplay(),this.applySelection(),this.requestRender())}setCamera(e,t){this.anim?.stop();let n=e.clone().sub(t),i=n.length();this.placeAt(t,i>1e-9?n.divideScalar(i):new T(0,-1,0),i),this.controls.update(),this.fitClip(),this.requestRender()}setPainter(e){this.painter=e,this.requestRender()}project(e,t,n){let i=e.clone().project(this.camera);return i.z>1?null:{x:(i.x+1)/2*t,y:(1-i.y)/2*n}}paintLive(){let e=this.paint.getContext("2d");e&&(e.clearRect(0,0,this.paint.width,this.paint.height),this.painter&&this.painter(e,this.paint.width,this.paint.height,t=>this.project(t,this.paint.width,this.paint.height)))}restPoint(e,t){let n=t.clone().sub(e.offset);return e.pose?n.applyMatrix4(e.pose.clone().invert()):n}setModelHidden(e){this.modelHidden!==e&&(this.modelHidden=e,this.highlight.visible=!e,this.applyVisibility(),this.requestRender())}addLayer(e){this.scene.add(e),this.requestRender()}removeLayer(e){this.scene.remove(e),this.requestRender()}get clipPlanes(){return this.clip}setStandIns(e){for(let t of this.standIns)t.cap&&r.dropCap(t.cap);this.standIns=(e??[]).map(t=>({mesh:t.mesh,name:t.name,lines:t.lines??[]})),this.linkStandIns(),this.updateExtent(),this.applyVisibility(),this.fitClip(),this.requestRender()}standInsMoved(){for(let e of this.standIns)e.world=void 0;this.contourDirty=!0,this.requestRender()}linkStandIns(){let e=new Map;for(let t of this.parts.values()){let n=e.get(t.meta.name);n?n.push(t):e.set(t.meta.name,[t])}for(let t of this.standIns)t.part=e.get(t.name)?.shift()}pickLayer(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.standIns.filter(o=>o.mesh.visible),s=o=>!!o.part&&this.ownGhost(o.part.meta.partId);return this.visibleHit(i.filter(o=>!s(o)).map(o=>o.mesh))??this.visibleHit(i.filter(s).map(o=>o.mesh))??null}pickObjects(e,t,n){let i=this.renderer.domElement.getBoundingClientRect();return!i.width||!i.height?null:(this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.camera),this.raycaster.intersectObjects(n,!0).find(s=>!this.clipped(s.point))??null)}resizeTo(e,t){this.container.style.width=`${e}px`,this.container.style.height=`${t}px`,this.resize()}partPose(e){let t=this.parts.get(e);return t?{center:new je().setFromObject(t.group).getCenter(new T).toArray().map(i=>+i.toFixed(3)),quaternion:t.group.quaternion.toArray().map(i=>+i.toFixed(4))}:null}animViewState(){return{hidden:[...this.animHidden],ghost:[...this.animGhost],highlight:[...this.animHighlight],modelHidden:this.modelHidden,painter:!!this.painter}}explodeState(){let e={};for(let[n,i]of this.parts)i.offset.lengthSq()>0&&(e[n]=i.offset.toArray().map(s=>+s.toFixed(4)));let t=this.trails.children[0];return{offsets:e,trails:t?t.geometry.getAttribute("instanceStart").count:0,radius:this.radius}}facesOf(e){return this.parts.get(e)?.meta.faces??[]}edgesOf(e){let t=this.parts.get(e),n=t?.lines[0];if(!t||!n)return[];let i=n.geometry.getAttribute("position"),s=this.renderer.domElement.getBoundingClientRect();return this.camera.updateMatrixWorld(),n.updateMatrixWorld(),(t.meta.edges??[]).map(o=>{let a=o.segStart+Math.floor(o.segCount/2),l=new T().fromBufferAttribute(i,a*2).applyMatrix4(n.matrixWorld),c=new T().fromBufferAttribute(i,a*2+1).applyMatrix4(n.matrixWorld),h=l.clone().lerp(c,.5),u=h.clone().project(this.camera);return{id:o.id,curve:o.curve,length:o.length,mid:h.toArray(),screen:{x:s.left+(u.x+1)/2*s.width,y:s.top+(1-u.y)/2*s.height}}})}verticesOf(e){return(this.parts.get(e)?.meta.vertices??[]).map(t=>({id:t.id,p:t.p,screen:this.screenAt(t.p)}))}partLook(e){let t=this.parts.get(e)?.meshes[0]?.material;return t?{opacity:t.opacity,depthWrite:t.depthWrite}:null}viewState(){let e=this.camera.position.clone().sub(this.controls.target),t=this.controls.mouseButtons;return{target:this.controls.target.toArray(),dir:e.clone().normalize().toArray(),dist:this.viewDist(),near:this.camera.near,far:this.camera.far,zoomToCursor:this.controls.zoomToCursor,animating:!!this.anim,projection:this.projection,navigation:this.nav,zoomSpeed:this.controls.zoomSpeed,buttons:[t.LEFT,t.MIDDLE,t.RIGHT]}}axesState(){return{on:this.showAxes,objects:this.axes.children.length,labels:this.axisItems.filter(e=>!e.el.hidden).map(e=>e.el.textContent),len:this.axisItems[0]?this.axisItems[0].at.x/1.08:0}}sectionState(){this.prepareSection();let e=[...this.parts.values()].filter(i=>i.cap?.plate.visible).map(i=>i.meta.partId),t=[...this.parts.values()].every(i=>i.meshes.every(s=>s.material.clippingPlanes===this.clip)),n=this.contour?.geometry.boundingBox;return{plane:this.section,capped:e,contour:this.contourOf.length,contourBox:n?[n.min.toArray(),n.max.toArray()]:null,clipped:t,picking:!!this.planePick}}layerState(){return this.prepareSection(),this.standIns.map(e=>({name:e.name,partId:e.part?.meta.partId??null,visible:e.mesh.visible,opacity:e.mesh.material.opacity,capped:!!e.cap?.plate.visible,edges:e.lines.some(t=>t.visible)}))}pixels(e,t,n=6){this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=this.renderer.domElement,s=i.getBoundingClientRect(),o=document.createElement("canvas");o.width=i.width,o.height=i.height;let a=o.getContext("2d");a.drawImage(i,0,0);let l=i.width/s.width,c=Math.round((e-s.left)*l),h=Math.round((t-s.top)*l),u=Math.round(n*l),d=a.getImageData(c-u,h-u,2*u+1,2*u+1).data,f=255,g=0,x=0,p=[0,0,0],m=d.length/4;for(let y=0;y<d.length;y+=4){let b=.299*d[y]+.587*d[y+1]+.114*d[y+2];f=Math.min(f,b),g=Math.max(g,b),x+=b,p[0]+=d[y]/m,p[1]+=d[y+1]/m,p[2]+=d[y+2]/m}return this.requestRender(),{mean:x/m,span:g-f,rgb:p.map(Math.round)}}cubeScreen(e){return this.cube?this.cube.screenOf(e):null}screenAt(e){this.camera.updateMatrixWorld();let t=new T(...e).project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height}}partSize(e){let t=this.parts.get(e);if(!t)return null;let n=new je().setFromObject(t.group).getSize(new T);return[+n.x.toFixed(3),+n.y.toFixed(3),+n.z.toFixed(3)]}screenOf(e,t){let n=this.facesOf(e).find(o=>o.id===t);this.camera.updateMatrixWorld();let i=new T(...n.center).applyMatrix4(this.parts.get(e).group.matrixWorld).project(this.camera),s=this.renderer.domElement.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}};var Nx=`
<section id="viewer" aria-label="3D view">
  <div id="viewer-msg"></div>

  <div id="viewer-busy" class="vbusy" hidden>
    <div class="float vb-card" role="status" aria-live="polite">
      <div class="vb-hd"><span class="spin"><i data-icon="spin" data-size="16" data-stroke="2.4"></i></span><b id="viewer-busy-title"></b><span class="grow"></span><span id="viewer-busy-time" class="c3 small"></span></div>
      <div id="viewer-busy-detail" class="vb-sub"></div>
      <div id="viewer-busy-bar" class="vb-bar indet"><div id="viewer-busy-fill"></div></div>
      <div class="sc-actions"><button id="btn-busy-cancel" class="btn sm" title="Cancel the preparation and close the tool (Escape)">Cancel</button></div>
    </div>
  </div>

  <div id="tree" class="tree" aria-label="Structure tree"></div>
  <div id="vtop" class="vtop">
    <span id="tree-space" class="treespace"></span>
    <span class="grow"></span>
    <div id="dock" class="float dock" role="toolbar" aria-label="Tools">
      <button id="btn-measure" aria-pressed="false" disabled title="Measure needs the exact geometry service, which the Rust app does not host yet"><i data-icon="ruler"></i><span class="lbl">Measure</span></button>
      <button id="btn-section" aria-pressed="false" title="Section: cut the model open at a plane (normal to X, Y, Z or parallel to a face)"><i data-icon="section"></i><span class="lbl">Section</span></button>
      <button id="btn-explode" aria-pressed="false" title="Explode: pull the parts apart for display, standard parts along their axis"><i data-icon="explode"></i><span class="lbl">Explode</span></button>
      <span class="vsep"></span>
      <button id="btn-mark" title="Mark up the viewer image and send it to the agent"><i data-icon="camera"></i><span class="lbl">Mark up</span></button>
    </div>
    <span class="grow"></span>
    <span class="cubespace"></span>
  </div>

  <div id="cube" class="cube">
    <div id="cube-view" class="cube-view" role="img" aria-label="View cube" title="Click a side, edge or corner: view from there. Drag to rotate the view."></div>
    <div class="vbtns">
      <button data-view="fit" aria-label="Fit all" title="Fit all"><i data-icon="fit"></i></button>
      <button data-view="iso" aria-label="Default view" title="Default view (isometric)"><i data-icon="home"></i></button>
      <button id="btn-axes" aria-pressed="false" aria-label="Origin and axes" title="Origin and axes: X red, Y green, Z blue"><i data-icon="axes"></i></button>
      <button id="btn-display" aria-haspopup="menu" aria-expanded="false" aria-label="Display" title="Display: edges, wireframe, transparent, origin and axes, and views"><i data-icon="layers"></i></button>
    </div>
  </div>

  <div id="cards" class="cards">
    <div id="explode-card" class="float excard" hidden>
      <div class="mc-hd"><span class="mc-ico"><i data-icon="explode" data-size="16"></i></span><b>Exploded view</b><span class="grow"></span>
        <button id="btn-explode-close" class="ibtn s" aria-label="Close exploded view" title="Close exploded view (puts the model back together)"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
      <div class="sx-pos">
        <label for="explode-range">Distance</label>
        <input id="explode-range" type="range" min="0" max="100" step="1" aria-label="Explosion distance in percent">
        <span id="explode-value" class="ex-val"></span>
      </div>
      <div class="ex-steps">
        <button id="btn-explode-back" class="ibtn s" aria-label="Step back" title="One step back (assemble)"><i data-icon="stepback" data-size="15"></i></button>
        <button id="btn-explode-assemble" class="ibtn s ex-rev" aria-label="Play assembly" title="Play the assembly step by step"><i data-icon="play" data-size="15"></i></button>
        <button id="btn-explode-play" class="ibtn s" aria-label="Play disassembly" title="Play the disassembly step by step"><i data-icon="play" data-size="15"></i></button>
        <button id="btn-explode-next" class="ibtn s" aria-label="Step forward" title="One step forward (disassemble)"><i data-icon="stepfwd" data-size="15"></i></button>
        <span id="explode-step" class="ex-step"></span>
        <select id="explode-speed" class="ex-speed" aria-label="Playback speed" title="Playback speed"><option value="0.25">0.25\xD7</option><option value="0.5">0.5\xD7</option><option value="1" selected>1\xD7</option><option value="2">2\xD7</option></select>
        <button id="btn-explode-agent" class="ibtn s" aria-label="Send the order to the agent" title="Add the disassembly order to the agent's input"><i data-icon="send" data-size="15"></i></button>
      </div>
      <div id="explode-names" class="ex-names" hidden></div>
      <div id="explode-hint" class="mc-hint" hidden></div>
      <div class="sc-actions">
        <button id="btn-explode-trails" class="btn sm" aria-pressed="true" title="Show dashed paths from the assembled position to the current position"><i data-icon="line" data-size="14" data-stroke="1.9"></i>Paths</button>
        <button id="btn-explode-fit" class="btn sm" title="Fit the exploded model into the view"><i data-icon="fit" data-size="14" data-stroke="1.9"></i>Fit</button>
      </div>
    </div>

    <div id="section-card" class="float sectcard" hidden>
      <div class="mc-hd"><span class="mc-ico"><i data-icon="section" data-size="16"></i></span><b>Section</b><span class="grow"></span>
        <button id="btn-section-close" class="ibtn s" aria-label="Remove section" title="Remove section"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
      <div id="section-axes" class="seg" role="radiogroup" aria-label="Section plane">
        <button data-axis="x" role="radio" aria-checked="true" title="Plane normal to the X axis">X</button>
        <button data-axis="y" role="radio" aria-checked="false" title="Plane normal to the Y axis">Y</button>
        <button data-axis="z" role="radio" aria-checked="false" title="Plane normal to the Z axis">Z</button>
        <button data-axis="face" role="radio" aria-checked="false" title="Parallel to a planar face: then click the face in the model"><i data-icon="target" data-size="13" data-stroke="2"></i>Face</button>
      </div>
      <div class="sx-pos">
        <label id="section-label" for="section-value">X =</label>
        <input id="section-range" type="range" aria-label="Position of the section plane">
        <span class="sx-val"><input id="section-value" type="text" inputmode="decimal" spellcheck="false" autocomplete="off" aria-label="Position of the section plane" title="Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm"><span id="section-unit" class="c3">mm</span></span>
      </div>
      <div id="section-hint" class="mc-hint"></div>
      <div class="sc-actions">
        <button id="btn-section-flip" class="btn sm" title="Cut away the other side"><i data-icon="flip" data-size="14" data-stroke="1.9"></i>Flip side</button>
        <button id="btn-section-look" class="btn sm" title="Look straight at the cut face"><i data-icon="eye" data-size="14" data-stroke="1.9"></i>Look at section</button>
      </div>
    </div>
  </div>

  <div id="markup" class="markup" hidden>
    <canvas id="mark-canvas" aria-label="Canvas"></canvas>
    <div class="mk-frame"></div>
    <input id="mark-text" class="mk-text" type="text" spellcheck="false" autocomplete="off" aria-label="Markup text" hidden>
    <div id="mark-tools" class="float dock mk-tools" role="toolbar" aria-label="Markup">
      <span class="mk-title"><i data-icon="camera" data-size="15"></i><b>Markup</b></span><span class="vsep"></span>
      <button data-tool="select" aria-pressed="false" aria-label="Select" title="Select: click a shape and drag it. Corners scale (Shift: keep aspect ratio), the dot on top rotates (Shift: 15\xB0 steps), Del deletes, double-click edits text"><i data-icon="pointer"></i></button>
      <button data-tool="pen" aria-pressed="true" aria-label="Pen" title="Pen: draw freely"><i data-icon="pen"></i></button>
      <button data-tool="line" aria-pressed="false" aria-label="Line" title="Line: drag from start to end (with Shift: in 15\xB0 steps)"><i data-icon="line"></i></button>
      <button data-tool="arrow" aria-pressed="false" aria-label="Arrow" title="Arrow: drag from start to tip (with Shift: in 15\xB0 steps)"><i data-icon="arrow"></i></button>
      <button data-tool="rect" aria-pressed="false" aria-label="Rectangle" title="Rectangle (with Shift: square)"><i data-icon="square"></i></button>
      <button data-tool="ellipse" aria-pressed="false" aria-label="Circle" title="Circle or ellipse (with Shift: circle)"><i data-icon="circle"></i></button>
      <button data-tool="text" aria-pressed="false" aria-label="Text" title="Text: click the spot, type, Enter. Click a text to edit it"><i data-icon="text"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-color" class="mk-colorbtn" aria-haspopup="menu" aria-expanded="false" aria-label="Color" title="Color (also applies to the selected shape)"><span id="mark-color-sw" class="swatch"></span><i data-icon="down" data-size="12" data-stroke="2"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-undo" aria-label="Undo" title="Undo (Ctrl Z), redo with Ctrl Y" disabled><i data-icon="undo"></i></button>
      <button id="btn-mark-delete" aria-label="Delete" title="Delete the selected shape (Del)" disabled><i data-icon="trash"></i></button>
      <span class="vsep"></span>
      <button id="btn-mark-grid" aria-pressed="false" title="Turn the grid on and off. It is part of the image, lines, arrows and shapes snap to it (Alt while dragging: free)"><i data-icon="grid"></i><span class="lbl">Grid</span></button>
      <button id="btn-mark-blank" aria-pressed="false" title="Draw on a blank canvas instead of the viewer image"><i data-icon="image"></i><span class="lbl">Blank canvas</span></button>
    </div>
    <div id="mark-hint" class="float mk-hint"></div>
    <div class="mk-actions">
      <button id="btn-mark-cancel" class="btn" title="Discard the drawing (Escape)">Cancel</button>
      <button id="btn-mark-send" class="btn primary" title="Save as PNG in .soma/feedback/ and add its path to the agent's input"><i data-icon="send" data-size="15" data-stroke="2"></i>Send to agent</button>
    </div>
  </div>
</section>

<div id="menu-display" class="menu" role="menu" hidden>
  <div class="mh">DISPLAY</div>
  <button class="mi keep" role="menuitemcheckbox" data-display="edges" aria-checked="true"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Edges</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="wire" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Wireframe</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="ghost" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Transparent</span></button>
  <button class="mi keep" role="menuitemcheckbox" data-display="axes" aria-checked="false"><span class="chk"><i data-icon="check" data-size="15" data-stroke="2.2"></i></span><span>Origin and axes</span></button>
  <div class="msep"></div>
  <div class="mh">VIEW</div>
  <div class="chips views">
    <button class="chip" data-view="front">Front</button><button class="chip" data-view="back">Back</button><button class="chip" data-view="left">Left</button>
    <button class="chip" data-view="right">Right</button><button class="chip" data-view="top">Top</button><button class="chip" data-view="bottom">Bottom</button>
  </div>
  <div class="mnote">Double-click the model to set the pivot. The mouse wheel zooms to the mouse position, the right mouse button pans. \u201CFit\u201D next to the cube resets.</div>
</div>

<div id="menu-mark-color" class="menu" role="menu" aria-label="Markup color" hidden>
  <div class="mh">COLOR</div>
  <div class="mk-palette">
    <button data-color="orange" aria-pressed="true" aria-label="Orange" title="Orange" style="--c:var(--mk-orange)"></button>
    <button data-color="red" aria-pressed="false" aria-label="Red" title="Red" style="--c:var(--mk-red)"></button>
    <button data-color="pink" aria-pressed="false" aria-label="Pink" title="Pink" style="--c:var(--mk-pink)"></button>
    <button data-color="violet" aria-pressed="false" aria-label="Violet" title="Violet" style="--c:var(--mk-violet)"></button>
    <button data-color="blue" aria-pressed="false" aria-label="Blue" title="Blue" style="--c:var(--mk-blue)"></button>
    <button data-color="cyan" aria-pressed="false" aria-label="Cyan" title="Cyan" style="--c:var(--mk-cyan)"></button>
    <button data-color="green" aria-pressed="false" aria-label="Green" title="Green" style="--c:var(--mk-green)"></button>
    <button data-color="yellow" aria-pressed="false" aria-label="Yellow" title="Yellow" style="--c:var(--mk-yellow)"></button>
    <button data-color="white" aria-pressed="false" aria-label="White" title="White" style="--c:var(--mk-white)"></button>
    <button data-color="black" aria-pressed="false" aria-label="Black" title="Black" style="--c:var(--mk-black)"></button>
  </div>
  <div class="msep"></div>
  <label class="mi keep mk-custom" title="Choose any color in the color dialog"><input id="mark-color-custom" type="color" value="#f29a38"><span>Custom color \u2026</span></label>
  <div class="mnote">If a shape is selected, it gets the color right away.</div>
</div>

<div id="toast" role="status" hidden></div>
`;var FE={PLANE:"plane",CYLINDER:"cylinder",CONE:"cone",SPHERE:"sphere",TORUS:"torus",BSPLINE:"freeform",BEZIER:"freeform",REVOLUTION:"revolved",EXTRUSION:"extruded",OFFSET:"offset",OTHER:"other",LINE:"line",CIRCLE:"circle",ELLIPSE:"ellipse",HYPERBOLA:"hyperbola",PARABOLA:"parabola",VERTEX:"point"},kx={face:"Face",edge:"Edge",vertex:"Point"},Uf=(r,e=!1)=>r.kind==="vertex"?e?"point":"Point":e?`${kx[r.kind].toLowerCase()} (${Ux(r.type)})`:`${kx[r.kind]} \xB7 ${Ux(r.type)}`,Po=2,Ji="mm",Ah=(r,e)=>r.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),Rh=r=>Ji==="in"?Ah(r/kt,Da(Po)):Ah(r,Po),HE=r=>r.map((e,t)=>`${"XYZ"[t]} ${Bf(Rh(Math.abs(e)<5e-4?0:e))}`).join(" \xB7 "),Ux=r=>FE[r]??r.toLowerCase(),qn=r=>`${Rh(r)} ${Ji}`,Ox=r=>Ji==="in"?`${Ah(r/kt**2,Da(Po))} in\xB2`:`${Ah(r,Po)} mm\xB2`,Bx=r=>`${r.toLocaleString("en-US",{maximumFractionDigits:1})}\xB0`,Bf=r=>r.replace(/^-/,"\u2212"),Rs=r=>(Math.abs(r)<5e-4?0:r).toFixed(3),Ka=r=>`${Rs(r)} mm${Ji==="in"?` (${(r/kt).toFixed(4)} in)`:""}`,zE=r=>`${Rs(r)} mm\xB2${Ji==="in"?` (${(r/kt**2).toFixed(4)} in\xB2)`:""}`,VE=r=>`${ar(r.map(e=>+e.toFixed(3)))}${Ji==="in"?` mm = ${ar(r.map(e=>+(e/kt).toFixed(4)))} in`:""}`,ar=r=>`(${r.map(e=>+(Math.abs(e)<5e-7?0:e).toFixed(4)).join(", ")})`;function Of(r){let e=Math.hypot(r[0],r[1],r[2])||1;for(let t=0;t<3;t++)if(Math.abs(Math.abs(r[t])/e-1)<1e-6)return`${r[t]>0?"+":"\u2212"}${"XYZ"[t]}`;return`(${r.map(t=>Bf((t/e).toLocaleString("en-US",{maximumFractionDigits:3}))).join(" \xB7 ")})`}var GE=(r,e)=>[(r[0]+e[0])/2,(r[1]+e[1])/2,(r[2]+e[2])/2],Fx=(r,e)=>Math.hypot(r[0]-e[0],r[1]-e[1],r[2]-e[2])<.001,Ch=class{constructor(e,t){this.ui=e;this.deps=t;e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.again.addEventListener("click",()=>this.reset()),e.agent.addEventListener("click",()=>{let n=this.agentText();n&&t.insert(n)}),t.viewer.onMeasurePick=n=>void this.pick(n),t.viewer.onMeasureCut=()=>{this.note="The section face itself cannot be measured. Click near its edge to pick the face that was cut.",this.render()},window.addEventListener("keydown",n=>{!this.active||n.key!=="Escape"||n.defaultPrevented||n.target?.closest?.("#terminals, #code-view, input, textarea, .menu")||(n.preventDefault(),this.a?this.reset():this.setActive(!1))}),this.render()}active=!1;a=null;b=null;result=null;error="";busy=!1;seq=0;warm=!1;note="";prep=null;prepSeq=0;phase="";prepT0=0;prepTick;get isActive(){return this.active}setDecimals(e){e!==Po&&(Po=e,this.render(),this.result&&this.drawMarks())}setUnits(e){e!==Ji&&(Ji=e,this.render(),this.result&&this.drawMarks())}setActive(e){this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.viewerEl.classList.toggle("measuring",e),this.deps.viewer.setMode(e?"measure":"select"),this.clear(),e?this.prepare():this.endPrepare(),this.render()}reset(){this.clear(),this.active&&this.prepare(),this.render()}prepare(){let e=this.deps.build();if(this.endPrepare(),!e){let s=this.deps.noGeometry?.();s&&(this.error=s);return}let t=this.prepSeq,n=this.deps.source(),i=this.deps.viewer.partList().length;this.prepT0=performance.now(),this.prepTick=setInterval(()=>{let s=this.ui.body.querySelector(".mc-load-time");s&&(s.textContent=this.prepSeconds())},1e3),this.phase="Starting the measuring service \u2026",this.prep=(async()=>{let s=await window.soma.measure.start().catch(o=>({ok:!1,error:String(o),stale:!1}));if(t===this.prepSeq&&!(s.ok&&(this.phase=`Loading geometry (${i} ${i===1?"part":"parts"}) \u2026`,this.render(),s=await window.soma.measure.prepare(n,e).catch(o=>({ok:!1,error:String(o),stale:!1})),t!==this.prepSeq))){if(s.rebuilt){this.endPrepare(),this.render(),this.deps.reload();return}s.ok?this.warm=!0:!s.stale&&!this.a&&(this.error=s.error??"The measuring service could not be prepared."),this.endPrepare(),this.render()}})()}endPrepare(){this.prepSeq++,this.prep=null,this.phase="",clearInterval(this.prepTick)}clear(){this.a=this.b=null,this.result=null,this.error="",this.busy=!1,this.seq++,this.deps.viewer.setMeasureMarks(null)}async pick(e){if(this.note="",!e){this.a?this.reset():this.render();return}let t=this.a&&!this.b&&this.a.partId===e.partId&&this.a.kind===e.kind&&this.a.id===e.id;!this.a||this.b||t?(this.a=e,this.b=null):this.b=e,this.result=null,this.error="",this.deps.viewer.setMeasureMarks({entities:this.entities(),points:[],lines:[]}),await this.query()}entities(){return[this.a,this.b].filter(e=>!!e).map(e=>({partId:e.partId,kind:e.kind,id:e.id}))}async query(){let e=this.deps.build();if(!e){this.error=this.deps.noGeometry?.()??"This version has no geometry to measure. Building it again helps.",this.render();return}let t=++this.seq;if(this.busy=!0,this.render(),this.prep&&(await this.prep,t!==this.seq))return;let n=s=>({part:s.partId,kind:s.kind,id:s.id,point:s.point,check:s.size??void 0}),i;try{i=await window.soma.measure.query(this.deps.source(),{build:e,a:n(this.a),...this.b?{b:n(this.b)}:{}})}catch(s){i={ok:!1,error:s instanceof Error?s.message:String(s)}}t===this.seq&&(this.busy=!1,this.warm=!0,i.ok&&i.result?(this.result=i.result,this.drawMarks()):i.rebuilt?(this.a=this.b=null,this.deps.viewer.setMeasureMarks(null),this.note="The model was rebuilt outside the app (for example by the agent). The new version is loaded now, please click again.",this.deps.reload()):(this.error=i.error??"The measurement failed.",i.stale&&(this.a=this.b=null,this.deps.viewer.setMeasureMarks(null))),this.render())}primary(e){let t=e.pair;if(!t)return null;if(t.planes)return{label:"Distance between planes",span:t.planes};let n=e.a.type==="CIRCLE"&&e.b?.type==="CIRCLE";return t.axes?{label:n?"Distance between centers":"Distance between axes",span:t.axes}:t.toPlane?{label:"Distance to plane",span:t.toPlane}:t.toAxis?{label:"Distance to axis",span:t.toAxis}:t.toLine?{label:"Distance to line",span:t.toLine}:e.a.kind==="vertex"&&e.b?.kind==="vertex"&&t.points?{label:"Distance between points",span:t.points}:{label:"Shortest distance",span:t.min}}headline(e){return e.kind==="vertex"?e.point?HE(e.point):null:e.radius!=null&&(e.type==="CYLINDER"||e.type==="CIRCLE"||e.type==="SPHERE")?`\xD8 ${qn(2*e.radius)}`:e.kind==="edge"&&e.length!=null?qn(e.length):e.area!=null?Ox(e.area):null}drawMarks(){let e=this.result,t=[e.a.point,e.b?.point].filter(o=>!!o),n=[],i,s=this.primary(e);if(s){n.push({a:s.span.p1,b:s.span.p2,primary:!0}),i={at:GE(s.span.p1,s.span.p2),text:qn(s.span.value)};let o=e.pair?.points;o&&!(Fx(o.p1,s.span.p1)&&Fx(o.p2,s.span.p2))&&n.push({a:o.p1,b:o.p2})}else{let o=this.headline(e.a),a=e.a.type==="CIRCLE"&&e.a.center?e.a.center:e.a.point??this.a?.point;o&&a&&(i={at:a,text:o})}this.deps.viewer.setMeasureMarks({entities:this.entities(),points:t,lines:n,label:i})}render(){let{card:e,body:t,again:n,agent:i}=this.ui;if(e.hidden=!this.active,!this.active)return;let s=[],o=a=>ee("div",{className:"mc-hint",textContent:a});if(this.phase&&s.push(this.loadingRow()),this.error&&!this.busy)s.push(ee("div",{className:"mc-err",textContent:this.error}));else if(!this.a)s.push(o("Click a point, an edge or a face. A second click measures distance and angle to the first."));else if(this.busy)s.push(o(this.phase?"Measuring as soon as the geometry is loaded.":this.warm?"Measuring \u2026":"Measuring \u2026 The first time, the measuring service starts, which takes a few seconds."));else if(this.result&&!this.result.b)s.push(...this.entityRows(this.result.a,!0)),s.push(o("Click a second element for distance and angle."));else if(this.result?.b&&this.result.pair){let a=this.result,l=this.result.pair,c=this.primary(a);if(s.push(ee("div",{className:"mc-main"},ee("span",{textContent:c.label}),ee("b",{textContent:qn(c.span.value)}))),c.span!==l.min&&Math.abs(c.span.value-l.min.value)>5e-4&&s.push(this.row("Shortest distance",qn(l.min.value))),l.points){c.span!==l.points&&s.push(this.row("Point to point",qn(l.points.value)));let h=l.points.delta??[0,0,0];s.push(ee("div",{className:"mc-sub",textContent:h.map((u,d)=>`\u0394${"XYZ"[d]} ${Bf(Rh(u))}`).join(" \xB7 ")}))}l.angle!=null&&s.push(this.row("Angle",l.angle<1e-6?"0\xB0 (parallel)":Bx(l.angle))),s.push(ee("div",{className:"mc-sep"})),s.push(this.entityLine("A",a.a),this.entityLine("B",a.b))}this.note&&s.push(ee("div",{className:"mc-hint warn",textContent:this.note})),t.replaceChildren(...s),n.disabled=!this.a,i.disabled=!this.result}loadingRow(){return ee("div",{className:"mc-load"},ee("div",{className:"mc-load-hd"},ee("span",{className:"spin"},Et("spin",14,2.4)),ee("span",{className:"grow",textContent:this.phase}),ee("span",{className:"c3 mc-load-time",textContent:this.prepSeconds()})),ee("div",{className:"vb-bar indet"},ee("div")))}prepSeconds(){let e=Math.round((performance.now()-this.prepT0)/1e3);return e?`${e} s`:""}row(e,t){return ee("div",{className:"mc-row"},ee("span",{textContent:e}),ee("span",{className:"v",textContent:t}))}entityLine(e,t){let n=this.headline(t);return ee("div",{className:"mc-ent"},ee("b",{textContent:e}),ee("span",{textContent:`${Uf(t,!0)} \xB7 ${t.name??t.part}${n?` \xB7 ${n}`:""}`}))}entityRows(e,t){let n=[ee("div",{className:"mc-title"},ee("b",{textContent:Uf(e)}),ee("span",{className:"c2",textContent:e.name??e.part}))];e.kind==="vertex"&&e.point&&e.point.forEach((s,o)=>n.push(this.row("XYZ"[o],qn(Math.abs(s)<5e-4?0:s).replace(/^-/,"\u2212")))),e.radius!=null&&n.push(this.row("Diameter",`\xD8 ${qn(2*e.radius)}`),this.row("Radius",qn(e.radius))),e.majorRadius!=null&&e.minorRadius!=null&&n.push(this.row("Radii",`${qn(e.majorRadius)} \xB7 ${qn(e.minorRadius)}`)),e.semiAngle!=null&&n.push(this.row("Half angle",Bx(Math.abs(e.semiAngle)))),e.axis&&n.push(this.row("Axis",Of(e.axis.dir))),e.normal&&n.push(this.row("Normal",Of(e.normal))),e.dir&&n.push(this.row("Direction",Of(e.dir))),e.kind==="edge"&&e.length!=null&&n.push(this.row(e.type==="CIRCLE"&&e.closed===!1?"Arc length":"Length",qn(e.length))),e.area!=null&&n.push(this.row("Area",Ox(e.area)));let i=t?this.deps.part(e.part)?.bbox:void 0;if(i){let s=[0,1,2].map(o=>i[1][o]-i[0][o]);n.push(ee("div",{className:"mc-sep"}),this.row("Part (X \xD7 Y \xD7 Z)",s.map(o=>Rh(o)).join(" \xD7 ")+` ${Ji}`))}return n}agentText(){let e=this.result;if(!e)return null;let t=a=>`part "${a.name??a.part}" ${Uf(a,!0)}`,n=a=>{let l=[];return a.kind==="vertex"&&a.point?[`position ${VE(a.point)}`]:(a.radius!=null&&l.push(`diameter ${Ka(2*a.radius)}`),a.axis&&l.push(`axis ${ar(a.axis.dir)} through ${ar(a.axis.point)}`),a.normal&&l.push(`normal ${ar(a.normal)}`),a.dir&&l.push(`direction ${ar(a.dir)}`),a.kind==="edge"&&a.length!=null&&l.push(`length ${Ka(a.length)}`),a.area!=null&&l.push(`area ${zE(a.area)}`),a.point&&l.push(`clicked at ${ar(a.point.map(c=>+c.toFixed(3)))}`),l)};if(!e.b||!e.pair)return`[Measurement: ${t(e.a)}, ${n(e.a).join(", ")}] `;let i=e.pair,s=this.primary(e),o=[`${s.label} ${Ka(s.span.value)}`];return s.span!==i.min&&Math.abs(s.span.value-i.min.value)>5e-4&&o.push(`shortest distance ${Ka(i.min.value)}`),i.points&&s.span===i.points?o.push(`dX ${Rs(i.points.delta?.[0]??0)}, dY ${Rs(i.points.delta?.[1]??0)}, dZ ${Rs(i.points.delta?.[2]??0)}`):i.points&&o.push(`point to point ${Ka(i.points.value)} (dX ${Rs(i.points.delta?.[0]??0)}, dY ${Rs(i.points.delta?.[1]??0)}, dZ ${Rs(i.points.delta?.[2]??0)})`),i.angle!=null&&o.push(`angle ${i.angle.toFixed(1)}\xB0`),`[Measurement: ${t(e.a)} and ${t(e.b)}: ${o.join(", ")}] `}state(){return{active:this.active,a:this.a,b:this.b,busy:this.busy,preparing:!!this.prep,phase:this.phase,error:this.error,result:this.result,text:this.ui.body.textContent,agentText:this.agentText()}}};var Hx=`/* Generated by scripts/extract-cards-css.mjs from app/src/renderer/style.css. Do not edit by hand. */

.errcard { left:12px; top:64px; width:min(560px, calc(100% - 170px)); min-width:320px; overflow:hidden; border-color:rgba(240,116,112,.45); z-index:4; }
.ec-hd { display:flex; align-items:center; gap:10px; padding:12px 10px 10px 14px; }
.err-ico { color:var(--err); display:flex; }
.ec-title { display:flex; flex-direction:column; min-width:0; }
.ec-title b { font-size:14px; }
.ec-title span { font-size:12px; }
.errmsg { margin:0 12px; padding:8px 10px; border-radius:6px; background:var(--err-tint); font-family:var(--mono); font-size:12px; color:#ffc4c0; white-space:pre-wrap; overflow-wrap:anywhere; max-height:120px; overflow:auto; }
#err-code { margin:8px 12px 0; }
.trace { margin:8px 12px 0; padding:8px 10px; max-height:220px; overflow:auto; background:var(--term); border:1px solid var(--line); border-radius:6px; font:11px/1.5 var(--mono); color:var(--tx2); white-space:pre-wrap; }
.ec-actions { display:flex; align-items:center; gap:8px; padding:12px; flex-wrap:wrap; }
/* Schmaler Viewer (etwa bei offenem Code-Panel): Die Fehlerkarte passt nicht neben die Bauteilkarte und r\xFCckt nach unten.
   Die Auswahlkarte tritt solange zur\xFCck, der Hinweis auf den letzten guten Stand steht schon in der Karte. */
@container viewer (max-width: 900px) {
  .errcard { left:12px; right:12px; top:auto; bottom:12px; width:auto; min-width:0; }
  #viewer.dim .selcard, #viewer.dim .lastgood { display:none; }
}
.errcard.folded #err-body { display:none; }
.lastgood { left:50%; bottom:16px; transform:translateX(-50%); padding:6px 12px; border-radius:14px; font-size:12px; color:var(--tx2); white-space:nowrap; }

.banner { left:50%; bottom:14px; transform:translateX(-50%); width:min(860px, calc(100% - 24px)); padding:14px 16px; display:flex; align-items:center; gap:14px; border-color:rgba(154,166,255,.55); background:rgba(26,28,42,.97); z-index:7; }
.bn-ico { width:36px; height:36px; border-radius:9px; background:var(--vio-tint); color:var(--vio); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.bn-text { display:flex; flex-direction:column; gap:2px; min-width:0; font-size:12px; }
.bn-text b { font-size:14px; }
.bn-line { display:flex; align-items:center; gap:8px; }
.bn-text .tag { font-size:11px; padding:1px 7px; border-radius:9px; background:var(--vio-tint); color:#cdd2ff; }
#bn-sub, #fb-sub, #fb-title { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.bn-line { min-width:0; }

#viewer.preview .cards, #viewer.fileview .cards { bottom:calc(var(--bn-h, 108px) + 24px); }
.cl { display:flex; gap:12px; padding:0 10px; white-space:pre; }
.cl .ln { color:#5d6671; min-width:22px; text-align:right; flex-shrink:0; user-select:none; }
.cl.hl { background:rgba(242,154,56,.11); }
.cl.er { background:rgba(240,116,112,.15); }
`;var XE={PLANE:"plane",CYLINDER:"cylinder",CONE:"cone",SPHERE:"sphere",TORUS:"torus",BSPLINE:"freeform",BEZIER:"freeform",REVOLUTION:"surface of revolution",EXTRUSION:"extruded surface",OFFSET:"offset surface",OTHER:"other"},qE={Timeout:"Time limit exceeded",PythonStart:"Python could not be started",NoResult:"Build without result"},Gx=r=>r?XE[r]??r.toLowerCase():"face",zx=(r,e=1)=>r.toLocaleString("en-US",{maximumFractionDigits:e});function $E(r){if(r.names.length>1){let i=r.names.map(s=>`"${s}"`);return`[Selection: ${r.names.length} parts${r.inFile}: ${i.slice(0,40).join(", ")}${i.length>40?` and ${i.length-40} more`:""}] `}if(!r.names.length)return null;let e=r.part,t=[`part "${r.name}"${r.group?` in group "${r.group}"`:""}${r.inFile}`];if(e?.file&&e.line){let i=e.end_line&&e.end_line>=e.line?e.end_line:e.line;t.push(`${e.file} ${i!==e.line?"lines":"line"} ${e.line}${i!==e.line?"-"+i:""}`)}let n=r.pick;if(n?.faceId!=null){let i=n.area!=null?`, ${n.area.toFixed(1)} mm\xB2${r.inch?` (${(n.area/kt**2).toFixed(3)} in\xB2)`:""}`:"",s=`(${n.point.map(o=>o.toFixed(1)).join(", ")}) mm${r.inch?` = (${n.point.map(o=>(o/kt).toFixed(3)).join(", ")}) in`:""}`;t.push(`clicked face: ${Gx(n.surface)}${i}, point ${s}`)}return`[Selection: ${t.join(", ")}] `}function YE(r){return r?`[Build error: ${r.file?`${r.file}${r.line?` line ${r.line}`:""}: `:""}${r.message.replace(/\s+/g," ").trim().slice(0,400)}] `:null}var KE=`
<div id="selcard" class="float selcard" hidden>
  <div class="sc-hd"><span id="sel-swatch" class="sw"></span><b id="sel-name"></b><span class="grow"></span>
    <button id="btn-sel-close" class="ibtn s" aria-label="Clear selection"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
  <div id="info" class="sc-info c2"></div>
  <div id="code" class="peek code"></div>
  <div class="sc-actions">
    <button id="btn-sel-code" class="btn sm" title="Show the part's code location in the code"><i data-icon="code" data-size="14" data-stroke="1.9"></i>Code</button>
    <button id="btn-sel-export" class="btn sm" disabled title="Exporting a single part is not available in the Rust app yet. The Export menu exports the whole model."><i data-icon="export" data-size="14" data-stroke="1.9"></i>Export</button>
    <button id="btn-sel-agent" class="btn sm acc" title="Add part, file and lines to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button>
  </div>
</div>
<div id="measure-card" class="float mcard" hidden>
  <div class="mc-hd"><span class="mc-ico"><i data-icon="ruler" data-size="16"></i></span><b>Measure</b><span class="grow"></span>
    <button id="btn-measure-close" class="ibtn s" aria-label="Stop measuring" title="Stop measuring (Escape)"><i data-icon="x" data-size="14" data-stroke="2"></i></button></div>
  <div id="measure-body" class="mc-body"></div>
  <div class="sc-actions">
    <button id="btn-measure-again" class="btn sm" disabled>Measure again</button>
    <button id="btn-measure-agent" class="btn sm acc" disabled title="Add the measurement to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button>
  </div>
</div>`,jE=`
<div id="errcard" class="float errcard" hidden>
  <div class="ec-hd"><span class="err-ico"><i data-icon="alert" data-size="18"></i></span>
    <div class="ec-title"><b>Build failed</b><span id="err-where" class="c2"></span></div><span class="grow"></span>
    <button id="btn-err-fold" class="ibtn s" aria-label="Collapse message" aria-expanded="true"><i data-icon="up" data-size="15" data-stroke="2"></i></button></div>
  <div id="err-body">
    <div id="err-msg" class="errmsg"></div>
    <div id="err-code" class="peek code" hidden></div>
    <pre id="err-trace" class="trace" hidden></pre>
    <div class="ec-actions"><span class="grow"></span>
      <button id="btn-err-details" class="btn sm" aria-expanded="false">Details</button>
      <button id="btn-err-code" class="btn sm"><i data-icon="code" data-size="14" data-stroke="1.9"></i>Open code</button>
      <button id="btn-err-agent" class="btn sm acc" title="Add the error message to the agent's input"><i data-icon="send" data-size="14" data-stroke="1.9"></i>Send to agent</button></div>
  </div>
</div>
<div id="preview-banner" class="float banner" hidden>
  <span class="bn-ico"><i data-icon="history" data-size="18"></i></span>
  <div class="bn-text">
    <div class="bn-line"><b id="bn-title"></b><span class="tag">view only</span></div>
    <span id="bn-sub" class="c2"></span>
    <span class="c3">Your current work stays unchanged. Restore adds a new version, nothing is lost.</span>
  </div>
  <span class="grow"></span>
  <button id="btn-live" class="btn">Back to now</button>
  <button id="btn-restore" class="btn vio" title="Restore this version as a new version">Restore</button>
</div>
<div id="file-banner" class="float banner" hidden>
  <span class="bn-ico"><i data-icon="file" data-size="18"></i></span>
  <div class="bn-text">
    <div class="bn-line"><b id="fb-title"></b><span class="tag">view only</span></div>
    <span id="fb-sub" class="c2"></span>
    <span id="fb-hint" class="c3"></span>
  </div>
  <span class="grow"></span>
  <button id="btn-file-back" class="btn">Back to model</button>
</div>`;function Wx(r){let{viewer:e,tree:t,post:n}=r;document.head.append(Object.assign(document.createElement("style"),{textContent:Hx})),W("cards").prepend(...Vx(KE)),W("viewer").append(...Vx(jE));let i=ee("div",{className:"menu",id:"menu-ctx"});i.setAttribute("role","menu"),i.hidden=!0,document.body.append(i),zc();let s=W("btn-measure");s.disabled=!1,s.title="Measure: click a face or edge, a second click measures distance and angle (exact values)";let o=null,a="live",l=new URL("/model/.soma/model.map.json",location.href).href,c="mm",h=null,u=null,d=null,f=!1,g=B=>o?.parts.find(L=>L.id===B),x=B=>e.partList().find(L=>L.id===B),p=B=>g(B)?.name??x(B)?.name??B,m=()=>t.render(),y=new Map,b=0,v=()=>!!window.ipc;function _(B,L){return v()?new Promise(be=>{let de=++b;y.set(de,be),n({type:"ext",op:B,rid:de,...L})}):Promise.resolve({ok:!1,error:"The viewer runs without the app, so there is no measuring service."})}let E={start:()=>_("measure_start",{}),prepare:(B,L)=>_("measure_prepare",{source:B,build:L}),query:(B,L)=>_("measure_query",{source:B,req:L})};async function S(){if(!l){o=null;return}try{let B=await fetch(`${l}?t=${Date.now()}`);o=B.ok?await B.json():null}catch{o=null}}let A=new Map;async function w(B){let L=A.get(B);if(L===void 0){let be=await fetch(new URL(`/model/${B.split("/").map(encodeURIComponent).join("/")}?t=${Date.now()}`,location.href).href);if(!be.ok)throw new Error(String(be.status));L=await be.text(),A.set(B,L)}return L}function M(B,L,be){return B.map((de,ge)=>{let ce=L+ge,Ye=ee("div",{className:"cl"+(ce>=be.from&&ce<=be.to?" "+be.kind:"")},ee("span",{className:"ln",textContent:String(ce)}),ee("span",{textContent:de}));return Ye.dataset.line=String(ce),Ye})}let C=new Ch({card:W("measure-card"),body:W("measure-body"),button:s,close:W("btn-measure-close"),again:W("btn-measure-again"),agent:W("btn-measure-agent"),viewerEl:W("viewer")},{viewer:e,source:()=>a,build:()=>o?.build??null,noGeometry:()=>o?.mesh?"Mesh files (STL, 3MF, AMF, OBJ) have no CAD geometry, so they cannot be measured. Open the STEP file or the model to measure.":null,reload:()=>n({type:"ext",op:"reload_model"}),part:B=>g(B),insert:B=>n({type:"insert",text:B})});s.addEventListener("click",()=>{C.isActive&&r.stopExplode()});let I=B=>c==="in"?`${zx(B/kt**2,3)} in\xB2`:`${zx(B)} mm\xB2`,N=()=>d?` in the file ${d}`:"",k=B=>({from:B.line,to:B.end_line&&B.end_line>=B.line?B.end_line:B.line});function U(){let B=r.picked();if(!B.length)return null;let L=u?.partId??B.at(-1);return $E({names:B.map(p),part:g(L),name:p(L),group:x(L)?.group??null,pick:u?.pick??null,inch:c==="in",inFile:N()})}let F=B=>{B&&n({type:"insert",text:B})};async function Q(){let B=W("selcard"),L=r.picked();if(!u||!L.length){B.hidden=!0;return}if(L.length>1){W("sel-name").textContent=`${L.length} parts selected`,W("sel-name").title="",W("sel-swatch").style.background="var(--acc)";let V=L.map(p);W("info").textContent=V.slice(0,6).join(", ")+(V.length>6?` and ${V.length-6} more`:""),W("code").replaceChildren(),W("btn-sel-code").disabled=!0,B.hidden=!1;return}let{partId:be,pick:de}=u,ge=x(be),ce=g(be);W("sel-name").textContent=(ce?.name??ge?.name??be)+(ge?.role==="reference"?" (reference)":ge?.role==="hardware"?" (purchased part)":""),W("sel-name").title=ge?.group?`Group ${ge.group}`:"",W("sel-swatch").style.background=ge?.color??"";let Ye=de?.faceId!=null?["Face",Gx(de.surface),...de.area!=null?[I(de.area)]:[]]:de?.cut?["Cut face","whole part"]:["whole part"];W("info").textContent=Ye.join(" \xB7 ");let Se=W("code"),Ve=!!(ce?.file&&ce.line);if(W("btn-sel-code").disabled=!Ve,B.hidden=!1,!Ve){Se.replaceChildren();return}let{from:ot,to:at}=k(ce),D=Math.min(at,ot+3),R=ee("div",{className:"ph"},ee("span",{textContent:ce.file}),ee("span",{textContent:`${at!==ot?"Lines":"Line"} ${ot}${at!==ot?"\u2013"+at:""}`}));try{let V=(await w(ce.file)).split(/\r?\n/);if(u?.partId!==be)return;Se.replaceChildren(R,...M(V.slice(ot-1,D),ot,{from:ot,to:at,kind:"hl"})),at>D&&Se.append(ee("div",{className:"ph",textContent:`\u2026 to line ${at}`}))}catch{Se.replaceChildren(R,ee("div",{className:"ph",textContent:`${ce.file} not readable`}))}}let X=(B,L)=>n({type:"ext",op:"open_code",file:B,line:L});W("btn-sel-close").addEventListener("click",()=>r.setPicked([],null)),W("btn-sel-code").addEventListener("click",()=>{let B=u?g(u.partId):void 0;B?.file&&B.line&&X(B.file,B.line)}),W("btn-sel-agent").addEventListener("click",()=>F(U()));let Z=()=>ee("div",{className:"msep"}),se=B=>ee("div",{className:"mh",textContent:B}),ue=(B,L,be)=>{let de=B.filter(ge=>!!ge);de.length&&(i.replaceChildren(...de),yi.at(i,L,be))};function Me(B){let L=[...r.picked()];if(B==="showAll")e.showAll();else if(L.length)B==="hide"?(e.setVisible(L,!1),r.setPicked([],null)):B==="isolate"?e.isolate(L):e.setGhosted(L,!L.every(be=>e.isGhosted(be)));else{ro("Select parts first: click in the model or the tree, Ctrl or Shift for more, Alt + drag for a box.","info");return}m()}function Ue(B,L,be){let de=r.picked();if(de.length>1&&de.includes(B)){Oe(L,be);return}(u?.partId!==B||de.length!==1)&&r.setPicked([B],B);let ge=g(B),ce=e.isVisible(B),Ye=e.isGhosted(B);ue([se(ge?.name??x(B)?.name??B),Bt("Isolate",{icon:"target",kbd:"I",onClick:()=>{e.isolate(B),m()}}),e.hiddenCount?Bt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>{e.showAll(),m()}}):null,Bt(ce?"Hide":"Show",{icon:ce?"eyeoff":"eye",kbd:ce?"H":"",onClick:()=>{e.setVisible(B,!ce),m()}}),Bt(Ye?"Not transparent":"Transparent",{icon:"ghost",kbd:"T",onClick:()=>{e.setGhosted(B,!Ye),m()}}),Bt("Zoom to part",{icon:"fit",onClick:()=>e.focusPart(B)}),Z(),Bt("Show code",{icon:"code",disabled:!(ge?.file&&ge.line),onClick:()=>{ge?.file&&ge.line&&X(ge.file,ge.line)}}),Bt("Send to agent",{icon:"send",onClick:()=>F(U())})],L,be)}function ye(B,L,be,de){let ge=B.some(Ye=>e.isVisible(Ye)),ce=B.every(Ye=>e.isGhosted(Ye));ue([se(`${L} \xB7 ${B.length} part${B.length===1?"":"s"}`),Bt("Isolate",{icon:"target",onClick:()=>{e.isolate(B),m()}}),e.hiddenCount?Bt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>{e.showAll(),m()}}):null,Bt(ge?"Hide":"Show",{icon:ge?"eyeoff":"eye",onClick:()=>{e.setVisible(B,!ge),m()}}),Bt(ce?"Not transparent":"Transparent",{icon:"ghost",onClick:()=>{e.setGhosted(B,!ce),m()}}),Bt("Zoom to group",{icon:"fit",onClick:()=>e.setView("fit",B)})],be,de)}function Oe(B,L){let be=[...r.picked()],de=be.every(ge=>e.isGhosted(ge));ue([se(`${be.length} parts selected`),Bt(`Isolate ${be.length} parts`,{icon:"target",kbd:"I",onClick:()=>Me("isolate")}),Bt(`Hide ${be.length} parts`,{icon:"eyeoff",kbd:"H",onClick:()=>Me("hide")}),e.hiddenCount?Bt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>Me("showAll")}):null,Bt(de?"Not transparent":"Transparent",{icon:"ghost",kbd:"T",onClick:()=>Me("ghost")}),Bt("Zoom to selection",{icon:"fit",onClick:()=>e.setView("fit",be)}),Z(),Bt("Send to agent",{icon:"send",onClick:()=>F(U())}),Bt("Clear selection",{icon:"x",kbd:"Esc",onClick:()=>r.setPicked([],null)})],B,L)}function K(B,L){ue([e.hiddenCount?Bt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>Me("showAll")}):null,r.picked().length?Bt("Clear selection",{icon:"x",kbd:"Esc",onClick:()=>r.setPicked([],null)}):null],B,L)}window.addEventListener("keydown",B=>{if(B.ctrlKey||B.altKey||B.metaKey||B.repeat||r.markupActive()||B.target?.closest?.("input, textarea, select, [contenteditable=true]"))return;let L=B.key.toLowerCase();if(L==="h"&&B.shiftKey)Me("showAll");else{if(B.shiftKey)return;L==="h"?Me("hide"):L==="i"?Me("isolate"):L==="t"?Me("ghost"):B.key==="Escape"&&r.picked().length&&!B.defaultPrevented&&!C.isActive&&r.setPicked([],null)}});async function te(){let B=h,L=W("errcard");if(W("viewer").classList.toggle("dim",!!B&&e.partList().length>0),!B){L.hidden=!0;return}let be=B.at?` \xB7 ${new Date(B.at).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}`:"";W("err-where").textContent=`${B.file?`${B.file}${B.line?`, line ${B.line}`:""}`:qE[B.kind]??B.kind}${be}`,W("err-msg").textContent=B.message,W("err-trace").textContent=B.traceback,W("btn-err-details").disabled=!B.traceback,W("btn-err-code").disabled=!B.file,L.hidden=!1;let de=W("err-code");if(de.hidden=!0,B.file&&B.line)try{A.delete(B.file);let ge=(await w(B.file)).split(/\r?\n/);if(h!==B)return;let ce=Math.max(1,B.line-1),Ye=Math.min(ge.length,B.line+2);de.replaceChildren(...M(ge.slice(ce-1,Ye),ce,{from:B.line,to:B.line,kind:"er"})),de.hidden=!1}catch{}}W("btn-err-code").addEventListener("click",()=>{h?.file&&X(h.file,h.line??1)}),W("btn-err-agent").addEventListener("click",()=>F(YE(h))),W("btn-err-details").addEventListener("click",()=>{let B=W("err-trace");B.hidden=!B.hidden,W("btn-err-details").setAttribute("aria-expanded",String(!B.hidden))}),W("btn-err-fold").addEventListener("click",()=>{let B=W("errcard").classList.toggle("folded");W("btn-err-fold").setAttribute("aria-expanded",String(!B)),W("btn-err-fold").setAttribute("aria-label",B?"Expand message":"Collapse message")});let we=new ResizeObserver(()=>{let B=Math.max(W("preview-banner").offsetHeight,W("file-banner").offsetHeight);B&&W("viewer").style.setProperty("--bn-h",`${B}px`)});we.observe(W("preview-banner")),we.observe(W("file-banner"));function Ne(B,L){B==="preview"?(f=!!L,W("preview-banner").hidden=!L,W("viewer").classList.toggle("preview",!!L),L&&(W("bn-title").textContent=L.title,W("bn-sub").textContent=L.sub,W("bn-sub").title=L.sub,W("btn-restore").hidden=!L.restorable)):B==="file"&&(W("file-banner").hidden=!L,W("viewer").classList.toggle("fileview",!!L),d=L?L.title.replace(/^Viewing /,""):null,L&&(W("fb-title").textContent=L.title,W("fb-title").title=L.title,W("fb-sub").textContent=L.sub,W("fb-hint").textContent=L.hint??"")),te()}W("btn-live").addEventListener("click",()=>n({type:"ext",op:"back_to_model"})),W("btn-restore").addEventListener("click",()=>n({type:"ext",op:"restore"})),W("btn-file-back").addEventListener("click",()=>n({type:"ext",op:"back_to_model"}));async function Te(){let B=o?.build,L=e.partList()[0];if(!B||!L){n({type:"ext",op:"selftest_result",ok:!1,error:"no build id or no part",source:a});return}let be=await E.prepare(a,B),de=await E.query(a,{build:B,a:{part:L.id,kind:"face",id:1,point:null}});n({type:"ext",op:"selftest_result",ok:de.ok,prep:be,response:de,source:a})}let He=()=>({source:a,build:o?.build??null,mapParts:o?.parts.length??0,selcard:W("selcard").hidden?"":`${W("sel-name").textContent} \xB7 ${W("info").textContent}`,errcard:W("errcard").hidden?"":`${W("err-where").textContent} \xB7 ${W("err-msg").textContent}`,previewBanner:W("preview-banner").hidden?"":`${W("bn-title").textContent} | ${W("bn-sub").textContent}`,fileBanner:W("file-banner").hidden?"":`${W("fb-title").textContent} | ${W("fb-sub").textContent}`,previewing:f,units:c,measureEnabled:!s.disabled});return{measure:E,receive(B){switch(B.type){case"ext_reply":{let L=y.get(Number(B.rid));return L&&(y.delete(Number(B.rid)),L(B.response)),!0}case"source":{let L=B.source,be=JSON.stringify(L)!==JSON.stringify(a);a=L;let de=String(B.mapUrl??""),ge=de!==l;return l=de,be&&(A.clear(),C.reset()),ge&&S().then(()=>{C.reset(),Q()}),!0}case"units":return c=B.units==="in"?"in":"mm",C.setUnits(c),C.setDecimals(Math.max(0,Math.min(6,Number(B.decimals)||2))),!0;case"build_error":return h=B.error??null,te(),!0;case"banner":return Ne(String(B.kind),B.info??null),!0;case"measure_demo":return Te(),!0;case"extras_state":return n({type:"ext",op:"selftest_state",state:He()}),!0;default:return!1}},afterLoad(){A.clear(),S().then(()=>{C.reset(),Q(),te()}),n({type:"ext",op:"sync"})},selectionChanged(B,L,be){u=L?{partId:L,pick:be}:null,B.length||(u=null),Q()},stopMeasure(){C.isActive&&C.setActive(!1)},partMenu:Ue,groupMenu:ye,contextAt(B,L,be){B?Ue(B,L,be):K(L,be)},state(){return{...He(),measure:C.state(),agentSelection:U()}}}}function Vx(r){let e=document.createElement("template");return e.innerHTML=r.trim(),[...e.content.childNodes]}var Io=class r{constructor(e,t,n){this.meta=e;this.tracks=t;this.cam=n}static async parse(e){let t=await new _s().parseAsync(e,""),n=t.parser.json.extras?.soma_animation;if(!n||n.version!==1)throw new Error("Not an animation from soma (extras.soma_animation is missing)");let i=t.animations[0];if(!i)throw new Error("The file contains no motion");let s=new Map;t.scene.traverse(h=>{let u=h.userData.soma;u&&s.set(h.name,{part:u.part,camera:u.camera,target:u.cameraTarget})});let o=h=>{let u=h instanceof zn?new Wr(h.times,h.values,h.getValueSize()):new Gr(h.times,h.values,h.getValueSize());return{evaluate:d=>u.evaluate(d)}},a=new Map,l={},c=new Map;for(let h of i.tracks){let u=h.name.lastIndexOf("."),d=h.name.slice(0,u),f=h.name.slice(u+1),g=s.get(d);if(g){if(g.camera&&f==="position")l.pos=o(h);else if(g.target&&f==="position")l.target=o(h);else if(g.part){let x=c.get(g.part)??{};f==="position"&&(x.pos=o(h)),f==="quaternion"&&(x.rot=o(h)),c.set(g.part,x)}}}for(let[h,u]of c)u.pos&&u.rot&&a.set(h,{pos:u.pos,rot:u.rot});if(!l.pos||!l.target)throw new Error("The animation has no camera");return new r(n,a,{pos:l.pos,target:l.target})}get duration(){return this.meta.duration}frame(e){let t=Math.max(0,Math.min(this.meta.duration,e)),n=new Map;for(let[u,d]of this.tracks){let f=d.pos.evaluate(t),g=d.rot.evaluate(t);n.set(u,new Ae().compose(new T(f[0],f[1],f[2]),new Lt(g[0],g[1],g[2],g[3]).normalize(),new T(1,1,1)))}let i=this.cam.pos.evaluate(t),s=this.cam.target.evaluate(t),o=u=>t>=u.start&&(t<u.end||t===u.end&&u.end>=this.meta.duration),a=this.meta.captions.find(o)?.text??null,l=this.meta.titles.find(o)??null,c=this.meta.labels.filter(o).map(u=>{let d=new T(u.at[0],u.at[1],u.at[2]),f=u.part?n.get(u.part):void 0;return{text:u.text,at:f?d.applyMatrix4(f):d}}),h=u=>new Set(Object.entries(u).filter(([,d])=>d.some(([f,g])=>t>=f&&(t<g||g>=this.meta.duration))).map(([d])=>d));return{t,poses:n,caption:a,labels:c,title:l?{text:l.text,subtitle:l.subtitle}:null,camera:{position:new T(i[0],i[1],i[2]),target:new T(s[0],s[1],s[2])},hidden:h(this.meta.states.hidden),ghost:h(this.meta.states.ghost),highlight:h(this.meta.states.highlight)}}vtt(){if(!this.meta.captions.length)return null;let e=n=>{let i=Math.round(n*1e3),s=Math.floor(i/36e5),o=Math.floor(i/6e4)%60,a=Math.floor(i/1e3)%60,l=i%1e3;return`${String(s).padStart(2,"0")}:${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}.${String(l).padStart(3,"0")}`};return`WEBVTT

${this.meta.captions.map((n,i)=>`${i+1}
${e(n.start)} --> ${e(n.end)}
${n.text.replace(/-->/g,"->")}`).join(`

`)}
`}},Ff=r=>`${r.toFixed(2)} s`;var lr='"IBM Plex Sans", "Segoe UI", system-ui, sans-serif';function Ih(r,e,t,n,i,s){r.beginPath(),r.moveTo(e+s,t),r.arcTo(e+n,t,e+n,t+i,s),r.arcTo(e+n,t+i,e,t+i,s),r.arcTo(e,t+i,e,t,s),r.arcTo(e,t,e+n,t,s),r.closePath()}function Xx(r,e,t){let n=e.split(/\s+/),i=[],s="";for(let o of n){let a=s?`${s} ${o}`:o;r.measureText(a).width>t&&s?(i.push(s),s=o):s=a}return s&&i.push(s),i.slice(0,4)}function Do(r,e,t,n){let i=Math.max(10,Math.min(e,t*1.6)/60);r.save(),r.textBaseline="middle";for(let s of n.labels??[]){r.font=`500 ${Math.round(i*.95)}px ${lr}`;let o=i*.45,a=r.measureText(s.text).width,l=s.x+i*1.2,c=s.y-i*2.4,h=a+o*2,u=i*1.7;r.strokeStyle="rgba(230,232,235,.85)",r.lineWidth=Math.max(1,i*.09),r.beginPath(),r.moveTo(s.x,s.y),r.lineTo(l,c+u/2),r.stroke(),r.fillStyle="#e6e8eb",r.beginPath(),r.arc(s.x,s.y,i*.28,0,Math.PI*2),r.fill(),r.fillStyle="rgba(18,20,23,.86)",Ih(r,l,c,h,u,i*.35),r.fill(),r.fillStyle="#e6e8eb",r.fillText(s.text,l+o,c+u/2)}if(n.caption){r.font=`500 ${Math.round(i*1.25)}px ${lr}`;let s=Xx(r,n.caption,e*.8),o=i*1.7,a=i*.8,l=Math.max(...s.map(d=>r.measureText(d).width))+a*2,c=s.length*o+a,h=(e-l)/2,u=t-c-Math.max(i*1.6,n.captionLift??0);r.fillStyle="rgba(12,13,16,.78)",Ih(r,h,u,l,c,i*.4),r.fill(),r.fillStyle="#f4f5f6",r.textAlign="center",s.forEach((d,f)=>r.fillText(d,e/2,u+a/2+o*(f+.5))),r.textAlign="left"}if(n.title){r.fillStyle="rgba(12,13,16,.62)",r.fillRect(0,0,e,t),r.textAlign="center",r.fillStyle="#f4f5f6",r.font=`600 ${Math.round(i*2.6)}px ${lr}`;let s=Xx(r,n.title.text,e*.85),o=i*3.3,a=t/2-s.length*o/2-(n.title.subtitle?i:0);s.forEach((l,c)=>r.fillText(l,e/2,a+o*(c+.5))),n.title.subtitle&&(r.fillStyle="#a3acb6",r.font=`500 ${Math.round(i*1.3)}px ${lr}`,r.fillText(n.title.subtitle,e/2,a+o*s.length+i*1.1)),r.textAlign="left"}if(n.stamp){r.font=`600 ${Math.round(i*1.15)}px ${lr}`;let s=i*.5,o=r.measureText(n.stamp).width;r.fillStyle="rgba(12,13,16,.8)",Ih(r,i*.6,i*.6,o+s*2,i*1.8,i*.3),r.fill(),r.fillStyle="#f4f5f6",r.fillText(n.stamp,i*.6+s,i*1.5)}n.legend&&QE(r,e,t,i,n.legend,n.legendNote??null),r.restore()}var Ph=[92,201,139],Hf=[232,197,71],qx=[240,116,112],ZE=[168,44,44],$x=[154,164,174],JE=[111,143,184],Lo=(r,e,t)=>r.map((n,i)=>n+(e[i]-n)*Math.max(0,Math.min(1,t)));function No(r,e){if(e.neutral&&r>=e.neutral[0]&&r<=e.neutral[1])return JE;let[t,n]=e.range;if(e.ramp){let l=(r-t)/(n-t||1),c=e.bad==="low"?1-l:l;return c<1/3?Lo($x,Ph,c*3):c<2/3?Lo(Ph,Hf,c*3-1):Lo(Hf,qx,c*3-2)}let i=e.bad==="low"?r-e.threshold:e.threshold-r,s=Math.max(1e-9,e.bad==="low"?n-e.threshold:e.threshold-t),o=Math.max(1e-9,e.bad==="low"?e.threshold-t:n-e.threshold);if(i<0)return Lo(qx,ZE,-i/o);let a=i/s;return a<.15?Lo(Hf,Ph,a/.15):Lo(Ph,$x,(a-.15)/.85)}var zf=(r,e)=>`${(+r.toFixed(e==="\xB0"?1:2)).toLocaleString("en-US")}${e==="\xB0"?"\xB0":e?` ${e}`:""}`;function QE(r,e,t,n,i,s){let o=Math.min(e*.36,n*22),a=n*.9,l=n*.8,c=o+l*2,h=n*(s?7.5:6.3),u=e-c-n,d=t-h-n;r.fillStyle="rgba(18,20,23,.88)",Ih(r,u,d,c,h,n*.4),r.fill(),r.fillStyle="#e6e8eb",r.font=`600 ${Math.round(n*1)}px ${lr}`,r.fillText(i.unit?`${i.title} (${i.unit})`:`${i.title}: ${i.quantity}`,u+l,d+n*1.3);let f=u+l,g=d+n*2.3,[x,p]=i.range;for(let y=0;y<o;y++){let b=No(x+(p-x)*(y/Math.max(1,o-1)),i);r.fillStyle=`rgb(${b.map(Math.round).join(",")})`,r.fillRect(f+y,g,1.5,a)}let m=f+(i.threshold-x)/(p-x||1)*o;r.fillStyle="#f4f5f6",r.fillRect(m-1,g-n*.3,2,a+n*.6),r.font=`500 ${Math.round(n*.85)}px ${lr}`,r.fillStyle="#a3acb6",r.fillText(zf(x,i.unit),f,g+a+n*1),r.textAlign="right",r.fillText(zf(p,i.unit),f+o,g+a+n*1),r.textAlign="center",r.fillStyle="#e6e8eb",r.fillText(`Limit ${zf(i.threshold,i.unit)}`,Math.min(Math.max(m,f+n*3),f+o-n*3),g+a+n*2.1),r.textAlign="left",s&&(r.fillStyle="#a3acb6",r.fillText(s,f,g+a+n*3.3))}var Yx=6203647,ko=class{constructor(e){this.viewer=e}meta=null;group=null;meshes=[];deformables=[];markers=[];arrows=[];scale=0;autoScale=0;showBcs=!0;field="value";range=null;stressLimit=0;stressMixed=!1;get active(){return!!this.group}get isFem(){return!!this.meta?.fem}get canStress(){return this.isFem&&this.stressLimit>0&&this.meshes.length>0&&this.meshes.every(e=>e.stress)}get canDisp(){return this.isFem&&this.meshes.length>0&&this.meshes.every(e=>e.dispMag)}get canPress(){return this.isFem&&this.meshes.length>0&&this.meshes.every(e=>e.press)}get stressLimitMixed(){return this.stressMixed}get view(){let e=this.meta;if(!e)return null;let t=this.field==="stress"?{...e,quantity:"von Mises stress",unit:"MPa",bad:"high",threshold:this.stressLimit,range:this.autoRange("stress")}:this.field==="disp"?{...e,quantity:"Displacement",unit:"mm",bad:"high",threshold:NaN,range:this.autoRange("disp"),ramp:!0}:this.field==="press"?{...e,quantity:"Contact pressure",unit:"MPa",bad:"high",threshold:NaN,range:this.autoRange("press"),ramp:!0}:e;return this.range?{...t,range:this.range,ramp:!0}:t}autoRange(e){if(e==="value"||!this.meta)return this.meta?[...this.meta.range]:[0,1];if(e==="disp"||e==="press")return[0,+Math.max(this.dataRange(e)[1],1e-6).toPrecision(3)];let[,t]=this.dataRange("stress");return[0,+Math.max(2*this.stressLimit,Math.min(t,4*this.stressLimit)).toPrecision(3)]}dataRange(e){let t=1/0,n=-1/0;for(let i of this.meshes){let s=this.attr(i,e);for(let o=0;o<s.count;o++){let a=s.getX(o);a<t&&(t=a),a>n&&(n=a)}}return Number.isFinite(t)?[t,n]:[0,1]}attr(e,t){return(t==="stress"?e.stress:t==="disp"?e.dispMag:t==="press"?e.press:void 0)??e.values}setDisplay(e,t){this.field=this.available(e)?e:"value",this.range=t,this.recolor()}available(e){return e==="value"||e==="stress"&&this.canStress||e==="disp"&&this.canDisp||e==="press"&&this.canPress}shown(e){return this.field==="stress"&&e.stress!=null?e.stress:this.field==="disp"&&e.disp!=null?e.disp:this.field==="press"&&e.press!=null?e.press:e.value}async show(e){let t=await new _s().parseAsync(e,""),n=t.parser.json.extras?.soma_result;if(!n||!Array.isArray(n.range))throw new Error("Not a result from soma (extras.soma_result is missing)");this.hide();let i=[],s=[],o=[],a=[],l=d=>{let f=d.getAttribute("_disp");f&&s.push({geo:d,base:Float32Array.from(d.getAttribute("position").array),disp:f})};t.scene.traverse(d=>{let f=d.userData.soma;if(f?.marker){d.traverse(m=>{let y=m;y.isMesh&&(y.material=new Ot({color:Yx,transparent:!0,opacity:f.marker==="fix"?.55:.28,side:Rt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:this.viewer.clipPlanes}),y.raycast=()=>{},y.renderOrder=3,l(y.geometry))}),o.push(d);return}let g=f?.name;if(!g)return;let x=[],p=[];d.traverse(m=>{let y=m;if(y.isMesh){let b=y.geometry.getAttribute("_value");if(!b)return;y.material=new ti({vertexColors:!0,side:Rt,roughness:.75,metalness:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:this.viewer.clipPlanes});let v=y.geometry.getAttribute("_disp"),_;if(v){let E=new Float32Array(v.count);for(let S=0;S<v.count;S++)E[S]=Math.hypot(v.getX(S),v.getY(S),v.getZ(S));_=new Ke(E,1)}x.push({mesh:y,name:g,values:b,stress:y.geometry.getAttribute("_stress"),disp:v,dispMag:_,press:y.geometry.getAttribute("_press")}),l(y.geometry)}else if(m.isLineSegments){let b=m;b.material=new Ln({color:1711394,clippingPlanes:this.viewer.clipPlanes}),p.push(b),l(b.geometry)}}),i.push(...x),a.push(...x.map(m=>({mesh:m.mesh,name:g,lines:p})))}),this.meta=n,this.meshes=i,this.deformables=s,this.markers=o,this.group=t.scene,this.arrows=this.makeArrows(n,o);let c=n.fem?.maxDisp??0,h=n.fem?.diag??0;this.autoScale=c>0&&h>0?e1(.05*h/c):0,this.scale=0;let u=n.fem&&n.threshold>0?n.parts.map(d=>d.material?.strength??0).filter(d=>d>0).map(d=>d/n.threshold):[];return this.stressLimit=u.length?Math.min(...u):0,this.stressMixed=new Set(u).size>1,this.range=null,this.available(this.field)||(this.field="value"),this.recolor(),this.viewer.setModelHidden(!0),this.viewer.addLayer(this.group),this.viewer.setStandIns(a),this.autoScale>0&&this.setScale(this.autoScale),this.setBcsVisible(this.showBcs),n}makeArrows(e,t){let n=e.fem;if(!n)return[];let i=Math.max(1,n.diag*.15),s=[];return n.bcs.forEach((o,a)=>{if(o.kind==="fix"||!o.total)return;let l=new T(...o.total);if(l.lengthSq()<1e-18)return;l.normalize();let h=new T(...o.at).clone().addScaledVector(l,-i),u=new Ot({color:Yx,depthTest:!1,transparent:!0,opacity:.95}),d=i*.26,f=new Vr(i*.022,i*.022,i-d,12);f.translate(0,(i-d)/2,0);let g=new ua(i*.075,d,20);g.translate(0,i-d/2,0);let x=new It;for(let y of[f,g]){let b=new ht(y,u);b.raycast=()=>{},b.renderOrder=5,x.add(b)}x.position.copy(h),x.quaternion.setFromUnitVectors(new T(0,1,0),l);let p=new T;t.find(y=>y.userData.soma?.bc===a)?.traverse(y=>{let b=y.geometry?.getAttribute("_disp");if(!(!b||!b.count)){for(let v=0;v<b.count;v++)p.add(new T(b.getX(v),b.getY(v),b.getZ(v)));p.divideScalar(b.count)}}),this.group.add(x),s.push({obj:x,base:h,shift:p,bc:a})}),s}setScale(e){if(this.group){this.scale=e;for(let t of this.deformables){let n=t.geo.getAttribute("position"),i=n.array;for(let s=0;s<t.disp.count;s++)i[s*3]=t.base[s*3]+e*t.disp.getX(s),i[s*3+1]=t.base[s*3+1]+e*t.disp.getY(s),i[s*3+2]=t.base[s*3+2]+e*t.disp.getZ(s);n.needsUpdate=!0,t.geo.computeBoundingBox(),t.geo.computeBoundingSphere()}for(let t of this.arrows)t.obj.position.copy(t.base).addScaledVector(t.shift,e);this.viewer.standInsMoved()}}arrowTails(){return this.arrows.map(e=>({bc:e.bc,at:e.obj.position.toArray()}))}shownAt(e,t){if(!this.scale)return t;let n=new T(...t),i=1/0,s=null;for(let o of this.meshes){let a=o.name===e&&o.disp?this.deformables.find(l=>l.geo===o.mesh.geometry):void 0;if(!(!a||!o.disp))for(let l=0;l<o.disp.count;l++){let c=(a.base[l*3]-n.x)**2+(a.base[l*3+1]-n.y)**2+(a.base[l*3+2]-n.z)**2;c<i&&(i=c,s=new T(o.disp.getX(l),o.disp.getY(l),o.disp.getZ(l)))}}return s?n.addScaledVector(s,this.scale).toArray():t}setBcsVisible(e){this.showBcs=e;for(let t of this.markers)t.visible=e;for(let t of this.arrows)t.obj.visible=e;this.viewer.requestRender()}get bcsVisible(){return this.showBcs}deformNote(){return!this.isFem||this.scale<=0?null:this.scale===1?"Deformation at true scale":`Deformation exaggerated ${t1(this.scale)}\xD7`}recolor(){let e=this.view;if(!e)return;let t=new ke;for(let n of this.meshes){let i=this.attr(n,this.field),s=i.count,o=new Float32Array(s*3);for(let a=0;a<s;a++){let l=No(i.getX(a),e);t.setRGB(l[0]/255,l[1]/255,l[2]/255,Pt),o[a*3]=t.r,o[a*3+1]=t.g,o[a*3+2]=t.b}n.mesh.geometry.setAttribute("color",new Ke(o,3))}this.viewer.requestRender()}hide(){this.group&&(this.viewer.setStandIns(null),this.viewer.removeLayer(this.group),this.group.traverse(e=>{let t=e;t.geometry?.dispose(),(Array.isArray(t.material)?t.material:t.material?[t.material]:[]).forEach(n=>n.dispose())}),this.group=null,this.meshes=[],this.deformables=[],this.markers=[],this.arrows=[],this.meta=null,this.scale=0,this.autoScale=0,this.range=null,this.stressLimit=0,this.stressMixed=!1,this.viewer.setModelHidden(!1))}probe(e,t){if(!this.group)return null;let n=this.viewer.pickLayer(e,t);if(!n||n.cut||n.face==null)return null;let i=this.meshes.find(l=>l.mesh===n.object);if(!i)return null;let s=n.face.a,o=n.point.clone(),a;if(i.disp){let l=new T(i.disp.getX(s),i.disp.getY(s),i.disp.getZ(s));o.addScaledVector(l,-this.scale),a=l.length()}return{name:i.name,value:i.values.getX(s),point:o.toArray().map(l=>+l.toFixed(2)),...i.stress?{stress:i.stress.getX(s)}:{},...a!=null?{disp:a}:{},...i.press?{press:i.press.getX(s)}:{}}}};function e1(r){if(!(r>1))return 1;let e=Math.pow(10,Math.floor(Math.log10(r))),t=r/e;return(t<2?1:t<5?2:5)*e}var t1=r=>r.toLocaleString("en-US",{maximumFractionDigits:0});var Kx=`/* What the animation and result bars of the Rust viewer add to the Electron styles (.float, .tbar, .tgl, .sel are in viewer.css). */
.rs-tip { position:absolute; left:0; top:0; z-index:4; pointer-events:none; padding:3px 9px 4px 8px; border-radius:6px; background:rgba(24,27,31,.95); border:1px solid var(--line2); }
.rs-tip-v { display:flex; align-items:center; gap:6px; font:600 12.5px var(--mono); color:var(--tx); }
.rs-tip-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; box-shadow:0 0 0 1px rgba(255,255,255,.22); }
.rs-tip-n { padding-left:14px; max-width:220px; overflow:hidden; text-overflow:ellipsis; font-size:11px; color:var(--tx3); }
.tbar .nm { font-size:12.5px; color:var(--tx); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
.tbar .grow { flex:1; }
`;function jx(r){let e=(r.meta.captions??[]).filter(t=>t.text);return e.length?e:(r.meta.steps??[]).filter(t=>!/^(Pause|Title|Caption|Label)/.test(t.text))}var i1={value:"Safety factor",stress:"Stress",disp:"Displacement",press:"Contact"},s1=25.4;function Zx(r){document.head.append(Object.assign(document.createElement("style"),{textContent:Kx}));let{viewer:e,mount:t,post:n}=r,i=ee("div",{className:"float tbar",hidden:!0,ariaLabel:"Animation"});i.setAttribute("role","toolbar");let s=ee("button",{className:"play",title:"Play (Space)"}),o=ee("span",{className:"tm"}),a=ee("input",{type:"range",min:"0",max:"1",step:"0.01",value:"0"});a.setAttribute("aria-label","Time in the animation");let l=ee("div",{className:"ticks"}),c=ee("span",{className:"tm"}),h=ee("select",{className:"sel",title:"Speed"});for(let[G,$]of[["0.25","0.25\xD7"],["0.5","0.5\xD7"],["1","1\xD7"],["2","2\xD7"]])h.append(new Option($,G,!1,G==="1"));let u=(G,$,ne,_e)=>{let pe=ee("button",{className:"tgl",title:ne},Et($,14,1.9),G);return pe.setAttribute("aria-pressed",String(_e)),pe},d=u("Camera","camera","Follow the animation's camera. Off: rotate freely, the parts still move",!0),f=u("Loop","loop","Start over at the end",!1),g=u("Texts","text","Show titles, subtitles and labels of the animation",!0),x=ee("button",{className:"ibtn s",title:"Close the animation and show the model",ariaLabel:"Close the animation"},Et("x",15,2));i.append(s,o,ee("div",{className:"scrub"},a,l),c,ee("span",{className:"vsep"}),h,d,f,g,ee("span",{className:"vsep"}),x);let p=null,m=!1,y=0,b=!1,v=0,_=0,E=!0,S=!1,A=!0,w=0,M=0,C=()=>({type:"anim_state",active:m,id:p?.id??null,name:p?.name??null,t:+y.toFixed(3),duration:p?.data.duration??0,playing:b,follow:E,loop:S,texts:A,speed:Number(h.value||1),steps:p?jx(p.data):[],stepsFromSubtitles:p?(p.data.meta.captions??[]).some(G=>G.text):!1}),I=(G=!0)=>{let $=performance.now();!G&&$-M<120||(M=$,n(C()))},N=()=>{s.replaceChildren(Et(b?"pause":"play",16,2.2)),s.setAttribute("aria-label",b?"Pause":"Play"),s.title=b?"Pause (Space)":"Play (Space)"},k=G=>{if(!A){e.setPainter(null);return}e.setPainter(($,ne,_e,pe)=>Do($,ne,_e,{caption:G.caption,title:G.title,captionLift:(i.offsetHeight+34)*(ne/Math.max(1,t.clientWidth)),labels:G.labels.map(re=>({text:re.text,p:pe(re.at)})).filter(re=>re.p).map(re=>({text:re.text,x:re.p.x,y:re.p.y}))}))},U=()=>{if(!p)return;let G=p.data.frame(y),$=new Map(e.partList().map(pe=>[pe.name,pe.id])),ne=pe=>new Set([...pe].map(re=>$.get(re)).filter(re=>!!re)),_e=new Map;for(let[pe,re]of G.poses){let We=$.get(pe);We&&_e.set(We,re)}e.setPoses(_e),e.setAnimState({hidden:ne(G.hidden),ghost:ne(G.ghost),highlight:ne(G.highlight)}),E&&e.setCamera(G.camera.position,G.camera.target),k(G),a.value=String(y),a.style.setProperty("--done",`${(y/Math.max(p.data.duration,1e-6)*100).toFixed(2)}%`),o.textContent=`${y.toFixed(1)} s`,I(!1)},F=()=>{b=!1,cancelAnimationFrame(v),N(),I()},Q=()=>{if(!p||b)return;y>=p.data.duration-1e-6&&(y=0),b=!0,_=performance.now(),N(),I();let G=()=>{if(!b||!p)return;let $=performance.now();y+=($-_)/1e3*Number(h.value||1),_=$;let ne=p.data.duration;if(y>=ne)if(S)y=y%Math.max(ne,.001);else{y=ne,U(),F();return}U(),v=requestAnimationFrame(G)};v=requestAnimationFrame(G)},X=G=>{p&&(y=Math.max(0,Math.min(p.data.duration,G)),U(),I())},Z=G=>{E=G,d.setAttribute("aria-pressed",String(G)),G&&p&&U(),I()},se=G=>{A=G,g.setAttribute("aria-pressed",String(G)),p&&k(p.data.frame(y)),I()},ue=G=>{S=G,f.setAttribute("aria-pressed",String(G)),I()},Me=()=>{m&&(w++,m=!1,i.hidden=!0,F(),e.setPoses(null),e.setAnimState(null),e.setPainter(null),p=null,I())};async function Ue(G,$,ne,_e=0){let pe=++w;m||(r.beforeOn(),j());try{let re=await Io.parse(await r.fetchBinary(G));if(pe!==w)return;let We=p?.id!==$;p={id:$,name:ne,data:re},m=!0,i.hidden=!1,We&&(F(),Z(!re.meta.cameraAuto),y=_e),a.max=String(re.duration),a.step=String(Math.min(.01,re.duration/1e3)),y=Math.min(y,re.duration),l.replaceChildren(...jx(re).map(O=>{let ae=ee("span",{className:"cm",title:O.text});return ae.style.left=`${(O.start/Math.max(re.duration,1e-6)*100).toFixed(2)}%`,ae})),c.textContent=`${re.duration.toFixed(1)} s`,N(),U(),I()}catch(re){if(pe!==w)return;n({type:"anim_error",message:re instanceof Error?re.message:String(re)})}}s.addEventListener("click",()=>b?F():Q()),a.addEventListener("input",()=>{F(),X(Number(a.value))}),h.addEventListener("change",()=>{_=performance.now(),I()}),d.addEventListener("click",()=>Z(!E)),f.addEventListener("click",()=>ue(!S)),g.addEventListener("click",()=>se(!A)),x.addEventListener("click",()=>Me()),window.addEventListener("keydown",G=>{!m||G.target?.closest?.("input, textarea, select")||document.querySelector("#markup:not([hidden])")||G.key===" "&&!G.ctrlKey&&(G.preventDefault(),b?F():Q())});let ye=new ko(e),Oe=ee("div",{className:"float tbar",hidden:!0,ariaLabel:"Analysis"});Oe.setAttribute("role","toolbar");let K=ee("span",{className:"nm"}),te=ee("select",{className:"sel",title:"Shown quantity"}),we=ee("select",{className:"sel",title:"Deformation"}),Ne=ee("button",{className:"tgl",title:"Show supports and loads of the load case"},Et("target",14,1.9),"Load case");Ne.setAttribute("aria-pressed","true");let Te=ee("button",{className:"ibtn s",title:"Close the analysis and show the model",ariaLabel:"Close the analysis"},Et("x",15,2));Oe.append(K,ee("span",{className:"grow"}),te,we,Ne,ee("span",{className:"vsep"}),Te);let He=ee("span",{className:"rs-tip-dot"}),B=ee("b"),L=ee("div",{className:"rs-tip-n"}),be=ee("div",{className:"rs-tip",hidden:!0},ee("div",{className:"rs-tip-v"},He,B),L);t.append(i,Oe,be);let de=!1,ge="",ce="auto",Ye="mm",Se=0,Ve=null,ot=(G,$,ne=2)=>{let _e=G,pe=$,re=ne;return Ye==="in"&&($==="mm"?(_e=G/s1,pe="in",re=ne+1):$==="MPa"&&(_e=G*145.0377377,pe="psi",re=Math.max(0,ne-2))),`${(+_e.toFixed(re)).toLocaleString("en-US")}${pe==="\xB0"?"\xB0":pe?` ${pe}`:""}`},at=G=>{let $=ye.view;if(!$)return"";if($.fem){let ne=G.value>=99?"over 99":(+G.value.toFixed(2)).toLocaleString("en-US");return[ye.field==="stress"&&G.stress!=null?ot(G.stress,"MPa",1):null,ye.field==="disp"&&G.disp!=null?ot(G.disp,"mm",3):null,`Safety ${ne}`,ye.field!=="stress"&&G.stress!=null?ot(G.stress,"MPa",1):null,ye.field!=="disp"&&G.disp!=null?ot(G.disp,"mm",3):null].filter(Boolean).join(" \xB7 ")}return ot(ye.shown(G),$.unit,$.unit==="\xB0"?1:2)},D=()=>{let G=ye.view;return{type:"result_state",active:de,id:ge,field:ye.field,fields:["value","stress","disp","press"].filter($=>ye.available($)),scale:ye.scale,autoScale:ye.autoScale,bcs:ye.bcsVisible,fem:ye.isFem,rangeMode:ce,range:G?G.range:null,probe:Ve}},R=()=>n(D()),V=()=>{let G=ye.view;if(!G||!de){e.setPainter(null);return}let $=ye.deformNote();e.setPainter((ne,_e,pe)=>Do(ne,_e,pe,{legend:G,legendNote:$}))},J=()=>{let G=ye.isFem;te.hidden=!G,we.hidden=!G||ye.autoScale<=0,Ne.hidden=!G,te.replaceChildren(...["value","stress","disp","press"].filter(ne=>ye.available(ne)).map(ne=>new Option(i1[ne],ne))),te.value=ye.field;let $=[[0,"Undeformed"],[1,"Deform 1\xD7"]];ye.autoScale>1&&$.push([ye.autoScale,`Deform ${ye.autoScale.toLocaleString("en-US",{maximumFractionDigits:0})}\xD7`]),we.replaceChildren(...$.map(([ne,_e])=>new Option(_e,String(ne)))),we.value=String(ye.scale),Ne.setAttribute("aria-pressed",String(ye.bcsVisible)),K.textContent=ye.view?.title??""},oe=()=>{let G=ye.field;ye.setDisplay(G,ce==="minmax"?ye.dataRange(G):null),V(),J(),R()};function j(){de&&(Se++,de=!1,Oe.hidden=!0,be.hidden=!0,Ve=null,ye.hide(),e.setPainter(null),R())}async function De(G,$){let ne=++Se;de||(r.beforeOn(),Me());try{let _e=await r.fetchBinary(G);if(ne!==Se)return;if(await ye.show(_e),ne!==Se){ye.hide();return}de=!0,ge=$,Ve=null,Oe.hidden=!1,ce="auto",oe()}catch(_e){if(ne!==Se)return;n({type:"result_error",message:_e instanceof Error?_e.message:String(_e)})}}te.addEventListener("change",()=>{ye.setDisplay(te.value,null),ce="auto",oe()}),we.addEventListener("change",()=>{ye.setScale(Number(we.value)),be.hidden=!0,V(),R()}),Ne.addEventListener("click",()=>{ye.setBcsVisible(!ye.bcsVisible),J(),R()}),Te.addEventListener("click",()=>j());let fe=G=>{if(!de||G.buttons){be.hidden=!0;return}let $=ye.probe(G.clientX,G.clientY),ne=ye.view;if(!$||!ne){be.hidden=!0;return}let _e=No(ye.shown($),ne).map(Math.round);He.style.background=`rgb(${_e.join(",")})`,B.textContent=at($),L.textContent=$.name,be.hidden=!1;let pe=t.getBoundingClientRect();be.style.transform=`translate(${Math.round(Math.min(G.clientX-pe.left+14,pe.width-be.offsetWidth-8))}px, ${Math.round(Math.max(4,G.clientY-pe.top-be.offsetHeight-10))}px)`};t.addEventListener("pointermove",fe),t.addEventListener("pointerleave",()=>{be.hidden=!0}),t.addEventListener("click",G=>{if(!de)return;let $=ye.probe(G.clientX,G.clientY);$&&(Ve=$,R(),n({type:"result_probe",probe:$,text:at($)}))});function Ie(G){let $=e.viewState(),ne=new T(G[0],G[1],G[2]),_e=new T($.dir[0],$.dir[1],$.dir[2]);e.setCamera(ne.clone().addScaledVector(_e,Math.max(5,$.dist*.6)),ne)}return{handle(G){switch(G.type){case"anim_show":return Ue(String(G.url),String(G.id),String(G.name??""),Number(G.at)||0),!0;case"anim_hide":return Me(),!0;case"anim_play":return Q(),!0;case"anim_pause":return F(),!0;case"anim_toggle":return b?F():Q(),!0;case"anim_seek":return F(),X(Number(G.t)||0),!0;case"anim_follow":return Z(!!G.on),!0;case"anim_loop":return ue(!!G.on),!0;case"anim_texts":return se(!!G.on),!0;case"anim_speed":return h.value=String(G.value),_=performance.now(),I(),!0;case"anim_state_request":return I(),!0;case"result_show":return De(String(G.url),String(G.id)),!0;case"result_hide":return j(),!0;case"result_field":return ye.setDisplay(G.field,null),ce="auto",oe(),!0;case"result_range":return ce=G.mode==="minmax"?"minmax":"auto",oe(),!0;case"result_scale":return ye.setScale(Number(G.scale)||0),V(),J(),R(),!0;case"result_bcs":return ye.setBcsVisible(!!G.on),J(),R(),!0;case"result_units":return Ye=G.units==="in"?"in":"mm",!0;case"result_spot":return Array.isArray(G.at)&&G.at.length>=3&&Ie(G.at.map(Number)),!0;case"result_state_request":return R(),!0;default:return!1}},modelChanged(){m&&U(),de&&V()},state:()=>({anim:C(),result:D()})}}var Jx={iso:[.8,-1.2,.9],front:[0,-1,0],back:[0,1,0],top:[0,0,1],bottom:[0,0,-1],right:[1,0,0],left:[-1,0,0]};function Qx(r){let{post:e,fetchBinary:t}=r,n=null,i=null;function s(){if(n&&i)return{viewer:n,results:i};let g=document.createElement("div");return g.setAttribute("aria-hidden","true"),g.style.cssText="position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;overflow:hidden;z-index:-1",g.append(Object.assign(document.createElement("style"),{textContent:".v-overlay{display:none}"})),document.body.append(g),n=new Co(g,{pixelRatio:1}),i=new ko(n),{viewer:n,results:i}}function o(g,x,p){let m=g.partList(),y=new Set;for(let b of x){let v=b.trim().replace(/^\/+|\/+$/g,""),_=m.filter(E=>E.name===b.trim());if(_.length||(_=m.filter(E=>E.group&&(E.group===v||E.group.startsWith(`${v}/`)))),!_.length){let E=v.lastIndexOf("/");E>0&&(_=m.filter(S=>S.name===v.slice(E+1)&&S.group===v.slice(0,E)))}if(!_.length){let E=m.slice(0,30).map(A=>`'${A.name}'`).join(", ")+(m.length>30?" ...":""),S=[...new Set(m.flatMap(A=>(A.group??"").split("/").map((w,M,C)=>C.slice(0,M+1).join("/")).filter(Boolean)))].sort();throw new Error(`${p} '${b}' does not exist in the model. Parts: ${E}.${S.length?` Groups: ${S.map(A=>`'${A}'`).join(", ")}.`:""}`)}for(let E of _)y.add(E.id)}return[...y]}async function a(g,x){let{viewer:p,results:m}=g;m.hide(),p.setPoses(null),p.setAnimState(null),p.setPainter(null),p.clear(),p.resizeTo(x.width,x.height),await p.load(await t(x.model));let y=x.result?await m.show(await t(x.result)):null,b=x.anim?await Io.parse(await t(x.anim)):null,v=new Map(p.partList().map(S=>[S.name,S.id]));x.only.length&&p.isolate(o(p,x.only,"--only")),x.hide.length&&p.setVisible(o(p,x.hide,"--hide"),!1);let _=x.fit.length?o(p,x.fit,"--fit"):void 0,E={dir:x.dir?new T(...x.dir):null,view:x.view??"iso",fit:_,zoom:x.zoom,forced:!!x.view||!!x.dir||!!_||x.zoom!==1};return{anim:b,legend:y,ids:v,look:E}}let l=(g,x)=>g.viewFrom(x.dir??new T(...Jx[x.view]??Jx.iso),x.fit,x.zoom);function c(g,x,p,m,y){let{viewer:b,results:v}=g,_={legend:x.legend,legendNote:x.legend?v.deformNote():null,stamp:m},E=[];if(x.anim){let S=x.anim.frame(p),A=M=>new Set([...M].map(C=>x.ids.get(C)).filter(C=>!!C)),w=new Map;for(let[M,C]of S.poses){let I=x.ids.get(M);I&&w.set(I,C)}b.setPoses(w),b.setAnimState({hidden:A(S.hidden),ghost:A(S.ghost),highlight:A(S.highlight)}),y?l(b,x.look):b.setCamera(S.camera.position,S.camera.target),_={..._,caption:S.caption,title:S.title},E=S.labels}else l(b,x.look);return b.setPainter((S,A,w,M)=>Do(S,A,w,{..._,labels:E.map(C=>({text:C.text,p:M(C.at)})).filter(C=>C.p).map(C=>({text:C.text,x:C.p.x,y:C.p.y}))})),b.snapshot()}function h(g,x,p){let m=x.anim,[y,b]=p.grid,v=y*b,_=p.width,E=p.height,S=6,A=Math.round(Math.max(28,E*.12)),w=document.createElement("canvas");w.width=y*_+(y+1)*S,w.height=A+b*E+(b+1)*S;let M=w.getContext("2d");M.fillStyle="#121417",M.fillRect(0,0,w.width,w.height),M.fillStyle="#e6e8eb",M.font=`600 ${Math.round(A*.45)}px "IBM Plex Sans", "Segoe UI", sans-serif`,M.textBaseline="middle",M.fillText(`${m.meta.name} \xB7 ${Ff(m.duration)} \xB7 ${v} stills`,S*2,A/2+S/2);for(let C=0;C<v;C++){let I=v===1?0:m.duration*C/(v-1);M.drawImage(c(g,x,I,Ff(I),x.look.forced),S+C%y*(_+S),A+S+Math.floor(C/y)*(E+S),_,E)}return w}function u(g){return new Promise((x,p)=>g.toBlob(m=>{if(!m){p(new Error("Could not create the PNG"));return}let y=new FileReader;y.onload=()=>x(String(y.result)),y.onerror=()=>p(new Error("Could not read the PNG")),y.readAsDataURL(m)},"image/png"))}async function d(g){let x=s(),p=await a(x,g);if(g.kind==="still")return{data:await u(c(x,p,p.anim?Math.min(g.at,p.anim.duration):0,null,p.look.forced))};if(!p.anim)throw new Error("A contact sheet needs an animation.");return{data:await u(h(x,p,g))}}let f=Promise.resolve();return{handle(g){if(g.type!=="render_job")return!1;let x=g;return f=f.then(async()=>{try{let p=await d(x);e({type:"ext",op:"render_done",id:x.id,ok:!0,data:p.data,warnings:[]})}catch(p){e({type:"ext",op:"render_done",id:x.id,ok:!1,error:p instanceof Error?p.message:String(p),warnings:[]})}}),!0}}}var e0=`/* Generated by scripts/extract-css.mjs from app/src/renderer/style.css (the Electron app). Do not edit by hand,
   put Rust app specific rules into viewer-extra.css. */

:root {
  color-scheme:dark; /* nur dunkles Farbschema: Scrollleisten und Eingabefelder des Systems passen sich an */
  --bg:#121417; --s1:#16181c; --s2:#1b1e23; --s3:#232830; --line:#262a31; --line2:#2d323a;
  --tx:#e6e8eb; --tx2:#a3acb6; --tx3:#7f8994; --term:#0f1114;
  --acc:#f29a38; --acc-tx:#f6b46a; --acc-tint:rgba(242,154,56,.14); --acc-line:rgba(242,154,56,.45);
  --vio:#9aa6ff; --vio-tint:rgba(154,166,255,.14);
  --ok:#5cc98b; --warn:#e8c547; --err:#f07470; --err-tint:rgba(240,116,112,.12);
  /* Stiftfarben der Markierung (landen im Bild f\xFCr den Agenten, keine Bedeutung in der Oberfl\xE4che) */
  --mk-orange:var(--acc); --mk-red:#f0524d; --mk-pink:#f47ab4; --mk-violet:#a78bfa; --mk-blue:#5ea8ff;
  --mk-cyan:#2fd0c0; --mk-green:#4fcf7f; --mk-yellow:#f7d046; --mk-white:#f4f5f6; --mk-black:#121417;
  --sans:'IBM Plex Sans','Segoe UI',system-ui,sans-serif; --mono:'IBM Plex Mono',Consolas,'Cascadia Mono',monospace;
  --shadow:0 10px 30px rgba(0,0,0,.35);
}
* { box-sizing:border-box; }
html, body { margin:0; height:100%; background:var(--bg); color:var(--tx); font:13px/1.4 var(--sans); overflow:hidden; }
button { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
button:disabled { cursor:default; }
button:focus-visible, [tabindex]:focus-visible, input:focus-visible { outline:2px solid var(--acc); outline-offset:1px; }
svg.ic { display:block; flex-shrink:0; }
code { font-family:var(--mono); font-size:.95em; }
[hidden] { display:none !important; }
.grow { flex-grow:1; }
.c2 { color:var(--tx2); } .c3 { color:var(--tx3); }
.small { font-size:12px; }
.strong { font-weight:500; }
.dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; display:inline-block; background:var(--tx3); }

.spin { animation:spin 1s linear infinite; color:var(--acc); display:flex; }
@keyframes spin { to { transform:rotate(360deg); } }

.btn { display:flex; align-items:center; gap:7px; height:30px; padding:0 10px; border:1px solid var(--line2); border-radius:6px; white-space:nowrap; flex-shrink:0; }
.btn:hover:not(:disabled), .btn[aria-expanded=true] { background:var(--s3); }
.btn.sm { height:28px; padding:0 9px; font-size:12px; gap:6px; }
.btn.primary { background:var(--acc); border-color:var(--acc); color:#1b1206; font-weight:600; gap:10px; padding:0 12px; }
.btn.primary:hover:not(:disabled) { background:#f5a84f; }
.btn.primary .kbd { font-size:11px; font-weight:500; color:#5a3a12; }
.btn.primary.busy, .btn.primary.busy:disabled { background:var(--acc-tint); border-color:var(--acc-line); color:var(--acc-tx); gap:8px; }
.btn.acc { background:var(--acc-tint); border-color:var(--acc-line); color:var(--acc-tx); font-weight:500; }
.btn.acc:hover:not(:disabled) { background:rgba(242,154,56,.22); }
.btn.vio { background:var(--vio); border-color:var(--vio); color:#141733; font-weight:600; }
.btn.vio:hover:not(:disabled) { background:#aeb7ff; }
.btn.ghost { border-color:transparent; }
.btn:disabled { color:#5d6671; border-color:var(--line); }
.ibtn { width:30px; height:30px; display:flex; align-items:center; justify-content:center; border-radius:6px; color:var(--tx2); flex-shrink:0; }
.ibtn.s { width:26px; height:26px; }
.ibtn:hover:not(:disabled) { background:var(--s3); color:var(--tx); }

#viewer { flex:1; position:relative; overflow:hidden; min-height:120px; container-type:inline-size; container-name:viewer;
  background:radial-gradient(ellipse at 52% 44%, #272c34 0%, #1b1e23 60%, #16181c 100%); }
#viewer > canvas { position:absolute; inset:0; width:100%; height:100%; display:block; transition:opacity .2s; }
#viewer.dim > canvas { opacity:.35; filter:grayscale(.5); }
#viewer.preview::after, #viewer.fileview::after { content:''; position:absolute; inset:0; border:2px solid var(--vio); pointer-events:none; z-index:6; }
#viewer-msg { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); color:var(--tx2); pointer-events:none; white-space:pre-wrap; text-align:center; z-index:1; max-width:70%; }
#viewer-msg.error { color:var(--err); }
/* Ladeanzeige (busy.ts): deckt den Viewer ab, bis die Explosion bereit ist. Unter Banner und Markierung */
.vbusy { position:absolute; inset:0; z-index:5; display:flex; align-items:center; justify-content:center; background:rgba(18,20,23,.45); }
.vb-card { position:static; width:min(340px, calc(100% - 32px)); }
.vb-hd { display:flex; align-items:center; gap:9px; padding:12px 14px 4px; }
.vb-hd b { font-size:14px; }
.vb-sub { padding:0 14px; min-height:18px; font-size:12px; color:var(--tx2); overflow-wrap:anywhere; }
.vb-bar { position:relative; height:4px; margin:10px 14px 0; border-radius:2px; background:var(--s3); overflow:hidden; }
.vb-bar > div { height:100%; width:0; background:var(--acc); transition:width .15s; }
/* \xDCber Startseite und Men\xFCs (40), unter den Meldungen (60): ein CadQuery-Skript kommt herein */
.appbusy { position:fixed; z-index:50; background:rgba(8,9,11,.6); }
.appbusy .appbusy-note { padding-top:10px; padding-bottom:12px; }
.vb-bar.indet > div { width:35%; position:absolute; animation:vb-run 1.2s ease-in-out infinite; transition:none; }
@keyframes vb-run { from { left:-35%; } to { left:100%; } }
.float { position:absolute; z-index:2; background:rgba(24,27,31,.95); border:1px solid var(--line2); border-radius:10px; box-shadow:var(--shadow); }

/* Strukturbaum ganz oben links im Viewer (E82, tree.ts). Ohne Hintergrund wie in CATIA: nur Schrift, Striche und Symbole, mit
   dunklem Rand, damit sie \xFCber jedem Teil und jeder Ergebnisfarbe lesbar bleiben. Nur die Zeile unter der Maus hellt auf.
   Je Zeile erst die Baumstriche, dann Pfeil (Gruppe), Auge und Halbkreis, dann der Name. H\xF6chstens halb so hoch wie das Bild. */
.tree { --trl:rgba(230,232,235,.3); position:absolute; left:12px; top:12px; z-index:4; display:flex; flex-direction:column; max-height:calc(50% - 12px);
  font-size:12.5px; color:var(--tx); font-variant-numeric:tabular-nums; white-space:nowrap;
  text-shadow:0 0 1px #0a0b0d, 0 0 2px #0a0b0d, 0 0 4px rgba(10,11,13,.9), 0 0 8px rgba(10,11,13,.6); }
.tree svg.ic { filter:drop-shadow(0 0 1px #0a0b0d) drop-shadow(0 0 2px #0a0b0d) drop-shadow(0 0 5px rgba(10,11,13,.7)); }
.tree.open { width:max-content; min-width:230px; max-width:min(340px, 46%); }
.tr-hd { display:flex; align-items:center; gap:2px; height:28px; flex-shrink:0; }
.tr-toggle { display:flex; align-items:center; gap:6px; height:28px; padding:0 8px 0 4px; border-radius:6px; min-width:0; }
.tr-toggle:hover { background:rgba(255,255,255,.09); }
.tr-toggle .chev { width:14px; display:flex; justify-content:center; color:var(--tx2); }
.tr-toggle .ico { display:flex; color:var(--tx2); }
.tr-toggle b { font-weight:500; overflow:hidden; text-overflow:ellipsis; max-width:260px; }
.tr-toggle .n { color:var(--tx2); font-size:12px; }
.tr-hd .sp { flex:1; }
.tree .hb { width:24px; height:24px; display:flex; align-items:center; justify-content:center; border-radius:5px; color:var(--tx2); flex-shrink:0; }
.tree .hb:hover { background:rgba(255,255,255,.09); color:var(--tx); }
.tr-search { display:flex; align-items:center; gap:7px; height:30px; flex-shrink:0; margin:0 0 4px; padding:0 3px 0 8px; border:1px solid var(--acc-line); border-radius:6px;
  background:var(--bg); color:var(--tx3); text-shadow:none; }
.tr-search svg.ic { filter:none; }
.tr-search input { flex:1; min-width:60px; height:26px; border:0; outline:0; background:none; color:var(--tx); font:inherit; padding:0; }
.tr-search input::-webkit-search-cancel-button { display:none; }
.tr-hits { font-size:12px; color:var(--tx3); }
.tr-rows { flex:1 1 auto; min-height:0; overflow:auto; padding:0 0 2px; }
/* Schlanke Scrollleisten ohne Pfeile im Baum und in den Reitern Analysis und Animation. Im Baum kaum zu sehen, solange die Maus
   nicht dar\xFCber ist: Er soll so wenig wie m\xF6glich im Weg sein */
.tr-rows::-webkit-scrollbar, .cx-scroll::-webkit-scrollbar, .al::-webkit-scrollbar { width:6px; height:6px; }
.tr-rows::-webkit-scrollbar-button, .cx-scroll::-webkit-scrollbar-button, .al::-webkit-scrollbar-button { display:none; width:0; height:0; }
.tr-rows::-webkit-scrollbar-track, .cx-scroll::-webkit-scrollbar-track, .al::-webkit-scrollbar-track { background:transparent; }
.tr-rows::-webkit-scrollbar-thumb { border-radius:3px; background:rgba(230,232,235,.14); }
.tree:hover .tr-rows::-webkit-scrollbar-thumb { background:rgba(230,232,235,.32); }
.cx-scroll::-webkit-scrollbar-thumb, .al::-webkit-scrollbar-thumb { border-radius:3px; background:var(--line2); }
.cx-scroll::-webkit-scrollbar-thumb:hover, .al::-webkit-scrollbar-thumb:hover, .tr-rows::-webkit-scrollbar-thumb:hover { background:#4a525d; }
.tr-row { display:flex; align-items:center; height:24px; border-radius:5px; padding:0 8px 0 4px; }
.tr-row:hover { background:rgba(255,255,255,.09); }
.tr-row:hover .tg { opacity:1; }
/* Baumstriche je Ebene: v l\xE4uft weiter, t zweigt ab, l zweigt als letzter ab, h f\xFChrt bei Teilen bis zu den Kn\xF6pfen */
.tr-row .br { display:flex; align-self:stretch; flex-shrink:0; }
.tr-row .br i { position:relative; width:14px; }
.tr-row .br i::before, .tr-row .br i::after { box-shadow:0 0 0 1px rgba(10,11,13,.35); }
.tr-row .br i.v::before, .tr-row .br i.t::before { content:''; position:absolute; left:6px; top:0; bottom:0; width:1px; background:var(--trl); }
.tr-row .br i.l::before { content:''; position:absolute; left:6px; top:0; height:12px; width:1px; background:var(--trl); }
.tr-row .br i.t::after, .tr-row .br i.l::after { content:''; position:absolute; left:6px; right:0; top:12px; height:1px; background:var(--trl); }
.tr-row .br i.h::after { content:''; position:absolute; left:0; right:3px; top:12px; height:1px; background:var(--trl); }
.tr-row .chev { width:14px; height:22px; display:flex; align-items:center; justify-content:center; color:var(--tx2); flex-shrink:0; }
/* Kn\xF6pfe immer zu sehen, aber leise. Hell ist nur, was gerade wirkt: ausgeblendet oder transparent (orange) */
.tr-row .tg { width:20px; height:22px; display:flex; align-items:center; justify-content:center; border-radius:5px; color:var(--tx2); opacity:.6; flex-shrink:0; }
.tr-row .tg:hover { background:rgba(255,255,255,.12); color:var(--tx); }
.tr-row .tg.gh { margin-right:5px; }
.tr-row .tg.eye.on { opacity:1; color:var(--tx); }
.tr-row .tg.gh.on { opacity:1; color:var(--acc-tx); }
.tr-row .tg.gh.partly { opacity:.8; color:var(--acc-tx); } /* nur ein Teil der Gruppe ist transparent */
.tr-row .nm { overflow:hidden; text-overflow:ellipsis; min-width:0; text-align:left; height:22px; }
.tr-row.gr .nm { font-weight:500; }
.tr-row .cnt { margin-left:6px; color:var(--tx2); font-size:12px; }
.tr-row.off .nm { color:var(--tx3); }
.tr-row.sel .nm { color:var(--acc-tx); font-weight:500; }
.tr-hint { padding:4px 8px; color:var(--tx2); }
/* Components (other models inside this one): chain = linked, copy symbol = independent copy. Yellow: the original has
   changed, a click updates. Dimmed: the original is not found */
.tr-row .tr-comp { display:flex; align-items:center; gap:3px; height:18px; margin-left:6px; padding:0 4px; border-radius:4px; color:var(--tx2); flex-shrink:0; font-size:11.5px; }
.tr-row .tr-comp.outdated { color:var(--warn); box-shadow:inset 0 0 0 1px rgba(232,197,71,.5); cursor:pointer; text-shadow:none; background:rgba(10,11,13,.55); }
.tr-row .tr-comp.outdated:hover { background:rgba(232,197,71,.18); }
.tr-row .tr-comp.missing { color:var(--tx3); }
.tr-note { display:flex; flex-direction:column; gap:2px; flex-shrink:0; margin:0 0 4px; }
.tr-note-row { display:flex; align-items:center; gap:6px; min-height:26px; padding:0 3px 0 8px; border-radius:6px; font-size:12px; background:rgba(10,11,13,.72); text-shadow:none; }
.tr-note-row svg.ic { filter:none; flex-shrink:0; }
.tr-note-row span { overflow:hidden; text-overflow:ellipsis; max-width:260px; }
.tr-note-row.warn { color:var(--warn); box-shadow:inset 0 0 0 1px rgba(232,197,71,.45); }
.tr-note-row.miss { color:var(--tx2); box-shadow:inset 0 0 0 1px var(--line2); }
.tr-upd { margin-left:auto; height:22px; padding:0 9px; border-radius:5px; color:#1b1206; background:var(--acc); font-weight:600; flex-shrink:0; }
.tr-upd:hover { filter:brightness(1.1); }
.tr-ft { display:flex; align-items:center; gap:6px; height:26px; flex-shrink:0; padding:0 4px; font-size:12px; color:var(--tx2); }
.tr-ft button { margin-left:auto; height:22px; padding:0 8px; border-radius:5px; color:var(--acc-tx); }
.tr-ft button:hover { background:rgba(255,255,255,.09); }
.sw { width:10px; height:10px; border-radius:3px; flex-shrink:0; display:inline-block; box-shadow:inset 0 0 0 1px rgba(255,255,255,.18); }

/* Obere Reihe (Entwurf 2, E82): links Platz f\xFCr den Baum, in der Mitte die Werkzeuge, rechts Platz f\xFCr den W\xFCrfel */
.vtop { position:absolute; left:12px; right:12px; top:12px; z-index:3; display:flex; align-items:flex-start; gap:12px; pointer-events:none; }
.vtop > * { pointer-events:auto; }
.vtop > .float { position:relative; }
.vtop .cubespace { width:120px; flex-shrink:0; pointer-events:none; }
.vtop .treespace { flex-shrink:0; pointer-events:none; }
.dock { display:flex; align-items:center; gap:2px; padding:4px; }
.dock button { display:flex; align-items:center; gap:7px; height:32px; padding:0 10px; border-radius:7px; white-space:nowrap; }
.dock button:hover:not(:disabled), .dock button[aria-expanded=true] { background:var(--s3); }
.dock button:disabled { color:#5d6671; }
.vsep { width:1px; height:20px; background:var(--line2); margin:0 3px; flex-shrink:0; }
@container viewer (max-width: 720px) { .dock .lbl { display:none; } .dock button { padding:0 8px; gap:3px; } }
/* Neben dem aufgeklappten Baum wird es eng: nur Symbole (main.ts fitDock) */
.dock.compact .lbl { display:none; }
.dock.compact button { padding:0 9px; gap:3px; }

.cube { position:absolute; top:12px; right:14px; z-index:2; display:flex; flex-direction:column; align-items:center; gap:8px; }
.cube-view { width:116px; height:116px; }
.cube-view canvas { display:block; cursor:grab; }
.chips.views .chip { min-width:62px; }
.vbtns { display:flex; flex-direction:column; gap:2px; padding:3px; background:rgba(24,27,31,.95); border:1px solid var(--line2); border-radius:9px; }
.vbtns button { width:30px; height:30px; display:flex; align-items:center; justify-content:center; border-radius:6px; color:#c9ced4; }
.vbtns button:hover { background:var(--s3); }
.vbtns button[aria-pressed="true"] { background:var(--acc-tint); color:var(--acc-tx); }

/* Karten unten links (Entwurf 2): Auswahl, Messen, Schnitt, Explosion, Animation und Analyse stapeln sich nach oben */
.cards { position:absolute; left:12px; bottom:12px; z-index:2; width:360px; display:flex; flex-direction:column-reverse; gap:8px; pointer-events:none; }
.cards > .float { position:relative; left:auto; right:auto; top:auto; bottom:auto; width:auto; flex-shrink:0; pointer-events:auto; box-shadow:0 6px 18px rgba(0,0,0,.3); }
@container viewer (max-width: 560px) { .cards { right:12px; width:auto; } }
.selcard { overflow:hidden; }
.dock button[aria-pressed=true] { background:var(--acc-tint); color:var(--acc-tx); font-weight:500; }

/* Messen (E9): Karte unten links statt der Auswahlkarte, Punkte und Beschriftung als HTML \xFCber dem Bild */
#viewer.measuring #selcard { display:none; }
.mcard { overflow:hidden; }
.mc-hd { display:flex; align-items:center; gap:8px; padding:10px 8px 6px 14px; }
.mc-hd b { font-size:14px; }
.mc-ico { color:var(--acc-tx); display:flex; }
.mc-body { padding:0 0 4px; }
.mc-hint { padding:2px 14px 6px; font-size:12px; color:var(--tx3); }
/* Vorbereitung des Messens (Messdienst, Geometrie): Zeile mit Sekunden und laufendem Balken */
.mc-load { padding:2px 0 10px; }
.mc-load-hd { display:flex; align-items:center; gap:8px; padding:0 14px; font-size:12px; color:var(--tx2); }
.mc-load .vb-bar { margin-top:8px; }
.mc-err { margin:2px 12px 6px; padding:8px 10px; border-radius:6px; background:var(--err-tint); color:#ffc4c0; font-size:12px; }
.mc-title { display:flex; align-items:baseline; gap:8px; padding:2px 14px 6px; min-width:0; }
.mc-title b { font-size:13px; white-space:nowrap; }
.mc-title span { font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mc-row { display:flex; justify-content:space-between; gap:12px; padding:3px 14px; font-size:12.5px; color:var(--tx2); }
.mc-row .v { font-family:var(--mono); font-size:12px; color:var(--tx); white-space:nowrap; }
.mc-main { display:flex; align-items:baseline; justify-content:space-between; gap:12px; padding:2px 14px 8px; color:var(--tx2); font-size:12.5px; }
.mc-main b { font:600 20px var(--mono); color:var(--acc-tx); white-space:nowrap; }
.mc-sub { padding:0 14px 4px; font:11.5px var(--mono); color:var(--tx3); text-align:right; }
.mc-sep { height:1px; background:var(--line); margin:6px 12px; }
.mc-ent { display:flex; gap:8px; padding:2px 14px; font-size:12px; color:var(--tx2); min-width:0; }
.mc-ent b { color:var(--acc-tx); }
.mc-ent span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.v-overlay { position:absolute; inset:0; pointer-events:none; z-index:1; overflow:hidden; }
/* Beschriftung der Hauptachsen (Farbe je Achse wie am ViewCube, im Code gesetzt) */
.v-axis { position:absolute; left:0; top:0; margin:-8px 0 0 -4px; font:700 12px/1 var(--mono, monospace); text-shadow:0 0 3px #000, 0 0 2px #000; }
/* Rahmenauswahl (Alt + links ziehen): durchgezogen von links nach rechts (ganz darin), gestrichelt von rechts nach links (angeschnitten) */
.v-box { position:absolute; z-index:2; pointer-events:none; border:1px solid var(--acc); background:rgba(242,154,56,.08); }
.v-box.cross { border-style:dashed; background:rgba(242,154,56,.05); }

/* Schnitt: Karte im Stapel unten links */
.sectcard { overflow:hidden; }
.seg { display:flex; gap:2px; margin:2px 12px 8px; padding:3px; border:1px solid var(--line2); border-radius:8px; background:var(--term); }
.seg button { flex:1; display:flex; align-items:center; justify-content:center; gap:5px; height:26px; border-radius:5px; color:var(--tx2); font-weight:500; }
.seg button:hover { background:var(--s3); color:var(--tx); }
.seg button[aria-checked=true] { background:var(--acc-tint); color:var(--acc-tx); box-shadow:inset 0 0 0 1px var(--acc-line); }
.seg button.waiting { animation:pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 50% { background:transparent; } }
.sx-pos { display:flex; align-items:center; gap:8px; padding:0 12px 2px 14px; }
.sx-pos label { width:38px; flex-shrink:0; color:var(--tx2); font-size:12px; white-space:nowrap; }
.sx-pos input[type=range] { flex:1; min-width:0; accent-color:var(--acc); height:18px; }
.sx-val { display:flex; align-items:center; gap:4px; flex-shrink:0; }
.sx-val input { width:72px; height:26px; padding:0 6px; border-radius:5px; border:1px solid var(--line2); background:var(--term); color:var(--tx); font:12px var(--mono); text-align:right; }
.sx-val input:disabled, .sx-pos input[type=range]:disabled { opacity:.45; }
.mc-hint.warn { color:var(--warn); }
.v-pt { position:absolute; left:-5px; top:-5px; width:10px; height:10px; border-radius:50%; background:var(--acc); box-shadow:0 0 0 2px var(--bg); }
.v-label { position:absolute; left:0; top:0; margin:-32px 0 0 10px; padding:3px 8px; border-radius:6px; background:rgba(24,27,31,.95);
  border:1px solid var(--acc-line); color:var(--acc-tx); font:600 12.5px var(--mono); white-space:nowrap; }
.sc-hd { display:flex; align-items:center; gap:8px; padding:10px 8px 0 14px; }
.sc-hd b { font-size:14px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.sc-info { font-size:12px; padding:2px 14px 8px; }
.peek { margin:0 10px; border:1px solid var(--line); border-radius:6px; background:var(--term); padding:6px 0 7px; font-size:11px; overflow:hidden; }
.peek:empty { display:none; }
.peek .ph { display:flex; justify-content:space-between; gap:10px; padding:0 10px 3px; font-size:11px; color:var(--tx3); }
.sc-actions { display:flex; flex-wrap:wrap; gap:8px; padding:10px; }
.sc-actions .btn { flex:1 1 auto; justify-content:center; }
/* Sehr schmaler Viewer (Dateien, Code und Agent offen): die Werkzeuge untereinander links neben dem W\xFCrfel, links bleibt der Baum */
@container viewer (max-width: 560px) {
  .vtop { flex-direction:column; align-items:flex-end; gap:8px; left:auto; right:142px; }
  .vtop > .grow, .vtop .cubespace, .vtop .treespace { display:none; }
  .vtop .dock { flex-direction:column; padding:3px; }
  .vtop .dock .vsep { width:20px; height:1px; margin:3px 0; }
}

.v-paint { pointer-events:none; }
/* Karten unten links statt der Auswahlkarte (wie beim Messen). Klicks w\xE4hlen weiter Bauteile. */
#viewer.animating #selcard, #viewer.analyzing #selcard { display:none; }
.an-time { font:12px var(--mono); color:var(--tx2); white-space:nowrap; min-width:92px; text-align:right; }
.vv-bar input[type=range] { flex:1; min-width:0; accent-color:var(--acc); height:18px; }

/* Im Bild (E82): Legende senkrecht am rechten Rand unter dem W\xFCrfel, Darstellung und Abspielen in einer Leiste unten.
   Beschriftungen (Kraft, kleinster Wert) stehen an ihrem Punkt im Raum. */
/* Schmal (E82, Wunsch des Nutzers): Kopf kurz, Verlauf mit drei Zahlen und dem Grenzwert, darunter nichts. Die Skala stellt der
   Knopf unter dem Kopf ein (Men\xFC #menu-scale mit Gr\xF6\xDFe ausgeschrieben, Spanne, eigenen Grenzen und was die Farben hei\xDFen). */
/* Unten rechts \xFCber der Leiste der Analyse, damit die Mitte des Bilds frei bleibt (Wunsch des Nutzers) */
.lg { right:14px; bottom:66px; width:auto; padding:8px 8px 10px; z-index:3; display:flex; flex-direction:column; align-items:stretch; }
.lg-hd { font-weight:500; font-size:12px; text-align:center; max-width:76px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.lg-sub { display:flex; align-items:center; justify-content:center; gap:2px; height:22px; margin:5px 0 10px; padding:0 4px 0 6px; border:1px solid var(--line2);
  border-radius:5px; background:var(--term); color:var(--tx2); font-size:11px; white-space:nowrap; }
.lg-sub:hover, .lg-sub[aria-expanded=true] { border-color:var(--acc-line); color:var(--acc-tx); }
.lg-body { position:relative; width:58px; height:160px; }
.lg-bar { position:absolute; left:2px; top:0; width:10px; height:100%; border-radius:3px; box-shadow:inset 0 0 0 1px rgba(255,255,255,.08); }
.lg-t { position:absolute; left:18px; transform:translateY(-50%); font-size:11px; color:var(--tx3); white-space:nowrap; font-variant-numeric:tabular-nums; }
.lg-thr { position:absolute; left:-2px; right:0; height:0; }
.lg-thr i { position:absolute; left:0; top:-1px; width:18px; height:2px; border-radius:1px; background:#f4f5f6; box-shadow:0 0 0 1px rgba(0,0,0,.4); }
.lg-thr span { position:absolute; left:20px; top:-8px; font-size:11.5px; font-weight:600; color:var(--tx); white-space:nowrap; }
.scalemenu { width:250px; }
.scalemenu .sm-q { padding:0 10px 8px; font-weight:500; }
.scalemenu .seg { margin:0 6px 8px; }
.scalemenu .seg button[aria-checked=true] { background:var(--acc-tint); color:var(--acc-tx); }
.scalemenu .rs-custom { display:flex; align-items:center; gap:6px; margin:0 10px 8px; font-size:12px; color:var(--tx3); }
.scalemenu .rs-num { width:80px; height:26px; padding:0 6px; border-radius:5px; border:1px solid var(--line2); background:var(--term); color:var(--tx); font:12px var(--mono); }
.scalemenu .rs-num.bad { border-color:var(--err); }
@container viewer (max-height: 520px) { .lg-body { height:100px; } }
.dbar { left:50%; bottom:14px; transform:translateX(-50%); display:flex; align-items:center; gap:8px; padding:5px 6px 5px 8px; white-space:nowrap; z-index:3; max-width:calc(100% - 24px); }
.dbar .dl { font-size:12px; color:var(--tx3); margin-left:2px; }
/* Keep closing available even when panels leave less room than one control group needs. */
#result-bar { width:max-content; flex-wrap:nowrap; align-items:flex-start; }
#result-controls { display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0; }
#result-controls > * { flex-shrink:0; }
#result-name { min-width:0; flex-shrink:1; }
#result-bar > .vsep, #btn-result-close { flex-shrink:0; }
#result-bar > .vsep { align-self:stretch; height:auto; margin:4px 0; }
.rs-deformation { display:flex; align-items:center; gap:8px; }
.rs-deformation:has(#result-deform[hidden]) { display:none; }
#result-controls .rs-select { display:none; height:30px; min-width:0; padding:0 6px; border:1px solid var(--line2); border-radius:7px;
  background:var(--term); color:var(--tx2); font:12px var(--sans); }
@container viewer (max-width: 760px) {
  #result-bar { width:520px; }
  #result-controls { flex:1; }
  #result-controls .rs-select { display:block; }
  #result-field, #result-deform, #result-deform-label, #result-controls .rs-button-label { display:none; }
  #result-field-select, .rs-deformation { flex:1 1 120px; max-width:180px; min-width:0; }
  #result-deform-select { width:100%; }
  #result-controls .tgl { width:30px; padding:0; justify-content:center; }
}
@container viewer (max-width: 280px) {
  #result-controls:has(#result-field:not([hidden])) { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; flex:1; }
  #result-field-select, .rs-deformation, #result-controls .tgl { width:100%; max-width:none; }
  #result-bar > .vsep { display:none; }
}
.dbar .dl.strong { color:var(--tx); font-size:12.5px; max-width:280px; overflow:hidden; text-overflow:ellipsis; }
.dbar .seg { display:flex; margin:0; padding:0; gap:0; border:1px solid var(--line2); border-radius:7px; overflow:hidden; flex-shrink:0; background:none; }
.dbar .seg button { flex:none; height:28px; padding:0 10px; font-size:12px; font-weight:400; color:var(--tx2); border-radius:0; box-shadow:none; }
.dbar .seg button + button { border-left:1px solid var(--line2); }
.dbar .seg button:hover { background:var(--s3); color:var(--tx); }
.dbar .seg button.on { background:var(--acc-tint); color:var(--acc-tx); font-weight:500; }
.tgl { display:flex; align-items:center; gap:6px; height:30px; padding:0 10px; border-radius:7px; font-size:12px; color:var(--tx2); border:1px solid var(--line2); white-space:nowrap; flex-shrink:0; }
.tgl:hover:not(:disabled) { background:var(--s3); color:var(--tx); }
.tgl[aria-pressed=true] { background:var(--acc-tint); color:var(--acc-tx); border-color:var(--acc-line); font-weight:500; }
.tgl:disabled { color:#5d6671; }
.c3d { position:absolute; left:0; top:0; display:flex; align-items:center; gap:6px; height:24px; margin:-12px 0 0 14px; padding:0 9px 0 8px; border-radius:12px;
  background:rgba(18,20,23,.92); border:1px solid var(--line2); font-size:12px; color:var(--tx2); white-space:nowrap; font-variant-numeric:tabular-nums; }
.c3d b { font-weight:500; color:var(--tx); }
.c3d svg.ic { color:var(--mk-blue); }
.c3d .dot { width:6px; height:6px; }
.c3d.pt { margin:-34px 0 0 10px; }
.c3d.pt::before { content:''; position:absolute; left:-10px; top:22px; width:7px; height:7px; border-radius:50%; border:1.8px solid #fff; box-shadow:0 0 0 1px rgba(0,0,0,.5); }
.tbar { left:16px; right:16px; bottom:14px; display:flex; align-items:center; gap:10px; padding:5px 8px 5px 5px; z-index:3; font-variant-numeric:tabular-nums; }
.tbar .play { width:32px; height:32px; border-radius:7px; background:var(--s3); color:var(--tx); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.tbar .play:hover:not(:disabled) { background:#2c323b; }
.tbar .play:disabled { color:#5d6671; background:transparent; }
.tbar .tm { font-size:12px; color:var(--tx2); white-space:nowrap; min-width:38px; }
.tbar .scrub { position:relative; flex:1; height:24px; min-width:120px; }
.tbar .scrub input { position:absolute; inset:0; width:100%; margin:0; appearance:none; background:transparent; cursor:pointer; z-index:1; }
.tbar .scrub input::-webkit-slider-runnable-track { height:3px; border-radius:2px; background:linear-gradient(to right, var(--acc) var(--done, 0%), var(--line2) var(--done, 0%)); }
.tbar .scrub input::-webkit-slider-thumb { appearance:none; width:13px; height:13px; margin-top:-5px; border-radius:50%; background:#f4f5f6; box-shadow:0 0 0 3px rgba(242,154,56,.3); }
.tbar .scrub input:disabled { cursor:default; }
.tbar .ticks { position:absolute; left:6px; right:6px; top:0; bottom:0; pointer-events:none; }
.tbar .ticks .cm { position:absolute; top:7px; width:2px; height:11px; margin-left:-1px; border-radius:1px; background:#5d6671; }
.tbar .sel { height:28px; padding:0 4px 0 6px; border:1px solid var(--line2); border-radius:6px; background:var(--term); color:var(--tx2); font:12px var(--sans); }
@container viewer (max-width: 760px) { .tbar .tgl { padding:0 8px; font-size:0; gap:0; } .tbar .tgl svg.ic { margin:0; } }
/* Unten liegen die Leisten der Analyse und Animation: Karten (Messen, Schnitt, Auswahl) r\xFCcken dar\xFCber */
#viewer.analyzing .cards, #viewer.animating .cards { bottom:66px; }
#viewer.analyzing .lg, #viewer.analyzing .cards { bottom:calc(var(--result-bar-height, 40px) + 26px); }
/* Vorschau und Dateiansicht: Die Karten (Messen, Schnitt, Explosion) stehen \xFCber dem Banner, --bn-h setzt main.ts */
#viewer.preview .cards, #viewer.fileview .cards { bottom:calc(var(--bn-h, 108px) + 24px); }

/* ---- Markierung (E16) ----------------------------------------------------------------------------------------- */
#viewer.marking > .float, #viewer.marking > .cube, #viewer.marking > .vtop, #viewer.marking > .cards, #viewer.marking > #viewer-msg { display:none; }
.markup { position:absolute; inset:0; z-index:8; background:var(--s2); overflow:hidden; }
.markup canvas { position:absolute; left:0; top:0; display:block; touch-action:none; }
.mk-frame { position:absolute; inset:6px; border:2px dashed var(--acc-line); border-radius:8px; pointer-events:none; }
.mk-tools { left:12px; top:12px; }
.mk-title { display:flex; align-items:center; gap:7px; padding:0 10px 0 8px; color:var(--acc-tx); }
.mk-tools [data-tool][aria-pressed=true], #btn-mark-blank[aria-pressed=true], #btn-mark-grid[aria-pressed=true] { background:var(--acc-tint); color:var(--acc-tx); font-weight:500; }
.mk-tools .mk-colorbtn { gap:5px; padding:0 7px 0 9px; }
.mk-tools .swatch { width:16px; height:16px; border-radius:50%; background:var(--c); box-shadow:inset 0 0 0 1px rgba(255,255,255,.25); }
.mk-palette { display:grid; grid-template-columns:repeat(5, 28px); gap:10px; padding:6px 10px 10px; }
.mk-palette button { width:28px; height:28px; border-radius:50%; background:var(--c); box-shadow:inset 0 0 0 1px rgba(255,255,255,.25); }
.mk-palette button:hover { box-shadow:0 0 0 2px var(--s2), 0 0 0 4px var(--line2); }
.mk-palette button[aria-pressed=true] { box-shadow:0 0 0 2px var(--s2), 0 0 0 4px var(--acc-tx); }
.mk-custom { cursor:pointer; }
.mk-custom input { width:22px; height:22px; padding:0; border:0; background:none; cursor:pointer; flex-shrink:0; }
.mk-hint { left:12px; bottom:12px; padding:8px 12px; font-size:12px; color:var(--tx2); max-width:calc(100% - 330px); }
.mk-actions { position:absolute; right:12px; bottom:12px; z-index:2; display:flex; gap:8px; }
.mk-actions .btn:not(.primary) { background:var(--s2); }
.mk-text { position:absolute; z-index:1; font:600 19px/1 var(--sans); padding:2px 4px; border:1px dashed currentColor; border-radius:3px;
  background:rgba(15,17,20,.55); outline:none; field-sizing:content; min-width:140px; }

/* ---- Men\xFCs ----------------------------------------------------------------------------------------------------- */
.menu { position:fixed; z-index:40; min-width:240px; max-width:360px; max-height:calc(100vh - 24px); overflow:auto; background:var(--s2); border:1px solid var(--line2); border-radius:10px; box-shadow:0 14px 40px rgba(0,0,0,.45); padding:6px; }
.menu.wide { width:320px; max-width:320px; }
.mi { display:flex; align-items:center; gap:10px; min-height:32px; padding:0 10px; border-radius:6px; width:100%; text-align:left; white-space:nowrap; color:var(--tx); }
.mi > svg.ic, .mi > .noico { color:var(--tx2); width:15px; }
.mi:hover:not(:disabled), .mi:focus-visible { background:var(--s3); outline:none; }
.mi:disabled { color:var(--tx3); }
.mi .k { margin-left:auto; padding-left:16px; color:var(--tx3); font-size:12px; }
.mi .sub { color:var(--tx3); font-size:12px; overflow:hidden; text-overflow:ellipsis; }
.mi.cur span:nth-child(2) { color:var(--acc-tx); }
.mi .tag { font-size:10.5px; padding:1px 6px; border-radius:4px; }
.tag.acc { background:var(--acc-tint); color:var(--acc-tx); }
.mi .chk { width:15px; display:flex; color:var(--acc-tx); visibility:hidden; }
.mi[aria-checked=true] .chk { visibility:visible; }
.msep { height:1px; background:var(--line); margin:6px 4px; }
.mh { padding:8px 10px 4px; font-size:11px; letter-spacing:.06em; color:var(--tx3); }
.mhead { padding:8px 10px 6px; display:flex; flex-direction:column; }
.mhead span { font-size:12px; }
.mnote { color:var(--tx3); font-size:12px; padding:2px 10px 6px; white-space:normal; }
.mnote.indent { padding-left:35px; }
.mnote.warn { color:var(--warn); }
.mnote.sepline { border-top:1px solid var(--line); margin-top:4px; padding-top:8px; }
.switchrow { cursor:pointer; }
.switch { appearance:none; margin:0 0 0 auto; width:32px; height:18px; border-radius:9px; background:var(--line2); position:relative; cursor:pointer; flex-shrink:0; transition:background .15s; }
.switch::after { content:''; position:absolute; top:2px; left:2px; width:14px; height:14px; border-radius:50%; background:var(--tx2); transition:left .15s; }
.switch:checked { background:var(--acc); }
.switch:checked::after { left:16px; background:#1b1206; }
.seg { display:flex; margin:2px 10px 8px; border:1px solid var(--line2); border-radius:7px; overflow:hidden; }
.seg button { flex:1; height:28px; font-size:12px; color:var(--tx2); padding:0 8px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.seg button.on { background:var(--s3); color:var(--tx); font-weight:500; }
/* Netz-Einstellungen im Export-Men\xFC: zugeklappt nur eine Zeile mit Zusammenfassung, aufgeklappt Beschriftung links,
   Umschalter rechts */
.meshtoggle > svg.ic { transition:transform .15s; }
.meshtoggle[aria-expanded=true] > svg.ic { transform:rotate(90deg); }
.expopts { display:grid; grid-template-columns:auto 1fr; align-items:center; gap:4px 10px; padding:0 10px 4px; }
.expopts > span { color:var(--tx2); font-size:12px; }
.expopts .seg { margin:0; }
.expopts .seg button { height:22px; font-size:12px; }
.seg button:disabled { color:#5d6671; }
.chips { display:flex; flex-wrap:wrap; gap:6px; padding:2px 10px 8px; }
.chip { height:28px; padding:0 10px; border:1px solid var(--line2); border-radius:6px; font-size:12px; }
.chip:hover:not(:disabled) { background:var(--s3); border-color:var(--acc-line); }
#toast { position:fixed; right:14px; top:92px; max-width:440px; display:flex; align-items:flex-start; gap:10px; padding:10px 14px; background:var(--s2); border:1px solid var(--line2); border-radius:8px; box-shadow:0 10px 30px rgba(0,0,0,.45); z-index:60; white-space:pre-wrap; font-size:12.5px; }
#toast .ti { display:flex; padding-top:1px; color:var(--ok); }
#toast.error { border-color:rgba(240,116,112,.5); }
#toast.error .ti { color:var(--err); }
#toast.info .ti { color:var(--vio); }

/* Explosionsansicht (explodetool.ts): Karte im Stapel unten links */
.excard { overflow:hidden; }
.excard .sx-pos label { width:52px; }
.ex-val { width:42px; flex-shrink:0; text-align:right; font:12px var(--mono); color:var(--tx2); }
.ex-steps { display:flex; align-items:center; gap:2px; padding:2px 8px 2px 10px; }
/* \u201ESchritt X von N\u201C: feste Ziffernbreite, damit beim Abspielen nichts springt */
.ex-step { flex:1; min-width:0; padding:0 6px; font-size:12px; font-weight:600; color:var(--tx); font-variant-numeric:tabular-nums; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.ex-steps .ibtn:disabled { opacity:.4; }
/* Der laufende Abspielknopf (zeigt \u201EAnhalten\u201C) */
.ex-steps .ibtn.on { background:var(--acc-tint); color:var(--acc-tx); }
/* Zusammenbauen abspielen: dasselbe Symbol wie Abspielen, gespiegelt (zeigt zur Einbaulage) */
.ex-rev svg.ic { transform:scaleX(-1); }
.ex-speed { flex-shrink:0; height:24px; margin-right:2px; padding:0 2px; border-radius:6px; border:1px solid var(--line2); background:var(--term); color:var(--tx); font:12px var(--mono); }
.ex-speed:disabled { opacity:.4; }
.ex-names { padding:0 14px 2px; font-size:12px; color:var(--tx2); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.excard .btn[aria-pressed=true] { background:var(--acc-tint); color:var(--acc-tx); border-color:var(--acc-line); }

`;var t0=`/* What the Rust app adds to the Electron viewer's styles: the viewer is the whole page, not a column of the app. */
html, body { margin:0; height:100%; overflow:hidden; background:var(--bg); }
#app { position:fixed; inset:0; display:block; }
#viewer { position:absolute; inset:0; min-height:0; }
`;var $n=r=>{try{window.ipc?.postMessage(JSON.stringify(r))}catch{}};for(let r of[e0,t0])document.head.append(Object.assign(document.createElement("style"),{textContent:r}));document.title="SOMA viewer";var Wf=document.createElement("div");Wf.id="app";Wf.innerHTML=Nx;document.body.append(Wf);zc();var Je=new Co(W("viewer"));Je.attachCube(W("cube-view"));function Xf(r){W("btn-axes").setAttribute("aria-pressed",String(r)),document.querySelector('[data-display="axes"]')?.setAttribute("aria-checked",String(r)),Je.setAxes(r)}var Vf=(r,e)=>document.querySelector(`[data-display="${r}"]`)?.setAttribute("aria-checked",String(e));W("btn-display").addEventListener("click",()=>yi.toggle(W("menu-display"),W("btn-display"),"beside"));W("btn-axes").addEventListener("click",()=>Xf(W("btn-axes").getAttribute("aria-pressed")!=="true"));document.querySelectorAll("[data-display]").forEach(r=>r.addEventListener("click",()=>{let e=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(e)),r.dataset.display==="edges"?Je.setEdges(e):r.dataset.display==="wire"?Je.setWireframe(e):r.dataset.display==="axes"?Xf(e):Je.setGhost(e)}));document.querySelectorAll("[data-view]").forEach(r=>r.addEventListener("click",()=>Je.setView(r.dataset.view)));var a1=new Vc,cr=new Kc({card:W("section-card"),button:W("btn-section"),close:W("btn-section-close"),axes:W("section-axes"),label:W("section-label"),range:W("section-range"),value:W("section-value"),unit:W("section-unit"),hint:W("section-hint"),flip:W("btn-section-flip"),look:W("btn-section-look")},{viewer:Je}),Qi=new qc({card:W("explode-card"),button:W("btn-explode"),close:W("btn-explode-close"),range:W("explode-range"),value:W("explode-value"),hint:W("explode-hint"),trails:W("btn-explode-trails"),fit:W("btn-explode-fit"),viewerEl:W("viewer"),back:W("btn-explode-back"),play:W("btn-explode-play"),next:W("btn-explode-next"),step:W("explode-step"),send:W("btn-explode-agent")},{viewer:Je,busy:a1,insert:r=>$n({type:"insert",text:r}),beforeOn:()=>es.stopMeasure(),settled:()=>cr.refresh()}),Ai=new $c({viewer:W("viewer"),layer:W("markup"),canvas:W("mark-canvas"),text:W("mark-text"),hint:W("mark-hint"),tools:W("mark-tools"),undo:W("btn-mark-undo"),del:W("btn-mark-delete"),blank:W("btn-mark-blank"),grid:W("btn-mark-grid"),colorBtn:W("btn-mark-color"),colorSwatch:W("mark-color-sw"),palette:W("menu-mark-color"),custom:W("mark-color-custom")});function qf(){Ai.active||(yi.close(),Ai.open(Je.partList().length?Je.snapshot():null))}async function i0(){try{let r=await Ai.image(),e="";for(let t=0;t<r.length;t+=32768)e+=String.fromCharCode(...r.subarray(t,t+32768));$n({type:"markup_png",data:`data:image/png;base64,${btoa(e)}`}),Ai.close()}catch(r){ro(String(r instanceof Error?r.message:r),"error")}}W("btn-mark").addEventListener("click",()=>qf());W("btn-mark-cancel").addEventListener("click",()=>Ai.close());W("btn-mark-send").addEventListener("click",()=>void i0());var an=[],l1=r=>Je.partList().find(e=>e.id===r)?.name??r;function Cs(r,e,t=null){an=[...new Set(r)];let n=e&&an.includes(e)?e:an.at(-1)??null;Je.setSelection(an,n),hr.select(an),es.selectionChanged(an,n,n===e?t:null),$n({type:"pick",name:n?l1(n):null})}var hr=new jc(W("tree"),{select:r=>{if(r.how==="replace")Cs([r.id],r.id);else if(r.how==="range")Cs(r.ids,r.id);else{let e=an.includes(r.id);Cs(e?an.filter(t=>t!==r.id):[...an,r.id],e?null:r.id)}},setVisible:(r,e)=>Je.setVisible(r,e),isVisible:r=>Je.isVisible(r),setGhost:(r,e)=>Je.setGhosted(r,e),isGhost:r=>Je.isGhosted(r),showAll:()=>Je.showAll(),context:(r,e,t)=>es.partMenu(r,e,t),groupContext:(r,e,t,n)=>es.groupMenu(r,e,t,n),updateComponents:()=>{},resized:()=>$f()});hr.setTitle("Model");var es=Wx({viewer:Je,tree:hr,post:$n,picked:()=>an,setPicked:(r,e)=>Cs(r,e),stopExplode:()=>{Qi.isActive&&Qi.setActive(!1,!1)},markupActive:()=>Ai.active});function $f(){let r=W("dock"),e=W("vtop");W("tree-space").style.width=`${W("tree").offsetWidth}px`,r.classList.remove("compact");let t=e.clientWidth-W("tree-space").offsetWidth-e.querySelector(".cubespace").offsetWidth-36;r.classList.toggle("compact",r.scrollWidth>t)}new ResizeObserver(()=>$f()).observe(W("viewer"));Je.onPick=(r,e)=>{if(!(e.shift||e.ctrl)){Cs(r?[r.partId]:[],r?.partId??null,r);return}if(r){if(e.ctrl&&an.includes(r.partId)){let t=an.filter(n=>n!==r.partId);Cs(t,t.at(-1)??null);return}Cs([...an,r.partId],r.partId,r)}};Je.onContext=(r,e,t)=>es.contextAt(r,e,t);Je.onBox=(r,e)=>Cs(e?[...an,...r]:r,r.at(-1)??null);function c1(r){let e=Je.partList();an=an.filter(o=>e.some(a=>a.id===o)),hr.set(e,an),$f(),es.afterLoad();let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=Je.explodeParts();for(let o of i)for(let a=0;a<3;a++)t[a]=Math.min(t[a],o.min[a]),n[a]=Math.max(n[a],o.max[a]);let s=i.length?n.map((o,a)=>o-t[a]):[0,0,0];$n({type:"loaded",label:r,parts:e.map(o=>o.name),size:s})}async function s0(r,e){await Je.load(r),c1(e),Gf.modelChanged()}async function h1(r){try{let e=await fetch(r);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${r}`);await s0(await e.arrayBuffer(),r)}catch(e){$n({type:"error",message:String(e instanceof Error?e.message:e)})}}async function u1(){let r=new It,e=(n,i,s,o,a,l,c,h,u,d)=>{let f=new It;f.name=i,f.userData.soma={partId:`${n}:${i}`,name:i,role:s,faces:[]};let g=new ht(new di(o,a,l),new ti({color:d,metalness:.1,roughness:.6}));g.name=i,g.position.set(c,h,u);let x=new Fi(new zs(g.geometry,30),new Ln({color:2105376}));x.position.copy(g.position),f.add(g,x),r.add(f)};e(0,"base","part",40,30,10,0,0,5,12106948),e(1,"column","part",10,10,20,0,0,20,10135240),e(2,"cap","part",40,30,4,0,0,32,13215082);let t=await new Promise((n,i)=>new Qs().parse(r,s=>n(s),i,{binary:!0}));await s0(t,"demo")}var d1=r=>{let e=JSON.stringify(r),t=n=>JSON.stringify(n.map(({mod:i,button:s,action:o})=>({mod:i,button:s,action:o})));return Na.find(n=>t(n.bindings)===e)?.id??"soma"},f1=(r,e=2e4)=>new Promise(t=>{let n=performance.now();(function i(){r()?t(!0):performance.now()-n>e?t(!1):setTimeout(i,50)})()}),r0=(r,e)=>{r.value=String(e),r.dispatchEvent(new Event("input",{bubbles:!0})),r.dispatchEvent(new Event("change",{bubbles:!0}))};function p1(r){if(r.enabled===!1){cr.setActive(!1);return}if(cr.setActive(!0),r.axis&&["x","y","z"].includes(r.axis)&&W("section-axes").querySelector(`[data-axis="${r.axis}"]`)?.click(),r.flip!==void 0&&cr.state().flipped!==!!r.flip&&W("btn-section-flip").click(),r.offset!==void 0){let e=W("section-range");r0(e,Number(e.min)+Math.max(0,Math.min(1,r.offset))*(Number(e.max)-Number(e.min)))}}var o0=0;async function m1(r){let e=Math.max(0,Math.min(1,Number(r)||0));if(o0=e,e===0){Qi.setActive(!1);return}Qi.isActive||Qi.setActive(!0),await f1(()=>!W("explode-card").hidden)&&r0(W("explode-range"),Math.round(e*100))}async function g1(){qf();let r=Ai;r.shapes.push({id:1,tool:"pen",color:"#f0524d",pts:[[-90,-40],[0,40],[90,-20]],x:120,y:90,rot:0,sx:1,sy:1}),r.draw(),await i0()}function n0(){let r=Je.partList(),e=Je.explodeState(),t=Je.viewState(),n=cr.state();return{markup:Ai.active,markupStrokes:Ai.state().shapes.length,section:{enabled:n.active,axis:n.axis,offset:n.range[1]>n.range[0]&&n.shown!==null?(n.shown-n.range[0])/(n.range[1]-n.range[0]):null,flip:n.flipped},explode:o0,explodeShown:Qi.state().shown,explodeActive:Qi.isActive,parts:r.map(i=>[i.name,Je.isVisible(i.id),e.offsets[i.id]??[0,0,0]]),meshes:r.length,camera:t.dir.map(i=>i*t.dist).map((i,s)=>i+t.target[s]),edges:!0,projection:Je.projection,selection:Je.selectionIds,tree:hr.names()}}var Gf=Zx({viewer:Je,mount:W("viewer"),post:$n,beforeOn:()=>{Qi.isActive&&Qi.setActive(!1,!1),cr.state().active&&cr.setActive(!1)},fetchBinary:async r=>{let e=await fetch(r);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${r}`);return e.arrayBuffer()}}),x1=Qx({post:$n,fetchBinary:async r=>{let e=await fetch(r);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${r}`);return e.arrayBuffer()}}),v1={receive(r){switch(r.type){case"load":h1(r.url);break;case"demo":u1();break;case"fit":Je.setView("fit");break;case"view":Je.setView(r.name);break;case"title":hr.setTitle(String(r.name??"Model"));break;case"display":{let e=r.display??{};"edges"in e&&(Je.setEdges(!!e.edges),Vf("edges",!!e.edges)),"wireframe"in e&&(Je.setWireframe(!!e.wireframe),Vf("wire",!!e.wireframe)),"transparent"in e&&(Je.setGhost(!!e.transparent),Vf("ghost",!!e.transparent)),"axes"in e&&Xf(!!e.axes),e.projection&&Je.setProjection(e.projection);break}case"navigation":Je.setNavigation(r.preset&&Na.some(e=>e.id===r.preset)?r.preset:d1(r.bindings),!!r.invertZoom);break;case"markup":r.on?qf():Ai.close();break;case"markup_demo":g1();break;case"stats":$n({type:"stats",stats:n0()});break;case"section":p1(r.section??{});break;case"explode":m1(r.amount);break;case"visibility":{let e=Je.partList().filter(t=>t.name===r.name).map(t=>t.id);Je.setVisible(e,!!r.visible),hr.render();break}default:!x1.handle(r)&&!Gf.handle(r)&&!es.receive(r)&&$n({type:"error",message:`unknown message ${r.type}`})}},stats:n0,measure:es.measure,extras:()=>es.state(),overlays:()=>Gf.state()};window.soma=v1;window.addEventListener("error",r=>$n({type:"error",message:String(r.message)}));$n({type:"ready"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
