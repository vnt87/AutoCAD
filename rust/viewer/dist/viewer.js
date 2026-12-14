(()=>{var Nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dm=0,Yu=1,pm=2;var Ku=1,fm=2,Ni=3,yn=0,en=1,kt=2,ls=0,Js=1,ju=2,Zu=3,Ju=4,mm=5,ws=100,gm=101,xm=102,vm=103,ym=104,bm=200,_m=201,wm=202,Mm=203,Jl=204,Ql=205,Em=206,Sm=207,Tm=208,Am=209,Rm=210,Cm=211,Pm=212,Im=213,Lm=214,fc=0,mc=1,gc=2,Qs=3,xc=4,vc=5,yc=6,bc=7,Qu=0,Dm=1,Nm=2,cs=0,km=1,Um=2,Om=3,Bm=4,Fm=5,Hm=6,zm=7,Ou="attached",Vm="detached",ed=300,or=301,ar=302,_c=303,wc=304,Fa=306,Si=1e3,ei=1001,Ms=1002,Qt=1003,ro=1004;var hs=1005;var cn=1006,Ls=1007;var Xn=1008;var xi=1009,td=1010,nd=1011,oo=1012,Mc=1013,Ds=1014,ni=1015,ao=1016,Ec=1017,Sc=1018,lo=1020,id=35902,sd=35899,rd=1021,od=1022,Tn=1023,$r=1026,co=1027,Tc=1028,Ac=1029,ad=1030,Rc=1031;var Cc=1033,Ha=33776,za=33777,Va=33778,Ga=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Nc=36196,kc=37492,Uc=37496,Oc=37808,Bc=37809,Fc=37810,Hc=37811,zc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,qc=37817,$c=37818,Yc=37819,Kc=37820,jc=37821,Zc=36492,Jc=36494,Qc=36495,eh=36283,th=36284,nh=36285,ih=36286;var Ji=2300,Qi=2301,Zl=2302,Bu=2400,Fu=2401,Hu=2402,Gm=2500;var ld=0,Wa=1,ho=2,Wm=3200,Xm=3201;var cd=0,qm=1,vi="",Ot="srgb",hn="srgb-linear",ua="linear",Et="srgb";var Zs=7680,Xa=7681;var hd=34055,ud=34056;var dd=517;var da=519,$m=512,Ym=513,Km=514,pd=515,jm=516,Zm=517,Jm=518,Qm=519,ec=35044;var fd="300 es",di=2e3,pa=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Xr=Math.PI/180,er=180/Math.PI;function pi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function md(s,e){return(s%e+e)%e}function Q0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ev(s,e,t){return s!==e?(t-s)/(e-s):0}function ha(s,e,t){return(1-t)*s+t*e}function tv(s,e,t,n){return ha(s,e,1-Math.exp(-t*n))}function nv(s,e=1){return e-Math.abs(md(s,e*2)-e)}function iv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function sv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function rv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ov(s,e){return s+Math.random()*(e-s)}function av(s){return s*(.5-Math.random())}function lv(s){s!==void 0&&(Ef=s);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cv(s){return s*Xr}function hv(s){return s*er}function uv(s){return(s&s-1)===0&&s!==0}function dv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:Xr,RAD2DEG:er,generateUUID:pi,clamp:je,euclideanModulo:md,mapLinear:Q0,inverseLerp:ev,lerp:ha,damp:tv,pingpong:nv,smoothstep:iv,smootherstep:sv,randInt:rv,randFloat:ov,randFloatSpread:av,seededRandom:lv,degToRad:cv,radToDeg:hv,isPowerOfTwo:uv,ceilPowerOfTwo:dv,floorPowerOfTwo:pv,setQuaternionFromProperEuler:fv,normalize:Mt,denormalize:ui},me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let _=Math.sqrt(b),E=Math.atan2(_,f*y);m=Math.sin(m*E)/_,a=Math.sin(a*E)/_}let v=a*y;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new A,Sf=new Ft,Qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],y=i[1],b=i[4],v=i[7],_=i[2],E=i[5],S=i[8];return r[0]=o*x+a*y+l*_,r[3]=o*m+a*b+l*E,r[6]=o*f+a*v+l*S,r[1]=c*x+h*y+u*_,r[4]=c*m+h*b+u*E,r[7]=c*f+h*v+u*S,r[2]=d*x+p*y+g*_,r[5]=d*m+p*b+g*E,r[8]=d*f+p*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lu.makeScale(e,t)),this}rotate(e){return this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lu=new Qe;function gd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function eg(){let s=Yr("canvas");return s.style.display="block",s}var Tf={};function Kr(s){s in Tf||(Tf[s]=!0,console.warn(s))}function tg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Af=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mv(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=qr(i.r),i.g=qr(i.g),i.b=qr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?ua:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),s}var ut=mv();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sr,jr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Yr("canvas")),Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gv=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cu(i[o].image)):r.push(cu(i[o]))}else r=cu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function cu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xv=0,hu=new A,jt=class s extends Ti{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ei,i=ei,r=cn,o=Xn,a=Tn,l=xi,c=s.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=pi(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=ed;jt.DEFAULT_ANISOTROPY=1;var rt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(p+1)/2,_=(f+1)/2,E=(h+d)/4,S=(u+x)/4,T=(g+m)/4;return b>v&&b>_?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=S/n):v>_?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=T/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=S/r,i=T/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new jt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends tc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bl.copy(n.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),_l.subVectors(this.max,Qo),Tr.subVectors(e.a,Qo),Ar.subVectors(e.b,Qo),Rr.subVectors(e.c,Qo),gs.subVectors(Ar,Tr),xs.subVectors(Rr,Ar),$s.subVectors(Tr,Rr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-$s.z,$s.y,gs.z,0,-gs.x,xs.z,0,-xs.x,$s.z,0,-$s.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-$s.y,$s.x,0];return!uu(t,Tr,Ar,Rr,_l)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,Tr,Ar,Rr,_l))?!1:(wl.crossVectors(gs,xs),t=[wl.x,wl.y,wl.z],uu(t,Tr,Ar,Rr,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new A,new A,new A,new A,new A,new A,new A,new A],li=new A,bl=new tt,Tr=new A,Ar=new A,Rr=new A,gs=new A,xs=new A,$s=new A,Qo=new A,_l=new A,wl=new A,Ys=new A;function uu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ys.fromArray(s,r);let a=i.x*Math.abs(Ys.x)+i.y*Math.abs(Ys.y)+i.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var vv=new tt,ea=new A,du=new A,Zt=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(du)),this.expandByPoint(ea.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new A,pu=new A,Ml=new A,vs=new A,fu=new A,El=new A,mu=new A,In=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){pu.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ml),a=vs.dot(this.direction),l=-vs.dot(Ml),c=vs.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pu).addScaledVector(Ml,d),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),i=qi.dot(qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,i,r){fu.subVectors(t,e),El.subVectors(n,e),mu.crossVectors(fu,El);let o=this.direction.dot(mu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);let l=a*this.direction.dot(El.crossVectors(vs,El));if(l<0)return null;let c=a*this.direction.dot(fu.cross(vs));if(c<0||l+c>o)return null;let h=-a*vs.dot(mu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yv,e,bv)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ys.crossVectors(n,zn),ys.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ys.crossVectors(n,zn)),ys.normalize(),Sl.crossVectors(zn,ys),i[0]=ys.x,i[4]=Sl.x,i[8]=zn.x,i[1]=ys.y,i[5]=Sl.y,i[9]=zn.y,i[2]=ys.z,i[6]=Sl.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],b=n[7],v=n[11],_=n[15],E=i[0],S=i[4],T=i[8],w=i[12],M=i[1],C=i[5],L=i[9],N=i[13],k=i[2],U=i[6],F=i[10],ee=i[14],X=i[3],Q=i[7],ne=i[11],oe=i[15];return r[0]=o*E+a*M+l*k+c*X,r[4]=o*S+a*C+l*U+c*Q,r[8]=o*T+a*L+l*F+c*ne,r[12]=o*w+a*N+l*ee+c*oe,r[1]=h*E+u*M+d*k+p*X,r[5]=h*S+u*C+d*U+p*Q,r[9]=h*T+u*L+d*F+p*ne,r[13]=h*w+u*N+d*ee+p*oe,r[2]=g*E+x*M+m*k+f*X,r[6]=g*S+x*C+m*U+f*Q,r[10]=g*T+x*L+m*F+f*ne,r[14]=g*w+x*N+m*ee+f*oe,r[3]=y*E+b*M+v*k+_*X,r[7]=y*S+b*C+v*U+_*Q,r[11]=y*T+b*L+v*F+_*ne,r[15]=y*w+b*N+v*ee+_*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,b=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,_=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=t*y+n*b+i*v+r*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=y*S,e[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*S,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*f+n*l*f)*S,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*S,e[4]=b*S,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*f-t*l*f)*S,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*p+t*l*p)*S,e[8]=v*S,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*S,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*S,e[12]=_*S,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*S,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*S,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,y=l*c,b=l*h,v=l*u,_=n.x,E=n.y,S=n.z;return i[0]=(1-(x+f))*_,i[1]=(p+v)*_,i[2]=(g-b)*_,i[3]=0,i[4]=(p-v)*E,i[5]=(1-(d+f))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+b)*S,i[9]=(m-y)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Cr.set(i[0],i[1],i[2]).length(),o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ci.copy(this);let c=1/r,h=1/o,u=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===di)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===pa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new A,ci=new Re,yv=new A(0,0,0),bv=new A(1,1,1),ys=new A,Sl=new A,zn=new A,Cf=new Re,Pf=new Ft,fi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_v=0,If=new A,Pr=new Ft,$i=new Re,Tl=new A,ta=new A,wv=new A,Mv=new Ft,Lf=new A(1,0,0),Df=new A(0,1,0),Nf=new A(0,0,1),kf={type:"added"},Ev={type:"removed"},Ir={type:"childadded",child:null},gu={type:"childremoved",child:null},Lt=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new fi,n=new Ft,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new Qe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Lf,e)}rotateY(e){return this.rotateOnAxis(Df,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lf,e)}translateY(e){return this.translateOnAxis(Df,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ta,Tl,this.up):$i.lookAt(Tl,ta,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Pr.setFromRotationMatrix($i),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ev),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new A(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new A,Yi=new A,xu=new A,Ki=new A,Lr=new A,Dr=new A,Uf=new A,vu=new A,yu=new A,bu=new A,_u=new rt,wu=new rt,Mu=new rt,an=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hi.subVectors(e,t),i.cross(hi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hi.subVectors(i,t),Yi.subVectors(n,t),xu.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Yi),l=hi.dot(xu),c=Yi.dot(Yi),h=Yi.dot(xu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return _u.setScalar(0),wu.setScalar(0),Mu.setScalar(0),_u.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_u,r.x),o.addScaledVector(wu,r.y),o.addScaledVector(Mu,r.z),o}static isFrontFacing(e,t,n,i){return hi.subVectors(n,t),Yi.subVectors(e,t),hi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),hi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Lr.subVectors(i,n),Dr.subVectors(r,n),vu.subVectors(e,n);let l=Lr.dot(vu),c=Dr.dot(vu);if(l<=0&&c<=0)return t.copy(n);yu.subVectors(e,i);let h=Lr.dot(yu),u=Dr.dot(yu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Lr,o);bu.subVectors(e,r);let p=Lr.dot(bu),g=Dr.dot(bu);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Dr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Uf.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Uf,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Eu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=md(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ut.workingToColorSpace(vn.copy(this),e),Math.round(je(vn.r*255,0,255))*65536+Math.round(je(vn.g*255,0,255))*256+Math.round(je(vn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,r=vn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ot){ut.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,i=vn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Al);let n=ha(bs.h,Al.h,t),i=ha(bs.s,Al.s,t),r=ha(bs.l,Al.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Fe;Fe.NAMES=ng;var Sv=0,Sn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Js,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new A,Rl=new me,Tv=0,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}};var ma=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Av=0,Qn=new Re,Su=new Lt,Nr=new A,Vn=new tt,na=new tt,rn=new A,At=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Vn.min,na.min),Vn.expandByPoint(rn),rn.addVectors(Vn.max,na.max),Vn.expandByPoint(rn)):(Vn.expandByPoint(na.min),Vn.expandByPoint(na.max))}Vn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),rn.add(Nr)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new A,l[T]=new A;let c=new A,h=new A,u=new A,d=new me,p=new me,g=new me,x=new A,m=new A;function f(T,w,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(x),a[w].add(x),a[M].add(x),l[T].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,w=y.length;T<w;++T){let M=y[T],C=M.start,L=M.count;for(let N=C,k=C+L;N<k;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new A,v=new A,_=new A,E=new A;function S(T){_.fromBufferAttribute(i,T),E.copy(_);let w=a[T];b.copy(w),b.sub(_.multiplyScalar(_.dot(w))).normalize(),v.crossVectors(E,w);let C=v.dot(l[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,C)}for(let T=0,w=y.length;T<w;++T){let M=y[T],C=M.start,L=M.count;for(let N=C,k=C+L;N<k;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Of=new Re,Ks=new In,Cl=new Zt,Bf=new A,Pl=new A,Il=new A,Ll=new A,Tu=new A,Dl=new A,Ff=new A,Nl=new A,xt=class extends Lt{constructor(e=new At,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tu.fromBufferAttribute(u,e),o?Dl.addScaledVector(Tu,h):Dl.addScaledVector(Tu.sub(t),h))}t.add(Dl)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Cl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Cl,Bf)===null||Ks.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,_=b;v<_;v+=3){let E=a.getX(v),S=a.getX(v+1),T=a.getX(v+2);i=kl(this,f,e,n,c,h,u,E,S,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=kl(this,o,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,_=b;v<_;v+=3){let E=v,S=v+1,T=v+2;i=kl(this,f,e,n,c,h,u,E,S,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,b=m+1,v=m+2;i=kl(this,o,e,n,c,h,u,y,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Rv(s,e,t,n,i,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===yn,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Nl);return c<t.near||c>t.far?null:{distance:c,point:Nl.clone(),object:s}}function kl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Pl),s.getVertexPosition(l,Il),s.getVertexPosition(c,Ll);let h=Rv(s,e,t,n,Pl,Il,Ll,Ff);if(h){let u=new A;an.getBarycoord(Ff,Pl,Il,Ll,u),i&&(h.uv=an.getInterpolatedAttribute(i,a,l,c,u,new me)),r&&(h.uv1=an.getInterpolatedAttribute(r,a,l,c,u,new me)),o&&(h.normal=an.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};an.getNormal(Pl,Il,Ll,d.normal),h.face=d,h.barycoord=u}return h}var Ri=class s extends At{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(x,m,f,y,b,v,_,E,S,T,w){let M=v/S,C=_/T,L=v/2,N=_/2,k=E/2,U=S+1,F=T+1,ee=0,X=0,Q=new A;for(let ne=0;ne<F;ne++){let oe=ne*C-N;for(let _e=0;_e<U;_e++){let Oe=_e*M-L;Q[x]=Oe*y,Q[m]=oe*b,Q[f]=k,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(_e/S),u.push(1-ne/T),ee+=1}}for(let ne=0;ne<T;ne++)for(let oe=0;oe<S;oe++){let _e=d+oe+U*ne,Oe=d+oe+U*(ne+1),ae=d+(oe+1)+U*(ne+1),Be=d+(oe+1)+U*ne;l.push(_e,Oe,Be),l.push(Oe,ae,Be),X+=6}a.addGroup(p,X,w),p+=X,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _n(s){let e={};for(let t=0;t<s.length;t++){let n=lr(s[t]);for(let i in n)e[i]=n[i]}return e}function Cv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var qa={clone:lr,merge:_n},Pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Cv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new A,Hf=new me,zf=new me,Kt=class extends xa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Hf,zf),t.subVectors(zf,Hf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kr=-90,Ur=1,ic=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Kt(kr,Ur,e,t);i.layers=this.layers,this.add(i);let r=new Kt(kr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new Kt(kr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new Kt(kr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new Kt(kr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new Kt(kr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends jt{constructor(e=[],t=or,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ri(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ls});r.uniforms.tEquirect.value=t;let o=new xt(i,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=cn),new ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Bt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lv={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ci=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new A,bn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qr=class extends Sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,ia=new A,Br=new A,Fr=new A,Hr=new me,sa=new me,ig=new Re,Ul=new A,ra=new A,Ol=new A,Vf=new me,Au=new me,Gf=new me,ya=class extends Lt{constructor(e=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ss(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new bn(n,3,0,!1)),Or.setAttribute("uv",new bn(n,2,3,!1))}this.geometry=Or,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),ig.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Fr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Bl(Ul.set(-.5,-.5,0),Fr,o,Br,i,r),Bl(ra.set(.5,-.5,0),Fr,o,Br,i,r),Bl(Ol.set(.5,.5,0),Fr,o,Br,i,r),Vf.set(0,0),Au.set(1,0),Gf.set(1,1);let a=e.ray.intersectTriangle(Ul,ra,Ol,!1,ia);if(a===null&&(Bl(ra.set(-.5,.5,0),Fr,o,Br,i,r),Au.set(0,1),a=e.ray.intersectTriangle(Ul,Ol,ra,!1,ia),a===null))return;let l=e.ray.origin.distanceTo(ia);l<e.near||l>e.far||t.push({distance:l,point:ia.clone(),uv:an.getInterpolation(ia,Ul,ra,Ol,Vf,Au,Gf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Bl(s,e,t,n,i,r){Hr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(sa.x=r*Hr.x-i*Hr.y,sa.y=i*Hr.x+r*Hr.y):sa.copy(Hr),s.copy(e),s.x+=sa.x,s.y+=sa.y,s.applyMatrix4(ig)}var Wf=new A,Xf=new rt,qf=new rt,Dv=new A,$f=new Re,Fl=new A,Ru=new Zt,Yf=new Re,Cu=new In,ba=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fl),this.boundingBox.expandByPoint(Fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fl),this.boundingSphere.expandByPoint(Fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(i),e.ray.intersectsSphere(Ru)!==!1&&(Yf.copy(i).invert(),Cu.copy(e.ray).applyMatrix4(Yf),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xf.fromBufferAttribute(i.attributes.skinIndex,e),qf.fromBufferAttribute(i.attributes.skinWeight,e),Wf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=qf.getComponent(r);if(o!==0){let a=Xf.getComponent(r);$f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dv.copy(Wf).applyMatrix4($f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_a=class extends jt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Qt,h=Qt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kf=new Re,Nv=new Re,wa=class s{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Re;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Nv;Kf.multiplyMatrices(a,t[r]),Kf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _a(t,e,e,Tn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new Re().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ts=class extends et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Re,jf=new Re,Hl=[],Zf=new tt,kv=new Re,oa=new xt,aa=new Zt,Ma=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Zf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(Zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),aa.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zr),jf.multiplyMatrices(n,zr),oa.matrixWorld=jf,oa.raycast(e,Hl);for(let o=0,a=Hl.length;o<a;o++){let l=Hl[o];l.instanceId=r,l.object=this,t.push(l)}Hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(i*this.count),i,this.count,Tc,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new A,Uv=new A,Ov=new Qe,on=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pu.subVectors(n,t).cross(Uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ov.getNormalMatrix(e),i=this.coplanarPoint(Pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new Zt,Bv=new me(.5,.5),zl=new A,As=class{constructor(e=new on,t=new on,n=new on,i=new on,r=new on,o=new on){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],y=r[12],b=r[13],v=r[14],_=r[15];if(i[0].setComponents(c-o,p-h,f-g,_-y).normalize(),i[1].setComponents(c+o,p+h,f+g,_+y).normalize(),i[2].setComponents(c+a,p+u,f+x,_+b).normalize(),i[3].setComponents(c-a,p-u,f-x,_-b).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,p-d,f-m,_-v).normalize();else if(i[4].setComponents(c-l,p-d,f-m,_-v).normalize(),t===di)i[5].setComponents(c+l,p+d,f+m,_+v).normalize();else if(t===pa)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Bv.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zl.x=i.normal.x>0?e.max.x:e.min.x,zl.y=i.normal.y>0?e.max.y:e.min.y,zl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wn=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new A,oc=new A,Jf=new Re,la=new In,Vl=new Zt,Iu=new A,Qf=new A,es=class extends Lt{constructor(e=new At,t=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)rc.fromBufferAttribute(t,i-1),oc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=rc.distanceTo(oc);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;Jf.copy(i).invert(),la.copy(e.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),y=h.getX(x+1),b=Gl(this,e,la,l,f,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Gl(this,e,la,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=Gl(this,e,la,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Gl(this,e,la,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(rc.fromBufferAttribute(a,i),oc.fromBufferAttribute(a,r),t.distanceSqToSegment(rc,oc,Iu,Qf)>n)return;Iu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Iu);if(!(c<e.near||c>e.far))return{distance:c,point:Qf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var em=new A,tm=new A,ts=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)em.fromBufferAttribute(t,i),tm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+em.distanceTo(tm);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pi=class extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm=new Re,zu=new In,Wl=new Zt,Xl=new A,ns=class extends Lt{constructor(e=new At,t=new Pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(i),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;nm.copy(i).invert(),zu.copy(e.ray).applyMatrix4(nm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Xl.fromBufferAttribute(u,m),im(Xl,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Xl.fromBufferAttribute(u,g),im(Xl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function im(s,e,t,n,i,r,o){let a=zu.distanceSqToPoint(s);if(a<t){let l=new A;zu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var tr=class extends jt{constructor(e,t,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Rs=class extends jt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sa=class extends jt{constructor(e,t,n=Ds,i,r,o,a=Qt,l=Qt,c,h=$r,u=1){if(h!==$r&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var to=class s extends At{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(p,2));function y(){let v=new A,_=new A,E=0,S=(t-e)/n;for(let T=0;T<=r;T++){let w=[],M=T/r,C=M*(t-e)+e;for(let L=0;L<=i;L++){let N=L/i,k=N*l+a,U=Math.sin(k),F=Math.cos(k);_.x=C*U,_.y=-M*n+m,_.z=C*F,u.push(_.x,_.y,_.z),v.set(U,S,F).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-M),w.push(g++)}x.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let M=x[w][T],C=x[w+1][T],L=x[w+1][T+1],N=x[w][T+1];(e>0||w!==0)&&(h.push(M,C,N),E+=3),(t>0||w!==r-1)&&(h.push(C,L,N),E+=3)}c.addGroup(f,E,0),f+=E}function b(v){let _=g,E=new me,S=new A,T=0,w=v===!0?e:t,M=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let C=g;for(let L=0;L<=i;L++){let k=L/i*l+a,U=Math.cos(k),F=Math.sin(k);S.x=w*F,S.y=m*M,S.z=w*U,u.push(S.x,S.y,S.z),d.push(0,M,0),E.x=U*.5+.5,E.y=F*.5*M+.5,p.push(E.x,E.y),g++}for(let L=0;L<i;L++){let N=_+L,k=C+L;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),T+=3}c.addGroup(f,T,v===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class s extends to{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ql=new A,$l=new A,Lu=new A,Yl=new an,nr=class extends At{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Xr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:f}=Yl;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Yl.getNormal(Lu),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let b=(y+1)%3,v=u[y],_=u[b],E=Yl[h[y]],S=Yl[h[b]],T=`${v}_${_}`,w=`${_}_${v}`;w in d&&d[w]?(Lu.dot(d[w].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(S.x,S.y,S.z)),d[w]=null):T in d||(d[T]={index0:c[y],index1:c[b],normal:Lu.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];ql.fromBufferAttribute(a,x),$l.fromBufferAttribute(a,m),p.push(ql.x,ql.y,ql.z),p.push($l.x,$l.y,$l.z)}this.setAttribute("position",new It(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var is=class s extends At{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let y=f*d-o;for(let b=0;b<c;b++){let v=b*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let b=y+c*f,v=y+c*(f+1),_=y+1+c*(f+1),E=y+1+c*f;p.push(b,v,E),p.push(v,_,E)}this.setIndex(p),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ra=class extends At{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,r=new A;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let g=d,x=d+p;g<x;g+=3)for(let m=0;m<3;m++){let f=a.getX(g+m),y=a.getX(g+(m+1)%3);i.fromBufferAttribute(o,f),r.fromBufferAttribute(o,y),sm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),sm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new It(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function sm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var mi=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ac=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kl(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function rm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function sg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ss=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends ss{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=e,a=2*t-n;break;case Hu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=e,l=2*n-t;break;case Hu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let _=0;_!==a;++_)r[_]=f*o[h+_]+y*o[c+_]+b*o[l+_]+v*o[u+_];return r}},no=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},hc=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kl(t,this.TimeBufferType),this.values=Kl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ji:t=this.InterpolantFactoryMethodDiscrete;break;case Qi:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return Qi;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Fv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Qi;var rs=class extends Dn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ji;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Ca.prototype.ValueTypeName="color";var Ii=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="number";var io=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},ti=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}};ti.prototype.ValueTypeName="quaternion";ti.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Dn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ji;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Li.prototype.ValueTypeName="vector";var Pa=class{constructor(e="",t=-1,n=[],i=Gm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Hv(l);l=rm(l,1,h),c=rm(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ii(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];sg(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];m.push(b.time),f.push(b.morphTarget===x?1:0)}i.push(new Ii(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(Li,p+".position",d,"pos",i),n(ti,p+".quaternion",d,"rot",i),n(Li,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function zv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return Ca;case"quaternion":return ti;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zv(s.type);if(s.times===void 0){let t=[],n=[];sg(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},uc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rg=new uc,Di=class{constructor(e){this.manager=e!==void 0?e:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:i});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:b,value:v})=>{if(b)f.close();else{x+=v.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,S=h.length;E<S;E++){let T=h[E];T.onProgress&&T.onProgress(_)}f.enqueue(v),y()}},b=>{f.error(b)})}}});return new Response(m)}else throw new Vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ei.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,dc=class extends Di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Vr.get(o);u===void 0&&(u=[],Vr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Yr("img");function l(){h(),t&&t(this);let u=Vr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Ei.remove(`image:${e}`);let d=Vr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ia=class extends Di{constructor(e){super(e)}load(e,t,n,i){let r=new jt,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ir=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},La=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Du=new Re,om=new A,am=new A,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;om.setFromMatrixPosition(e.matrixWorld),t.position.copy(om),am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(am),t.updateMatrixWorld(),Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gu=class extends Da{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends ir{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},lm=new Re,ca=new A,Nu=new A,Wu=class extends Da{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),n.position.copy(ca),Nu.copy(n.position),Nu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nu),n.updateMatrixWorld(),i.makeTranslation(-ca.x,-ca.y,-ca.z),lm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lm,n.coordinateSystem,n.reversedDepth)}},ka=class extends ir{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gi=class extends xa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends Da{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ua=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ku=new WeakMap,Oa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(ku.has(o)===!0)i&&i(ku.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ku.set(l,c),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vd="\\[\\]\\.:\\/",Gv=new RegExp("["+vd+"]","g"),yd="[^"+vd+"]",Wv="[^"+vd.replace("\\.","")+"]",Xv=/((?:WC+[\/:])*)/.source.replace("WC",yd),qv=/(WCOD+)?/.source.replace("WCOD",Wv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),Yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),Kv=new RegExp("^"+Xv+qv+$v+Yv+"$"),jv=["material","materials","bones","map"],qu=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gv,"")}static parseTrackName(e){let t=Kv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=qu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gS=new Float32Array(1);var Cs=class extends Ss{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var cm=new Re,rr=class{constructor(e,t,n=0,i=1/0){this.ray=new In(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cm),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(hm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)$u(e[i],this,n,t);return n.sort(hm),n}};function hm(s,e){return s.distance-e.distance}function $u(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)$u(r[o],e,t,!0)}}var Ps=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var um=new A,jl=new A,Gr=new A,Wr=new A,Uu=new A,Zv=new A,Jv=new A,un=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){um.subVectors(e,this.start),jl.subVectors(this.end,this.start);let n=jl.dot(jl),r=jl.dot(um)/n;return t&&(r=je(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Zv,n=Jv){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Gr.subVectors(c,a),Wr.subVectors(h,l),Uu.subVectors(a,l);let u=Gr.dot(Gr),d=Wr.dot(Wr),p=Wr.dot(Uu);if(u<=i&&d<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=i)r=0,o=p/d,o=je(o,0,1);else{let g=Gr.dot(Uu);if(d<=i)o=0,r=je(-g/u,0,1);else{let x=Gr.dot(Wr),m=u*d-x*x;m!==0?r=je((x*p-g*d)/m,0,1):r=0,o=(x*r+p)/d,o<0?(o=0,r=je(-g/u,0,1)):o>1&&(o=1,r=je((x-g)/u,0,1))}}return t.copy(a).add(Gr.multiplyScalar(r)),n.copy(l).add(Wr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Ba=class extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bd(s,e,t,n){let i=Qv(n);switch(t){case rd:return s*e;case Tc:return s*e/i.components*i.byteLength;case Ac:return s*e/i.components*i.byteLength;case ad:return s*e*2/i.components*i.byteLength;case Rc:return s*e*2/i.components*i.byteLength;case od:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case Cc:return s*e*4/i.components*i.byteLength;case Ha:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Dc:return Math.max(s,16)*Math.max(e,8)/4;case Pc:case Lc:return Math.max(s,8)*Math.max(e,8)/2;case Nc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qv(s){switch(s){case xi:case td:return{byteLength:1,components:1};case oo:case nd:case ao:return{byteLength:2,components:1};case Ec:case Sc:return{byteLength:2,components:4};case Ds:case Mc:case ni:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ey(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ny=`#ifdef USE_ALPHAHASH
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
#endif`,iy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ay=`#ifdef USE_AOMAP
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
#endif`,ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cy=`#ifdef USE_BATCHING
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
#endif`,hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fy=`#ifdef USE_IRIDESCENCE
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
#endif`,my=`#ifdef USE_BUMPMAP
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
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,by=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ey=`#define PI 3.141592653589793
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
} // validated`,Sy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ty=`vec3 transformedNormal = objectNormal;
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
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vy=`#ifdef USE_GRADIENTMAP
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
}`,Gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qy=`uniform bool receiveShadow;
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
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jy=`PhysicalMaterial material;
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
#endif`,Qy=`struct PhysicalMaterial {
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
}`,eb=`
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
#endif`,tb=`#if defined( RE_IndirectDiffuse )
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
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hb=`#if defined( USE_POINTS_UV )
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
#endif`,ub=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`#ifdef USE_MORPHTARGETS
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
#endif`,xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mb=`#ifdef USE_NORMALMAP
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
#endif`,Eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ab=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,Vb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,E_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:ty,alphahash_pars_fragment:ny,alphamap_fragment:iy,alphamap_pars_fragment:sy,alphatest_fragment:ry,alphatest_pars_fragment:oy,aomap_fragment:ay,aomap_pars_fragment:ly,batching_pars_vertex:cy,batching_vertex:hy,begin_vertex:uy,beginnormal_vertex:dy,bsdfs:py,iridescence_fragment:fy,bumpmap_pars_fragment:my,clipping_planes_fragment:gy,clipping_planes_pars_fragment:xy,clipping_planes_pars_vertex:vy,clipping_planes_vertex:yy,color_fragment:by,color_pars_fragment:_y,color_pars_vertex:wy,color_vertex:My,common:Ey,cube_uv_reflection_fragment:Sy,defaultnormal_vertex:Ty,displacementmap_pars_vertex:Ay,displacementmap_vertex:Ry,emissivemap_fragment:Cy,emissivemap_pars_fragment:Py,colorspace_fragment:Iy,colorspace_pars_fragment:Ly,envmap_fragment:Dy,envmap_common_pars_fragment:Ny,envmap_pars_fragment:ky,envmap_pars_vertex:Uy,envmap_physical_pars_fragment:$y,envmap_vertex:Oy,fog_vertex:By,fog_pars_vertex:Fy,fog_fragment:Hy,fog_pars_fragment:zy,gradientmap_pars_fragment:Vy,lightmap_pars_fragment:Gy,lights_lambert_fragment:Wy,lights_lambert_pars_fragment:Xy,lights_pars_begin:qy,lights_toon_fragment:Yy,lights_toon_pars_fragment:Ky,lights_phong_fragment:jy,lights_phong_pars_fragment:Zy,lights_physical_fragment:Jy,lights_physical_pars_fragment:Qy,lights_fragment_begin:eb,lights_fragment_maps:tb,lights_fragment_end:nb,logdepthbuf_fragment:ib,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:rb,logdepthbuf_vertex:ob,map_fragment:ab,map_pars_fragment:lb,map_particle_fragment:cb,map_particle_pars_fragment:hb,metalnessmap_fragment:ub,metalnessmap_pars_fragment:db,morphinstance_vertex:pb,morphcolor_vertex:fb,morphnormal_vertex:mb,morphtarget_pars_vertex:gb,morphtarget_vertex:xb,normal_fragment_begin:vb,normal_fragment_maps:yb,normal_pars_fragment:bb,normal_pars_vertex:_b,normal_vertex:wb,normalmap_pars_fragment:Mb,clearcoat_normal_fragment_begin:Eb,clearcoat_normal_fragment_maps:Sb,clearcoat_pars_fragment:Tb,iridescence_pars_fragment:Ab,opaque_fragment:Rb,packing:Cb,premultiplied_alpha_fragment:Pb,project_vertex:Ib,dithering_fragment:Lb,dithering_pars_fragment:Db,roughnessmap_fragment:Nb,roughnessmap_pars_fragment:kb,shadowmap_pars_fragment:Ub,shadowmap_pars_vertex:Ob,shadowmap_vertex:Bb,shadowmask_pars_fragment:Fb,skinbase_vertex:Hb,skinning_pars_vertex:zb,skinning_vertex:Vb,skinnormal_vertex:Gb,specularmap_fragment:Wb,specularmap_pars_fragment:Xb,tonemapping_fragment:qb,tonemapping_pars_fragment:$b,transmission_fragment:Yb,transmission_pars_fragment:Kb,uv_pars_fragment:jb,uv_pars_vertex:Zb,uv_vertex:Jb,worldpos_vertex:Qb,background_vert:e_,background_frag:t_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:o_,depth_frag:a_,distanceRGBA_vert:l_,distanceRGBA_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:f_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:x_,meshmatcap_vert:v_,meshmatcap_frag:y_,meshnormal_vert:b_,meshnormal_frag:__,meshphong_vert:w_,meshphong_frag:M_,meshphysical_vert:E_,meshphysical_frag:S_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:P_,shadow_frag:I_,sprite_vert:L_,sprite_frag:D_},ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},An={basic:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:_n([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:_n([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:_n([ve.points,ve.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:_n([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:_n([ve.common,ve.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:_n([ve.sprite,ve.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:_n([ve.common,ve.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:_n([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};An.physical={uniforms:_n([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var sh={r:0,b:0,g:0},cr=new fi,N_=new Re;function k_(s,e,t,n,i,r,o){let a=new Fe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,_=g(b);_===null?f(a,l):_&&_.isColor&&(f(_,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Fa)?(h===void 0&&(h=new xt(new Ri(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:lr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),cr.copy(v.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(cr)),h.material.toneMapped=ut.getTransfer(_.colorSpace)!==Et,(u!==_||d!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xt(new is(2,2),new Gn({name:"BackgroundMaterial",uniforms:lr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(sh,xd(s)),n.buffers.color.setClear(sh.r,sh.g,sh.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:x,addToRenderList:m,dispose:y}}function U_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,C,L,N,k){let U=!1,F=u(N,L,C);r!==F&&(r=F,c(r.object)),U=p(M,N,L,k),U&&g(M,N,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(M,C,L,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,L){let N=L.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let F=U[N];return F===void 0&&(F=d(l()),U[N]=F),F}function d(M){let C=[],L=[],N=[];for(let k=0;k<t;k++)C[k]=0,L[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,C,L,N){let k=r.attributes,U=C.attributes,F=0,ee=L.getAttributes();for(let X in ee)if(ee[X].location>=0){let ne=k[X],oe=U[X];if(oe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(M,C,L,N){let k={},U=C.attributes,F=0,ee=L.getAttributes();for(let X in ee)if(ee[X].location>=0){let ne=U[X];ne===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),k[X]=oe,F++}r.attributes=k,r.attributesNum=F,r.index=N}function x(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let L=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;L[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),k[M]!==C&&(s.vertexAttribDivisor(M,C),k[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,N=C.length;L<N;L++)C[L]!==M[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function b(M,C,L,N,k,U,F){F===!0?s.vertexAttribIPointer(M,C,L,k,U):s.vertexAttribPointer(M,C,L,N,k,U)}function v(M,C,L,N){x();let k=N.attributes,U=L.getAttributes(),F=C.defaultAttributeValues;for(let ee in U){let X=U[ee];if(X.location>=0){let Q=k[ee];if(Q===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let ne=Q.normalized,oe=Q.itemSize,_e=e.get(Q);if(_e===void 0)continue;let Oe=_e.buffer,ae=_e.type,Be=_e.bytesPerElement,j=ae===s.INT||ae===s.UNSIGNED_INT||Q.gpuType===Mc;if(Q.isInterleavedBufferAttribute){let ie=Q.data,$=ie.stride,ye=Q.offset;if(ie.isInstancedInterleavedBuffer){for(let pe=0;pe<X.locationSize;pe++)f(X.location+pe,ie.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let pe=0;pe<X.locationSize;pe++)m(X.location+pe);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let pe=0;pe<X.locationSize;pe++)b(X.location+pe,oe/X.locationSize,ae,ne,$*Be,(ye+oe/X.locationSize*pe)*Be,j)}else{if(Q.isInstancedBufferAttribute){for(let ie=0;ie<X.locationSize;ie++)f(X.location+ie,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ie=0;ie<X.locationSize;ie++)m(X.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let ie=0;ie<X.locationSize;ie++)b(X.location+ie,oe/X.locationSize,ae,ne,oe*Be,oe/X.locationSize*ie*Be,j)}}else if(F!==void 0){let ne=F[ee];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(X.location,ne);break;case 3:s.vertexAttrib3fv(X.location,ne);break;case 4:s.vertexAttrib4fv(X.location,ne);break;default:s.vertexAttrib1fv(X.location,ne)}}}}y()}function _(){T();for(let M in n){let C=n[M];for(let L in C){let N=C[L];for(let k in N)h(N[k].object),delete N[k];delete C[L]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let N=C[L];for(let k in N)h(N[k].object),delete N[k];delete C[L]}delete n[M.id]}function S(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let N=L[M.id];for(let k in N)h(N[k].object),delete N[k];delete L[M.id]}}function T(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function O_(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Tn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==xi&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ni&&!T)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:_,maxSamples:E}}function F_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new on,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,v=f.clippingState||null;l.value=v,v=h(g,d,b,p);for(let _=0;_!==b;++_)v[_]=t[_];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function H_(s){let e=new WeakMap;function t(o,a){return a===_c?o.mapping=or:a===wc&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===wc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var po=4,og=[.125,.215,.35,.446,.526,.582],dr=20,_d=new gi,ag=new Fe,wd=null,Md=0,Ed=0,Sd=!1,ur=(1+Math.sqrt(5))/2,uo=1/ur,lg=[new A(-ur,uo,0),new A(ur,uo,0),new A(-uo,0,ur),new A(uo,0,ur),new A(0,ur,-uo),new A(0,ur,uo),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],z_=new A,ah=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=z_}=r;wd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Md,Ed),this._renderer.xr.enabled=Sd,e.scissorTest=!1,rh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Ed=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ao,format:Tn,colorSpace:hn,depthBuffer:!1},i=cg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=G_(r,e,t)}return i}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,_d)}_sceneToCubeUV(e,t,n,i,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ag),u.toneMapping=cs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Wt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new xt(new Ri,x),f=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(ag),f=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let _=this._cubeSize;rh(i,v*_,b>2?_:0,_,_),u.setRenderTarget(i),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===or||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hg());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;rh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_d)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lg[(i-r-1)%lg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*dr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);let f=[],y=0;for(let S=0;S<dr;++S){let T=S/x,w=Math.exp(-T*T/2);f.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<f.length;S++)f[S]=f[S]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],_=3*v*(i>b-po?i-b+po:0),E=4*(this._cubeSize-v);rh(t,_,E,3*v,2*v),l.setRenderTarget(t),l.render(u,_d)}};function V_(s){let e=[],t=[],n=[],i=s,r=s-po+1+og.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-po?l=og[o-s+po-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let E=0;E<p;E++){let S=E%3*2/3-1,T=E>2?0:-1,w=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(w,x*g*E),b.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,f*g*E)}let _=new At;_.setAttribute("position",new et(y,x)),_.setAttribute("uv",new et(b,m)),_.setAttribute("faceIndex",new et(v,f)),e.push(_),i>po&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cg(s,e,t){let n=new Ai(s,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function G_(s,e,t){let n=new Float32Array(dr),i=new A(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kd(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function hg(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kd(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function ug(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function kd(){return`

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
	`}function W_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_c||l===wc,h=l===or||l===ar;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ah(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new ah(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function q_(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let b=0,v=y.length;b<v;b+=3){let _=y[b+0],E=y[b+1],S=y[b+2];d.push(_,E,E,S,S,_)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let _=b+0,E=b+1,S=b+2;d.push(_,E,E,S,S,_)}}else return;let m=new(gd(d)?ga:ma)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Y_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function K_(s,e,t){let n=new WeakMap,i=new rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*_*4*u),S=new fa(E,v,_,u);S.type=ni,S.needsUpdate=!0;let T=b*4;for(let M=0;M<u;M++){let C=m[M],L=f[M],N=y[M],k=v*_*4*M;for(let U=0;U<C.count;U++){let F=U*T;p===!0&&(i.fromBufferAttribute(C,U),E[k+F+0]=i.x,E[k+F+1]=i.y,E[k+F+2]=i.z,E[k+F+3]=0),g===!0&&(i.fromBufferAttribute(L,U),E[k+F+4]=i.x,E[k+F+5]=i.y,E[k+F+6]=i.z,E[k+F+7]=0),x===!0&&(i.fromBufferAttribute(N,U),E[k+F+8]=i.x,E[k+F+9]=i.y,E[k+F+10]=i.z,E[k+F+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new me(v,_)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function j_(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Pg=new jt,dg=new Sa(1,1),Ig=new fa,Lg=new nc,Dg=new va,pg=[],fg=[],mg=new Float32Array(16),gg=new Float32Array(9),xg=new Float32Array(4);function xo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=pg[i];if(r===void 0&&(r=new Float32Array(i),pg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function lh(s,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Z_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function Q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function ew(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function tw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xg.set(n),s.uniformMatrix2fv(this.addr,!1,xg),nn(t,n)}}function nw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;gg.set(n),s.uniformMatrix3fv(this.addr,!1,gg),nn(t,n)}}function iw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;mg.set(n),s.uniformMatrix4fv(this.addr,!1,mg),nn(t,n)}}function sw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function ow(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function aw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function lw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function hw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function uw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function dw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dg.compareFunction=pd,r=dg):r=Pg,t.setTexture2D(e||r,i)}function pw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lg,i)}function fw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dg,i)}function mw(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ig,i)}function gw(s){switch(s){case 5126:return Z_;case 35664:return J_;case 35665:return Q_;case 35666:return ew;case 35674:return tw;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return sw;case 35667:case 35671:return rw;case 35668:case 35672:return ow;case 35669:case 35673:return aw;case 5125:return lw;case 36294:return cw;case 36295:return hw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return mw}}function xw(s,e){s.uniform1fv(this.addr,e)}function vw(s,e){let t=xo(e,this.size,2);s.uniform2fv(this.addr,t)}function yw(s,e){let t=xo(e,this.size,3);s.uniform3fv(this.addr,t)}function bw(s,e){let t=xo(e,this.size,4);s.uniform4fv(this.addr,t)}function _w(s,e){let t=xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ww(s,e){let t=xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mw(s,e){let t=xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ew(s,e){s.uniform1iv(this.addr,e)}function Sw(s,e){s.uniform2iv(this.addr,e)}function Tw(s,e){s.uniform3iv(this.addr,e)}function Aw(s,e){s.uniform4iv(this.addr,e)}function Rw(s,e){s.uniform1uiv(this.addr,e)}function Cw(s,e){s.uniform2uiv(this.addr,e)}function Pw(s,e){s.uniform3uiv(this.addr,e)}function Iw(s,e){s.uniform4uiv(this.addr,e)}function Lw(s,e,t){let n=this.cache,i=e.length,r=lh(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Pg,r[o])}function Dw(s,e,t){let n=this.cache,i=e.length,r=lh(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Lg,r[o])}function Nw(s,e,t){let n=this.cache,i=e.length,r=lh(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Dg,r[o])}function kw(s,e,t){let n=this.cache,i=e.length,r=lh(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ig,r[o])}function Uw(s){switch(s){case 5126:return xw;case 35664:return vw;case 35665:return yw;case 35666:return bw;case 35674:return _w;case 35675:return ww;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return Sw;case 35668:case 35672:return Tw;case 35669:case 35673:return Aw;case 5125:return Rw;case 36294:return Cw;case 36295:return Pw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return kw}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gw(t.type)}},Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uw(t.type)}},Cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Td=/(\w+)(\])?(\[|\.)?/g;function vg(s,e){s.seq.push(e),s.map[e.id]=e}function Ow(s,e,t){let n=s.name,i=n.length;for(Td.lastIndex=0;;){let r=Td.exec(n),o=Td.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vg(t,c===void 0?new Ad(a,s,e):new Rd(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Cd(a),vg(t,u)),t=u}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ow(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function yg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Bw=37297,Fw=0;function Hw(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bg=new Qe;function zw(s){ut._getMatrix(bg,ut.workingColorSpace,s);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case ua:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _g(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hw(s.getShaderSource(e),a)}else return r}function Vw(s,e){let t=zw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gw(s,e){let t;switch(e){case km:t="Linear";break;case Um:t="Reinhard";break;case Om:t="Cineon";break;case Bm:t="ACESFilmic";break;case Hm:t="AgX";break;case zm:t="Neutral";break;case Fm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new A;function Ww(){ut.getLuminanceCoefficients(oh);let s=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function qw(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $w(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function $a(s){return s!==""}function wg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(s){return s.replace(Yw,jw)}var Kw=new Map;function jw(s,e){let t=nt[e];if(t===void 0){let n=Kw.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pd(t)}var Zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(s){return s.replace(Zw,Jw)}function Jw(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Qw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===fm?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function eM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function nM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Dm:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function iM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qw(t),c=eM(t),h=tM(t),u=nM(t),d=iM(t),p=Xw(t),g=qw(r),x=i.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),f.length>0&&(f+=`
`)):(m=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[Sg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?nt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Gw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Vw("linearToOutputTexel",t.outputColorSpace),Ww(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=Pd(o),o=wg(o,t),o=Mg(o,t),a=Pd(a),a=wg(a,t),a=Mg(a,t),o=Eg(o),a=Eg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+m+o,v=y+f+a,_=yg(i,i.VERTEX_SHADER,b),E=yg(i,i.FRAGMENT_SHADER,v);i.attachShader(x,_),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(_)||"",k=i.getShaderInfoLog(E)||"",U=L.trim(),F=N.trim(),ee=k.trim(),X=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,_,E);else{let ne=_g(i,_,"vertex"),oe=_g(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ne+`
`+oe)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||ee==="")&&(Q=!1);Q&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:ee,prefix:f}})}i.deleteShader(_),i.deleteShader(E),T=new fo(i,x),w=$w(i,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Bw)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}var rM=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=rM++,this.code=e,this.usedTimes=0}};function oM(s,e,t,n,i,r,o){let a=new Zr,l=new Id,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,L,N){let k=L.fog,U=N.geometry,F=w.isMeshStandardMaterial?L.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),X=ee&&ee.mapping===Fa?ee.image.height:null,Q=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ne=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=ne!==void 0?ne.length:0,_e=0;U.morphAttributes.position!==void 0&&(_e=1),U.morphAttributes.normal!==void 0&&(_e=2),U.morphAttributes.color!==void 0&&(_e=3);let Oe,ae,Be,j;if(Q){let st=An[Q];Oe=st.vertexShader,ae=st.fragmentShader}else Oe=w.vertexShader,ae=w.fragmentShader,l.update(w),Be=l.getVertexShaderID(w),j=l.getFragmentShaderID(w);let ie=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,Le=!!w.map,O=!!w.matcap,P=!!ee,Ee=!!w.aoMap,we=!!w.lightMap,ge=!!w.bumpMap,ce=!!w.normalMap,Ye=!!w.displacementMap,Ce=!!w.emissiveMap,Ke=!!w.metalnessMap,_t=!!w.roughnessMap,Je=w.anisotropy>0,D=w.clearcoat>0,R=w.dispersion>0,H=w.iridescence>0,Z=w.sheen>0,se=w.transmission>0,J=Je&&!!w.anisotropyMap,De=D&&!!w.clearcoatMap,de=D&&!!w.clearcoatNormalMap,Ne=D&&!!w.clearcoatRoughnessMap,Ue=H&&!!w.iridescenceMap,he=H&&!!w.iridescenceThicknessMap,Se=Z&&!!w.sheenColorMap,ze=Z&&!!w.sheenRoughnessMap,Ae=!!w.specularMap,xe=!!w.specularColorMap,Xe=!!w.specularIntensityMap,B=se&&!!w.transmissionMap,le=se&&!!w.thicknessMap,fe=!!w.gradientMap,Me=!!w.alphaMap,re=w.alphaTest>0,te=!!w.alphaHash,Pe=!!w.extensions,qe=cs;w.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=s.toneMapping);let wt={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Oe,fragmentShader:ae,defines:w.defines,customVertexShaderID:Be,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:hn,alphaToCoverage:!!w.alphaToCoverage,map:Le,matcap:O,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:X,aoMap:Ee,lightMap:we,bumpMap:ge,normalMap:ce,displacementMap:d&&Ye,emissiveMap:Ce,normalMapObjectSpace:ce&&w.normalMapType===qm,normalMapTangentSpace:ce&&w.normalMapType===cd,metalnessMap:Ke,roughnessMap:_t,anisotropy:Je,anisotropyMap:J,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:de,clearcoatRoughnessMap:Ne,dispersion:R,iridescence:H,iridescenceMap:Ue,iridescenceThicknessMap:he,sheen:Z,sheenColorMap:Se,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:xe,specularIntensityMap:Xe,transmission:se,transmissionMap:B,thicknessMap:le,gradientMap:fe,opaque:w.transparent===!1&&w.blending===Js&&w.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:te,combine:w.combine,mapUv:Le&&x(w.map.channel),aoMapUv:Ee&&x(w.aoMap.channel),lightMapUv:we&&x(w.lightMap.channel),bumpMapUv:ge&&x(w.bumpMap.channel),normalMapUv:ce&&x(w.normalMap.channel),displacementMapUv:Ye&&x(w.displacementMap.channel),emissiveMapUv:Ce&&x(w.emissiveMap.channel),metalnessMapUv:Ke&&x(w.metalnessMap.channel),roughnessMapUv:_t&&x(w.roughnessMap.channel),anisotropyMapUv:J&&x(w.anisotropyMap.channel),clearcoatMapUv:De&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(w.sheenRoughnessMap.channel),specularMapUv:Ae&&x(w.specularMap.channel),specularColorMapUv:xe&&x(w.specularColorMap.channel),specularIntensityMapUv:Xe&&x(w.specularIntensityMap.channel),transmissionMapUv:B&&x(w.transmissionMap.channel),thicknessMapUv:le&&x(w.thicknessMap.channel),alphaMapUv:Me&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ce||Je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(Le||Me),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:_e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:qe,decodeVideoTexture:Le&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Ce&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===kt,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&w.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function f(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(M,w),b(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],C;if(M){let L=An[M];C=qa.clone(L.uniforms)}else C=w.uniforms;return C}function _(w,M){let C;for(let L=0,N=h.length;L<N;L++){let k=h[L];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new sM(s,M,w,r),h.push(C)),C}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:_,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:T}}function aM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function lM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Tg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ag(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||lM),n.length>1&&n.sort(d||Tg),i.length>1&&i.sort(d||Tg)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function cM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ag,s.set(n,[o])):i>=r.length?(o=new Ag,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function hM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Fe};break;case"SpotLight":t={position:new A,direction:new A,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function uM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var dM=0;function pM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fM(s){let e=new hM,t=uM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new Re,o=new Re;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,b=0,v=0,_=0,E=0,S=0;c.sort(pM);for(let w=0,M=c.length;w<M;w++){let C=c[w],L=C.color,N=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],N);S++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=F,p++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(L).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[x]=F;let ee=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,ee.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=ee.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=U,v++}x++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(L).multiplyScalar(N),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=F,m++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let ee=C.shadow,X=t.get(C);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(N),F.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=F,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==y||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==_||T.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=y,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=_,T.numLightProbes=S,n.version=dM++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let b=c[f];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Rg(s){let e=new fM(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Rg(s),e.set(i,[a])):r>=o.length?(a=new Rg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`;function vM(s,e,t){let n=new As,i=new me,r=new me,o=new rt,a=new ac({depthPacking:Xm}),l=new lc,c={},h=t.maxTextureSize,u={[yn]:en,[en]:yn,[kt]:kt},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:gM,fragmentShader:xM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let f=this.type;this.render=function(E,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=f!==Ni&&this.type===Ni,k=f===Ni&&this.type!==Ni;for(let U=0,F=E.length;U<F;U++){let ee=E[U],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let Q=X.getFrameExtents();if(i.multiply(Q),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,X.mapSize.y=r.y)),X.map===null||N===!0||k===!0){let oe=this.type!==Ni?{minFilter:Qt,magFilter:Qt}:{};X.map!==null&&X.map.dispose(),X.map=new Ai(i.x,i.y,oe),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let ne=X.getViewportCount();for(let oe=0;oe<ne;oe++){let _e=X.getViewport(oe);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),L.viewport(o),X.updateMatrices(ee,oe),n=X.getFrustum(),v(S,T,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Ni&&y(X,T),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,C)};function y(E,S){let T=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ai(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(S,null,T,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(S,null,T,p,x,null)}function b(E,S,T,w){let M=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=M.uuid,N=S.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let U=k[N];U===void 0&&(U=M.clone(),k[N]=U,S.addEventListener("dispose",_)),M=U}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Ni?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=T}return M}function v(E,S,T,w,M){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let N=e.update(E),k=E.material;if(Array.isArray(k)){let U=N.groups;for(let F=0,ee=U.length;F<ee;F++){let X=U[F],Q=k[X.materialIndex];if(Q&&Q.visible){let ne=b(E,Q,w,M);E.onBeforeShadow(s,E,S,T,N,ne,X),s.renderBufferDirect(T,null,N,ne,E,X),E.onAfterShadow(s,E,S,T,N,ne,X)}}}else if(k.visible){let U=b(E,k,w,M);E.onBeforeShadow(s,E,S,T,N,U,null),s.renderBufferDirect(T,null,N,U,E,null),E.onAfterShadow(s,E,S,T,N,U,null)}}let L=E.children;for(let N=0,k=L.length;N<k;N++)v(L[N],S,T,w,M)}function _(E){E.target.removeEventListener("dispose",_);for(let T in c){let w=c[T],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var yM={[fc]:mc,[gc]:yc,[xc]:bc,[Qs]:vc,[mc]:fc,[yc]:gc,[bc]:xc,[vc]:Qs};function bM(s,e){function t(){let B=!1,le=new rt,fe=null,Me=new rt(0,0,0,0);return{setMask:function(re){fe!==re&&!B&&(s.colorMask(re,re,re,re),fe=re)},setLocked:function(re){B=re},setClear:function(re,te,Pe,qe,wt){wt===!0&&(re*=qe,te*=qe,Pe*=qe),le.set(re,te,Pe,qe),Me.equals(le)===!1&&(s.clearColor(re,te,Pe,qe),Me.copy(le))},reset:function(){B=!1,fe=null,Me.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,fe=null,Me=null,re=null;return{setReversed:function(te){if(le!==te){let Pe=e.get("EXT_clip_control");te?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),le=te;let qe=re;re=null,this.setClear(qe)}},getReversed:function(){return le},setTest:function(te){te?ie(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(te){fe!==te&&!B&&(s.depthMask(te),fe=te)},setFunc:function(te){if(le&&(te=yM[te]),Me!==te){switch(te){case fc:s.depthFunc(s.NEVER);break;case mc:s.depthFunc(s.ALWAYS);break;case gc:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case xc:s.depthFunc(s.EQUAL);break;case vc:s.depthFunc(s.GEQUAL);break;case yc:s.depthFunc(s.GREATER);break;case bc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=te}},setLocked:function(te){B=te},setClear:function(te){re!==te&&(le&&(te=1-te),s.clearDepth(te),re=te)},reset:function(){B=!1,fe=null,Me=null,re=null,le=!1}}}function i(){let B=!1,le=null,fe=null,Me=null,re=null,te=null,Pe=null,qe=null,wt=null;return{setTest:function(st){B||(st?ie(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(st){le!==st&&!B&&(s.stencilMask(st),le=st)},setFunc:function(st,On,Bn){(fe!==st||Me!==On||re!==Bn)&&(s.stencilFunc(st,On,Bn),fe=st,Me=On,re=Bn)},setOp:function(st,On,Bn){(te!==st||Pe!==On||qe!==Bn)&&(s.stencilOp(st,On,Bn),te=st,Pe=On,qe=Bn)},setLocked:function(st){B=st},setClear:function(st){wt!==st&&(s.clearStencil(st),wt=st)},reset:function(){B=!1,le=null,fe=null,Me=null,re=null,te=null,Pe=null,qe=null,wt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,b=null,v=null,_=null,E=null,S=new Fe(0,0,0),T=0,w=!1,M=null,C=null,L=null,N=null,k=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ee=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=ee>=2);let Q=null,ne={},oe=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Oe=new rt().fromArray(oe),ae=new rt().fromArray(_e);function Be(B,le,fe,Me){let re=new Uint8Array(4),te=s.createTexture();s.bindTexture(B,te),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<fe;Pe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(le+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return te}let j={};j[s.TEXTURE_2D]=Be(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=Be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=Be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=Be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(s.DEPTH_TEST),o.setFunc(Qs),ge(!1),ce(Yu),ie(s.CULL_FACE),Ee(ls);function ie(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function $(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function ye(B,le){return u[B]!==le?(s.bindFramebuffer(B,le),u[B]=le,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=le),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=le),!0):!1}function pe(B,le){let fe=p,Me=!1;if(B){fe=d.get(le),fe===void 0&&(fe=[],d.set(le,fe));let re=B.textures;if(fe.length!==re.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let te=0,Pe=re.length;te<Pe;te++)fe[te]=s.COLOR_ATTACHMENT0+te;fe.length=re.length,Me=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,Me=!0);Me&&s.drawBuffers(fe)}function Le(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let O={[ws]:s.FUNC_ADD,[gm]:s.FUNC_SUBTRACT,[xm]:s.FUNC_REVERSE_SUBTRACT};O[vm]=s.MIN,O[ym]=s.MAX;let P={[bm]:s.ZERO,[_m]:s.ONE,[wm]:s.SRC_COLOR,[Jl]:s.SRC_ALPHA,[Rm]:s.SRC_ALPHA_SATURATE,[Tm]:s.DST_COLOR,[Em]:s.DST_ALPHA,[Mm]:s.ONE_MINUS_SRC_COLOR,[Ql]:s.ONE_MINUS_SRC_ALPHA,[Am]:s.ONE_MINUS_DST_COLOR,[Sm]:s.ONE_MINUS_DST_ALPHA,[Cm]:s.CONSTANT_COLOR,[Pm]:s.ONE_MINUS_CONSTANT_COLOR,[Im]:s.CONSTANT_ALPHA,[Lm]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(B,le,fe,Me,re,te,Pe,qe,wt,st){if(B===ls){x===!0&&($(s.BLEND),x=!1);return}if(x===!1&&(ie(s.BLEND),x=!0),B!==mm){if(B!==m||st!==w){if((f!==ws||v!==ws)&&(s.blendEquation(s.FUNC_ADD),f=ws,v=ws),st)switch(B){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ju:s.blendFunc(s.ONE,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ju:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ju:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,b=null,_=null,E=null,S.set(0,0,0),T=0,m=B,w=st}return}re=re||le,te=te||fe,Pe=Pe||Me,(le!==f||re!==v)&&(s.blendEquationSeparate(O[le],O[re]),f=le,v=re),(fe!==y||Me!==b||te!==_||Pe!==E)&&(s.blendFuncSeparate(P[fe],P[Me],P[te],P[Pe]),y=fe,b=Me,_=te,E=Pe),(qe.equals(S)===!1||wt!==T)&&(s.blendColor(qe.r,qe.g,qe.b,wt),S.copy(qe),T=wt),m=B,w=!1}function we(B,le){B.side===kt?$(s.CULL_FACE):ie(s.CULL_FACE);let fe=B.side===en;le&&(fe=!fe),ge(fe),B.blending===Js&&B.transparent===!1?Ee(ls):Ee(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Me=B.stencilWrite;a.setTest(Me),Me&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(B){M!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),M=B)}function ce(B){B!==dm?(ie(s.CULL_FACE),B!==C&&(B===Yu?s.cullFace(s.BACK):B===pm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),C=B}function Ye(B){B!==L&&(F&&s.lineWidth(B),L=B)}function Ce(B,le,fe){B?(ie(s.POLYGON_OFFSET_FILL),(N!==le||k!==fe)&&(s.polygonOffset(le,fe),N=le,k=fe)):$(s.POLYGON_OFFSET_FILL)}function Ke(B){B?ie(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function _t(B){B===void 0&&(B=s.TEXTURE0+U-1),Q!==B&&(s.activeTexture(B),Q=B)}function Je(B,le,fe){fe===void 0&&(Q===null?fe=s.TEXTURE0+U-1:fe=Q);let Me=ne[fe];Me===void 0&&(Me={type:void 0,texture:void 0},ne[fe]=Me),(Me.type!==B||Me.texture!==le)&&(Q!==fe&&(s.activeTexture(fe),Q=fe),s.bindTexture(B,le||j[B]),Me.type=B,Me.texture=le)}function D(){let B=ne[Q];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){Oe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Oe.copy(B))}function ze(B){ae.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ae.copy(B))}function Ae(B,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let Me=fe.get(B);Me===void 0&&(Me=s.getUniformBlockIndex(le,B.name),fe.set(B,Me))}function xe(B,le){let Me=c.get(le).get(B);l.get(le)!==Me&&(s.uniformBlockBinding(le,Me,B.__bindingPointIndex),l.set(le,Me))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,ne={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,b=null,v=null,_=null,E=null,S=new Fe(0,0,0),T=0,w=!1,M=null,C=null,L=null,N=null,k=null,Oe.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:$,bindFramebuffer:ye,drawBuffers:pe,useProgram:Le,setBlending:Ee,setMaterial:we,setFlipSided:ge,setCullFace:ce,setLineWidth:Ye,setPolygonOffset:Ce,setScissorTest:Ke,activeTexture:_t,bindTexture:Je,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:H,texImage2D:Ue,texImage3D:he,updateUBOMapping:Ae,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:se,compressedTexSubImage2D:J,compressedTexSubImage3D:De,scissor:Se,viewport:ze,reset:Xe}}function _M(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return p?new OffscreenCanvas(D,R):Yr("canvas")}function x(D,R,H){let Z=1,se=Je(D);if((se.width>H||se.height>H)&&(Z=H/Math.max(se.width,se.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let J=Math.floor(Z*se.width),De=Math.floor(Z*se.height);u===void 0&&(u=g(J,De));let de=R?g(J,De):u;return de.width=J,de.height=De,de.getContext("2d").drawImage(D,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+De+")."),de}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),D;return D}function m(D){return D.generateMipmaps}function f(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(D,R,H,Z,se=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=R;if(R===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8)),R===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),R===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8)),R===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),R===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),R===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),R===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),R===s.RGBA){let De=se?ua:ut.getTransfer(Z);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=De===Et?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(D,R){let H;return D?R===null||R===Ds||R===lo?H=s.DEPTH24_STENCIL8:R===ni?H=s.DEPTH32F_STENCIL8:R===oo&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ds||R===lo?H=s.DEPTH_COMPONENT24:R===ni?H=s.DEPTH_COMPONENT32F:R===oo&&(H=s.DEPTH_COMPONENT16),H}function _(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qt&&D.minFilter!==cn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function E(D){let R=D.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&h.delete(R)}function S(D){let R=D.target;R.removeEventListener("dispose",S),M(R)}function T(D){let R=n.get(D);if(R.__webglInit===void 0)return;let H=D.source,Z=d.get(H);if(Z){let se=Z[R.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(D),Object.keys(Z).length===0&&d.delete(H)}n.remove(D)}function w(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let H=D.source,Z=d.get(H);delete Z[R.__cacheKey],o.memory.textures--}function M(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let se=0;se<R.__webglFramebuffer[Z].length;se++)s.deleteFramebuffer(R.__webglFramebuffer[Z][se]);else s.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)s.deleteFramebuffer(R.__webglFramebuffer[Z]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let H=D.textures;for(let Z=0,se=H.length;Z<se;Z++){let J=n.get(H[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[Z])}n.remove(D)}let C=0;function L(){C=0}function N(){let D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function k(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){let H=n.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,D,R);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+R)}function F(D,R){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){j(H,D,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+R)}function ee(D,R){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){j(H,D,R);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+R)}function X(D,R){let H=n.get(D);if(D.version>0&&H.__version!==D.version){ie(H,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+R)}let Q={[Si]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Ms]:s.MIRRORED_REPEAT},ne={[Qt]:s.NEAREST,[ro]:s.NEAREST_MIPMAP_NEAREST,[hs]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Ls]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},oe={[$m]:s.NEVER,[Qm]:s.ALWAYS,[Ym]:s.LESS,[pd]:s.LEQUAL,[Km]:s.EQUAL,[Jm]:s.GEQUAL,[jm]:s.GREATER,[Zm]:s.NOTEQUAL};function _e(D,R){if(R.type===ni&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===cn||R.magFilter===Ls||R.magFilter===hs||R.magFilter===Xn||R.minFilter===cn||R.minFilter===Ls||R.minFilter===hs||R.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Q[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Q[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Q[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ne[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ne[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,oe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Qt||R.minFilter!==hs&&R.minFilter!==Xn||R.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(D,R){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",E));let Z=R.source,se=d.get(Z);se===void 0&&(se={},d.set(Z,se));let J=k(R);if(J!==D.__cacheKey){se[J]===void 0&&(se[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[J].usedTimes++;let De=se[D.__cacheKey];De!==void 0&&(se[D.__cacheKey].usedTimes--,De.usedTimes===0&&w(R)),D.__cacheKey=J,D.__webglTexture=se[J].texture}return H}function ae(D,R,H){return Math.floor(Math.floor(D/H)/R)}function Be(D,R,H,Z){let J=D.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,H,Z,R.data);else{J.sort((he,Se)=>he.start-Se.start);let De=0;for(let he=1;he<J.length;he++){let Se=J[De],ze=J[he],Ae=Se.start+Se.count,xe=ae(ze.start,R.width,4),Xe=ae(Se.start,R.width,4);ze.start<=Ae+1&&xe===Xe&&ae(ze.start+ze.count-1,R.width,4)===xe?Se.count=Math.max(Se.count,ze.start+ze.count-Se.start):(++De,J[De]=ze)}J.length=De+1;let de=s.getParameter(s.UNPACK_ROW_LENGTH),Ne=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let he=0,Se=J.length;he<Se;he++){let ze=J[he],Ae=Math.floor(ze.start/4),xe=Math.ceil(ze.count/4),Xe=Ae%R.width,B=Math.floor(Ae/R.width),le=xe,fe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Xe,B,le,fe,H,Z,R.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,de),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function j(D,R,H){let Z=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=s.TEXTURE_3D);let se=Oe(D,R),J=R.source;t.bindTexture(Z,D.__webglTexture,s.TEXTURE0+H);let De=n.get(J);if(J.version!==De.__version||se===!0){t.activeTexture(s.TEXTURE0+H);let de=ut.getPrimaries(ut.workingColorSpace),Ne=R.colorSpace===vi?null:ut.getPrimaries(R.colorSpace),Ue=R.colorSpace===vi||de===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let he=x(R.image,!1,i.maxTextureSize);he=_t(R,he);let Se=r.convert(R.format,R.colorSpace),ze=r.convert(R.type),Ae=b(R.internalFormat,Se,ze,R.colorSpace,R.isVideoTexture);_e(Z,R);let xe,Xe=R.mipmaps,B=R.isVideoTexture!==!0,le=De.__version===void 0||se===!0,fe=J.dataReady,Me=_(R,he);if(R.isDepthTexture)Ae=v(R.format===co,R.type),le&&(B?t.texStorage2D(s.TEXTURE_2D,1,Ae,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Ae,he.width,he.height,0,Se,ze,null));else if(R.isDataTexture)if(Xe.length>0){B&&le&&t.texStorage2D(s.TEXTURE_2D,Me,Ae,Xe[0].width,Xe[0].height);for(let re=0,te=Xe.length;re<te;re++)xe=Xe[re],B?fe&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,ze,xe.data):t.texImage2D(s.TEXTURE_2D,re,Ae,xe.width,xe.height,0,Se,ze,xe.data);R.generateMipmaps=!1}else B?(le&&t.texStorage2D(s.TEXTURE_2D,Me,Ae,he.width,he.height),fe&&Be(R,he,Se,ze)):t.texImage2D(s.TEXTURE_2D,0,Ae,he.width,he.height,0,Se,ze,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Ae,Xe[0].width,Xe[0].height,he.depth);for(let re=0,te=Xe.length;re<te;re++)if(xe=Xe[re],R.format!==Tn)if(Se!==null)if(B){if(fe)if(R.layerUpdates.size>0){let Pe=bd(xe.width,xe.height,R.format,R.type);for(let qe of R.layerUpdates){let wt=xe.data.subarray(qe*Pe/xe.data.BYTES_PER_ELEMENT,(qe+1)*Pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,qe,xe.width,xe.height,1,Se,wt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,he.depth,Se,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Ae,xe.width,xe.height,he.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,xe.width,xe.height,he.depth,Se,ze,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Ae,xe.width,xe.height,he.depth,0,Se,ze,xe.data)}else{B&&le&&t.texStorage2D(s.TEXTURE_2D,Me,Ae,Xe[0].width,Xe[0].height);for(let re=0,te=Xe.length;re<te;re++)xe=Xe[re],R.format!==Tn?Se!==null?B?fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Ae,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?fe&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,xe.width,xe.height,Se,ze,xe.data):t.texImage2D(s.TEXTURE_2D,re,Ae,xe.width,xe.height,0,Se,ze,xe.data)}else if(R.isDataArrayTexture)if(B){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Ae,he.width,he.height,he.depth),fe)if(R.layerUpdates.size>0){let re=bd(he.width,he.height,R.format,R.type);for(let te of R.layerUpdates){let Pe=he.data.subarray(te*re/he.data.BYTES_PER_ELEMENT,(te+1)*re/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,Se,ze,Pe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,ze,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,he.width,he.height,he.depth,0,Se,ze,he.data);else if(R.isData3DTexture)B?(le&&t.texStorage3D(s.TEXTURE_3D,Me,Ae,he.width,he.height,he.depth),fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,ze,he.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,he.width,he.height,he.depth,0,Se,ze,he.data);else if(R.isFramebufferTexture){if(le)if(B)t.texStorage2D(s.TEXTURE_2D,Me,Ae,he.width,he.height);else{let re=he.width,te=he.height;for(let Pe=0;Pe<Me;Pe++)t.texImage2D(s.TEXTURE_2D,Pe,Ae,re,te,0,Se,ze,null),re>>=1,te>>=1}}else if(Xe.length>0){if(B&&le){let re=Je(Xe[0]);t.texStorage2D(s.TEXTURE_2D,Me,Ae,re.width,re.height)}for(let re=0,te=Xe.length;re<te;re++)xe=Xe[re],B?fe&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,Se,ze,xe):t.texImage2D(s.TEXTURE_2D,re,Ae,Se,ze,xe);R.generateMipmaps=!1}else if(B){if(le){let re=Je(he);t.texStorage2D(s.TEXTURE_2D,Me,Ae,re.width,re.height)}fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,ze,he)}else t.texImage2D(s.TEXTURE_2D,0,Ae,Se,ze,he);m(R)&&f(Z),De.__version=J.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ie(D,R,H){if(R.image.length!==6)return;let Z=Oe(D,R),se=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+H);let J=n.get(se);if(se.version!==J.__version||Z===!0){t.activeTexture(s.TEXTURE0+H);let De=ut.getPrimaries(ut.workingColorSpace),de=R.colorSpace===vi?null:ut.getPrimaries(R.colorSpace),Ne=R.colorSpace===vi||De===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ue=R.isCompressedTexture||R.image[0].isCompressedTexture,he=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!Ue&&!he?Se[te]=x(R.image[te],!0,i.maxCubemapSize):Se[te]=he?R.image[te].image:R.image[te],Se[te]=_t(R,Se[te]);let ze=Se[0],Ae=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),Xe=b(R.internalFormat,Ae,xe,R.colorSpace),B=R.isVideoTexture!==!0,le=J.__version===void 0||Z===!0,fe=se.dataReady,Me=_(R,ze);_e(s.TEXTURE_CUBE_MAP,R);let re;if(Ue){B&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Xe,ze.width,ze.height);for(let te=0;te<6;te++){re=Se[te].mipmaps;for(let Pe=0;Pe<re.length;Pe++){let qe=re[Pe];R.format!==Tn?Ae!==null?B?fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,qe.width,qe.height,Ae,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,Xe,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,0,0,qe.width,qe.height,Ae,xe,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe,Xe,qe.width,qe.height,0,Ae,xe,qe.data)}}}else{if(re=R.mipmaps,B&&le){re.length>0&&Me++;let te=Je(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,Xe,te.width,te.height)}for(let te=0;te<6;te++)if(he){B?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Ae,xe,Se[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Xe,Se[te].width,Se[te].height,0,Ae,xe,Se[te].data);for(let Pe=0;Pe<re.length;Pe++){let wt=re[Pe].image[te].image;B?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,wt.width,wt.height,Ae,xe,wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,Xe,wt.width,wt.height,0,Ae,xe,wt.data)}}else{B?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae,xe,Se[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Xe,Ae,xe,Se[te]);for(let Pe=0;Pe<re.length;Pe++){let qe=re[Pe];B?fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,0,0,Ae,xe,qe.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Pe+1,Xe,Ae,xe,qe.image[te])}}}m(R)&&f(s.TEXTURE_CUBE_MAP),J.__version=se.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function $(D,R,H,Z,se,J){let De=r.convert(H.format,H.colorSpace),de=r.convert(H.type),Ne=b(H.internalFormat,De,de,H.colorSpace),Ue=n.get(R),he=n.get(H);if(he.__renderTarget=R,!Ue.__hasExternalTextures){let Se=Math.max(1,R.width>>J),ze=Math.max(1,R.height>>J);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,J,Ne,Se,ze,R.depth,0,De,de,null):t.texImage2D(se,J,Ne,Se,ze,0,De,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Ce(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,se,he.__webglTexture,0,Ye(R)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,se,he.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(D,R,H){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let Z=R.depthTexture,se=Z&&Z.isDepthTexture?Z.type:null,J=v(R.stencilBuffer,se),De=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=Ye(R);Ce(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,J,R.width,R.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,J,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,D)}else{let Z=R.textures;for(let se=0;se<Z.length;se++){let J=Z[se],De=r.convert(J.format,J.colorSpace),de=r.convert(J.type),Ne=b(J.internalFormat,De,de,J.colorSpace),Ue=Ye(R);H&&Ce(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Ne,R.width,R.height):Ce(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,Ne,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let se=Z.__webglTexture,J=Ye(R);if(R.depthTexture.format===$r)Ce(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(R.depthTexture.format===co)Ce(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(D){let R=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){let se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",se)};Z.addEventListener("dispose",se),R.__depthDisposeCallback=se}R.__boundDepthTexture=Z}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?pe(R.__webglFramebuffer[0],D):pe(R.__webglFramebuffer,D)}else if(H){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=s.createRenderbuffer(),ye(R.__webglDepthbuffer[Z],D,!1);else{let se=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ye(R.__webglDepthbuffer,D,!1);else{let se=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function O(D,R,H){let Z=n.get(D);R!==void 0&&$(Z.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Le(D)}function P(D){let R=D.texture,H=n.get(D),Z=n.get(R);D.addEventListener("dispose",S);let se=D.textures,J=D.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=R.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let Ne=0;Ne<R.mipmaps.length;Ne++)H.__webglFramebuffer[de][Ne]=s.createFramebuffer()}else H.__webglFramebuffer[de]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)H.__webglFramebuffer[de]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(De)for(let de=0,Ne=se.length;de<Ne;de++){let Ue=n.get(se[de]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Ce(D)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let Ne=se[de];H.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let Ue=r.convert(Ne.format,Ne.colorSpace),he=r.convert(Ne.type),Se=b(Ne.internalFormat,Ue,he,Ne.colorSpace,D.isXRRenderTarget===!0),ze=Ye(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Se,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,H.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),_e(s.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)$(H.__webglFramebuffer[de][Ne],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne);else $(H.__webglFramebuffer[de],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(R)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,Ne=se.length;de<Ne;de++){let Ue=se[de],he=n.get(Ue),Se=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,he.__webglTexture),_e(Se,Ue),$(H.__webglFramebuffer,D,Ue,s.COLOR_ATTACHMENT0+de,Se,0),m(Ue)&&f(Se)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),_e(de,R),R.mipmaps&&R.mipmaps.length>0)for(let Ne=0;Ne<R.mipmaps.length;Ne++)$(H.__webglFramebuffer[Ne],D,R,s.COLOR_ATTACHMENT0,de,Ne);else $(H.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,de,0);m(R)&&f(de),t.unbindTexture()}D.depthBuffer&&Le(D)}function Ee(D){let R=D.textures;for(let H=0,Z=R.length;H<Z;H++){let se=R[H];if(m(se)){let J=y(D),De=n.get(se).__webglTexture;t.bindTexture(J,De),f(J),t.unbindTexture()}}}let we=[],ge=[];function ce(D){if(D.samples>0){if(Ce(D)===!1){let R=D.textures,H=D.width,Z=D.height,se=s.COLOR_BUFFER_BIT,J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(D),de=R.length>1;if(de)for(let Ue=0;Ue<R.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ue=0;Ue<R.length;Ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let he=n.get(R[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,H,Z,0,0,H,Z,se,s.NEAREST),l===!0&&(we.length=0,ge.length=0,we.push(s.COLOR_ATTACHMENT0+Ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(we.push(J),ge.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ge)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ue=0;Ue<R.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ue]);let he=n.get(R[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,he,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ye(D){return Math.min(i.maxSamples,D.samples)}function Ce(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function _t(D,R){let H=D.colorSpace,Z=D.format,se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==hn&&H!==vi&&(ut.getTransfer(H)===Et?(Z!==Tn||se!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function Je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=O,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Ce}function wM(s,e){function t(n,i=vi){let r,o=ut.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===Ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return s.BYTE;if(n===nd)return s.SHORT;if(n===oo)return s.UNSIGNED_SHORT;if(n===Mc)return s.INT;if(n===Ds)return s.UNSIGNED_INT;if(n===ni)return s.FLOAT;if(n===ao)return s.HALF_FLOAT;if(n===rd)return s.ALPHA;if(n===od)return s.RGB;if(n===Tn)return s.RGBA;if(n===$r)return s.DEPTH_COMPONENT;if(n===co)return s.DEPTH_STENCIL;if(n===Tc)return s.RED;if(n===Ac)return s.RED_INTEGER;if(n===ad)return s.RG;if(n===Rc)return s.RG_INTEGER;if(n===Cc)return s.RGBA_INTEGER;if(n===Ha||n===za||n===Va||n===Ga)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===kc||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===kc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===Bc||n===Fc||n===Hc||n===zc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Jc||n===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:MM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Ti{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Dd,f={},y=t.getContextAttributes(),b=null,v=null,_=[],E=[],S=new me,T=null,w=new Kt;w.viewport=new rt;let M=new Kt;M.viewport=new rt;let C=[w,M],L=new pc,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=_[j];return ie===void 0&&(ie=new Jr,_[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=_[j];return ie===void 0&&(ie=new Jr,_[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=_[j];return ie===void 0&&(ie=new Jr,_[j]=ie),ie.getHandSpace()};function U(j){let ie=E.indexOf(j.inputSource);if(ie===-1)return;let $=_[ie];$!==void 0&&($.update(j.inputSource,j.frame,c||o),$.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",ee);for(let j=0;j<_.length;j++){let ie=E[j];ie!==null&&(E[j]=null,_[j].disconnect(ie))}N=null,k=null,m.reset();for(let j in f)delete f[j];e.setRenderTarget(b),p=null,d=null,u=null,i=null,v=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",F),i.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ye=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?co:$r,ye=y.stencil?lo:Ds);let Le={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ai(d.textureWidth,d.textureHeight,{format:Tn,type:xi,depthTexture:new Sa(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(j){for(let ie=0;ie<j.removed.length;ie++){let $=j.removed[ie],ye=E.indexOf($);ye>=0&&(E[ye]=null,_[ye].disconnect($))}for(let ie=0;ie<j.added.length;ie++){let $=j.added[ie],ye=E.indexOf($);if(ye===-1){for(let Le=0;Le<_.length;Le++)if(Le>=E.length){E.push($),ye=Le;break}else if(E[Le]===null){E[Le]=$,ye=Le;break}if(ye===-1)break}let pe=_[ye];pe&&pe.connect($)}}let X=new A,Q=new A;function ne(j,ie,$){X.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition($.matrixWorld);let ye=X.distanceTo(Q),pe=ie.projectionMatrix.elements,Le=$.projectionMatrix.elements,O=pe[14]/(pe[10]-1),P=pe[14]/(pe[10]+1),Ee=(pe[9]+1)/pe[5],we=(pe[9]-1)/pe[5],ge=(pe[8]-1)/pe[0],ce=(Le[8]+1)/Le[0],Ye=O*ge,Ce=O*ce,Ke=ye/(-ge+ce),_t=Ke*-ge;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(_t),j.translateZ(Ke),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),pe[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Je=O+Ke,D=P+Ke,R=Ye-_t,H=Ce+(ye-_t),Z=Ee*P/D*Je,se=we*P/D*Je;j.projectionMatrix.makePerspective(R,H,Z,se,Je,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ie=j.near,$=j.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&($=m.depthFar)),L.near=M.near=w.near=ie,L.far=M.far=w.far=$,(N!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,k=L.far),L.layers.mask=j.layers.mask|6,w.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ye=j.parent,pe=L.cameras;oe(L,ye);for(let Le=0;Le<pe.length;Le++)oe(pe[Le],ye);pe.length===2?ne(L,w,M):L.projectionMatrix.copy(w.projectionMatrix),_e(j,L,ye)};function _e(j,ie,$){$===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy($.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=er*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return f[j]};let Oe=null;function ae(j,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let $=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ye=!1;$.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let P=0;P<$.length;P++){let Ee=$[P],we=null;if(p!==null)we=p.getViewport(Ee);else{let ce=u.getViewSubImage(d,Ee);we=ce.viewport,P===0&&(e.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(v))}let ge=C[P];ge===void 0&&(ge=new Kt,ge.layers.enable(P),ge.viewport=new rt,C[P]=ge),ge.matrix.fromArray(Ee.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ee.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(we.x,we.y,we.width,we.height),P===0&&(L.matrix.copy(ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(ge)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation($[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<$.length;P++){let Ee=$[P].camera;if(Ee){let we=f[Ee];we||(we=new Ta,f[Ee]=we);let ge=u.getCameraImage(Ee);we.sourceTexture=ge}}}}for(let $=0;$<_.length;$++){let ye=E[$],pe=_[$];ye!==null&&pe!==void 0&&pe.update(ye,ie,c||o)}Oe&&Oe(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Be=new Cg;Be.setAnimationLoop(ae),this.setAnimationLoop=function(j){Oe=j},this.dispose=function(){}}},hr=new fi,SM=new Re;function TM(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,xd(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,hr.copy(v),hr.x*=-1,hr.y*=-1,hr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(SM.makeRotationFromEuler(hr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function AM(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let _=b.program;n.updateUBOMapping(y,_);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let b=u();y.__bindingPointIndex=b;let v=s.createBuffer(),_=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=i[y.id],v=y.uniforms,_=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,S=v.length;E<S;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=T.length;w<M;w++){let C=T[w];if(p(C,E,w,_)===!0){let L=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<N.length;U++){let F=N[U],ee=x(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,L+k,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,b,v,_){let E=y.value,S=b+"_"+v;if(_[S]===void 0)return typeof E=="number"||typeof E=="boolean"?_[S]=E:_[S]=E.clone(),!0;{let T=_[S];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return _[S]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(y){let b=y.uniforms,v=0,_=16;for(let S=0,T=b.length;S<T;S++){let w=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,C=w.length;M<C;M++){let L=w[M],N=Array.isArray(L.value)?L.value:[L.value];for(let k=0,U=N.length;k<U;k++){let F=N[k],ee=x(F),X=v%_,Q=X%ee.boundary,ne=X+Q;v+=Q,ne!==0&&_-ne<ee.storage&&(v+=_-ne),L.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=ee.storage}}}let E=v%_;return E>0&&(v+=_-E),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var mo=class{constructor(e={}){let{canvas:t=eg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Ot;let E=0,S=0,T=null,w=-1,M=null,C=new rt,L=new rt,N=null,k=new Fe(0),U=0,F=t.width,ee=t.height,X=1,Q=null,ne=null,oe=new rt(0,0,F,ee),_e=new rt(0,0,F,ee),Oe=!1,ae=new As,Be=!1,j=!1,ie=new Re,$=new A,ye=new rt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function O(){return T===null?X:1}let P=n;function Ee(I,z){return t.getContext(I,z)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",re,!1),P===null){let z="webgl2";if(P=Ee(z,I),P===null)throw Ee(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let we,ge,ce,Ye,Ce,Ke,_t,Je,D,R,H,Z,se,J,De,de,Ne,Ue,he,Se,ze,Ae,xe,Xe;function B(){we=new X_(P),we.init(),Ae=new wM(P,we),ge=new B_(P,we,e,Ae),ce=new bM(P,we),ge.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),Ye=new Y_(P),Ce=new aM,Ke=new _M(P,we,ce,Ce,ge,Ae,Ye),_t=new H_(v),Je=new W_(v),D=new ey(P),xe=new U_(P,D),R=new q_(P,D,Ye,xe),H=new j_(P,R,D,Ye),he=new K_(P,ge,Ke),de=new F_(Ce),Z=new oM(v,_t,Je,we,ge,xe,de),se=new TM(v,Ce),J=new cM,De=new mM(we),Ue=new k_(v,_t,Je,ce,H,p,l),Ne=new vM(v,H,ge),Xe=new AM(P,Ye,ge,ce),Se=new O_(P,we,Ye),ze=new $_(P,we,Ye),Ye.programs=Z.programs,v.capabilities=ge,v.extensions=we,v.properties=Ce,v.renderLists=J,v.shadowMap=Ne,v.state=ce,v.info=Ye}B();let le=new Nd(v,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=we.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=we.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(F,ee,!1))},this.getSize=function(I){return I.set(F,ee)},this.setSize=function(I,z,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,ee=z,t.width=Math.floor(I*X),t.height=Math.floor(z*X),Y===!0&&(t.style.width=I+"px",t.style.height=z+"px"),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(F*X,ee*X).floor()},this.setDrawingBufferSize=function(I,z,Y){F=I,ee=z,X=Y,t.width=Math.floor(I*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,I,z)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(oe)},this.setViewport=function(I,z,Y,K){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,z,Y,K),ce.viewport(C.copy(oe).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(_e)},this.setScissor=function(I,z,Y,K){I.isVector4?_e.set(I.x,I.y,I.z,I.w):_e.set(I,z,Y,K),ce.scissor(L.copy(_e).multiplyScalar(X).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(I){ce.setScissorTest(Oe=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){ne=I},this.getClearColor=function(I){return I.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,Y=!0){let K=0;if(I){let V=!1;if(T!==null){let ue=T.texture.format;V=ue===Cc||ue===Rc||ue===Ac}if(V){let ue=T.texture.type,Te=ue===xi||ue===Ds||ue===oo||ue===lo||ue===Ec||ue===Sc,ke=Ue.getClearColor(),Ie=Ue.getClearAlpha(),We=ke.r,$e=ke.g,He=ke.b;Te?(g[0]=We,g[1]=$e,g[2]=He,g[3]=Ie,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=We,x[1]=$e,x[2]=He,x[3]=Ie,P.clearBufferiv(P.COLOR,0,x))}else K|=P.COLOR_BUFFER_BIT}z&&(K|=P.DEPTH_BUFFER_BIT),Y&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ue.dispose(),J.dispose(),De.dispose(),Ce.dispose(),_t.dispose(),Je.dispose(),H.dispose(),xe.dispose(),Xe.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",Bn),le.removeEventListener("sessionend",gl),ai.stop()};function fe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let I=Ye.autoReset,z=Ne.enabled,Y=Ne.autoUpdate,K=Ne.needsUpdate,V=Ne.type;B(),Ye.autoReset=I,Ne.enabled=z,Ne.autoUpdate=Y,Ne.needsUpdate=K,Ne.type=V}function re(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function te(I){let z=I.target;z.removeEventListener("dispose",te),Pe(z)}function Pe(I){qe(I),Ce.remove(I)}function qe(I){let z=Ce.get(I).programs;z!==void 0&&(z.forEach(function(Y){Z.releaseProgram(Y)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,Y,K,V,ue){z===null&&(z=pe);let Te=V.isMesh&&V.matrixWorld.determinant()<0,ke=ft(I,z,Y,K,V);ce.setMaterial(K,Te);let Ie=Y.index,We=1;if(K.wireframe===!0){if(Ie=R.getWireframeAttribute(Y),Ie===void 0)return;We=2}let $e=Y.drawRange,He=Y.attributes.position,ht=$e.start*We,Tt=($e.start+$e.count)*We;ue!==null&&(ht=Math.max(ht,ue.start*We),Tt=Math.min(Tt,(ue.start+ue.count)*We)),Ie!==null?(ht=Math.max(ht,0),Tt=Math.min(Tt,Ie.count)):He!=null&&(ht=Math.max(ht,0),Tt=Math.min(Tt,He.count));let Gt=Tt-ht;if(Gt<0||Gt===1/0)return;xe.setup(V,K,ke,Y,Ie);let Ut,Pt=Se;if(Ie!==null&&(Ut=D.get(Ie),Pt=ze,Pt.setIndex(Ut)),V.isMesh)K.wireframe===!0?(ce.setLineWidth(K.wireframeLinewidth*O()),Pt.setMode(P.LINES)):Pt.setMode(P.TRIANGLES);else if(V.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),ce.setLineWidth(Ve*O()),V.isLineSegments?Pt.setMode(P.LINES):V.isLineLoop?Pt.setMode(P.LINE_LOOP):Pt.setMode(P.LINE_STRIP)}else V.isPoints?Pt.setMode(P.POINTS):V.isSprite&&Pt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ve=V._multiDrawStarts,Ht=V._multiDrawCounts,mt=V._multiDrawCount,Fn=Ie?D.get(Ie).bytesPerElement:1,Er=Ce.get(K).currentProgram.getUniforms();for(let Hn=0;Hn<mt;Hn++)Er.setValue(P,"_gl_DrawID",Hn),Pt.render(Ve[Hn]/Fn,Ht[Hn])}else if(V.isInstancedMesh)Pt.renderInstances(ht,Gt,V.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ht=Math.min(Y.instanceCount,Ve);Pt.renderInstances(ht,Gt,Ht)}else Pt.render(ht,Gt)};function wt(I,z,Y){I.transparent===!0&&I.side===kt&&I.forceSinglePass===!1?(I.side=en,I.needsUpdate=!0,be(I,z,Y),I.side=yn,I.needsUpdate=!0,be(I,z,Y),I.side=kt):be(I,z,Y)}this.compile=function(I,z,Y=null){Y===null&&(Y=I),f=De.get(Y),f.init(z),b.push(f),Y.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),I!==Y&&I.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();let K=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let ke=ue[Te];wt(ke,Y,V),K.add(ke)}else wt(ue,Y,V),K.add(ue)}),f=b.pop(),K},this.compileAsync=function(I,z,Y=null){let K=this.compile(I,z,Y);return new Promise(V=>{function ue(){if(K.forEach(function(Te){Ce.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){V(I);return}setTimeout(ue,10)}we.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let st=null;function On(I){st&&st(I)}function Bn(){ai.stop()}function gl(){ai.start()}let ai=new Cg;ai.setAnimationLoop(On),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(I){st=I,le.setAnimationLoop(I),I===null?ai.stop():ai.start()},le.addEventListener("sessionstart",Bn),le.addEventListener("sessionend",gl),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,z,T),f=De.get(I,b.length),f.init(z),b.push(f),ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ae.setFromProjectionMatrix(ie,di,z.reversedDepth),j=this.localClippingEnabled,Be=de.init(this.clippingPlanes,j),m=J.get(I,y.length),m.init(),y.push(m),le.enabled===!0&&le.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&jo(ue,z,-1/0,v.sortObjects)}jo(I,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,ne),Le=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Le&&Ue.addToRenderList(m,I),this.info.render.frame++,Be===!0&&de.beginShadows();let Y=f.state.shadowsArray;Ne.render(Y,I,z),Be===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,V=m.transmissive;if(f.setupLights(),z.isArrayCamera){let ue=z.cameras;if(V.length>0)for(let Te=0,ke=ue.length;Te<ke;Te++){let Ie=ue[Te];xl(K,V,I,Ie)}Le&&Ue.render(I);for(let Te=0,ke=ue.length;Te<ke;Te++){let Ie=ue[Te];Zo(m,I,Ie,Ie.viewport)}}else V.length>0&&xl(K,V,I,z),Le&&Ue.render(I),Zo(m,I,z);T!==null&&S===0&&(Ke.updateMultisampleRenderTarget(T),Ke.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(v,I,z),xe.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],Be===!0&&de.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jo(I,z,Y,K){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)Y=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ae.intersectsSprite(I)){K&&ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ie);let Te=H.update(I),ke=I.material;ke.visible&&m.push(I,Te,ke,Y,ye.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ae.intersectsObject(I))){let Te=H.update(I),ke=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ye.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ye.copy(Te.boundingSphere.center)),ye.applyMatrix4(I.matrixWorld).applyMatrix4(ie)),Array.isArray(ke)){let Ie=Te.groups;for(let We=0,$e=Ie.length;We<$e;We++){let He=Ie[We],ht=ke[He.materialIndex];ht&&ht.visible&&m.push(I,Te,ht,Y,ye.z,He)}}else ke.visible&&m.push(I,Te,ke,Y,ye.z,null)}}let ue=I.children;for(let Te=0,ke=ue.length;Te<ke;Te++)jo(ue[Te],z,Y,K)}function Zo(I,z,Y,K){let V=I.opaque,ue=I.transmissive,Te=I.transparent;f.setupLightsView(Y),Be===!0&&de.setGlobalState(v.clippingPlanes,Y),K&&ce.viewport(C.copy(K)),V.length>0&&Mr(V,z,Y),ue.length>0&&Mr(ue,z,Y),Te.length>0&&Mr(Te,z,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function xl(I,z,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new Ai(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?ao:xi,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let ue=f.state.transmissionRenderTarget[K.id],Te=K.viewport||C;ue.setSize(Te.z*v.transmissionResolutionScale,Te.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Ie=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(k),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Ue.render(Y);let $e=v.toneMapping;v.toneMapping=cs;let He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),Be===!0&&de.setGlobalState(v.clippingPlanes,K),Mr(I,Y,K),Ke.updateMultisampleRenderTarget(ue),Ke.updateRenderTargetMipmap(ue),we.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Tt=0,Gt=z.length;Tt<Gt;Tt++){let Ut=z[Tt],Pt=Ut.object,Ve=Ut.geometry,Ht=Ut.material,mt=Ut.group;if(Ht.side===kt&&Pt.layers.test(K.layers)){let Fn=Ht.side;Ht.side=en,Ht.needsUpdate=!0,W(Pt,Y,K,Ve,Ht,mt),Ht.side=Fn,Ht.needsUpdate=!0,ht=!0}}ht===!0&&(Ke.updateMultisampleRenderTarget(ue),Ke.updateRenderTargetMipmap(ue))}v.setRenderTarget(ke,Ie,We),v.setClearColor(k,U),He!==void 0&&(K.viewport=He),v.toneMapping=$e}function Mr(I,z,Y){let K=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ue=I.length;V<ue;V++){let Te=I[V],ke=Te.object,Ie=Te.geometry,We=Te.group,$e=Te.material;$e.allowOverride===!0&&K!==null&&($e=K),ke.layers.test(Y.layers)&&W(ke,z,Y,Ie,$e,We)}}function W(I,z,Y,K,V,ue){I.onBeforeRender(v,z,Y,K,V,ue),I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(v,z,Y,K,I,ue),V.transparent===!0&&V.side===kt&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,v.renderBufferDirect(Y,z,K,V,I,ue),V.side=yn,V.needsUpdate=!0,v.renderBufferDirect(Y,z,K,V,I,ue),V.side=kt):v.renderBufferDirect(Y,z,K,V,I,ue),I.onAfterRender(v,z,Y,K,V,ue)}function be(I,z,Y){z.isScene!==!0&&(z=pe);let K=Ce.get(I),V=f.state.lights,ue=f.state.shadowsArray,Te=V.state.version,ke=Z.getParameters(I,V.state,ue,z,Y),Ie=Z.getProgramCacheKey(ke),We=K.programs;K.environment=I.isMeshStandardMaterial?z.environment:null,K.fog=z.fog,K.envMap=(I.isMeshStandardMaterial?Je:_t).get(I.envMap||K.environment),K.envMapRotation=K.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,We===void 0&&(I.addEventListener("dispose",te),We=new Map,K.programs=We);let $e=We.get(Ie);if($e!==void 0){if(K.currentProgram===$e&&K.lightsStateVersion===Te)return dt(I,ke),$e}else ke.uniforms=Z.getUniforms(I),I.onBeforeCompile(ke,v),$e=Z.acquireProgram(ke,Ie),We.set(Ie,$e),K.uniforms=ke.uniforms;let He=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(He.clippingPlanes=de.uniform),dt(I,ke),K.needsLights=Mi(I),K.lightsStateVersion=Te,K.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.lightProbe.value=V.state.probe,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.directionalShadowMap.value=V.state.directionalShadowMap,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotShadowMap.value=V.state.spotShadowMap,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMap.value=V.state.pointShadowMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=$e,K.uniformsList=null,$e}function Ge(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=fo.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function dt(I,z){let Y=Ce.get(I);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function ft(I,z,Y,K,V){z.isScene!==!0&&(z=pe),Ke.resetTextureUnits();let ue=z.fog,Te=K.isMeshStandardMaterial?z.environment:null,ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hn,Ie=(K.isMeshStandardMaterial?Je:_t).get(K.envMap||Te),We=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),He=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Tt=!!Y.morphAttributes.color,Gt=cs;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Gt=v.toneMapping);let Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Pt=Ut!==void 0?Ut.length:0,Ve=Ce.get(K),Ht=f.state.lights;if(Be===!0&&(j===!0||I!==M)){let Mn=I===M&&K.id===w;de.setState(K,I,Mn)}let mt=!1;K.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ht.state.version||Ve.outputColorSpace!==ke||V.isBatchedMesh&&Ve.batching===!1||!V.isBatchedMesh&&Ve.batching===!0||V.isBatchedMesh&&Ve.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ve.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ve.instancing===!1||!V.isInstancedMesh&&Ve.instancing===!0||V.isSkinnedMesh&&Ve.skinning===!1||!V.isSkinnedMesh&&Ve.skinning===!0||V.isInstancedMesh&&Ve.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ve.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ve.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ve.instancingMorph===!1&&V.morphTexture!==null||Ve.envMap!==Ie||K.fog===!0&&Ve.fog!==ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==$e||Ve.morphTargets!==He||Ve.morphNormals!==ht||Ve.morphColors!==Tt||Ve.toneMapping!==Gt||Ve.morphTargetsCount!==Pt)&&(mt=!0):(mt=!0,Ve.__version=K.version);let Fn=Ve.currentProgram;mt===!0&&(Fn=be(K,z,V));let Er=!1,Hn=!1,Jo=!1,zt=Fn.getUniforms(),Zn=Ve.uniforms;if(ce.useProgram(Fn.program)&&(Er=!0,Hn=!0,Jo=!0),K.id!==w&&(w=K.id,Hn=!0),Er||M!==I){ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),zt.setValue(P,"projectionMatrix",I.projectionMatrix),zt.setValue(P,"viewMatrix",I.matrixWorldInverse);let Pn=zt.map.cameraPosition;Pn!==void 0&&Pn.setValue(P,$.setFromMatrixPosition(I.matrixWorld)),ge.logarithmicDepthBuffer&&zt.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&zt.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Hn=!0,Jo=!0)}if(V.isSkinnedMesh){zt.setOptional(P,V,"bindMatrix"),zt.setOptional(P,V,"bindMatrixInverse");let Mn=V.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),zt.setValue(P,"boneTexture",Mn.boneTexture,Ke))}V.isBatchedMesh&&(zt.setOptional(P,V,"batchingTexture"),zt.setValue(P,"batchingTexture",V._matricesTexture,Ke),zt.setOptional(P,V,"batchingIdTexture"),zt.setValue(P,"batchingIdTexture",V._indirectTexture,Ke),zt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&zt.setValue(P,"batchingColorTexture",V._colorsTexture,Ke));let Jn=Y.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&he.update(V,Y,Fn),(Hn||Ve.receiveShadow!==V.receiveShadow)&&(Ve.receiveShadow=V.receiveShadow,zt.setValue(P,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Zn.envMap.value=Ie,Zn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&z.environment!==null&&(Zn.envMapIntensity.value=z.environmentIntensity),Hn&&(zt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&ot(Zn,Jo),ue&&K.fog===!0&&se.refreshFogUniforms(Zn,ue),se.refreshMaterialUniforms(Zn,K,X,ee,f.state.transmissionRenderTarget[I.id]),fo.upload(P,Ge(Ve),Zn,Ke)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(fo.upload(P,Ge(Ve),Zn,Ke),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&zt.setValue(P,"center",V.center),zt.setValue(P,"modelViewMatrix",V.modelViewMatrix),zt.setValue(P,"normalMatrix",V.normalMatrix),zt.setValue(P,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Mn=K.uniformsGroups;for(let Pn=0,ou=Mn.length;Pn<ou;Pn++){let qs=Mn[Pn];Xe.update(qs,Fn),Xe.bind(qs,Fn)}}return Fn}function ot(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function Mi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,z,Y){let K=Ce.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ce.get(I.texture).__webglTexture=z,Ce.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let Y=Ce.get(I);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let vl=P.createFramebuffer();this.setRenderTarget=function(I,z=0,Y=0){T=I,E=z,S=Y;let K=!0,V=null,ue=!1,Te=!1;if(I){let Ie=Ce.get(I);if(Ie.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Ie.__webglFramebuffer===void 0)Ke.setupRenderTarget(I);else if(Ie.__hasExternalTextures)Ke.rebindTextures(I,Ce.get(I.texture).__webglTexture,Ce.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let He=I.depthTexture;if(Ie.__boundDepthTexture!==He){if(He!==null&&Ce.has(He)&&(I.width!==He.image.width||I.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let $e=Ce.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[z])?V=$e[z][Y]:V=$e[z],ue=!0):I.samples>0&&Ke.useMultisampledRTT(I)===!1?V=Ce.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[Y]:V=$e,C.copy(I.viewport),L.copy(I.scissor),N=I.scissorTest}else C.copy(oe).multiplyScalar(X).floor(),L.copy(_e).multiplyScalar(X).floor(),N=Oe;if(Y!==0&&(V=vl),ce.bindFramebuffer(P.FRAMEBUFFER,V)&&K&&ce.drawBuffers(I,V),ce.viewport(C),ce.scissor(L),ce.setScissorTest(N),ue){let Ie=Ce.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,Y)}else if(Te){let Ie=z;for(let We=0;We<I.textures.length;We++){let $e=Ce.get(I.textures[We]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+We,$e.__webglTexture,Y,Ie)}}else if(I!==null&&Y!==0){let Ie=Ce.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ie.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(I,z,Y,K,V,ue,Te,ke=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){ce.bindFramebuffer(P.FRAMEBUFFER,Ie);try{let We=I.textures[ke],$e=We.format,He=We.type;if(!ge.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-K&&Y>=0&&Y<=I.height-V&&(I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ke),P.readPixels(z,Y,K,V,Ae.convert($e),Ae.convert(He),ue))}finally{let We=T!==null?Ce.get(T).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(I,z,Y,K,V,ue,Te,ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie)if(z>=0&&z<=I.width-K&&Y>=0&&Y<=I.height-V){ce.bindFramebuffer(P.FRAMEBUFFER,Ie);let We=I.textures[ke],$e=We.format,He=We.type;if(!ge.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,ue.byteLength,P.STREAM_READ),I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ke),P.readPixels(z,Y,K,V,Ae.convert($e),Ae.convert(He),0);let Tt=T!==null?Ce.get(T).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,Tt);let Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tg(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ue),P.deleteBuffer(ht),P.deleteSync(Gt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,Y=0){let K=Math.pow(2,-Y),V=Math.floor(I.image.width*K),ue=Math.floor(I.image.height*K),Te=z!==null?z.x:0,ke=z!==null?z.y:0;Ke.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Te,ke,V,ue),ce.unbindTexture()};let yl=P.createFramebuffer(),J0=P.createFramebuffer();this.copyTextureToTexture=function(I,z,Y=null,K=null,V=0,ue=null){ue===null&&(V!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=V,V=0):ue=0);let Te,ke,Ie,We,$e,He,ht,Tt,Gt,Ut=I.isCompressedTexture?I.mipmaps[ue]:I.image;if(Y!==null)Te=Y.max.x-Y.min.x,ke=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,$e=Y.min.y,He=Y.isBox3?Y.min.z:0;else{let Jn=Math.pow(2,-V);Te=Math.floor(Ut.width*Jn),ke=Math.floor(Ut.height*Jn),I.isDataArrayTexture?Ie=Ut.depth:I.isData3DTexture?Ie=Math.floor(Ut.depth*Jn):Ie=1,We=0,$e=0,He=0}K!==null?(ht=K.x,Tt=K.y,Gt=K.z):(ht=0,Tt=0,Gt=0);let Pt=Ae.convert(z.format),Ve=Ae.convert(z.type),Ht;z.isData3DTexture?(Ke.setTexture3D(z,0),Ht=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ke.setTexture2DArray(z,0),Ht=P.TEXTURE_2D_ARRAY):(Ke.setTexture2D(z,0),Ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let mt=P.getParameter(P.UNPACK_ROW_LENGTH),Fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Er=P.getParameter(P.UNPACK_SKIP_PIXELS),Hn=P.getParameter(P.UNPACK_SKIP_ROWS),Jo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,He);let zt=I.isDataArrayTexture||I.isData3DTexture,Zn=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let Jn=Ce.get(I),Mn=Ce.get(z),Pn=Ce.get(Jn.__renderTarget),ou=Ce.get(Mn.__renderTarget);ce.bindFramebuffer(P.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,ou.__webglFramebuffer);for(let qs=0;qs<Ie;qs++)zt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(I).__webglTexture,V,He+qs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,ue,Gt+qs)),P.blitFramebuffer(We,$e,Te,ke,ht,Tt,Te,ke,P.DEPTH_BUFFER_BIT,P.NEAREST);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||I.isRenderTargetTexture||Ce.has(I)){let Jn=Ce.get(I),Mn=Ce.get(z);ce.bindFramebuffer(P.READ_FRAMEBUFFER,yl),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,J0);for(let Pn=0;Pn<Ie;Pn++)zt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jn.__webglTexture,V,He+Pn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jn.__webglTexture,V),Zn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,ue,Gt+Pn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,ue),V!==0?P.blitFramebuffer(We,$e,Te,ke,ht,Tt,Te,ke,P.COLOR_BUFFER_BIT,P.NEAREST):Zn?P.copyTexSubImage3D(Ht,ue,ht,Tt,Gt+Pn,We,$e,Te,ke):P.copyTexSubImage2D(Ht,ue,ht,Tt,We,$e,Te,ke);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Zn?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(Ht,ue,ht,Tt,Gt,Te,ke,Ie,Pt,Ve,Ut.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,ue,ht,Tt,Gt,Te,ke,Ie,Pt,Ut.data):P.texSubImage3D(Ht,ue,ht,Tt,Gt,Te,ke,Ie,Pt,Ve,Ut):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ue,ht,Tt,Te,ke,Pt,Ve,Ut.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ue,ht,Tt,Ut.width,Ut.height,Pt,Ut.data):P.texSubImage2D(P.TEXTURE_2D,ue,ht,Tt,Te,ke,Pt,Ve,Ut);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Er),P.pixelStorei(P.UNPACK_SKIP_ROWS,Hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jo),ue===0&&z.generateMipmaps&&P.generateMipmap(Ht),ce.unbindTexture()},this.initRenderTarget=function(I){Ce.get(I).__webglFramebuffer===void 0&&Ke.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ke.setTextureCube(I,0):I.isData3DTexture?Ke.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ke.setTexture2DArray(I,0):Ke.setTexture2D(I,0),ce.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,ce.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ng={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},pr=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Fd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new qd(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new zd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Yd(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new Zd(e)}),this.register(function(e){return new Jd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let r=new Bd,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,i,r,t)})}},at={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ud="KHR_mesh_quantization",qn={};qn[Qt]=at.NEAREST;qn[ro]=at.NEAREST_MIPMAP_NEAREST;qn[hs]=at.NEAREST_MIPMAP_LINEAR;qn[cn]=at.LINEAR;qn[Ls]=at.LINEAR_MIPMAP_NEAREST;qn[Xn]=at.LINEAR_MIPMAP_LINEAR;qn[ei]=at.CLAMP_TO_EDGE;qn[Si]=at.REPEAT;qn[Ms]=at.MIRRORED_REPEAT;var kg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},RM=new Fe,Ug=12,CM=1179937895,PM=2,Og=8,IM=1313821514,LM=5130562;function Ya(s,e){return s.length===e.length&&s.every(function(t,n){return t===e[n]})}function DM(s){return new TextEncoder().encode(s).buffer}function NM(s){return Ya(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function kM(s,e,t){let n={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let r=0;r<s.itemSize;r++){let o;s.itemSize>4?o=s.array[i*s.itemSize+r]:(r===0?o=s.getX(i):r===1?o=s.getY(i):r===2?o=s.getZ(i):r===3&&(o=s.getW(i)),s.normalized===!0&&(o=kn.normalize(o,s.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function Fg(s){return Math.ceil(s/4)*4}function Od(s,e=0){let t=Fg(s.byteLength);if(t!==s.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(s)),e!==0)for(let i=s.byteLength;i<t;i++)n[i]=e;return n.buffer}return s}function Bg(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function UM(s,e){if(typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}else return new Promise(t=>s.toBlob(t,e))}var Bd=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let i=this,r=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let p=Od(d.result),g=new DataView(new ArrayBuffer(Og));g.setUint32(0,p.byteLength,!0),g.setUint32(4,LM,!0);let x=Od(DM(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(Og));m.setUint32(0,x.byteLength,!0),m.setUint32(4,IM,!0);let f=new ArrayBuffer(Ug),y=new DataView(f);y.setUint32(0,CM,!0),y.setUint32(4,PM,!0);let b=Ug+m.byteLength+x.byteLength+g.byteLength+p.byteLength;y.setUint32(8,b,!0);let v=new Blob([f,m,x,g,p],{type:"application/octet-stream"}),_=new FileReader;_.readAsArrayBuffer(v),_.onloadend=function(){t(_.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],i[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new A;for(let i=0,r=e.count;i<r;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new A;for(let r=0,o=n.count;r<o;r++)i.fromBufferAttribute(n,r),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(r,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(p){return p.colorSpace===Ot?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof tr&&(e=await this.decompressTextureAsync(e)),t instanceof tr&&(t=await this.decompressTextureAsync(t));let i=e?e.image:null,r=t?t.image:null,o=Math.max(i?i.width:0,r?r.width:0),a=Math.max(i?i.height:0,r?r.height:0),l=Bg();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let p=n(e),g=c.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}if(r){c.drawImage(r,0,0,o,a);let p=n(t),g=c.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new Es(l),d.colorSpace=vi,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case at.BYTE:case at.UNSIGNED_BYTE:a=1;break;case at.SHORT:case at.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===at.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Fg(i*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let g=n;g<n+i;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=kn.normalize(m,e.array))),t===at.FLOAT?h.setFloat32(u,m,!0):t===at.INT?h.setInt32(u,m,!0):t===at.UNSIGNED_INT?h.setUint32(u,m,!0):t===at.SHORT?h.setInt16(u,m,!0):t===at.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===at.BYTE?h.setInt8(u,m):t===at.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===at.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=Od(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=at.FLOAT;else if(e.array.constructor===Int32Array)a=at.INT;else if(e.array.constructor===Uint32Array)a=at.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=at.SHORT;else if(e.array.constructor===Uint16Array)a=at.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=at.BYTE;else if(e.array.constructor===Uint8Array)a=at.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;let l=kM(e,n,i),c;t!==void 0&&(c=e===t.index?at.ELEMENT_ARRAY_BUFFER:at.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,i,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,i="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=i+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:i},p=Bg();p.width=Math.min(e.width,l.maxTextureSize),p.height=Math.min(e.height,l.maxTextureSize);let g=p.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,p.height),g.scale(1,-1)),e.data!==void 0){t!==Tn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let f=0;f<m.length;f+=4)m[f+0]=e.data[f+0],m[f+1]=e.data[f+1],m[f+2]=e.data[f+2],m[f+3]=e.data[f+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(UM(p,i).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=jr.getDataURL(p,i);let x=a.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:qn[e.magFilter],minFilter:qn[e.minFilter],wrapS:qn[e.wrapS],wrapT:qn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,r=this.json;if(i.textures.has(e))return i.textures.get(e);r.textures||(r.textures=[]),e instanceof tr&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=r.textures.push(a)-1;return i.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let i={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let r=e.color.toArray().concat([e.opacity]);if(Ya(r,[1,1,1,1])||(i.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(i.pbrMetallicRoughness.metallicFactor=e.metalness,i.pbrMetallicRoughness.roughnessFactor=e.roughness):(i.pbrMetallicRoughness.metallicFactor=0,i.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),i.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),i.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(i.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),i.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),i.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),i.occlusionTexture=a}e.transparent?i.alphaMode="BLEND":e.alphaTest>0&&(i.alphaMode="MASK",i.alphaCutoff=e.alphaTest),e.side===kt&&(i.doubleSided=!0),e.name!==""&&(i.name=e.name),this.serializeUserData(e,i),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,i)});let o=n.materials.push(i)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,_=e.material.length;v<_;v++)i.push(e.material[v].uuid);else i.push(e.material.uuid);let r=i.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=at.LINES:e.isLineLoop?a=at.LINE_LOOP:e.isLine?a=at.LINE_STRIP:e.isPoints?a=at.POINTS:a=e.material.wireframe?at.LINES:at.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let _=o.attributes[v];if(v=d[v]||v.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)||(v="_"+v),t.attributes.has(this.getUID(_))){c[v]=t.attributes.get(this.getUID(_));continue}g=null;let S=_.array;v==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new et(new Uint16Array(S),_.itemSize,_.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=pr.Utils.toFloat32BufferAttribute(_));let T=this.processAccessor(g||_,o);T!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,_),c[v]=T,t.attributes.set(this.getUID(_),T))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],_=[],E={};if(e.morphTargetDictionary!==void 0)for(let S in e.morphTargetDictionary)E[e.morphTargetDictionary[S]]=S;for(let S=0;S<e.morphTargetInfluences.length;++S){let T={},w=!1;for(let M in o.morphAttributes){if(M!=="position"&&M!=="normal"){w||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),w=!0);continue}let C=o.morphAttributes[M][S],L=M.toUpperCase(),N=o.attributes[M];if(t.attributes.has(this.getUID(C,!0))){T[L]=t.attributes.get(this.getUID(C,!0));continue}let k=C.clone();if(!o.morphTargetsRelative)for(let U=0,F=C.count;U<F;U++)for(let ee=0;ee<C.itemSize;ee++)ee===0&&k.setX(U,C.getX(U)-N.getX(U)),ee===1&&k.setY(U,C.getY(U)-N.getY(U)),ee===2&&k.setZ(U,C.getZ(U)-N.getZ(U)),ee===3&&k.setW(U,C.getW(U)-N.getW(U));T[L]=this.processAccessor(k,o),t.attributes.set(this.getUID(N,!0),T[L])}u.push(T),v.push(e.morphTargetInfluences[S]),e.morphTargetDictionary!==void 0&&_.push(E[S])}l.weights=v,_.length>0&&(l.extras={},l.extras.targetNames=_)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let v=[];for(let _=0,E=o.attributes.position.count;_<E;_++)v[_]=_;o.setIndex(v),m=!0}let f=x?e.material:[e.material],y=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,_=y.length;v<_;v++){let E={mode:a,attributes:c};if(this.serializeUserData(o,E),u.length>0&&(E.targets=u),o.index!==null){let T=this.getUID(o.index);(y[v].start!==void 0||y[v].count!==void 0)&&(T+=":"+y[v].start+":"+y[v].count),t.attributes.has(T)?E.indices=t.attributes.get(T):(E.indices=this.processAccessor(o.index,o,y[v].start,y[v].count),t.attributes.set(T,E.indices)),E.indices===null&&delete E.indices}let S=await this.processMaterialAsync(f[y[v].materialIndex]);S!==null&&(E.material=S),h.push(E)}m===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(r,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[Ud])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let i=e.split("_",1)[0];Ng[i]&&Ng[i].includes(n)&&(this.extensionsUsed[Ud]=!0,this.extensionsRequired[Ud]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:kn.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.type),t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=pr.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let h=r[c],u=gt.parseTrackName(h.name),d=gt.findNode(t,u.nodeName),p=kg[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let g=1,x=h.values.length/h.times.length;p===kg.morphTargetInfluences&&(x/=d.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):h.getInterpolation()===Ji?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new et(h.times,g)),output:this.processAccessor(new et(h.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:i.get(d),path:p}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new Re;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new et(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;t.nodes||(t.nodes=[]);let r={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Ya(a,[0,0,0,1])||(r.rotation=a),Ya(l,[0,0,0])||(r.translation=l),Ya(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),NM(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(i.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(i.nodes=r),this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new Ci;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)e[i]instanceof Ci?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Fd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,i=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},r[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Hd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},zd=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Vd=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Gd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Wd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Xd=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},qd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},$d=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(RM)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Yd=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Kd=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},jd=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Zd=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Jd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,r=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new Re,c=new A,h=new Ft,u=new A;for(let p=0;p<i.count;p++)i.getMatrixAt(p,l),l.decompose(c,h,u),c.toArray(r,p*3),h.toArray(o,p*4),u.toArray(a,p*3);let d={TRANSLATION:n.processAccessor(new et(r,3)),ROTATION:n.processAccessor(new et(o,4)),SCALE:n.processAccessor(new et(a,3))};i.instanceColor&&(d._COLOR_0=n.processAccessor(i.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};pr.Utils={insertKeyframe:function(s,e){let n=s.getValueSize(),i=new s.TimeBufferType(s.times.length+1),r=new s.ValueBufferType(s.values.length+n),o=s.createInterpolant(new s.ValueBufferType(n)),a;if(s.times.length===0){i[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;i[0]=e,i.set(s.times,1),r.set(o.evaluate(e),0),r.set(s.values,n),a=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;i[i.length-1]=e,i.set(s.times,0),r.set(s.values,0),r.set(o.evaluate(e),s.values.length),a=i.length-1}else for(let l=0;l<s.times.length;l++){if(Math.abs(s.times[l]-e)<.001)return l;if(s.times[l]<e&&s.times[l+1]>e){i.set(s.times.slice(0,l+1),0),i[l+1]=e,i.set(s.times.slice(l+1),l+2),r.set(s.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(s.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return s.times=i,s.values=r,a},mergeMorphTargetTracks:function(s,e){let t=[],n={},i=s.tracks;for(let r=0;r<i.length;++r){let o=i[r],a=gt.parseTrackName(o.name),l=gt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Qi)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let p=new u.ValueBufferType(c*u.times.length);for(let g=0;g<u.times.length;g++)p[g*c+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=p,n[l.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let p=0;p<u.times.length;p++)u.values[p*c+h]=d.evaluate(u.times[p]);for(let p=0;p<o.times.length;p++){let g=this.insertKeyframe(u,o.times[p]);u.values[g*c+h]=o.values[p]}}return s.tracks=t,s},toFloat32BufferAttribute:function(s){let e=new et(new Float32Array(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return e.array.set(s.array),e;for(let t=0,n=s.count;t<n;t++)for(let i=0;i<s.itemSize;i++)e.setComponent(t,i,s.getComponent(t,i));return e}};var Vt=25.4,OM={mm:1,cm:10,m:1e3,\u00B5m:.001,um:.001,in:Vt,inch:Vt,inches:Vt,'"':Vt,"\u2033":Vt,ft:304.8,foot:304.8,feet:304.8,"'":304.8,"\u2032":304.8},Hg=s=>s?OM[s.trim().toLowerCase()]??null:null,Ka=s=>Math.min(6,s+2);function zg(s,e){let t=Hg(e),n=s.trim().replace(/[−–]/g,"-").replace(/[×x](?=\s*[\d.(])/gi,"*").replace(/÷/g,"/");if(n=n.includes(".")?n.replace(/(\d),(?=\d{3}\b)/g,"$1"):n.replace(/(\d),(\d)/g,"$1.$2"),!n)return{ok:!1,error:"Enter a number."};let i=t===Vt?"":'(?=\\s*(?:inch(?:es)?\\b|in\\b|["\u2033]))';n=n.replace(new RegExp(`(?<![\\d.,/])(\\d+)(?:-|\\s+)(\\d+)\\/(\\d+)(?![\\d.])${i}`,"g"),"($1+$2/$3)");let r=[],o=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[+\-*/()]|[a-zµ]+|["″'′])/giy,a,l=0;for(;l<n.length&&(a=o.exec(n));)r.push(a[1]),l=o.lastIndex;if(n.slice(l).trim())return{ok:!1,error:`Cannot read \u201C${n.slice(l).trim()}\u201D.`};let c=0,h=!1,u=()=>r[c],d=f=>f!==void 0&&/^([a-zµ]+|["″'′])$/i.test(f),p=f=>{throw new Error(f)},g=()=>{let f=r[c++];if(f===void 0)return p("The calculation ends too early.");if(f==="-")return-g();if(f==="+")return g();if(f==="("){let b=m();return r[c++]!==")"&&p("A bracket is not closed."),b}let y=Number(f);return Number.isFinite(y)||p(`Cannot read \u201C${f}\u201D.`),y},x=()=>{let f=g();for(;;){let y=u();if(y==="*"||y==="/"){c++;let b=g();y==="/"&&b===0&&p("Division by zero."),f=y==="*"?f*b:f/b}else if(d(y)){c++;let b=Hg(y);b===null&&p(`\u201C${y}\u201D is not a unit SOMA knows. Lengths: mm, cm, m, in, ft.`),t===null&&p(e?`This field is in ${e}, not a length.`:"This field has no unit, leave out the unit."),f=f*b/t,h=!0}else return f}},m=()=>{let f=x();for(;u()==="+"||u()==="-";)f=r[c++]==="+"?f+x():f-x();return f};try{let f=m();return c<r.length?{ok:!1,error:r[c]===")"?"A bracket is closed that was not opened.":`Cannot read \u201C${r.slice(c).join(" ")}\u201D.`}:Number.isFinite(f)?{ok:!0,value:f,units:h}:{ok:!1,error:"The result is not a number."}}catch(f){return{ok:!1,error:f instanceof Error?f.message:String(f)}}}var QA={mm:{unit:"in",k:1/Vt,digits:1},"mm\xB2":{unit:"in\xB2",k:1/Vt**2,digits:2},"mm\xB3":{unit:"in\xB3",k:1/Vt**3,digits:2},MPa:{unit:"psi",k:145.0377377,digits:-2},N:{unit:"lbf",k:.2248089431,digits:0}};var vo=s=>s.split(",").map(e=>{let[t,n,i]=e.trim().split(" ");return{mod:t==="-"?"":t,button:n,action:i}}),ja=[{id:"soma",label:"SOMA",bindings:vo("- left rotate, shift left pan, ctrl left pan, - right pan, shift right rotate, ctrl right rotate, - middle zoom, shift middle zoom, ctrl middle zoom")},{id:"solidworks",label:"SolidWorks",bindings:vo("- middle rotate, ctrl middle pan, shift middle zoom")},{id:"fusion",label:"Fusion 360, Inventor",bindings:vo("- middle pan, shift middle rotate")},{id:"onshape",label:"Onshape",bindings:vo("- right rotate, ctrl right pan, - middle pan")},{id:"creo",label:"Creo, NX, Blender",bindings:vo("- middle rotate, shift middle pan, ctrl middle zoom")},{id:"rhino",label:"Rhino",bindings:vo("- right rotate, shift right pan, ctrl right zoom")}],BM=s=>ja.find(e=>e.id===s)??ja[0];function Vg(s,e,t){return BM(s).bindings.find(n=>n.button===e&&n.mod===t)?.action??null}var FM={cube:'<path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="M3.5 7.2 12 12l8.5-4.8M12 12v9.5"/>',logo:'<path d="M12 2.6 19.9 7.1 12 11.6 4.1 7.1z" fill="currentColor"/><path d="M12 2.6 19.9 7.1v9L12 20.6l-4.3-2.45-5.3 3.2 1.7-7.5V7.1z"/><path d="M4.1 7.1 12 11.6l7.9-4.5M12 11.6v9"/>',down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',key:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',tree:'<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="13" y="10.5" width="8" height="4.5" rx="1"/><rect x="13" y="17" width="8" height="4.5" rx="1"/><path d="M6.5 8v11.2H13M6.5 12.7H13"/>',okcirc:'<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.8 2.8L16.2 9.6"/>',xcirc:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',force:'<path d="M12 20.5V4.5M6.5 10 12 4.5l5.5 5.5"/>',more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.5"/><path d="M20 3.5v5h-5"/>',export:'<path d="M12 15V4M7 9l5-5 5 5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',import:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',book:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',pkg:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',cog:'<path d="M21.42 10.17L21.42 13.83L18.89 14.11L18.36 15.38L19.96 17.37L17.37 19.96L15.38 18.36L14.11 18.89L13.83 21.42L10.17 21.42L9.89 18.89L8.62 18.36L6.63 19.96L4.04 17.37L5.64 15.38L5.11 14.11L2.58 13.83L2.58 10.17L5.11 9.89L5.64 8.62L4.04 6.63L6.63 4.04L8.62 5.64L9.89 5.11L10.17 2.58L13.83 2.58L14.11 5.11L15.38 5.64L17.37 4.04L19.96 6.63L18.36 8.62L18.89 9.89Z"/><circle cx="12" cy="12" r="3"/>',reset:'<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5"/><path d="M4 3.5v5h5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',ruler:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',section:'<path d="M5 9 12 5l7 4v8l-7 4-7-4z"/><path d="M2 13h20"/>',explode:'<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M4 4l3 3M20 4l-3 3M4 20l3-3M20 20l-3-3M4 8V4h4M16 4h4v4M4 16v4h4M20 16v4h-4"/>',flip:'<path d="M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',axes:'<path d="M6 18V4M6 18h14M6 18l7.5-7.5"/><path d="m3.5 6.5 2.5-2.5 2.5 2.5M17.5 15.5l2.5 2.5-2.5 2.5"/><circle cx="6" cy="18" r="1.4" fill="currentColor"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',send:'<path d="M5 12h14M13 6l6 6-6 6"/>',history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',term:'<path d="m5 8 4 4-4 4M12 16h7"/>',panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',sidel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',route:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',wrench:'<path d="M15 4.5a4.5 4.5 0 0 0-4.3 5.8L4 17a2.1 2.1 0 0 0 3 3l6.7-6.7A4.5 4.5 0 0 0 19.5 9l-2.8 2.8-3.2-.7-.7-3.2z"/>',compass:'<circle cx="12" cy="4.5" r="2"/><path d="m10.9 6.3-5.4 14.2M13.1 6.3l5.4 14.2M7.8 14.5h8.4"/>',target:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',"f-py":'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',"f-text":'<path d="M5 6h14M5 10h14M5 14h14M5 18h9"/>',"f-table":'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>',"f-data":'<path d="M9 4C7 4 6.5 5 6.5 7s0 3.5-2.5 5c2.5 1.5 2.5 3 2.5 5s.5 3 2.5 3M15 4c2 0 2.5 1 2.5 3s0 3.5 2.5 5c-2.5 1.5-2.5 3-2.5 5s-.5 3-2.5 3"/>',"f-cad":'<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',"f-mesh":'<path d="M12 3.5 21 19.5H3z"/><path d="M7.5 11.5h9M12 19.5l-4.5-8M12 19.5l4.5-8"/>',"f-draw":'<path d="M12 3 5.5 13.5 12 21l6.5-7.5z"/><circle cx="12" cy="13" r="2"/><path d="M12 3v8"/>',"f-image":'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',"f-pdf":'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9.5 18v-7H12a2 2 0 0 1 0 4H9.5"/>',"f-zip":'<rect x="3.5" y="4" width="17" height="5" rx="1"/><path d="M5 9v10.5h14V9M10 13h4"/>',"f-lock":'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',fileplus:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6M9 14h6"/>',folderplus:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10.5v6M9 13.5h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>',arrowup:'<path d="M12 19V5M5 12l7-7 7 7"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',openext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',disk:'<path d="M3 14 6 5h12l3 9"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 17h.01M11 17h6"/>',spin:'<path d="M12 3a9 9 0 1 1-9 9"/>',play:'<path d="M7 5v14l11-7z"/>',pause:'<path d="M8 5v14M16 5v14"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4"/>',volumelow:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',anim:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',drawing:'<rect x="2.5" y="4.5" width="19" height="15" rx="1"/><path d="M13 19.5v-4.5h8.5"/><rect x="5.5" y="8" width="5" height="4.5"/><path d="M13.5 10.2h4.5"/>',gauge:'<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 14 4.5-5"/><circle cx="12" cy="14" r="1.2"/>',stepback:'<path d="M18 6v12l-8-6zM6 6v12"/>',stepfwd:'<path d="M6 6v12l8-6zM18 6v12"/>',loop:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',"f-video":'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',pointer:'<path d="M6 3v16l4.2-4.1 2.9 6.2 2.6-1.2-2.9-6.1H18.5z"/>',ghost:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".45"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',arrow:'<path d="M5 19 19 5M9 5h10v10"/>',line:'<path d="M5 19 19 5"/>',grid:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>',square:'<rect x="4" y="4" width="16" height="16" rx="1.5"/>',circle:'<circle cx="12" cy="12" r="8"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',pages:'<rect x="6" y="2.5" width="12" height="8" rx="1"/><rect x="6" y="13.5" width="12" height="8" rx="1"/>',page1:'<rect x="5.5" y="3" width="13" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',thumbs:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.3 8h1.4M5.3 12h1.4M5.3 16h1.4"/>',fitw:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 12h10M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5"/>',fitp:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><rect x="7.5" y="6" width="9" height="12" rx="1"/>',sparkle:'<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/>',clip:'<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',chatplus:'<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',wifioff:'<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.5-1.8M2 9.5a15 15 0 0 1 4.5-2.8M22 9.5A15 15 0 0 0 12 5.5c-.7 0-1.4 0-2 .1"/><path d="M12 20h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',apikey:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14.5 8.5l2 2"/>',download:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'};function it(s,e=16,t=1.8){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("width",String(e)),n.setAttribute("height",String(e)),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width",String(t)),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true"),n.classList.add("ic"),n.innerHTML=FM[s]??"",n}function ch(s=document){s.querySelectorAll("i[data-icon]").forEach(e=>{e.replaceWith(it(e.dataset.icon,Number(e.dataset.size??16),Number(e.dataset.stroke??1.8)))})}var G=s=>document.getElementById(s);function q(s,e={},...t){let n=Object.assign(document.createElement(s),e);for(let i of t)i&&n.append(i);return n}var Gg;function yo(s,e="ok"){let t=G("toast");t.replaceChildren(q("span",{className:"ti"},it(e==="error"?"alert":e==="info"?"info":"check",16,2.1)),q("span",{},s)),t.className=e,t.hidden=!1,clearTimeout(Gg),Gg=setTimeout(()=>{t.hidden=!0},e==="error"?12e3:6e3)}function Wg(s,e=!1){let t=new Date(s),n=new Date,i=t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});if(t.toDateString()===n.toDateString())return e?`today ${i}`:i;let r=new Date(n);return r.setDate(n.getDate()-1),t.toDateString()===r.toDateString()?`yesterday ${i}`:`${t.toLocaleDateString("en-GB",{day:"numeric",month:"short"})} ${i}`}var Qd=class{cur=null;constructor(){document.addEventListener("pointerdown",e=>{let t=this.cur;t&&!t.menu.contains(e.target)&&!t.anchor?.contains(e.target)&&this.close()},!0),document.addEventListener("keydown",e=>{e.key==="Escape"&&this.cur&&(e.stopPropagation(),this.close())},!0),document.addEventListener("click",e=>{let t=e.target.closest?.(".menu .mi");t&&!t.classList.contains("keep")&&this.cur?.menu.contains(t)&&this.close()}),window.addEventListener("resize",()=>this.close()),window.addEventListener("blur",()=>this.close())}isOpen(e){return this.cur?.menu===e}toggle(e,t,n="left",i){if(this.isOpen(e)){this.close();return}let r=t.getBoundingClientRect();n==="beside"?this.show(e,r.left-8,r.top,t,"right",i):this.show(e,n==="left"?r.left:r.right,r.bottom+6,t,n,i)}at(e,t,n,i){this.show(e,t,n,null,"left",i)}close(){let e=this.cur;e&&(this.cur=null,e.menu.hidden=!0,e.anchor?.setAttribute("aria-expanded","false"),e.onClose?.())}show(e,t,n,i,r,o){this.close(),e.hidden=!1,e.style.left="0px",e.style.top="0px";let a=e.offsetWidth,l=e.offsetHeight,c=r==="left"?t:t-a;c=Math.max(8,Math.min(c,innerWidth-a-8));let h=n;h+l>innerHeight-8&&(h=Math.max(8,(i?i.getBoundingClientRect().top-6:n)-l)),e.style.left=`${c}px`,e.style.top=`${h}px`,i?.setAttribute("aria-expanded","true"),this.cur={menu:e,anchor:i,onClose:o}}},ki=new Qd;function Xt(s,e={}){let t=q("button",{className:"mi"+(e.cls?" "+e.cls:""),disabled:!!e.disabled},e.icon?it(e.icon,15):q("span",{className:"noico"}),q("span",{textContent:s}),e.sub?q("span",{className:"sub",textContent:e.sub}):null,e.kbd?q("span",{className:"k",textContent:e.kbd}):null);return t.setAttribute("role","menuitem"),e.onClick&&t.addEventListener("click",e.onClick),t}var oR=Promise.resolve();function Xg(s,e){let t=[];function i(a,l,c,h){let u=a.getBoundingClientRect(),d=e.getBoundingClientRect();if(!u.width||!u.height||!d.width||!d.height)return null;let p=(g,x,m,f,y)=>{let b=m+8-Math.max(0,x-(f-16)),v=m+f-8-Math.min(x,f-16);return Math.min(Math.max(g,b),v)-y};return[p(c,u.width,d.left,d.width,l[0]),p(h,u.height,d.top,d.height,l[1])]}let r=a=>{let l=a.card.getBoundingClientRect();return[l.left-a.off[0],l.top-a.off[1]]},o=a=>{a.card.style.transform=a.off[0]||a.off[1]?`translate(${a.off[0]}px, ${a.off[1]}px)`:"",!a.off[0]&&!a.off[1]&&(a.card.style.zIndex="")};for(let a of s.querySelectorAll(":scope > .float")){let l=a.querySelector(":scope > .mc-hd, :scope > .sc-hd");if(!l)continue;let c={card:a,off:[0,0]};t.push(c);let h=null;l.addEventListener("pointerdown",d=>{if(!(d.button!==0||d.target.closest("button"))){d.preventDefault(),h={id:d.pointerId,x:d.clientX,y:d.clientY,off:[c.off[0],c.off[1]]},a.classList.add("dragging"),a.style.zIndex="30";try{l.setPointerCapture(d.pointerId)}catch{}}}),l.addEventListener("pointermove",d=>{if(!h||h.id!==d.pointerId)return;let p=r(c);c.off=i(c.card,p,p[0]+h.off[0]+(d.clientX-h.x),p[1]+h.off[1]+(d.clientY-h.y))??c.off,o(c)});let u=d=>{!h||d.type==="pointerup"&&h.id!==d.pointerId||(h=null,a.classList.remove("dragging"))};l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u),l.addEventListener("dblclick",()=>{h=null,a.classList.remove("dragging"),c.off=[0,0],o(c)})}new ResizeObserver(()=>{for(let a of t)if(a.off[0]||a.off[1]){let l=r(a);a.off=i(a.card,l,l[0],l[1])??a.off,o(a)}}).observe(e)}var HM=200,hh=class{owner=0;cancel=null;timer;t0=0;tick;root=G("viewer-busy");title=G("viewer-busy-title");sub=G("viewer-busy-detail");time=G("viewer-busy-time");bar=G("viewer-busy-bar");fill=G("viewer-busy-fill");constructor(){G("btn-busy-cancel").addEventListener("click",()=>this.abort()),window.addEventListener("keydown",e=>{this.root.hidden||e.key!=="Escape"||e.defaultPrevented||e.target?.closest?.("#terminals, #code-view, input, textarea, .menu")||(e.preventDefault(),this.abort())},!0)}show(e,t){let n=++this.owner;this.cancel=t,this.title.textContent=e,this.sub.textContent="",this.time.textContent="",this.setProgress(null),clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0,this.t0=performance.now(),this.timer=setTimeout(()=>{n===this.owner&&(this.root.hidden=!1,this.tick=setInterval(()=>{this.time.textContent=`${Math.round((performance.now()-this.t0)/1e3)} s`},1e3))},HM);let i=()=>n===this.owner;return{progress:r=>{i()&&this.setProgress(r)},detail:r=>{i()&&(this.sub.textContent=r)},close:()=>{i()&&this.hide()}}}get visible(){return!this.root.hidden}state(){if(!this.cancel)return null;let e=this.fill.style.width;return{title:this.title.textContent??"",detail:this.sub.textContent??"",progress:this.bar.classList.contains("indet")?null:parseFloat(e)/100}}setProgress(e){this.bar.classList.toggle("indet",e===null),this.fill.style.width=e===null?"":`${Math.round(Math.min(1,Math.max(0,e))*100)}%`}abort(){let e=this.cancel;this.hide(),e?.()}hide(){this.owner++,this.cancel=null,clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0}};var qg=.05,bo=.5,zM=3,$g=450,VM=700,GM=[.25,.5,1,2],WM=.001,XM=.1,qM=.004,$M=.5,YM=600,KM=.9,jM={x:[1,0,0],y:[0,1,0],z:[0,0,1]},ep={x:0,y:1,z:2},Za=(s,e)=>s.map((t,n)=>t+e[n]),Zg=(s,e)=>s.map((t,n)=>t-e[n]),us=(s,e)=>s.map(t=>t*e),ii=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2],Yg=s=>s.min.map((e,t)=>(e+s.max[t])/2),uh=s=>(s.max[0]-s.min[0])*(s.max[1]-s.min[1])*(s.max[2]-s.min[2]);function dh(s){if(!s.length)return 1;let e=[0,1,2].map(n=>Math.min(...s.map(i=>i.min[n]))),t=[0,1,2].map(n=>Math.max(...s.map(i=>i.max[n])));return Math.max(Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),1e-6)}var ph=(s,e,t,n)=>Math.min(e,n)-Math.max(s,t);function ZM(s){let e=s.filter(a=>a.role!=="reference"),t=a=>{let l=null;for(let c of["z","x","y"])a[ep[c]]>0&&(!l||a[ep[c]]>a[ep[l]])&&(l=c);return l},n=[0,0,0];for(let a of e){if(!a.axis)continue;let l=[0,1,2].reduce((c,h)=>Math.abs(a.axis[h])>Math.abs(a.axis[c])?h:c,0);Math.abs(a.axis[l])>KM&&n[l]++}let i=t(n);if(i)return i;if(e.length<2)return"z";let r=dh(e)*.001,o=[0,0,0];for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++){let c=e[a],h=e[l];for(let u=0;u<3;u++){let[d,p]=[0,1,2].filter(m=>m!==u),g=ph(c.min[d],c.max[d],h.min[d],h.max[d]),x=ph(c.min[p],c.max[p],h.min[p],h.max[p]);g<=r||x<=r||(Math.abs(c.max[u]-h.min[u])<=r||Math.abs(h.max[u]-c.min[u])<=r)&&(o[u]+=g*x)}}return t(o)??"z"}var JM=12,QM=6;function eE(s){let e=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],t=r=>e.some(o=>Math.abs(ii(o,r))>.9995),n=r=>{e.push(r,us(r,-1))};for(let r of s)r.axis&&!t(r.axis)&&n(r.axis);let i=[];for(let r of s)if(!r.axis)for(let o of r.dirs){if(t(o))continue;let a=i.find(l=>Math.abs(ii(l.d,o))>.9995);a?a.n++:i.push({d:o,n:1})}for(let r of i.sort((o,a)=>a.n-o.n).slice(0,JM))n(r.d);return{dirs:e,opp:e.map(r=>e.findIndex(o=>ii(o,r)<-.9995))}}function tE(s,e){let t=0,n=new Map,i=new Map,r=[],o=new Set,a=[],l=c=>{n.set(c,t),i.set(c,t),t++,r.push(c),o.add(c);for(let h of e(c))n.has(h)?o.has(h)&&i.set(c,Math.min(i.get(c),n.get(h))):(l(h),i.set(c,Math.min(i.get(c),i.get(h))));if(i.get(c)===n.get(c)){let h=[],u;do u=r.pop(),o.delete(u),h.push(u);while(u!==c);a.push(h)}};for(let c of s)n.has(c)||l(c);return a}var Kg=s=>({min:[0,1,2].map(e=>Math.min(...s.map(t=>t.min[e]))),max:[0,1,2].map(e=>Math.max(...s.map(t=>t.max[e])))}),tp=(s,e)=>{for(let t=0;t<s.length;t++)if(s[t]!==e[t])return s[t]>e[t];return!1};function nE(s,e,t,n,i){let r=s.filter(o=>o.role!=="reference");return Jg(r.map(o=>o.id),{byId:new Map(r.map(o=>[o.id,o])),dirs:e,opp:t,block:n,prefer:i,units:0})}function Jg(s,e){let{byId:t,dirs:n,opp:i,block:r,prefer:o}=e,a=new Map;if(!s.length)return{base:null,steps:a,dirs:n};let l=s.map(v=>t.get(v)),c=l.filter(v=>!v.axis),h=(c.length?c:l).reduce((v,_)=>uh(_)>uh(v)?_:v).id,u=new Set(s),d=(v,_)=>r.some(E=>(E.get(v)?.get(_)?.inside??0)>0),p=(v,_)=>{let E=t.get(v).axis,S=!!E&&ii(n[_],E)>.999;return[...r[_].get(v)?.keys()??[]].filter(T=>u.has(T)&&!(S&&d(v,T)))},g=(v,_)=>v.some(E=>[...r[_].get(E)??[]].some(([S,T])=>u.has(S)&&!v.includes(S)&&T.touch>0)),x=Yg(t.get(h)),m=(v,_)=>_<QM||v.some(E=>{let S=t.get(E);return(S.axis?[S.axis]:S.dirs).some(T=>Math.abs(ii(T,n[_]))>.9995)}),f=(v,_)=>{let E=n[_],S=v.length===1?t.get(v[0]):null;return[S?.axis&&ii(E,S.axis)>.999?1:0,g(v,i[_])?1:0,Math.abs(ii(E,o))>.999?1:0,ii(E,Zg(Yg(Kg(v.map(T=>t.get(T)))),x))]},y=0;for(;u.size>1;){let v=[];for(let E of u){if(E===h)continue;let S=-1;for(let T=0;T<n.length;T++)m([E],T)&&!p(E,T).length&&(S<0||tp(f([E],T),f([E],S)))&&(S=T);S>=0&&v.push({members:[E],dir:S})}if(!v.length){let E=null,S=[];for(let T=0;T<n.length;T++)for(let w of tE([...u],M=>p(M,T))){if(w.length<2||w.includes(h)||!m(w,T))continue;let M=new Set(w);if(!w.every(L=>p(L,T).every(N=>M.has(N))))continue;let C=[-w.length,...f(w,T),-uh(Kg(w.map(L=>t.get(L))))];(!E||tp(C,S))&&(E={members:w,dir:T},S=C)}E&&(v=[E])}let _=!1;if(!v.length){let E=null,S=[];for(let T of u)if(T!==h)for(let w=0;w<n.length;w++){if(!m([T],w))continue;let M=[-p(T,w).length,...f([T],w),-uh(t.get(T))];(!E||tp(M,S))&&(E={members:[T],dir:w},S=M)}v=[E],_=!0}for(let E of v){let S=E.members.length===1?E.members[0]:`#${++e.units}`;a.set(S,{id:S,members:E.members,dir:E.dir,parent:h,level:y,forced:_})}for(let E of v)for(let S of E.members)u.delete(S);y++}let b=new Map([[h,h]]);for(let[v,_]of a)for(let E of _.members)b.set(E,v);for(let v of a.values()){let _=n[v.dir],E=new Map;for(let T of v.members)for(let w=0;w<n.length;w++)for(let[M,C]of r[w].get(T)??[]){let L=b.get(M);if(!L||L===v.id)continue;let N=a.get(L);if(L!==h&&!(N&&N.level>v.level&&ii(n[N.dir],_)>-.1))continue;let k=E.get(L)??{sides:new Set,touch:0,dist:1/0};C.touch>0&&(k.sides.add(w),k.touch+=C.touch),w===i[v.dir]&&(k.dist=Math.min(k.dist,C.dist)),E.set(L,k)}let S=[...E].filter(([T,w])=>{if(!(w.touch>0||w.dist<1/0))return!1;let M=a.get(T);return T===h||M&&ii(n[M.dir],_)>.99||w.sides.size>=3}).sort((T,w)=>w[1].sides.size-T[1].sides.size||w[1].touch-T[1].touch||T[1].dist-w[1].dist)[0];S&&(v.parent=S[0])}for(let v of a.values())v.members.length>1&&(v.sub=Jg(v.members,e));return{base:h,steps:a,dirs:n}}function jg(s,e,t){let n=new Map(s.map(m=>[m.id,m])),i=dh(s)*.001,r=m=>[0,1,2,3,4,5,6,7].map(f=>[f&1?m.max[0]:m.min[0],f&2?m.max[1]:m.min[1],f&4?m.max[2]:m.min[2]]),o=(m,f)=>{let y=r(m).map(b=>ii(b,f));return[Math.min(...y),Math.max(...y)]},a=m=>{let f=Math.abs(m[0])<.9?[1,0,0]:[0,1,0],y=Zg(f,us(m,ii(f,m))),b=us(y,1/Math.hypot(y[0],y[1],y[2]));return[b,[m[1]*b[2]-m[2]*b[1],m[2]*b[0]-m[0]*b[2],m[0]*b[1]-m[1]*b[0]]]},l=(m,f,y)=>a(y).every(b=>{let[v,_]=o(m,b),[E,S]=o(f,b);return ph(v,_,E,S)>i}),c=(m,f)=>({min:Za(m.min,f),max:Za(m.max,f)}),h=(m,f)=>({min:m.min.map((y,b)=>Math.min(y,f.min[b])),max:m.max.map((y,b)=>Math.max(y,f.max[b]))}),u=(m,f)=>[0,1,2].every(y=>ph(m.min[y],m.max[y],f.min[y],f.max[y])>i),d=m=>{let f=n.get(m);return{off:new Map([[m,[0,0,0]]]),legs:new Map,box:{min:f.min,max:f.max}}},p=new Map,g=m=>{let f=new Map,y=new Map;if(!m.base)return{off:f,legs:y,box:{min:[0,0,0],max:[0,0,0]}};let b=new Map([[m.base,d(m.base)]]);for(let[w,M]of m.steps)b.set(w,M.sub?g(M.sub):d(w));let v=new Map;for(let w of m.steps.values())v.set(w.parent,[...v.get(w.parent)??[],w]);let _=new Map,E=w=>{let M=b.get(w).box,C=M,L=[{box:M,dir:-1}];for(let N of[...v.get(w)??[]].sort((k,U)=>U.level-k.level)){let k=m.dirs[N.dir],U=E(N.id),F=o(U,k)[0],ee=-1/0;for(let Q of L)(Q.dir<0||Q.dir===N.dir)&&l(U,Q.box,k)&&(ee=Math.max(ee,o(Q.box,k)[1]-F+t));ee=ee===-1/0?t:Math.max(ee,t/2);for(let Q=0;Q<L.length;Q++){let ne=L.find(oe=>oe.dir>=0&&oe.dir!==N.dir&&u(c(U,us(k,ee)),oe.box)&&l(U,oe.box,k));if(!ne)break;ee=Math.max(ee,o(ne.box,k)[1]-F+t)}_.set(N.id,us(k,ee));let X=c(U,us(k,ee));L.push({box:X,dir:N.dir}),C=h(C,X)}return C},S=E(m.base);for(let[w,M]of _)p.set(w,M);let T=(w,M)=>{let C=b.get(w);for(let[k,U]of C.off)f.set(k,Za(M,U));for(let[k,U]of C.legs)y.set(k,U);let L=_.get(w),N=m.steps.get(w);L&&N&&y.set(N.sub?.base??w,L);for(let k of v.get(w)??[])T(k.id,Za(M,_.get(k.id)))};return T(m.base,[0,0,0]),{off:f,legs:y,box:S}},x=g(e);return{offsets:x.off,legs:x.legs,rel:p}}function iE(s){let e=[],t=n=>{let i=new Map;for(let r of n.steps.values())i.set(r.level,[...i.get(r.level)??[],r]);for(let r of[...i.keys()].sort((o,a)=>o-a)){let o=i.get(r);e.push(o.map(a=>a.id));for(let a of o)a.sub&&t(a.sub)}};return t(s),e}function sE(s){let e=new Map,t=(n,i)=>{if(!n.base)return;let r=o=>{let a=n.steps.get(o);return a?[o,...r(a.parent)]:[]};e.set(n.base,i);for(let[o,a]of n.steps){let l=[...r(o),...i];a.sub?t(a.sub,l):e.set(o,l)}};return t(s,[]),e}var fh=class{constructor(e,t){this.deps=t;let n=i=>{let r=e.card.querySelector(`#${i}`);if(!r)throw new Error(`Exploded view card: #${i} is missing in index.html`);return r};this.ui={...e,assemble:e.assemble??n("btn-explode-assemble"),speed:e.speed??n("explode-speed"),names:e.names??n("explode-names")},e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.range.addEventListener("input",()=>{this.amount=Math.min(1,Math.max(0,Number(e.range.value)/100)),this.stopAnim(),this.stepPos=null,this.show(this.amount),this.render()}),e.range.addEventListener("change",()=>this.deps.settled()),e.trails.addEventListener("click",()=>{this.trails=!this.trails,this.deps.viewer.setTrails(this.trails),this.render()}),e.fit.addEventListener("click",()=>this.deps.viewer.setView("fit")),e.next.addEventListener("click",()=>this.stepBy(1)),e.back.addEventListener("click",()=>this.stepBy(-1)),e.play.addEventListener("click",()=>this.togglePlay(1)),this.ui.assemble.addEventListener("click",()=>this.togglePlay(-1)),this.ui.speed.addEventListener("change",()=>this.setSpeed(Number(this.ui.speed.value))),e.send.addEventListener("click",()=>{let i=this.orderText();i&&this.deps.insert(i)}),this.deps.viewer.setTrails(this.trails),this.render()}active=!1;amount=bo;shown=0;axis="z";analysis=null;plan=null;near={offsets:new Map,legs:new Map,rel:new Map};far={offsets:new Map,legs:new Map,rel:new Map};order=[];index=new Map;chain=new Map;stepPos=null;playing=!1;playDir=1;speed=1;moving=0;forced=0;refs=0;trails=!0;anim=null;loading=null;ui;get isActive(){return this.active}setActive(e,t=!0){if(e!==this.active){if(this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.viewerEl.classList.toggle("exploding",e),this.stepPos=null,e){if(this.deps.beforeOn(),!this.analysis){this.ui.card.hidden=!0,this.prepare(()=>{this.compute(),this.ui.card.hidden=!1,this.goTo(!0,t)});return}this.compute()}else this.cancelLoad();this.ui.card.hidden=!e}this.loading||this.goTo(e,t)}goTo(e,t){let n=e?this.amount:0;t?this.moveTo(n):(this.anim||this.shown!==n)&&(this.stopAnim(),this.show(n),this.deps.settled()),this.render()}refresh(){if(this.analysis=null,this.cancelLoad(),!this.active){this.shown>0&&(this.stopAnim(),this.show(0)),this.plan=null;return}this.anim?.goal&&this.stopAnim(),this.prepare(()=>{this.compute(),this.shown>0&&this.show(this.shown),this.render(),this.deps.settled()})}async prepare(e){this.cancelLoad();let t=new AbortController;this.loading=t;let{viewer:n}=this.deps,i=this.deps.busy.show("Preparing the exploded view",()=>this.setActive(!1,!1));try{this.shown>0&&n.setOffsets(null);let r=n.explodeParts().filter(u=>u.role!=="reference"),o=dh(r),a=performance.now(),{dirs:l,opp:c}=eE(r);i.detail(`${r.length} ${r.length===1?"part":"parts"}: what blocks what?`);let h=await n.explodeRays(r.map(u=>u.id),l,c,{eps:Math.max(XM,WM*o),touch:Math.max($M,qM*o),samples:YM},{signal:t.signal,progress:u=>i.progress(u)});if(!h||this.loading!==t)return;this.analysis={dirs:l,opp:c,block:h,ms:performance.now()-a},this.loading=null,e()}finally{this.loading===t&&(this.loading=null),i.close()}}cancelLoad(){this.loading?.abort(),this.loading=null}agentText(){if(!this.active||this.shown<=0||!this.moving)return null;let e=this.stepPos===null?"":`, step ${this.shownStep()} of ${this.order.length} of the disassembly`;return`exploded view (${Math.round(this.shown*100)} %${e}): the parts are only pulled apart for display, their position in the picture is not the assembled position`}compute(){let{viewer:e}=this.deps;if(!this.analysis)return;this.anim?.goal&&this.stopAnim(),this.shown>0&&e.setOffsets(null);let t=e.explodeParts(),n=t.filter(c=>c.role!=="reference"),i=dh(n);this.axis=ZM(t);let{dirs:r,opp:o,block:a}=this.analysis;this.plan=nE(n,r,o,a,jM[this.axis]),this.near=jg(n,this.plan,qg*i),this.far=jg(n,this.plan,qg*zM*i),this.order=iE(this.plan),this.index=new Map(this.order.flatMap((c,h)=>c.map(u=>[u,h]))),this.chain=sE(this.plan),this.stepPos=null,this.refs=t.length-n.length;let l=c=>[...c.steps.values()].reduce((h,u)=>h+(u.forced?u.members.length:0)+(u.sub?l(u.sub):0),0);this.forced=l(this.plan),this.moving=[...this.near.offsets.values()].filter(c=>Math.hypot(c[0],c[1],c[2])>1e-6).length}show(e){if(this.shown=e,e<=0){this.deps.viewer.setOffsets(null);return}let t=(e-bo)/(1-bo),n=(c,h)=>{let u=new Map;for(let[d,p]of c){let g=h.get(d)??p;u.set(d,e<=bo?us(p,e/bo):p.map((x,m)=>x+(g[m]-x)*t))}return u};if(this.stepPos===null){this.deps.viewer.setOffsets(n(this.near.offsets,this.far.offsets),n(this.near.legs,this.far.legs));return}let i=n(this.near.rel,this.far.rel),r=this.stepPos,o=c=>{let h=Math.min(1,Math.max(0,r-(this.index.get(c)??0)));return h<.5?2*h*h:1-(-2*h+2)**2/2},a=new Map,l=new Map;for(let[c,h]of this.chain){let u=[0,0,0];for(let d of h)u=Za(u,us(i.get(d)??[0,0,0],o(d)));a.set(c,u),h.length&&l.set(c,us(i.get(h[0])??[0,0,0],o(h[0])))}this.deps.viewer.setOffsets(a,l)}shownStep(){let e=this.order.length;return this.stepPos===null?this.amount>0?e:0:Math.min(e,Math.max(0,Math.ceil(this.stepPos-1e-6)))}enterSteps(){this.stepPos===null&&(this.stepPos=this.amount>0?this.order.length:0),this.amount<=0&&(this.amount=bo),this.show(this.amount)}stepBy(e){if(!this.active||!this.order.length)return;this.stopAnim(),this.enterSteps();let t=this.order.length,n=this.stepPos;this.stepTo(e>0?Math.min(t,Math.floor(n+1e-6)+1):Math.max(0,Math.ceil(n-1e-6)-1))}togglePlay(e){if(!this.active||!this.order.length)return;let t=this.order.length;if(this.playing&&this.playDir===e){this.stopAnim();let i=this.stepPos??0;this.stepTo(e>0?Math.ceil(i-1e-6):Math.floor(i+1e-6));return}this.stopAnim(),this.enterSteps();let n=e>0?t:0;Math.abs(this.stepPos-n)<1e-6&&(this.stepPos=t-n,this.show(this.amount)),this.playDir=e,this.stepTo(n,!0)}setSpeed(e){this.speed=GM.includes(e)?e:1;let t=this.anim?.goal;t?this.stepTo(t.target,t.play):this.render()}stepTo(e,t=!1){this.stopAnim();let n=this.stepPos??0,i=Math.abs(e-n)*VM/this.speed;if(i<1){this.stepPos=e,this.show(this.amount),this.render();return}let r=performance.now(),o=()=>n+(e-n)*Math.min(1,(performance.now()-r)/i),a=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(a),clearTimeout(d),this.stepPos!==null&&(this.stepPos=o()),this.anim===p&&(this.anim=null),this.playing=!1)},h=()=>{l||(c(),this.stepPos=e,this.show(this.amount),this.render(),this.deps.settled())},u=()=>{if(!l){if(performance.now()-r>=i){h();return}this.stepPos=o(),this.show(this.amount),this.render(),a=requestAnimationFrame(u)}},d=setTimeout(h,i+60),p={stop:c,goal:{target:e,play:t}};this.anim=p,this.playing=t,this.render(),a=requestAnimationFrame(u)}label(e,t){let n=r=>{for(let o of r?.steps.values()??[]){if(o.id===e)return o;let a=n(o.sub);if(a)return a}},i=n(this.plan??void 0);return i&&i.members.length>1?i.members.map(r=>t.get(r)??r).join(" + "):t.get(e)??e}orderText(){let e=this.plan;if(!e?.base||!this.order.length)return null;let t=new Map(this.deps.viewer.partList().map(l=>[l.id,l.name])),n=l=>`"${t.get(l)??l}"`,i=new Map,r=l=>{for(let c of l.steps.values())i.set(c.id,{st:c,pl:l}),c.sub&&r(c.sub)};r(e);let o=l=>{let c=l.findIndex(h=>Math.abs(h)>.999);return c>=0?`${l[c]>0?"+":"-"}${"XYZ"[c]}`:`(${l.map(h=>+h.toFixed(3)).join(", ")})`},a=this.order.map((l,c)=>`${c+1}. ${l.map(h=>{let{st:u,pl:d}=i.get(h);return`${u.members.length>1?`assembly of ${u.members.map(n).join(", ")}`:n(h)} towards ${o(d.dirs[u.dir])}${u.forced?" (stuck)":""}`}).join("; ")}`);return`Disassembly order from the exploded view (ray test on the mesh, not guaranteed; read backwards to assemble). Stays in place: ${n(e.base)}.
${a.join(`
`)}
`}moveTo(e){this.stopAnim();let t=this.shown;if(Math.abs(e-t)<1e-9){this.show(e);return}let n=performance.now(),i=0,r=!1,o=()=>{r=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{r||(o(),this.show(e),this.deps.settled())},l=()=>{if(r)return;let u=Math.min(1,(performance.now()-n)/$g);if(u>=1){a();return}this.show(t+(e-t)*(u<.5?2*u*u:1-(-2*u+2)**2/2)),i=requestAnimationFrame(l)},c=setTimeout(a,$g+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}stopAnim(){this.anim?.stop(),this.playing=!1}render(){let{ui:e}=this,t=Math.round(this.amount*100);e.range.min="0",e.range.max="100",e.range.step="1",e.range.value=String(t),e.value.textContent=`${t} %`,e.trails.setAttribute("aria-pressed",String(this.trails));let n=this.order.length,i=(c,h,u,d)=>{c.replaceChildren(it(h?"pause":"play",15)),c.classList.toggle("on",h),c.setAttribute("aria-label",h?"Pause":u),c.title=h?"Pause (the current step still finishes)":d};i(e.play,this.playing&&this.playDir>0,"Play disassembly","Play the disassembly step by step"),i(e.assemble,this.playing&&this.playDir<0,"Play assembly","Play the assembly step by step");let r=this.stepPos??this.shownStep();e.back.disabled=!n||r<=1e-6,e.next.disabled=!n||r>=n-1e-6,e.play.disabled=e.assemble.disabled=e.speed.disabled=e.send.disabled=!n,e.speed.value!==String(this.speed)&&(e.speed.value=String(this.speed));let o=this.shownStep();e.step.textContent=n?`Step ${o} of ${n}`:"";let a="";if(n)if(o===0)a="Assembled";else if(this.stepPos===null)a="All steps at once";else{let c=new Map(this.deps.viewer.partList().map(h=>[h.id,h.name]));a=this.order[o-1].map(h=>this.label(h,c)).join(", ")}if(e.names.textContent=a,e.names.title=a,e.names.hidden=!a,e.step.title=a?`${e.step.textContent}: ${a}`:e.step.textContent,!this.active)return;let l=[];this.plan?.base?this.moving||l.push("Only one part, nothing moves apart."):l.push("No parts to pull apart."),this.forced&&l.push(`${this.forced===1?"One part is":`${this.forced} parts are`} stuck (jammed or enclosed) and ${this.forced===1?"moves":"move"} through others.`),this.refs&&this.plan?.base&&l.push("Reference parts stay in place."),e.hint.textContent=l.join(" "),e.hint.hidden=!l.length,e.hint.classList.toggle("warn",this.forced>0),e.viewerEl.style.setProperty("--excard-h",`${e.card.offsetHeight}px`)}state(){let e=(i,r=null,o={})=>{for(let[a,l]of i.steps)o[a]={members:l.members,dir:i.dirs[l.dir].map(c=>+c.toFixed(4)),parent:l.parent,level:l.level,forced:l.forced,unit:r,base:l.sub?.base??null},l.sub&&e(l.sub,a,o);return o},t=i=>Object.fromEntries([...i].map(([r,o])=>[r,o.map(a=>+a.toFixed(4))])),n=this.plan;return{active:this.active,amount:this.amount,shown:this.shown,trails:this.trails,axis:this.axis,moving:this.moving,forced:this.forced,animating:!!this.anim||!!this.loading,loading:!!this.loading,analysisMs:this.analysis?Math.round(this.analysis.ms):null,base:n?.base??null,steps:n?e(n):{},spreads:t(this.near.offsets),far:t(this.far.offsets),order:this.order,stepPos:this.stepPos,playing:this.playing,chains:Object.fromEntries(this.chain),orderText:this.orderText(),direction:this.playing?this.playDir>0?"apart":"together":null,speed:this.speed,shownStep:this.order.length?this.shownStep():null,hint:this.ui.hint.hidden?null:this.ui.hint.textContent,text:this.ui.card.innerText,agent:this.agentText()}}};var rE=3,fr=19,_o=[5,3],Ui=6,oE=24,aE=9,lE=6,wo=20,Qg=5,cE=8,Mo=s=>getComputedStyle(document.documentElement).getPropertyValue(s).trim(),Ja=s=>structuredClone(s),Eo=(s,e,t)=>[e*Math.cos(s)-t*Math.sin(s),e*Math.sin(s)+t*Math.cos(s)],ks=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]),mh=class{constructor(e,t=()=>{}){this.ui=e;this.closed=t;this.color=Mo("--mk-orange")||"#f29a38",e.tools.querySelectorAll("[data-tool]").forEach(n=>n.addEventListener("click",()=>this.setTool(n.dataset.tool))),e.colorBtn.addEventListener("click",()=>ki.toggle(e.palette,e.colorBtn)),e.palette.querySelectorAll("[data-color]").forEach(n=>n.addEventListener("click",()=>{this.setColor(Mo(`--mk-${n.dataset.color}`)||this.color,n.dataset.color),ki.close()})),e.custom.addEventListener("change",()=>this.setColor(e.custom.value,null)),e.undo.addEventListener("click",()=>this.undo()),e.del.addEventListener("click",()=>this.removeSelected()),e.blank.addEventListener("click",()=>{this.blankBg=!this.blankBg||!this.bg,this.renderUi(),this.draw()}),e.grid.addEventListener("click",()=>{this.grid=!this.grid,this.renderUi(),this.draw()}),this.installPointer(),e.text.addEventListener("keydown",n=>{n.key==="Enter"?(n.preventDefault(),this.commitText()):n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),this.cancelText())}),window.addEventListener("keydown",n=>{if(!this.active||n.target===e.text||n.target?.closest?.("#terminals"))return;let i=n.key.length===1?n.key.toLowerCase():n.key;i==="Escape"?(n.preventDefault(),this.escape()):n.ctrlKey&&!n.altKey&&(i==="y"||i==="z"&&n.shiftKey)?(n.preventDefault(),this.redo()):n.ctrlKey&&!n.altKey&&i==="z"?(n.preventDefault(),this.undo()):(i==="Delete"||i==="Backspace")&&this.selected!=null?(n.preventDefault(),this.removeSelected()):i.startsWith("Arrow")&&this.selected!=null&&!n.ctrlKey&&!n.altKey?(n.preventDefault(),this.nudge(i,n.shiftKey?10:1)):n.ctrlKey&&!n.altKey&&i==="0"&&(n.preventDefault(),this.fit())}),new ResizeObserver(()=>{this.active&&this.layout()}).observe(e.layer)}shapes=[];history=[];future=[];nextId=1;selected=null;drag=null;tool="pen";color;colorName="orange";bg=null;blankBg=!1;grid=!1;scale=1;size=[0,0];zoom=1;pan=[0,0];k=1;off=[0,0];panning=null;takenAt=Date.now();sourceFile=null;editing=null;escUntil=0;lastPress=null;input=null;get active(){return!this.ui.layer.hidden}get drawn(){return this.shapes.length>0||!!this.editing&&!!this.ui.text.value.trim()}get source(){return this.blankBg?null:this.sourceFile}open(e,t=null){let n=this.ui.viewer.clientWidth,i=this.ui.viewer.clientHeight;this.bg=e&&e.width&&e.height?e:null,this.scale=this.bg?this.bg.width/n:window.devicePixelRatio||1,this.size=[n,i],this.reset(),this.blankBg=!this.bg,this.takenAt=Date.now(),this.sourceFile=this.bg?t:null;let r=this.ui.canvas;r.width=this.bg?this.bg.width:Math.round(n*this.scale),r.height=this.bg?this.bg.height:Math.round(i*this.scale),this.zoom=1,this.pan=[0,0],this.ui.layer.hidden=!1,this.layout(),this.ui.viewer.classList.add("marking"),this.ui.blank.disabled=!this.bg,this.renderUi(),this.draw()}close(){ki.isOpen(this.ui.palette)&&ki.close();let e=!this.ui.layer.hidden;this.reset(),this.bg=null,this.ui.layer.hidden=!0,this.ui.viewer.classList.remove("marking"),this.ui.canvas.width=0,this.ui.canvas.height=0,e&&this.closed()}reset(){this.shapes=[],this.history=[],this.future=[],this.selected=null,this.drag=null,this.editing=null,this.lastPress=null,this.escUntil=0,this.panning=null,this.input=null,this.ui.text.hidden=!0}layout(){let e=this.ui.layer.clientWidth,t=this.ui.layer.clientHeight,[n,i]=this.size;if(!e||!t||!n||!i)return;this.k=Math.min(e/n,t/i)*this.zoom;let r=n*this.k,o=i*this.k,a=(l,c)=>l>=0?l/2:Math.max(l,Math.min(0,l/2+c));this.off=[a(e-r,this.pan[0]),a(t-o,this.pan[1])],this.pan=[e-r>=0?0:this.off[0]-(e-r)/2,t-o>=0?0:this.off[1]-(t-o)/2],Object.assign(this.ui.canvas.style,{left:`${this.off[0]}px`,top:`${this.off[1]}px`,width:`${r}px`,height:`${o}px`}),this.placeInput()}zoomAt(e,t,n){let i=Math.max(1,Math.min(cE,this.zoom*e));if(i===this.zoom)return;let r=[(t-this.off[0])/this.k,(n-this.off[1])/this.k],o=this.ui.layer.clientWidth,a=this.ui.layer.clientHeight,[l,c]=this.size,h=Math.min(o/l,a/c)*i;this.zoom=i,this.pan=[t-r[0]*h-(o-l*h)/2,n-r[1]*h-(a-c*h)/2],this.layout()}fit(){this.zoom=1,this.pan=[0,0],this.layout()}undo(){if(this.editing){this.cancelText();return}let e=this.history.pop();e&&(this.future.push(Ja(this.shapes)),this.shapes=e,this.changed())}redo(){let e=this.future.pop();e&&(this.history.push(Ja(this.shapes)),this.shapes=e,this.changed())}async image(){this.commitText(),this.drag=null,this.draw(!1);let e=await new Promise(t=>this.ui.canvas.toBlob(t,"image/png"));if(this.draw(),!e)throw new Error("Could not create the image.");return new Uint8Array(await e.arrayBuffer())}sel(){return this.selected==null?void 0:this.shapes.find(e=>e.id===this.selected)}remember(e=Ja(this.shapes)){this.history.push(e),this.future=[]}changed(){this.sel()||(this.selected=null),this.renderUi(),this.draw()}setTool(e){this.tool=e,e!=="select"&&(this.selected=null),this.renderUi(),this.draw()}setColor(e,t){this.color=e,this.colorName=t;let n=this.sel();n&&n.color!==e&&(this.remember(),n.color=e),this.editing&&(this.editing.color=e,this.ui.text.style.color=e),this.renderUi(),this.draw()}removeSelected(){let e=this.sel();e&&(this.remember(),this.shapes=this.shapes.filter(t=>t!==e),this.changed())}nudge(e,t){let n=this.sel();n&&(this.remember(),e==="ArrowLeft"?n.x-=t:e==="ArrowRight"?n.x+=t:e==="ArrowUp"?n.y-=t:e==="ArrowDown"&&(n.y+=t),this.changed())}escape(){if(this.selected!=null){this.selected=null,this.changed();return}if(!this.shapes.length||Date.now()<this.escUntil){this.close();return}this.escUntil=Date.now()+3e3,yo("Press Escape again to discard the drawing.","info")}makeShape(e,t,n,i=0){let r=n.map(c=>c[0]),o=n.map(c=>c[1]),a=(Math.min(...r)+Math.max(...r))/2,l=(Math.min(...o)+Math.max(...o))/2;return{id:i,tool:e,color:t,pts:n.map(c=>[c[0]-a,c[1]-l]),x:a,y:l,rot:0,sx:1,sy:1}}bounds(e){if(e.box)return[-e.box[0]/2,-e.box[1]/2,e.box[0]/2,e.box[1]/2];let t=e.pts.map(i=>i[0]),n=e.pts.map(i=>i[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}world(e,t){let[n,i]=Eo(e.rot,t[0]*e.sx,t[1]*e.sy);return[e.x+n,e.y+i]}outline(e){if(e.tool==="pen"||e.tool==="line"||e.tool==="arrow")return e.pts.map(h=>this.world(e,h));let[t,n,i,r]=this.bounds(e);if(e.tool==="rect")return[[t,n],[i,n],[i,r],[t,r],[t,n]].map(h=>this.world(e,h));let o=(t+i)/2,a=(n+r)/2,l=(i-t)/2,c=(r-n)/2;return Array.from({length:73},(h,u)=>this.world(e,[o+l*Math.cos(u/72*2*Math.PI),a+c*Math.sin(u/72*2*Math.PI)]))}frame(e){let[t,n,i,r]=this.bounds(e),o=t*e.sx-Ui,a=i*e.sx+Ui,l=n*e.sy-Ui,c=r*e.sy+Ui,h=(u,d)=>{let[p,g]=Eo(e.rot,u,d);return[e.x+p,e.y+g]};return{corners:[h(o,l),h(a,l),h(a,c),h(o,c)],top:h((o+a)/2,l),rotate:h((o+a)/2,l-oE),rect:[o,l,a,c]}}hits(e,t){if(e.tool==="text"){let[r,o,a,l]=this.bounds(e),[c,h]=Eo(-e.rot,t[0]-e.x,t[1]-e.y);return c/e.sx>=r&&c/e.sx<=a&&h/e.sy>=o&&h/e.sy<=l}let n=this.outline(e),i=lE/this.k;if(n.length===1)return ks(t,n[0])<=i;for(let r=1;r<n.length;r++)if(dE(t,n[r-1],n[r])<=i)return!0;return!1}hit(e){for(let t=this.shapes.length-1;t>=0;t--)if(this.hits(this.shapes[t],e))return this.shapes[t]}handleAt(e,t){let n=this.frame(e),i=aE/this.k;if(ks(t,n.rotate)<=i)return{kind:"rotate"};let r=n.corners.findIndex(d=>ks(t,d)<=i);if(r>=0)return{kind:"scale",corner:r};let[o,a]=Eo(-e.rot,t[0]-e.x,t[1]-e.y),[l,c,h,u]=n.rect;return o>=l&&o<=h&&a>=c&&a<=u?{kind:"move"}:null}scaleTo(e,t,n,i,r){let[o,a,l,c]=this.bounds(t),h=l-o,u=c-a,d=this.frame(t).corners[(n+2)%4],p=n===1||n===2?1:-1,g=n>=2?1:-1,[x,m]=Eo(-t.rot,i[0]-d[0],i[1]-d[1]),f=h>1?Math.max(.05,(p*x-2*Ui)/h):t.sx,y=u>1?Math.max(.05,(g*m-2*Ui)/u):t.sy;if(r||t.tool==="text"){let _=Math.max(h>1?f/t.sx:0,u>1?y/t.sy:0)||1;f=t.sx*_,y=t.sy*_}let[b,v]=Eo(t.rot,p>0?o*f-Ui:l*f+Ui,g>0?a*y-Ui:c*y+Ui);e.sx=f,e.sy=y,e.x=d[0]-b,e.y=d[1]-v}at(e){let t=this.ui.canvas.getBoundingClientRect(),n=(e.clientX-t.left)/(t.width||1)*this.size[0],i=(e.clientY-t.top)/(t.height||1)*this.size[1];return[Math.max(0,Math.min(this.size[0],n)),Math.max(0,Math.min(this.size[1],i))]}installPointer(){let e=this.ui.canvas,t=this.ui.layer,n=r=>!!r.target.closest(".float, .mk-actions, .mk-text");t.addEventListener("wheel",r=>{if(n(r))return;r.preventDefault();let o=t.getBoundingClientRect();this.zoomAt(Math.exp(-r.deltaY*.0015),r.clientX-o.left,r.clientY-o.top)},{passive:!1}),t.addEventListener("pointerdown",r=>{if(!(r.button!==1&&r.button!==2||n(r))){r.preventDefault(),this.panning={id:r.pointerId,x:r.clientX,y:r.clientY,pan:[...this.pan]};try{t.setPointerCapture(r.pointerId)}catch{}t.style.cursor="grabbing"}}),t.addEventListener("pointermove",r=>{let o=this.panning;!o||o.id!==r.pointerId||(this.pan=[o.pan[0]+r.clientX-o.x,o.pan[1]+r.clientY-o.y],this.layout())});let i=r=>{this.panning?.id===r.pointerId&&(this.panning=null,t.style.cursor="")};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("contextmenu",r=>{n(r)||r.preventDefault()}),e.addEventListener("pointerdown",r=>{if(r.button!==0||this.panning)return;r.preventDefault(),this.commitText();let o=this.at(r);if(this.tool==="select")this.pressSelect(o);else if(this.tool==="text"){let a=this.hit(o);a?.tool==="text"?this.editText(a):this.openText(o);return}else this.drag={kind:"draw",tool:this.tool,color:this.color,raw:[this.tool==="pen"?o:this.snap(o,r.altKey)]};if(this.drag)try{e.setPointerCapture(r.pointerId)}catch{}this.draw()}),e.addEventListener("pointermove",r=>{if(this.panning)return;let o=this.at(r);if(!this.drag){this.tool==="select"&&(e.style.cursor=this.cursorAt(o));return}this.dragTo(o,r.shiftKey,r.altKey),this.draw()}),e.addEventListener("pointerup",r=>{let o=this.drag;if(o){if(this.dragTo(this.at(r),r.shiftKey,r.altKey),this.drag=null,o.kind==="draw"){let[a,l=a]=o.raw;(o.tool==="pen"||ks(a,l)>=4)&&(this.remember(),this.shapes.push(this.makeShape(o.tool,o.color,o.raw,this.nextId++)))}else o.moved&&this.remember(o.before);this.renderUi(),this.draw()}}),e.addEventListener("pointercancel",()=>{let r=this.drag;this.drag=null,r&&r.kind!=="draw"&&r.moved&&(this.shapes=r.before),this.changed()})}pressSelect(e){let t=this.sel(),n=t,i=t?this.handleAt(t,e):null;if(i||(n=this.hit(e),i=n?{kind:"move"}:null),!n||!i){this.selected=null,this.lastPress=null,this.renderUi();return}let r=Date.now();if(i.kind==="move"&&n.tool==="text"&&this.lastPress?.id===n.id&&r-this.lastPress.t<450){this.lastPress=null,this.editText(n);return}this.lastPress={id:n.id,t:r},this.selected=n.id,this.drag={kind:i.kind,corner:i.kind==="scale"?i.corner:0,id:n.id,start:e,orig:Ja(n),before:Ja(this.shapes),moved:!1},this.renderUi()}dragTo(e,t,n=!1){let i=this.drag;if(i.kind==="draw"){i.tool==="pen"?ks(e,i.raw[i.raw.length-1])>=1.5&&i.raw.push(e):t&&(i.tool==="line"||i.tool==="arrow")?i.raw[1]=uE(i.raw[0],e):t?i.raw[1]=hE(i.raw[0],this.snap(e,n)):i.raw[1]=this.snap(e,n);return}let r=this.shapes.find(a=>a.id===i.id);if(!r||!i.moved&&ks(e,i.start)<1)return;i.moved=!0;let o=i.orig;if(i.kind==="move")r.x=o.x+e[0]-i.start[0],r.y=o.y+e[1]-i.start[1];else if(i.kind==="rotate"){let a=o.rot+Math.atan2(e[1]-o.y,e[0]-o.x)-Math.atan2(i.start[1]-o.y,i.start[0]-o.x);t&&(a=Math.round(a/(Math.PI/12))*(Math.PI/12)),r.rot=a}else this.scaleTo(r,o,i.corner,e,t)}snap(e,t){if(!this.grid||t)return e;let n=(i,r)=>Math.max(0,Math.min(r,Math.round(i/wo)*wo));return[n(e[0],this.size[0]),n(e[1],this.size[1])]}cursorAt(e){let t=this.sel(),n=t?this.handleAt(t,e):null;if(n?.kind==="rotate")return"grab";if(n?.kind==="scale"){let i=this.frame(t).corners[n.corner],r=(Math.atan2(i[1]-t.y,i[0]-t.x)*180/Math.PI+180)%180;return["ew-resize","nwse-resize","ns-resize","nesw-resize"][Math.round(r/45)%4]}return n||this.hit(e)?"move":"default"}font(){return`600 ${fr}px ${Mo("--sans")||"sans-serif"}`}textBox(e){let t=this.ui.canvas.getContext("2d");if(!t)return[e.length*fr*.6+2*_o[0],fr+2*_o[1]];t.save(),t.font=this.font();let n=t.measureText(e).width;return t.restore(),[n+2*_o[0],fr+2*_o[1]]}openText(e){this.editing={id:null,p:e,color:this.color},this.showInput("",e,"",fr)}editText(e){this.editing={id:e.id,p:[e.x,e.y],color:e.color},this.showInput(e.text??"",[e.x,e.y],"translate(-50%, -50%)",fr*e.sx),this.draw()}showInput(e,t,n,i){let r=this.ui.text;r.value=e,Object.assign(r.style,{fontSize:`${i}px`,color:this.editing.color}),this.input={p:t,transform:n},this.placeInput(),r.hidden=!1,setTimeout(()=>{r.focus(),r.setSelectionRange(r.value.length,r.value.length)},0)}placeInput(){let e=this.input;e&&Object.assign(this.ui.text.style,{left:`${this.off[0]+e.p[0]*this.k}px`,top:`${this.off[1]+e.p[1]*this.k}px`,transformOrigin:"0 0",transform:`scale(${this.k}) ${e.transform}`})}commitText(){let e=this.editing;if(!e)return;this.editing=null,this.input=null;let t=this.ui.text.value.trim();if(this.ui.text.hidden=!0,e.id!=null){let n=this.shapes.find(i=>i.id===e.id);n&&(t!==n.text||e.color!==n.color)&&(this.remember(),t?(n.text=t,n.color=e.color,n.box=this.textBox(t)):this.shapes=this.shapes.filter(i=>i!==n))}else if(t){this.remember();let n=this.textBox(t);this.shapes.push({id:this.nextId++,tool:"text",color:e.color,pts:[],text:t,box:n,x:e.p[0]+n[0]/2,y:e.p[1]+n[1]/2,rot:0,sx:1,sy:1})}this.changed()}cancelText(){this.editing=null,this.input=null,this.ui.text.hidden=!0,this.draw()}draw(e=!0){let t=this.ui.canvas,n=t.getContext("2d");if(!n||!t.width)return;n.setTransform(1,0,0,1,0,0),this.bg&&!this.blankBg?n.drawImage(this.bg,0,0):(n.fillStyle=Mo("--s2")||"#1b1e23",n.fillRect(0,0,t.width,t.height)),n.setTransform(this.scale,0,0,this.scale,0,0),this.grid&&this.paintGrid(n);for(let o of this.shapes)o.id!==this.editing?.id&&this.paint(n,o);let i=this.drag;i?.kind==="draw"&&this.paint(n,this.makeShape(i.tool,i.color,i.raw));let r=e&&this.tool==="select"?this.sel():void 0;r&&r.id!==this.editing?.id&&this.paintSelection(n,r)}paint(e,t){if(e.save(),e.strokeStyle=e.fillStyle=t.color,e.lineWidth=rE,e.lineCap="round",e.lineJoin="round",e.shadowColor="rgba(0,0,0,.55)",e.shadowBlur=3*this.scale,t.tool==="text"&&t.text&&t.box){e.translate(t.x,t.y),e.rotate(t.rot),e.scale(t.sx,t.sy),e.font=this.font();let o=e.measureText(t.text),a=o.fontBoundingBoxAscent,l=o.fontBoundingBoxDescent;e.fillText(t.text,-t.box[0]/2+_o[0],-t.box[1]/2+_o[1]+(fr-a-l)/2+a),e.restore();return}let n=this.outline(t),[i,r=i]=n;if(e.beginPath(),e.moveTo(i[0],i[1]),t.tool==="pen"){n.length===1&&e.lineTo(i[0]+.01,i[1]);for(let o=1;o<n.length-1;o++)e.quadraticCurveTo(n[o][0],n[o][1],(n[o][0]+n[o+1][0])/2,(n[o][1]+n[o+1][1])/2);n.length>1&&e.lineTo(n[n.length-1][0],n[n.length-1][1])}else if(t.tool==="line")e.lineTo(r[0],r[1]);else if(t.tool==="arrow"){let o=Math.atan2(r[1]-i[1],r[0]-i[0]),a=Math.min(16,ks(i,r)*.4);e.lineTo(r[0],r[1]);for(let l of[-.5,.5])e.moveTo(r[0],r[1]),e.lineTo(r[0]-a*Math.cos(o+l),r[1]-a*Math.sin(o+l))}else{for(let o of n.slice(1))e.lineTo(o[0],o[1]);e.closePath()}e.stroke(),e.restore()}paintGrid(e){let[t,n]=this.size;e.save();let i=r=>(Math.round(r*this.scale)+.5)/this.scale;for(let r of[!1,!0]){e.beginPath();for(let o=0;o*wo<=t;o++)if(o%Qg===0===r){let a=i(o*wo);e.moveTo(a,0),e.lineTo(a,n)}for(let o=0;o*wo<=n;o++)if(o%Qg===0===r){let a=i(o*wo);e.moveTo(0,a),e.lineTo(t,a)}e.strokeStyle=r?"rgba(150,158,170,.42)":"rgba(150,158,170,.2)",e.lineWidth=1/this.scale,e.stroke()}e.restore()}paintSelection(e,t){let n=this.frame(t);e.save(),e.strokeStyle=Mo("--acc")||"#f29a38",e.fillStyle=Mo("--tx")||"#e6e8eb",e.lineWidth=1,e.setLineDash([4,3]),e.beginPath(),n.corners.forEach((i,r)=>r?e.lineTo(i[0],i[1]):e.moveTo(i[0],i[1])),e.closePath(),e.moveTo(n.top[0],n.top[1]),e.lineTo(n.rotate[0],n.rotate[1]),e.stroke(),e.setLineDash([]),e.lineWidth=1.5;for(let i of n.corners)e.fillRect(i[0]-4,i[1]-4,8,8),e.strokeRect(i[0]-4,i[1]-4,8,8);e.beginPath(),e.arc(n.rotate[0],n.rotate[1],5,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}renderUi(){let e=this.ui;e.tools.querySelectorAll("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.tool===this.tool))),e.palette.querySelectorAll("[data-color]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.color===this.colorName))),e.colorSwatch.style.setProperty("--c",this.color),/^#[0-9a-f]{6}$/i.test(this.color)&&(e.custom.value=this.color),e.undo.disabled=!this.history.length&&!this.editing,e.del.disabled=this.selected==null,e.blank.setAttribute("aria-pressed",String(this.blankBg)),e.grid.setAttribute("aria-pressed",String(this.grid)),e.canvas.style.cursor=this.tool==="select"?"default":this.tool==="text"?"text":"crosshair";let t=this.blankBg?"Blank canvas. The image is saved in ":this.sourceFile?`Image ${this.sourceFile}. The markup is saved as a new file in `:`Viewer image from ${Wg(this.takenAt)}. It is saved in `;e.hint.replaceChildren(t,q("code",{textContent:".soma/feedback/"}),", and its path goes into the agent\u2019s input. Scroll to zoom, drag with the right mouse button to pan, Ctrl 0 fits.")}state(){let e=(t,n=2)=>+t.toFixed(n);return{active:this.active,source:this.source,zoom:+this.zoom.toFixed(3),view:[+this.k.toFixed(3),+this.off[0].toFixed(1),+this.off[1].toFixed(1)],tool:this.tool,color:this.color,blank:this.blankBg,grid:this.grid,size:this.size,pixels:[this.ui.canvas.width,this.ui.canvas.height],shapes:this.shapes.map(t=>t.tool),items:this.shapes.map(t=>({tool:t.tool,color:t.color,text:t.text??null,x:e(t.x),y:e(t.y),rot:e(t.rot,4),sx:e(t.sx,3),sy:e(t.sy,3)})),selected:this.shapes.findIndex(t=>t.id===this.selected),editing:!!this.editing,undo:this.history.length,redo:this.future.length}}relayout(){this.active&&this.layout()}handles(){let e=this.sel();if(!e)return null;let t=this.frame(e);return{corners:t.corners,rotate:t.rotate,center:[e.x,e.y]}}pixel(e,t){let n=this.ui.canvas.getContext("2d");return n?[...n.getImageData(Math.round(e*this.scale),Math.round(t*this.scale),1,1).data]:[]}};function hE(s,e){let t=Math.max(Math.abs(e[0]-s[0]),Math.abs(e[1]-s[1]));return[s[0]+Math.sign(e[0]-s[0]||1)*t,s[1]+Math.sign(e[1]-s[1]||1)*t]}function uE(s,e){let t=Math.PI/12,n=Math.round(Math.atan2(e[1]-s[1],e[0]-s[0])/t)*t,i=ks(s,e);return[s[0]+i*Math.cos(n),s[1]+i*Math.sin(n)]}function dE(s,e,t){let n=t[0]-e[0],i=t[1]-e[1],r=n*n+i*i,o=r?Math.max(0,Math.min(1,((s[0]-e[0])*n+(s[1]-e[1])*i)/r)):0;return Math.hypot(s[0]-e[0]-o*n,s[1]-e[1]-o*i)}var pE={x:[1,0,0],y:[0,1,0],z:[0,0,1]},fE={x:1,y:-1,z:1},ex=(s,e=2)=>(Math.abs(s)<5e-4?0:s).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:Math.max(3,e),useGrouping:!1}).replace(/^-/,"\u2212"),gh=s=>(Math.abs(s)<5e-4?0:s).toFixed(3),tx=s=>`(${s.map(e=>+(Math.abs(e)<5e-7?0:e).toFixed(4)).join(", ")})`,nx=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function mE(s){let e=Math.max(s/500,1e-4),t=10**Math.floor(Math.log10(e));return[1,2,5,10].map(n=>n*t).find(n=>n>=e)??t*10}var xh=class{constructor(e,t){this.ui=e;this.deps=t;e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.axes.querySelectorAll("[data-axis]").forEach(n=>n.addEventListener("click",()=>{let i=n.dataset.axis;i==="face"?this.startPick():this.setAxis(i)})),e.range.addEventListener("input",()=>this.setShown(Number(e.range.value))),e.value.addEventListener("change",()=>this.takeInput()),e.value.addEventListener("blur",()=>this.showValue()),e.value.addEventListener("keydown",n=>{if(n.key==="Enter")n.preventDefault(),this.takeInput(),this.showValue(),e.value.select();else if(n.key==="Escape")n.preventDefault(),n.stopPropagation(),this.showValue(),e.value.blur();else if(n.key==="ArrowUp"||n.key==="ArrowDown"){n.preventDefault();let i=(n.shiftKey?10:n.altKey?.1:1)*(this.units==="in"?.1*Vt:1)*(n.key==="ArrowUp"?1:-1);this.setShown(this.shown()+i),this.showValue(),e.value.select()}}),e.flip.addEventListener("click",()=>{this.flipped=!this.flipped,this.apply()}),e.look.addEventListener("click",()=>this.deps.viewer.lookFrom(this.removedDir())),window.addEventListener("keydown",n=>{!this.picking||n.key!=="Escape"||n.target?.closest?.("#terminals, #code-view, .menu")||(n.preventDefault(),n.stopPropagation(),this.cancelPick())},!0),this.render()}active=!1;axis="x";value=0;flipped=!1;face=null;range=[0,1];picking=!1;note="";units="mm";get isActive(){return this.active}setUnits(e){e!==this.units&&(this.units=e,this.ui.unit.textContent=e,this.ui.value.title=e==="in"?"Enter a value or a calculation (1/4 + 0.1, 1-1/2, 6 mm) and press Enter. Arrow keys: 0.1 in, with Shift 1 in, with Alt 0.01 in":"Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm",this.render())}len(e){return this.units==="in"?ex(e/Vt,Ka(2)):ex(e)}setActive(e){e!==this.active&&(this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.card.hidden=!e,this.stopPick(),this.note="",e?(this.updateRange(),this.value=this.mid(),this.apply()):this.deps.viewer.setSection(null),this.render())}showPlane(e,t,n){let i=Math.hypot(t[0],t[1],t[2]);if(!(i>1e-9))return;this.stopPick();let r=t.map(o=>o/i);this.axis="face",this.flipped=!1,this.note="",this.face={normal:r,point:[...e],name:n,base:nx(r,e),drawing:!0},this.active||(this.active=!0,this.ui.button.setAttribute("aria-pressed","true"),this.ui.card.hidden=!1),this.updateRange(),this.value=this.face.base,this.apply()}get fromDrawing(){return this.active&&this.axis==="face"&&!!this.face?.drawing}refresh(){this.active&&(this.updateRange(),this.apply())}agentText(){if(!this.active)return null;if(this.axis!=="face"){let n=this.axis.toUpperCase(),i=this.removedSign()>0?">":"<";return`section view at ${n} = ${gh(this.value)} mm, ${n} ${i} ${gh(this.value)} is cut away`}let e=this.removedDir(),t=this.planePoint();return this.face.drawing?`section view as ${this.face.name}, plane through (${t.map(gh).join(", ")}) mm, the side towards ${tx(e)} is cut away`:`section view, plane through (${t.map(gh).join(", ")}) mm parallel to a face of "${this.face.name}", the side towards ${tx(e)} is cut away`}dir(){return this.axis==="face"?this.face.normal:pE[this.axis]}removedSign(){let e=this.axis==="face"?1:fE[this.axis];return this.flipped?-e:e}removedDir(){return this.dir().map(e=>e*this.removedSign())}planePoint(){let e=this.dir();if(this.axis!=="face")return e.map(n=>n*this.value);let t=this.value-this.face.base;return this.face.point.map((n,i)=>n+e[i]*t)}shown(){return this.axis==="face"?this.face.base-this.value:this.value}setShown(e){Number.isFinite(e)&&(this.value=this.axis==="face"?this.face.base-e:e,this.apply())}showValue(){this.active&&(this.ui.value.value=this.len(this.shown()))}takeInput(){let e=zg(this.ui.value.value,this.units);if(!e.ok){this.render();return}this.setShown(this.units==="in"?e.value*Vt:e.value)}updateRange(){this.range=this.deps.viewer.extent(this.dir())??[-1,1]}mid(){return(this.range[0]+this.range[1])/2}setAxis(e){if(this.stopPick(),this.note="",this.axis===e){this.render();return}this.axis=e,this.flipped=!1,this.updateRange(),this.value=this.mid(),this.apply()}startPick(){this.picking=!0,this.note="",this.deps.viewer.pickPlane(e=>this.picked(e)),this.render()}picked(e){if(!this.picking)return;if(!e||e.surface!=="PLANE"){this.note=e?"That is not a planar face. Please click a planar face.":"There is no face there. Please click a planar face.",this.deps.viewer.pickPlane(n=>this.picked(n)),this.render();return}this.picking=!1,this.note="",this.axis="face",this.flipped=!1,this.face={normal:e.normal,point:e.point,name:e.name,base:nx(e.normal,e.point)},this.updateRange();let t=this.deps.viewer.extent(e.normal,[e.partId]);this.value=t?(t[0]+t[1])/2:this.mid(),this.apply()}cancelPick(){this.stopPick(),this.note="",this.render()}stopPick(){this.picking&&(this.picking=!1,this.deps.viewer.pickPlane(null))}apply(){if(!this.active)return;let e=this.removedSign(),t=this.dir().map(n=>-e*n);this.deps.viewer.setSection({normal:t,constant:e*this.value}),this.render()}render(){let{ui:e}=this;if(e.axes.querySelectorAll("[data-axis]").forEach(l=>{let c=l.dataset.axis,h=this.picking?c==="face":c===this.axis;l.setAttribute("aria-checked",String(h)),l.classList.toggle("waiting",this.picking&&c==="face")}),!this.active)return;let t=this.axis==="face"&&!!this.face,[n,i]=t?[this.face.base-this.range[1],this.face.base-this.range[0]]:this.range,r=this.shown(),o=mE(i-n);e.range.min=String(Math.min(n,r)),e.range.max=String(Math.max(i,r)),e.range.step=String(o),e.range.value=String(r),document.activeElement!==e.value&&this.showValue(),e.label.textContent=t?"Depth":`${this.axis.toUpperCase()} =`,e.flip.disabled=e.look.disabled=this.picking,e.range.disabled=e.value.disabled=this.picking;let a;this.picking?a=this.note||"Click a planar face in the model. Escape cancels.":t&&this.face.drawing?a=`As ${this.face.name}, depth from its cutting plane.`:t?a=`Parallel to a face of \u201C${this.face.name}\u201D, depth from the face.`:a=`Cut away: ${this.axis.toUpperCase()} ${this.removedSign()>0?">":"<"} ${this.len(this.value)} ${this.units}`,e.hint.textContent=a,e.hint.classList.toggle("warn",!!this.note)}state(){return{active:this.active,axis:this.axis,value:this.value,shown:this.active?this.shown():null,flipped:this.flipped,picking:this.picking,range:this.range,face:this.face,text:this.ui.card.innerText,agent:this.agentText()}}};var Qa="ref",vh=class s{constructor(e,t){this.root=e;this.hooks=t;let n=q("button",{className:"hb",title:"Close the search (Escape)",ariaLabel:"Close the search"},it("x",13,2));n.addEventListener("click",()=>this.setSearching(!1)),this.search.append(it("search",14,1.9),this.input,this.hits,n),this.input.addEventListener("input",()=>{this.filter=this.input.value.trim().toLowerCase(),this.render()}),this.input.addEventListener("keydown",i=>{i.key==="Escape"&&(i.stopPropagation(),this.setSearching(!1))}),e.replaceChildren(this.head,this.note,this.search,this.rowsEl,this.foot),window.addEventListener("pointerup",()=>{this.painting=null}),window.addEventListener("pointercancel",()=>{this.painting=null}),this.render()}parts=[];only=null;selected=new Set;anchor=null;painting=null;open=!1;searching=!1;filter="";placeholder="";title="";expanded=new Set;comps=new Map;head=q("div",{className:"tr-hd"});note=q("div",{className:"tr-note",hidden:!0});search=q("div",{className:"tr-search",hidden:!0});input=q("input",{type:"search",placeholder:"Search part",ariaLabel:"Search part",spellcheck:!1});hits=q("span",{className:"tr-hits"});rowsEl=q("div",{className:"tr-rows",role:"tree"});foot=q("div",{className:"tr-ft",hidden:!0});setTitle(e){this.title=e,this.render()}message(e){this.placeholder=e,this.parts=[],this.render()}setComponents(e){this.comps=new Map(e.map(t=>[t.folder.replace(/^components\//,""),t])),this.render()}set(e,t){this.parts=e,this.selected=new Set(t),this.placeholder="",this.render()}select(e){this.selected=new Set(e),e.length===1&&(this.anchor=e[0]),this.render(),this.rowsEl.querySelector(".tr-row.sel")?.scrollIntoView({block:"nearest"})}limit(e){this.only=e?new Set(e):null,this.render()}get isOpen(){return this.open}setOpen(e){e!==this.open&&(this.open=e,e||this.setSearching(!1,!1),this.render(),this.hooks.resized())}names(){return this.shown().map(e=>e.name)}shown(){let e=this.parts.filter(n=>n.role!=="reference"&&(!this.only||this.only.has(n.name))),t=this.parts.filter(n=>n.role==="reference"&&(!this.only||this.only.has(n.name)));return[...s.flat(s.build("own",e)),...s.flat(s.build(Qa,t))]}setSearching(e,t=!0){this.searching=e,this.search.hidden=!e,this.head.hidden=e,e||(this.input.value="",this.filter=""),t&&this.render(),e&&this.input.focus()}render(){let e=this.parts.filter(l=>!this.only||this.only.has(l.name)),t=e.filter(l=>!this.hooks.isVisible(l.id)).length;if(this.root.classList.toggle("open",this.open),this.renderHead(e.length,t),this.renderNote(),this.rowsEl.hidden=!this.open,this.foot.hidden=!this.open||!t,!this.open)return;let n=q("button",{textContent:"Show all",title:"Show all hidden parts again"});if(n.addEventListener("click",()=>{this.hooks.showAll(),this.render()}),this.foot.replaceChildren(it("eyeoff",13,1.8),q("span",{textContent:`${t} hidden`}),n),!e.length){this.rowsEl.replaceChildren(q("div",{className:"tr-hint",textContent:this.placeholder||"No parts yet."})),this.hits.textContent="";return}let i=l=>!this.filter||l.name.toLowerCase().includes(this.filter)||(l.group??"").toLowerCase().includes(this.filter),r=s.build("own",e.filter(l=>l.role!=="reference"&&i(l))),o=s.build(Qa,e.filter(l=>l.role==="reference"&&i(l)));o.items.length&&r.items.push({group:{...o,name:"References"}});let a=this.rows(r,[]);this.hits.textContent=this.filter?`${s.ids(r).length} of ${e.length}`:"",a.length||a.push(q("div",{className:"tr-hint",textContent:"No part matches the search."})),this.rowsEl.replaceChildren(...a)}renderHead(e,t){let n=q("button",{className:"tr-toggle",title:this.open?"Collapse the structure tree (F3)":"Show the parts of the model (F3)"},q("span",{className:"chev"},it(this.open?"down":"right",13,2)),q("span",{className:"ico"},it("tree",15,1.8)),q("b",{textContent:this.title||"Model"}),!this.open&&t?q("span",{className:"n",textContent:`\xB7 ${t} hidden`}):null);n.setAttribute("aria-expanded",String(this.open)),n.addEventListener("click",()=>this.setOpen(!this.open));let i=[n];if(this.open&&e){let r=q("button",{className:"hb",title:"Search parts",ariaLabel:"Search parts"},it("search",14,1.9));r.addEventListener("click",()=>this.setSearching(!0)),i.push(q("span",{className:"sp"}),r)}this.head.replaceChildren(...i)}renderNote(){let e=[...this.comps.values()].filter(r=>r.mode==="link"),t=e.filter(r=>r.state==="outdated"),n=e.filter(r=>r.state==="missing");if(this.note.hidden=!t.length&&!n.length,this.note.hidden){this.note.replaceChildren();return}let i=[];if(t.length){let r=t.map(a=>a.name).join(", "),o=q("button",{className:"tr-upd",textContent:t.length>1?"Update all":"Update",title:"Copy the current state of the original into this model"});o.addEventListener("click",()=>this.hooks.updateComponents(null)),i.push(q("div",{className:"tr-note-row warn"},it("alert",13,2),q("span",{textContent:t.length>1?`${t.length} components out of date: ${r}`:`${r}: the original has changed`,title:t.map(a=>a.source??"").join(`
`)}),o))}for(let r of n)i.push(q("div",{className:"tr-note-row miss"},it("link",13,2),q("span",{textContent:`${r.name}: original not found`,title:`${r.message??""}
The component keeps working with its copy.`.trim()})));this.note.replaceChildren(...i)}static build(e,t){let n={key:e,name:"",items:[]};for(let i of t){let r=n,o=[];for(let a of(i.group??"").split("/").filter(Boolean)){o.push(a);let l=r.items.find(c=>"group"in c&&c.group.name===a)?.group;l||(l={key:`${r.key}/${a}`,name:a,items:[]},r.items.push({group:l})),i.component&&e!==Qa&&i.componentGroup===o.join("/")&&(l.component=i.component),r=l}r.items.push({part:i})}return n}static flat(e){return e.items.flatMap(t=>"part"in t?[t.part]:s.flat(t.group))}static ids(e){return s.flat(e).map(t=>t.id)}rows(e,t){let n=[];return e.items.forEach((i,r)=>{let o=r===e.items.length-1;if("part"in i){n.push(this.row(i.part,t,o));return}let a=i.group,l=!!this.filter||this.expanded.has(a.key);n.push(this.groupRow(a,t,o,l)),l&&n.push(...this.rows(a,[...t,!o]))}),n}static branches(e,t,n){let i=q("span",{className:"br"});for(let r of e)i.append(q("i",{className:r?"v":""}));return i.append(q("i",{className:t?"l":"t"})),n&&i.append(q("i",{className:"h"})),i}groupRow(e,t,n,i){let r=s.ids(e),o=r.some(g=>this.hooks.isVisible(g)),a=r.filter(g=>this.hooks.isGhost(g)).length,l=()=>{i?this.expanded.delete(e.key):this.expanded.add(e.key),this.render()},c=!i&&r.some(g=>this.selected.has(g)),h=q("button",{className:"chev",title:i?"Collapse group":"Expand group",ariaLabel:`${i?"Collapse":"Expand"} group ${e.name}`},it(i?"down":"right",12,2));h.setAttribute("aria-expanded",String(i)),h.addEventListener("click",l);let u=q("button",{className:"nm",textContent:e.name,title:i?"Collapse group":"Expand group"});u.addEventListener("click",l);let d=e.component?this.comps.get(e.component)??null:null,p=q("div",{className:"tr-row gr"+(o?"":" off")+(c?" sel":"")},s.branches(t,n,!1),h,this.eyeButton(`group ${e.name}`,e.key,o,g=>this.hooks.setVisible(r,!g)),this.ghostButton(`group ${e.name}`,e.key,a===r.length,a>0&&a<r.length,g=>this.hooks.setGhost(r,g)),u,e.component?this.componentChip(e.component,d):null,q("span",{className:"cnt",textContent:String(r.length)}));return p.setAttribute("role","treeitem"),p.dataset.group=e.key,e.component&&(p.dataset.component=e.component),p.addEventListener("contextmenu",g=>{g.preventDefault(),this.hooks.groupContext(r,e.name,g.clientX,g.clientY,d)}),p}row(e,t,n){let i=this.hooks.isVisible(e.id),r=this.hooks.isGhost(e.id),o=q("button",{className:"nm",textContent:e.name,title:`${e.name}: select and show the code location. Ctrl adds or removes, Shift selects a range. Right-click for more.`});o.addEventListener("click",l=>this.clickName(e.id,l));let a=q("div",{className:"tr-row"+(this.selected.has(e.id)?" sel":"")+(i?"":" off")},s.branches(t,n,!0),this.eyeButton(e.name,e.id,i,l=>this.hooks.setVisible([e.id],!l)),this.ghostButton(e.name,e.id,r,!1,l=>this.hooks.setGhost([e.id],l)),o);return a.setAttribute("role","treeitem"),a.dataset.id=e.id,a.addEventListener("contextmenu",l=>{l.preventDefault(),this.hooks.context(e.id,l.clientX,l.clientY)}),a}componentChip(e,t){let n=t?.mode==="link",i=t?.state??"copy",r=t?{copy:"Independent copy of another model",current:"Linked to another model, up to date",outdated:"Linked, the original has changed: click to update",missing:"Linked, the original is not found"}[i]+(t.source?`
${t.source}`:"")+(t.changed?`
Changed in this model`:""):`Component (${e})`,o=q("button",{className:`tr-comp ${i}`,title:r,ariaLabel:r},it(n?"link":"copy",12,2),i==="outdated"?q("span",{textContent:"Update"}):null);return o.tabIndex=i==="outdated"?0:-1,o.addEventListener("click",a=>{a.stopPropagation(),i==="outdated"&&t&&this.hooks.updateComponents(t.name)}),o}clickName(e,t){if(t.shiftKey&&this.anchor){let n=[...this.rowsEl.querySelectorAll(".tr-row[data-id]")].map(o=>o.dataset.id),i=n.indexOf(this.anchor),r=n.indexOf(e);if(i>=0&&r>=0){this.hooks.select({how:"range",id:e,ids:n.slice(Math.min(i,r),Math.max(i,r)+1)});return}}this.anchor=e,this.hooks.select({how:t.ctrlKey||t.metaKey?"toggle":"replace",id:e})}paintable(e,t,n,i,r){return e.dataset.paint=t,e.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),this.painting={kind:t,on:!i,done:new Set([n])},r(!i),this.render())}),e.addEventListener("pointerover",o=>{let a=this.painting;!a||a.kind!==t||a.done.has(n)||!(o.buttons&1)||(a.done.add(n),i!==a.on&&(r(a.on),this.render()))}),e.addEventListener("click",o=>{o.detail===0&&(r(!i),this.render())}),e}eyeButton(e,t,n,i){let r=q("button",{className:"tg eye"+(n?"":" on"),title:n?"Hide (drag across eyes: several)":"Show (drag across eyes: several)"},it(n?"eye":"eyeoff",14,1.8));return r.setAttribute("aria-label",`${n?"Hide":"Show"} ${e}`),this.paintable(r,"eye",t,!n,i)}ghostButton(e,t,n,i,r){let o=q("button",{className:"tg gh"+(n?" on":i?" partly":""),title:n?"Not transparent":"Make transparent"},it("ghost",14,1.8));return o.setAttribute("aria-label",`${n?"Make opaque":"Make transparent"}: ${e}`),o.setAttribute("aria-pressed",String(n)),this.paintable(o,"gh",t,n,r)}expandAll(){let e=t=>t.items.forEach(n=>{"group"in n&&(this.expanded.add(n.group.key),e(n.group))});e(s.build("own",this.parts.filter(t=>t.role!=="reference"))),e(s.build(Qa,this.parts.filter(t=>t.role==="reference"))),this.expanded.add(Qa),this.render()}state(){return{open:this.open,searching:this.searching,title:this.title,names:this.names(),head:this.head.textContent,note:this.note.hidden?"":this.note.textContent,hits:this.hits.textContent,foot:this.foot.hidden?"":this.foot.textContent,rows:[...this.rowsEl.querySelectorAll(".tr-row")].map(e=>({name:e.querySelector(".nm")?.textContent??"",group:e.classList.contains("gr"),depth:e.querySelectorAll(".br i").length-(e.classList.contains("gr")?1:2),hidden:e.classList.contains("off"),ghost:!!e.querySelector(".gh.on"),partly:!!e.querySelector(".gh.partly"),sel:e.classList.contains("sel"),count:e.querySelector(".cnt")?.textContent??null,component:e.dataset.component??null,compState:e.querySelector(".tr-comp")?.classList[1]??null}))}}};var ix={type:"change"},ip={type:"start"},rx={type:"end"},yh=new In,sx=new on,gE=Math.cos(70*kn.DEG2RAD),sn=new A,Un=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},np=1e-6,bh=class extends Ba{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nn.ROTATE,MIDDLE:Nn.DOLLY,RIGHT:Nn.PAN},this.touches={ONE:Is.ROTATE,TWO:Is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ft,this._lastTargetPosition=new A,this._quat=new Ft().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new A,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new A,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vE.bind(this),this._onPointerDown=xE.bind(this),this._onPointerUp=yE.bind(this),this._onContextMenu=TE.bind(this),this._onMouseWheel=wE.bind(this),this._onKeyDown=ME.bind(this),this._onTouchStart=EE.bind(this),this._onTouchMove=SE.bind(this),this._onMouseDown=bE.bind(this),this._onMouseMove=_E.bind(this),this._interceptControlDown=AE.bind(this),this._interceptControlUp=RE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ix),this.update(),this.state=Rt.NONE}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(yh.origin.copy(this.object.position),yh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yh.direction))<gE?this.object.lookAt(this.target):(sx.setFromNormalAndCoplanarPoint(this.object.up,this.target),yh.intersectPlane(sx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>np||8*(1-this._lastQuaternion.dot(this.object.quaternion))>np||this._lastTargetPosition.distanceToSquared(this.target)>np?(this.dispatchEvent(ix),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;sn.copy(i).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function xE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function vE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function yE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rx),this.state=Rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Rt.DOLLY;break;case Nn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}break;case Nn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(ip)}function _E(s){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function wE(s){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(s.preventDefault(),this.dispatchEvent(ip),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(rx))}function ME(s){this.enabled!==!1&&this._handleKeyDown(s)}function EE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Rt.TOUCH_ROTATE;break;case Is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case Is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Rt.TOUCH_DOLLY_PAN;break;case Is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(ip)}function SE(s){switch(this._trackPointer(s),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Rt.NONE}}function TE(s){this.enabled!==!1&&s.preventDefault()}function AE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function RE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sp(s,e){if(e===ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ho||e===Wa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ho)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Os=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new up(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Sp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=as.extractUrlBase(e);o=as.resolveURL(c,this.path)}else o=as.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new so(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hx){try{o[lt.KHR_BINARY_GLTF]=new Tp(e)}catch(u){i&&i(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new cp;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ap(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Rp;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Cp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function CE(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lp=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ka(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},cp=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(i)}},hp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wp=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Mp=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ep=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Sp=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let x=new Re,m=new A,f=new Ft,y=new A(1,1,1),b=new Ma(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(m,f,y));for(let v in l)if(v==="_COLOR_0"){let _=l[v];b.instanceColor=new Ts(_.array,_.itemSize,_.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Lt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},hx="glTF",el=12,ox={JSON:1313821514,BIN:5130562},Tp=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-el,r=new DataView(e,el),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ox.JSON){let c=new Uint8Array(e,el+o,a);this.content=n.decode(c)}else if(l===ox.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ap=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ip[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ip[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=So[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,hn,d)})})}},Rp=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cp=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},_h=class extends ss{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,y=1-m,b=f-d+u;for(let v=0;v!==a;v++){let _=o[x+v+a],E=o[x+v+l]*h,S=o[g+v+a],T=o[g+v]*h;r[v]=y*_+b*E+m*S+f*T}return r}},PE=new Ft,Pp=class extends _h{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return PE.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},So={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ax={9728:Qt,9729:cn,9984:ro,9985:Ls,9986:hs,9987:Xn},lx={33071:ei,33648:Ms,10497:Si},rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ip={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IE={CUBICSPLINE:void 0,LINEAR:Qi,STEP:Ji},op={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function LE(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yn})),s.DefaultMaterial}function mr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function DE(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function NE(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kE(s){let e,t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ap(t.attributes):e=s.indices+":"+ap(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ap(s.targets[n]);return e}function ap(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Lp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UE(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var OE=new Re,Dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ia(this.options.manager):this.textureLoader=new Oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return mr(r,a,i),Oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(as.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=rp[i.type],a=So[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new et(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=rp[i.type],c=So[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,b=t.cache.get(y);b||(x=new c(a,f*p,i.count*p/h),b=new Ss(x,p/h),t.cache.add(y,b)),m=new bn(b,l,d%p/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new et(x,l,g);if(i.sparse!==void 0){let f=rp.SCALAR,y=So[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,_=new y(o[1],b,i.sparse.count*f),E=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,T=_.length;S<T;S++){let w=_[S];if(m.setX(w,E[S*l]),l>=2&&m.setY(w,E[S*l+1]),l>=3&&m.setZ(w,E[S*l+2]),l>=4&&m.setW(w,E[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=ax[d.magFilter]||cn,h.minFilter=ax[d.minFilter]||Xn,h.wrapS=lx[d.wrapS]||Si,h.wrapT=lx[d.wrapT]||Si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==cn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new jt(x);m.needsUpdate=!0,d(m)}),t.load(as.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Oi(u,o),u.userData.mimeType=o.mimeType||UE(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pi,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wn,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],hn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ot)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kt);let h=r.alphaMode||op.OPAQUE;if(h===op.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===op.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Wt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==Wt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&mr(i,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return cx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=kE(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=cx(new At,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?LE(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],f,y=c[p];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new ba(x,y):new xt(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?f.geometry=sp(f.geometry,Wa):m.mode===si.TRIANGLE_FAN&&(f.geometry=sp(f.geometry,ho));else if(m.mode===si.LINES)f=new ts(x,y);else if(m.mode===si.LINE_STRIP)f=new es(x,y);else if(m.mode===si.LINE_LOOP)f=new Ea(x,y);else if(m.mode===si.POINTS)f=new ns(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&NE(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Oi(f,r),m.extensions&&mr(i,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&mr(i,u[0],r),u[0];let d=new Bt;r.extensions&&mr(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(kn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Re;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wa(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let b=0,v=d.length;b<v;b++){let _=d[b],E=p[b],S=g[b],T=x[b],w=m[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,E,S,T,w);if(M)for(let C=0;C<M.length;C++)f.push(M[C])}let y=new Pa(r,void 0,f);return Oi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,OE)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new eo:c.length>1?h=new Bt:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Oi(h,r),r.extensions&&mr(n,h,r),r.matrix!==void 0){let u=new Re;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Bt;n.name&&(r.name=i.createUniqueName(n.name)),Oi(r,n),n.extensions&&mr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Sn||d instanceof jt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Us[r.path]===Us.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Us[r.path]){case Us.weights:c=Ii;break;case Us.rotation:c=ti;break;case Us.translation:case Us.scale:c=Li;break;default:switch(n.itemSize){case 1:c=Ii;break;case 2:case 3:default:c=Li;break}break}let h=i.interpolation!==void 0?IE[i.interpolation]:Qi,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Us[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ti?Pp:_h;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BE(s,e,t){let n=e.attributes,i=new tt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Lp(So[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Lp(So[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Zt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function cx(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ip[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Oi(s,e),BE(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?DE(s,e.targets,t):s})}ve.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new me(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};An.line={uniforms:qa.merge([ve.common,ve.fog,ve.line]),vertexShader:`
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
		`};var ds=class extends Gn{constructor(e){super({type:"LineMaterial",uniforms:qa.clone(An.line.uniforms),vertexShader:An.line.vertexShader,fragmentShader:An.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ux=new tt,wh=new A,Bs=class extends Ua{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new It(e,3)),this.setAttribute("uv",new It(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Cs(t,6,1);return this.setAttribute("instanceStart",new bn(n,3,0)),this.setAttribute("instanceEnd",new bn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Cs(t,6,1);return this.setAttribute("instanceColorStart",new bn(n,3,0)),this.setAttribute("instanceColorEnd",new bn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ra(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ux.setFromBufferAttribute(t),this.boundingBox.union(ux))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)wh.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wh)),wh.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(wh));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var Np=new rt,dx=new A,px=new A,dn=new rt,pn=new rt,Bi=new rt,kp=new A,Up=new Re,fn=new un,fx=new A,Mh=new tt,Eh=new Zt,Fi=new rt,Hi,gr;function mx(s,e,t){return Fi.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),Fi.multiplyScalar(1/Fi.w),Fi.x=gr/t.width,Fi.y=gr/t.height,Fi.applyMatrix4(s.projectionMatrixInverse),Fi.multiplyScalar(1/Fi.w),Math.abs(Math.max(Fi.x,Fi.y))}function FE(s,e){let t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){fn.start.fromBufferAttribute(i,a),fn.end.fromBufferAttribute(r,a),fn.applyMatrix4(t);let c=new A,h=new A;Hi.distanceSqToSegment(fn.start,fn.end,h,c),h.distanceTo(c)<gr*.5&&e.push({point:h,pointOnLine:c,distance:Hi.origin.distanceTo(h),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function HE(s,e,t){let n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-e.near;Hi.at(1,Bi),Bi.w=1,Bi.applyMatrix4(e.matrixWorldInverse),Bi.applyMatrix4(n),Bi.multiplyScalar(1/Bi.w),Bi.x*=r.x/2,Bi.y*=r.y/2,Bi.z=0,kp.copy(Bi),Up.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,p=h;d<p;d++){if(dn.fromBufferAttribute(l,d),pn.fromBufferAttribute(c,d),dn.w=1,pn.w=1,dn.applyMatrix4(Up),pn.applyMatrix4(Up),dn.z>u&&pn.z>u)continue;if(dn.z>u){let b=dn.z-pn.z,v=(dn.z-u)/b;dn.lerp(pn,v)}else if(pn.z>u){let b=pn.z-dn.z,v=(pn.z-u)/b;pn.lerp(dn,v)}dn.applyMatrix4(n),pn.applyMatrix4(n),dn.multiplyScalar(1/dn.w),pn.multiplyScalar(1/pn.w),dn.x*=r.x/2,dn.y*=r.y/2,pn.x*=r.x/2,pn.y*=r.y/2,fn.start.copy(dn),fn.start.z=0,fn.end.copy(pn),fn.end.z=0;let x=fn.closestPointToPointParameter(kp,!0);fn.at(x,fx);let m=kn.lerp(dn.z,pn.z,x),f=m>=-1&&m<=1,y=kp.distanceTo(fx)<gr*.5;if(f&&y){fn.start.fromBufferAttribute(l,d),fn.end.fromBufferAttribute(c,d),fn.start.applyMatrix4(o),fn.end.applyMatrix4(o);let b=new A,v=new A;Hi.distanceSqToSegment(fn.start,fn.end,v,b),t.push({point:v,pointOnLine:b,distance:Hi.origin.distanceTo(v),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}var To=class extends xt{constructor(e=new Bs,t=new ds({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,l=t.count;o<l;o++,a+=2)dx.fromBufferAttribute(t,o),px.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+dx.distanceTo(px);let r=new Cs(i,2,1);return e.setAttribute("instanceDistanceStart",new bn(r,1,0)),e.setAttribute("instanceDistanceEnd",new bn(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Hi=e.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;gr=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Eh.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=gr*.5;else{let u=Math.max(i.near,Eh.distanceToPoint(Hi.origin));c=mx(i,u,l.resolution)}if(Eh.radius+=c,Hi.intersectsSphere(Eh)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Mh.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=gr*.5;else{let u=Math.max(i.near,Mh.distanceToPoint(Hi.origin));h=mx(i,u,l.resolution)}Mh.expandByScalar(h),Hi.intersectsBox(Mh)!==!1&&(n?FE(this,t):HE(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Np),this.material.uniforms.resolution.value.set(Np.z,Np.w))}};var Ao=Math.pow(2,-24),tl=Symbol("SKIP_GENERATION"),Sh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[tl]:!1};function Dt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function nl(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Op(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Th(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}function pt(s,e){return e[s+15]===65535}function bt(s,e){return e[s+6]}function Ct(s,e){return e[s+14]}function vt(s){return s+8}function yt(s,e){let t=e[s+6];return s+t*8}function Ro(s,e){return e[s+7]}function Ah(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0,f=s.offset||0;for(let y=(e-f)*6,b=(e+t-f)*6;y<b;y+=6){let v=s[y+0],_=s[y+1],E=v-_,S=v+_;E<r&&(r=E),S>l&&(l=S),v<u&&(u=v),v>g&&(g=v);let T=s[y+2],w=s[y+3],M=T-w,C=T+w;M<o&&(o=M),C>c&&(c=C),T<d&&(d=T),T>x&&(x=T);let L=s[y+4],N=s[y+5],k=L-N,U=L+N;k<a&&(a=k),U>h&&(h=U),L<p&&(p=L),L>m&&(m=L)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=u,i[1]=d,i[2]=p,i[3]=g,i[4]=x,i[5]=m}var Vi=8,Fp=8,Bp=new Int32Array(Vi),zi=new Float32Array(Vi*6),Co=new Float32Array(Vi*6),yi=new Float32Array(6),Rh=new Float32Array(6),Fs=new Int32Array(Fp),xx=new Float32Array(Fp*6);function GE(s,e,t,n){for(let i=0;i<3;i++){let r=e[s+2*i],o=e[s+2*i+1],a=r-o,l=r+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function vx(s,e){let t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function yx(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=nl(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=nl(s),o!==-1&&(a=WE(t,n,i,o));else if(r===2){let l=Th(s),c=1.25*i,h=t.offset||0,u=(n-h)*6,d=(n+i-h)*6;for(let p=0;p<3;p++){let g=e[p],f=(e[p+3]-g)/Vi;if(i<Fp){for(let y=0;y<i;y++){let b=u+y*6,v=t[b+2*p],_=y;for(;_>0&&t[Fs[_-1]+2*p]>v;)Fs[_]=Fs[_-1],_--;Fs[_]=b}for(let y=0;y<3;y++)yi[y]=1/0,yi[y+3]=-1/0,Rh[y]=1/0,Rh[y+3]=-1/0;for(let y=i-1;y>=0;y--)Op(Fs[y],t,Rh),xx.set(Rh,y*6);for(let y=0;y<i-1;y++){Op(Fs[y],t,yi);let b=t[Fs[y+1]+2*p];if(t[Fs[y]+2*p]===b)continue;let v=y+1,_=i-v,E=Th(yi)/l,S=vx(xx,v*6)/l,T=1+1.25*(E*v+S*_);T<c&&(o=p,c=T,a=b)}}else{for(let v=0;v<Vi;v++){Bp[v]=0;for(let _=0;_<3;_++)zi[v*6+_]=1/0,zi[v*6+_+3]=-1/0}for(let v=u;v<d;v+=6){let S=~~((t[v+2*p]-g)/f);S>=Vi&&(S=Vi-1),Bp[S]++,GE(v,t,zi,S*6)}let y=(Vi-1)*6;for(let v=0;v<6;v++)Co[y+v]=zi[y+v];for(let v=Vi-2;v>=0;v--){let _=v*6,E=_+6;for(let S=0;S<3;S++)Co[_+S]=Math.min(zi[_+S],Co[E+S]),Co[_+S+3]=Math.max(zi[_+S+3],Co[E+S+3])}let b=0;for(let v=0;v<Vi-1;v++){let _=v*6,E=Bp[v];if(E!==0)for(let C=0;C<3;C++)b===0?(yi[C]=zi[_+C],yi[C+3]=zi[_+C+3]):(yi[C]=Math.min(yi[C],zi[_+C]),yi[C+3]=Math.max(yi[C+3],zi[_+C+3]));b+=E;let S=0,T=0;b!==0&&(S=Th(yi)/l);let w=i-b;w!==0&&(T=vx(Co,_+6)/l);let M=1+1.25*(S*b+T*w);M<c&&(o=p,c=M,a=g+f+v*f)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function WE(s,e,t,n){let i=0,r=s.offset;for(let o=e,a=e+t;o<a;o++)i+=s[(o-r)*6+n*2];return i/t}function bx(s,e,t,n,i,r){let o=n,a=n+i-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let d=s[o*e+u];s[o*e+u]=s[a*e+u],s[a*e+u]=d}for(let u=0;u<6;u++){let d=o-h,p=a-h,g=t[d*6+u];t[d*6+u]=t[p*6+u],t[p*6+u]=g}o++,a--}else return o}}var XE=Math.pow(2,32),Po=new Float32Array(6),Ch=new Float32Array(6);function qE(s,e,t,n,i,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=i,p=s.primitiveBuffer,g=s.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,m=new x(32*Math.max(1,2*Math.ceil(n)-1)),f=new Float32Array(m),y=new Uint32Array(m),b=new Uint16Array(m),v=0,_=!1;return Ah(e,t,n,Po,Ch),T(t,n,0),m.slice(0,v*32);function E(w){u&&u((w-r.offset)/r.count)}function S(w,M,C){let L=w*2;y[w+6]=M,b[L+14]=C,b[L+15]=65535,E(M+C)}function T(w,M,C){let L=v++,N=L*8;f.set(Po,N),!_&&C>=o&&(_=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let k=M>c;if(M<=l&&!k||C>=o){S(N,w,M);return}let U=yx(Po,Ch,e,w,M,h),F=U.axis===-1?-1:bx(p,g,e,w,M,U);if(U.axis===-1||F===w||F===w+M){if(!k){S(N,w,M);return}U.axis=Math.max(0,nl(Po)),F=w+Math.max(1,Math.floor(M/2))}y[N+7]=U.axis;let ee=F-w;Ah(e,w,ee,Po,Ch),T(w,ee,C+1);let X=v-L;if(X>XE)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[N+6]=X;let Q=M-ee;Ah(e,F,Q,Po,Ch),T(F,Q,C+1)}}function _x(s,e){let t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=t.map(a=>qE(s,o,a.offset,a.count,e,r))}var Hs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Hp=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ct=new Hp;var zs,Lo,Io=[],Ph=new Hs(()=>new tt);function wx(s,e,t,n,i,r){zs=Ph.getPrimitive(),Lo=Ph.getPrimitive(),Io.push(zs,Lo),ct.setBuffer(s._roots[e]);let o=zp(0,s.geometry,t,n,i,r);ct.clearBuffer(),Ph.releasePrimitive(zs),Ph.releasePrimitive(Lo),Io.pop(),Io.pop();let a=Io.length;return a>0&&(Lo=Io[a-1],zs=Io[a-2]),o}function zp(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ct,h=s*2;if(pt(h,l)){let d=bt(s,c),p=Ct(h,l);return Dt(s,a,zs),n(d,p,!1,o,r+s/8,zs)}else{let M=function(L){let{uint16Array:N,uint32Array:k}=ct,U=L*2;for(;!pt(U,N);)L=vt(L),U=L*2;return bt(L,k)},C=function(L){let{uint16Array:N,uint32Array:k}=ct,U=L*2;for(;!pt(U,N);)L=yt(L,k),U=L*2;return bt(L,k)+Ct(U,N)},d=vt(s),p=yt(s,c),g=d,x=p,m,f,y,b;if(i&&(y=zs,b=Lo,Dt(g,a,y),Dt(x,a,b),m=i(y),f=i(b),f<m)){g=p,x=d;let L=m;m=f,f=L,y=b}y||(y=zs,Dt(g,a,y));let v=pt(g*2,l),_=t(y,v,m,o+1,r+g/8),E;if(_===2){let L=M(g),k=C(g)-L;E=n(L,k,!0,o+1,r+g/8,y)}else E=_&&zp(g,e,t,n,i,r,o+1);if(E)return!0;b=Lo,Dt(x,a,b);let S=pt(x*2,l),T=t(b,S,f,o+1,r+x/8),w;if(T===2){let L=M(x),k=C(x)-L;w=n(L,k,!0,o+1,r+x/8,b)}else w=T&&zp(x,e,t,n,i,r,o+1);return!!w}}var il=new ct.constructor,Ih=new ct.constructor,Vs=new Hs(()=>new tt),Do=new tt,No=new tt,Gp=new tt,Wp=new tt,Xp=!1;function Mx(s,e,t,n){if(Xp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xp=!0;let i=s._roots,r=e._roots,o,a=0,l=0,c=new Re().copy(t).invert();for(let h=0,u=i.length;h<u;h++){il.setBuffer(i[h]),l=0;let d=Vs.getPrimitive();Dt(0,il.float32Array,d),d.applyMatrix4(c);for(let p=0,g=r.length;p<g&&(Ih.setBuffer(r[p]),o=bi(0,0,t,c,n,a,l,0,0,d),Ih.clearBuffer(),l+=r[p].byteLength/32,!o);p++);if(Vs.releasePrimitive(d),il.clearBuffer(),a+=i[h].byteLength/32,o)break}return Xp=!1,o}function bi(s,e,t,n,i,r=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Ih,d=il):(u=il,d=Ih);let p=u.float32Array,g=u.uint32Array,x=u.uint16Array,m=d.float32Array,f=d.uint32Array,y=d.uint16Array,b=s*2,v=e*2,_=pt(b,x),E=pt(v,y),S=!1;if(E&&_)h?S=i(bt(e,f),Ct(e*2,y),bt(s,g),Ct(s*2,x),l,o+e/8,a,r+s/8):S=i(bt(s,g),Ct(s*2,x),bt(e,f),Ct(e*2,y),a,r+s/8,l,o+e/8);else if(E){let T=Vs.getPrimitive();Dt(e,m,T),T.applyMatrix4(t);let w=vt(s),M=yt(s,g);Dt(w,p,Do),Dt(M,p,No);let C=T.intersectsBox(Do),L=T.intersectsBox(No);S=C&&bi(e,w,n,t,i,o,r,l,a+1,T,!h)||L&&bi(e,M,n,t,i,o,r,l,a+1,T,!h),Vs.releasePrimitive(T)}else{let T=vt(e),w=yt(e,f);Dt(T,m,Gp),Dt(w,m,Wp);let M=c.intersectsBox(Gp),C=c.intersectsBox(Wp);if(M&&C)S=bi(s,T,t,n,i,r,o,a,l+1,c,h)||bi(s,w,t,n,i,r,o,a,l+1,c,h);else if(M)if(_)S=bi(s,T,t,n,i,r,o,a,l+1,c,h);else{let L=Vs.getPrimitive();L.copy(Gp).applyMatrix4(t);let N=vt(s),k=yt(s,g);Dt(N,p,Do),Dt(k,p,No);let U=L.intersectsBox(Do),F=L.intersectsBox(No);S=U&&bi(T,N,n,t,i,o,r,l,a+1,L,!h)||F&&bi(T,k,n,t,i,o,r,l,a+1,L,!h),Vs.releasePrimitive(L)}else if(C)if(_)S=bi(s,w,t,n,i,r,o,a,l+1,c,h);else{let L=Vs.getPrimitive();L.copy(Wp).applyMatrix4(t);let N=vt(s),k=yt(s,g);Dt(N,p,Do),Dt(k,p,No);let U=L.intersectsBox(Do),F=L.intersectsBox(No);S=U&&bi(w,N,n,t,i,o,r,l,a+1,L,!h)||F&&bi(w,k,n,t,i,o,r,l,a+1,L,!h),Vs.releasePrimitive(L)}}return S}var Lh=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!pt(o,t);)r=vt(r),o=r*2;return bt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!pt(o,t);)r=yt(r,e),o=r*2;return bt(r,e)+Ct(o,t)};let i=(r,o,a)=>{let l=o*2,c=pt(l,t);if(!r(a,c,o)&&!c){let u=vt(o),d=yt(o,e);i(r,u,a+1),i(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return r(o,a,new Float32Array(s,l*4,6),h,u)}else{let c=Ro(l,e);return r(o,a,new Float32Array(s,l*4,6),c)}})}}};var Ex=new tt,ko=new Float32Array(6),Dh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Sh,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),_x(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,d=e+t;u<d;u++){this.writePrimitiveBounds(u,ko,0);let[p,g,x,m,f,y]=ko;p<r&&(r=p),m>l&&(l=m),g<o&&(o=g),f>c&&(c=f),x<a&&(a=x),y>h&&(h=y)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,ko,0);let[a,l,c,h,u,d]=ko,p=(a+h)/2,g=(l+u)/2,x=(c+d)/2,m=(h-a)/2,f=(u-l)/2,y=(d-c)/2,b=(r-i)*6;n[b+0]=p,n[b+1]=m+(Math.abs(p)+m)*Ao,n[b+2]=g,n[b+3]=f+(Math.abs(g)+f)*Ao,n[b+4]=x,n[b+5]=y+(Math.abs(x)+y)*Ao}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,i=t.length;n<i;n++)t[n]+=e;else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;pt(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){Lh.setBVH(this,t),Lh.traverse(e),Lh.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(pt(u,o)){let p=bt(h,r),g=Ct(u,o);this.writePrimitiveRangeBounds(p,g,ko,0),a.set(ko,h)}else{let p=vt(h),g=yt(h,r);for(let x=0;x<3;x++){let m=a[p+x],f=a[p+x+3],y=a[g+x],b=a[g+x+3];a[h+x]=m<y?m:y,a[h+x+3]=f>b?f:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Dt(0,new Float32Array(n),Ex),e.union(Ex)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(i&&r){let u=i;i=(d,p,g,x,m)=>u(d,p,g,x,m)?!0:a(d,p,this,r,g,x,o)}else i||(r?i=(u,d,p,g)=>a(u,d,this,r,p,g,o):i=(u,d,p)=>p);let l=!1,c=0,h=this._roots;for(let u=0,d=h.length;u<d;u++){let p=h[u];if(l=wx(this,u,n,i,t,c),l)break;c+=p.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return Mx(this,e,t,i)}};function Sx(){return typeof SharedArrayBuffer<"u"}function qp(s){return s.index?s.index.count:s.attributes.position.count}function Gs(s){return qp(s)/3}function YE(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function Tx(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=YE(t,n);s.setIndex(new et(i,1));for(let r=0;r<t;r++)i[r]=r}}function KE(s,e,t){let n=qp(s)/t,i=e||s.drawRange,r=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function jE(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function $p(s,e,t){let n=KE(s,e,t),i=jE(s,t);if(!i.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=qp(s)/t,c=[];for(let d of i){let{offset:p,count:g}=d,x=p,m=isFinite(g)?g:l-p,f=p+m;x<a&&f>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,f),isStart:!1}))}c.sort((d,p)=>d.pos!==p.pos?d.pos-p.pos:d.type==="end"?-1:1);let h=0,u=null;for(let d of c){let p=d.pos;h!==0&&p!==u&&r.push({offset:u,count:p-u}),h+=d.isStart?1:-1,u=p}return r}function ZE(s,e){let t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,h)=>c+h.count,0),r=n?4:2,o=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<s.length;c++){let{offset:h,count:u}=s[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}var Nh=class extends Dh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!Sx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Sh,...t},t[tl]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=$p(t,e.range,n),r=ZE(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else Tx(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new tt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:$p(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Yn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};Yn.prototype.setFromBox=(function(){let s=new A;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*h+r.z*(1-h);let u=t.dot(s);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var JE=(function(){let s=new A,e=new A,t=new A;return function(i,r,o){let a=i.start,l=s,c=r.start,h=e;t.subVectors(a,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let u=t.dot(h),d=h.dot(l),p=h.dot(h),g=t.dot(l),m=l.dot(l)*p-d*d,f,y;m!==0?f=(u*d-g*p)/m:f=0,y=(u+f*d)/p,o.x=f,o.y=y}})(),sl=(function(){let s=new me,e=new A,t=new A;return function(i,r,o,a){JE(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let u;c<0?u=r.start:u=r.end;let d=e,p=t;if(i.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),d.distanceToSquared(u)<=p.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(p);return}}}})(),Ax=(function(){let s=new A,e=new A,t=new on,n=new un;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let f=x.projectPoint(l,e);if(o.containsPoint(f))return!0}return!1}})();var QE=["x","y","z"],ps=1e-15,Rx=ps*ps;function ri(s){return Math.abs(s)<ps}var mn=class extends an{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new A),this.satBounds=new Array(4).fill().map(()=>new Yn),this.points=[this.a,this.b,this.c],this.plane=new on,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new un,this.needsUpdate=!0}intersectsSphere(e){return Ax(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,i);let u=r[2],d=o[2];u.subVectors(t,n),d.setFromPoints(u,i);let p=r[3],g=o[3];p.subVectors(n,e),g.setFromPoints(p,i);let x=c.length(),m=u.length(),f=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ps?m<ps||f<ps?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<ps?f<ps?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):f<ps&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};mn.prototype.closestPointToSegment=(function(){let s=new A,e=new A,t=new un;return function(i,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,h,u=1/0,d=this.plane.distanceToPoint(a),p=this.plane.distanceToPoint(l);if(d*p<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let g=0;g<3;g++){let x=(g+1)%3;t.start.copy(c[g]),t.end.copy(c[x]),sl(t,i,s,e),h=s.distanceToSquared(e),h<u&&(u=h,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),h=a.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(l,s),h=l.distanceToSquared(s),h<u&&(u=h,r&&r.copy(s),o&&o.copy(l)),Math.sqrt(u)}})();mn.prototype.intersectsTriangle=(function(){let s=new mn,e=new Yn,t=new Yn,n=new A,i=new A,r=new A,o=new A,a=new un,l=new un,c=new A,h=new me,u=new me;function d(b,v,_,E){let S=n;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?S.copy(b.plane.normal):S.copy(v.plane.normal);let T=b.satBounds,w=b.satAxes;for(let L=1;L<4;L++){let N=T[L],k=w[L];if(e.setFromPoints(k,v.points),N.isSeparated(e)||(o.copy(S).cross(k),e.setFromPoints(o,b.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}let M=v.satBounds,C=v.satAxes;for(let L=1;L<4;L++){let N=M[L],k=C[L];if(e.setFromPoints(k,b.points),N.isSeparated(e)||(o.crossVectors(S,k),e.setFromPoints(o,b.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}return _&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),_.start.set(0,0,0),_.end.set(0,0,0)),!0}function p(b,v,_,E,S,T,w,M,C,L,N){let k=w/(w-M);L.x=E+(S-E)*k,N.start.subVectors(v,b).multiplyScalar(k).add(b),k=w/(w-C),L.y=E+(T-E)*k,N.end.subVectors(_,b).multiplyScalar(k).add(b)}function g(b,v,_,E,S,T,w,M,C,L,N){if(S>0)p(b.c,b.a,b.b,E,v,_,C,w,M,L,N);else if(T>0)p(b.b,b.a,b.c,_,v,E,M,w,C,L,N);else if(M*C>0||w!=0)p(b.a,b.b,b.c,v,_,E,w,M,C,L,N);else if(M!=0)p(b.b,b.a,b.c,_,v,E,M,w,C,L,N);else if(C!=0)p(b.c,b.a,b.b,E,v,_,C,w,M,L,N);else return!0;return!1}function x(b,v,_,E){let S=v.degenerateSegment,T=b.plane.distanceToPoint(S.start),w=b.plane.distanceToPoint(S.end);return ri(T)?ri(w)?d(b,v,_,E):(_&&(_.start.copy(S.start),_.end.copy(S.start)),b.containsPoint(S.start)):ri(w)?(_&&(_.start.copy(S.end),_.end.copy(S.end)),b.containsPoint(S.end)):b.plane.intersectLine(S,n)!=null?(_&&(_.start.copy(n),_.end.copy(n)),b.containsPoint(n)):!1}function m(b,v,_){let E=v.a;return ri(b.plane.distanceToPoint(E))&&b.containsPoint(E)?(_&&(_.start.copy(E),_.end.copy(E)),!0):!1}function f(b,v,_){let E=b.degenerateSegment,S=v.a;return E.closestPointToPoint(S,!0,n),S.distanceToSquared(n)<Rx?(_&&(_.start.copy(S),_.end.copy(S)),!0):!1}function y(b,v,_,E){if(b.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let S=b.degenerateSegment,T=v.degenerateSegment,w=i,M=r;S.delta(w),T.delta(M);let C=n.subVectors(T.start,S.start),L=w.x*M.y-w.y*M.x;if(ri(L))return!1;let N=(C.x*M.y-C.y*M.x)/L,k=-(w.x*C.y-w.y*C.x)/L;if(N<0||N>1||k<0||k>1)return!1;let U=S.start.z+w.z*N,F=T.start.z+M.z*k;return ri(U-F)?(_&&(_.start.copy(S.start).addScaledVector(w,N),_.end.copy(S.start).addScaledVector(w,N)),!0):!1}else return v.isDegenerateIntoPoint?f(b,v,_):x(v,b,_,E);else{if(b.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(b.a)<Rx?(_&&(_.start.copy(b.a),_.end.copy(b.a)),!0):!1:v.isDegenerateIntoSegment?f(v,b,_):m(v,b,_);if(v.isDegenerateIntoPoint)return m(b,v,_);if(v.isDegenerateIntoSegment)return x(b,v,_,E)}}return function(v,_=null,E=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(s.copy(v),s.update(),v=s);let S=y(this,v,_,E);if(S!==void 0)return S;let T=this.plane,w=v.plane,M=w.distanceToPoint(this.a),C=w.distanceToPoint(this.b),L=w.distanceToPoint(this.c);ri(M)&&(M=0),ri(C)&&(C=0),ri(L)&&(L=0);let N=M*C,k=M*L;if(N>0&&k>0)return!1;let U=T.distanceToPoint(v.a),F=T.distanceToPoint(v.b),ee=T.distanceToPoint(v.c);ri(U)&&(U=0),ri(F)&&(F=0),ri(ee)&&(ee=0);let X=U*F,Q=U*ee;if(X>0&&Q>0)return!1;i.copy(T.normal),r.copy(w.normal);let ne=i.cross(r),oe=0,_e=Math.abs(ne.x),Oe=Math.abs(ne.y);Oe>_e&&(_e=Oe,oe=1),Math.abs(ne.z)>_e&&(oe=2);let Be=QE[oe],j=this.a[Be],ie=this.b[Be],$=this.c[Be],ye=v.a[Be],pe=v.b[Be],Le=v.c[Be];if(g(this,j,ie,$,N,k,M,C,L,h,a))return d(this,v,_,E);if(g(v,ye,pe,Le,X,Q,U,F,ee,u,l))return d(this,v,_,E);if(h.y<h.x){let O=h.y;h.y=h.x,h.x=O,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let O=u.y;u.y=u.x,u.x=O,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(_&&(u.x>h.x?_.start.copy(l.start):_.start.copy(a.start),u.y<h.y?_.end.copy(l.end):_.end.copy(a.end)),!0)}})();mn.prototype.distanceToPoint=(function(){let s=new A;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();mn.prototype.distanceToTriangle=(function(){let s=new A,e=new A,t=["a","b","c"],n=new un,i=new un;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d,p=t[u],g=o[p];this.closestPointToPoint(g,s),d=g.distanceToSquared(s),d<h&&(h=d,a&&a.copy(s),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,s),d=x.distanceToSquared(s),d<h&&(h=d,a&&a.copy(x),l&&l.copy(s))}for(let u=0;u<3;u++){let d=t[u],p=t[(u+1)%3];n.set(this[d],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];i.set(o[x],o[m]),sl(n,i,s,e);let f=s.distanceToSquared(e);f<h&&(h=f,a&&a.copy(s),l&&l.copy(e))}}return Math.sqrt(h)}})();var qt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new A,this.max=new A,this.matrix=new Re,this.invMatrix=new Re,this.points=new Array(8).fill().map(()=>new A),this.satAxes=new Array(3).fill().map(()=>new A),this.satBounds=new Array(3).fill().map(()=>new Yn),this.alignedSatBounds=new Array(3).fill().map(()=>new Yn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};qt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let d=1*c|2*h|4*u,p=i[d];p.x=c?n.x:t.x,p.y=h?n.y:t.y,p.z=u?n.z:t.z,p.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){let h=o[c],u=r[c],d=1<<c,p=i[d];h.subVectors(a,p),u.setFromPoints(h,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();qt.prototype.intersectsBox=(function(){let s=new Yn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(s.setFromBox(c,t),h.isSeparated(s))return!1}return!0}})();qt.prototype.intersectsTriangle=(function(){let s=new mn,e=new Array(3),t=new Yn,n=new Yn,i=new A;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){let p=a[d],g=l[d];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){let p=c[d],g=h[d];if(t.setFromPoints(g,u),p.isSeparated(t))return!1}for(let d=0;d<3;d++){let p=l[d];for(let g=0;g<4;g++){let x=h[g];if(i.crossVectors(p,x),t.setFromPoints(i,e),n.setFromPoints(i,u),t.isSeparated(n))return!1}}return!0}})();qt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();qt.prototype.distanceToPoint=(function(){let s=new A;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();qt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new un),t=new Array(12).fill().map(()=>new un),n=new A,i=new A;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let h=a*a,u=o.min,d=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let f=p[m];i.copy(f).clamp(u,d);let y=f.distanceToSquared(i);if(y<g&&(g=y,l&&l.copy(f),c&&c.copy(i),y<h))return Math.sqrt(y)}let x=0;for(let m=0;m<3;m++)for(let f=0;f<=1;f++)for(let y=0;y<=1;y++){let b=(m+1)%3,v=(m+2)%3,_=f<<b|y<<v,E=1<<m|f<<b|y<<v,S=p[_],T=p[E];e[x].set(S,T);let M=s[m],C=s[b],L=s[v],N=t[x],k=N.start,U=N.end;k[M]=u[M],k[C]=f?u[C]:d[C],k[L]=y?u[L]:d[L],U[M]=d[M],U[C]=f?u[C]:d[C],U[L]=y?u[L]:d[L],x++}for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let y=0;y<=1;y++){i.x=m?d.x:u.x,i.y=f?d.y:u.y,i.z=y?d.z:u.z,this.closestPointToPoint(i,n);let b=i.distanceToSquared(n);if(b<g&&(g=b,l&&l.copy(n),c&&c.copy(i),b<h))return Math.sqrt(b)}for(let m=0;m<12;m++){let f=e[m];for(let y=0;y<12;y++){let b=t[y];sl(f,b,n,i);let v=n.distanceToSquared(i);if(v<g&&(g=v,l&&l.copy(n),c&&c.copy(i),v<h))return Math.sqrt(v)}}return Math.sqrt(g)}})();var Yp=class extends Hs{constructor(){super(()=>new mn)}},Rn=new Yp;var rl=new A,Kp=new A;function Cx(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,l=null;if(s.shapecast({boundsTraverseOrder:h=>(rl.copy(e).clamp(h.min,h.max),rl.distanceToSquared(e)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,rl);let d=e.distanceToSquared(rl);return d<a&&(Kp.copy(rl),a=d,l=u),d<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(Kp):t.point=Kp.clone(),t.distance=c,t.faceIndex=l,t}var kh=parseInt("180")>=169,e1=parseInt("180")<=161,xr=new A,vr=new A,yr=new A,Uh=new me,Oh=new me,Bh=new me,Px=new A,Ix=new A,Lx=new A,ol=new A;function t1(s,e,t,n,i,r,o,a){let l;if(r===en?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==kt,i),l===null)return null;let c=s.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function Dx(s,e,t,n,i,r,o,a,l,c,h){xr.fromBufferAttribute(e,r),vr.fromBufferAttribute(e,o),yr.fromBufferAttribute(e,a);let u=t1(s,xr,vr,yr,ol,l,c,h);if(u){if(n){Uh.fromBufferAttribute(n,r),Oh.fromBufferAttribute(n,o),Bh.fromBufferAttribute(n,a),u.uv=new me;let p=an.getInterpolation(ol,xr,vr,yr,Uh,Oh,Bh,u.uv);kh||(u.uv=p)}if(i){Uh.fromBufferAttribute(i,r),Oh.fromBufferAttribute(i,o),Bh.fromBufferAttribute(i,a),u.uv1=new me;let p=an.getInterpolation(ol,xr,vr,yr,Uh,Oh,Bh,u.uv1);kh||(u.uv1=p),e1&&(u.uv2=u.uv1)}if(t){Px.fromBufferAttribute(t,r),Ix.fromBufferAttribute(t,o),Lx.fromBufferAttribute(t,a),u.normal=new A;let p=an.getInterpolation(ol,xr,vr,yr,Px,Ix,Lx,u.normal);u.normal.dot(s.direction)>0&&u.normal.multiplyScalar(-1),kh||(u.normal=p)}let d={a:r,b:o,c:a,normal:new A,materialIndex:0};if(an.getNormal(xr,vr,yr,d.normal),u.face=d,u.faceIndex=r,kh){let p=new A;an.getBarycoord(ol,xr,vr,yr,p),u.barycoord=p}}return u}function Nx(s){return s&&s.isMaterial?s.side:s}function Uo(s,e,t,n,i,r,o){let a=n*3,l=a+0,c=a+1,h=a+2,{index:u,groups:d}=s;s.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:p,normal:g,uv:x,uv1:m}=s.attributes;if(Array.isArray(e)){let f=n*3;for(let y=0,b=d.length;y<b;y++){let{start:v,count:_,materialIndex:E}=d[y];if(f>=v&&f<v+_){let S=Nx(e[E]),T=Dx(t,p,g,x,m,l,c,h,S,r,o);if(T)if(T.faceIndex=n,T.face.materialIndex=E,i)i.push(T);else return T}}}else{let f=Nx(e),y=Dx(t,p,g,x,m,l,c,h,f,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,i)i.push(y);else return y}return null}function Nt(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function kx(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let h=n,u=n+i;h<u;h++)Uo(l,e,t,h,r,o,a)}function Ux(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let p;p=Uo(a,e,t,u,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function Ox(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let d;if(d=h,Nt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,r))return!0}return!1}function Bx(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,h=s._roots;for(let d=0,p=h.length;d<p;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,p,g=!1){let x=d*2;if(pt(x,a)){let m=bt(d,o),f=Ct(x,a),y=1/0,b=1/0,v=1/0,_=-1/0,E=-1/0,S=-1/0;for(let T=3*m,w=3*(m+f);T<w;T++){let M=n[T],C=i.getX(M),L=i.getY(M),N=i.getZ(M);C<y&&(y=C),C>_&&(_=C),L<b&&(b=L),L>E&&(E=L),N<v&&(v=N),N>S&&(S=N)}return l[d+0]!==y||l[d+1]!==b||l[d+2]!==v||l[d+3]!==_||l[d+4]!==E||l[d+5]!==S?(l[d+0]=y,l[d+1]=b,l[d+2]=v,l[d+3]=_,l[d+4]=E,l[d+5]=S,!0):!1}else{let m=vt(d),f=yt(d,o),y=g,b=!1,v=!1;if(e){if(!y){let M=m/8+p/32,C=f/8+p/32;b=e.has(M),v=e.has(C),y=!b&&!v}}else b=!0,v=!0;let _=y||b,E=y||v,S=!1;_&&(S=u(m,p,y));let T=!1;E&&(T=u(f,p,y));let w=S||T;if(w)for(let M=0;M<3;M++){let C=m+M,L=f+M,N=l[C],k=l[C+3],U=l[L],F=l[L+3];l[d+M]=N<U?N:U,l[d+M+3]=k>F?k:F}return w}}}function wn(s,e,t,n,i){let r,o,a,l,c,h,u=1/t.direction.x,d=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,f=e[s],y=e[s+3],b=e[s+1],v=e[s+3+1],_=e[s+2],E=e[s+3+2];return u>=0?(r=(f-g)*u,o=(y-g)*u):(r=(y-g)*u,o=(f-g)*u),d>=0?(a=(b-x)*d,l=(v-x)*d):(a=(v-x)*d,l=(b-x)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(_-m)*p,h=(E-m)*p):(c=(E-m)*p,h=(_-m)*p),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=i&&o>=n)}function Fx(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let h=n,u=n+i;h<u;h++){let d=c?c[h]:h;Uo(l,e,t,d,r,o,a)}}function Hx(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let p;p=Uo(a,e,t,l?l[u]:u,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function zx(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=s,u=e+s;h<u;h++){let d;if(d=t.resolveTriangleIndex(h),Nt(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,r))return!0}return!1}function Vx(s,e,t,n,i,r,o){ct.setBuffer(s._roots[e]),wn(0,ct.float32Array,n,r,o)&&jp(0,s,t,n,i,r,o),ct.clearBuffer()}function jp(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ct,h=s*2;if(pt(h,l)){let d=bt(s,c),p=Ct(h,l);kx(e,t,n,d,p,i,r,o)}else{let d=vt(s);wn(d,a,n,r,o)&&jp(d,e,t,n,i,r,o);let p=yt(s,c);wn(p,a,n,r,o)&&jp(p,e,t,n,i,r,o)}}var n1=["x","y","z"];function Gx(s,e,t,n,i,r){ct.setBuffer(s._roots[e]);let o=null;return wn(0,ct.float32Array,n,i,r)&&(o=Zp(0,s,t,n,i,r)),ct.clearBuffer(),o}function Zp(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ct,c=s*2;if(pt(c,a)){let u=bt(s,l),d=Ct(c,a);return Ux(e,t,n,u,d,i,r)}else{let u=Ro(s,l),d=n1[u],g=n.direction[d]>=0,x,m;g?(x=vt(s),m=yt(s,l)):(x=yt(s,l),m=vt(s));let y=wn(x,o,n,i,r)?Zp(x,e,t,n,i,r):null;if(y){let _=y.point[d];if(g?_<=o[m+u]:_>=o[m+u+3])return y}let v=wn(m,o,n,i,r)?Zp(m,e,t,n,i,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var Fh=new tt,Oo=new mn,Bo=new mn,al=new Re,Wx=new qt,Hh=new qt;function Xx(s,e,t,n){ct.setBuffer(s._roots[e]);let i=Jp(0,s,t,n);return ct.clearBuffer(),i}function Jp(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ct,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Wx.set(t.boundingBox.min,t.boundingBox.max,n),i=Wx),pt(l,o)){let h=e.geometry,u=h.index,d=h.attributes.position,p=t.index,g=t.attributes.position,x=bt(s,a),m=Ct(l,o);if(al.copy(n).invert(),t.boundsTree)return Dt(s,r,Hh),Hh.matrix.copy(al),Hh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Hh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=x*3,v=(m+x)*3;b<v;b+=3)if(Nt(Bo,b,u,d),Bo.needsUpdate=!0,y.intersectsTriangle(Bo))return!0;return!1}});{let f=Gs(t);for(let y=x*3,b=(m+x)*3;y<b;y+=3){Nt(Oo,y,u,d),Oo.a.applyMatrix4(al),Oo.b.applyMatrix4(al),Oo.c.applyMatrix4(al),Oo.needsUpdate=!0;for(let v=0,_=f*3;v<_;v+=3)if(Nt(Bo,v,p,g),Bo.needsUpdate=!0,Oo.intersectsTriangle(Bo))return!0}}}else{let h=vt(s),u=yt(s,a);return Dt(h,r,Fh),!!(i.intersectsBox(Fh)&&Jp(h,e,t,n,i)||(Dt(u,r,Fh),i.intersectsBox(Fh)&&Jp(u,e,t,n,i)))}}var zh=new Re,Qp=new qt,ll=new qt,i1=new A,s1=new A,r1=new A,o1=new A;function qx(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Qp.set(e.boundingBox.min,e.boundingBox.max,t),Qp.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=Rn.getPrimitive(),p=Rn.getPrimitive(),g=i1,x=s1,m=null,f=null;i&&(m=r1,f=o1);let y=1/0,b=null,v=null;return zh.copy(t).invert(),ll.matrix.copy(zh),s.shapecast({boundsTraverseOrder:_=>Qp.distanceToBox(_),intersectsBounds:(_,E,S)=>S<y&&S<o?(E&&(ll.min.copy(_.min),ll.max.copy(_.max),ll.needsUpdate=!0),!0):!1,intersectsRange:(_,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:T=>ll.distanceToBox(T),intersectsBounds:(T,w,M)=>M<y&&M<o,intersectsRange:(T,w)=>{for(let M=T,C=T+w;M<C;M++){Nt(p,3*M,u,h),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let L=_,N=_+E;L<N;L++){Nt(d,3*L,c,l),d.needsUpdate=!0;let k=d.distanceToTriangle(p,g,m);if(k<y&&(x.copy(g),f&&f.copy(m),y=k,b=L,v=M),k<r)return!0}}}});{let S=Gs(e);for(let T=0,w=S;T<w;T++){Nt(p,3*T,u,h),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let M=_,C=_+E;M<C;M++){Nt(d,3*M,c,l),d.needsUpdate=!0;let L=d.distanceToTriangle(p,g,m);if(L<y&&(x.copy(g),f&&f.copy(m),y=L,b=M,v=T),L<r)return!0}}}}}),Rn.releasePrimitive(d),Rn.releasePrimitive(p),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(f):i.point=f.clone(),i.point.applyMatrix4(zh),x.applyMatrix4(zh),i.distance=x.sub(i.point).length(),i.faceIndex=v),n)}function $x(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,h=s._roots;for(let d=0,p=h.length;d<p;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,p,g=!1){let x=d*2;if(pt(x,a)){let m=bt(d,o),f=Ct(x,a),y=1/0,b=1/0,v=1/0,_=-1/0,E=-1/0,S=-1/0;for(let T=m,w=m+f;T<w;T++){let M=3*s.resolveTriangleIndex(T);for(let C=0;C<3;C++){let L=M+C;L=n?n[L]:L;let N=i.getX(L),k=i.getY(L),U=i.getZ(L);N<y&&(y=N),N>_&&(_=N),k<b&&(b=k),k>E&&(E=k),U<v&&(v=U),U>S&&(S=U)}}return l[d+0]!==y||l[d+1]!==b||l[d+2]!==v||l[d+3]!==_||l[d+4]!==E||l[d+5]!==S?(l[d+0]=y,l[d+1]=b,l[d+2]=v,l[d+3]=_,l[d+4]=E,l[d+5]=S,!0):!1}else{let m=vt(d),f=yt(d,o),y=g,b=!1,v=!1;if(e){if(!y){let M=m/8+p/32,C=f/8+p/32;b=e.has(M),v=e.has(C),y=!b&&!v}}else b=!0,v=!0;let _=y||b,E=y||v,S=!1;_&&(S=u(m,p,y));let T=!1;E&&(T=u(f,p,y));let w=S||T;if(w)for(let M=0;M<3;M++){let C=m+M,L=f+M,N=l[C],k=l[C+3],U=l[L],F=l[L+3];l[d+M]=N<U?N:U,l[d+M+3]=k>F?k:F}return w}}}function Yx(s,e,t,n,i,r,o){ct.setBuffer(s._roots[e]),wn(0,ct.float32Array,n,r,o)&&ef(0,s,t,n,i,r,o),ct.clearBuffer()}function ef(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ct,h=s*2;if(pt(h,l)){let d=bt(s,c),p=Ct(h,l);Fx(e,t,n,d,p,i,r,o)}else{let d=vt(s);wn(d,a,n,r,o)&&ef(d,e,t,n,i,r,o);let p=yt(s,c);wn(p,a,n,r,o)&&ef(p,e,t,n,i,r,o)}}var a1=["x","y","z"];function Kx(s,e,t,n,i,r){ct.setBuffer(s._roots[e]);let o=null;return wn(0,ct.float32Array,n,i,r)&&(o=tf(0,s,t,n,i,r)),ct.clearBuffer(),o}function tf(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ct,c=s*2;if(pt(c,a)){let u=bt(s,l),d=Ct(c,a);return Hx(e,t,n,u,d,i,r)}else{let u=Ro(s,l),d=a1[u],g=n.direction[d]>=0,x,m;g?(x=vt(s),m=yt(s,l)):(x=yt(s,l),m=vt(s));let y=wn(x,o,n,i,r)?tf(x,e,t,n,i,r):null;if(y){let _=y.point[d];if(g?_<=o[m+u]:_>=o[m+u+3])return y}let v=wn(m,o,n,i,r)?tf(m,e,t,n,i,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var Vh=new tt,Fo=new mn,Ho=new mn,cl=new Re,jx=new qt,Gh=new qt;function Zx(s,e,t,n){ct.setBuffer(s._roots[e]);let i=nf(0,s,t,n);return ct.clearBuffer(),i}function nf(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ct,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),jx.set(t.boundingBox.min,t.boundingBox.max,n),i=jx),pt(l,o)){let h=e.geometry,u=h.index,d=h.attributes.position,p=t.index,g=t.attributes.position,x=bt(s,a),m=Ct(l,o);if(cl.copy(n).invert(),t.boundsTree)return Dt(s,r,Gh),Gh.matrix.copy(cl),Gh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Gh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let b=x,v=m+x;b<v;b++)if(Nt(Ho,3*e.resolveTriangleIndex(b),u,d),Ho.needsUpdate=!0,y.intersectsTriangle(Ho))return!0;return!1}});{let f=Gs(t);for(let y=x,b=m+x;y<b;y++){let v=e.resolveTriangleIndex(y);Nt(Fo,3*v,u,d),Fo.a.applyMatrix4(cl),Fo.b.applyMatrix4(cl),Fo.c.applyMatrix4(cl),Fo.needsUpdate=!0;for(let _=0,E=f*3;_<E;_+=3)if(Nt(Ho,_,p,g),Ho.needsUpdate=!0,Fo.intersectsTriangle(Ho))return!0}}}else{let h=vt(s),u=yt(s,a);return Dt(h,r,Vh),!!(i.intersectsBox(Vh)&&nf(h,e,t,n,i)||(Dt(u,r,Vh),i.intersectsBox(Vh)&&nf(u,e,t,n,i)))}}var Wh=new Re,sf=new qt,hl=new qt,l1=new A,c1=new A,h1=new A,u1=new A;function Jx(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),sf.set(e.boundingBox.min,e.boundingBox.max,t),sf.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,d=Rn.getPrimitive(),p=Rn.getPrimitive(),g=l1,x=c1,m=null,f=null;i&&(m=h1,f=u1);let y=1/0,b=null,v=null;return Wh.copy(t).invert(),hl.matrix.copy(Wh),s.shapecast({boundsTraverseOrder:_=>sf.distanceToBox(_),intersectsBounds:(_,E,S)=>S<y&&S<o?(E&&(hl.min.copy(_.min),hl.max.copy(_.max),hl.needsUpdate=!0),!0):!1,intersectsRange:(_,E)=>{if(e.boundsTree){let S=e.boundsTree;return S.shapecast({boundsTraverseOrder:T=>hl.distanceToBox(T),intersectsBounds:(T,w,M)=>M<y&&M<o,intersectsRange:(T,w)=>{for(let M=T,C=T+w;M<C;M++){let L=S.resolveTriangleIndex(M);Nt(p,3*L,u,h),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let N=_,k=_+E;N<k;N++){let U=s.resolveTriangleIndex(N);Nt(d,3*U,c,l),d.needsUpdate=!0;let F=d.distanceToTriangle(p,g,m);if(F<y&&(x.copy(g),f&&f.copy(m),y=F,b=N,v=M),F<r)return!0}}}})}else{let S=Gs(e);for(let T=0,w=S;T<w;T++){Nt(p,3*T,u,h),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let M=_,C=_+E;M<C;M++){let L=s.resolveTriangleIndex(M);Nt(d,3*L,c,l),d.needsUpdate=!0;let N=d.distanceToTriangle(p,g,m);if(N<y&&(x.copy(g),f&&f.copy(m),y=N,b=M,v=T),N<r)return!0}}}}}),Rn.releasePrimitive(d),Rn.releasePrimitive(p),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=b,i&&(i.point?i.point.copy(f):i.point=f.clone(),i.point.applyMatrix4(Wh),x.applyMatrix4(Wh),i.distance=x.sub(i.point).length(),i.faceIndex=v),n)}function rf(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}var Xh=new qt,qh=new In,Qx=new A,e0=new Re,t0=new A,of=["getX","getY","getZ"],$h=class s extends Nh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new s(t,{...n,[tl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let h=new et(e.index,1,!1);t.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],d=new Uint32Array(u),p=new Uint16Array(u);for(let g=0,x=u.byteLength/32;g<x;g++){let m=8*g,f=2*m;pt(f,p)||(d[m+6]=d[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let p=0;p<3;p++){let g=o[of[p]](h),x=o[of[p]](u),m=o[of[p]](d),f=g;x<f&&(f=x),m<f&&(f=m);let y=g;x>y&&(y=x),m>y&&(y=m),t[n+p]=f,t[n+p+3]=y}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let d=["getX","getY","getZ"],p=n.offset;for(let g=e,x=e+t;g<x;g++){let f=(r?r[g]:g)*3,y=(g-p)*6,b=f+0,v=f+1,_=f+2;a&&(b=a[b],v=a[v],_=a[_]),l||(b=b*u+h,v=v*u+h,_=_*u+h);for(let E=0;E<3;E++){let S,T,w;l?(S=o[d[E]](b),T=o[d[E]](v),w=o[d[E]](_)):(S=c[b+E],T=c[v+E],w=c[_+E]);let M=S;T<M&&(M=T),w<M&&(M=w);let C=S;T>C&&(C=T),w>C&&(C=w);let L=(C-M)/2,N=E*2;n[y+N+0]=M+L,n[y+N+1]=L+(Math.abs(M)+L)*Ao}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;e0.copy(e.matrixWorld).invert(),qh.copy(t.ray).applyMatrix4(e0),t0.setFromMatrixScale(e.matrixWorld),Qx.copy(qh.direction).multiply(t0);let r=Qx.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(qh,i,o,a);l=rf(l,e,t),l&&n.push(l)}else{let l=this.raycast(qh,i,o,a);for(let c=0,h=l.length;c<h;c++){let u=rf(l[c],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?$x:Bx)(this,e)}raycast(e,t=yn,n=0,i=1/0){let r=this._roots,o=[],a=this.indirect?Yx:Vx;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=yn,n=0,i=1/0){let r=this._roots,o=null,a=this.indirect?Kx:Gx;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?Zx:Xx;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Rn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?zx:Ox});return Rn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=Rn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Nt(o,x*3,a,l)}:g=>{Nt(o,g*3,a,l)},h=Rn.getPrimitive(),u=e.geometry.index,d=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);Nt(h,x*3,u,d)}:g=>{Nt(h,g*3,u,d)};if(r){if(!(e instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(x,m,f,y,b,v,_,E)=>{for(let S=f,T=f+y;S<T;S++){p(S),h.a.applyMatrix4(t),h.b.applyMatrix4(t),h.c.applyMatrix4(t),h.needsUpdate=!0;for(let w=x,M=x+m;w<M;w++)if(c(w),o.needsUpdate=!0,r(o,h,w,S,b,v,_,E))return!0}return!1};if(i){let x=i;i=function(m,f,y,b,v,_,E,S){return x(m,f,y,b,v,_,E,S)?!0:g(m,f,y,b,v,_,E,S)}}else i=g}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Xh.set(e.min,e.max,t),Xh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Xh.intersectsBox(n),intersectsTriangle:n=>Xh.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?Jx:qx)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return Cx(this,e,t,n,i)}};var d1=[{n:[0,0,1],up:[0,1,0],text:"TOP",bg:"#2b3139"},{n:[0,0,-1],up:[0,-1,0],text:"BOTTOM",bg:"#2b3139"},{n:[0,-1,0],up:[0,0,1],text:"FRONT",bg:"#262b33"},{n:[0,1,0],up:[0,0,1],text:"BACK",bg:"#262b33"},{n:[1,0,0],up:[0,0,1],text:"RIGHT",bg:"#20252c"},{n:[-1,0,0],up:[0,0,1],text:"LEFT",bg:"#20252c"}],zo=.62,af=116,p1=3,f1=[{dir:[1,0,0],color:"#e5534b",label:"X"},{dir:[0,1,0],color:"#57ab5a",label:"Y"},{dir:[0,0,1],color:"#539bf5",label:"Z"}];function m1(s){let t=[s[2]>0?"top":s[2]<0?"bottom":"",s[1]<0?"front":s[1]>0?"back":"",s[0]>0?"right":s[0]<0?"left":""].filter(Boolean).join(" ");return t.charAt(0).toUpperCase()+t.slice(1)}var Yh=class{constructor(e,t){this.el=e;this.host=t;this.renderer=new mo({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(af,af),this.renderer.setClearColor(0,0),e.appendChild(this.renderer.domElement),this.build(),this.installPointer(),document.fonts?.ready.then(()=>{for(let n of this.textures)n.draw(),n.tex.needsUpdate=!0;this.render()})}renderer;scene=new Ci;cam=new gi(-2.05,2.05,2.05,-2.05,.1,20);faces=[];textures=[];hl=new Bt;hoverKey="";raycaster=new rr;build(){for(let n of d1){let i=document.createElement("canvas");i.width=i.height=256;let r=()=>{let u=i.getContext("2d");u.fillStyle=n.bg,u.fillRect(0,0,256,256),u.fillStyle="#c9ced4",u.font='600 44px "IBM Plex Sans", "Segoe UI", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(n.text,128,132)};r();let o=new Rs(i);o.colorSpace=Ot,o.anisotropy=4,this.textures.push({tex:o,draw:r});let a=new A(...n.n),l=new A(...n.up),c=l.clone().cross(a),h=new xt(new is(2,2),new Wt({map:o}));h.applyMatrix4(new Re().makeBasis(c,l,a).setPosition(a)),h.userData.normal=a,this.faces.push(h),this.scene.add(h)}let e=new ts(new nr(new Ri(2.01,2.01,2.01)),new Wn({color:5660780}));this.scene.add(e,this.hl);let t=new A(-1.02,-1.02,-1.02);for(let n of f1){let i=new A(...n.dir),r=new At().setFromPoints([t,t.clone().addScaledVector(i,2.4)]);this.scene.add(new es(r,new Wn({color:n.color})));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d");a.fillStyle=n.color,a.font='700 44px "IBM Plex Sans", "Segoe UI", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(n.label,32,34);let l=new ya(new Qr({map:new Rs(o),depthTest:!1}));l.position.copy(t).addScaledVector(i,2.66),l.scale.setScalar(.38),this.scene.add(l)}}render(){let e=this.host.camera(),t=e.position.clone().sub(this.host.target());t.lengthSq()<1e-18||(this.cam.position.copy(t.normalize().multiplyScalar(6)),this.cam.up.copy(e.up),this.cam.lookAt(0,0,0),this.renderer.render(this.scene,this.cam))}regionAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.cam);let i=this.raycaster.intersectObjects(this.faces,!1)[0];if(!i)return null;let r=i.point,o=i.object.userData.normal;return[r.x,r.y,r.z].map((a,l)=>o.getComponent(l)!==0?o.getComponent(l):a>zo?1:a<-zo?-1:0)}installPointer(){let e=this.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{if(n.button===0){n.preventDefault(),t={x:n.clientX,y:n.clientY,lx:n.clientX,ly:n.clientY,dragged:!1};try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(t){if(!t.dragged&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>p1&&(t.dragged=!0,this.setHover(null)),t.dragged){let i=2*Math.PI/(af*3);this.host.orbit(-(n.clientX-t.lx)*i,-(n.clientY-t.ly)*i),t.lx=n.clientX,t.ly=n.clientY}return}this.setHover(this.regionAt(n.clientX,n.clientY))}),e.addEventListener("pointerup",n=>{let i=t;if(t=null,!i||i.dragged)return;let r=this.regionAt(n.clientX,n.clientY);r&&this.host.orient(new A(r[0],r[1],r[2]))}),e.addEventListener("pointerleave",()=>{t||this.setHover(null)})}setHover(e){let t=e?e.join(","):"";if(t!==this.hoverKey){this.hoverKey=t;for(let n of[...this.hl.children])this.hl.remove(n),n.geometry.dispose(),n.material.dispose();if(this.el.title=e?`${m1(e)}: view from there (click). Drag to rotate.`:"Click a face, edge or corner to view from there. Drag to rotate the view.",e){let n=i=>i<0?[-1,-zo]:i>0?[zo,1]:[-zo,zo];for(let i=0;i<3;i++){if(!e[i])continue;let[r,o]=[0,1,2].filter(g=>g!==i),[a,l]=n(e[r]),[c,h]=n(e[o]),u=(g,x)=>{let m=[0,0,0];return m[i]=e[i]*1.004,m[r]=g,m[o]=x,m},d=[...u(a,c),...u(l,c),...u(l,h),...u(a,c),...u(l,h),...u(a,h)],p=new At;p.setAttribute("position",new It(d,3)),this.hl.add(new xt(p,new Wt({color:15899192,transparent:!0,opacity:.6,side:kt})))}}this.renderer.domElement.style.cursor=e?"pointer":"grab",this.render()}}screenOf(e){this.render();let t=new A(e[0],e[1],e[2]).project(this.cam),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height}}};Lt.DEFAULT_UP.set(0,0,1);var g1=.2,x1=30,n0=[[1/3,1/3,1/3],[.7,.15,.15],[.15,.7,.15],[.15,.15,.7],[.425,.425,.15],[.15,.425,.425],[.425,.15,.425]],i0=7,v1=9,lf=15899192,s0=100,y1=1e5,b1=855826,_1=new Fe(7107194),w1={0:"left",1:"middle",2:"right"},M1={left:"LEFT",middle:"MIDDLE",right:"RIGHT"},br=-1,E1=[{dir:[1,0,0],color:15029067,label:"X"},{dir:[0,1,0],color:5745498,label:"Y"},{dir:[0,0,1],color:5479413,label:"Z"}],Vo=class s{constructor(e,t={}){this.container=e;this.opts=t;this.renderer=new mo({antialias:!0,preserveDrawingBuffer:!0,alpha:!0,stencil:!0}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(t.pixelRatio??window.devicePixelRatio),this.renderer.setClearColor(0,0),e.appendChild(this.renderer.domElement),this.paint=document.createElement("canvas"),this.paint.className="v-paint",this.paint.style.pointerEvents="none",e.appendChild(this.paint),this.persp.up.set(0,0,1),this.ortho.up.set(0,0,1),this.scene.add(new La(16777215,4478310,1.6));let n=new sr(16777215,2.2);n.position.set(80,-120,200),this.scene.add(n,this.highlight,this.hover,this.marks,this.caps,this.trails,this.axes),this.overlay=document.createElement("div"),this.overlay.className="v-overlay",e.appendChild(this.overlay),this.controls=new bh(this.camera,this.renderer.domElement),this.controls.enableDamping=!1,this.controls.zoomToCursor=!0,this.controls.minDistance=.05,this.controls.addEventListener("change",()=>{this.fitClip(),this.requestRender()}),this.controls.addEventListener("start",()=>{this.anim?.stop(),this.showPivot(!0)}),this.controls.addEventListener("end",()=>this.showPivot(!1,350)),e.addEventListener("pointerdown",r=>this.routeButton(r),!0);let i=new At;i.setAttribute("position",new It([0,0,0],3)),this.pivot=new ns(i,new Pi({color:15132907,size:11,sizeAttenuation:!1,map:s.dot(),transparent:!0,alphaTest:.2,depthTest:!1})),this.pivot.renderOrder=12,this.pivot.visible=!1,this.scene.add(this.pivot),new ResizeObserver(()=>this.resize()).observe(e),this.resize(),this.installPicking()}renderer;scene=new Ci;persp=new Kt(35,1,.5,2e4);ortho=new gi(-1,1,1,-1,0,2e4);camera=this.persp;controls;nav="soma";model=null;parts=new Map;highlight=new Bt;hidden=new Set;ghosted=new Set;raycaster=new rr;renderQueued=!1;hasFitted=!1;edges=!0;wire=!1;ghost=!1;axes=new Bt;showAxes=!1;axisItems=[];selectedId=null;selectedIds=new Set;box=null;mode="select";hover=new Bt;marks=new Bt;hoverKey="";lineMats=new Set;overlay;overlayItems=[];tagItems=[];center=new A;radius=1;cube=null;anim=null;pivot;pivotTimer;clip=[];plane=new on(new A(1,0,0),0);caps=new Bt;contour=null;contourOf=[];contourDirty=!1;trails=new Bt;showTrails=!0;legs=null;planePick=null;animHidden=new Set;animGhost=new Set;animHighlight=new Set;modelHidden=!1;standIns=[];paint;painter=null;onPick=()=>{};onContext=()=>{};onBox=()=>{};onMeasurePick=()=>{};onMeasureCut=()=>{};async load(e){let t=await new Os().parseAsync(e,""),n=this.hasFitted?this.visibleSphere():null,i=n?this.sphereInView(n):"out",r=new Map;t.scene.traverse(o=>{let a=o.userData.soma;if(!a)return;let l=[],c=[];o.traverse(h=>{h.isMesh&&l.push(h),h.isLineSegments&&c.push(h)});for(let h of c)h.material=h.material.clone(),h.material.clippingPlanes=this.clip;for(let h of l){let u=h.material.clone();u.clippingPlanes=this.clip,h.material=u,u.polygonOffset=!0,u.polygonOffsetFactor=1,u.polygonOffsetUnits=1,u.userData.baseOpacity=u.opacity,u.userData.baseTransparent=u.transparent,u.userData.seeThrough=a.role==="reference"&&u.opacity<1,u.userData.seeThrough&&(u.depthWrite=!1,h.renderOrder=1)}r.set(a.partId,{group:o,meta:a,meshes:l,lines:c,base:o.position.clone(),offset:new A})}),this.clearCaps(),this.disposeModel(),this.model=t.scene,this.parts=r,this.linkStandIns(),this.scene.add(t.scene);for(let o of[...this.hidden])this.parts.has(o)||this.hidden.delete(o);for(let o of[...this.ghosted])this.parts.has(o)||this.ghosted.delete(o);this.applyVisibility(),this.applyDisplay(),this.highlight.clear(),this.clearGroup(this.hover),this.hoverKey="",this.selectedId&&!this.parts.has(this.selectedId)&&(this.selectedId=null);for(let o of[...this.selectedIds])this.parts.has(o)||this.selectedIds.delete(o);this.applySelection(),this.updateExtent(),this.buildAxes(),!this.hasFitted&&this.parts.size?(this.setView("iso"),this.hasFitted=!0):n&&this.outgrown(n,i)&&this.setView("fit"),this.fitClip(),this.syncSection(),this.requestRender()}outgrown(e,t){let n=this.visibleSphere();if(!n)return!1;let i=n.radius/e.radius;if(i>3||i<1/3)return!0;let r=this.sphereInView(n);return t==="in"&&r!=="in"||t!=="out"&&r==="out"}visibleSphere(){let e=this.bounds();return e.isEmpty()?null:new Zt(e.getCenter(new A),Math.max(e.getSize(new A).length()/2,1))}sphereInView(e){this.camera.updateMatrixWorld();let t=new Re().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),n=new As().setFromProjectionMatrix(t).planes,i=!0;for(let r of[0,1,2,3,5]){let o=n[r].distanceToPoint(e.center);if(o<-e.radius)return"out";r<4&&o<e.radius*.85&&(i=!1)}return i?"in":"part"}clear(){this.clearCaps(),this.disposeModel(),this.parts.clear(),this.linkStandIns(),this.hidden.clear(),this.ghosted.clear(),this.hasFitted=!1,this.highlight.clear(),this.clearGroup(this.hover),this.clearGroup(this.trails),this.setMeasureMarks(null),this.applyStandIns(),this.syncSection(),this.requestRender()}disposeModel(){this.model&&(this.scene.remove(this.model),this.model.traverse(e=>{let t=e;t.geometry?.dispose(),(Array.isArray(t.material)?t.material:t.material?[t.material]:[]).forEach(i=>i.dispose())}),this.model=null)}partList(){return[...this.parts.values()].map(e=>({id:e.meta.partId,name:e.meta.name,role:e.meta.role,group:e.meta.group??null,component:e.meta.component??null,componentGroup:e.meta.componentGroup??null,color:e.meshes[0]?"#"+e.meshes[0].material.color.getHexString():"#888"}))}isVisible(e){return!this.hidden.has(e)}setVisible(e,t){for(let n of typeof e=="string"?[e]:e)t?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isolate(e){let t=new Set(typeof e=="string"?[e]:e);for(let n of this.parts.keys())t.has(n)?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isGhosted(e){return this.ghosted.has(e)}setGhosted(e,t){for(let n of typeof e=="string"?[e]:e)t?this.ghosted.add(n):this.ghosted.delete(n);this.applyDisplay(),this.requestRender()}showAll(){this.hidden.clear(),this.applyVisibility(),this.requestRender()}get hiddenCount(){return this.hidden.size}applyVisibility(){for(let[e,t]of this.parts)t.group.visible=!this.hidden.has(e)&&!this.animHidden.has(e)&&!this.modelHidden;this.applyStandIns(),this.syncTrails(),this.syncSection()}ownGhost(e){return this.ghosted.has(e)||this.animGhost.has(e)}applyStandIns(){for(let e of this.standIns){let t=e.part?.meta.partId,n=!t||!this.hidden.has(t)&&!this.animHidden.has(t),i=!!t&&this.ownGhost(t);e.mesh.visible=n;let r=e.mesh.material;r.wireframe=this.wire,r.opacity=i?.18:this.ghost?.35:1,r.transparent=i||this.ghost,r.depthWrite=!i,e.mesh.renderOrder=i?2:0,r.needsUpdate=!0;for(let o of e.lines){o.visible=n&&this.edges;let a=o.material;a.transparent=i,a.opacity=i?.3:1}}}setEdges(e){this.edges=e,this.applyDisplay(),this.requestRender()}setWireframe(e){this.wire=e,this.applyDisplay(),this.requestRender()}setGhost(e){this.ghost=e,this.applyDisplay(),this.requestRender()}setAxes(e){this.showAxes=e,this.buildAxes(),this.fitClip(),this.requestRender()}buildAxes(){this.clearGroup(this.axes);for(let o of this.axisItems)o.el.remove();if(this.axisItems=[],!this.showAxes)return;let e=Math.max(this.radius*.3,1),t=10**Math.floor(Math.log10(e)),n=[1,2,5,10].map(o=>o*t).find(o=>o>=e*.75)??e;for(let o of E1){let a=o.dir.map(h=>h*n),l=this.fatLines([0,0,0,...a],o.color,2,!1);l.renderOrder=11,this.axes.add(l);let c=document.createElement("div");c.className="v-axis",c.textContent=o.label,c.style.color=`#${o.color.toString(16).padStart(6,"0")}`,this.overlay.appendChild(c),this.axisItems.push({el:c,at:new A(...o.dir.map(h=>h*n*1.08))})}let i=new At;i.setAttribute("position",new It([0,0,0],3));let r=new ns(i,new Pi({color:15132907,size:7,sizeAttenuation:!1,map:s.dot(),transparent:!0,alphaTest:.2,depthTest:!1}));r.renderOrder=11,this.axes.add(r)}applyDisplay(){for(let[e,t]of this.parts){let n=this.ghosted.has(e)||this.animGhost.has(e);for(let i of t.lines){i.visible=this.edges;let r=i.material;r.transparent=n,r.opacity=n?.3:1}for(let i of t.meshes){let r=i.material;r.wireframe=this.wire;let o=r.userData.baseOpacity??1;r.opacity=n?Math.min(o,.18):this.ghost?Math.min(o,.35):o,r.transparent=n||this.ghost||r.userData.baseTransparent;let a=r.userData.seeThrough;r.depthWrite=!n&&!a,i.renderOrder=n?2:a?1:0,r.needsUpdate=!0}}this.applyStandIns(),this.syncSection()}pickSets(){let e=this.modelHidden?this.standIns.flatMap(t=>t.part&&t.mesh.visible?[t.part]:[]):[...this.parts.values()].filter(t=>t.group.visible);return[e.filter(t=>!this.ghosted.has(t.meta.partId)),e.filter(t=>this.ghosted.has(t.meta.partId))]}firstHit(){let[e,t]=this.pickSets();return this.visibleHit(e.flatMap(n=>n.meshes))??this.visibleHit(t.flatMap(n=>n.meshes))}partOf(e){return[...this.parts.values()].find(t=>t.meshes.includes(e))}visibleHit(e){let t=this.raycaster.intersectObjects(e,!1);if(!this.clip.length)return t[0];let n=t.find(l=>!this.clipped(l.point));if(!n?.face)return n;let i=this.raycaster.ray,r=i.intersectPlane(this.plane,new A);if(!r)return n;let o=r.distanceTo(i.origin),a=n.face.normal.clone().transformDirection(n.object.matrixWorld).dot(i.direction)>0;return o<n.distance&&a&&this.capShown(n.object)?{...n,point:r,distance:o,face:null,faceIndex:void 0,cut:!0}:n}capShown(e){let t=this.partOf(e);return t?!!t.cap?.plate.visible||this.standIns.some(n=>n.part===t&&!!n.cap?.plate.visible):this.standIns.some(n=>n.mesh===e&&!!n.cap?.plate.visible)}clipped(e){return this.clip.length>0&&this.plane.distanceToPoint(e)<-Math.max(1e-6,this.radius*1e-7)}bounds(e){let t=new tt;for(let[n,i]of this.parts)e&&!e.includes(n)||!e&&!i.group.visible||t.expandByObject(i.group);if(!e)for(let n of this.standIns)n.mesh.visible&&t.expandByObject(n.mesh);return t}updateExtent(){let e=this.bounds([...this.parts.keys()]);for(let t of this.standIns)e.expandByObject(t.mesh);e.isEmpty()||(e.getCenter(this.center),this.radius=Math.max(e.getSize(new A).length()/2,1))}setView(e,t){this.viewFrom({iso:new A(.8,-1.2,.9),front:new A(0,-1,0),back:new A(0,1,0),top:new A(0,-1e-4,1),bottom:new A(0,-1e-4,-1),right:new A(1,0,0),left:new A(-1,0,0),fit:this.camera.position.clone().sub(this.controls.target)}[e],t)}viewFrom(e,t,n=1){let i=this.bounds(t);if(i.isEmpty()||e.lengthSq()<1e-18)return;let r=i.getCenter(new A),o=Math.max(i.getSize(new A).length()/2,1),a=e.clone().normalize();Math.abs(a.z)>.99999&&a.set(0,-1e-4,Math.sign(a.z)).normalize();let l=this.fitDist(o)/Math.max(n,.01);this.anim?.stop(),this.placeAt(r,a,l),this.controls.update(),this.fitClip(),this.requestRender()}frame(e,t,n){if(e.lengthSq()<1e-18||!(n>0))return;let i=e.clone().normalize();Math.abs(i.z)>.99999&&i.set(0,-1e-4,Math.sign(i.z)).normalize(),this.anim?.stop(),this.placeAt(t,i,this.fitDist(n)),this.controls.update(),this.fitClip(),this.requestRender()}get halfTan(){return Math.tan(kn.degToRad(this.persp.fov/2))}fitDist(e){let t=Math.min(kn.degToRad(this.persp.fov/2),Math.atan(this.halfTan*this.persp.aspect));return e/Math.sin(t)*1.05}placeAt(e,t,n){this.controls.target.copy(e),this.camera.position.copy(e).addScaledVector(t,n),this.camera===this.ortho&&(this.ortho.zoom=this.ortho.top/Math.max(n*this.halfTan,1e-6),this.ortho.updateProjectionMatrix())}viewDist(){return this.camera===this.ortho?this.ortho.top/this.ortho.zoom/this.halfTan:this.camera.position.distanceTo(this.controls.target)}get projection(){return this.camera===this.ortho?"orthographic":"perspective"}setProjection(e){if(e===this.projection)return;this.anim?.stop();let t=this.controls.target.clone(),n=this.camera.position.clone().sub(t),i=n.lengthSq()>1e-18?n.normalize():new A(.8,-1.2,.9).normalize(),r=this.viewDist()||100;this.camera=e==="orthographic"?this.ortho:this.persp,this.controls.object=this.camera,this.placeAt(t,i,r),this.controls.update(),this.resize(),this.fitClip(),this.requestRender()}setNavigation(e,t){this.nav=e,this.controls.zoomSpeed=t?-1:1}routeButton(e){if(e.pointerType==="touch"||e.target!==this.renderer.domElement)return;if(e.altKey&&e.button===0&&!this.modelHidden&&this.mode==="select"&&!this.planePick){this.controls.mouseButtons={LEFT:br,MIDDLE:br,RIGHT:br},this.startBox(e);return}let t=w1[e.button];if(!t)return;let n=e.ctrlKey||e.metaKey||e.shiftKey,i=Vg(this.nav,t,e.ctrlKey||e.metaKey?"ctrl":e.shiftKey?"shift":""),r=i==="zoom"?Nn.DOLLY:i==="rotate"?n?Nn.PAN:Nn.ROTATE:i==="pan"?n?Nn.ROTATE:Nn.PAN:br;this.controls.mouseButtons={LEFT:br,MIDDLE:br,RIGHT:br,[M1[t]]:r},e.button===1&&e.preventDefault()}attachCube(e){this.cube=new Yh(e,{camera:()=>this.camera,target:()=>this.controls.target,orient:t=>this.orient(t),orbit:(t,n)=>this.orbit(t,n)}),this.cube.render()}orient(e){let t=this.controls.target.clone(),n=this.camera.position.distanceTo(t),i=this.camera.position.clone().sub(t).normalize(),r=e.clone().normalize();Math.abs(r.z)>.999999&&r.set(0,-1e-4,Math.sign(r.z)).normalize();let o=new Ft().setFromUnitVectors(i,r),a=new Ft;this.animate(280,l=>{this.camera.position.copy(t).addScaledVector(i.clone().applyQuaternion(a.clone().slerp(o,l)),n),this.controls.update()})}lookFrom(e){this.orient(new A(e[0],e[1],e[2]))}orbit(e,t){this.anim?.stop();let n=this.controls.target,i=new Ft().setFromUnitVectors(this.camera.up,new A(0,1,0)),r=this.camera.position.clone().sub(n).applyQuaternion(i),o=new Ps().setFromVector3(r);o.theta+=e,o.phi=Math.min(Math.PI-1e-4,Math.max(1e-4,o.phi+t)),r.setFromSpherical(o).applyQuaternion(i.invert()),this.camera.position.copy(n).add(r),this.controls.update()}setPivot(e){let t=this.controls.target.clone(),n=this.camera.position.clone(),i=e.clone().sub(t);this.animate(250,r=>{this.controls.target.copy(t).addScaledVector(i,r),this.camera.position.copy(n).addScaledVector(i,r),this.controls.update()}),this.showPivot(!0),this.showPivot(!1,900)}animate(e,t){this.anim?.stop();let n=performance.now(),i=0,r=!1,o=()=>{r=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{r||(o(),t(1))},l=()=>{if(r)return;let u=Math.min(1,(performance.now()-n)/e);if(u>=1){a();return}t(u<.5?2*u*u:1-(-2*u+2)**2/2),i=requestAnimationFrame(l)},c=setTimeout(a,e+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}showPivot(e,t=0){clearTimeout(this.pivotTimer);let n=()=>{this.pivot.visible=e&&this.parts.size>0,this.requestRender()};t?this.pivotTimer=setTimeout(n,t):n()}fitClip(){if(this.camera===this.ortho){this.fitOrtho();return}let e=Math.max(this.camera.position.distanceTo(this.controls.target),.001),t=Math.max(e/200,.001),n=this.showAxes?this.camera.position.length()+this.radius:0,i=Math.max(this.camera.position.distanceTo(this.center)+this.radius*2,n,t*100);(Math.abs(t-this.camera.near)>t*.02||Math.abs(i-this.camera.far)>i*.02)&&(this.camera.near=t,this.camera.far=i,this.camera.updateProjectionMatrix())}fitOrtho(){let e=this.controls.target,t=Math.max(e.distanceTo(this.center),this.showAxes?e.length():0)+this.radius*2+1,n=this.ortho.position.clone().sub(e);n.lengthSq()<1e-18&&n.set(.8,-1.2,.9),n.length()<t&&this.ortho.position.copy(e).addScaledVector(n.normalize(),t);let i=this.ortho.position.distanceTo(this.center)+this.radius*2;(this.ortho.near!==0||Math.abs(i-this.ortho.far)>i*.02)&&(this.ortho.near=0,this.ortho.far=i,this.ortho.updateProjectionMatrix())}focusPart(e){this.parts.has(e)&&this.setView("fit",[e])}static faceOfTriangle(e,t){let n=0,i=e.length-1,r=-1;for(;n<=i;){let o=n+i>>1;e[o].triStart<=t?(r=o,n=o+1):i=o-1}for(;r>=0&&!(t<e[r].triStart+e[r].triCount);)r--;return r>=0?e[r]:null}pickAt(e,t){this.raycaster.setFromCamera(new me(e,t),this.camera);let n=this.modelHidden?void 0:this.firstHit();if(this.highlight.clear(),!n)return this.selectedId=null,this.selectedIds.clear(),this.applySelection(),this.requestRender(),null;let i=this.partOf(n.object),r=n.faceIndex!=null?s.faceOfTriangle(i.meta.faces,n.faceIndex):null;return this.selectedId=i.meta.partId,this.selectedIds=new Set([i.meta.partId]),this.applySelection(),r&&r.triCount&&this.highlightFace(i,r),this.requestRender(),{partId:i.meta.partId,name:i.meta.name,role:i.meta.role,faceId:r?.id??null,surface:r?.surface??null,area:r?.area??null,point:this.restPoint(i,n.point).toArray().map(o=>+o.toFixed(3)),...n.cut?{cut:!0}:{}}}highlightFace(e,t){let n=e.meshes.find(o=>o.geometry.index);if(!n)return;let i=new At;i.setAttribute("position",n.geometry.getAttribute("position")),i.setIndex(Array.from(n.geometry.index.array.slice(t.triStart*3,(t.triStart+t.triCount)*3)));let r=new xt(i,new Wt({color:15899192,transparent:!0,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:kt,clippingPlanes:this.clip}));r.renderOrder=2,this.attach(r,n),this.highlight.add(r)}attach(e,t){e.matrixAutoUpdate=!1,e.userData.follow=t,t.updateMatrixWorld(),e.matrix.copy(t.matrixWorld)}follow(){for(let e of[this.highlight,this.hover,this.marks])for(let t of e.children){let n=t.userData.follow;n&&(t.matrix.copy(n.matrixWorld),t.matrixWorldNeedsUpdate=!0)}}installPicking(){let e=this.renderer.domElement,t=null,n=null;e.addEventListener("pointerdown",r=>{t=r.button===0&&!r.altKey?[r.clientX,r.clientY]:null,n=r.button===2?[r.clientX,r.clientY]:null}),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("pointerup",r=>{r.button!==2||!n||Math.hypot(r.clientX-n[0],r.clientY-n[1])>4||(n=null,!(this.mode!=="select"||this.planePick)&&this.onContext(this.partAt(r.clientX,r.clientY),r.clientX,r.clientY))}),e.addEventListener("pointerup",r=>{if(!t||r.button!==0||Math.hypot(r.clientX-t[0],r.clientY-t[1])>4)return;if(this.planePick){let a=this.planePick;this.pickPlane(null),a(this.planeAt(r.clientX,r.clientY));return}if(this.mode==="measure"){let a=this.probeAt(r.clientX,r.clientY);a==="cut"?this.onMeasureCut():this.onMeasurePick(a);return}let o=e.getBoundingClientRect();this.onPick(this.pickAt((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height)*2+1),{shift:r.shiftKey,ctrl:r.ctrlKey||r.metaKey})});let i=null;e.addEventListener("pointermove",r=>{this.mode!=="measure"&&!this.planePick||r.buttons||(i||requestAnimationFrame(()=>{let o=i;if(i=null,!!o)if(this.planePick){let a=this.planeAt(o[0],o[1]);this.showHover(a?{partId:a.partId,name:a.name,kind:"face",id:a.faceId,type:a.surface,size:null,point:a.point}:null)}else this.mode==="measure"&&this.showHover(this.probe(o[0],o[1]))}),i=[r.clientX,r.clientY])}),e.addEventListener("pointerleave",()=>this.showHover(null)),e.addEventListener("dblclick",r=>{let o=e.getBoundingClientRect();this.raycaster.setFromCamera(new me((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height)*2+1),this.camera);let a=this.firstHit();a&&this.setPivot(a.point.clone())})}setMode(e){this.mode=e,this.updateCursor(),e!=="measure"&&this.showHover(null)}updateCursor(){this.renderer.domElement.style.cursor=this.mode==="measure"||this.planePick?"crosshair":""}probe(e,t){let n=this.probeAt(e,t);return n==="cut"?null:n}probeAt(e,t){let i=this.renderer.domElement.getBoundingClientRect();if(!i.width||!i.height)return null;let r=e-i.left,o=t-i.top;this.camera.updateMatrixWorld();let[a,l]=this.pickSets();return this.probeIn(r,o,i.width,i.height,a)??this.probeIn(r,o,i.width,i.height,l)}probeIn(e,t,n,i,r){if(!r.length)return null;let o=r.flatMap(p=>p.meshes);this.raycaster.setFromCamera(new me(e/n*2-1,-(t/i)*2+1),this.camera);let a=this.visibleHit(o),l=this.nearestVertex(e,t,n,i,r,o);if(l)return l;let c=this.nearestEdge(e,t,n,i,r,o);if(c)return c;let h=this.nearestContour(e,t,n,i,r,o);if(h)return h;if(!a)return null;if(a.cut)return"cut";let u=this.partOf(a.object),d=a.faceIndex!=null?s.faceOfTriangle(u.meta.faces,a.faceIndex):null;return d?{partId:u.meta.partId,name:u.meta.name,kind:"face",id:d.id,type:d.surface,size:d.area??null,point:a.point.toArray()}:null}occluded(e,t){let n=this.camera.position,i=n.distanceTo(e);if(this.camera===this.ortho){let o=this.ortho.getWorldDirection(new A);i=o.dot(e.clone().sub(n)),n=e.clone().addScaledVector(o,-i)}this.raycaster.set(n,e.clone().sub(n).normalize());let r=this.visibleHit(t);return!!r&&r.distance<i-Math.max(.5,i*.002)}nearestVertex(e,t,n,i,r,o){let a=new A,l=new A,c=[];for(let h of r)if(!(!h.meta.vertices?.length||!h.lines.some(u=>u.visible))){h.group.updateMatrixWorld();for(let u of h.meta.vertices){if(a.set(u.p[0],u.p[1],u.p[2]).applyMatrix4(h.group.matrixWorld),this.clipped(a)||(l.copy(a).project(this.camera),l.z>1))continue;let d=Math.hypot((l.x+1)/2*n-e,(1-l.y)/2*i-t);d<=v1&&c.push({part:h,vx:u,d,point:a.clone()})}}c.sort((h,u)=>h.d-u.d);for(let h of c.slice(0,8))if(!this.occluded(h.point,o))return{partId:h.part.meta.partId,name:h.part.meta.name,kind:"vertex",id:h.vx.id,type:"VERTEX",size:null,point:h.point.toArray()};return null}nearestEdge(e,t,n,i,r,o){let a=new A,l=new A,c=new A,h=new A,u=[];for(let d of r)if(d.meta.edges?.length)for(let p of d.lines){if(!p.visible)continue;let g=p.geometry.getAttribute("position");p.updateMatrixWorld();for(let x=0;x+1<g.count;x+=2){if(a.fromBufferAttribute(g,x).applyMatrix4(p.matrixWorld),l.fromBufferAttribute(g,x+1).applyMatrix4(p.matrixWorld),c.copy(a).project(this.camera),h.copy(l).project(this.camera),c.z>1||h.z>1)continue;let m=(c.x+1)/2*n,f=(1-c.y)/2*i,y=(h.x+1)/2*n,b=(1-h.y)/2*i,v=y-m,_=b-f,E=v*v+_*_,S=E?Math.max(0,Math.min(1,((e-m)*v+(t-f)*_)/E)):0,T=Math.hypot(e-m-S*v,t-f-S*_);T<=i0&&u.push({part:d,seg:x/2,d:T,point:a.clone().lerp(l,S)})}}u.sort((d,p)=>d.d-p.d);for(let d of u.slice(0,8)){if(this.clipped(d.point)||this.occluded(d.point,o))continue;let p=s.edgeOfSegment(d.part.meta.edges,d.seg);if(p)return{partId:d.part.meta.partId,name:d.part.meta.name,kind:"edge",id:p.id,type:p.curve,size:p.length??null,point:d.point.toArray()}}return null}nearestContour(e,t,n,i,r,o){if(!this.clip.length||(this.prepareSection(),!this.contour))return null;let a=this.contour.geometry.getAttribute("instanceStart"),l=this.contour.geometry.getAttribute("instanceEnd"),c=new Set(r),h=new A,u=new A,d=new A,p=new A,g=[];for(let x=0;x<this.contourOf.length;x++){let m=this.contourOf[x].part;if(!m||!c.has(m)||(h.fromBufferAttribute(a,x),u.fromBufferAttribute(l,x),d.copy(h).project(this.camera),p.copy(u).project(this.camera),d.z>1||p.z>1))continue;let f=(d.x+1)/2*n,y=(1-d.y)/2*i,b=(p.x+1)/2*n,v=(1-p.y)/2*i,_=b-f,E=v-y,S=_*_+E*E,T=S?Math.max(0,Math.min(1,((e-f)*_+(t-y)*E)/S)):0,w=Math.hypot(e-f-T*_,t-y-T*E);w<=i0&&g.push({k:x,d:w,point:h.clone().lerp(u,T)})}g.sort((x,m)=>x.d-m.d);for(let x of g.slice(0,8)){if(this.occluded(x.point,o))continue;let{part:m,face:f}=this.contourOf[x.k],y=m?.meta.faces.find(b=>b.id===f);if(!(!m||!y))return{partId:m.meta.partId,name:m.meta.name,kind:"face",id:y.id,type:y.surface,size:y.area??null,point:x.point.toArray()}}return null}static edgeOfSegment(e,t){let n=0,i=e.length-1,r=-1;for(;n<=i;){let o=n+i>>1;e[o].segStart<=t?(r=o,n=o+1):i=o-1}return r>=0&&t<e[r].segStart+e[r].segCount?e[r]:null}showHover(e){let t=e?`${e.partId}|${e.kind}|${e.id}`:"";t!==this.hoverKey&&(this.hoverKey=t,this.clearGroup(this.hover),e&&this.addEntity(this.hover,e.partId,e.kind,e.id,16777215,.22,2),this.requestRender())}setMeasureMarks(e){this.clearGroup(this.marks);for(let t of this.overlayItems)t.el.remove();if(this.overlayItems=[],e){for(let t of e.entities)this.addEntity(this.marks,t.partId,t.kind,t.id,lf,.5,3);for(let t of e.lines)this.marks.add(this.fatLines([...t.a,...t.b],t.primary?lf:15132907,t.primary?2.5:1.5,!t.primary));for(let t of e.points)this.addOverlay("v-pt","",t);e.label&&this.addOverlay("v-label",e.label.text,e.label.at)}this.requestRender()}addOverlay(e,t,n){let i=document.createElement("div");i.className=e,i.textContent=t,this.overlay.appendChild(i),this.overlayItems.push({el:i,at:new A(...n)})}addEntity(e,t,n,i,r,o,a){let l=this.parts.get(t);if(!l)return;if(n==="vertex"){let g=l.meta.vertices?.find(y=>y.id===i);if(!g)return;let x=new At;x.setAttribute("position",new It(g.p.slice(0,3),3));let m=new Pi({color:r,size:6+a*3,sizeAttenuation:!1,map:s.dot(),transparent:!0,alphaTest:.2,depthTest:!1}),f=new ns(x,m);f.renderOrder=11,this.attach(f,l.group),e.add(f);return}if(n==="face"){let g=l.meta.faces.find(_=>_.id===i),x=l.meshes.find(_=>_.geometry.index);if(!g||!g.triCount||!x)return;let m=x.geometry.getAttribute("position"),f=x.geometry.index,y=new Float32Array(g.triCount*9);for(let _=0;_<g.triCount*3;_++){let E=f.getX(g.triStart*3+_);y[_*3]=m.getX(E),y[_*3+1]=m.getY(E),y[_*3+2]=m.getZ(E)}let b=new At;b.setAttribute("position",new et(y,3));let v=new xt(b,new Wt({color:r,transparent:!0,opacity:o,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:kt,clippingPlanes:this.clip}));v.renderOrder=3,this.attach(v,x),e.add(v);return}let c=l.meta.edges?.find(g=>g.id===i),h=l.lines[0];if(!c||!h)return;let u=h.geometry.getAttribute("position"),d=[];for(let g=c.segStart;g<c.segStart+c.segCount;g++)for(let x of[g*2,g*2+1])d.push(u.getX(x),u.getY(x),u.getZ(x));let p=this.fatLines(d,r,a,!1,!0);this.attach(p,h),e.add(p)}static dotTexture=null;static dot(){if(!s.dotTexture){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.beginPath(),t.arc(32,32,26,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.lineWidth=8,t.strokeStyle="rgba(0,0,0,0.65)",t.stroke(),s.dotTexture=new Rs(e)}return s.dotTexture}fatLines(e,t,n,i,r=!1){let o=new Bs;o.setPositions(e);let a=new ds({color:t,linewidth:n,depthTest:!1,transparent:!0,dashed:i,dashSize:1.2,gapSize:.9});r&&(a.clippingPlanes=this.clip),a.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(a);let l=new To(o,a);return i&&l.computeLineDistances(),l.renderOrder=10,l}clearGroup(e){for(let t of[...e.children]){e.remove(t);let n=t;n.geometry?.dispose();let i=n.material;i&&(i instanceof ds&&this.lineMats.delete(i),i.dispose())}}setTags(e){for(let t of this.tagItems)t.el.remove();this.tagItems=(e??[]).map(t=>({el:t.el,at:new A(...t.at)}));for(let t of this.tagItems)this.overlay.appendChild(t.el);this.requestRender()}placeOverlay(){if(!this.overlayItems.length&&!this.tagItems.length&&!this.axisItems.length)return;let e=this.container.clientWidth,t=this.container.clientHeight,n=new A;for(let i of[...this.overlayItems,...this.tagItems,...this.axisItems]){n.copy(i.at).project(this.camera);let r=n.z>1||n.x<-1.2||n.x>1.2||n.y<-1.2||n.y>1.2;i.el.hidden=r,r||(i.el.style.transform=`translate(${(n.x+1)/2*e}px, ${(1-n.y)/2*t}px)`)}}select(e){this.setSelection(e?[e]:[],e)}setSelection(e,t){(t!==this.selectedId||e.length!==1)&&this.highlight.clear(),this.selectedIds=new Set(e.filter(n=>this.parts.has(n))),this.selectedId=t&&this.selectedIds.has(t)?t:null,this.applySelection(),this.requestRender()}get selectionIds(){return[...this.selectedIds]}partAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;if(this.modelHidden){let r=this.pickLayer(e,t);return r?this.standIns.find(o=>o.mesh===r.object)?.part?.meta.partId??null:null}this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();return i?this.partOf(i.object)?.meta.partId??null:null}startBox(e){let t=this.container.getBoundingClientRect(),n=document.createElement("div");n.className="v-box",this.container.appendChild(n),this.box={x:e.clientX-t.left,y:e.clientY-t.top,el:n,id:e.pointerId};let i=this.renderer.domElement;try{i.setPointerCapture(e.pointerId)}catch{}let r=a=>this.drawBox(a.clientX-t.left,a.clientY-t.top),o=a=>{i.removeEventListener("pointermove",r),i.removeEventListener("pointerup",o),i.removeEventListener("pointercancel",o);let l=this.box;if(this.box=null,n.remove(),!l||a.type==="pointercancel")return;let c=a.clientX-t.left,h=a.clientY-t.top;Math.hypot(c-l.x,h-l.y)<4||this.onBox(this.partsInRect(Math.min(l.x,c),Math.min(l.y,h),Math.max(l.x,c),Math.max(l.y,h),c<l.x),a.shiftKey||a.ctrlKey||a.metaKey)};i.addEventListener("pointermove",r),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),this.drawBox(this.box.x,this.box.y)}drawBox(e,t){let n=this.box;n&&(n.el.style.left=`${Math.min(n.x,e)}px`,n.el.style.top=`${Math.min(n.y,t)}px`,n.el.style.width=`${Math.abs(e-n.x)}px`,n.el.style.height=`${Math.abs(t-n.y)}px`,n.el.classList.toggle("cross",e<n.x))}partsInRect(e,t,n,i,r){let o=this.container.clientWidth,a=this.container.clientHeight;this.camera.updateMatrixWorld();let l=new A,c=new Set;for(let[h,u]of this.parts){if(!u.group.visible)continue;let d=!1,p=!0,g=0;for(let x of u.meshes){let m=x.geometry.getAttribute("position");if(!m)continue;x.updateMatrixWorld();let f=Math.max(1,Math.floor(m.count/3e3));for(let y=0;y<m.count;y+=f){l.fromBufferAttribute(m,y).applyMatrix4(x.matrixWorld).project(this.camera);let b=(l.x+1)/2*o,v=(1-l.y)/2*a,_=l.z<=1&&b>=e&&b<=n&&v>=t&&v<=i;if(g++,_?d=!0:p=!1,r&&d||!r&&!p)break}if(r&&d||!r&&!p)break}g&&(r?d:p)&&c.add(h)}if(r)for(let u=0;u<=12;u++)for(let d=0;d<=12;d++){let p=e+(n-e)*u/12,g=t+(i-t)*d/12;this.raycaster.setFromCamera(new me(p/o*2-1,-(g/a)*2+1),this.camera);let x=this.firstHit(),m=x?this.partOf(x.object)?.meta.partId:void 0;m&&c.add(m)}return[...this.parts.keys()].filter(h=>c.has(h))}applySelection(){for(let[e,t]of this.parts)for(let n of t.meshes){let i=n.material;i.emissive?.setHex(this.selectedIds.has(e)?5910016:0);let r=i.userData.baseColor,o=r instanceof Fe?r:i.userData.baseColor=i.color.clone();this.animHighlight.has(e)?i.color.copy(o).lerp(s.highlightColor,.65):i.color.copy(o)}}get selection(){return this.selectedId}resize(){let e=this.container.clientWidth,t=this.container.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1);let n=this.renderer.getPixelRatio();this.paint.width=Math.round(e*n),this.paint.height=Math.round(t*n);for(let i of this.lineMats)i.resolution.set(e,t);this.persp.aspect=e/t,this.persp.updateProjectionMatrix(),this.ortho.left=-e/t,this.ortho.right=e/t,this.ortho.updateProjectionMatrix(),this.requestRender()}requestRender(){this.renderQueued||(this.renderQueued=!0,requestAnimationFrame(()=>{this.renderQueued=!1,this.pivot.position.copy(this.controls.target),this.prepareSection(),this.renderer.render(this.scene,this.camera),this.placeOverlay(),this.paintLive(),this.cube?.render()}))}snapshot(){let e=this.selectedId,t=this.selectedIds;this.selectedId=null,this.selectedIds=new Set,this.applySelection(),this.highlight.visible=!1,this.hover.visible=!1,this.marks.visible=!1;let n=this.pivot.visible;this.pivot.visible=!1,this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=document.createElement("canvas");try{this.paintSnapshot(i)}finally{this.selectedId=e,this.selectedIds=t,this.applySelection(),this.highlight.visible=!this.modelHidden,this.hover.visible=!0,this.marks.visible=!0,this.pivot.visible=n,this.requestRender()}return i}paintSnapshot(e){let t=this.renderer.domElement;e.width=t.width,e.height=t.height;let n=e.getContext("2d");if(!n||!e.width||!e.height)return;let i=e.width,r=e.height,o=i*.52,a=r*.44,l=Math.min(o,i-o)/Math.min(a,r-a),c=Math.hypot(Math.max(o,i-o)/l,Math.max(a,r-a)),h=c*l;n.save(),n.translate(o,a),n.scale(1,c/h);let u=n.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,"#272c34"),u.addColorStop(.6,"#1b1e23"),u.addColorStop(1,"#16181c"),n.fillStyle=u,n.fillRect(-o,-a*h/c,i,r*h/c),n.restore(),n.drawImage(t,0,0),this.painter&&this.painter(n,i,r,d=>this.project(d,i,r))}thumbnail(e=360,t=240){let n=this.renderer.domElement;if(!this.parts.size||!n.width||!n.height)return null;let i=this.clip.length>0;i&&(this.clip.length=0,this.caps.visible=!1,this.contour&&(this.contour.visible=!1)),this.renderer.render(this.scene,this.camera),i&&(this.clip.push(this.plane),this.caps.visible=!0,this.contour&&(this.contour.visible=!0),this.requestRender());let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");if(!o)return null;let a=o.createRadialGradient(e/2,t*.45,0,e/2,t*.45,e*.7);a.addColorStop(0,"#272c34"),a.addColorStop(1,"#1b1e23"),o.fillStyle=a,o.fillRect(0,0,e,t);let l=Math.min(e/n.width,t/n.height),c=n.width*l,h=n.height*l;return o.drawImage(n,0,0,n.width,n.height,(e-c)/2,(t-h)/2,c,h),r.toDataURL("image/jpeg",.82)}setSection(e){e?(this.plane.normal.set(e.normal[0],e.normal[1],e.normal[2]).normalize(),this.plane.constant=e.constant,this.clip.length||this.clip.push(this.plane)):this.clip.length=0,this.syncSection(),this.requestRender()}get section(){return this.clip.length?{normal:this.plane.normal.toArray(),constant:this.plane.constant}:null}extent(e,t){let n=new A(e[0],e[1],e[2]).normalize(),i=1/0,r=-1/0,o=a=>{for(let l of a){let c=l.pos;for(let h=0;h<c.length;h+=3){let u=n.x*c[h]+n.y*c[h+1]+n.z*c[h+2];u<i&&(i=u),u>r&&(r=u)}}};for(let[a,l]of this.parts)(t?!t.includes(a):!l.group.visible)||o(this.worldOf(l));if(!t)for(let a of this.standIns)a.mesh.visible&&o(this.standInWorld(a));return i<=r?[i,r]:null}pickPlane(e){this.planePick=e,this.updateCursor(),e||this.showHover(null)}get pickingPlane(){return!!this.planePick}planeAt(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();if(!i||i.cut||!i.face||i.faceIndex==null)return null;let r=this.partOf(i.object),o=s.faceOfTriangle(r.meta.faces,i.faceIndex);if(!o)return null;let a=i.face.normal.clone().transformDirection(i.object.matrixWorld),l=a.toArray().map(h=>Math.abs(h)<1e-6?0:Math.abs(Math.abs(h)-1)<1e-6?Math.sign(h):h);a.fromArray(l).normalize();let c=o.center&&o.surface==="PLANE"?new A(...o.center).applyMatrix4(r.group.matrixWorld):i.point;return{partId:r.meta.partId,name:r.meta.name,faceId:o.id,surface:o.surface,normal:a.toArray(),point:c.toArray()}}worldOf(e){return e.world||(e.group.updateMatrixWorld(!0),e.world=s.worldTriangles(e.meshes,e.meshes.find(t=>t.geometry.index))),e.world}standInWorld(e){return e.world||(e.mesh.updateWorldMatrix(!0,!1),e.world=s.worldTriangles([e.mesh])),e.world}static worldTriangles(e,t){let n=new A;return e.map(i=>{let r=i.geometry.getAttribute("position"),o=new Float32Array(r.count*3);for(let l=0;l<r.count;l++)n.fromBufferAttribute(r,l).applyMatrix4(i.matrixWorld),o[l*3]=n.x,o[l*3+1]=n.y,o[l*3+2]=n.z;let a=i.geometry.index?i.geometry.index.array:Array.from({length:r.count},(l,c)=>c);return{pos:o,idx:a,faces:i===t}})}syncSection(){let e=this.clip.length>0,t=0,n=(i,r)=>{for(let o of i.stencils)o.visible=r,o.renderOrder=s0+2*t;i.plate.visible=r,i.plate.renderOrder=s0+2*t+1,r&&t++};for(let[i,r]of this.parts){let o=r.meshes[0]?.material,a=e&&!this.wire&&r.group.visible&&r.meta.solid!==!1&&!this.ghosted.has(i)&&!!o&&!o.userData.baseTransparent;a&&!r.cap&&(r.cap=this.makeCap(r.meshes,o.color)),r.cap&&n(r.cap,a)}for(let i of this.standIns){let r=e&&!this.wire&&i.mesh.visible&&i.part?.meta.solid!==!1&&!(i.part&&this.ownGhost(i.part.meta.partId));r&&!i.cap&&(i.cap=this.makeCap([i.mesh],_1)),i.cap&&n(i.cap,r)}e&&this.placeCaps(),this.contourDirty=!0}makeCap(e,t){let n=[];for(let l of e)for(let c of[!0,!1]){let h=c?hd:ud,u=new Wt({side:c?en:yn,depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:da,stencilFail:h,stencilZFail:h,stencilZPass:h});u.clippingPlanes=this.clip;let d=new xt(l.geometry,u);d.raycast=()=>{},l.add(d),n.push(d)}let i=new Wt({color:t.clone().multiplyScalar(.72),side:kt,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,stencilWrite:!0,stencilRef:0,stencilFunc:dd,stencilFail:Xa,stencilZFail:Xa,stencilZPass:Xa}),r=window.devicePixelRatio||1,o=new A(this.caps.children.length%2?-1:1,7*r,.6*r);i.onBeforeCompile=l=>{l.uniforms.uHatch={value:o},l.fragmentShader=`uniform vec3 uHatch;
`+l.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float hu = (gl_FragCoord.x * uHatch.x + gl_FragCoord.y) * 0.70710678;
        float hd = abs(mod(hu, uHatch.y) - 0.5 * uHatch.y);
        gl_FragColor.rgb *= 1.0 - 0.45 * smoothstep(0.5 * uHatch.y - uHatch.z - 0.6, 0.5 * uHatch.y - uHatch.z + 0.6, hd);`)};let a=new xt(s.plateGeometry,i);return a.raycast=()=>{},a.onAfterRender=l=>l.clearStencil(),this.caps.add(a),{stencils:n,plate:a}}static plateGeometry=new is(1,1);placeCaps(){let e=this.plane.projectPoint(this.center,new A),t=new Ft().setFromUnitVectors(new A(0,0,1),this.plane.normal),n=this.radius*4;for(let i of this.caps.children)i.position.copy(e),i.quaternion.copy(t),i.scale.set(n,n,1)}clearCaps(){for(let e of[...this.parts.values(),...this.standIns])e.cap&&(s.dropCap(e.cap),e.cap=void 0);this.caps.clear(),this.setContour(null)}static dropCap(e){for(let t of e.stencils)t.removeFromParent(),t.material.dispose();e.plate.removeFromParent(),e.plate.material.dispose()}prepareSection(){this.contourDirty&&(this.contourDirty=!1,this.setContour(this.clip.length?this.computeContour():null))}computeContour(){let e=this.plane.normal,t=this.plane.constant,n=[],i=[],r=(a,l,c,h,u)=>{let d=h/(h-u);n.push(a[l]+(a[c]-a[l])*d,a[l+1]+(a[c+1]-a[l+1])*d,a[l+2]+(a[c+2]-a[l+2])*d)},o=(a,l)=>{for(let c of a){let{pos:h,idx:u}=c,d=null;for(let p=0;p+2<u.length;p+=3){let g=u[p]*3,x=u[p+1]*3,m=u[p+2]*3,f=e.x*h[g]+e.y*h[g+1]+e.z*h[g+2]+t,y=e.x*h[x]+e.y*h[x+1]+e.z*h[x+2]+t,b=e.x*h[m]+e.y*h[m+1]+e.z*h[m+2]+t,v=f>=0,_=y>=0,E=b>=0;if(v===_&&_===E)continue;v!==_&&r(h,g,x,f,y),_!==E&&r(h,x,m,y,b),E!==v&&r(h,m,g,b,f);let S=p/3;l&&c.faces&&!(d&&S>=d.triStart&&S<d.triStart+d.triCount)&&(d=s.faceOfTriangle(l.meta.faces,S)),i.push({part:l,face:l&&c.faces&&d?d.id:-1})}}};for(let[a,l]of this.parts)!l.group.visible||this.ghosted.has(a)||o(this.worldOf(l),l);for(let a of this.standIns)!a.mesh.visible||a.part&&this.ownGhost(a.part.meta.partId)||o(this.standInWorld(a),null);return{flat:n,of:i}}setContour(e){if(this.contour&&(this.scene.remove(this.contour),this.contour.geometry.dispose(),this.lineMats.delete(this.contour.material),this.contour.material.dispose(),this.contour=null),this.contourOf=e?.of??[],!e||!e.flat.length)return;let t=new Bs;t.setPositions(e.flat);let n=new ds({color:b1,linewidth:1.6});n.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(n),this.contour=new To(t,n),this.contour.renderOrder=y1,this.contour.raycast=()=>{},this.scene.add(this.contour)}explodeParts(){return[...this.parts.values()].map(e=>{let t=new tt().setFromObject(e.group).translate(e.offset.clone().negate()),n=e.meta.axis,i=Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&Math.hypot(n[0],n[1],n[2])>1e-9?new A(n[0],n[1],n[2]).normalize():null,r=null;if(i){let h=1/0,u=-1/0,d=i.dot(e.offset);for(let p of this.worldOf(e))for(let g=0;g<p.pos.length;g+=3){let x=i.x*p.pos[g]+i.y*p.pos[g+1]+i.z*p.pos[g+2]-d;x<h&&(h=x),x>u&&(u=x)}h<=u&&(r=[h,u])}let o=[],a=h=>{if(!Array.isArray(h)||h.length!==3||!h.every(Number.isFinite))return;let u=Math.hypot(h[0],h[1],h[2]);if(u<1e-9)return;let d=h.map(p=>p/u);o.some(p=>Math.abs(p[0]*d[0]+p[1]*d[1]+p[2]*d[2])>.9995)||o.push(d)},l=e.meta.faces.filter(h=>h.surface==="PLANE"&&h.normal&&h.area),c=Math.max(0,...l.map(h=>h.area));for(let h of e.meta.faces)(h.surface==="CYLINDER"||h.surface==="CONE")&&a(h.axis);for(let h of l)h.area>=g1*c&&a(h.normal);return{id:e.meta.partId,group:e.meta.group??null,role:e.meta.role,min:t.min.toArray(),max:t.max.toArray(),axis:i?i.toArray():null,span:r,dirs:o}})}async explodeRays(e,t,n,i,r={}){let o=performance.now(),a=()=>performance.now()-o>=x1,l=async Q=>(r.progress?.(Q),await new Promise(ne=>setTimeout(ne,0)),o=performance.now(),!r.signal?.aborted),c=e.flatMap(Q=>{let ne=this.parts.get(Q);return ne?[{id:Q,p:ne,w:this.worldOf(ne)}]:[]}),h=0,u=0;for(let Q of c)for(let ne of Q.w)h+=ne.pos.length/3,u+=ne.idx.length;let d=new Float32Array(h*3),p=new Uint32Array(u),g=[],x=[],m=0,f=0;for(let Q of c){g.push(m);let ne=f,oe=Q.p.offset;for(let _e of Q.w){for(let Oe=0;Oe<_e.pos.length;Oe+=3)d[m*3+Oe]=_e.pos[Oe]-oe.x,d[m*3+Oe+1]=_e.pos[Oe+1]-oe.y,d[m*3+Oe+2]=_e.pos[Oe+2]-oe.z;for(let Oe=0;Oe<_e.idx.length;Oe++)p[f+Oe]=_e.idx[Oe]+m;m+=_e.pos.length/3,f+=_e.idx.length}x.push({id:Q.id,i0:ne,i1:f})}let y=Q=>{let ne=0,oe=g.length-1;for(;ne<oe;){let _e=ne+oe+1>>1;g[_e]<=Q?ne=_e:oe=_e-1}return c[ne].id},b=t.map(()=>new Map);if(!u)return b;if(!await l(0))return null;let v=p.slice(),_=new At;_.setAttribute("position",new et(d,3)),_.setIndex(new et(p,1));let E=new $h(_),S=x.reduce((Q,ne)=>{let oe=(ne.i1-ne.i0)/3;return Q+(oe?Math.ceil(oe/Math.max(1,Math.ceil(oe/i.samples))):0)},0)||1,T=0,w=(Q,ne,oe,_e,Oe,ae)=>{let Be=Q.get(ne);Be||(Be=new Map,Q.set(ne,Be));let j=Be.get(oe);j?(j.dist=Math.min(j.dist,_e),j.touch+=Oe,j.inside+=ae):Be.set(oe,{dist:_e,touch:Oe,inside:ae})},M=new Set,C=t.map(Q=>new A(Q[0],Q[1],Q[2]).normalize()),L=new In,N=new A,k=new A,U=new A,F=new A,ee=new A,X=new A;for(let Q of x){let ne=(Q.i1-Q.i0)/3;if(!ne)continue;let oe=Math.max(1,Math.min(n0.length,Math.floor(i.samples/ne))),_e=Math.max(1,Math.ceil(ne/i.samples));for(let Oe=0;Oe<ne;Oe+=_e){if(a()&&!await l(T/S))return _.dispose(),null;T++;let ae=Q.i0+Oe*3;N.fromArray(d,v[ae]*3),k.fromArray(d,v[ae+1]*3),U.fromArray(d,v[ae+2]*3),F.subVectors(k,N).cross(ee.subVectors(U,N));let Be=F.length();if(!(Be<1e-12)){F.divideScalar(Be);for(let j=0;j<oe;j++){let[ie,$,ye]=n0[j];X.set(0,0,0).addScaledVector(N,ie).addScaledVector(k,$).addScaledVector(U,ye).addScaledVector(F,-i.eps);for(let pe=0;pe<C.length;pe++){L.origin.copy(X),L.direction.copy(C[pe]),M.clear();for(let Le of E.raycast(L,kt).sort((O,P)=>O.distance-P.distance)){if(!Le.face)continue;let O=y(Le.face.a);if(O===Q.id)continue;let P=!M.has(O)&&Le.face.normal.dot(C[pe])>0?1:0;M.add(O),w(b[pe],Q.id,O,Le.distance,Le.distance<i.touch?1:0,P),w(b[n[pe]],O,Q.id,Le.distance,0,P)}}}}}}return _.dispose(),b}setOffsets(e,t=null){for(let[n,i]of this.parts){let r=e?.get(n),o=new A(r?.[0]??0,r?.[1]??0,r?.[2]??0);o.equals(i.offset)||(i.offset.copy(o),i.group.position.copy(i.base).add(i.offset),i.group.updateMatrixWorld(!0),i.world=void 0)}this.legs=e?t:null,this.follow(),this.updateExtent(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender()}setTrails(e){this.showTrails=e,this.syncTrails(),this.requestRender()}syncTrails(){if(this.clearGroup(this.trails),!this.showTrails)return;let e=[],t=new A;for(let[o,a]of this.parts){let l=this.legs?.get(o),c=l?new A(l[0],l[1],l[2]):a.offset;!a.group.visible||c.length()<this.radius*.001||(new tt().setFromObject(a.group).getCenter(t),e.push(t.x-c.x,t.y-c.y,t.z-c.z,t.x,t.y,t.z))}if(!e.length)return;let n=new Bs;n.setPositions(e);let i=new ds({color:9279395,linewidth:1.2,transparent:!0,opacity:.85,dashed:!0,dashSize:this.radius/50,gapSize:this.radius/70});i.clippingPlanes=this.clip,i.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(i);let r=new To(n,i);r.computeLineDistances(),r.raycast=()=>{},this.trails.add(r)}static highlightColor=new Fe(lf);setPoses(e){let t=new A,n=new Ft,i=new A,r=!1;for(let o of this.parts.values()){let a=e?.get(o.meta.partId)??null;!a&&!o.pose||a&&o.pose&&a.equals(o.pose)||(o.pose=a?a.clone():void 0,a?a.decompose(t,n,i):(t.set(0,0,0),n.identity()),o.group.position.copy(o.base).add(t).add(o.offset),o.group.quaternion.copy(n),o.group.updateMatrixWorld(!0),o.world=void 0,r=!0)}r&&(this.follow(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender())}setAnimState(e){let t=(i,r)=>i.size===r.size&&[...i].every(o=>r.has(o)),n=e??{hidden:new Set,ghost:new Set,highlight:new Set};t(n.hidden,this.animHidden)&&t(n.ghost,this.animGhost)&&t(n.highlight,this.animHighlight)||(this.animHidden=new Set(n.hidden),this.animGhost=new Set(n.ghost),this.animHighlight=new Set(n.highlight),this.applyVisibility(),this.applyDisplay(),this.applySelection(),this.requestRender())}setCamera(e,t){this.anim?.stop();let n=e.clone().sub(t),i=n.length();this.placeAt(t,i>1e-9?n.divideScalar(i):new A(0,-1,0),i),this.controls.update(),this.fitClip(),this.requestRender()}setPainter(e){this.painter=e,this.requestRender()}project(e,t,n){let i=e.clone().project(this.camera);return i.z>1?null:{x:(i.x+1)/2*t,y:(1-i.y)/2*n}}paintLive(){let e=this.paint.getContext("2d");e&&(e.clearRect(0,0,this.paint.width,this.paint.height),this.painter&&this.painter(e,this.paint.width,this.paint.height,t=>this.project(t,this.paint.width,this.paint.height)))}restPoint(e,t){let n=t.clone().sub(e.offset);return e.pose?n.applyMatrix4(e.pose.clone().invert()):n}setModelHidden(e){this.modelHidden!==e&&(this.modelHidden=e,this.highlight.visible=!e,this.applyVisibility(),this.requestRender())}addLayer(e){this.scene.add(e),this.requestRender()}removeLayer(e){this.scene.remove(e),this.requestRender()}get clipPlanes(){return this.clip}setStandIns(e){for(let t of this.standIns)t.cap&&s.dropCap(t.cap);this.standIns=(e??[]).map(t=>({mesh:t.mesh,name:t.name,lines:t.lines??[]})),this.linkStandIns(),this.updateExtent(),this.applyVisibility(),this.fitClip(),this.requestRender()}standInsMoved(){for(let e of this.standIns)e.world=void 0;this.contourDirty=!0,this.requestRender()}linkStandIns(){let e=new Map;for(let t of this.parts.values()){let n=e.get(t.meta.name);n?n.push(t):e.set(t.meta.name,[t])}for(let t of this.standIns)t.part=e.get(t.name)?.shift()}pickLayer(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.camera);let i=this.standIns.filter(o=>o.mesh.visible),r=o=>!!o.part&&this.ownGhost(o.part.meta.partId);return this.visibleHit(i.filter(o=>!r(o)).map(o=>o.mesh))??this.visibleHit(i.filter(r).map(o=>o.mesh))??null}pickObjects(e,t,n){let i=this.renderer.domElement.getBoundingClientRect();return!i.width||!i.height?null:(this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new me((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.camera),this.raycaster.intersectObjects(n,!0).find(r=>!this.clipped(r.point))??null)}resizeTo(e,t){this.container.style.width=`${e}px`,this.container.style.height=`${t}px`,this.resize()}partPose(e){let t=this.parts.get(e);return t?{center:new tt().setFromObject(t.group).getCenter(new A).toArray().map(i=>+i.toFixed(3)),quaternion:t.group.quaternion.toArray().map(i=>+i.toFixed(4))}:null}animViewState(){return{hidden:[...this.animHidden],ghost:[...this.animGhost],highlight:[...this.animHighlight],modelHidden:this.modelHidden,painter:!!this.painter}}explodeState(){let e={};for(let[n,i]of this.parts)i.offset.lengthSq()>0&&(e[n]=i.offset.toArray().map(r=>+r.toFixed(4)));let t=this.trails.children[0];return{offsets:e,trails:t?t.geometry.getAttribute("instanceStart").count:0,radius:this.radius}}facesOf(e){return this.parts.get(e)?.meta.faces??[]}edgesOf(e){let t=this.parts.get(e),n=t?.lines[0];if(!t||!n)return[];let i=n.geometry.getAttribute("position"),r=this.renderer.domElement.getBoundingClientRect();return this.camera.updateMatrixWorld(),n.updateMatrixWorld(),(t.meta.edges??[]).map(o=>{let a=o.segStart+Math.floor(o.segCount/2),l=new A().fromBufferAttribute(i,a*2).applyMatrix4(n.matrixWorld),c=new A().fromBufferAttribute(i,a*2+1).applyMatrix4(n.matrixWorld),h=l.clone().lerp(c,.5),u=h.clone().project(this.camera);return{id:o.id,curve:o.curve,length:o.length,mid:h.toArray(),screen:{x:r.left+(u.x+1)/2*r.width,y:r.top+(1-u.y)/2*r.height}}})}verticesOf(e){return(this.parts.get(e)?.meta.vertices??[]).map(t=>({id:t.id,p:t.p,screen:this.screenAt(t.p)}))}partLook(e){let t=this.parts.get(e)?.meshes[0]?.material;return t?{opacity:t.opacity,depthWrite:t.depthWrite}:null}viewState(){let e=this.camera.position.clone().sub(this.controls.target),t=this.controls.mouseButtons;return{target:this.controls.target.toArray(),dir:e.clone().normalize().toArray(),dist:this.viewDist(),near:this.camera.near,far:this.camera.far,zoomToCursor:this.controls.zoomToCursor,animating:!!this.anim,projection:this.projection,navigation:this.nav,zoomSpeed:this.controls.zoomSpeed,buttons:[t.LEFT,t.MIDDLE,t.RIGHT]}}axesState(){return{on:this.showAxes,objects:this.axes.children.length,labels:this.axisItems.filter(e=>!e.el.hidden).map(e=>e.el.textContent),len:this.axisItems[0]?this.axisItems[0].at.x/1.08:0}}sectionState(){this.prepareSection();let e=[...this.parts.values()].filter(i=>i.cap?.plate.visible).map(i=>i.meta.partId),t=[...this.parts.values()].every(i=>i.meshes.every(r=>r.material.clippingPlanes===this.clip)),n=this.contour?.geometry.boundingBox;return{plane:this.section,capped:e,contour:this.contourOf.length,contourBox:n?[n.min.toArray(),n.max.toArray()]:null,clipped:t,picking:!!this.planePick}}layerState(){return this.prepareSection(),this.standIns.map(e=>({name:e.name,partId:e.part?.meta.partId??null,visible:e.mesh.visible,opacity:e.mesh.material.opacity,capped:!!e.cap?.plate.visible,edges:e.lines.some(t=>t.visible)}))}pixels(e,t,n=6){this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=this.renderer.domElement,r=i.getBoundingClientRect(),o=document.createElement("canvas");o.width=i.width,o.height=i.height;let a=o.getContext("2d");a.drawImage(i,0,0);let l=i.width/r.width,c=Math.round((e-r.left)*l),h=Math.round((t-r.top)*l),u=Math.round(n*l),d=a.getImageData(c-u,h-u,2*u+1,2*u+1).data,p=255,g=0,x=0,m=[0,0,0],f=d.length/4;for(let y=0;y<d.length;y+=4){let b=.299*d[y]+.587*d[y+1]+.114*d[y+2];p=Math.min(p,b),g=Math.max(g,b),x+=b,m[0]+=d[y]/f,m[1]+=d[y+1]/f,m[2]+=d[y+2]/f}return this.requestRender(),{mean:x/f,span:g-p,rgb:m.map(Math.round)}}cubeScreen(e){return this.cube?this.cube.screenOf(e):null}screenAt(e){this.camera.updateMatrixWorld();let t=new A(...e).project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(t.x+1)/2*n.width,y:n.top+(1-t.y)/2*n.height}}partSize(e){let t=this.parts.get(e);if(!t)return null;let n=new tt().setFromObject(t.group).getSize(new A);return[+n.x.toFixed(3),+n.y.toFixed(3),+n.z.toFixed(3)]}screenOf(e,t){let n=this.facesOf(e).find(o=>o.id===t);this.camera.updateMatrixWorld();let i=new A(...n.center).applyMatrix4(this.parts.get(e).group.matrixWorld).project(this.camera),r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(i.x+1)/2*r.width,y:r.top+(1-i.y)/2*r.height}}};var r0=`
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
`;var jh={"3D view":"Khung nh\xECn 3D","Add the disassembly order to the agent's input":"Th\xEAm th\u1EE9 t\u1EF1 th\xE1o r\u1EDDi v\xE0o \xF4 nh\u1EADp c\u1EE7a agent",Arrow:"M\u0169i t\xEAn","Arrow: drag from start to tip (with Shift: in 15\xB0 steps)":"M\u0169i t\xEAn: k\xE9o t\u1EEB g\u1ED1c \u0111\u1EBFn \u0111\u1EA7u m\u0169i (gi\u1EEF Shift: nh\u1EA3y 15\xB0)",Back:"Sau",Black:"\u0110en","Blank canvas":"N\u1EC1n tr\u1ED1ng",Blue:"Xanh d\u01B0\u01A1ng",Bottom:"D\u01B0\u1EDBi",COLOR:"M\xC0U",Cancel:"H\u1EE7y","Cancel the preparation and close the tool (Escape)":"H\u1EE7y b\u01B0\u1EDBc chu\u1EA9n b\u1ECB v\xE0 \u0111\xF3ng c\xF4ng c\u1EE5 (Escape)",Canvas:"N\u1EC1n v\u1EBD","Choose any color in the color dialog":"Ch\u1ECDn m\u1ED9t m\xE0u b\u1EA5t k\u1EF3 trong h\u1ED9p tho\u1EA1i m\xE0u",Circle:"H\xECnh tr\xF2n","Circle or ellipse (with Shift: circle)":"H\xECnh tr\xF2n ho\u1EB7c elip (gi\u1EEF Shift: h\xECnh tr\xF2n)","Click a side, edge or corner: view from there. Drag to rotate the view.":"B\u1EA5m v\xE0o m\u1ED9t m\u1EB7t, c\u1EA1nh ho\u1EB7c g\xF3c \u0111\u1EC3 nh\xECn t\u1EEB \u0111\xF3. K\xE9o \u0111\u1EC3 xoay khung nh\xECn.","Close exploded view":"\u0110\xF3ng h\xECnh t\xE1ch r\u1EDDi","Close exploded view (puts the model back together)":"\u0110\xF3ng h\xECnh t\xE1ch r\u1EDDi (gh\xE9p m\xF4 h\xECnh l\u1EA1i nh\u01B0 c\u0169)",Color:"M\xE0u","Color (also applies to the selected shape)":"M\xE0u (\xE1p d\u1EE5ng lu\xF4n cho h\xECnh \u0111ang ch\u1ECDn)","Custom color \u2026":"M\xE0u t\xF9y ch\u1ECDn \u2026","Cut away the other side":"C\u1EAFt b\u1ECF ph\xEDa b\xEAn kia",Cyan:"L\u1EE5c lam",DISPLAY:"HI\u1EC2N TH\u1ECA","Default view":"G\xF3c nh\xECn m\u1EB7c \u0111\u1ECBnh","Default view (isometric)":"G\xF3c nh\xECn m\u1EB7c \u0111\u1ECBnh (tr\u1EE5c \u0111o)",Delete:"X\xF3a","Delete the selected shape (Del)":"X\xF3a h\xECnh \u0111ang ch\u1ECDn (Del)","Discard the drawing (Escape)":"B\u1ECF b\u1EA3n v\u1EBD (Escape)",Display:"Hi\u1EC3n th\u1ECB","Display: edges, wireframe, transparent, origin and axes, and views":"Hi\u1EC3n th\u1ECB: c\u1EA1nh, khung d\xE2y, trong su\u1ED1t, g\u1ED1c t\u1ECDa \u0111\u1ED9 v\xE0 tr\u1EE5c, c\xE1c g\xF3c nh\xECn",Distance:"Kho\u1EA3ng c\xE1ch","Double-click the model to set the pivot. The mouse wheel zooms to the mouse position, the right mouse button pans. \u201CFit\u201D next to the cube resets.":"B\u1EA5m \u0111\xFAp v\xE0o m\xF4 h\xECnh \u0111\u1EC3 \u0111\u1EB7t t\xE2m xoay. Con l\u0103n chu\u1ED9t ph\xF3ng to thu nh\u1ECF t\u1EA1i v\u1ECB tr\xED con tr\u1ECF, chu\u1ED9t ph\u1EA3i \u0111\u1EC3 k\xE9o ngang. N\xFAt \u201CV\u1EEBa khung\u201D c\u1EA1nh kh\u1ED1i l\u1EADp ph\u01B0\u01A1ng s\u1EBD \u0111\u1EB7t l\u1EA1i.","Draw on a blank canvas instead of the viewer image":"V\u1EBD tr\xEAn n\u1EC1n tr\u1ED1ng thay v\xEC \u1EA3nh c\u1EE7a khung nh\xECn",Edges:"C\u1EA1nh","Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm":"Nh\u1EADp m\u1ED9t gi\xE1 tr\u1ECB ho\u1EB7c ph\xE9p t\xEDnh (20 - 2.5, 1.5 in, 1-1/2 in) r\u1ED3i nh\u1EA5n Enter. Ph\xEDm m\u0169i t\xEAn: 1 mm, gi\u1EEF Shift: 10 mm, gi\u1EEF Alt: 0,1 mm",Explode:"T\xE1ch r\u1EDDi","Explode: pull the parts apart for display, standard parts along their axis":"T\xE1ch r\u1EDDi: k\xE9o c\xE1c chi ti\u1EBFt ra xa nhau \u0111\u1EC3 xem, chi ti\u1EBFt ti\xEAu chu\u1EA9n d\u1ECBch d\u1ECDc theo tr\u1EE5c c\u1EE7a n\xF3","Exploded view":"H\xECnh t\xE1ch r\u1EDDi","Explosion distance in percent":"Kho\u1EA3ng c\xE1ch t\xE1ch r\u1EDDi, t\xEDnh theo ph\u1EA7n tr\u0103m",Face:"M\u1EB7t",Fit:"V\u1EEBa khung","Fit all":"V\u1EEBa to\xE0n b\u1ED9","Fit the exploded model into the view":"\u0110\u01B0a to\xE0n b\u1ED9 m\xF4 h\xECnh \u0111\xE3 t\xE1ch r\u1EDDi v\xE0o khung nh\xECn","Flip side":"\u0110\u1ED5i ph\xEDa",Front:"Tr\u01B0\u1EDBc",Green:"Xanh l\xE1",Grid:"L\u01B0\u1EDBi","If a shape is selected, it gets the color right away.":"N\u1EBFu \u0111ang ch\u1ECDn m\u1ED9t h\xECnh, h\xECnh \u0111\xF3 \u0111\u1ED5i sang m\xE0u n\xE0y ngay.",Left:"Tr\xE1i",Line:"\u0110\u01B0\u1EDDng th\u1EB3ng","Line: drag from start to end (with Shift: in 15\xB0 steps)":"\u0110\u01B0\u1EDDng th\u1EB3ng: k\xE9o t\u1EEB \u0111i\u1EC3m \u0111\u1EA7u \u0111\u1EBFn \u0111i\u1EC3m cu\u1ED1i (gi\u1EEF Shift: nh\u1EA3y 15\xB0)","Look at section":"Nh\xECn v\xE0o m\u1EB7t c\u1EAFt","Look straight at the cut face":"Nh\xECn th\u1EB3ng v\xE0o m\u1EB7t c\u1EAFt","Mark up":"\u0110\xE1nh d\u1EA5u","Mark up the viewer image and send it to the agent":"\u0110\xE1nh d\u1EA5u l\xEAn \u1EA3nh khung nh\xECn r\u1ED3i g\u1EEDi cho agent",Markup:"\u0110\xE1nh d\u1EA5u","Markup color":"M\xE0u \u0111\xE1nh d\u1EA5u","Markup text":"Ch\u1EEF \u0111\xE1nh d\u1EA5u",Measure:"\u0110o","Measure needs the exact geometry service, which the Rust app does not host yet":"Ch\u1EE9c n\u0103ng \u0111o c\u1EA7n d\u1ECBch v\u1EE5 h\xECnh h\u1ECDc ch\xEDnh x\xE1c, \u1EE9ng d\u1EE5ng Rust ch\u01B0a ch\u1EA1y d\u1ECBch v\u1EE5 n\xE0y","One step back (assemble)":"L\xF9i m\u1ED9t b\u01B0\u1EDBc (l\u1EAFp l\u1EA1i)","One step forward (disassemble)":"Ti\u1EBFn m\u1ED9t b\u01B0\u1EDBc (th\xE1o ra)",Orange:"Cam","Origin and axes":"G\u1ED1c t\u1ECDa \u0111\u1ED9 v\xE0 tr\u1EE5c","Origin and axes: X red, Y green, Z blue":"G\u1ED1c t\u1ECDa \u0111\u1ED9 v\xE0 tr\u1EE5c: X \u0111\u1ECF, Y xanh l\xE1, Z xanh d\u01B0\u01A1ng","Parallel to a planar face: then click the face in the model":"Song song v\u1EDBi m\u1ED9t m\u1EB7t ph\u1EB3ng: sau \u0111\xF3 b\u1EA5m v\xE0o m\u1EB7t \u0111\xF3 tr\xEAn m\xF4 h\xECnh",Paths:"\u0110\u01B0\u1EDDng \u0111i",Pen:"B\xFAt","Pen: draw freely":"B\xFAt: v\u1EBD t\u1EF1 do",Pink:"H\u1ED3ng","Plane normal to the X axis":"M\u1EB7t ph\u1EB3ng vu\xF4ng g\xF3c v\u1EDBi tr\u1EE5c X","Plane normal to the Y axis":"M\u1EB7t ph\u1EB3ng vu\xF4ng g\xF3c v\u1EDBi tr\u1EE5c Y","Plane normal to the Z axis":"M\u1EB7t ph\u1EB3ng vu\xF4ng g\xF3c v\u1EDBi tr\u1EE5c Z","Play assembly":"Ph\xE1t qu\xE1 tr\xECnh l\u1EAFp","Play disassembly":"Ph\xE1t qu\xE1 tr\xECnh th\xE1o","Play the assembly step by step":"Ph\xE1t qu\xE1 tr\xECnh l\u1EAFp t\u1EEBng b\u01B0\u1EDBc","Play the disassembly step by step":"Ph\xE1t qu\xE1 tr\xECnh th\xE1o t\u1EEBng b\u01B0\u1EDBc","Playback speed":"T\u1ED1c \u0111\u1ED9 ph\xE1t","Position of the section plane":"V\u1ECB tr\xED m\u1EB7t ph\u1EB3ng c\u1EAFt",Rectangle:"H\xECnh ch\u1EEF nh\u1EADt","Rectangle (with Shift: square)":"H\xECnh ch\u1EEF nh\u1EADt (gi\u1EEF Shift: h\xECnh vu\xF4ng)",Red:"\u0110\u1ECF","Remove section":"B\u1ECF m\u1EB7t c\u1EAFt",Right:"Ph\u1EA3i","Save as PNG in .soma/feedback/ and add its path to the agent's input":"L\u01B0u th\xE0nh PNG trong .soma/feedback/ v\xE0 th\xEAm \u0111\u01B0\u1EDDng d\u1EABn v\xE0o \xF4 nh\u1EADp c\u1EE7a agent",Section:"M\u1EB7t c\u1EAFt","Section plane":"M\u1EB7t ph\u1EB3ng c\u1EAFt","Section: cut the model open at a plane (normal to X, Y, Z or parallel to a face)":"M\u1EB7t c\u1EAFt: c\u1EAFt m\u1EDF m\xF4 h\xECnh t\u1EA1i m\u1ED9t m\u1EB7t ph\u1EB3ng (vu\xF4ng g\xF3c v\u1EDBi X, Y, Z ho\u1EB7c song song v\u1EDBi m\u1ED9t m\u1EB7t)",Select:"Ch\u1ECDn","Select: click a shape and drag it. Corners scale (Shift: keep aspect ratio), the dot on top rotates (Shift: 15\xB0 steps), Del deletes, double-click edits text":"Ch\u1ECDn: b\u1EA5m v\xE0o m\u1ED9t h\xECnh r\u1ED3i k\xE9o. K\xE9o g\xF3c \u0111\u1EC3 \u0111\u1ED5i k\xEDch th\u01B0\u1EDBc (Shift: gi\u1EEF t\u1EC9 l\u1EC7), ch\u1EA5m ph\xEDa tr\xEAn \u0111\u1EC3 xoay (Shift: nh\u1EA3y 15\xB0), Del \u0111\u1EC3 x\xF3a, b\u1EA5m \u0111\xFAp \u0111\u1EC3 s\u1EEDa ch\u1EEF","Send the order to the agent":"G\u1EEDi th\u1EE9 t\u1EF1 cho agent","Send to agent":"G\u1EEDi cho agent","Show dashed paths from the assembled position to the current position":"Hi\u1EC7n \u0111\u01B0\u1EDDng n\xE9t \u0111\u1EE9t t\u1EEB v\u1ECB tr\xED \u0111\xE3 l\u1EAFp \u0111\u1EBFn v\u1ECB tr\xED hi\u1EC7n t\u1EA1i","Step back":"L\xF9i m\u1ED9t b\u01B0\u1EDBc","Step forward":"Ti\u1EBFn m\u1ED9t b\u01B0\u1EDBc","Structure tree":"C\xE2y c\u1EA5u tr\xFAc",Text:"Ch\u1EEF","Text: click the spot, type, Enter. Click a text to edit it":"Ch\u1EEF: b\u1EA5m v\xE0o v\u1ECB tr\xED, g\xF5 n\u1ED9i dung r\u1ED3i nh\u1EA5n Enter. B\u1EA5m v\xE0o ch\u1EEF c\xF3 s\u1EB5n \u0111\u1EC3 s\u1EEDa",Tools:"C\xF4ng c\u1EE5",Top:"Tr\xEAn",Transparent:"Trong su\u1ED1t","Turn the grid on and off. It is part of the image, lines, arrows and shapes snap to it (Alt while dragging: free)":"B\u1EADt ho\u1EB7c t\u1EAFt l\u01B0\u1EDBi. L\u01B0\u1EDBi l\xE0 m\u1ED9t ph\u1EA7n c\u1EE7a \u1EA3nh, \u0111\u01B0\u1EDDng th\u1EB3ng, m\u0169i t\xEAn v\xE0 h\xECnh s\u1EBD b\xE1m v\xE0o l\u01B0\u1EDBi (gi\u1EEF Alt khi k\xE9o: t\u1EF1 do)",Undo:"Ho\xE0n t\xE1c","Undo (Ctrl Z), redo with Ctrl Y":"Ho\xE0n t\xE1c (Ctrl Z), l\xE0m l\u1EA1i b\u1EB1ng Ctrl Y",VIEW:"G\xD3C NH\xCCN","View cube":"Kh\u1ED1i l\u1EADp ph\u01B0\u01A1ng g\xF3c nh\xECn",Violet:"T\xEDm",White:"Tr\u1EAFng",Wireframe:"Khung d\xE2y",Yellow:"V\xE0ng",Model:"M\xF4 h\xECnh","Show all":"Hi\u1EC7n t\u1EA5t c\u1EA3","Hide all":"\u1EA8n t\u1EA5t c\u1EA3"},cf="en",l0=["title","aria-label","placeholder"],o0=new WeakMap,a0=new WeakMap,ul=!1;function c0(s){let e=s.nodeValue??"",t=o0.get(s),n=t!==void 0&&(e===t||e===jh[t.trim()])?t:e,i=n.trim();if(!i)return;let r=cf==="vi"?jh[i]:void 0,o=r===void 0?n:n.replace(i,r);(r!==void 0||t!==void 0)&&o0.set(s,n),o!==e&&(s.nodeValue=o)}function h0(s){let e=a0.get(s);for(let t of l0){let n=s.getAttribute(t);if(n===null)continue;let i=e?.[t],r=i!==void 0&&(n===i||n===jh[i])?i:n,o=cf==="vi"?jh[r]:void 0;(o!==void 0||i!==void 0)&&(e||a0.set(s,e={}),e[t]=r);let a=o??r;a!==n&&s.setAttribute(t,a)}}function hf(s){if(s.nodeType===Node.TEXT_NODE){c0(s);return}if(s.nodeType!==Node.ELEMENT_NODE)return;let e=s;if(!(e.tagName==="SCRIPT"||e.tagName==="STYLE")){h0(e);for(let t=e.firstChild;t;t=t.nextSibling)hf(t)}}var Kh=new MutationObserver(s=>{if(!ul){ul=!0;try{for(let e of s)e.type==="characterData"?c0(e.target):e.type==="attributes"?h0(e.target):e.addedNodes.forEach(hf)}finally{Kh.takeRecords(),ul=!1}}});function u0(s){cf=s,ul=!0;try{hf(document.body),document.title="LazyCAD viewer"}finally{Kh.takeRecords(),ul=!1}Kh.disconnect(),Kh.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[...l0]})}var S1={PLANE:"plane",CYLINDER:"cylinder",CONE:"cone",SPHERE:"sphere",TORUS:"torus",BSPLINE:"freeform",BEZIER:"freeform",REVOLUTION:"revolved",EXTRUSION:"extruded",OFFSET:"offset",OTHER:"other",LINE:"line",CIRCLE:"circle",ELLIPSE:"ellipse",HYPERBOLA:"hyperbola",PARABOLA:"parabola",VERTEX:"point"},d0={face:"Face",edge:"Edge",vertex:"Point"},uf=(s,e=!1)=>s.kind==="vertex"?e?"point":"Point":e?`${d0[s.kind].toLowerCase()} (${p0(s.type)})`:`${d0[s.kind]} \xB7 ${p0(s.type)}`,Go=2,fs="mm",Zh=(s,e)=>s.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),Jh=s=>fs==="in"?Zh(s/Vt,Ka(Go)):Zh(s,Go),T1=s=>s.map((e,t)=>`${"XYZ"[t]} ${pf(Jh(Math.abs(e)<5e-4?0:e))}`).join(" \xB7 "),p0=s=>S1[s]??s.toLowerCase(),oi=s=>`${Jh(s)} ${fs}`,f0=s=>fs==="in"?`${Zh(s/Vt**2,Ka(Go))} in\xB2`:`${Zh(s,Go)} mm\xB2`,m0=s=>`${s.toLocaleString("en-US",{maximumFractionDigits:1})}\xB0`,pf=s=>s.replace(/^-/,"\u2212"),Ws=s=>(Math.abs(s)<5e-4?0:s).toFixed(3),dl=s=>`${Ws(s)} mm${fs==="in"?` (${(s/Vt).toFixed(4)} in)`:""}`,A1=s=>`${Ws(s)} mm\xB2${fs==="in"?` (${(s/Vt**2).toFixed(4)} in\xB2)`:""}`,R1=s=>`${_r(s.map(e=>+e.toFixed(3)))}${fs==="in"?` mm = ${_r(s.map(e=>+(e/Vt).toFixed(4)))} in`:""}`,_r=s=>`(${s.map(e=>+(Math.abs(e)<5e-7?0:e).toFixed(4)).join(", ")})`;function df(s){let e=Math.hypot(s[0],s[1],s[2])||1;for(let t=0;t<3;t++)if(Math.abs(Math.abs(s[t])/e-1)<1e-6)return`${s[t]>0?"+":"\u2212"}${"XYZ"[t]}`;return`(${s.map(t=>pf((t/e).toLocaleString("en-US",{maximumFractionDigits:3}))).join(" \xB7 ")})`}var C1=(s,e)=>[(s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2],g0=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1],s[2]-e[2])<.001,Qh=class{constructor(e,t){this.ui=e;this.deps=t;e.button.addEventListener("click",()=>this.setActive(!this.active)),e.close.addEventListener("click",()=>this.setActive(!1)),e.again.addEventListener("click",()=>this.reset()),e.agent.addEventListener("click",()=>{let n=this.agentText();n&&t.insert(n)}),t.viewer.onMeasurePick=n=>void this.pick(n),t.viewer.onMeasureCut=()=>{this.note="The section face itself cannot be measured. Click near its edge to pick the face that was cut.",this.render()},window.addEventListener("keydown",n=>{!this.active||n.key!=="Escape"||n.defaultPrevented||n.target?.closest?.("#terminals, #code-view, input, textarea, .menu")||(n.preventDefault(),this.a?this.reset():this.setActive(!1))}),this.render()}active=!1;a=null;b=null;result=null;error="";busy=!1;seq=0;warm=!1;note="";prep=null;prepSeq=0;phase="";prepT0=0;prepTick;get isActive(){return this.active}setDecimals(e){e!==Go&&(Go=e,this.render(),this.result&&this.drawMarks())}setUnits(e){e!==fs&&(fs=e,this.render(),this.result&&this.drawMarks())}setActive(e){this.active=e,this.ui.button.setAttribute("aria-pressed",String(e)),this.ui.viewerEl.classList.toggle("measuring",e),this.deps.viewer.setMode(e?"measure":"select"),this.clear(),e?this.prepare():this.endPrepare(),this.render()}reset(){this.clear(),this.active&&this.prepare(),this.render()}prepare(){let e=this.deps.build();if(this.endPrepare(),!e){let r=this.deps.noGeometry?.();r&&(this.error=r);return}let t=this.prepSeq,n=this.deps.source(),i=this.deps.viewer.partList().length;this.prepT0=performance.now(),this.prepTick=setInterval(()=>{let r=this.ui.body.querySelector(".mc-load-time");r&&(r.textContent=this.prepSeconds())},1e3),this.phase="Starting the measuring service \u2026",this.prep=(async()=>{let r=await window.soma.measure.start().catch(o=>({ok:!1,error:String(o),stale:!1}));if(t===this.prepSeq&&!(r.ok&&(this.phase=`Loading geometry (${i} ${i===1?"part":"parts"}) \u2026`,this.render(),r=await window.soma.measure.prepare(n,e).catch(o=>({ok:!1,error:String(o),stale:!1})),t!==this.prepSeq))){if(r.rebuilt){this.endPrepare(),this.render(),this.deps.reload();return}r.ok?this.warm=!0:!r.stale&&!this.a&&(this.error=r.error??"The measuring service could not be prepared."),this.endPrepare(),this.render()}})()}endPrepare(){this.prepSeq++,this.prep=null,this.phase="",clearInterval(this.prepTick)}clear(){this.a=this.b=null,this.result=null,this.error="",this.busy=!1,this.seq++,this.deps.viewer.setMeasureMarks(null)}async pick(e){if(this.note="",!e){this.a?this.reset():this.render();return}let t=this.a&&!this.b&&this.a.partId===e.partId&&this.a.kind===e.kind&&this.a.id===e.id;!this.a||this.b||t?(this.a=e,this.b=null):this.b=e,this.result=null,this.error="",this.deps.viewer.setMeasureMarks({entities:this.entities(),points:[],lines:[]}),await this.query()}entities(){return[this.a,this.b].filter(e=>!!e).map(e=>({partId:e.partId,kind:e.kind,id:e.id}))}async query(){let e=this.deps.build();if(!e){this.error=this.deps.noGeometry?.()??"This version has no geometry to measure. Building it again helps.",this.render();return}let t=++this.seq;if(this.busy=!0,this.render(),this.prep&&(await this.prep,t!==this.seq))return;let n=r=>({part:r.partId,kind:r.kind,id:r.id,point:r.point,check:r.size??void 0}),i;try{i=await window.soma.measure.query(this.deps.source(),{build:e,a:n(this.a),...this.b?{b:n(this.b)}:{}})}catch(r){i={ok:!1,error:r instanceof Error?r.message:String(r)}}t===this.seq&&(this.busy=!1,this.warm=!0,i.ok&&i.result?(this.result=i.result,this.drawMarks()):i.rebuilt?(this.a=this.b=null,this.deps.viewer.setMeasureMarks(null),this.note="The model was rebuilt outside the app (for example by the agent). The new version is loaded now, please click again.",this.deps.reload()):(this.error=i.error??"The measurement failed.",i.stale&&(this.a=this.b=null,this.deps.viewer.setMeasureMarks(null))),this.render())}primary(e){let t=e.pair;if(!t)return null;if(t.planes)return{label:"Distance between planes",span:t.planes};let n=e.a.type==="CIRCLE"&&e.b?.type==="CIRCLE";return t.axes?{label:n?"Distance between centers":"Distance between axes",span:t.axes}:t.toPlane?{label:"Distance to plane",span:t.toPlane}:t.toAxis?{label:"Distance to axis",span:t.toAxis}:t.toLine?{label:"Distance to line",span:t.toLine}:e.a.kind==="vertex"&&e.b?.kind==="vertex"&&t.points?{label:"Distance between points",span:t.points}:{label:"Shortest distance",span:t.min}}headline(e){return e.kind==="vertex"?e.point?T1(e.point):null:e.radius!=null&&(e.type==="CYLINDER"||e.type==="CIRCLE"||e.type==="SPHERE")?`\xD8 ${oi(2*e.radius)}`:e.kind==="edge"&&e.length!=null?oi(e.length):e.area!=null?f0(e.area):null}drawMarks(){let e=this.result,t=[e.a.point,e.b?.point].filter(o=>!!o),n=[],i,r=this.primary(e);if(r){n.push({a:r.span.p1,b:r.span.p2,primary:!0}),i={at:C1(r.span.p1,r.span.p2),text:oi(r.span.value)};let o=e.pair?.points;o&&!(g0(o.p1,r.span.p1)&&g0(o.p2,r.span.p2))&&n.push({a:o.p1,b:o.p2})}else{let o=this.headline(e.a),a=e.a.type==="CIRCLE"&&e.a.center?e.a.center:e.a.point??this.a?.point;o&&a&&(i={at:a,text:o})}this.deps.viewer.setMeasureMarks({entities:this.entities(),points:t,lines:n,label:i})}render(){let{card:e,body:t,again:n,agent:i}=this.ui;if(e.hidden=!this.active,!this.active)return;let r=[],o=a=>q("div",{className:"mc-hint",textContent:a});if(this.phase&&r.push(this.loadingRow()),this.error&&!this.busy)r.push(q("div",{className:"mc-err",textContent:this.error}));else if(!this.a)r.push(o("Click a point, an edge or a face. A second click measures distance and angle to the first."));else if(this.busy)r.push(o(this.phase?"Measuring as soon as the geometry is loaded.":this.warm?"Measuring \u2026":"Measuring \u2026 The first time, the measuring service starts, which takes a few seconds."));else if(this.result&&!this.result.b)r.push(...this.entityRows(this.result.a,!0)),r.push(o("Click a second element for distance and angle."));else if(this.result?.b&&this.result.pair){let a=this.result,l=this.result.pair,c=this.primary(a);if(r.push(q("div",{className:"mc-main"},q("span",{textContent:c.label}),q("b",{textContent:oi(c.span.value)}))),c.span!==l.min&&Math.abs(c.span.value-l.min.value)>5e-4&&r.push(this.row("Shortest distance",oi(l.min.value))),l.points){c.span!==l.points&&r.push(this.row("Point to point",oi(l.points.value)));let h=l.points.delta??[0,0,0];r.push(q("div",{className:"mc-sub",textContent:h.map((u,d)=>`\u0394${"XYZ"[d]} ${pf(Jh(u))}`).join(" \xB7 ")}))}l.angle!=null&&r.push(this.row("Angle",l.angle<1e-6?"0\xB0 (parallel)":m0(l.angle))),r.push(q("div",{className:"mc-sep"})),r.push(this.entityLine("A",a.a),this.entityLine("B",a.b))}this.note&&r.push(q("div",{className:"mc-hint warn",textContent:this.note})),t.replaceChildren(...r),n.disabled=!this.a,i.disabled=!this.result}loadingRow(){return q("div",{className:"mc-load"},q("div",{className:"mc-load-hd"},q("span",{className:"spin"},it("spin",14,2.4)),q("span",{className:"grow",textContent:this.phase}),q("span",{className:"c3 mc-load-time",textContent:this.prepSeconds()})),q("div",{className:"vb-bar indet"},q("div")))}prepSeconds(){let e=Math.round((performance.now()-this.prepT0)/1e3);return e?`${e} s`:""}row(e,t){return q("div",{className:"mc-row"},q("span",{textContent:e}),q("span",{className:"v",textContent:t}))}entityLine(e,t){let n=this.headline(t);return q("div",{className:"mc-ent"},q("b",{textContent:e}),q("span",{textContent:`${uf(t,!0)} \xB7 ${t.name??t.part}${n?` \xB7 ${n}`:""}`}))}entityRows(e,t){let n=[q("div",{className:"mc-title"},q("b",{textContent:uf(e)}),q("span",{className:"c2",textContent:e.name??e.part}))];e.kind==="vertex"&&e.point&&e.point.forEach((r,o)=>n.push(this.row("XYZ"[o],oi(Math.abs(r)<5e-4?0:r).replace(/^-/,"\u2212")))),e.radius!=null&&n.push(this.row("Diameter",`\xD8 ${oi(2*e.radius)}`),this.row("Radius",oi(e.radius))),e.majorRadius!=null&&e.minorRadius!=null&&n.push(this.row("Radii",`${oi(e.majorRadius)} \xB7 ${oi(e.minorRadius)}`)),e.semiAngle!=null&&n.push(this.row("Half angle",m0(Math.abs(e.semiAngle)))),e.axis&&n.push(this.row("Axis",df(e.axis.dir))),e.normal&&n.push(this.row("Normal",df(e.normal))),e.dir&&n.push(this.row("Direction",df(e.dir))),e.kind==="edge"&&e.length!=null&&n.push(this.row(e.type==="CIRCLE"&&e.closed===!1?"Arc length":"Length",oi(e.length))),e.area!=null&&n.push(this.row("Area",f0(e.area)));let i=t?this.deps.part(e.part)?.bbox:void 0;if(i){let r=[0,1,2].map(o=>i[1][o]-i[0][o]);n.push(q("div",{className:"mc-sep"}),this.row("Part (X \xD7 Y \xD7 Z)",r.map(o=>Jh(o)).join(" \xD7 ")+` ${fs}`))}return n}agentText(){let e=this.result;if(!e)return null;let t=a=>`part "${a.name??a.part}" ${uf(a,!0)}`,n=a=>{let l=[];return a.kind==="vertex"&&a.point?[`position ${R1(a.point)}`]:(a.radius!=null&&l.push(`diameter ${dl(2*a.radius)}`),a.axis&&l.push(`axis ${_r(a.axis.dir)} through ${_r(a.axis.point)}`),a.normal&&l.push(`normal ${_r(a.normal)}`),a.dir&&l.push(`direction ${_r(a.dir)}`),a.kind==="edge"&&a.length!=null&&l.push(`length ${dl(a.length)}`),a.area!=null&&l.push(`area ${A1(a.area)}`),a.point&&l.push(`clicked at ${_r(a.point.map(c=>+c.toFixed(3)))}`),l)};if(!e.b||!e.pair)return`[Measurement: ${t(e.a)}, ${n(e.a).join(", ")}] `;let i=e.pair,r=this.primary(e),o=[`${r.label} ${dl(r.span.value)}`];return r.span!==i.min&&Math.abs(r.span.value-i.min.value)>5e-4&&o.push(`shortest distance ${dl(i.min.value)}`),i.points&&r.span===i.points?o.push(`dX ${Ws(i.points.delta?.[0]??0)}, dY ${Ws(i.points.delta?.[1]??0)}, dZ ${Ws(i.points.delta?.[2]??0)}`):i.points&&o.push(`point to point ${dl(i.points.value)} (dX ${Ws(i.points.delta?.[0]??0)}, dY ${Ws(i.points.delta?.[1]??0)}, dZ ${Ws(i.points.delta?.[2]??0)})`),i.angle!=null&&o.push(`angle ${i.angle.toFixed(1)}\xB0`),`[Measurement: ${t(e.a)} and ${t(e.b)}: ${o.join(", ")}] `}state(){return{active:this.active,a:this.a,b:this.b,busy:this.busy,preparing:!!this.prep,phase:this.phase,error:this.error,result:this.result,text:this.ui.body.textContent,agentText:this.agentText()}}};var x0=`/* Generated by scripts/extract-cards-css.mjs from app/src/renderer/style.css. Do not edit by hand. */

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
`;var I1={PLANE:"plane",CYLINDER:"cylinder",CONE:"cone",SPHERE:"sphere",TORUS:"torus",BSPLINE:"freeform",BEZIER:"freeform",REVOLUTION:"surface of revolution",EXTRUSION:"extruded surface",OFFSET:"offset surface",OTHER:"other"},L1={Timeout:"Time limit exceeded",PythonStart:"Python could not be started",NoResult:"Build without result"},b0=s=>s?I1[s]??s.toLowerCase():"face",v0=(s,e=1)=>s.toLocaleString("en-US",{maximumFractionDigits:e});function D1(s){if(s.names.length>1){let i=s.names.map(r=>`"${r}"`);return`[Selection: ${s.names.length} parts${s.inFile}: ${i.slice(0,40).join(", ")}${i.length>40?` and ${i.length-40} more`:""}] `}if(!s.names.length)return null;let e=s.part,t=[`part "${s.name}"${s.group?` in group "${s.group}"`:""}${s.inFile}`];if(e?.file&&e.line){let i=e.end_line&&e.end_line>=e.line?e.end_line:e.line;t.push(`${e.file} ${i!==e.line?"lines":"line"} ${e.line}${i!==e.line?"-"+i:""}`)}let n=s.pick;if(n?.faceId!=null){let i=n.area!=null?`, ${n.area.toFixed(1)} mm\xB2${s.inch?` (${(n.area/Vt**2).toFixed(3)} in\xB2)`:""}`:"",r=`(${n.point.map(o=>o.toFixed(1)).join(", ")}) mm${s.inch?` = (${n.point.map(o=>(o/Vt).toFixed(3)).join(", ")}) in`:""}`;t.push(`clicked face: ${b0(n.surface)}${i}, point ${r}`)}return`[Selection: ${t.join(", ")}] `}function N1(s){return s?`[Build error: ${s.file?`${s.file}${s.line?` line ${s.line}`:""}: `:""}${s.message.replace(/\s+/g," ").trim().slice(0,400)}] `:null}var k1=`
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
</div>`,U1=`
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
</div>`;function _0(s){let{viewer:e,tree:t,post:n}=s;document.head.append(Object.assign(document.createElement("style"),{textContent:x0})),G("cards").prepend(...y0(k1)),G("viewer").append(...y0(U1));let i=q("div",{className:"menu",id:"menu-ctx"});i.setAttribute("role","menu"),i.hidden=!0,document.body.append(i),ch();let r=G("btn-measure");r.disabled=!1,r.title="Measure: click a face or edge, a second click measures distance and angle (exact values)";let o=null,a="live",l=new URL("/model/.soma/model.map.json",location.href).href,c="mm",h=null,u=null,d=null,p=!1,g=O=>o?.parts.find(P=>P.id===O),x=O=>e.partList().find(P=>P.id===O),m=O=>g(O)?.name??x(O)?.name??O,f=()=>t.render(),y=new Map,b=0,v=()=>!!window.ipc;function _(O,P){return v()?new Promise(Ee=>{let we=++b;y.set(we,Ee),n({type:"ext",op:O,rid:we,...P})}):Promise.resolve({ok:!1,error:"The viewer runs without the app, so there is no measuring service."})}let E={start:()=>_("measure_start",{}),prepare:(O,P)=>_("measure_prepare",{source:O,build:P}),query:(O,P)=>_("measure_query",{source:O,req:P})};async function S(){if(!l){o=null;return}try{let O=await fetch(`${l}?t=${Date.now()}`);o=O.ok?await O.json():null}catch{o=null}}let T=new Map;async function w(O){let P=T.get(O);if(P===void 0){let Ee=await fetch(new URL(`/model/${O.split("/").map(encodeURIComponent).join("/")}?t=${Date.now()}`,location.href).href);if(!Ee.ok)throw new Error(String(Ee.status));P=await Ee.text(),T.set(O,P)}return P}function M(O,P,Ee){return O.map((we,ge)=>{let ce=P+ge,Ye=q("div",{className:"cl"+(ce>=Ee.from&&ce<=Ee.to?" "+Ee.kind:"")},q("span",{className:"ln",textContent:String(ce)}),q("span",{textContent:we}));return Ye.dataset.line=String(ce),Ye})}let C=new Qh({card:G("measure-card"),body:G("measure-body"),button:r,close:G("btn-measure-close"),again:G("btn-measure-again"),agent:G("btn-measure-agent"),viewerEl:G("viewer")},{viewer:e,source:()=>a,build:()=>o?.build??null,noGeometry:()=>o?.mesh?"Mesh files (STL, 3MF, AMF, OBJ) have no CAD geometry, so they cannot be measured. Open the STEP file or the model to measure.":null,reload:()=>n({type:"ext",op:"reload_model"}),part:O=>g(O),insert:O=>n({type:"insert",text:O})});r.addEventListener("click",()=>{C.isActive&&s.stopExplode()});let L=O=>c==="in"?`${v0(O/Vt**2,3)} in\xB2`:`${v0(O)} mm\xB2`,N=()=>d?` in the file ${d}`:"",k=O=>({from:O.line,to:O.end_line&&O.end_line>=O.line?O.end_line:O.line});function U(){let O=s.picked();if(!O.length)return null;let P=u?.partId??O.at(-1);return D1({names:O.map(m),part:g(P),name:m(P),group:x(P)?.group??null,pick:u?.pick??null,inch:c==="in",inFile:N()})}let F=O=>{O&&n({type:"insert",text:O})};async function ee(){let O=G("selcard"),P=s.picked();if(!u||!P.length){O.hidden=!0;return}if(P.length>1){G("sel-name").textContent=`${P.length} parts selected`,G("sel-name").title="",G("sel-swatch").style.background="var(--acc)";let H=P.map(m);G("info").textContent=H.slice(0,6).join(", ")+(H.length>6?` and ${H.length-6} more`:""),G("code").replaceChildren(),G("btn-sel-code").disabled=!0,O.hidden=!1;return}let{partId:Ee,pick:we}=u,ge=x(Ee),ce=g(Ee);G("sel-name").textContent=(ce?.name??ge?.name??Ee)+(ge?.role==="reference"?" (reference)":ge?.role==="hardware"?" (purchased part)":""),G("sel-name").title=ge?.group?`Group ${ge.group}`:"",G("sel-swatch").style.background=ge?.color??"";let Ye=we?.faceId!=null?["Face",b0(we.surface),...we.area!=null?[L(we.area)]:[]]:we?.cut?["Cut face","whole part"]:["whole part"];G("info").textContent=Ye.join(" \xB7 ");let Ce=G("code"),Ke=!!(ce?.file&&ce.line);if(G("btn-sel-code").disabled=!Ke,O.hidden=!1,!Ke){Ce.replaceChildren();return}let{from:_t,to:Je}=k(ce),D=Math.min(Je,_t+3),R=q("div",{className:"ph"},q("span",{textContent:ce.file}),q("span",{textContent:`${Je!==_t?"Lines":"Line"} ${_t}${Je!==_t?"\u2013"+Je:""}`}));try{let H=(await w(ce.file)).split(/\r?\n/);if(u?.partId!==Ee)return;Ce.replaceChildren(R,...M(H.slice(_t-1,D),_t,{from:_t,to:Je,kind:"hl"})),Je>D&&Ce.append(q("div",{className:"ph",textContent:`\u2026 to line ${Je}`}))}catch{Ce.replaceChildren(R,q("div",{className:"ph",textContent:`${ce.file} not readable`}))}}let X=(O,P)=>n({type:"ext",op:"open_code",file:O,line:P});G("btn-sel-close").addEventListener("click",()=>s.setPicked([],null)),G("btn-sel-code").addEventListener("click",()=>{let O=u?g(u.partId):void 0;O?.file&&O.line&&X(O.file,O.line)}),G("btn-sel-agent").addEventListener("click",()=>F(U()));let Q=()=>q("div",{className:"msep"}),ne=O=>q("div",{className:"mh",textContent:O}),oe=(O,P,Ee)=>{let we=O.filter(ge=>!!ge);we.length&&(i.replaceChildren(...we),ki.at(i,P,Ee))};function _e(O){let P=[...s.picked()];if(O==="showAll")e.showAll();else if(P.length)O==="hide"?(e.setVisible(P,!1),s.setPicked([],null)):O==="isolate"?e.isolate(P):e.setGhosted(P,!P.every(Ee=>e.isGhosted(Ee)));else{yo("Select parts first: click in the model or the tree, Ctrl or Shift for more, Alt + drag for a box.","info");return}f()}function Oe(O,P,Ee){let we=s.picked();if(we.length>1&&we.includes(O)){Be(P,Ee);return}(u?.partId!==O||we.length!==1)&&s.setPicked([O],O);let ge=g(O),ce=e.isVisible(O),Ye=e.isGhosted(O);oe([ne(ge?.name??x(O)?.name??O),Xt("Isolate",{icon:"target",kbd:"I",onClick:()=>{e.isolate(O),f()}}),e.hiddenCount?Xt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>{e.showAll(),f()}}):null,Xt(ce?"Hide":"Show",{icon:ce?"eyeoff":"eye",kbd:ce?"H":"",onClick:()=>{e.setVisible(O,!ce),f()}}),Xt(Ye?"Not transparent":"Transparent",{icon:"ghost",kbd:"T",onClick:()=>{e.setGhosted(O,!Ye),f()}}),Xt("Zoom to part",{icon:"fit",onClick:()=>e.focusPart(O)}),Q(),Xt("Show code",{icon:"code",disabled:!(ge?.file&&ge.line),onClick:()=>{ge?.file&&ge.line&&X(ge.file,ge.line)}}),Xt("Send to agent",{icon:"send",onClick:()=>F(U())})],P,Ee)}function ae(O,P,Ee,we){let ge=O.some(Ye=>e.isVisible(Ye)),ce=O.every(Ye=>e.isGhosted(Ye));oe([ne(`${P} \xB7 ${O.length} part${O.length===1?"":"s"}`),Xt("Isolate",{icon:"target",onClick:()=>{e.isolate(O),f()}}),e.hiddenCount?Xt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>{e.showAll(),f()}}):null,Xt(ge?"Hide":"Show",{icon:ge?"eyeoff":"eye",onClick:()=>{e.setVisible(O,!ge),f()}}),Xt(ce?"Not transparent":"Transparent",{icon:"ghost",onClick:()=>{e.setGhosted(O,!ce),f()}}),Xt("Zoom to group",{icon:"fit",onClick:()=>e.setView("fit",O)})],Ee,we)}function Be(O,P){let Ee=[...s.picked()],we=Ee.every(ge=>e.isGhosted(ge));oe([ne(`${Ee.length} parts selected`),Xt(`Isolate ${Ee.length} parts`,{icon:"target",kbd:"I",onClick:()=>_e("isolate")}),Xt(`Hide ${Ee.length} parts`,{icon:"eyeoff",kbd:"H",onClick:()=>_e("hide")}),e.hiddenCount?Xt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>_e("showAll")}):null,Xt(we?"Not transparent":"Transparent",{icon:"ghost",kbd:"T",onClick:()=>_e("ghost")}),Xt("Zoom to selection",{icon:"fit",onClick:()=>e.setView("fit",Ee)}),Q(),Xt("Send to agent",{icon:"send",onClick:()=>F(U())}),Xt("Clear selection",{icon:"x",kbd:"Esc",onClick:()=>s.setPicked([],null)})],O,P)}function j(O,P){oe([e.hiddenCount?Xt("Show all",{icon:"eye",kbd:"Shift H",onClick:()=>_e("showAll")}):null,s.picked().length?Xt("Clear selection",{icon:"x",kbd:"Esc",onClick:()=>s.setPicked([],null)}):null],O,P)}window.addEventListener("keydown",O=>{if(O.ctrlKey||O.altKey||O.metaKey||O.repeat||s.markupActive()||O.target?.closest?.("input, textarea, select, [contenteditable=true]"))return;let P=O.key.toLowerCase();if(P==="h"&&O.shiftKey)_e("showAll");else{if(O.shiftKey)return;P==="h"?_e("hide"):P==="i"?_e("isolate"):P==="t"?_e("ghost"):O.key==="Escape"&&s.picked().length&&!O.defaultPrevented&&!C.isActive&&s.setPicked([],null)}});async function ie(){let O=h,P=G("errcard");if(G("viewer").classList.toggle("dim",!!O&&e.partList().length>0),!O){P.hidden=!0;return}let Ee=O.at?` \xB7 ${new Date(O.at).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}`:"";G("err-where").textContent=`${O.file?`${O.file}${O.line?`, line ${O.line}`:""}`:L1[O.kind]??O.kind}${Ee}`,G("err-msg").textContent=O.message,G("err-trace").textContent=O.traceback,G("btn-err-details").disabled=!O.traceback,G("btn-err-code").disabled=!O.file,P.hidden=!1;let we=G("err-code");if(we.hidden=!0,O.file&&O.line)try{T.delete(O.file);let ge=(await w(O.file)).split(/\r?\n/);if(h!==O)return;let ce=Math.max(1,O.line-1),Ye=Math.min(ge.length,O.line+2);we.replaceChildren(...M(ge.slice(ce-1,Ye),ce,{from:O.line,to:O.line,kind:"er"})),we.hidden=!1}catch{}}G("btn-err-code").addEventListener("click",()=>{h?.file&&X(h.file,h.line??1)}),G("btn-err-agent").addEventListener("click",()=>F(N1(h))),G("btn-err-details").addEventListener("click",()=>{let O=G("err-trace");O.hidden=!O.hidden,G("btn-err-details").setAttribute("aria-expanded",String(!O.hidden))}),G("btn-err-fold").addEventListener("click",()=>{let O=G("errcard").classList.toggle("folded");G("btn-err-fold").setAttribute("aria-expanded",String(!O)),G("btn-err-fold").setAttribute("aria-label",O?"Expand message":"Collapse message")});let $=new ResizeObserver(()=>{let O=Math.max(G("preview-banner").offsetHeight,G("file-banner").offsetHeight);O&&G("viewer").style.setProperty("--bn-h",`${O}px`)});$.observe(G("preview-banner")),$.observe(G("file-banner"));function ye(O,P){O==="preview"?(p=!!P,G("preview-banner").hidden=!P,G("viewer").classList.toggle("preview",!!P),P&&(G("bn-title").textContent=P.title,G("bn-sub").textContent=P.sub,G("bn-sub").title=P.sub,G("btn-restore").hidden=!P.restorable)):O==="file"&&(G("file-banner").hidden=!P,G("viewer").classList.toggle("fileview",!!P),d=P?P.title.replace(/^Viewing /,""):null,P&&(G("fb-title").textContent=P.title,G("fb-title").title=P.title,G("fb-sub").textContent=P.sub,G("fb-hint").textContent=P.hint??"")),ie()}G("btn-live").addEventListener("click",()=>n({type:"ext",op:"back_to_model"})),G("btn-restore").addEventListener("click",()=>n({type:"ext",op:"restore"})),G("btn-file-back").addEventListener("click",()=>n({type:"ext",op:"back_to_model"}));async function pe(){let O=o?.build,P=e.partList()[0];if(!O||!P){n({type:"ext",op:"selftest_result",ok:!1,error:"no build id or no part",source:a});return}let Ee=await E.prepare(a,O),we=await E.query(a,{build:O,a:{part:P.id,kind:"face",id:1,point:null}});n({type:"ext",op:"selftest_result",ok:we.ok,prep:Ee,response:we,source:a})}let Le=()=>({source:a,build:o?.build??null,mapParts:o?.parts.length??0,selcard:G("selcard").hidden?"":`${G("sel-name").textContent} \xB7 ${G("info").textContent}`,errcard:G("errcard").hidden?"":`${G("err-where").textContent} \xB7 ${G("err-msg").textContent}`,previewBanner:G("preview-banner").hidden?"":`${G("bn-title").textContent} | ${G("bn-sub").textContent}`,fileBanner:G("file-banner").hidden?"":`${G("fb-title").textContent} | ${G("fb-sub").textContent}`,previewing:p,units:c,measureEnabled:!r.disabled});return{measure:E,receive(O){switch(O.type){case"ext_reply":{let P=y.get(Number(O.rid));return P&&(y.delete(Number(O.rid)),P(O.response)),!0}case"source":{let P=O.source,Ee=JSON.stringify(P)!==JSON.stringify(a);a=P;let we=String(O.mapUrl??""),ge=we!==l;return l=we,Ee&&(T.clear(),C.reset()),ge&&S().then(()=>{C.reset(),ee()}),!0}case"units":return c=O.units==="in"?"in":"mm",C.setUnits(c),C.setDecimals(Math.max(0,Math.min(6,Number(O.decimals)||2))),!0;case"build_error":return h=O.error??null,ie(),!0;case"banner":return ye(String(O.kind),O.info??null),!0;case"measure_demo":return pe(),!0;case"extras_state":return n({type:"ext",op:"selftest_state",state:Le()}),!0;default:return!1}},afterLoad(){T.clear(),S().then(()=>{C.reset(),ee(),ie()}),n({type:"ext",op:"sync"})},selectionChanged(O,P,Ee){u=P?{partId:P,pick:Ee}:null,O.length||(u=null),ee()},stopMeasure(){C.isActive&&C.setActive(!1)},partMenu:Oe,groupMenu:ae,contextAt(O,P,Ee){O?Oe(O,P,Ee):j(P,Ee)},state(){return{...Le(),measure:C.state(),agentSelection:U()}}}}function y0(s){let e=document.createElement("template");return e.innerHTML=s.trim(),[...e.content.childNodes]}var St=s=>G(s),Cn=s=>St(s).textContent?.trim()??"",gn=s=>St(s).click(),E0=s=>{let e=St(s);return{min:Number(e.min),max:Number(e.max),step:Number(e.step)||1,value:Number(e.value),disabled:e.disabled}},Kn=s=>{let e=St(s);return{disabled:e.disabled,on:e.getAttribute("aria-pressed")==="true"||e.classList.contains("on")}};function S0(s,e){let t=St(s);t.value=String(e),t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))}var O1={snap(){let s=[...St("section-axes").querySelectorAll("[data-axis]")].find(e=>e.getAttribute("aria-checked")==="true");return{visible:!St("section-card").hidden,axis:s?.dataset.axis??"x",waiting:!!s?.classList.contains("waiting"),label:Cn("section-label"),range:E0("section-range"),value:St("section-value").value,unit:Cn("section-unit"),hint:Cn("section-hint"),flip:Kn("btn-section-flip"),look:Kn("btn-section-look")}},cmd(s,e){if(s==="axis")St("section-axes").querySelector(`[data-axis="${String(e)}"]`)?.click();else if(s==="range")S0("section-range",Number(e));else if(s==="value"){let t=St("section-value");t.value=String(e),t.dispatchEvent(new Event("change",{bubbles:!0}))}else s==="flip"?gn("btn-section-flip"):s==="look"?gn("btn-section-look"):s==="close"&&gn("btn-section-close")}},w0={back:"btn-explode-back",assemble:"btn-explode-assemble",play:"btn-explode-play",next:"btn-explode-next",trails:"btn-explode-trails",fit:"btn-explode-fit",close:"btn-explode-close",send:"btn-explode-agent"},B1={snap(){let s=St("explode-speed");return{visible:!St("explode-card").hidden,range:E0("explode-range"),value:Cn("explode-value"),step:Cn("explode-step"),names:St("explode-names").hidden?"":Cn("explode-names"),hint:St("explode-hint").hidden?"":Cn("explode-hint"),warn:St("explode-hint").classList.contains("warn"),speed:s.value,speedDisabled:s.disabled,back:Kn("btn-explode-back"),assemble:Kn("btn-explode-assemble"),play:Kn("btn-explode-play"),next:Kn("btn-explode-next"),send:Kn("btn-explode-agent"),trails:Kn("btn-explode-trails")}},cmd(s,e){if(s==="range")S0("explode-range",Number(e));else if(s==="speed"){let t=St("explode-speed");t.value=String(e),t.dispatchEvent(new Event("change",{bubbles:!0}))}else w0[s]&&gn(w0[s])}},pl=s=>{let e=St(s);return!e.hidden&&getComputedStyle(e).display!=="none"};function T0(s="code"){let e=St(s),t=[...e.querySelectorAll(":scope > .ph")],n=[...e.querySelectorAll(":scope > .cl")].map(r=>({n:r.querySelector(".ln")?.textContent??"",t:r.lastElementChild?.textContent??"",hl:r.classList.contains("hl")||r.classList.contains("er")})),i=n.length?t[0]:null;return{file:i?.children[0]?.textContent??"",lines:i?.children[1]?.textContent??"",rows:n,more:t.length>(n.length?1:0)?t.at(-1)?.textContent??"":"",plain:!n.length&&t[0]?t[0].textContent??"":""}}var F1={snap(){return{visible:pl("selcard"),name:Cn("sel-name"),tip:St("sel-name").title,swatch:getComputedStyle(St("sel-swatch")).backgroundColor,info:Cn("info"),peek:T0(),code:Kn("btn-sel-code"),agent:Kn("btn-sel-agent")}},cmd(s){s==="close"?gn("btn-sel-close"):s==="code"?gn("btn-sel-code"):s==="agent"&&gn("btn-sel-agent")}};function H1(){let s=e=>e?.textContent?.trim()??"";return[...St("measure-body").children].map(e=>{let t=e.classList;return t.contains("mc-load")?{k:"load",phase:s(e.querySelector(".grow")),time:s(e.querySelector(".mc-load-time"))}:t.contains("mc-err")?{k:"err",t:s(e)}:t.contains("mc-hint")?{k:"hint",t:s(e),warn:t.contains("warn")}:t.contains("mc-main")?{k:"main",label:s(e.children[0]),value:s(e.children[1])}:t.contains("mc-sub")?{k:"sub",t:s(e)}:t.contains("mc-row")?{k:"row",label:s(e.children[0]),value:s(e.children[1])}:t.contains("mc-sep")?{k:"sep"}:t.contains("mc-ent")?{k:"ent",tag:s(e.children[0]),t:s(e.children[1])}:t.contains("mc-title")?{k:"title",what:s(e.children[0]),name:s(e.children[1])}:{k:"hint",t:s(e),warn:!1}})}var z1={snap(){return{visible:pl("measure-card"),rows:H1(),again:Kn("btn-measure-again"),agent:Kn("btn-measure-agent")}},cmd(s){s==="close"?gn("btn-measure-close"):s==="again"?gn("btn-measure-again"):s==="agent"&&gn("btn-measure-agent")}},V1={snap(){let s=St("err-code");return{visible:pl("errcard"),where:Cn("err-where"),msg:St("err-msg").textContent??"",folded:St("errcard").classList.contains("folded"),details:{disabled:St("btn-err-details").disabled,on:St("btn-err-details").getAttribute("aria-expanded")==="true"},trace:St("err-trace").hidden?"":St("err-trace").textContent??"",peek:s.hidden?null:T0("err-code"),code:Kn("btn-err-code")}},cmd(s){s==="fold"?gn("btn-err-fold"):s==="details"?gn("btn-err-details"):s==="code"?gn("btn-err-code"):s==="agent"&&gn("btn-err-agent")}},G1={snap(){return{visible:pl("preview-banner"),title:Cn("bn-title"),sub:Cn("bn-sub"),restorable:!St("btn-restore").hidden}},cmd(s){s==="live"?gn("btn-live"):s==="restore"&&gn("btn-restore")}},W1={snap(){return{visible:pl("file-banner"),title:Cn("fb-title"),sub:Cn("fb-sub"),hint:Cn("fb-hint")}},cmd(s){s==="back"&&gn("btn-file-back")}},M0={section:O1,explode:B1,selection:F1,measure:z1,error:V1,preview:G1,fileview:W1};function A0(s){let e=new Map,t=(n,i)=>{let r;try{r=JSON.stringify(i.snap())}catch{return}e.get(n)!==r&&(e.set(n,r),s({type:"ext",op:"panel_state",id:n,state:JSON.parse(r)}))};return setInterval(()=>{for(let[n,i]of Object.entries(M0))t(n,i)},100),{handle(n){return n.type!=="panel_cmd"?!1:(M0[String(n.id)]?.cmd(String(n.cmd),n.value),!0)},resend:()=>e.clear()}}var Wo=class s{constructor(e,t,n){this.meta=e;this.tracks=t;this.cam=n}static async parse(e){let t=await new Os().parseAsync(e,""),n=t.parser.json.extras?.soma_animation;if(!n||n.version!==1)throw new Error("Not an animation from soma (extras.soma_animation is missing)");let i=t.animations[0];if(!i)throw new Error("The file contains no motion");let r=new Map;t.scene.traverse(h=>{let u=h.userData.soma;u&&r.set(h.name,{part:u.part,camera:u.camera,target:u.cameraTarget})});let o=h=>{let u=h instanceof ti?new io(h.times,h.values,h.getValueSize()):new no(h.times,h.values,h.getValueSize());return{evaluate:d=>u.evaluate(d)}},a=new Map,l={},c=new Map;for(let h of i.tracks){let u=h.name.lastIndexOf("."),d=h.name.slice(0,u),p=h.name.slice(u+1),g=r.get(d);if(g){if(g.camera&&p==="position")l.pos=o(h);else if(g.target&&p==="position")l.target=o(h);else if(g.part){let x=c.get(g.part)??{};p==="position"&&(x.pos=o(h)),p==="quaternion"&&(x.rot=o(h)),c.set(g.part,x)}}}for(let[h,u]of c)u.pos&&u.rot&&a.set(h,{pos:u.pos,rot:u.rot});if(!l.pos||!l.target)throw new Error("The animation has no camera");return new s(n,a,{pos:l.pos,target:l.target})}get duration(){return this.meta.duration}frame(e){let t=Math.max(0,Math.min(this.meta.duration,e)),n=new Map;for(let[u,d]of this.tracks){let p=d.pos.evaluate(t),g=d.rot.evaluate(t);n.set(u,new Re().compose(new A(p[0],p[1],p[2]),new Ft(g[0],g[1],g[2],g[3]).normalize(),new A(1,1,1)))}let i=this.cam.pos.evaluate(t),r=this.cam.target.evaluate(t),o=u=>t>=u.start&&(t<u.end||t===u.end&&u.end>=this.meta.duration),a=this.meta.captions.find(o)?.text??null,l=this.meta.titles.find(o)??null,c=this.meta.labels.filter(o).map(u=>{let d=new A(u.at[0],u.at[1],u.at[2]),p=u.part?n.get(u.part):void 0;return{text:u.text,at:p?d.applyMatrix4(p):d}}),h=u=>new Set(Object.entries(u).filter(([,d])=>d.some(([p,g])=>t>=p&&(t<g||g>=this.meta.duration))).map(([d])=>d));return{t,poses:n,caption:a,labels:c,title:l?{text:l.text,subtitle:l.subtitle}:null,camera:{position:new A(i[0],i[1],i[2]),target:new A(r[0],r[1],r[2])},hidden:h(this.meta.states.hidden),ghost:h(this.meta.states.ghost),highlight:h(this.meta.states.highlight)}}vtt(){if(!this.meta.captions.length)return null;let e=n=>{let i=Math.round(n*1e3),r=Math.floor(i/36e5),o=Math.floor(i/6e4)%60,a=Math.floor(i/1e3)%60,l=i%1e3;return`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}.${String(l).padStart(3,"0")}`};return`WEBVTT

${this.meta.captions.map((n,i)=>`${i+1}
${e(n.start)} --> ${e(n.end)}
${n.text.replace(/-->/g,"->")}`).join(`

`)}
`}},ff=s=>`${s.toFixed(2)} s`;var wr='"IBM Plex Sans", "Segoe UI", system-ui, sans-serif';function tu(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.arcTo(e+n,t,e+n,t+i,r),s.arcTo(e+n,t+i,e,t+i,r),s.arcTo(e,t+i,e,t,r),s.arcTo(e,t,e+n,t,r),s.closePath()}function R0(s,e,t){let n=e.split(/\s+/),i=[],r="";for(let o of n){let a=r?`${r} ${o}`:o;s.measureText(a).width>t&&r?(i.push(r),r=o):r=a}return r&&i.push(r),i.slice(0,4)}function qo(s,e,t,n){let i=Math.max(10,Math.min(e,t*1.6)/60);s.save(),s.textBaseline="middle";for(let r of n.labels??[]){s.font=`500 ${Math.round(i*.95)}px ${wr}`;let o=i*.45,a=s.measureText(r.text).width,l=r.x+i*1.2,c=r.y-i*2.4,h=a+o*2,u=i*1.7;s.strokeStyle="rgba(230,232,235,.85)",s.lineWidth=Math.max(1,i*.09),s.beginPath(),s.moveTo(r.x,r.y),s.lineTo(l,c+u/2),s.stroke(),s.fillStyle="#e6e8eb",s.beginPath(),s.arc(r.x,r.y,i*.28,0,Math.PI*2),s.fill(),s.fillStyle="rgba(18,20,23,.86)",tu(s,l,c,h,u,i*.35),s.fill(),s.fillStyle="#e6e8eb",s.fillText(r.text,l+o,c+u/2)}if(n.caption){s.font=`500 ${Math.round(i*1.25)}px ${wr}`;let r=R0(s,n.caption,e*.8),o=i*1.7,a=i*.8,l=Math.max(...r.map(d=>s.measureText(d).width))+a*2,c=r.length*o+a,h=(e-l)/2,u=t-c-Math.max(i*1.6,n.captionLift??0);s.fillStyle="rgba(12,13,16,.78)",tu(s,h,u,l,c,i*.4),s.fill(),s.fillStyle="#f4f5f6",s.textAlign="center",r.forEach((d,p)=>s.fillText(d,e/2,u+a/2+o*(p+.5))),s.textAlign="left"}if(n.title){s.fillStyle="rgba(12,13,16,.62)",s.fillRect(0,0,e,t),s.textAlign="center",s.fillStyle="#f4f5f6",s.font=`600 ${Math.round(i*2.6)}px ${wr}`;let r=R0(s,n.title.text,e*.85),o=i*3.3,a=t/2-r.length*o/2-(n.title.subtitle?i:0);r.forEach((l,c)=>s.fillText(l,e/2,a+o*(c+.5))),n.title.subtitle&&(s.fillStyle="#a3acb6",s.font=`500 ${Math.round(i*1.3)}px ${wr}`,s.fillText(n.title.subtitle,e/2,a+o*r.length+i*1.1)),s.textAlign="left"}if(n.stamp){s.font=`600 ${Math.round(i*1.15)}px ${wr}`;let r=i*.5,o=s.measureText(n.stamp).width;s.fillStyle="rgba(12,13,16,.8)",tu(s,i*.6,i*.6,o+r*2,i*1.8,i*.3),s.fill(),s.fillStyle="#f4f5f6",s.fillText(n.stamp,i*.6+r,i*1.5)}n.legend&&$1(s,e,t,i,n.legend,n.legendNote??null),s.restore()}var eu=[92,201,139],mf=[232,197,71],C0=[240,116,112],X1=[168,44,44],P0=[154,164,174],q1=[111,143,184],Xo=(s,e,t)=>s.map((n,i)=>n+(e[i]-n)*Math.max(0,Math.min(1,t)));function $o(s,e){if(e.neutral&&s>=e.neutral[0]&&s<=e.neutral[1])return q1;let[t,n]=e.range;if(e.ramp){let l=(s-t)/(n-t||1),c=e.bad==="low"?1-l:l;return c<1/3?Xo(P0,eu,c*3):c<2/3?Xo(eu,mf,c*3-1):Xo(mf,C0,c*3-2)}let i=e.bad==="low"?s-e.threshold:e.threshold-s,r=Math.max(1e-9,e.bad==="low"?n-e.threshold:e.threshold-t),o=Math.max(1e-9,e.bad==="low"?e.threshold-t:n-e.threshold);if(i<0)return Xo(C0,X1,-i/o);let a=i/r;return a<.15?Xo(mf,eu,a/.15):Xo(eu,P0,(a-.15)/.85)}var gf=(s,e)=>`${(+s.toFixed(e==="\xB0"?1:2)).toLocaleString("en-US")}${e==="\xB0"?"\xB0":e?` ${e}`:""}`;function $1(s,e,t,n,i,r){let o=Math.min(e*.36,n*22),a=n*.9,l=n*.8,c=o+l*2,h=n*(r?7.5:6.3),u=e-c-n,d=t-h-n;s.fillStyle="rgba(18,20,23,.88)",tu(s,u,d,c,h,n*.4),s.fill(),s.fillStyle="#e6e8eb",s.font=`600 ${Math.round(n*1)}px ${wr}`,s.fillText(i.unit?`${i.title} (${i.unit})`:`${i.title}: ${i.quantity}`,u+l,d+n*1.3);let p=u+l,g=d+n*2.3,[x,m]=i.range;for(let y=0;y<o;y++){let b=$o(x+(m-x)*(y/Math.max(1,o-1)),i);s.fillStyle=`rgb(${b.map(Math.round).join(",")})`,s.fillRect(p+y,g,1.5,a)}let f=p+(i.threshold-x)/(m-x||1)*o;s.fillStyle="#f4f5f6",s.fillRect(f-1,g-n*.3,2,a+n*.6),s.font=`500 ${Math.round(n*.85)}px ${wr}`,s.fillStyle="#a3acb6",s.fillText(gf(x,i.unit),p,g+a+n*1),s.textAlign="right",s.fillText(gf(m,i.unit),p+o,g+a+n*1),s.textAlign="center",s.fillStyle="#e6e8eb",s.fillText(`Limit ${gf(i.threshold,i.unit)}`,Math.min(Math.max(f,p+n*3),p+o-n*3),g+a+n*2.1),s.textAlign="left",r&&(s.fillStyle="#a3acb6",s.fillText(r,p,g+a+n*3.3))}var I0=6203647,Yo=class{constructor(e){this.viewer=e}meta=null;group=null;meshes=[];deformables=[];markers=[];arrows=[];scale=0;autoScale=0;showBcs=!0;field="value";range=null;stressLimit=0;stressMixed=!1;get active(){return!!this.group}get isFem(){return!!this.meta?.fem}get canStress(){return this.isFem&&this.stressLimit>0&&this.meshes.length>0&&this.meshes.every(e=>e.stress)}get canDisp(){return this.isFem&&this.meshes.length>0&&this.meshes.every(e=>e.dispMag)}get canPress(){return this.isFem&&this.meshes.length>0&&this.meshes.every(e=>e.press)}get stressLimitMixed(){return this.stressMixed}get view(){let e=this.meta;if(!e)return null;let t=this.field==="stress"?{...e,quantity:"von Mises stress",unit:"MPa",bad:"high",threshold:this.stressLimit,range:this.autoRange("stress")}:this.field==="disp"?{...e,quantity:"Displacement",unit:"mm",bad:"high",threshold:NaN,range:this.autoRange("disp"),ramp:!0}:this.field==="press"?{...e,quantity:"Contact pressure",unit:"MPa",bad:"high",threshold:NaN,range:this.autoRange("press"),ramp:!0}:e;return this.range?{...t,range:this.range,ramp:!0}:t}autoRange(e){if(e==="value"||!this.meta)return this.meta?[...this.meta.range]:[0,1];if(e==="disp"||e==="press")return[0,+Math.max(this.dataRange(e)[1],1e-6).toPrecision(3)];let[,t]=this.dataRange("stress");return[0,+Math.max(2*this.stressLimit,Math.min(t,4*this.stressLimit)).toPrecision(3)]}dataRange(e){let t=1/0,n=-1/0;for(let i of this.meshes){let r=this.attr(i,e);for(let o=0;o<r.count;o++){let a=r.getX(o);a<t&&(t=a),a>n&&(n=a)}}return Number.isFinite(t)?[t,n]:[0,1]}attr(e,t){return(t==="stress"?e.stress:t==="disp"?e.dispMag:t==="press"?e.press:void 0)??e.values}setDisplay(e,t){this.field=this.available(e)?e:"value",this.range=t,this.recolor()}available(e){return e==="value"||e==="stress"&&this.canStress||e==="disp"&&this.canDisp||e==="press"&&this.canPress}shown(e){return this.field==="stress"&&e.stress!=null?e.stress:this.field==="disp"&&e.disp!=null?e.disp:this.field==="press"&&e.press!=null?e.press:e.value}async show(e){let t=await new Os().parseAsync(e,""),n=t.parser.json.extras?.soma_result;if(!n||!Array.isArray(n.range))throw new Error("Not a result from soma (extras.soma_result is missing)");this.hide();let i=[],r=[],o=[],a=[],l=d=>{let p=d.getAttribute("_disp");p&&r.push({geo:d,base:Float32Array.from(d.getAttribute("position").array),disp:p})};t.scene.traverse(d=>{let p=d.userData.soma;if(p?.marker){d.traverse(f=>{let y=f;y.isMesh&&(y.material=new Wt({color:I0,transparent:!0,opacity:p.marker==="fix"?.55:.28,side:kt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:this.viewer.clipPlanes}),y.raycast=()=>{},y.renderOrder=3,l(y.geometry))}),o.push(d);return}let g=p?.name;if(!g)return;let x=[],m=[];d.traverse(f=>{let y=f;if(y.isMesh){let b=y.geometry.getAttribute("_value");if(!b)return;y.material=new mi({vertexColors:!0,side:kt,roughness:.75,metalness:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:this.viewer.clipPlanes});let v=y.geometry.getAttribute("_disp"),_;if(v){let E=new Float32Array(v.count);for(let S=0;S<v.count;S++)E[S]=Math.hypot(v.getX(S),v.getY(S),v.getZ(S));_=new et(E,1)}x.push({mesh:y,name:g,values:b,stress:y.geometry.getAttribute("_stress"),disp:v,dispMag:_,press:y.geometry.getAttribute("_press")}),l(y.geometry)}else if(f.isLineSegments){let b=f;b.material=new Wn({color:1711394,clippingPlanes:this.viewer.clipPlanes}),m.push(b),l(b.geometry)}}),i.push(...x),a.push(...x.map(f=>({mesh:f.mesh,name:g,lines:m})))}),this.meta=n,this.meshes=i,this.deformables=r,this.markers=o,this.group=t.scene,this.arrows=this.makeArrows(n,o);let c=n.fem?.maxDisp??0,h=n.fem?.diag??0;this.autoScale=c>0&&h>0?Y1(.05*h/c):0,this.scale=0;let u=n.fem&&n.threshold>0?n.parts.map(d=>d.material?.strength??0).filter(d=>d>0).map(d=>d/n.threshold):[];return this.stressLimit=u.length?Math.min(...u):0,this.stressMixed=new Set(u).size>1,this.range=null,this.available(this.field)||(this.field="value"),this.recolor(),this.viewer.setModelHidden(!0),this.viewer.addLayer(this.group),this.viewer.setStandIns(a),this.autoScale>0&&this.setScale(this.autoScale),this.setBcsVisible(this.showBcs),n}makeArrows(e,t){let n=e.fem;if(!n)return[];let i=Math.max(1,n.diag*.15),r=[];return n.bcs.forEach((o,a)=>{if(o.kind==="fix"||!o.total)return;let l=new A(...o.total);if(l.lengthSq()<1e-18)return;l.normalize();let h=new A(...o.at).clone().addScaledVector(l,-i),u=new Wt({color:I0,depthTest:!1,transparent:!0,opacity:.95}),d=i*.26,p=new to(i*.022,i*.022,i-d,12);p.translate(0,(i-d)/2,0);let g=new Aa(i*.075,d,20);g.translate(0,i-d/2,0);let x=new Bt;for(let y of[p,g]){let b=new xt(y,u);b.raycast=()=>{},b.renderOrder=5,x.add(b)}x.position.copy(h),x.quaternion.setFromUnitVectors(new A(0,1,0),l);let m=new A;t.find(y=>y.userData.soma?.bc===a)?.traverse(y=>{let b=y.geometry?.getAttribute("_disp");if(!(!b||!b.count)){for(let v=0;v<b.count;v++)m.add(new A(b.getX(v),b.getY(v),b.getZ(v)));m.divideScalar(b.count)}}),this.group.add(x),r.push({obj:x,base:h,shift:m,bc:a})}),r}setScale(e){if(this.group){this.scale=e;for(let t of this.deformables){let n=t.geo.getAttribute("position"),i=n.array;for(let r=0;r<t.disp.count;r++)i[r*3]=t.base[r*3]+e*t.disp.getX(r),i[r*3+1]=t.base[r*3+1]+e*t.disp.getY(r),i[r*3+2]=t.base[r*3+2]+e*t.disp.getZ(r);n.needsUpdate=!0,t.geo.computeBoundingBox(),t.geo.computeBoundingSphere()}for(let t of this.arrows)t.obj.position.copy(t.base).addScaledVector(t.shift,e);this.viewer.standInsMoved()}}arrowTails(){return this.arrows.map(e=>({bc:e.bc,at:e.obj.position.toArray()}))}shownAt(e,t){if(!this.scale)return t;let n=new A(...t),i=1/0,r=null;for(let o of this.meshes){let a=o.name===e&&o.disp?this.deformables.find(l=>l.geo===o.mesh.geometry):void 0;if(!(!a||!o.disp))for(let l=0;l<o.disp.count;l++){let c=(a.base[l*3]-n.x)**2+(a.base[l*3+1]-n.y)**2+(a.base[l*3+2]-n.z)**2;c<i&&(i=c,r=new A(o.disp.getX(l),o.disp.getY(l),o.disp.getZ(l)))}}return r?n.addScaledVector(r,this.scale).toArray():t}setBcsVisible(e){this.showBcs=e;for(let t of this.markers)t.visible=e;for(let t of this.arrows)t.obj.visible=e;this.viewer.requestRender()}get bcsVisible(){return this.showBcs}deformNote(){return!this.isFem||this.scale<=0?null:this.scale===1?"Deformation at true scale":`Deformation exaggerated ${K1(this.scale)}\xD7`}recolor(){let e=this.view;if(!e)return;let t=new Fe;for(let n of this.meshes){let i=this.attr(n,this.field),r=i.count,o=new Float32Array(r*3);for(let a=0;a<r;a++){let l=$o(i.getX(a),e);t.setRGB(l[0]/255,l[1]/255,l[2]/255,Ot),o[a*3]=t.r,o[a*3+1]=t.g,o[a*3+2]=t.b}n.mesh.geometry.setAttribute("color",new et(o,3))}this.viewer.requestRender()}hide(){this.group&&(this.viewer.setStandIns(null),this.viewer.removeLayer(this.group),this.group.traverse(e=>{let t=e;t.geometry?.dispose(),(Array.isArray(t.material)?t.material:t.material?[t.material]:[]).forEach(n=>n.dispose())}),this.group=null,this.meshes=[],this.deformables=[],this.markers=[],this.arrows=[],this.meta=null,this.scale=0,this.autoScale=0,this.range=null,this.stressLimit=0,this.stressMixed=!1,this.viewer.setModelHidden(!1))}probe(e,t){if(!this.group)return null;let n=this.viewer.pickLayer(e,t);if(!n||n.cut||n.face==null)return null;let i=this.meshes.find(l=>l.mesh===n.object);if(!i)return null;let r=n.face.a,o=n.point.clone(),a;if(i.disp){let l=new A(i.disp.getX(r),i.disp.getY(r),i.disp.getZ(r));o.addScaledVector(l,-this.scale),a=l.length()}return{name:i.name,value:i.values.getX(r),point:o.toArray().map(l=>+l.toFixed(2)),...i.stress?{stress:i.stress.getX(r)}:{},...a!=null?{disp:a}:{},...i.press?{press:i.press.getX(r)}:{}}}};function Y1(s){if(!(s>1))return 1;let e=Math.pow(10,Math.floor(Math.log10(s))),t=s/e;return(t<2?1:t<5?2:5)*e}var K1=s=>s.toLocaleString("en-US",{maximumFractionDigits:0});var L0=`/* What the animation and result bars of the Rust viewer add to the Electron styles (.float, .tbar, .tgl, .sel are in viewer.css). */
.rs-tip { position:absolute; left:0; top:0; z-index:4; pointer-events:none; padding:3px 9px 4px 8px; border-radius:6px; background:rgba(24,27,31,.95); border:1px solid var(--line2); }
.rs-tip-v { display:flex; align-items:center; gap:6px; font:600 12.5px var(--mono); color:var(--tx); }
.rs-tip-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; box-shadow:0 0 0 1px rgba(255,255,255,.22); }
.rs-tip-n { padding-left:14px; max-width:220px; overflow:hidden; text-overflow:ellipsis; font-size:11px; color:var(--tx3); }
.tbar .nm { font-size:12.5px; color:var(--tx); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
.tbar .grow { flex:1; }

/* Color scale menu of the result bar (Auto, Min-max, Custom) */
.rs-scale { right:16px; bottom:62px; width:250px; padding:10px 12px 12px; z-index:4; display:flex; flex-direction:column; gap:8px; }
.rs-scale[hidden] { display:none; }
.rs-scale-h { font-size:10.5px; font-weight:600; letter-spacing:.04em; color:var(--tx3); text-transform:uppercase; }
.rs-opts { display:flex; gap:4px; }
.rs-opt { flex:1; height:28px; border-radius:6px; border:1px solid var(--line2); font-size:12px; color:var(--tx2); }
.rs-opt:hover { background:var(--s3); color:var(--tx); }
.rs-opt[aria-checked=true] { background:var(--acc-tint); color:var(--acc-tx); border-color:var(--acc-line); font-weight:500; }
.rs-custom { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--tx3); }
.rs-custom[hidden] { display:none; }
.rs-in { width:70px; height:28px; padding:0 6px; border-radius:6px; border:1px solid var(--line2); background:var(--s2); color:var(--tx); font:12px var(--mono); }
.rs-in.bad { border-color:#e5534b; }
.rs-unit { color:var(--tx3); }
`;function D0(s){let e=(s.meta.captions??[]).filter(t=>t.text);return e.length?e:(s.meta.steps??[]).filter(t=>!/^(Pause|Title|Caption|Label)/.test(t.text))}var Z1={value:"Safety factor",stress:"Stress",disp:"Displacement",press:"Contact"},xf=25.4;function N0(s){document.head.append(Object.assign(document.createElement("style"),{textContent:L0}));let{viewer:e,mount:t,post:n}=s,i=q("div",{className:"float tbar",hidden:!0,ariaLabel:"Animation"});i.setAttribute("role","toolbar");let r=q("button",{className:"play",title:"Play (Space)"}),o=q("span",{className:"tm"}),a=q("input",{type:"range",min:"0",max:"1",step:"0.01",value:"0"});a.setAttribute("aria-label","Time in the animation");let l=q("div",{className:"ticks"}),c=q("span",{className:"tm"}),h=q("select",{className:"sel",title:"Speed"});for(let[W,be]of[["0.25","0.25\xD7"],["0.5","0.5\xD7"],["1","1\xD7"],["2","2\xD7"]])h.append(new Option(be,W,!1,W==="1"));let u=(W,be,Ge,dt)=>{let ft=q("button",{className:"tgl",title:Ge},it(be,14,1.9),W);return ft.setAttribute("aria-pressed",String(dt)),ft},d=u("Camera","camera","Follow the animation's camera. Off: rotate freely, the parts still move",!0),p=u("Loop","loop","Start over at the end",!1),g=u("Texts","text","Show titles, subtitles and labels of the animation",!0),x=q("button",{className:"ibtn s",title:"Close the animation and show the model",ariaLabel:"Close the animation"},it("x",15,2));i.append(r,o,q("div",{className:"scrub"},a,l),c,q("span",{className:"vsep"}),h,d,p,g,q("span",{className:"vsep"}),x);let m=null,f=!1,y=0,b=!1,v=0,_=0,E=!0,S=!1,T=!0,w=0,M=0,C=()=>({type:"anim_state",active:f,id:m?.id??null,name:m?.name??null,t:+y.toFixed(3),duration:m?.data.duration??0,playing:b,follow:E,loop:S,texts:T,speed:Number(h.value||1),steps:m?D0(m.data):[],stepsFromSubtitles:m?(m.data.meta.captions??[]).some(W=>W.text):!1}),L=(W=!0)=>{let be=performance.now();!W&&be-M<120||(M=be,n(C()))},N=()=>{r.replaceChildren(it(b?"pause":"play",16,2.2)),r.setAttribute("aria-label",b?"Pause":"Play"),r.title=b?"Pause (Space)":"Play (Space)"},k=W=>{if(!T){e.setPainter(null);return}e.setPainter((be,Ge,dt,ft)=>qo(be,Ge,dt,{caption:W.caption,title:W.title,captionLift:(i.offsetHeight+34)*(Ge/Math.max(1,t.clientWidth)),labels:W.labels.map(ot=>({text:ot.text,p:ft(ot.at)})).filter(ot=>ot.p).map(ot=>({text:ot.text,x:ot.p.x,y:ot.p.y}))}))},U=()=>{if(!m)return;let W=m.data.frame(y),be=new Map(e.partList().map(ft=>[ft.name,ft.id])),Ge=ft=>new Set([...ft].map(ot=>be.get(ot)).filter(ot=>!!ot)),dt=new Map;for(let[ft,ot]of W.poses){let Mi=be.get(ft);Mi&&dt.set(Mi,ot)}e.setPoses(dt),e.setAnimState({hidden:Ge(W.hidden),ghost:Ge(W.ghost),highlight:Ge(W.highlight)}),E&&e.setCamera(W.camera.position,W.camera.target),k(W),a.value=String(y),a.style.setProperty("--done",`${(y/Math.max(m.data.duration,1e-6)*100).toFixed(2)}%`),o.textContent=`${y.toFixed(1)} s`,L(!1)},F=()=>{b=!1,cancelAnimationFrame(v),N(),L()},ee=()=>{if(!m||b)return;y>=m.data.duration-1e-6&&(y=0),b=!0,_=performance.now(),N(),L();let W=()=>{if(!b||!m)return;let be=performance.now();y+=(be-_)/1e3*Number(h.value||1),_=be;let Ge=m.data.duration;if(y>=Ge)if(S)y=y%Math.max(Ge,.001);else{y=Ge,U(),F();return}U(),v=requestAnimationFrame(W)};v=requestAnimationFrame(W)},X=W=>{m&&(y=Math.max(0,Math.min(m.data.duration,W)),U(),L())},Q=W=>{E=W,d.setAttribute("aria-pressed",String(W)),W&&m&&U(),L()},ne=W=>{T=W,g.setAttribute("aria-pressed",String(W)),m&&k(m.data.frame(y)),L()},oe=W=>{S=W,p.setAttribute("aria-pressed",String(W)),L()},_e=()=>{f&&(w++,f=!1,i.hidden=!0,F(),e.setPoses(null),e.setAnimState(null),e.setPainter(null),m=null,L())};async function Oe(W,be,Ge,dt=0){let ft=++w;f||(s.beforeOn(),ai());try{let ot=await Wo.parse(await s.fetchBinary(W));if(ft!==w)return;let Mi=m?.id!==be;m={id:be,name:Ge,data:ot},f=!0,i.hidden=!1,Mi&&(F(),Q(!ot.meta.cameraAuto),y=dt),a.max=String(ot.duration),a.step=String(Math.min(.01,ot.duration/1e3)),y=Math.min(y,ot.duration),l.replaceChildren(...D0(ot).map(vl=>{let yl=q("span",{className:"cm",title:vl.text});return yl.style.left=`${(vl.start/Math.max(ot.duration,1e-6)*100).toFixed(2)}%`,yl})),c.textContent=`${ot.duration.toFixed(1)} s`,N(),U(),L()}catch(ot){if(ft!==w)return;n({type:"anim_error",message:ot instanceof Error?ot.message:String(ot)})}}r.addEventListener("click",()=>b?F():ee()),a.addEventListener("input",()=>{F(),X(Number(a.value))}),h.addEventListener("change",()=>{_=performance.now(),L()}),d.addEventListener("click",()=>Q(!E)),p.addEventListener("click",()=>oe(!S)),g.addEventListener("click",()=>ne(!T)),x.addEventListener("click",()=>_e()),window.addEventListener("keydown",W=>{!f||W.target?.closest?.("input, textarea, select")||document.querySelector("#markup:not([hidden])")||W.key===" "&&!W.ctrlKey&&(W.preventDefault(),b?F():ee())});let ae=new Yo(e),Be=q("div",{className:"float tbar",hidden:!0,ariaLabel:"Analysis"});Be.setAttribute("role","toolbar");let j=q("span",{className:"nm"}),ie=q("select",{className:"sel",title:"Shown quantity"}),$=q("select",{className:"sel",title:"Deformation"}),ye=q("button",{className:"tgl",title:"Show supports and loads of the load case"},it("target",14,1.9),"Load case");ye.setAttribute("aria-pressed","true");let pe=q("button",{className:"ibtn s",title:"Close the analysis and show the model",ariaLabel:"Close the analysis"},it("x",15,2)),Le=q("button",{className:"tgl",title:"Play the static deformation as a cycle. Colors and values stay the solved load case."},it("play",14,1.9),"Static shape");Le.setAttribute("aria-pressed","false");let O=q("button",{className:"tgl",title:"Color scale: automatic, minimum to maximum, or your own limits"},it("sliders",14,1.9),"Scale: Auto");O.setAttribute("aria-expanded","false"),Be.append(j,q("span",{className:"grow"}),ie,$,Le,O,ye,q("span",{className:"vsep"}),pe);let P=q("input",{type:"number",className:"rs-in",step:"any",ariaLabel:"Lowest value of the color scale"}),Ee=q("input",{type:"number",className:"rs-in",step:"any",ariaLabel:"Highest value of the color scale"}),we=q("span",{className:"rs-unit"}),ge=q("div",{className:"rs-custom",hidden:!0},P,q("span",{textContent:"to"}),Ee,we),ce={auto:q("button",{className:"rs-opt",textContent:"Auto",title:"The range the analysis suggests"}),minmax:q("button",{className:"rs-opt",textContent:"Min\u2013max",title:"From the smallest to the largest value in the model"}),custom:q("button",{className:"rs-opt",textContent:"Custom",title:"Type your own limits"})};for(let[W,be]of Object.entries(ce))be.dataset.range=W,be.setAttribute("role","radio");let Ye=q("div",{className:"float rs-scale",hidden:!0,ariaLabel:"Color scale"},q("div",{className:"rs-scale-h",textContent:"Color scale"}),q("div",{className:"rs-opts"},ce.auto,ce.minmax,ce.custom),ge);Ye.setAttribute("role","dialog");let Ce=q("span",{className:"rs-tip-dot"}),Ke=q("b"),_t=q("div",{className:"rs-tip-n"}),Je=q("div",{className:"rs-tip",hidden:!0},q("div",{className:"rs-tip-v"},Ce,Ke),_t);t.append(i,Be,Ye,Je);let D=!1,R="",H="auto",Z=null,se="mm",J=0,De=null,de=(W,be,Ge=2)=>{let dt=W,ft=be,ot=Ge;return se==="in"&&(be==="mm"?(dt=W/xf,ft="in",ot=Ge+1):be==="MPa"&&(dt=W*145.0377377,ft="psi",ot=Math.max(0,Ge-2))),`${(+dt.toFixed(ot)).toLocaleString("en-US")}${ft==="\xB0"?"\xB0":ft?` ${ft}`:""}`},Ne=(W,be)=>se==="in"?be==="mm"?W/xf:be==="MPa"?W*145.0377377:W:W,Ue=(W,be)=>se==="in"?be==="mm"?W*xf:be==="MPa"?W/145.0377377:W:W,he=W=>se==="in"?W==="mm"?"in":W==="MPa"?"psi":W:W,Se=W=>{let be=ae.view;if(!be)return"";if(be.fem){let Ge=W.value>=99?"over 99":(+W.value.toFixed(2)).toLocaleString("en-US");return[ae.field==="stress"&&W.stress!=null?de(W.stress,"MPa",1):null,ae.field==="disp"&&W.disp!=null?de(W.disp,"mm",3):null,`Safety ${Ge}`,ae.field!=="stress"&&W.stress!=null?de(W.stress,"MPa",1):null,ae.field!=="disp"&&W.disp!=null?de(W.disp,"mm",3):null].filter(Boolean).join(" \xB7 ")}return de(ae.shown(W),be.unit,be.unit==="\xB0"?1:2)},ze=()=>{let W=ae.view;return{type:"result_state",active:D,id:R,field:ae.field,fields:["value","stress","disp","press"].filter(be=>ae.available(be)),scale:ae.scale,autoScale:ae.autoScale,bcs:ae.bcsVisible,fem:ae.isFem,rangeMode:H,range:W?W.range:null,custom:Z?Z.range:null,playing:Me,playScale:te,playTime:+re.toFixed(3),probe:De}},Ae=()=>n(ze()),xe=()=>{let W=ae.view;if(!W||!D){e.setPainter(null);return}let be=Me||re>0?`Static shape cycle: 0\u2013${(+te.toPrecision(3)).toLocaleString("en-US")}\xD7 deformation`:ae.deformNote();e.setPainter((Ge,dt,ft)=>qo(Ge,dt,ft,{legend:W,legendNote:be}))},Xe=()=>{let W=ae.isFem;ie.hidden=!W,$.hidden=!W||ae.autoScale<=0,ye.hidden=!W,ie.replaceChildren(...["value","stress","disp","press"].filter(Ge=>ae.available(Ge)).map(Ge=>new Option(Z1[Ge],Ge))),ie.value=ae.field;let be=[[0,"Undeformed"],[1,"Deform 1\xD7"]];ae.autoScale>1&&be.push([ae.autoScale,`Deform ${ae.autoScale.toLocaleString("en-US",{maximumFractionDigits:0})}\xD7`]),$.replaceChildren(...be.map(([Ge,dt])=>new Option(dt,String(Ge)))),$.value=String(ae.scale),ye.setAttribute("aria-pressed",String(ae.bcsVisible)),j.textContent=ae.view?.title??"",On(),O.hidden=!1},B=()=>{let W=ae.field,be=null;if(H==="minmax")be=ae.dataRange(W);else if(H==="custom"){let Ge=`${R}/${W}`;Z?.key!==Ge&&(Z={key:Ge,range:ae.autoRange(W).map(dt=>+dt.toPrecision(3))}),be=Z.range}ae.setDisplay(W,be),xe(),Xe(),le(),Ae()},le=()=>{for(let[be,Ge]of Object.entries(ce))Ge.setAttribute("aria-checked",String(be===H));O.replaceChildren(it("sliders",14,1.9),`Scale: ${{auto:"Auto",minmax:"Min\u2013max",custom:"Custom"}[H]}`),ge.hidden=H!=="custom";let W=ae.view?.unit??"";we.textContent=he(W),Z&&H==="custom"&&document.activeElement!==P&&document.activeElement!==Ee&&(P.value=String(+Ne(Z.range[0],W).toPrecision(4)),Ee.value=String(+Ne(Z.range[1],W).toPrecision(4)),P.classList.remove("bad"),Ee.classList.remove("bad"))},fe=(W,be,Ge=!0)=>{let dt=ae.view?.unit??"",ft=Ge?Ue(W,dt):W,ot=Ge?Ue(be,dt):be,Mi=Number.isFinite(ft)&&Number.isFinite(ot)&&ft<ot;return P.classList.toggle("bad",!Mi),Ee.classList.toggle("bad",!Mi),Mi?(Z={key:`${R}/${ae.field}`,range:[ft,ot]},H="custom",ae.setDisplay(ae.field,Z.range),xe(),Xe(),le(),Ae(),!0):!1},Me=!1,re=0,te=0,Pe=0,qe=0,wt=()=>{let W=(1+Math.cos(Math.PI*re/2))/2;ae.setScale(te*W),Je.hidden=!0,xe()},st=()=>{Me&&(Me=!1,cancelAnimationFrame(qe),On(),Ae())},On=()=>{Le.replaceChildren(it(Me?"pause":"play",14,1.9),"Static shape"),Le.setAttribute("aria-pressed",String(Me)),Le.setAttribute("aria-label",Me?"Pause deformation":"Play deformation"),Le.hidden=!ae.isFem||ae.autoScale<=0},Bn=()=>{if(Me||!D||!ae.isFem||ae.autoScale<=0)return;te||(te=ae.autoScale),Me=!0,Pe=performance.now(),Je.hidden=!0,On(),Ae();let W=be=>{Me&&(re+=(be-Pe)/1e3,Pe=be,wt(),qe=requestAnimationFrame(W))};qe=requestAnimationFrame(W)},gl=W=>{Me&&(re=W,Pe=performance.now(),wt(),Ae())};document.addEventListener("visibilitychange",()=>{document.hidden&&st()});function ai(){D&&(J++,D=!1,st(),re=0,te=0,Ye.hidden=!0,O.setAttribute("aria-expanded","false"),Be.hidden=!0,Je.hidden=!0,De=null,ae.hide(),e.setPainter(null),Ae())}async function jo(W,be){let Ge=++J;D||(s.beforeOn(),_e());try{let dt=await s.fetchBinary(W);if(Ge!==J)return;if(await ae.show(dt),Ge!==J){ae.hide();return}D=!0,R=be,De=null,st(),re=0,te=0,Be.hidden=!1,H="auto",B()}catch(dt){if(Ge!==J)return;n({type:"result_error",message:dt instanceof Error?dt.message:String(dt)})}}ie.addEventListener("change",()=>{ae.setDisplay(ie.value,null),H="auto",B()}),$.addEventListener("change",()=>{st(),re=0,te=Number($.value),ae.setScale(te),Je.hidden=!0,xe(),Ae()}),Le.addEventListener("click",()=>Me?st():Bn()),O.addEventListener("click",()=>{Ye.hidden=!Ye.hidden,O.setAttribute("aria-expanded",String(!Ye.hidden)),le()});for(let[W,be]of Object.entries(ce))be.addEventListener("click",()=>{H=W,B()});let Zo=()=>{fe(P.valueAsNumber,Ee.valueAsNumber)};P.addEventListener("input",Zo),Ee.addEventListener("input",Zo),ye.addEventListener("click",()=>{ae.setBcsVisible(!ae.bcsVisible),Xe(),Ae()}),pe.addEventListener("click",()=>ai());let xl=W=>{if(!D||W.buttons){Je.hidden=!0;return}let be=ae.probe(W.clientX,W.clientY),Ge=ae.view;if(!be||!Ge){Je.hidden=!0;return}let dt=$o(ae.shown(be),Ge).map(Math.round);Ce.style.background=`rgb(${dt.join(",")})`,Ke.textContent=Se(be),_t.textContent=be.name,Je.hidden=!1;let ft=t.getBoundingClientRect();Je.style.transform=`translate(${Math.round(Math.min(W.clientX-ft.left+14,ft.width-Je.offsetWidth-8))}px, ${Math.round(Math.max(4,W.clientY-ft.top-Je.offsetHeight-10))}px)`};t.addEventListener("pointermove",xl),t.addEventListener("pointerleave",()=>{Je.hidden=!0}),t.addEventListener("click",W=>{if(!D)return;let be=ae.probe(W.clientX,W.clientY);be&&(De=be,Ae(),n({type:"result_probe",probe:be,text:Se(be)}))});function Mr(W){let be=e.viewState(),Ge=new A(W[0],W[1],W[2]),dt=new A(be.dir[0],be.dir[1],be.dir[2]);e.setCamera(Ge.clone().addScaledVector(dt,Math.max(5,be.dist*.6)),Ge)}return{handle(W){switch(W.type){case"anim_show":return Oe(String(W.url),String(W.id),String(W.name??""),Number(W.at)||0),!0;case"anim_hide":return _e(),!0;case"anim_play":return ee(),!0;case"anim_pause":return F(),!0;case"anim_toggle":return b?F():ee(),!0;case"anim_seek":return F(),X(Number(W.t)||0),!0;case"anim_follow":return Q(!!W.on),!0;case"anim_loop":return oe(!!W.on),!0;case"anim_texts":return ne(!!W.on),!0;case"anim_speed":return h.value=String(W.value),_=performance.now(),L(),!0;case"anim_state_request":return L(),!0;case"result_show":return jo(String(W.url),String(W.id)),!0;case"result_hide":return ai(),!0;case"result_field":return ae.setDisplay(W.field,null),H="auto",B(),!0;case"result_range":return W.mode==="custom"?(H="custom",typeof W.lo=="number"&&typeof W.hi=="number"&&fe(W.lo,W.hi,W.shown!==!1)||B()):(H=W.mode==="minmax"?"minmax":"auto",B()),!0;case"result_play":return W.on===!1?st():Bn(),!0;case"result_play_at":return gl(Number(W.t)||0),!0;case"result_scale_menu":return Ye.hidden=!W.on,O.setAttribute("aria-expanded",String(!!W.on)),le(),!0;case"result_scale":return st(),re=0,te=Number(W.scale)||0,ae.setScale(te),xe(),Xe(),Ae(),!0;case"result_bcs":return ae.setBcsVisible(!!W.on),Xe(),Ae(),!0;case"result_units":return se=W.units==="in"?"in":"mm",!0;case"result_spot":return Array.isArray(W.at)&&W.at.length>=3&&Mr(W.at.map(Number)),!0;case"result_state_request":return Ae(),!0;default:return!1}},modelChanged(){f&&U(),D&&xe()},state:()=>({anim:C(),result:ze()})}}var k0={iso:[.8,-1.2,.9],front:[0,-1,0],back:[0,1,0],top:[0,0,1],bottom:[0,0,-1],right:[1,0,0],left:[-1,0,0]};function U0(s){let{post:e,fetchBinary:t}=s,n=null,i=null;function r(){if(n&&i)return{viewer:n,results:i};let g=document.createElement("div");return g.setAttribute("aria-hidden","true"),g.style.cssText="position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;overflow:hidden;z-index:-1",g.append(Object.assign(document.createElement("style"),{textContent:".v-overlay{display:none}"})),document.body.append(g),n=new Vo(g,{pixelRatio:1}),i=new Yo(n),{viewer:n,results:i}}function o(g,x,m){let f=g.partList(),y=new Set;for(let b of x){let v=b.trim().replace(/^\/+|\/+$/g,""),_=f.filter(E=>E.name===b.trim());if(_.length||(_=f.filter(E=>E.group&&(E.group===v||E.group.startsWith(`${v}/`)))),!_.length){let E=v.lastIndexOf("/");E>0&&(_=f.filter(S=>S.name===v.slice(E+1)&&S.group===v.slice(0,E)))}if(!_.length){let E=f.slice(0,30).map(T=>`'${T.name}'`).join(", ")+(f.length>30?" ...":""),S=[...new Set(f.flatMap(T=>(T.group??"").split("/").map((w,M,C)=>C.slice(0,M+1).join("/")).filter(Boolean)))].sort();throw new Error(`${m} '${b}' does not exist in the model. Parts: ${E}.${S.length?` Groups: ${S.map(T=>`'${T}'`).join(", ")}.`:""}`)}for(let E of _)y.add(E.id)}return[...y]}async function a(g,x){let{viewer:m,results:f}=g;f.hide(),m.setPoses(null),m.setAnimState(null),m.setPainter(null),m.clear(),m.resizeTo(x.width,x.height),await m.load(await t(x.model));let y=x.result?await f.show(await t(x.result)):null,b=x.anim?await Wo.parse(await t(x.anim)):null,v=new Map(m.partList().map(S=>[S.name,S.id]));x.only.length&&m.isolate(o(m,x.only,"--only")),x.hide.length&&m.setVisible(o(m,x.hide,"--hide"),!1);let _=x.fit.length?o(m,x.fit,"--fit"):void 0,E={dir:x.dir?new A(...x.dir):null,view:x.view??"iso",fit:_,zoom:x.zoom,forced:!!x.view||!!x.dir||!!_||x.zoom!==1};return{anim:b,legend:y,ids:v,look:E}}let l=(g,x)=>g.viewFrom(x.dir??new A(...k0[x.view]??k0.iso),x.fit,x.zoom);function c(g,x,m,f,y){let{viewer:b,results:v}=g,_={legend:x.legend,legendNote:x.legend?v.deformNote():null,stamp:f},E=[];if(x.anim){let S=x.anim.frame(m),T=M=>new Set([...M].map(C=>x.ids.get(C)).filter(C=>!!C)),w=new Map;for(let[M,C]of S.poses){let L=x.ids.get(M);L&&w.set(L,C)}b.setPoses(w),b.setAnimState({hidden:T(S.hidden),ghost:T(S.ghost),highlight:T(S.highlight)}),y?l(b,x.look):b.setCamera(S.camera.position,S.camera.target),_={..._,caption:S.caption,title:S.title},E=S.labels}else l(b,x.look);return b.setPainter((S,T,w,M)=>qo(S,T,w,{..._,labels:E.map(C=>({text:C.text,p:M(C.at)})).filter(C=>C.p).map(C=>({text:C.text,x:C.p.x,y:C.p.y}))})),b.snapshot()}function h(g,x,m){let f=x.anim,[y,b]=m.grid,v=y*b,_=m.width,E=m.height,S=6,T=Math.round(Math.max(28,E*.12)),w=document.createElement("canvas");w.width=y*_+(y+1)*S,w.height=T+b*E+(b+1)*S;let M=w.getContext("2d");M.fillStyle="#121417",M.fillRect(0,0,w.width,w.height),M.fillStyle="#e6e8eb",M.font=`600 ${Math.round(T*.45)}px "IBM Plex Sans", "Segoe UI", sans-serif`,M.textBaseline="middle",M.fillText(`${f.meta.name} \xB7 ${ff(f.duration)} \xB7 ${v} stills`,S*2,T/2+S/2);for(let C=0;C<v;C++){let L=v===1?0:f.duration*C/(v-1);M.drawImage(c(g,x,L,ff(L),x.look.forced),S+C%y*(_+S),T+S+Math.floor(C/y)*(E+S),_,E)}return w}function u(g){return new Promise((x,m)=>g.toBlob(f=>{if(!f){m(new Error("Could not create the PNG"));return}let y=new FileReader;y.onload=()=>x(String(y.result)),y.onerror=()=>m(new Error("Could not read the PNG")),y.readAsDataURL(f)},"image/png"))}async function d(g){let x=r(),m=await a(x,g);if(g.kind==="still")return{data:await u(c(x,m,m.anim?Math.min(g.at,m.anim.duration):0,null,m.look.forced))};if(!m.anim)throw new Error("A contact sheet needs an animation.");return{data:await u(h(x,m,g))}}let p=Promise.resolve();return{handle(g){if(g.type!=="render_job")return!1;let x=g;return p=p.then(async()=>{try{let m=await d(x);e({type:"ext",op:"render_done",id:x.id,ok:!0,data:m.data,warnings:[]})}catch(m){e({type:"ext",op:"render_done",id:x.id,ok:!1,error:m instanceof Error?m.message:String(m),warnings:[]})}}),!0}}}var nu=(s,e)=>[s[0]-e[0],s[1]-e[1],s[2]-e[2]],Gi=(s,e,t=1)=>[s[0]+e[0]*t,s[1]+e[1]*t,s[2]+e[2]*t],iu=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2],vf=s=>Math.hypot(s[0],s[1],s[2]),fl=s=>{let e=vf(s);return e>1e-12?s.map(t=>t/e):null},O0=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Ko=s=>new A(s[0],s[1],s[2]);function su(s){let e=fl(s.direction)??[0,-1,0];if(s.right&&s.up)return{right:s.right,up:s.up,n:e};let t=Math.abs(e[2])>.99?[0,Math.sign(e[2])||1,0]:[0,0,1],n=fl(O0(t,e))??[1,0,0];return{right:n,up:O0(e,n),n:e}}function B0(s,e,t,n,i=48){let r=[],o=a=>{let l=a/i*Math.PI*2;return Gi(Gi(s,t,e*Math.cos(l)),n,e*Math.sin(l))};for(let a=0;a<i;a++)r.push({a:o(a),b:o(a+1),primary:!0});return r}function J1(s,e){let t=s.points??[];if(!t.length)return null;let n=e?su(e):{right:[1,0,0],up:[0,0,1],n:[0,-1,0]},i=[],r=t[0];if((s.kind==="diameter"||s.kind==="radius")&&s.radius){let o=t[0],a=s.radius;i.push(...B0(o,a,n.right,n.up));let l=fl(Gi(n.right,n.up));i.push({a:s.kind==="diameter"?Gi(o,l,-a):o,b:Gi(o,l,a),primary:!0}),r=Gi(o,l,a)}else if(s.kind==="angle"&&t.length>=3)i.push({a:t[0],b:t[1],primary:!0},{a:t[0],b:t[2],primary:!0}),r=t[0];else if(t.length>=2){let[o,a]=t,l=nu(a,o),c=nu(l,n.n.map(p=>p*iu(l,n.n))),u=[{dir:n.right,val:Math.abs(iu(l,n.right))},{dir:n.up,val:Math.abs(iu(l,n.up))},{dir:fl(c)??n.right,val:vf(c)}].reduce((p,g)=>Math.abs(g.val-s.value)<Math.abs(p.val-s.value)?g:p),d=Gi(o,u.dir,iu(l,u.dir));i.push({a:o,b:d,primary:!0}),vf(nu(d,a))>1e-6&&i.push({a:d,b:a}),r=Gi(o,nu(d,o),.5)}return{entities:[],points:t.slice(0,s.kind==="angle"?3:2),lines:i,label:{at:r,text:s.label}}}var ru=class{constructor(e){this.d=e}ownSection=!1;ownMarks=!1;ownGhost=!1;showView(e,t){if(!this.d.ready())return"The model is not loaded, so there is nothing to show in 3D.";this.d.beforeShow(),this.clearMarks();let n=this.d.partIds(t.parts??[]);this.focus(n);let{n:i,right:r,up:o}=su(t),a=null;if(t.section?.kind==="plane"&&t.section.point&&t.section.normal?(this.d.section.showPlane(t.section.point,t.section.normal,`section ${t.name} of \u201C${e.name}\u201D`),this.ownSection=!0,a="The section tool shows the same cut. Its slider moves the plane."):(this.dropSection(),t.kind==="section"&&(a="A stepped section or break-out cannot be shown as one plane in 3D.")),t.detail){let l=t.detail.center,c=t.detail.radius;this.d.viewer.setMeasureMarks({entities:[],points:[],lines:B0(l,c,r,o).map(h=>({...h,primary:!1})),label:{at:Gi(l,fl(Gi(r,o)),c),text:t.name}}),this.ownMarks=!0,this.d.viewer.frame(Ko(i),Ko(l),c*1.5)}else this.d.viewer.viewFrom(Ko(i),n.length?n:void 0);return t.parts?.length&&!n.length&&!a&&(a="The parts of this view are not in the model any more."),a}showDim(e,t){if(!this.d.ready())return"The model is not loaded, so there is nothing to show in 3D.";let n=e.views.find(r=>r.name===t.view),i=J1(t,n);if(!i)return"This sheet was built by an older soma without the points of its dimensions. Rebuild it.";if(this.d.beforeShow(),this.dropSection(),this.d.viewer.setMeasureMarks(i),this.ownMarks=!0,n){let r=this.d.partIds(n.parts??[]);this.focus(r),n.detail?this.d.viewer.frame(Ko(su(n).n),Ko(n.detail.center),n.detail.radius*1.5):this.d.viewer.viewFrom(Ko(su(n).n),r.length?r:void 0)}return null}clear(){this.clearMarks(),this.dropSection(),this.focus([])}release(){this.ownMarks=!1,this.ownGhost=!1}focus(e){let t=this.d.allIds(),n=new Set(e),i=t.filter(r=>!n.has(r));e.length&&i.length?(this.d.viewer.setAnimState({hidden:new Set,ghost:new Set(i),highlight:new Set}),this.ownGhost=!0):this.ownGhost&&(this.d.viewer.setAnimState(null),this.ownGhost=!1)}clearMarks(){this.ownMarks&&this.d.viewer.setMeasureMarks(null),this.ownMarks=!1}dropSection(){this.ownSection&&this.d.section.fromDrawing&&this.d.section.setActive(!1),this.ownSection=!1}};var Q1=`
.vplayer { left:50%; top:50%; transform:translate(-50%,-50%); width:min(86%,920px); max-height:86%; display:flex; flex-direction:column; gap:8px; padding:10px; z-index:5; }
.vplayer[hidden] { display:none; }
.vplayer video { width:100%; max-height:60vh; background:#000; border-radius:6px; min-height:60px; }
.vp-row { display:flex; align-items:center; gap:8px; font:12px var(--mono); color:var(--tx2); font-variant-numeric:tabular-nums; }
.vp-row .grow { flex:1; }
.vp-row input[type=range] { flex:1; min-width:60px; }
.vp-row .vol { flex:none; width:70px; }
.vp-title { font-size:12.5px; color:var(--tx); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex:1; }
.vp-fwd svg { transform:scaleX(-1); }
.vp-err { color:#e5534b; font-size:12px; }
.dwcard { left:50%; transform:translateX(-50%); bottom:14px; max-width:min(92%,560px); padding:8px 12px; z-index:3; font-size:12px; color:var(--tx2); }
.dwcard[hidden] { display:none; }
.fatal-gl { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; padding:24px; text-align:center; background:var(--bg,#16181b); color:var(--tx2); z-index:20; }
.fatal-gl h1 { font-size:16px; color:var(--tx); margin:0; }
.fatal-gl p { max-width:420px; font-size:12.5px; margin:0; }
.fatal-gl pre { max-width:90%; white-space:pre-wrap; font:11px var(--mono); color:var(--tx3); }
`;function H0(s){return q("div",{className:"fatal-gl",role:"alert"},q("h1",{textContent:"3D view unavailable"}),q("p",{textContent:"LazyCAD needs WebGL 2 for the 3D view, but this system could not provide it. Install or update the graphics driver, or start SOMA on a machine with graphics acceleration."}),q("pre",{textContent:String(s instanceof Error?s.message:s)}))}function z0(s,e,t){try{return e()}catch(n){throw s.append(H0(n)),t({type:"ext",op:"webgl_failed",message:String(n instanceof Error?n.message:n)}),n}}var F0=s=>{if(!Number.isFinite(s))return"0:00.00";let e=Math.floor(s/60),t=s-e*60;return`${e}:${t.toFixed(2).padStart(5,"0")}`},eS=1/30;function V0(s){let{viewer:e,tree:t,post:n}=s;document.head.append(Object.assign(document.createElement("style"),{textContent:Q1}));let i=G("viewer"),r=[],o=$=>{r=$,t.setComponents($),t.render()},a=()=>t.setOpen(!t.isOpen);window.addEventListener("keydown",$=>{$.key!=="F3"||$.ctrlKey||$.altKey||$.shiftKey||$.metaKey||s.markupActive()||$.target?.closest?.("input, textarea, select, [contenteditable=true]")||($.preventDefault(),a())});let l=G("btn-sel-export"),c=[],h=$=>e.partList().find(ye=>ye.id===$)?.name??$,u=()=>{l.disabled=c.length!==1,l.title=c.length>1?"Select a single part to export it. The Export menu exports the whole model.":"Export this part: opens the Export menu with this part as the scope"};l.addEventListener("click",()=>{c.length===1&&n({type:"ext",op:"export_part",name:h(c[0])})}),u();let d=q("div",{className:"float dwcard",hidden:!0}),p=new ru({viewer:e,section:s.section,beforeShow:()=>s.endOthers(),partIds:$=>{let ye=new Set($);return e.partList().filter(pe=>ye.has(pe.name)||ye.has(pe.id)).map(pe=>pe.id)},allIds:()=>e.partList().map($=>$.id),ready:()=>e.partList().length>0}),g=null,x=($,ye)=>{g=ye,d.replaceChildren(q("span",{textContent:$??ye})),d.hidden=!1,n({type:"ext",op:"drawing_hint",text:$??""})},m=()=>{p.clear(),d.hidden=!0,g=null},f=q("video",{preload:"auto",playsInline:!0});f.setAttribute("playsinline","");let y=q("span",{className:"vp-title"}),b=q("button",{className:"ibtn s",title:"Close the video",ariaLabel:"Close the video"},it("x",15,2)),v=q("button",{className:"play ibtn",title:"Play (Space)"},it("play",16,2.2));v.style.cssText="width:30px;height:30px";let _=q("button",{className:"ibtn s vp-back",title:"One frame back (,)",ariaLabel:"One frame back"},it("stepback",15,2)),E=q("button",{className:"ibtn s vp-fwd",title:"One frame forward (.)",ariaLabel:"One frame forward"},it("stepback",15,2)),S=q("span",{}),T=q("input",{type:"range",min:"0",max:"1",step:"any",value:"0"});T.setAttribute("aria-label","Time in the video");let w=q("span",{}),M=q("button",{className:"ibtn s",title:"Mute",ariaLabel:"Mute"},it("volume",15,2)),C=q("input",{type:"range",className:"vol",min:"0",max:"1",step:"0.05",value:"1"});C.setAttribute("aria-label","Volume");let L=q("button",{className:"btn sm acc",title:"Add the video and the time to the agent's input"},it("send",14,1.9),"Send time"),N=q("div",{className:"vp-err",hidden:!0}),k=q("div",{className:"float vplayer",hidden:!0,ariaLabel:"Video"},q("div",{className:"vp-row"},y,b),f,N,q("div",{className:"vp-row"},v,_,E,S,T,w,M,C,L));i.append(k,d);let U="",F=null,ee=eS,X=0,Q=()=>({type:"video_state",open:!k.hidden,rel:U,playing:!f.paused&&!f.ended,t:+f.currentTime.toFixed(3),duration:Number.isFinite(f.duration)?+f.duration.toFixed(3):0,muted:f.muted,volume:f.volume,frame:+ee.toFixed(5),error:N.hidden?"":N.textContent}),ne=()=>n({type:"ext",op:"video_state",state:Q()}),oe=()=>{let $=Number.isFinite(f.duration)?f.duration:0;S.textContent=F0(f.currentTime),w.textContent=F0($),T.max=String($||1),T.value=String(f.currentTime),v.replaceChildren(it(f.paused?"play":"pause",16,2.2)),v.title=f.paused?"Play (Space)":"Pause (Space)",M.replaceChildren(it(f.muted||f.volume===0?"mute":"volume",15,2))},_e=()=>{X++,f.pause(),f.removeAttribute("src"),f.load(),F&&URL.revokeObjectURL(F),F=null,k.hidden=!0,N.hidden=!0,U="",ne()};async function Oe($,ye,pe,Le){let O=++X;s.endOthers(),k.hidden=!1,N.hidden=!0,y.textContent=pe||ye,U=ye;try{let P=await fetch($);if(!P.ok)throw new Error(`${P.status} ${P.statusText}`);let Ee=await P.blob();if(O!==X)return;F&&URL.revokeObjectURL(F),F=URL.createObjectURL(Ee),f.src=F,f.addEventListener("loadedmetadata",()=>{Le>0&&(f.currentTime=Le),oe(),ne()},{once:!0}),f.load(),oe(),ne()}catch(P){if(O!==X)return;N.textContent=`Could not load the video: ${P instanceof Error?P.message:String(P)}`,N.hidden=!1,ne()}}let ae=$=>{f.pause(),f.currentTime=Math.max(0,Math.min(Number.isFinite(f.duration)?f.duration:0,f.currentTime+$*ee)),oe(),ne()},Be=()=>{f.paused?f.play().catch(()=>{}):f.pause()};v.addEventListener("click",Be),_.addEventListener("click",()=>ae(-1)),E.addEventListener("click",()=>ae(1)),b.addEventListener("click",_e),T.addEventListener("input",()=>{f.currentTime=Number(T.value),oe()}),M.addEventListener("click",()=>{f.muted=!f.muted,oe(),ne()}),C.addEventListener("input",()=>{f.volume=Number(C.value),f.muted=!1,oe(),ne()}),L.addEventListener("click",()=>n({type:"insert",text:`[Video: "${U}" at ${f.currentTime.toFixed(2)} s] `}));for(let $ of["play","pause","ended","seeked","volumechange","durationchange"])f.addEventListener($,()=>{oe(),ne()});f.addEventListener("timeupdate",()=>oe()),f.addEventListener("error",()=>{N.textContent="This video cannot be played here (the format is not supported by the system\u2019s web view).",N.hidden=!1,ne()});let j=f.requestVideoFrameCallback;if(j){let $=-1,ye=(pe,Le)=>{let O=Le.mediaTime-$;$>=0&&O>.001&&O<.2&&(ee=O),$=Le.mediaTime,j.call(f,ye)};j.call(f,ye)}window.addEventListener("keydown",$=>{k.hidden||$.ctrlKey||$.altKey||$.metaKey||s.markupActive()||$.target?.closest?.("input, textarea, select")||($.key===" "?($.preventDefault(),Be()):$.key===","?ae(-1):$.key==="."?ae(1):$.key==="Escape"&&_e())});let ie=()=>({treeOpen:t.isOpen,components:r.map($=>[$.name,$.state]),treeNote:t.state().note,exportEnabled:!l.disabled,drawing:g,video:Q()});return{handle($){switch($.type){case"components":return o(Array.isArray($.list)?$.list:[]),!0;case"tree_toggle":return a(),!0;case"tree_open":return t.setOpen(!!$.on),!0;case"drawing_view":{let ye=$.entry,pe=ye.views?.find(Le=>Le.name===$.name);return pe?(x(p.showView(ye,pe),`View ${pe.name}`),!0):(x("This view is not in the sheet any more.",String($.name)),!0)}case"drawing_dim":{let ye=$.entry,pe=ye.dims?.[Number($.index)];return pe&&x(p.showDim(ye,pe),`Dimension ${pe.label}`),!0}case"drawing_clear":return m(),!0;case"video_show":return Oe(String($.url),String($.rel??""),String($.name??""),Number($.at)||0),!0;case"video_hide":return _e(),!0;case"video_play":return f.play().catch(()=>{}),!0;case"video_pause":return f.pause(),!0;case"video_step":return ae(Number($.dir)<0?-1:1),!0;case"video_seek":return f.currentTime=Math.max(0,Number($.t)||0),oe(),ne(),!0;case"video_state_request":return ne(),!0;case"tools_state":return n({type:"ext",op:"tools_state",state:ie()}),!0;case"webgl_demo":{let ye=H0(new Error("no WebGL 2 context"));return n({type:"ext",op:"tools_state",state:{webglCard:ye.textContent}}),!0}default:return!1}},selectionChanged($){c=$,u()},state:ie}}var G0=`/* Generated by scripts/extract-css.mjs from app/src/renderer/style.css (the Electron app). Do not edit by hand,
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

/* A card can be dragged by its header (makeCardsDraggable in ui.ts). Here the clamp is this element: #viewer is the
   whole webview surface, and the side columns are native GPUI panels around it (ADR-008), so a card cannot rest over
   them as in the Electron app, where the clamp is the work area #body. The clip margin stays for parity; the webview
   surface clips the page anyway. */
#viewer { flex:1; position:relative; z-index:5; overflow:clip; overflow-clip-margin:460px; min-height:120px;
  container-type:inline-size; container-name:viewer;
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
/* A card can be dragged by its header (makeCardsDraggable in ui.ts): out of the stack, it stays where it is
   dropped, and a double-click on the header puts it back. */
.cards > .float > .mc-hd, .cards > .float > .sc-hd { cursor:grab; touch-action:none; user-select:none; }
.cards > .float.dragging > .mc-hd, .cards > .float.dragging > .sc-hd { cursor:grabbing; }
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

`;var W0=`/* What the Rust app adds to the Electron viewer's styles: the viewer is the whole page, not a column of the app. */
html, body { margin:0; height:100%; overflow:hidden; background:var(--bg); }
#app { position:fixed; inset:0; display:block; }
#viewer { position:absolute; inset:0; min-height:0; }

/* Light mode (Settings, appearance): the app sends {type:'appearance', theme} and main.ts sets data-theme on <html>. The
   variables below repeat the light palette of rust/app/src/theme.rs; the rules after them replace the dark colours that
   viewer.css (generated from the Electron app, never edited) writes out literally. */
:root[data-theme=light] {
  color-scheme:light;
  --bg:#f4f5f8; --s1:#ffffff; --s2:#eff1f5; --s3:#e2e6ed; --line:#dde1e8; --line2:#cbd2dc;
  --tx:#1b2027; --tx2:#495360; --tx3:#6f7a87; --term:#eceff3;
  --acc:#e5800f; --acc-tx:#b25400; --acc-tint:rgba(229,128,15,.14); --acc-line:rgba(229,128,15,.45);
  --vio:#5560d9; --vio-tint:rgba(85,96,217,.12);
  --ok:#1a8f52; --warn:#a87a00; --err:#d23f3a; --err-tint:rgba(210,63,58,.10);
  --shadow:0 10px 30px rgba(40,50,70,.18);
}
:root[data-theme=light] #viewer { background:radial-gradient(ellipse at 52% 44%, #ffffff 0%, #eef1f6 60%, #e4e8ef 100%); }
:root[data-theme=light] .float, :root[data-theme=light] .vbtns, :root[data-theme=light] .v-label { background:rgba(255,255,255,.95); }
:root[data-theme=light] .vbusy { background:rgba(244,245,248,.55); }
:root[data-theme=light] .appbusy { background:rgba(244,245,248,.7); }
:root[data-theme=light] .tree { --trl:rgba(27,32,39,.3);
  text-shadow:0 0 1px #fff, 0 0 2px #fff, 0 0 4px rgba(255,255,255,.9), 0 0 8px rgba(255,255,255,.6); }
:root[data-theme=light] .tree svg.ic { filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px rgba(255,255,255,.7)); }
:root[data-theme=light] .tr-toggle:hover, :root[data-theme=light] .tree .hb:hover, :root[data-theme=light] .tr-row:hover,
:root[data-theme=light] .tr-row .tg:hover, :root[data-theme=light] .tr-ft button:hover { background:rgba(27,32,39,.08); }
:root[data-theme=light] .tr-row .tr-comp.outdated, :root[data-theme=light] .tr-note-row { background:rgba(255,255,255,.8); }
:root[data-theme=light] .tbar { background:rgba(255,255,255,.92); }
:root[data-theme=light] .btn:disabled, :root[data-theme=light] .dock button:disabled, :root[data-theme=light] .tgl:disabled,
:root[data-theme=light] .seg button:disabled, :root[data-theme=light] .tbar .play:disabled { color:#9aa4b0; }
:root[data-theme=light] .mc-err { color:#9b1c17; }
:root[data-theme=light] .btn.primary { color:#fff; }
:root[data-theme=light] .vbtns button { color:var(--tx2); }
:root[data-theme=light] .vbtns button[aria-pressed="true"] { color:var(--acc-tx); }
:root[data-theme=light] .mc-err, :root[data-theme=light] .xt-err { color:#9b1c17; }
:root[data-theme=light] .errmsg { color:#9b1c17; }

/* The app draws the cards of the tools natively (panels.ts): here they stay in the page, invisible, as the controls the
   native panels press. */
body.native-panels #cards, body.native-panels #cards *,
body.native-panels #errcard, body.native-panels #errcard *,
body.native-panels #preview-banner, body.native-panels #preview-banner *,
body.native-panels #file-banner, body.native-panels #file-banner * { visibility: hidden !important; pointer-events: none !important; }
`;var Jt=s=>{try{window.ipc?.postMessage(JSON.stringify(s))}catch{}};for(let s of[G0,W0])document.head.append(Object.assign(document.createElement("style"),{textContent:s}));document.title="LazyCAD viewer";var bf=document.createElement("div");bf.id="app";bf.innerHTML=r0;document.body.append(bf);ch();var Ze=z0(G("viewer"),()=>new Vo(G("viewer")),Jt);Ze.attachCube(G("cube-view"));function _f(s){G("btn-axes").setAttribute("aria-pressed",String(s)),document.querySelector('[data-display="axes"]')?.setAttribute("aria-checked",String(s)),Ze.setAxes(s)}var yf=(s,e)=>document.querySelector(`[data-display="${s}"]`)?.setAttribute("aria-checked",String(e));G("btn-display").addEventListener("click",()=>ki.toggle(G("menu-display"),G("btn-display"),"beside"));G("btn-axes").addEventListener("click",()=>_f(G("btn-axes").getAttribute("aria-pressed")!=="true"));document.querySelectorAll("[data-display]").forEach(s=>s.addEventListener("click",()=>{let e=s.getAttribute("aria-checked")!=="true";s.setAttribute("aria-checked",String(e)),s.dataset.display==="edges"?Ze.setEdges(e):s.dataset.display==="wire"?Ze.setWireframe(e):s.dataset.display==="axes"?_f(e):Ze.setGhost(e)}));document.querySelectorAll("[data-view]").forEach(s=>s.addEventListener("click",()=>Ze.setView(s.dataset.view)));var iS=new hh,jn=new xh({card:G("section-card"),button:G("btn-section"),close:G("btn-section-close"),axes:G("section-axes"),label:G("section-label"),range:G("section-range"),value:G("section-value"),unit:G("section-unit"),hint:G("section-hint"),flip:G("btn-section-flip"),look:G("btn-section-look")},{viewer:Ze}),_i=new fh({card:G("explode-card"),button:G("btn-explode"),close:G("btn-explode-close"),range:G("explode-range"),value:G("explode-value"),hint:G("explode-hint"),trails:G("btn-explode-trails"),fit:G("btn-explode-fit"),viewerEl:G("viewer"),back:G("btn-explode-back"),play:G("btn-explode-play"),next:G("btn-explode-next"),step:G("explode-step"),send:G("btn-explode-agent")},{viewer:Ze,busy:iS,insert:s=>Jt({type:"insert",text:s}),beforeOn:()=>Wi.stopMeasure(),settled:()=>jn.refresh()}),wi=new mh({viewer:G("viewer"),layer:G("markup"),canvas:G("mark-canvas"),text:G("mark-text"),hint:G("mark-hint"),tools:G("mark-tools"),undo:G("btn-mark-undo"),del:G("btn-mark-delete"),blank:G("btn-mark-blank"),grid:G("btn-mark-grid"),colorBtn:G("btn-mark-color"),colorSwatch:G("mark-color-sw"),palette:G("menu-mark-color"),custom:G("mark-color-custom")});function wf(){wi.active||(ki.close(),wi.open(Ze.partList().length?Ze.snapshot():null))}async function $0(){try{let s=await wi.image(),e="";for(let t=0;t<s.length;t+=32768)e+=String.fromCharCode(...s.subarray(t,t+32768));Jt({type:"markup_png",data:`data:image/png;base64,${btoa(e)}`}),wi.close()}catch(s){yo(String(s instanceof Error?s.message:s),"error")}}G("btn-mark").addEventListener("click",()=>wf());G("btn-mark-cancel").addEventListener("click",()=>wi.close());G("btn-mark-send").addEventListener("click",()=>void $0());var ln=[],sS=s=>Ze.partList().find(e=>e.id===s)?.name??s;function ms(s,e,t=null){ln=[...new Set(s)];let n=e&&ln.includes(e)?e:ln.at(-1)??null;Ze.setSelection(ln,n),Xs.select(ln),Wi.selectionChanged(ln,n,n===e?t:null),Z0.selectionChanged(ln),Jt({type:"pick",name:n?sS(n):null})}var Xs=new vh(G("tree"),{select:s=>{if(s.how==="replace")ms([s.id],s.id);else if(s.how==="range")ms(s.ids,s.id);else{let e=ln.includes(s.id);ms(e?ln.filter(t=>t!==s.id):[...ln,s.id],e?null:s.id)}},setVisible:(s,e)=>Ze.setVisible(s,e),isVisible:s=>Ze.isVisible(s),setGhost:(s,e)=>Ze.setGhosted(s,e),isGhost:s=>Ze.isGhosted(s),showAll:()=>Ze.showAll(),context:(s,e,t)=>Wi.partMenu(s,e,t),groupContext:(s,e,t,n)=>Wi.groupMenu(s,e,t,n),updateComponents:s=>Jt({type:"ext",op:"update_components",name:s}),resized:()=>Mf()});Xs.setTitle("Model");var Wi=_0({viewer:Ze,tree:Xs,post:Jt,picked:()=>ln,setPicked:(s,e)=>ms(s,e),stopExplode:()=>{_i.isActive&&_i.setActive(!1,!1)},markupActive:()=>wi.active});Xg(G("cards"),G("viewer"));function Mf(){let s=G("dock"),e=G("vtop");G("tree-space").style.width=`${G("tree").offsetWidth}px`,s.classList.remove("compact");let t=e.clientWidth-G("tree-space").offsetWidth-e.querySelector(".cubespace").offsetWidth-36;s.classList.toggle("compact",s.scrollWidth>t)}new ResizeObserver(()=>Mf()).observe(G("viewer"));Ze.onPick=(s,e)=>{if(!(e.shift||e.ctrl)){ms(s?[s.partId]:[],s?.partId??null,s);return}if(s){if(e.ctrl&&ln.includes(s.partId)){let t=ln.filter(n=>n!==s.partId);ms(t,t.at(-1)??null);return}ms([...ln,s.partId],s.partId,s)}};Ze.onContext=(s,e,t)=>Wi.contextAt(s,e,t);Ze.onBox=(s,e)=>ms(e?[...ln,...s]:s,s.at(-1)??null);function rS(s){let e=Ze.partList();ln=ln.filter(o=>e.some(a=>a.id===o)),Xs.set(e,ln),Mf(),Wi.afterLoad();let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=Ze.explodeParts();for(let o of i)for(let a=0;a<3;a++)t[a]=Math.min(t[a],o.min[a]),n[a]=Math.max(n[a],o.max[a]);let r=i.length?n.map((o,a)=>o-t[a]):[0,0,0];Jt({type:"loaded",label:s,parts:e.map(o=>o.name),size:r})}async function Y0(s,e){await Ze.load(s),rS(e),ml.modelChanged()}async function oS(s){try{let e=await fetch(s);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${s}`);await Y0(await e.arrayBuffer(),s)}catch(e){Jt({type:"error",message:String(e instanceof Error?e.message:e)})}}async function aS(){let s=new Bt,e=(n,i,r,o,a,l,c,h,u,d)=>{let p=new Bt;p.name=i,p.userData.soma={partId:`${n}:${i}`,name:i,role:r,faces:[]};let g=new xt(new Ri(o,a,l),new mi({color:d,metalness:.1,roughness:.6}));g.name=i,g.position.set(c,h,u);let x=new ts(new nr(g.geometry,30),new Wn({color:2105376}));x.position.copy(g.position),p.add(g,x),s.add(p)};e(0,"base","part",40,30,10,0,0,5,12106948),e(1,"column","part",10,10,20,0,0,20,10135240),e(2,"cap","part",40,30,4,0,0,32,13215082);let t=await new Promise((n,i)=>new pr().parse(s,r=>n(r),i,{binary:!0}));await Y0(t,"demo")}var lS=s=>{let e=JSON.stringify(s),t=n=>JSON.stringify(n.map(({mod:i,button:r,action:o})=>({mod:i,button:r,action:o})));return ja.find(n=>t(n.bindings)===e)?.id??"soma"},cS=(s,e=2e4)=>new Promise(t=>{let n=performance.now();(function i(){s()?t(!0):performance.now()-n>e?t(!1):setTimeout(i,50)})()}),K0=(s,e)=>{s.value=String(e),s.dispatchEvent(new Event("input",{bubbles:!0})),s.dispatchEvent(new Event("change",{bubbles:!0}))};function hS(s){if(s.enabled===!1){jn.setActive(!1);return}if(jn.setActive(!0),s.axis&&["x","y","z"].includes(s.axis)&&G("section-axes").querySelector(`[data-axis="${s.axis}"]`)?.click(),s.flip!==void 0&&jn.state().flipped!==!!s.flip&&G("btn-section-flip").click(),s.offset!==void 0){let e=G("section-range");K0(e,Number(e.min)+Math.max(0,Math.min(1,s.offset))*(Number(e.max)-Number(e.min)))}}var j0=0;async function uS(s){let e=Math.max(0,Math.min(1,Number(s)||0));if(j0=e,e===0){_i.setActive(!1);return}_i.isActive||_i.setActive(!0),await cS(()=>!G("explode-card").hidden)&&K0(G("explode-range"),Math.round(e*100))}async function dS(){wf();let s=wi;s.shapes.push({id:1,tool:"pen",color:"#f0524d",pts:[[-90,-40],[0,40],[90,-20]],x:120,y:90,rot:0,sx:1,sy:1}),s.draw(),await $0()}async function pS(){let s=G("section-card");jn.setActive(!0),await new Promise(x=>setTimeout(x,150));let e=s.querySelector(".mc-hd");e.dispatchEvent(new MouseEvent("dblclick",{bubbles:!0}));let t=s.getBoundingClientRect(),n=G("viewer").getBoundingClientRect(),i=8,r=Math.max(0,n.right-i-t.width-t.left),o=Math.max(0,t.top-(n.top+i)),a=Math.min(90,r),l=-Math.min(60,o),c=t.left+60,h=t.top+t.height/2,u=(x,m,f)=>e.dispatchEvent(new PointerEvent(x,{clientX:m,clientY:f,bubbles:!0,cancelable:!0,button:0,buttons:1,pointerId:7,isPrimary:!0}));u("pointerdown",c,h),u("pointermove",c+a,h+l),u("pointerup",c+a,h+l);let d=s.getBoundingClientRect();e.dispatchEvent(new MouseEvent("dblclick",{bubbles:!0}));let p=s.getBoundingClientRect(),g=x=>Math.round(x);Jt({type:"ext",op:"cards_demo",ok:g(d.left-t.left)===g(a)&&g(d.top-t.top)===g(l)&&g(p.left-t.left)===0&&g(p.top-t.top)===0&&s.style.transform==="",moved:{left:g(d.left-t.left),top:g(d.top-t.top)},want:{left:g(a),top:g(l)},viewer:{width:g(n.width),height:g(n.height)},back:{left:g(p.left-t.left),top:g(p.top-t.top)}}),jn.setActive(!1)}function X0(){let s=Ze.partList(),e=Ze.explodeState(),t=Ze.viewState(),n=jn.state();return{markup:wi.active,markupStrokes:wi.state().shapes.length,section:{enabled:n.active,axis:n.axis,offset:n.range[1]>n.range[0]&&n.shown!==null?(n.shown-n.range[0])/(n.range[1]-n.range[0]):null,flip:n.flipped},explode:j0,explodeShown:_i.state().shown,explodeActive:_i.isActive,parts:s.map(i=>[i.name,Ze.isVisible(i.id),e.offsets[i.id]??[0,0,0]]),meshes:s.length,camera:t.dir.map(i=>i*t.dist).map((i,r)=>i+t.target[r]),edges:!0,projection:Ze.projection,selection:Ze.selectionIds,tree:Xs.names()}}var ml=N0({viewer:Ze,mount:G("viewer"),post:Jt,beforeOn:()=>{_i.isActive&&_i.setActive(!1,!1),jn.state().active&&jn.setActive(!1)},fetchBinary:async s=>{let e=await fetch(s);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${s}`);return e.arrayBuffer()}}),Z0=V0({viewer:Ze,tree:Xs,section:jn,post:Jt,endOthers:()=>{Wi.stopMeasure(),_i.isActive&&_i.setActive(!1,!1),jn.state().active&&!jn.fromDrawing&&jn.setActive(!1),ml.handle({type:"anim_hide"}),ml.handle({type:"result_hide"})},markupActive:()=>wi.active}),q0=A0(Jt),fS=U0({post:Jt,fetchBinary:async s=>{let e=await fetch(s);if(!e.ok)throw new Error(`${e.status} ${e.statusText}: ${s}`);return e.arrayBuffer()}}),mS={receive(s){switch(s.type){case"load":oS(s.url);break;case"demo":aS();break;case"fit":Ze.setView("fit");break;case"appearance":document.documentElement.dataset.theme=s.theme==="light"?"light":"dark",u0(s.lang==="vi"?"vi":"en"),Ze.requestRender();break;case"view":Ze.setView(s.name);break;case"title":Xs.setTitle(String(s.name??"Model"));break;case"display":{let e=s.display??{};"edges"in e&&(Ze.setEdges(!!e.edges),yf("edges",!!e.edges)),"wireframe"in e&&(Ze.setWireframe(!!e.wireframe),yf("wire",!!e.wireframe)),"transparent"in e&&(Ze.setGhost(!!e.transparent),yf("ghost",!!e.transparent)),"axes"in e&&_f(!!e.axes),e.projection&&Ze.setProjection(e.projection);break}case"navigation":Ze.setNavigation(s.preset&&ja.some(e=>e.id===s.preset)?s.preset:lS(s.bindings),!!s.invertZoom);break;case"markup":s.on?wf():wi.close();break;case"markup_demo":dS();break;case"cards_demo":pS();break;case"panels_demo":{let e=Ze.partList()[0];s.what==="pick"&&e?ms([e.id],e.id):s.what==="measure"&&document.getElementById("btn-measure")?.click();break}case"native_panels":document.body.classList.toggle("native-panels",!!s.on),q0.resend();break;case"stats":Jt({type:"stats",stats:X0()});break;case"capture":{try{let e=Ze.snapshot(),t=e;e.width>1600&&(t=document.createElement("canvas"),t.width=1600,t.height=Math.round(e.height*1600/e.width),t.getContext("2d").drawImage(e,0,0,t.width,t.height)),Jt({type:"ext",op:"capture_done",rid:s.rid,data:t.toDataURL("image/png"),width:t.width,height:t.height})}catch(e){Jt({type:"ext",op:"capture_done",rid:s.rid,error:String(e instanceof Error?e.message:e)})}break}case"section":hS(s.section??{});break;case"explode":uS(s.amount);break;case"visibility":{let e=Ze.partList().filter(t=>t.name===s.name).map(t=>t.id);Ze.setVisible(e,!!s.visible),Xs.render();break}default:!q0.handle(s)&&!fS.handle(s)&&!ml.handle(s)&&!Z0.handle(s)&&!Wi.receive(s)&&Jt({type:"error",message:`unknown message ${s.type}`})}},stats:X0,measure:Wi.measure,extras:()=>Wi.state(),overlays:()=>ml.state()};window.soma=mS;window.addEventListener("keydown",s=>{if(s.target?.closest?.("input, textarea, select, [contenteditable=true]"))return;let e=s.ctrlKey||s.metaKey,t="";s.key==="F1"&&!e&&!s.altKey?t="f1":e&&!s.altKey&&["1","2","3"].includes(s.key)&&!s.shiftKey?t=`mod-${s.key}`:e&&!s.altKey&&s.key.toLowerCase()==="s"&&(t=s.shiftKey?"mod-shift-s":"mod-s"),t&&(s.preventDefault(),Jt({type:"ext",op:"key",key:t}))});window.addEventListener("error",s=>Jt({type:"error",message:String(s.message)}));Jt({type:"ready"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
