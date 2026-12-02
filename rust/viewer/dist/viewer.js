(()=>{var Mn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dp=0,Zh=1,fp=2;var Jh=1,pp=2,pi=3,an=0,Ve=1,Ie=2,Hi=0,Cs=1,Qh=2,tu=3,eu=4,mp=5,es=100,gp=101,xp=102,yp=103,vp=104,_p=200,bp=201,Mp=202,wp=203,al=204,ll=205,Ep=206,Sp=207,Tp=208,Ap=209,Rp=210,Cp=211,Pp=212,Ip=213,Lp=214,Sl=0,Tl=1,Al=2,Ps=3,Rl=4,Cl=5,Pl=6,Il=7,nu=0,Dp=1,Np=2,Vi=0,Up=1,Op=2,kp=3,Bp=4,Fp=5,zp=6,Hp=7,zh="attached",Vp="detached",iu=300,ks=301,Bs=302,Ll=303,Dl=304,ta=306,si=1e3,Bn=1001,ns=1002,ze=1003,Ir=1004;var Gi=1005;var Ze=1006,us=1007;var Pn=1008;var Jn=1009,su=1010,ru=1011,Lr=1012,Nl=1013,ds=1014,Fn=1015,Dr=1016,Ul=1017,Ol=1018,Nr=1020,ou=35902,au=35899,lu=1021,cu=1022,pn=1023,Mr=1026,Ur=1027,kl=1028,Bl=1029,hu=1030,Fl=1031;var zl=1033,ea=33776,na=33777,ia=33778,sa=33779,Hl=35840,Vl=35841,Gl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Kl=37808,$l=37809,jl=37810,Zl=37811,Jl=37812,Ql=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,fc=36285,pc=36286;var Pi=2300,Ii=2301,ol=2302,Hh=2400,Vh=2401,Gh=2402,Gp=2500;var uu=0,ra=1,Or=2,Wp=3200,Xp=3201;var du=0,qp=1,Qn="",Re="srgb",Je="srgb-linear",Ao="linear",he="srgb";var Rs=7680,oa=7681;var fu=34055,pu=34056;var mu=517;var Ro=519,Yp=512,Kp=513,$p=514,gu=515,jp=516,Zp=517,Jp=518,Qp=519,cl=35044;var xu="300 es",Yn=2e3,Co=2001;var ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,_r=Math.PI/180,Is=180/Math.PI;function Kn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function kt(r,t,e){return Math.max(t,Math.min(e,r))}function yu(r,t){return(r%t+t)%t}function _x(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function bx(r,t,e){return r!==t?(e-r)/(t-r):0}function To(r,t,e){return(1-e)*r+e*t}function Mx(r,t,e,n){return To(r,t,1-Math.exp(-e*n))}function wx(r,t=1){return t-Math.abs(yu(r,t*2)-t)}function Ex(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Sx(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Tx(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Ax(r,t){return r+Math.random()*(t-r)}function Rx(r){return r*(.5-Math.random())}function Cx(r){r!==void 0&&(Ef=r);let t=Ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Px(r){return r*_r}function Ix(r){return r*Is}function Lx(r){return(r&r-1)===0&&r!==0}function Dx(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nx(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ux(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ce(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var wn={DEG2RAD:_r,RAD2DEG:Is,generateUUID:Kn,clamp:kt,euclideanModulo:yu,mapLinear:_x,inverseLerp:bx,lerp:To,damp:Mx,pingpong:wx,smoothstep:Ex,smootherstep:Sx,randInt:Tx,randFloat:Ax,randFloatSpread:Rx,seededRandom:Cx,degToRad:Px,radToDeg:Ix,isPowerOfTwo:Lx,ceilPowerOfTwo:Dx,floorPowerOfTwo:Nx,setQuaternionFromProperEuler:Ux,normalize:ce,denormalize:qn},ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,p*v);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new A,Sf=new Pe,Vt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],_=i[4],y=i[7],b=i[2],E=i[5],S=i[8];return s[0]=o*x+a*v+l*b,s[3]=o*m+a*_+l*E,s[6]=o*p+a*y+l*S,s[1]=c*x+h*v+u*b,s[4]=c*m+h*_+u*E,s[7]=c*p+h*y+u*S,s[2]=d*x+f*v+g*b,s[5]=d*m+f*_+g*E,s[8]=d*p+f*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uh.makeScale(t,e)),this}rotate(t){return this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new Vt;function vu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function tm(){let r=wr("canvas");return r.style.display="block",r}var Tf={};function Er(r){r in Tf||(Tf[r]=!0,console.warn(r))}function em(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Af=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let r={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Ao:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Je]:{primaries:t,whitePoint:n,transfer:Ao,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),r}var te=Ox();function Ci(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function br(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var tr,Sr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=wr("canvas")),tr.width=t.width,tr.height=t.height;let i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kx=0,is=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(dh(i[o].image)):s.push(dh(i[o]))}else s=dh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function dh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Sr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bx=0,fh=new A,Be=class r extends ri{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Bn,i=Bn,s=Ze,o=Pn,a=pn,l=Jn,c=r.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Kn(),this.name="",this.source=new is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=iu;Be.DEFAULT_ANISOTROPY=1;var Yt=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,b=(p+1)/2,E=(h+d)/4,S=(u+x)/4,R=(g+m)/4;return _>y&&_>b?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=S/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=R/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=S/s,i=R/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new Be(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new is(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Pa.subVectors(this.max,mo),er.subVectors(t.a,mo),nr.subVectors(t.b,mo),ir.subVectors(t.c,mo),$i.subVectors(nr,er),ji.subVectors(ir,nr),Es.subVectors(er,ir);let e=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-Es.z,Es.y,$i.z,0,-$i.x,ji.z,0,-ji.x,Es.z,0,-Es.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-Es.y,Es.x,0];return!ph(e,er,nr,ir,Pa)||(e=[1,0,0,0,1,0,0,0,1],!ph(e,er,nr,ir,Pa))?!1:(Ia.crossVectors($i,ji),e=[Ia.x,Ia.y,Ia.z],ph(e,er,nr,ir,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new A,new A,new A,new A,new A,new A,new A,new A],Gn=new A,Ca=new Xt,er=new A,nr=new A,ir=new A,$i=new A,ji=new A,Es=new A,mo=new A,Pa=new A,Ia=new A,Ss=new A;function ph(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ss.fromArray(r,s);let a=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Fx=new Xt,go=new A,mh=new A,Fe=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(mh)),this.expandByPoint(go.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ei=new A,gh=new A,La=new A,Zi=new A,xh=new A,Da=new A,yh=new A,vn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gh.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(gh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(La),a=Zi.dot(this.direction),l=-Zi.dot(La),c=Zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gh).addScaledVector(La,d),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,i,s){xh.subVectors(e,t),Da.subVectors(n,t),yh.crossVectors(xh,Da);let o=this.direction.dot(yh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);let l=a*this.direction.dot(Da.crossVectors(Zi,Da));if(l<0)return null;let c=a*this.direction.dot(xh.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(yh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/sr.setFromMatrixColumn(t,0).length(),s=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zx,t,Hx)}lookAt(t,e,n){let i=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ji.crossVectors(n,An),Ji.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ji.crossVectors(n,An)),Ji.normalize(),Na.crossVectors(An,Ji),i[0]=Ji.x,i[4]=Na.x,i[8]=An.x,i[1]=Ji.y,i[5]=Na.y,i[9]=An.y,i[2]=Ji.z,i[6]=Na.z,i[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],b=n[15],E=i[0],S=i[4],R=i[8],M=i[12],w=i[1],P=i[5],I=i[9],D=i[13],U=i[2],k=i[6],H=i[10],$=i[14],G=i[3],K=i[7],J=i[11],rt=i[15];return s[0]=o*E+a*w+l*U+c*G,s[4]=o*S+a*P+l*k+c*K,s[8]=o*R+a*I+l*H+c*J,s[12]=o*M+a*D+l*$+c*rt,s[1]=h*E+u*w+d*U+f*G,s[5]=h*S+u*P+d*k+f*K,s[9]=h*R+u*I+d*H+f*J,s[13]=h*M+u*D+d*$+f*rt,s[2]=g*E+x*w+m*U+p*G,s[6]=g*S+x*P+m*k+p*K,s[10]=g*R+x*I+m*H+p*J,s[14]=g*M+x*D+m*$+p*rt,s[3]=v*E+_*w+y*U+b*G,s[7]=v*S+_*P+y*k+b*K,s[11]=v*R+_*I+y*H+b*J,s[15]=v*M+_*D+y*$+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,b=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=e*v+n*_+i*y+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=v*S,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*S,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*S,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*S,t[4]=_*S,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*S,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*S,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*S,t[8]=y*S,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*S,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*S,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*S,t[12]=b*S,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*S,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*S,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=l*c,_=l*h,y=l*u,b=n.x,E=n.y,S=n.z;return i[0]=(1-(x+p))*b,i[1]=(f+y)*b,i[2]=(g-_)*b,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+_)*S,i[9]=(m-v)*S,i[10]=(1-(d+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=sr.set(i[0],i[1],i[2]).length(),o=sr.set(i[4],i[5],i[6]).length(),a=sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Wn.copy(this);let c=1/s,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Yn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Yn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Co)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Yn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Co)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new A,Wn=new ft,zx=new A(0,0,0),Hx=new A(1,1,1),Ji=new A,Na=new A,An=new A,Cf=new ft,Pf=new Pe,$n=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vx=0,If=new A,rr=new Pe,Si=new ft,Ua=new A,xo=new A,Gx=new A,Wx=new Pe,Lf=new A(1,0,0),Df=new A(0,1,0),Nf=new A(0,0,1),Uf={type:"added"},Xx={type:"removed"},or={type:"childadded",child:null},vh={type:"childremoved",child:null},xe=class r extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new $n,n=new Pe,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Vt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(xo,Ua,this.up):Si.lookAt(Ua,xo,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Si),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xx),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,Gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};xe.DEFAULT_UP=new A(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new A,Ti=new A,_h=new A,Ai=new A,ar=new A,lr=new A,Of=new A,bh=new A,Mh=new A,wh=new A,Eh=new Yt,Sh=new Yt,Th=new Yt,$e=class r{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xn.subVectors(t,e),i.cross(Xn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Xn.subVectors(i,e),Ti.subVectors(n,e),_h.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(Ti),l=Xn.dot(_h),c=Ti.dot(Ti),h=Ti.dot(_h),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Eh.setScalar(0),Sh.setScalar(0),Th.setScalar(0),Eh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Eh,s.x),o.addScaledVector(Sh,s.y),o.addScaledVector(Th,s.z),o}static isFrontFacing(t,e,n,i){return Xn.subVectors(n,e),Ti.subVectors(t,e),Xn.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Xn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ar.subVectors(i,n),lr.subVectors(s,n),bh.subVectors(t,n);let l=ar.dot(bh),c=lr.dot(bh);if(l<=0&&c<=0)return e.copy(n);Mh.subVectors(t,i);let h=ar.dot(Mh),u=lr.dot(Mh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);wh.subVectors(t,s);let f=ar.dot(wh),g=lr.dot(wh);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(lr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Of.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Of,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Ah(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=yu(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ah(o,s,t+1/3),this.g=Ah(o,s,t),this.b=Ah(o,s,t-1/3)}return te.colorSpaceToWorking(this,i),this}setStyle(t,e=Re){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=nm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return te.workingToColorSpace(on.copy(this),t),Math.round(kt(on.r*255,0,255))*65536+Math.round(kt(on.g*255,0,255))*256+Math.round(kt(on.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(on.copy(this),e);let n=on.r,i=on.g,s=on.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Re){te.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,i=on.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Oa);let n=To(Qi.h,Oa.h,e),i=To(Qi.s,Oa.s,e),s=To(Qi.l,Oa.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new At;At.NAMES=nm;var qx=0,fn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Cs,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==an&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},He=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new A,ka=new ot,Yx=0,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}};var Io=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kx=0,kn=new ft,Rh=new xe,cr=new A,Rn=new Xt,yo=new Xt,Ye=new A,ye=class r extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?Lo:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Rn.min,yo.min),Rn.expandByPoint(Ye),Ye.addVectors(Rn.max,yo.max),Rn.expandByPoint(Ye)):(Rn.expandByPoint(yo.min),Rn.expandByPoint(yo.max))}Rn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),Ye.add(cr)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new A,l[R]=new A;let c=new A,h=new A,u=new A,d=new ot,f=new ot,g=new ot,x=new A,m=new A;function p(R,M,w){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[M].add(x),a[w].add(x),l[R].add(m),l[M].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,M=v.length;R<M;++R){let w=v[R],P=w.start,I=w.count;for(let D=P,U=P+I;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new A,y=new A,b=new A,E=new A;function S(R){b.fromBufferAttribute(i,R),E.copy(b);let M=a[R];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(E,M);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,M=v.length;R<M;++R){let w=v[R],P=w.start,I=w.count;for(let D=P,U=P+I;D<U;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new ft,Ts=new vn,Ba=new Fe,Bf=new A,Fa=new A,za=new A,Ha=new A,Ch=new A,Va=new A,Ff=new A,Ga=new A,ue=class extends xe{constructor(t=new ye,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ch.fromBufferAttribute(u,t),o?Va.addScaledVector(Ch,h):Va.addScaledVector(Ch.sub(e),h))}e.add(Va)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ts.copy(t.ray).recast(t.near),!(Ba.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ba,Bf)===null||Ts.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(kf.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let E=a.getX(y),S=a.getX(y+1),R=a.getX(y+2);i=Wa(this,p,t,n,c,h,u,E,S,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=Wa(this,o,t,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let E=y,S=y+1,R=y+2;i=Wa(this,p,t,n,c,h,u,E,S,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;i=Wa(this,o,t,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function $x(r,t,e,n,i,s,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===an,a),l===null)return null;Ga.copy(a),Ga.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:r}}function Wa(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Fa),r.getVertexPosition(l,za),r.getVertexPosition(c,Ha);let h=$x(r,t,e,n,Fa,za,Ha,Ff);if(h){let u=new A;$e.getBarycoord(Ff,Fa,za,Ha,u),i&&(h.uv=$e.getInterpolatedAttribute(i,a,l,c,u,new ot)),s&&(h.uv1=$e.getInterpolatedAttribute(s,a,l,c,u,new ot)),o&&(h.normal=$e.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};$e.getNormal(Fa,za,Ha,d.normal),h.face=d,h.barycoord=u}return h}var ai=class r extends ye{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(x,m,p,v,_,y,b,E,S,R,M){let w=y/S,P=b/R,I=y/2,D=b/2,U=E/2,k=S+1,H=R+1,$=0,G=0,K=new A;for(let J=0;J<H;J++){let rt=J*P-D;for(let _t=0;_t<k;_t++){let Pt=_t*w-I;K[x]=Pt*v,K[m]=rt*_,K[p]=U,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(_t/S),u.push(1-J/R),$+=1}}for(let J=0;J<R;J++)for(let rt=0;rt<S;rt++){let _t=d+rt+k*J,Pt=d+rt+k*(J+1),ne=d+(rt+1)+k*(J+1),Ot=d+(rt+1)+k*J;l.push(_t,Pt,Ot),l.push(Pt,ne,Ot),G+=6}a.addGroup(f,G,M),f+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function cn(r){let t={};for(let e=0;e<r.length;e++){let n=Fs(r[e]);for(let i in n)t[i]=n[i]}return t}function jx(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function _u(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var aa={clone:Fs,merge:cn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Do=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new A,zf=new ot,Hf=new ot,ke=class extends Do{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Hf),e.subVectors(Hf,zf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=-90,ur=1,dl=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(hr,ur,t,e);i.layers=this.layers,this.add(i);let s=new ke(hr,ur,t,e);s.layers=this.layers,this.add(s);let o=new ke(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new ke(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new ke(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new ke(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends Be{constructor(t=[],e=ks,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new No(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),s=new Cn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Hi});s.uniforms.tEquirect.value=e;let o=new ue(i,s),a=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Ze),new dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ce=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var li=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ss=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new A,ln=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,vo=new A,fr=new A,pr=new A,mr=new ot,_o=new ot,im=new ft,Xa=new A,bo=new A,qa=new A,Vf=new ot,Ph=new ot,Gf=new ot,Uo=class extends xe{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ss(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new ln(n,3,0,!1)),dr.setAttribute("uv",new ln(n,2,3,!1))}this.geometry=dr,this.material=t,this.center=new ot(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),im.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Ya(Xa.set(-.5,-.5,0),pr,o,fr,i,s),Ya(bo.set(.5,-.5,0),pr,o,fr,i,s),Ya(qa.set(.5,.5,0),pr,o,fr,i,s),Vf.set(0,0),Ph.set(1,0),Gf.set(1,1);let a=t.ray.intersectTriangle(Xa,bo,qa,!1,vo);if(a===null&&(Ya(bo.set(-.5,.5,0),pr,o,fr,i,s),Ph.set(0,1),a=t.ray.intersectTriangle(Xa,qa,bo,!1,vo),a===null))return;let l=t.ray.origin.distanceTo(vo);l<t.near||l>t.far||e.push({distance:l,point:vo.clone(),uv:$e.getInterpolation(vo,Xa,bo,qa,Vf,Ph,Gf,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ya(r,t,e,n,i,s){mr.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(_o.x=s*mr.x-i*mr.y,_o.y=i*mr.x+s*mr.y):_o.copy(mr),r.copy(t),r.x+=_o.x,r.y+=_o.y,r.applyMatrix4(im)}var Wf=new A,Xf=new Yt,qf=new Yt,t0=new A,Yf=new ft,Ka=new A,Ih=new Fe,Kf=new ft,Lh=new vn,Oo=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(i),t.ray.intersectsSphere(Ih)!==!1&&(Kf.copy(i).invert(),Lh.copy(t.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Yt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Xf.fromBufferAttribute(i.attributes.skinIndex,t),qf.fromBufferAttribute(i.attributes.skinWeight,t),Wf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=qf.getComponent(s);if(o!==0){let a=Xf.getComponent(s);Yf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(t0.copy(Wf).applyMatrix4(Yf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},ko=class extends Be{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ze,h=ze,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new ft,e0=new ft,Bo=class r{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:e0;$f.multiplyMatrices(a,e[s]),$f.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ko(e,t,t,pn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Cr),this.bones.push(o),this.boneInverses.push(new ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},rs=class extends Kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ft,jf=new ft,$a=[],Zf=new Xt,n0=new ft,Mo=new ue,wo=new Fe,Fo=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,n0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Zf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),wo.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,gr),jf.multiplyMatrices(n,gr),Mo.matrixWorld=jf,Mo.raycast(t,$a);for(let o=0,a=$a.length;o<a;o++){let l=$a[o];l.instanceId=s,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(i*this.count),i,this.count,kl,Fn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dh=new A,i0=new A,s0=new Vt,Ke=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dh.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),i=this.coplanarPoint(Dh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Fe,r0=new ot(.5,.5),ja=new A,os=class{constructor(t=new Ke,e=new Ke,n=new Ke,i=new Ke,s=new Ke,o=new Ke){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],_=s[13],y=s[14],b=s[15];if(i[0].setComponents(c-o,f-h,p-g,b-v).normalize(),i[1].setComponents(c+o,f+h,p+g,b+v).normalize(),i[2].setComponents(c+a,f+u,p+x,b+_).normalize(),i[3].setComponents(c-a,f-u,p-x,b-_).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,p-m,b-y).normalize();else if(i[4].setComponents(c-l,f-d,p-m,b-y).normalize(),e===Yn)i[5].setComponents(c+l,f+d,p+m,b+y).normalize();else if(e===Co)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=r0.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ja.x=i.normal.x>0?t.max.x:t.min.x,ja.y=i.normal.y>0?t.max.y:t.min.y,ja.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jn=class extends fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pl=new A,ml=new A,Jf=new ft,Eo=new vn,Za=new Fe,Nh=new A,Qf=new A,Li=class extends xe{constructor(t=new ye,e=new jn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)pl.fromBufferAttribute(e,i-1),ml.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=s,t.ray.intersectsSphere(Za)===!1)return;Jf.copy(i).invert(),Eo.copy(t.ray).applyMatrix4(Jf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),_=Ja(this,t,Eo,l,p,v,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ja(this,t,Eo,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ja(this,t,Eo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Ja(this,t,Eo,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ja(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(pl.fromBufferAttribute(a,i),ml.fromBufferAttribute(a,s),e.distanceSqToSegment(pl,ml,Nh,Qf)>n)return;Nh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Nh);if(!(c<t.near||c>t.far))return{distance:c,point:Qf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var tp=new A,ep=new A,Di=class extends Li{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tp.fromBufferAttribute(e,i),ep.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tp.distanceTo(ep);t.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends Li{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ci=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},np=new ft,Wh=new vn,Qa=new Fe,tl=new A,Ni=class extends xe{constructor(t=new ye,e=new ci){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=s,t.ray.intersectsSphere(Qa)===!1)return;np.copy(i).invert(),Wh.copy(t.ray).applyMatrix4(np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);tl.fromBufferAttribute(u,m),ip(tl,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)tl.fromBufferAttribute(u,g),ip(tl,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ip(r,t,e,n,i,s,o){let a=Wh.distanceSqToPoint(r);if(a<e){let l=new A;Wh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends Be{constructor(t,e,n,i,s,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var as=class extends Be{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ho=class extends Be{constructor(t,e,n=ds,i,s,o,a=ze,l=ze,c,h=Mr,u=1){if(h!==Mr&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vo=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var el=new A,nl=new A,Uh=new A,il=new $e,Ds=class extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(_r*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=il;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),il.getNormal(Uh),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],b=u[_],E=il[h[v]],S=il[h[_]],R=`${y}_${b}`,M=`${b}_${y}`;M in d&&d[M]?(Uh.dot(d[M].normal)<=s&&(f.push(E.x,E.y,E.z),f.push(S.x,S.y,S.z)),d[M]=null):R in d||(d[R]={index0:c[v],index1:c[_],normal:Uh.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];el.fromBufferAttribute(a,x),nl.fromBufferAttribute(a,m),f.push(el.x,el.y,el.z),f.push(nl.x,nl.y,nl.z)}this.setAttribute("position",new Se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Ui=class r extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<c;_++){let y=_*u-s;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),b=v+1+c*(p+1),E=v+1+c*p;f.push(_,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Go=class extends ye{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new A,s=new A;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let g=d,x=d+f;g<x;g+=3)for(let m=0;m<3;m++){let p=a.getX(g+m),v=a.getX(g+(m+1)%3);i.fromBufferAttribute(o,p),s.fromBufferAttribute(o,v),sp(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),sp(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Se(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function sp(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Oi=class extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends Oi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var gl=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sl(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function o0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function a0(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function rp(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function sm(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var ki=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:s=t,a=2*e-n;break;case Gh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*n-e;break;case Gh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+v*o[c+b]+_*o[l+b]+y*o[u+b];return s}},vl=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},_l=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sl(e,this.TimeBufferType),this.values=sl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sl(t.times,Array),values:sl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Pi:e=this.InterpolantFactoryMethodDiscrete;break;case Ii:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pi;case this.InterpolantFactoryMethodLinear:return Ii;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&o0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ol,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ii;var Bi=class extends bn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Pi;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};Wo.prototype.ValueTypeName="color";var hi=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};hi.prototype.ValueTypeName="number";var bl=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}},ui=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends bn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Pi;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};di.prototype.ValueTypeName="vector";var Xo=class{constructor(t="",e=-1,n=[],i=Gp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(c0(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=a0(l);l=rp(l,1,h),c=rp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new hi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];sm(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new hi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(di,f+".position",d,"pos",i),n(ui,f+".quaternion",d,"rot",i),n(di,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function l0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return Wo;case"quaternion":return ui;case"bool":case"boolean":return Bi;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function c0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=l0(r.type);if(r.times===void 0){let e=[],n=[];sm(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var ii={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ml=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rm=new Ml,fi=class{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},Xh=class extends Error{constructor(t,e){super(t),this.response=e}},Pr=class extends fi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=ii.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Ri[t]!==void 0){Ri[t].push({onLoad:e,onProgress:n,onError:i});return}Ri[t]=[],Ri[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ri[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,S=h.length;E<S;E++){let R=h[E];R.onProgress&&R.onProgress(b)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ii.add(`file:${t}`,c);let h=Ri[t];delete Ri[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ri[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ri[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=new WeakMap,wl=class extends fi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ii.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=wr("img");function l(){h(),e&&e(this);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),ii.remove(`image:${t}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}xr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ii.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var qo=class extends fi{constructor(t){super(t)}load(t,e,n,i){let s=new Be,o=new wl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Ns=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Yo=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oh=new ft,op=new A,ap=new A,Ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;op.setFromMatrixPosition(t.matrixWorld),e.position.copy(op),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),Oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qh=class extends Ko{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$o=class extends Ns{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},lp=new ft,So=new A,kh=new A,Yh=class extends Ko{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),So.setFromMatrixPosition(t.matrixWorld),n.position.copy(So),kh.copy(n.position),kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(kh),n.updateMatrixWorld(),i.makeTranslation(-So.x,-So.y,-So.z),lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp,n.coordinateSystem,n.reversedDepth)}},jo=class extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zn=class extends Do{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kh=class extends Ko{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Zo=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Bh=new WeakMap,Jo=class extends fi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ii.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(Bh.has(o)===!0)i&&i(Bh.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ii.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Bh.set(l,c),ii.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});ii.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var El=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bu="\\[\\]\\.:\\/",h0=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",u0="[^"+bu.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",Mu),f0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),g0=new RegExp("^"+d0+f0+p0+m0+"$"),x0=["material","materials","bones","map"],$h=class{constructor(t,e,n){let i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(t){let e=g0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);x0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=$h;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rE=new Float32Array(1);var ls=class extends ss{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var cp=new ft,Os=class{constructor(t,e,n=0,i=1/0){this.ray=new vn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(t,e=!0,n=[]){return jh(t,this,n,e),n.sort(hp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)jh(t[i],this,n,e);return n.sort(hp),n}};function hp(r,t){return r.distance-t.distance}function jh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)jh(s[o],t,e,!0)}}var cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var up=new A,rl=new A,yr=new A,vr=new A,Fh=new A,y0=new A,v0=new A,Qe=class{constructor(t=new A,e=new A){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){up.subVectors(t,this.start),rl.subVectors(this.end,this.start);let n=rl.dot(rl),s=rl.dot(up)/n;return e&&(s=kt(s,0,1)),s}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=y0,n=v0){let i=10000000000000001e-32,s,o,a=this.start,l=t.start,c=this.end,h=t.end;yr.subVectors(c,a),vr.subVectors(h,l),Fh.subVectors(a,l);let u=yr.dot(yr),d=vr.dot(vr),f=vr.dot(Fh);if(u<=i&&d<=i)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(u<=i)s=0,o=f/d,o=kt(o,0,1);else{let g=yr.dot(Fh);if(d<=i)o=0,s=kt(-g/u,0,1);else{let x=yr.dot(vr),m=u*d-x*x;m!==0?s=kt((x*f-g*d)/m,0,1):s=0,o=(x*s+f)/d,o<0?(o=0,s=kt(-g/u,0,1)):o>1&&(o=1,s=kt((x-g)/u,0,1))}}return e.copy(a).add(yr.multiplyScalar(s)),n.copy(l).add(vr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Qo=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wu(r,t,e,n){let i=_0(n);switch(e){case lu:return r*t;case kl:return r*t/i.components*i.byteLength;case Bl:return r*t/i.components*i.byteLength;case hu:return r*t*2/i.components*i.byteLength;case Fl:return r*t*2/i.components*i.byteLength;case cu:return r*t*3/i.components*i.byteLength;case pn:return r*t*4/i.components*i.byteLength;case zl:return r*t*4/i.components*i.byteLength;case ea:case na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(r,16)*Math.max(t,8)/4;case Hl:case Gl:return Math.max(r,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lc:case cc:case hc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case uc:case dc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(r){switch(r){case Jn:case su:return{byteLength:1,components:1};case Lr:case ru:case Dr:return{byteLength:2,components:1};case Ul:case Ol:return{byteLength:2,components:4};case ds:case Nl:case Fn:return{byteLength:4,components:1};case ou:case au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function b0(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ly=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cy=`#ifdef USE_GRADIENTMAP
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
}`,hy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,_y=`struct PhysicalMaterial {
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
}`,by=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wy=`#ifdef USE_NORMALMAP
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
#endif`,Xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:M0,alphahash_pars_fragment:w0,alphamap_fragment:E0,alphamap_pars_fragment:S0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:O0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:K0,displacementmap_vertex:$0,emissivemap_fragment:j0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:ty,envmap_common_pars_fragment:ey,envmap_pars_fragment:ny,envmap_pars_vertex:iy,envmap_physical_pars_fragment:py,envmap_vertex:sy,fog_vertex:ry,fog_pars_vertex:oy,fog_fragment:ay,fog_pars_fragment:ly,gradientmap_pars_fragment:cy,lightmap_pars_fragment:hy,lights_lambert_fragment:uy,lights_lambert_pars_fragment:dy,lights_pars_begin:fy,lights_toon_fragment:my,lights_toon_pars_fragment:gy,lights_phong_fragment:xy,lights_phong_pars_fragment:yy,lights_physical_fragment:vy,lights_physical_pars_fragment:_y,lights_fragment_begin:by,lights_fragment_maps:My,lights_fragment_end:wy,logdepthbuf_fragment:Ey,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ay,map_fragment:Ry,map_pars_fragment:Cy,map_particle_fragment:Py,map_particle_pars_fragment:Iy,metalnessmap_fragment:Ly,metalnessmap_pars_fragment:Dy,morphinstance_vertex:Ny,morphcolor_vertex:Uy,morphnormal_vertex:Oy,morphtarget_pars_vertex:ky,morphtarget_vertex:By,normal_fragment_begin:Fy,normal_fragment_maps:zy,normal_pars_fragment:Hy,normal_pars_vertex:Vy,normal_vertex:Gy,normalmap_pars_fragment:Wy,clearcoat_normal_fragment_begin:Xy,clearcoat_normal_fragment_maps:qy,clearcoat_pars_fragment:Yy,iridescence_pars_fragment:Ky,opaque_fragment:$y,packing:jy,premultiplied_alpha_fragment:Zy,project_vertex:Jy,dithering_fragment:Qy,dithering_pars_fragment:tv,roughnessmap_fragment:ev,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:dv,tonemapping_fragment:fv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:yv,uv_vertex:vv,worldpos_vertex:_v,background_vert:bv,background_frag:Mv,backgroundCube_vert:wv,backgroundCube_frag:Ev,cube_vert:Sv,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distanceRGBA_vert:Cv,distanceRGBA_frag:Pv,equirect_vert:Iv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Ov,meshlambert_vert:kv,meshlambert_frag:Bv,meshmatcap_vert:Fv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:Kv,points_vert:$v,points_frag:jv,shadow_vert:Zv,shadow_frag:Jv,sprite_vert:Qv,sprite_frag:t_},at={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},mn={basic:{uniforms:cn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:cn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:cn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:cn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:cn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new At(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:cn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:cn([at.points,at.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:cn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:cn([at.common,at.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:cn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:cn([at.sprite,at.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:cn([at.common,at.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:cn([at.lights,at.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};mn.physical={uniforms:cn([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var mc={r:0,b:0,g:0},zs=new $n,e_=new ft;function n_(r,t,e,n,i,s,o){let a=new At(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,b=g(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===ta)?(h===void 0&&(h=new ue(new ai(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Fs(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zs.copy(y.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(zs)),h.material.toneMapped=te.getTransfer(b.colorSpace)!==he,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ue(new Ui(2,2),new Cn({name:"BackgroundMaterial",uniforms:Fs(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(b.colorSpace)!==he,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(mc,_u(r)),n.buffers.color.setClear(mc.r,mc.g,mc.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:v}}function i_(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(w,P,I,D,U){let k=!1,H=u(D,I,P);s!==H&&(s=H,c(s.object)),k=f(w,D,I,U),k&&g(w,D,I,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(w,P,I,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,P,I){let D=I.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let k=U[P.id];k===void 0&&(k={},U[P.id]=k);let H=k[D];return H===void 0&&(H=d(l()),k[D]=H),H}function d(w){let P=[],I=[],D=[];for(let U=0;U<e;U++)P[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,P,I,D){let U=s.attributes,k=P.attributes,H=0,$=I.getAttributes();for(let G in $)if($[G].location>=0){let J=U[G],rt=k[G];if(rt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),J===void 0||J.attribute!==rt||rt&&J.data!==rt.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function g(w,P,I,D){let U={},k=P.attributes,H=0,$=I.getAttributes();for(let G in $)if($[G].location>=0){let J=k[G];J===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let rt={};rt.attribute=J,J&&J.data&&(rt.data=J.data),U[G]=rt,H++}s.attributes=U,s.attributesNum=H,s.index=D}function x(){let w=s.newAttributes;for(let P=0,I=w.length;P<I;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let I=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;I[w]=1,D[w]===0&&(r.enableVertexAttribArray(w),D[w]=1),U[w]!==P&&(r.vertexAttribDivisor(w,P),U[w]=P)}function v(){let w=s.newAttributes,P=s.enabledAttributes;for(let I=0,D=P.length;I<D;I++)P[I]!==w[I]&&(r.disableVertexAttribArray(I),P[I]=0)}function _(w,P,I,D,U,k,H){H===!0?r.vertexAttribIPointer(w,P,I,U,k):r.vertexAttribPointer(w,P,I,D,U,k)}function y(w,P,I,D){x();let U=D.attributes,k=I.getAttributes(),H=P.defaultAttributeValues;for(let $ in k){let G=k[$];if(G.location>=0){let K=U[$];if(K===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let J=K.normalized,rt=K.itemSize,_t=t.get(K);if(_t===void 0)continue;let Pt=_t.buffer,ne=_t.type,Ot=_t.bytesPerElement,X=ne===r.INT||ne===r.UNSIGNED_INT||K.gpuType===Nl;if(K.isInterleavedBufferAttribute){let Z=K.data,pt=Z.stride,It=K.offset;if(Z.isInstancedInterleavedBuffer){for(let gt=0;gt<G.locationSize;gt++)p(G.location+gt,Z.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let gt=0;gt<G.locationSize;gt++)m(G.location+gt);r.bindBuffer(r.ARRAY_BUFFER,Pt);for(let gt=0;gt<G.locationSize;gt++)_(G.location+gt,rt/G.locationSize,ne,J,pt*Ot,(It+rt/G.locationSize*gt)*Ot,X)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,K.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);r.bindBuffer(r.ARRAY_BUFFER,Pt);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,rt/G.locationSize,ne,J,rt*Ot,rt/G.locationSize*Z*Ot,X)}}else if(H!==void 0){let J=H[$];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(G.location,J);break;case 3:r.vertexAttrib3fv(G.location,J);break;case 4:r.vertexAttrib4fv(G.location,J);break;default:r.vertexAttrib1fv(G.location,J)}}}}v()}function b(){R();for(let w in n){let P=n[w];for(let I in P){let D=P[I];for(let U in D)h(D[U].object),delete D[U];delete P[I]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let I in P){let D=P[I];for(let U in D)h(D[U].object),delete D[U];delete P[I]}delete n[w.id]}function S(w){for(let P in n){let I=n[P];if(I[w.id]===void 0)continue;let D=I[w.id];for(let U in D)h(D[U].object),delete D[U];delete I[w.id]}}function R(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function s_(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==pn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Jn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Fn&&!R)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:E}}function o_(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Ke,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,_,f);for(let b=0;b!==_;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function a_(r){let t=new WeakMap;function e(o,a){return a===Ll?o.mapping=ks:a===Dl&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fl(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Br=4,om=[.125,.215,.35,.446,.526,.582],Gs=20,Eu=new Zn,am=new At,Su=null,Tu=0,Au=0,Ru=!1,Vs=(1+Math.sqrt(5))/2,kr=1/Vs,lm=[new A(-Vs,kr,0),new A(Vs,kr,0),new A(-kr,0,Vs),new A(kr,0,Vs),new A(0,Vs,-kr),new A(0,Vs,kr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],l_=new A,yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=l_}=s;Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Su,Tu,Au),this._renderer.xr.enabled=Ru,t.scissorTest=!1,gc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Su=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Dr,format:pn,colorSpace:Je,depthBuffer:!1},i=cm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c_(s)),this._blurMaterial=h_(s,t,e)}return i}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Eu)}_sceneToCubeUV(t,e,n,i,s){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(am),u.toneMapping=Vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new He({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new ue(new ai,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(am),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let b=this._cubeSize;gc(i,y*b,_>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ks||t.mapping===Bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;gc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Eu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lm[(i-s-1)%lm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Gs;m>Gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],v=0;for(let S=0;S<Gs;++S){let R=S/x,M=Math.exp(-R*R/2);p.push(M),S===0?v+=M:S<m&&(v+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[i],b=3*y*(i>_-Br?i-_+Br:0),E=4*(this._cubeSize-y);gc(e,b,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Eu)}};function c_(r){let t=[],e=[],n=[],i=r,s=r-Br+1+om.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Br?l=om[o-r+Br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let S=E%3*2/3-1,R=E>2?0:-1,M=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];v.set(M,x*g*E),_.set(d,m*g*E);let w=[E,E,E,E,E,E];y.set(w,p*g*E)}let b=new ye;b.setAttribute("position",new Kt(v,x)),b.setAttribute("uv",new Kt(_,m)),b.setAttribute("faceIndex",new Kt(y,p)),t.push(b),i>Br&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cm(r,t,e){let n=new oi(r,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function h_(r,t,e){let n=new Float32Array(Gs),i=new A(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function hm(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function um(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function u_(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Dl,h=l===ks||l===Bs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new yc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function d_(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f_(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],E=v[_+1],S=v[_+2];d.push(b,E,E,S,S,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,E=_+1,S=_+2;d.push(b,E,E,S,S,b)}}else return;let m=new(vu(d)?Lo:Io)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function p_(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function m_(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function g_(r,t,e){let n=new WeakMap,i=new Yt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*u),S=new Po(E,y,b,u);S.type=Fn,S.needsUpdate=!0;let R=_*4;for(let w=0;w<u;w++){let P=m[w],I=p[w],D=v[w],U=y*b*4*w;for(let k=0;k<P.count;k++){let H=k*R;f===!0&&(i.fromBufferAttribute(P,k),E[U+H+0]=i.x,E[U+H+1]=i.y,E[U+H+2]=i.z,E[U+H+3]=0),g===!0&&(i.fromBufferAttribute(I,k),E[U+H+4]=i.x,E[U+H+5]=i.y,E[U+H+6]=i.z,E[U+H+7]=0),x===!0&&(i.fromBufferAttribute(D,k),E[U+H+8]=i.x,E[U+H+9]=i.y,E[U+H+10]=i.z,E[U+H+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new ot(y,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function x_(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Pm=new Be,dm=new Ho(1,1),Im=new Po,Lm=new ul,Dm=new No,fm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function Vr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=fm[i];if(s===void 0&&(s=new Float32Array(i),fm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function vc(r,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function y_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function v_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function __(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function b_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function M_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;xm.set(n),r.uniformMatrix2fv(this.addr,!1,xm),We(e,n)}}function w_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;gm.set(n),r.uniformMatrix3fv(this.addr,!1,gm),We(e,n)}}function E_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;mm.set(n),r.uniformMatrix4fv(this.addr,!1,mm),We(e,n)}}function S_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function T_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function A_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function R_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function C_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function P_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function I_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function L_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function D_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(dm.compareFunction=gu,s=dm):s=Pm,e.setTexture2D(t||s,i)}function N_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lm,i)}function U_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dm,i)}function O_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Im,i)}function k_(r){switch(r){case 5126:return y_;case 35664:return v_;case 35665:return __;case 35666:return b_;case 35674:return M_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return S_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return O_}}function B_(r,t){r.uniform1fv(this.addr,t)}function F_(r,t){let e=Vr(t,this.size,2);r.uniform2fv(this.addr,e)}function z_(r,t){let e=Vr(t,this.size,3);r.uniform3fv(this.addr,e)}function H_(r,t){let e=Vr(t,this.size,4);r.uniform4fv(this.addr,e)}function V_(r,t){let e=Vr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function G_(r,t){let e=Vr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function W_(r,t){let e=Vr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function X_(r,t){r.uniform1iv(this.addr,t)}function q_(r,t){r.uniform2iv(this.addr,t)}function Y_(r,t){r.uniform3iv(this.addr,t)}function K_(r,t){r.uniform4iv(this.addr,t)}function $_(r,t){r.uniform1uiv(this.addr,t)}function j_(r,t){r.uniform2uiv(this.addr,t)}function Z_(r,t){r.uniform3uiv(this.addr,t)}function J_(r,t){r.uniform4uiv(this.addr,t)}function Q_(r,t,e){let n=this.cache,i=t.length,s=vc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Pm,s[o])}function tb(r,t,e){let n=this.cache,i=t.length,s=vc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Lm,s[o])}function eb(r,t,e){let n=this.cache,i=t.length,s=vc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Dm,s[o])}function nb(r,t,e){let n=this.cache,i=t.length,s=vc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Im,s[o])}function ib(r){switch(r){case 5126:return B_;case 35664:return F_;case 35665:return z_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return j_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return nb}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ib(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function ym(r,t){r.seq.push(t),r.map[t.id]=t}function sb(r,t,e){let n=r.name,i=n.length;for(Cu.lastIndex=0;;){let s=Cu.exec(n),o=Cu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ym(e,c===void 0?new Pu(a,r,t):new Iu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Lu(a),ym(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);sb(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var rb=37297,ob=0;function ab(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _m=new Vt;function lb(r){te._getMatrix(_m,te.workingColorSpace,r);let t=`mat3( ${_m.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case Ao:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function bm(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ab(r.getShaderSource(t),a)}else return s}function cb(r,t){let e=lb(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hb(r,t){let e;switch(t){case Up:e="Linear";break;case Op:e="Reinhard";break;case kp:e="Cineon";break;case Bp:e="ACESFilmic";break;case zp:e="AgX";break;case Hp:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xc=new A;function ub(){te.getLuminanceCoefficients(xc);let r=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function db(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function fb(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pb(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function la(r){return r!==""}function Mm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wm(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(r){return r.replace(mb,xb)}var gb=new Map;function xb(r,t){let e=qt[t];if(e===void 0){let n=gb.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Du(e)}var yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(r){return r.replace(yb,vb)}function vb(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Sm(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _b(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===pp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function bb(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ks:case Bs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mb(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function wb(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nu:t="ENVMAP_BLENDING_MULTIPLY";break;case Dp:t="ENVMAP_BLENDING_MIX";break;case Np:t="ENVMAP_BLENDING_ADD";break}return t}function Eb(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sb(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_b(e),c=bb(e),h=Mb(e),u=wb(e),d=Eb(e),f=db(e),g=fb(s),x=i.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),p.length>0&&(p+=`
`)):(m=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[Sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,cb("linearToOutputTexel",e.outputColorSpace),ub(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),o=Du(o),o=Mm(o,e),o=wm(o,e),a=Du(a),a=Mm(a,e),a=wm(a,e),o=Em(o),a=Em(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,b=vm(i,i.VERTEX_SHADER,_),E=vm(i,i.FRAGMENT_SHADER,y);i.attachShader(x,b),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(P){if(r.debug.checkShaderErrors){let I=i.getProgramInfoLog(x)||"",D=i.getShaderInfoLog(b)||"",U=i.getShaderInfoLog(E)||"",k=I.trim(),H=D.trim(),$=U.trim(),G=!0,K=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,b,E);else{let J=bm(i,b,"vertex"),rt=bm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+J+`
`+rt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||$==="")&&(K=!1);K&&(P.diagnostics={runnable:G,programLog:k,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}i.deleteShader(b),i.deleteShader(E),R=new Fr(i,x),M=pb(i,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,rb)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ob++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var Tb=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=Tb++,this.code=t,this.usedTimes=0}};function Ab(r,t,e,n,i,s,o){let a=new Tr,l=new Nu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,P,I,D){let U=I.fog,k=D.geometry,H=M.isMeshStandardMaterial?I.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),G=$&&$.mapping===ta?$.image.height:null,K=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,rt=J!==void 0?J.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Pt,ne,Ot,X;if(K){let ae=mn[K];Pt=ae.vertexShader,ne=ae.fragmentShader}else Pt=M.vertexShader,ne=M.fragmentShader,l.update(M),Ot=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let Z=r.getRenderTarget(),pt=r.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,Bt=!!M.map,de=!!M.matcap,N=!!$,we=!!M.aoMap,Ht=!!M.lightMap,Nt=!!M.bumpMap,bt=!!M.normalMap,Ee=!!M.displacementMap,Mt=!!M.emissiveMap,Wt=!!M.metalnessMap,qe=!!M.roughnessMap,Ne=M.anisotropy>0,L=M.clearcoat>0,T=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,Q=M.transmission>0,q=Ne&&!!M.anisotropyMap,Tt=L&&!!M.clearcoatMap,st=L&&!!M.clearcoatNormalMap,wt=L&&!!M.clearcoatRoughnessMap,Et=z&&!!M.iridescenceMap,nt=z&&!!M.iridescenceThicknessMap,dt=Y&&!!M.sheenColorMap,Dt=Y&&!!M.sheenRoughnessMap,St=!!M.specularMap,ct=!!M.specularColorMap,Gt=!!M.specularIntensityMap,O=Q&&!!M.transmissionMap,it=Q&&!!M.thicknessMap,lt=!!M.gradientMap,xt=!!M.alphaMap,tt=M.alphaTest>0,j=!!M.alphaHash,vt=!!M.extensions,Ft=Vi;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ft=r.toneMapping);let be={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:Pt,fragmentShader:ne,defines:M.defines,customVertexShaderID:Ot,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Je,alphaToCoverage:!!M.alphaToCoverage,map:Bt,matcap:de,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:G,aoMap:we,lightMap:Ht,bumpMap:Nt,normalMap:bt,displacementMap:d&&Ee,emissiveMap:Mt,normalMapObjectSpace:bt&&M.normalMapType===qp,normalMapTangentSpace:bt&&M.normalMapType===du,metalnessMap:Wt,roughnessMap:qe,anisotropy:Ne,anisotropyMap:q,clearcoat:L,clearcoatMap:Tt,clearcoatNormalMap:st,clearcoatRoughnessMap:wt,dispersion:T,iridescence:z,iridescenceMap:Et,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:Dt,specularMap:St,specularColorMap:ct,specularIntensityMap:Gt,transmission:Q,transmissionMap:O,thicknessMap:it,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:j,combine:M.combine,mapUv:Bt&&x(M.map.channel),aoMapUv:we&&x(M.aoMap.channel),lightMapUv:Ht&&x(M.lightMap.channel),bumpMapUv:Nt&&x(M.bumpMap.channel),normalMapUv:bt&&x(M.normalMap.channel),displacementMapUv:Ee&&x(M.displacementMap.channel),emissiveMapUv:Mt&&x(M.emissiveMap.channel),metalnessMapUv:Wt&&x(M.metalnessMap.channel),roughnessMapUv:qe&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Tt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(M.sheenRoughnessMap.channel),specularMapUv:St&&x(M.specularMap.channel),specularColorMapUv:ct&&x(M.specularColorMap.channel),specularIntensityMapUv:Gt&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:it&&x(M.thicknessMap.channel),alphaMapUv:xt&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(bt||Ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Bt||xt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:_t,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Bt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===he,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===he,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ie,flipSided:M.side===Ve,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)w.push(P),w.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(v(w,M),_(w,M),w.push(r.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function v(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=g[M.type],P;if(w){let I=mn[w];P=aa.clone(I.uniforms)}else P=M.uniforms;return P}function b(M,w){let P;for(let I=0,D=h.length;I<D;I++){let U=h[I];if(U.cacheKey===w){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Sb(r,w,M,s),h.push(P)),P}function E(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:R}}function Rb(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Cb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Tm(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Am(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Cb),n.length>1&&n.sort(d||Tm),i.length>1&&i.sort(d||Tm)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Pb(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Am,r.set(n,[o])):i>=s.length?(o=new Am,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ib(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new At};break;case"SpotLight":e={position:new A,direction:new A,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new A,halfWidth:new A,halfHeight:new A};break}return r[t.id]=e,e}}}function Lb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Db=0;function Nb(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ub(r){let t=new Ib,e=Lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,s=new ft,o=new ft;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,b=0,E=0,S=0;c.sort(Nb);for(let M=0,w=c.length;M<w;M++){let P=c[M],I=P.color,D=P.intensity,U=P.distance,k=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*D,u+=I.g*D,d+=I.b*D;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],D);S++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=H,f++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(I).multiplyScalar(D),H.distance=U,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[x]=H;let $=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,y++}x++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(I).multiplyScalar(D),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=H,g++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(D),H.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=S,n.version=Db++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Rm(r){let t=new Ub(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ob(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Rm(r),t.set(i,[a])):s>=o.length?(a=new Rm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`;function Fb(r,t,e){let n=new os,i=new ot,s=new ot,o=new Yt,a=new gl({depthPacking:Xp}),l=new xl,c={},h=e.maxTextureSize,u={[an]:Ve,[Ve]:an,[Ie]:Ie},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:kb,fragmentShader:Bb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(E,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),w=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==pi&&this.type===pi,U=p===pi&&this.type!==pi;for(let k=0,H=E.length;k<H;k++){let $=E[k],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let K=G.getFrameExtents();if(i.multiply(K),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,G.mapSize.y=s.y)),G.map===null||D===!0||U===!0){let rt=this.type!==pi?{minFilter:ze,magFilter:ze}:{};G.map!==null&&G.map.dispose(),G.map=new oi(i.x,i.y,rt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let J=G.getViewportCount();for(let rt=0;rt<J;rt++){let _t=G.getViewport(rt);o.set(s.x*_t.x,s.y*_t.y,s.x*_t.z,s.y*_t.w),I.viewport(o),G.updateMatrices($,rt),n=G.getFrustum(),y(S,R,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===pi&&v(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,w,P)};function v(E,S){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new oi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(S,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(S,null,R,f,x,null)}function _(E,S,R,M){let w=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=R.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let I=w.uuid,D=S.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let k=U[D];k===void 0&&(k=w.clone(),U[D]=k,S.addEventListener("dispose",b)),w=k}if(w.visible=S.visible,w.wireframe=S.wireframe,M===pi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=r.properties.get(w);I.light=R}return w}function y(E,S,R,M,w){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let D=t.update(E),U=E.material;if(Array.isArray(U)){let k=D.groups;for(let H=0,$=k.length;H<$;H++){let G=k[H],K=U[G.materialIndex];if(K&&K.visible){let J=_(E,K,M,w);E.onBeforeShadow(r,E,S,R,D,J,G),r.renderBufferDirect(R,null,D,J,E,G),E.onAfterShadow(r,E,S,R,D,J,G)}}}else if(U.visible){let k=_(E,U,M,w);E.onBeforeShadow(r,E,S,R,D,k,null),r.renderBufferDirect(R,null,D,k,E,null),E.onAfterShadow(r,E,S,R,D,k,null)}}let I=E.children;for(let D=0,U=I.length;D<U;D++)y(I[D],S,R,M,w)}function b(E){E.target.removeEventListener("dispose",b);for(let R in c){let M=c[R],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var zb={[Sl]:Tl,[Al]:Pl,[Rl]:Il,[Ps]:Cl,[Tl]:Sl,[Pl]:Al,[Il]:Rl,[Cl]:Ps};function Hb(r,t){function e(){let O=!1,it=new Yt,lt=null,xt=new Yt(0,0,0,0);return{setMask:function(tt){lt!==tt&&!O&&(r.colorMask(tt,tt,tt,tt),lt=tt)},setLocked:function(tt){O=tt},setClear:function(tt,j,vt,Ft,be){be===!0&&(tt*=Ft,j*=Ft,vt*=Ft),it.set(tt,j,vt,Ft),xt.equals(it)===!1&&(r.clearColor(tt,j,vt,Ft),xt.copy(it))},reset:function(){O=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let O=!1,it=!1,lt=null,xt=null,tt=null;return{setReversed:function(j){if(it!==j){let vt=t.get("EXT_clip_control");j?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),it=j;let Ft=tt;tt=null,this.setClear(Ft)}},getReversed:function(){return it},setTest:function(j){j?Z(r.DEPTH_TEST):pt(r.DEPTH_TEST)},setMask:function(j){lt!==j&&!O&&(r.depthMask(j),lt=j)},setFunc:function(j){if(it&&(j=zb[j]),xt!==j){switch(j){case Sl:r.depthFunc(r.NEVER);break;case Tl:r.depthFunc(r.ALWAYS);break;case Al:r.depthFunc(r.LESS);break;case Ps:r.depthFunc(r.LEQUAL);break;case Rl:r.depthFunc(r.EQUAL);break;case Cl:r.depthFunc(r.GEQUAL);break;case Pl:r.depthFunc(r.GREATER);break;case Il:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=j}},setLocked:function(j){O=j},setClear:function(j){tt!==j&&(it&&(j=1-j),r.clearDepth(j),tt=j)},reset:function(){O=!1,lt=null,xt=null,tt=null,it=!1}}}function i(){let O=!1,it=null,lt=null,xt=null,tt=null,j=null,vt=null,Ft=null,be=null;return{setTest:function(ae){O||(ae?Z(r.STENCIL_TEST):pt(r.STENCIL_TEST))},setMask:function(ae){it!==ae&&!O&&(r.stencilMask(ae),it=ae)},setFunc:function(ae,Mi,ni){(lt!==ae||xt!==Mi||tt!==ni)&&(r.stencilFunc(ae,Mi,ni),lt=ae,xt=Mi,tt=ni)},setOp:function(ae,Mi,ni){(j!==ae||vt!==Mi||Ft!==ni)&&(r.stencilOp(ae,Mi,ni),j=ae,vt=Mi,Ft=ni)},setLocked:function(ae){O=ae},setClear:function(ae){be!==ae&&(r.clearStencil(ae),be=ae)},reset:function(){O=!1,it=null,lt=null,xt=null,tt=null,j=null,vt=null,Ft=null,be=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,b=null,E=null,S=new At(0,0,0),R=0,M=!1,w=null,P=null,I=null,D=null,U=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let K=null,J={},rt=r.getParameter(r.SCISSOR_BOX),_t=r.getParameter(r.VIEWPORT),Pt=new Yt().fromArray(rt),ne=new Yt().fromArray(_t);function Ot(O,it,lt,xt){let tt=new Uint8Array(4),j=r.createTexture();r.bindTexture(O,j),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let vt=0;vt<lt;vt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(it+vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return j}let X={};X[r.TEXTURE_2D]=Ot(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=Ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=Ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=Ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(r.DEPTH_TEST),o.setFunc(Ps),Nt(!1),bt(Zh),Z(r.CULL_FACE),we(Hi);function Z(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function It(O,it){return u[O]!==it?(r.bindFramebuffer(O,it),u[O]=it,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function gt(O,it){let lt=f,xt=!1;if(O){lt=d.get(it),lt===void 0&&(lt=[],d.set(it,lt));let tt=O.textures;if(lt.length!==tt.length||lt[0]!==r.COLOR_ATTACHMENT0){for(let j=0,vt=tt.length;j<vt;j++)lt[j]=r.COLOR_ATTACHMENT0+j;lt.length=tt.length,xt=!0}}else lt[0]!==r.BACK&&(lt[0]=r.BACK,xt=!0);xt&&r.drawBuffers(lt)}function Bt(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let de={[es]:r.FUNC_ADD,[gp]:r.FUNC_SUBTRACT,[xp]:r.FUNC_REVERSE_SUBTRACT};de[yp]=r.MIN,de[vp]=r.MAX;let N={[_p]:r.ZERO,[bp]:r.ONE,[Mp]:r.SRC_COLOR,[al]:r.SRC_ALPHA,[Rp]:r.SRC_ALPHA_SATURATE,[Tp]:r.DST_COLOR,[Ep]:r.DST_ALPHA,[wp]:r.ONE_MINUS_SRC_COLOR,[ll]:r.ONE_MINUS_SRC_ALPHA,[Ap]:r.ONE_MINUS_DST_COLOR,[Sp]:r.ONE_MINUS_DST_ALPHA,[Cp]:r.CONSTANT_COLOR,[Pp]:r.ONE_MINUS_CONSTANT_COLOR,[Ip]:r.CONSTANT_ALPHA,[Lp]:r.ONE_MINUS_CONSTANT_ALPHA};function we(O,it,lt,xt,tt,j,vt,Ft,be,ae){if(O===Hi){x===!0&&(pt(r.BLEND),x=!1);return}if(x===!1&&(Z(r.BLEND),x=!0),O!==mp){if(O!==m||ae!==M){if((p!==es||y!==es)&&(r.blendEquation(r.FUNC_ADD),p=es,y=es),ae)switch(O){case Cs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qh:r.blendFunc(r.ONE,r.ONE);break;case tu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case eu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,_=null,b=null,E=null,S.set(0,0,0),R=0,m=O,M=ae}return}tt=tt||it,j=j||lt,vt=vt||xt,(it!==p||tt!==y)&&(r.blendEquationSeparate(de[it],de[tt]),p=it,y=tt),(lt!==v||xt!==_||j!==b||vt!==E)&&(r.blendFuncSeparate(N[lt],N[xt],N[j],N[vt]),v=lt,_=xt,b=j,E=vt),(Ft.equals(S)===!1||be!==R)&&(r.blendColor(Ft.r,Ft.g,Ft.b,be),S.copy(Ft),R=be),m=O,M=!1}function Ht(O,it){O.side===Ie?pt(r.CULL_FACE):Z(r.CULL_FACE);let lt=O.side===Ve;it&&(lt=!lt),Nt(lt),O.blending===Cs&&O.transparent===!1?we(Hi):we(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let xt=O.stencilWrite;a.setTest(xt),xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(O){w!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),w=O)}function bt(O){O!==dp?(Z(r.CULL_FACE),O!==P&&(O===Zh?r.cullFace(r.BACK):O===fp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pt(r.CULL_FACE),P=O}function Ee(O){O!==I&&(H&&r.lineWidth(O),I=O)}function Mt(O,it,lt){O?(Z(r.POLYGON_OFFSET_FILL),(D!==it||U!==lt)&&(r.polygonOffset(it,lt),D=it,U=lt)):pt(r.POLYGON_OFFSET_FILL)}function Wt(O){O?Z(r.SCISSOR_TEST):pt(r.SCISSOR_TEST)}function qe(O){O===void 0&&(O=r.TEXTURE0+k-1),K!==O&&(r.activeTexture(O),K=O)}function Ne(O,it,lt){lt===void 0&&(K===null?lt=r.TEXTURE0+k-1:lt=K);let xt=J[lt];xt===void 0&&(xt={type:void 0,texture:void 0},J[lt]=xt),(xt.type!==O||xt.texture!==it)&&(K!==lt&&(r.activeTexture(lt),K=lt),r.bindTexture(O,it||X[O]),xt.type=O,xt.texture=it)}function L(){let O=J[K];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{r.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{r.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{r.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{r.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{r.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{r.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{r.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{r.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(O){Pt.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Pt.copy(O))}function Dt(O){ne.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function St(O,it){let lt=c.get(it);lt===void 0&&(lt=new WeakMap,c.set(it,lt));let xt=lt.get(O);xt===void 0&&(xt=r.getUniformBlockIndex(it,O.name),lt.set(O,xt))}function ct(O,it){let xt=c.get(it).get(O);l.get(it)!==xt&&(r.uniformBlockBinding(it,xt,O.__bindingPointIndex),l.set(it,xt))}function Gt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},K=null,J={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,b=null,E=null,S=new At(0,0,0),R=0,M=!1,w=null,P=null,I=null,D=null,U=null,Pt.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:pt,bindFramebuffer:It,drawBuffers:gt,useProgram:Bt,setBlending:we,setMaterial:Ht,setFlipSided:Nt,setCullFace:bt,setLineWidth:Ee,setPolygonOffset:Mt,setScissorTest:Wt,activeTexture:qe,bindTexture:Ne,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:Et,texImage3D:nt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:wt,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:dt,viewport:Dt,reset:Gt}}function Vb(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):wr("canvas")}function x(L,T,z){let Y=1,Q=Ne(L);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let q=Math.floor(Y*Q.width),Tt=Math.floor(Y*Q.height);u===void 0&&(u=g(q,Tt));let st=T?g(q,Tt):u;return st.width=q,st.height=Tt,st.getContext("2d").drawImage(L,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Tt+")."),st}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,T,z,Y,Q=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let q=T;if(T===r.RED&&(z===r.FLOAT&&(q=r.R32F),z===r.HALF_FLOAT&&(q=r.R16F),z===r.UNSIGNED_BYTE&&(q=r.R8)),T===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(q=r.R8UI),z===r.UNSIGNED_SHORT&&(q=r.R16UI),z===r.UNSIGNED_INT&&(q=r.R32UI),z===r.BYTE&&(q=r.R8I),z===r.SHORT&&(q=r.R16I),z===r.INT&&(q=r.R32I)),T===r.RG&&(z===r.FLOAT&&(q=r.RG32F),z===r.HALF_FLOAT&&(q=r.RG16F),z===r.UNSIGNED_BYTE&&(q=r.RG8)),T===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(q=r.RG8UI),z===r.UNSIGNED_SHORT&&(q=r.RG16UI),z===r.UNSIGNED_INT&&(q=r.RG32UI),z===r.BYTE&&(q=r.RG8I),z===r.SHORT&&(q=r.RG16I),z===r.INT&&(q=r.RG32I)),T===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(q=r.RGB8UI),z===r.UNSIGNED_SHORT&&(q=r.RGB16UI),z===r.UNSIGNED_INT&&(q=r.RGB32UI),z===r.BYTE&&(q=r.RGB8I),z===r.SHORT&&(q=r.RGB16I),z===r.INT&&(q=r.RGB32I)),T===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),z===r.UNSIGNED_INT&&(q=r.RGBA32UI),z===r.BYTE&&(q=r.RGBA8I),z===r.SHORT&&(q=r.RGBA16I),z===r.INT&&(q=r.RGBA32I)),T===r.RGB&&(z===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),T===r.RGBA){let Tt=Q?Ao:te.getTransfer(Y);z===r.FLOAT&&(q=r.RGBA32F),z===r.HALF_FLOAT&&(q=r.RGBA16F),z===r.UNSIGNED_BYTE&&(q=Tt===he?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(L,T){let z;return L?T===null||T===ds||T===Nr?z=r.DEPTH24_STENCIL8:T===Fn?z=r.DEPTH32F_STENCIL8:T===Lr&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===Nr?z=r.DEPTH_COMPONENT24:T===Fn?z=r.DEPTH_COMPONENT32F:T===Lr&&(z=r.DEPTH_COMPONENT16),z}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ze&&L.minFilter!==Ze?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=L.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&h.delete(T)}function S(L){let T=L.target;T.removeEventListener("dispose",S),w(T)}function R(L){let T=n.get(L);if(T.__webglInit===void 0)return;let z=L.source,Y=d.get(z);if(Y){let Q=Y[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(L),Object.keys(Y).length===0&&d.delete(z)}n.remove(L)}function M(L){let T=n.get(L);r.deleteTexture(T.__webglTexture);let z=L.source,Y=d.get(z);delete Y[T.__cacheKey],o.memory.textures--}function w(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let Q=0;Q<T.__webglFramebuffer[Y].length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Y][Q]);else r.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[Y]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=L.textures;for(let Y=0,Q=z.length;Y<Q;Y++){let q=n.get(z[Y]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(L)}let P=0;function I(){P=0}function D(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function U(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function k(L,T){let z=n.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&z.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,L,T);return}}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+T)}function H(L,T){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){X(z,L,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+T)}function $(L,T){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){X(z,L,T);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+T)}function G(L,T){let z=n.get(L);if(L.version>0&&z.__version!==L.version){Z(z,L,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+T)}let K={[si]:r.REPEAT,[Bn]:r.CLAMP_TO_EDGE,[ns]:r.MIRRORED_REPEAT},J={[ze]:r.NEAREST,[Ir]:r.NEAREST_MIPMAP_NEAREST,[Gi]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[us]:r.LINEAR_MIPMAP_NEAREST,[Pn]:r.LINEAR_MIPMAP_LINEAR},rt={[Yp]:r.NEVER,[Qp]:r.ALWAYS,[Kp]:r.LESS,[gu]:r.LEQUAL,[$p]:r.EQUAL,[Jp]:r.GEQUAL,[jp]:r.GREATER,[Zp]:r.NOTEQUAL};function _t(L,T){if(T.type===Fn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ze||T.magFilter===us||T.magFilter===Gi||T.magFilter===Pn||T.minFilter===Ze||T.minFilter===us||T.minFilter===Gi||T.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,K[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,K[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,K[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,J[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,rt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==Gi&&T.minFilter!==Pn||T.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Pt(L,T){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));let Y=T.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let q=U(T);if(q!==L.__cacheKey){Q[q]===void 0&&(Q[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[q].usedTimes++;let Tt=Q[L.__cacheKey];Tt!==void 0&&(Q[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(T)),L.__cacheKey=q,L.__webglTexture=Q[q].texture}return z}function ne(L,T,z){return Math.floor(Math.floor(L/z)/T)}function Ot(L,T,z,Y){let q=L.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,z,Y,T.data);else{q.sort((nt,dt)=>nt.start-dt.start);let Tt=0;for(let nt=1;nt<q.length;nt++){let dt=q[Tt],Dt=q[nt],St=dt.start+dt.count,ct=ne(Dt.start,T.width,4),Gt=ne(dt.start,T.width,4);Dt.start<=St+1&&ct===Gt&&ne(Dt.start+Dt.count-1,T.width,4)===ct?dt.count=Math.max(dt.count,Dt.start+Dt.count-dt.start):(++Tt,q[Tt]=Dt)}q.length=Tt+1;let st=r.getParameter(r.UNPACK_ROW_LENGTH),wt=r.getParameter(r.UNPACK_SKIP_PIXELS),Et=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let nt=0,dt=q.length;nt<dt;nt++){let Dt=q[nt],St=Math.floor(Dt.start/4),ct=Math.ceil(Dt.count/4),Gt=St%T.width,O=Math.floor(St/T.width),it=ct,lt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Gt),r.pixelStorei(r.UNPACK_SKIP_ROWS,O),e.texSubImage2D(r.TEXTURE_2D,0,Gt,O,it,lt,z,Y,T.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,st),r.pixelStorei(r.UNPACK_SKIP_PIXELS,wt),r.pixelStorei(r.UNPACK_SKIP_ROWS,Et)}}function X(L,T,z){let Y=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=r.TEXTURE_3D);let Q=Pt(L,T),q=T.source;e.bindTexture(Y,L.__webglTexture,r.TEXTURE0+z);let Tt=n.get(q);if(q.version!==Tt.__version||Q===!0){e.activeTexture(r.TEXTURE0+z);let st=te.getPrimaries(te.workingColorSpace),wt=T.colorSpace===Qn?null:te.getPrimaries(T.colorSpace),Et=T.colorSpace===Qn||st===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let nt=x(T.image,!1,i.maxTextureSize);nt=qe(T,nt);let dt=s.convert(T.format,T.colorSpace),Dt=s.convert(T.type),St=_(T.internalFormat,dt,Dt,T.colorSpace,T.isVideoTexture);_t(Y,T);let ct,Gt=T.mipmaps,O=T.isVideoTexture!==!0,it=Tt.__version===void 0||Q===!0,lt=q.dataReady,xt=b(T,nt);if(T.isDepthTexture)St=y(T.format===Ur,T.type),it&&(O?e.texStorage2D(r.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,dt,Dt,null));else if(T.isDataTexture)if(Gt.length>0){O&&it&&e.texStorage2D(r.TEXTURE_2D,xt,St,Gt[0].width,Gt[0].height);for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],O?lt&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,Dt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,dt,Dt,ct.data);T.generateMipmaps=!1}else O?(it&&e.texStorage2D(r.TEXTURE_2D,xt,St,nt.width,nt.height),lt&&Ot(T,nt,dt,Dt)):e.texImage2D(r.TEXTURE_2D,0,St,nt.width,nt.height,0,dt,Dt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,St,Gt[0].width,Gt[0].height,nt.depth);for(let tt=0,j=Gt.length;tt<j;tt++)if(ct=Gt[tt],T.format!==pn)if(dt!==null)if(O){if(lt)if(T.layerUpdates.size>0){let vt=wu(ct.width,ct.height,T.format,T.type);for(let Ft of T.layerUpdates){let be=ct.data.subarray(Ft*vt/ct.data.BYTES_PER_ELEMENT,(Ft+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Ft,ct.width,ct.height,1,dt,be)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,dt,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?lt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,dt,Dt,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,dt,Dt,ct.data)}else{O&&it&&e.texStorage2D(r.TEXTURE_2D,xt,St,Gt[0].width,Gt[0].height);for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],T.format!==pn?dt!==null?O?lt&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?lt&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,Dt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,St,ct.width,ct.height,0,dt,Dt,ct.data)}else if(T.isDataArrayTexture)if(O){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,xt,St,nt.width,nt.height,nt.depth),lt)if(T.layerUpdates.size>0){let tt=wu(nt.width,nt.height,T.format,T.type);for(let j of T.layerUpdates){let vt=nt.data.subarray(j*tt/nt.data.BYTES_PER_ELEMENT,(j+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,dt,Dt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Dt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,dt,Dt,nt.data);else if(T.isData3DTexture)O?(it&&e.texStorage3D(r.TEXTURE_3D,xt,St,nt.width,nt.height,nt.depth),lt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Dt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,dt,Dt,nt.data);else if(T.isFramebufferTexture){if(it)if(O)e.texStorage2D(r.TEXTURE_2D,xt,St,nt.width,nt.height);else{let tt=nt.width,j=nt.height;for(let vt=0;vt<xt;vt++)e.texImage2D(r.TEXTURE_2D,vt,St,tt,j,0,dt,Dt,null),tt>>=1,j>>=1}}else if(Gt.length>0){if(O&&it){let tt=Ne(Gt[0]);e.texStorage2D(r.TEXTURE_2D,xt,St,tt.width,tt.height)}for(let tt=0,j=Gt.length;tt<j;tt++)ct=Gt[tt],O?lt&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,dt,Dt,ct):e.texImage2D(r.TEXTURE_2D,tt,St,dt,Dt,ct);T.generateMipmaps=!1}else if(O){if(it){let tt=Ne(nt);e.texStorage2D(r.TEXTURE_2D,xt,St,tt.width,tt.height)}lt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,Dt,nt)}else e.texImage2D(r.TEXTURE_2D,0,St,dt,Dt,nt);m(T)&&p(Y),Tt.__version=q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Z(L,T,z){if(T.image.length!==6)return;let Y=Pt(L,T),Q=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+z);let q=n.get(Q);if(Q.version!==q.__version||Y===!0){e.activeTexture(r.TEXTURE0+z);let Tt=te.getPrimaries(te.workingColorSpace),st=T.colorSpace===Qn?null:te.getPrimaries(T.colorSpace),wt=T.colorSpace===Qn||Tt===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,nt=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Et&&!nt?dt[j]=x(T.image[j],!0,i.maxCubemapSize):dt[j]=nt?T.image[j].image:T.image[j],dt[j]=qe(T,dt[j]);let Dt=dt[0],St=s.convert(T.format,T.colorSpace),ct=s.convert(T.type),Gt=_(T.internalFormat,St,ct,T.colorSpace),O=T.isVideoTexture!==!0,it=q.__version===void 0||Y===!0,lt=Q.dataReady,xt=b(T,Dt);_t(r.TEXTURE_CUBE_MAP,T);let tt;if(Et){O&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Gt,Dt.width,Dt.height);for(let j=0;j<6;j++){tt=dt[j].mipmaps;for(let vt=0;vt<tt.length;vt++){let Ft=tt[vt];T.format!==pn?St!==null?O?lt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Ft.width,Ft.height,St,Ft.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,0,0,Ft.width,Ft.height,St,ct,Ft.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt,Gt,Ft.width,Ft.height,0,St,ct,Ft.data)}}}else{if(tt=T.mipmaps,O&&it){tt.length>0&&xt++;let j=Ne(dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,xt,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){O?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,St,ct,dt[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,dt[j].width,dt[j].height,0,St,ct,dt[j].data);for(let vt=0;vt<tt.length;vt++){let be=tt[vt].image[j].image;O?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,be.width,be.height,St,ct,be.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,be.width,be.height,0,St,ct,be.data)}}else{O?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ct,dt[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,St,ct,dt[j]);for(let vt=0;vt<tt.length;vt++){let Ft=tt[vt];O?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,0,0,St,ct,Ft.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,vt+1,Gt,St,ct,Ft.image[j])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),q.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pt(L,T,z,Y,Q,q){let Tt=s.convert(z.format,z.colorSpace),st=s.convert(z.type),wt=_(z.internalFormat,Tt,st,z.colorSpace),Et=n.get(T),nt=n.get(z);if(nt.__renderTarget=T,!Et.__hasExternalTextures){let dt=Math.max(1,T.width>>q),Dt=Math.max(1,T.height>>q);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,wt,dt,Dt,T.depth,0,Tt,st,null):e.texImage2D(Q,q,wt,dt,Dt,0,Tt,st,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),Mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,Q,nt.__webglTexture,0,Ee(T)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,Q,nt.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function It(L,T,z){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){let Y=T.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=y(T.stencilBuffer,Q),Tt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=Ee(T);Mt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,q,T.width,T.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,q,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,q,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,L)}else{let Y=T.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],Tt=s.convert(q.format,q.colorSpace),st=s.convert(q.type),wt=_(q.internalFormat,Tt,st,q.colorSpace),Et=Ee(T);z&&Mt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,wt,T.width,T.height):Mt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Et,wt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,wt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function gt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let Q=Y.__webglTexture,q=Ee(T);if(T.depthTexture.format===Mr)Mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Ur)Mt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Bt(L){let T=n.get(L),z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=Y}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=L.texture.mipmaps;Y&&Y.length>0?gt(T.__webglFramebuffer[0],L):gt(T.__webglFramebuffer,L)}else if(z){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=r.createRenderbuffer(),It(T.__webglDepthbuffer[Y],L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,q)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),It(T.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function de(L,T,z){let Y=n.get(L);T!==void 0&&pt(Y.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Bt(L)}function N(L){let T=L.texture,z=n.get(L),Y=n.get(T);L.addEventListener("dispose",S);let Q=L.textures,q=L.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=T.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let wt=0;wt<T.mipmaps.length;wt++)z.__webglFramebuffer[st][wt]=r.createFramebuffer()}else z.__webglFramebuffer[st]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)z.__webglFramebuffer[st]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let st=0,wt=Q.length;st<wt;st++){let Et=n.get(Q[st]);Et.__webglTexture===void 0&&(Et.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Mt(L)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<Q.length;st++){let wt=Q[st];z.__webglColorRenderbuffer[st]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let Et=s.convert(wt.format,wt.colorSpace),nt=s.convert(wt.type),dt=_(wt.internalFormat,Et,nt,wt.colorSpace,L.isXRRenderTarget===!0),Dt=Ee(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,dt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,z.__webglColorRenderbuffer[st])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),It(z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),_t(r.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)pt(z.__webglFramebuffer[st][wt],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt);else pt(z.__webglFramebuffer[st],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let st=0,wt=Q.length;st<wt;st++){let Et=Q[st],nt=n.get(Et),dt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,nt.__webglTexture),_t(dt,Et),pt(z.__webglFramebuffer,L,Et,r.COLOR_ATTACHMENT0+st,dt,0),m(Et)&&p(dt)}e.unbindTexture()}else{let st=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,Y.__webglTexture),_t(st,T),T.mipmaps&&T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)pt(z.__webglFramebuffer[wt],L,T,r.COLOR_ATTACHMENT0,st,wt);else pt(z.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,st,0);m(T)&&p(st),e.unbindTexture()}L.depthBuffer&&Bt(L)}function we(L){let T=L.textures;for(let z=0,Y=T.length;z<Y;z++){let Q=T[z];if(m(Q)){let q=v(L),Tt=n.get(Q).__webglTexture;e.bindTexture(q,Tt),p(q),e.unbindTexture()}}}let Ht=[],Nt=[];function bt(L){if(L.samples>0){if(Mt(L)===!1){let T=L.textures,z=L.width,Y=L.height,Q=r.COLOR_BUFFER_BIT,q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(L),st=T.length>1;if(st)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let wt=L.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),st){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let nt=n.get(T[Et]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,r.NEAREST),l===!0&&(Ht.length=0,Nt.length=0,Ht.push(r.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ht.push(q),Nt.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Nt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),st)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let nt=n.get(T[Et]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Ee(L){return Math.min(i.maxSamples,L.samples)}function Mt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qe(L,T){let z=L.colorSpace,Y=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==Je&&z!==Qn&&(te.getTransfer(z)===he?(Y!==pn||Q!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function Ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=de,this.setupRenderTarget=N,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Mt}function Gb(r,t){function e(n,i=Qn){let s,o=te.getTransfer(i);if(n===Jn)return r.UNSIGNED_BYTE;if(n===Ul)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return r.BYTE;if(n===ru)return r.SHORT;if(n===Lr)return r.UNSIGNED_SHORT;if(n===Nl)return r.INT;if(n===ds)return r.UNSIGNED_INT;if(n===Fn)return r.FLOAT;if(n===Dr)return r.HALF_FLOAT;if(n===lu)return r.ALPHA;if(n===cu)return r.RGB;if(n===pn)return r.RGBA;if(n===Mr)return r.DEPTH_COMPONENT;if(n===Ur)return r.DEPTH_STENCIL;if(n===kl)return r.RED;if(n===Bl)return r.RED_INTEGER;if(n===hu)return r.RG;if(n===Fl)return r.RG_INTEGER;if(n===zl)return r.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xl||n===ql)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===$l||n===jl||n===Zl||n===Jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Kl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===lc)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===uc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends ri{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ou,p={},v=e.getContextAttributes(),_=null,y=null,b=[],E=[],S=new ot,R=null,M=new ke;M.viewport=new Yt;let w=new ke;w.viewport=new Yt;let P=[M,w],I=new El,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=b[X];return Z===void 0&&(Z=new Ar,b[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=b[X];return Z===void 0&&(Z=new Ar,b[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=b[X];return Z===void 0&&(Z=new Ar,b[X]=Z),Z.getHandSpace()};function k(X){let Z=E.indexOf(X.inputSource);if(Z===-1)return;let pt=b[Z];pt!==void 0&&(pt.update(X.inputSource,X.frame,c||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",$);for(let X=0;X<b.length;X++){let Z=E[X];Z!==null&&(E[X]=null,b[X].disconnect(Z))}D=null,U=null,m.reset();for(let X in p)delete p[X];t.setRenderTarget(_),f=null,d=null,u=null,i=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,It=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?Ur:Mr,It=v.stencil?Nr:ds);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:pn,type:Jn,depthTexture:new Ho(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(X){for(let Z=0;Z<X.removed.length;Z++){let pt=X.removed[Z],It=E.indexOf(pt);It>=0&&(E[It]=null,b[It].disconnect(pt))}for(let Z=0;Z<X.added.length;Z++){let pt=X.added[Z],It=E.indexOf(pt);if(It===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=E.length){E.push(pt),It=Bt;break}else if(E[Bt]===null){E[Bt]=pt,It=Bt;break}if(It===-1)break}let gt=b[It];gt&&gt.connect(pt)}}let G=new A,K=new A;function J(X,Z,pt){G.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(pt.matrixWorld);let It=G.distanceTo(K),gt=Z.projectionMatrix.elements,Bt=pt.projectionMatrix.elements,de=gt[14]/(gt[10]-1),N=gt[14]/(gt[10]+1),we=(gt[9]+1)/gt[5],Ht=(gt[9]-1)/gt[5],Nt=(gt[8]-1)/gt[0],bt=(Bt[8]+1)/Bt[0],Ee=de*Nt,Mt=de*bt,Wt=It/(-Nt+bt),qe=Wt*-Nt;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(qe),X.translateZ(Wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ne=de+Wt,L=N+Wt,T=Ee-qe,z=Mt+(It-qe),Y=we*N/L*Ne,Q=Ht*N/L*Ne;X.projectionMatrix.makePerspective(T,z,Y,Q,Ne,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Z=X.near,pt=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),I.near=w.near=M.near=Z,I.far=w.far=M.far=pt,(D!==I.near||U!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=X.layers.mask|6,M.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let It=X.parent,gt=I.cameras;rt(I,It);for(let Bt=0;Bt<gt.length;Bt++)rt(gt[Bt],It);gt.length===2?J(I,M,w):I.projectionMatrix.copy(M.projectionMatrix),_t(X,I,It)};function _t(X,Z,pt){pt===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let Pt=null;function ne(X,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let It=!1;pt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let N=0;N<pt.length;N++){let we=pt[N],Ht=null;if(f!==null)Ht=f.getViewport(we);else{let bt=u.getViewSubImage(d,we);Ht=bt.viewport,N===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let Nt=P[N];Nt===void 0&&(Nt=new ke,Nt.layers.enable(N),Nt.viewport=new Yt,P[N]=Nt),Nt.matrix.fromArray(we.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(we.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),N===0&&(I.matrix.copy(Nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Nt)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(pt[0]);N&&N.isValid&&N.texture&&m.init(N,i.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let N=0;N<pt.length;N++){let we=pt[N].camera;if(we){let Ht=p[we];Ht||(Ht=new Vo,p[we]=Ht);let Nt=u.getCameraImage(we);Ht.sourceTexture=Nt}}}}for(let pt=0;pt<b.length;pt++){let It=E[pt],gt=b[pt];It!==null&&gt!==void 0&&gt.update(It,Z,c||o)}Pt&&Pt(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Ot=new Cm;Ot.setAnimationLoop(ne),this.setAnimationLoop=function(X){Pt=X},this.dispose=function(){}}},Hs=new $n,qb=new ft;function Yb(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_u(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Hs.copy(y),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Hs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kb(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(v,b);let E=t.render.frame;s[v.id]!==E&&(d(v),s[v.id]=E)}function h(v){let _=u();v.__bindingPointIndex=_;let y=r.createBuffer(),b=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,b,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=i[v.id],y=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,S=y.length;E<S;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,w=R.length;M<w;M++){let P=R[M];if(f(P,E,M,b)===!0){let I=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],U=0;for(let k=0;k<D.length;k++){let H=D[k],$=x(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,I+U,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,U),U+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,_,y,b){let E=v.value,S=_+"_"+y;if(b[S]===void 0)return typeof E=="number"||typeof E=="boolean"?b[S]=E:b[S]=E.clone(),!0;{let R=b[S];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return b[S]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){let _=v.uniforms,y=0,b=16;for(let S=0,R=_.length;S<R;S++){let M=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,P=M.length;w<P;w++){let I=M[w],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,k=D.length;U<k;U++){let H=D[U],$=x(H),G=y%b,K=G%$.boundary,J=G+K;y+=K,J!==0&&b-J<$.storage&&(y+=b-J),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=$.storage}}}let E=y%b;return E>0&&(y+=b-E),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var zr=class{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Re;let E=0,S=0,R=null,M=-1,w=null,P=new Yt,I=new Yt,D=null,U=new At(0),k=0,H=e.width,$=e.height,G=1,K=null,J=null,rt=new Yt(0,0,H,$),_t=new Yt(0,0,H,$),Pt=!1,ne=new os,Ot=!1,X=!1,Z=new ft,pt=new A,It=new Yt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function de(){return R===null?G:1}let N=n;function we(C,B){return e.getContext(C,B)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),N===null){let B="webgl2";if(N=we(B,C),N===null)throw we(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ht,Nt,bt,Ee,Mt,Wt,qe,Ne,L,T,z,Y,Q,q,Tt,st,wt,Et,nt,dt,Dt,St,ct,Gt;function O(){Ht=new d_(N),Ht.init(),St=new Gb(N,Ht),Nt=new r_(N,Ht,t,St),bt=new Hb(N,Ht),Nt.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Ee=new m_(N),Mt=new Rb,Wt=new Vb(N,Ht,bt,Mt,Nt,St,Ee),qe=new a_(y),Ne=new u_(y),L=new b0(N),ct=new i_(N,L),T=new f_(N,L,Ee,ct),z=new x_(N,T,L,Ee),nt=new g_(N,Nt,Wt),st=new o_(Mt),Y=new Ab(y,qe,Ne,Ht,Nt,ct,st),Q=new Yb(y,Mt),q=new Pb,Tt=new Ob(Ht),Et=new n_(y,qe,Ne,bt,z,f,l),wt=new Fb(y,z,Nt),Gt=new Kb(N,Ee,Nt,bt),dt=new s_(N,Ht,Ee),Dt=new p_(N,Ht,Ee),Ee.programs=Y.programs,y.capabilities=Nt,y.extensions=Ht,y.properties=Mt,y.renderLists=q,y.shadowMap=wt,y.state=bt,y.info=Ee}O();let it=new ku(y,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(H,$,!1))},this.getSize=function(C){return C.set(H,$)},this.setSize=function(C,B,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,$=B,e.width=Math.floor(C*G),e.height=Math.floor(B*G),V===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(H*G,$*G).floor()},this.setDrawingBufferSize=function(C,B,V){H=C,$=B,G=V,e.width=Math.floor(C*V),e.height=Math.floor(B*V),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(rt)},this.setViewport=function(C,B,V,W){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,B,V,W),bt.viewport(P.copy(rt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,B,V,W){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,B,V,W),bt.scissor(I.copy(_t).multiplyScalar(G).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(C){bt.setScissorTest(Pt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,V=!0){let W=0;if(C){let F=!1;if(R!==null){let et=R.texture.format;F=et===zl||et===Fl||et===Bl}if(F){let et=R.texture.type,ht=et===Jn||et===ds||et===Lr||et===Nr||et===Ul||et===Ol,yt=Et.getClearColor(),mt=Et.getClearAlpha(),Lt=yt.r,Ut=yt.g,Rt=yt.b;ht?(g[0]=Lt,g[1]=Ut,g[2]=Rt,g[3]=mt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Lt,x[1]=Ut,x[2]=Rt,x[3]=mt,N.clearBufferiv(N.COLOR,0,x))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT),V&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Et.dispose(),q.dispose(),Tt.dispose(),Mt.dispose(),qe.dispose(),Ne.dispose(),z.dispose(),ct.dispose(),Gt.dispose(),Y.dispose(),it.dispose(),it.removeEventListener("sessionstart",ni),it.removeEventListener("sessionend",yf),Ms.stop()};function lt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Ee.autoReset,B=wt.enabled,V=wt.autoUpdate,W=wt.needsUpdate,F=wt.type;O(),Ee.autoReset=C,wt.enabled=B,wt.autoUpdate=V,wt.needsUpdate=W,wt.type=F}function tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function j(C){let B=C.target;B.removeEventListener("dispose",j),vt(B)}function vt(C){Ft(C),Mt.remove(C)}function Ft(C){let B=Mt.get(C).programs;B!==void 0&&(B.forEach(function(V){Y.releaseProgram(V)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,V,W,F,et){B===null&&(B=gt);let ht=F.isMesh&&F.matrixWorld.determinant()<0,yt=px(C,B,V,W,F);bt.setMaterial(W,ht);let mt=V.index,Lt=1;if(W.wireframe===!0){if(mt=T.getWireframeAttribute(V),mt===void 0)return;Lt=2}let Ut=V.drawRange,Rt=V.attributes.position,Qt=Ut.start*Lt,fe=(Ut.start+Ut.count)*Lt;et!==null&&(Qt=Math.max(Qt,et.start*Lt),fe=Math.min(fe,(et.start+et.count)*Lt)),mt!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,mt.count)):Rt!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Rt.count));let Le=fe-Qt;if(Le<0||Le===1/0)return;ct.setup(F,W,yt,V,mt);let Me,ge=dt;if(mt!==null&&(Me=L.get(mt),ge=Dt,ge.setIndex(Me)),F.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*de()),ge.setMode(N.LINES)):ge.setMode(N.TRIANGLES);else if(F.isLine){let Ct=W.linewidth;Ct===void 0&&(Ct=1),bt.setLineWidth(Ct*de()),F.isLineSegments?ge.setMode(N.LINES):F.isLineLoop?ge.setMode(N.LINE_LOOP):ge.setMode(N.LINE_STRIP)}else F.isPoints?ge.setMode(N.POINTS):F.isSprite&&ge.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ge.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ct=F._multiDrawStarts,Te=F._multiDrawCounts,ie=F._multiDrawCount,Sn=mt?L.get(mt).bytesPerElement:1,Qs=Mt.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<ie;Tn++)Qs.setValue(N,"_gl_DrawID",Tn),ge.render(Ct[Tn]/Sn,Te[Tn])}else if(F.isInstancedMesh)ge.renderInstances(Qt,Le,F.count);else if(V.isInstancedBufferGeometry){let Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Te=Math.min(V.instanceCount,Ct);ge.renderInstances(Qt,Le,Te)}else ge.render(Qt,Le)};function be(C,B,V){C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=Ve,C.needsUpdate=!0,Ra(C,B,V),C.side=an,C.needsUpdate=!0,Ra(C,B,V),C.side=Ie):Ra(C,B,V)}this.compile=function(C,B,V=null){V===null&&(V=C),p=Tt.get(V),p.init(B),_.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),C!==V&&C.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){let yt=et[ht];be(yt,V,F),W.add(yt)}else be(et,V,F),W.add(et)}),p=_.pop(),W},this.compileAsync=function(C,B,V=null){let W=this.compile(C,B,V);return new Promise(F=>{function et(){if(W.forEach(function(ht){Mt.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){F(C);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ae=null;function Mi(C){ae&&ae(C)}function ni(){Ms.stop()}function yf(){Ms.start()}let Ms=new Cm;Ms.setAnimationLoop(Mi),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(C){ae=C,it.setAnimationLoop(C),C===null?Ms.stop():Ms.start()},it.addEventListener("sessionstart",ni),it.addEventListener("sessionend",yf),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,B,R),p=Tt.get(C,_.length),p.init(B),_.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ne.setFromProjectionMatrix(Z,Yn,B.reversedDepth),X=this.localClippingEnabled,Ot=st.init(this.clippingPlanes,X),m=q.get(C,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&lh(et,B,-1/0,y.sortObjects)}lh(C,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(K,J),Bt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Bt&&Et.addToRenderList(m,C),this.info.render.frame++,Ot===!0&&st.beginShadows();let V=p.state.shadowsArray;wt.render(V,C,B),Ot===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),B.isArrayCamera){let et=B.cameras;if(F.length>0)for(let ht=0,yt=et.length;ht<yt;ht++){let mt=et[ht];_f(W,F,C,mt)}Bt&&Et.render(C);for(let ht=0,yt=et.length;ht<yt;ht++){let mt=et[ht];vf(m,C,mt,mt.viewport)}}else F.length>0&&_f(W,F,C,B),Bt&&Et.render(C),vf(m,C,B);R!==null&&S===0&&(Wt.updateMultisampleRenderTarget(R),Wt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,B),ct.resetDefaultState(),M=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],Ot===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lh(C,B,V,W){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){W&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let ht=z.update(C),yt=C.material;yt.visible&&m.push(C,ht,yt,V,It.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){let ht=z.update(C),yt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),It.copy(ht.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(yt)){let mt=ht.groups;for(let Lt=0,Ut=mt.length;Lt<Ut;Lt++){let Rt=mt[Lt],Qt=yt[Rt.materialIndex];Qt&&Qt.visible&&m.push(C,ht,Qt,V,It.z,Rt)}}else yt.visible&&m.push(C,ht,yt,V,It.z,null)}}let et=C.children;for(let ht=0,yt=et.length;ht<yt;ht++)lh(et[ht],B,V,W)}function vf(C,B,V,W){let F=C.opaque,et=C.transmissive,ht=C.transparent;p.setupLightsView(V),Ot===!0&&st.setGlobalState(y.clippingPlanes,V),W&&bt.viewport(P.copy(W)),F.length>0&&Aa(F,B,V),et.length>0&&Aa(et,B,V),ht.length>0&&Aa(ht,B,V),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function _f(C,B,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new oi(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Dr:Jn,minFilter:Pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let et=p.state.transmissionRenderTarget[W.id],ht=W.viewport||P;et.setSize(ht.z*y.transmissionResolutionScale,ht.w*y.transmissionResolutionScale);let yt=y.getRenderTarget(),mt=y.getActiveCubeFace(),Lt=y.getActiveMipmapLevel();y.setRenderTarget(et),y.getClearColor(U),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&Et.render(V);let Ut=y.toneMapping;y.toneMapping=Vi;let Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ot===!0&&st.setGlobalState(y.clippingPlanes,W),Aa(C,V,W),Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let fe=0,Le=B.length;fe<Le;fe++){let Me=B[fe],ge=Me.object,Ct=Me.geometry,Te=Me.material,ie=Me.group;if(Te.side===Ie&&ge.layers.test(W.layers)){let Sn=Te.side;Te.side=Ve,Te.needsUpdate=!0,bf(ge,V,W,Ct,Te,ie),Te.side=Sn,Te.needsUpdate=!0,Qt=!0}}Qt===!0&&(Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et))}y.setRenderTarget(yt,mt,Lt),y.setClearColor(U,k),Rt!==void 0&&(W.viewport=Rt),y.toneMapping=Ut}function Aa(C,B,V){let W=B.isScene===!0?B.overrideMaterial:null;for(let F=0,et=C.length;F<et;F++){let ht=C[F],yt=ht.object,mt=ht.geometry,Lt=ht.group,Ut=ht.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),yt.layers.test(V.layers)&&bf(yt,B,V,mt,Ut,Lt)}}function bf(C,B,V,W,F,et){C.onBeforeRender(y,B,V,W,F,et),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(y,B,V,W,C,et),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=Ve,F.needsUpdate=!0,y.renderBufferDirect(V,B,W,F,C,et),F.side=an,F.needsUpdate=!0,y.renderBufferDirect(V,B,W,F,C,et),F.side=Ie):y.renderBufferDirect(V,B,W,F,C,et),C.onAfterRender(y,B,V,W,F,et)}function Ra(C,B,V){B.isScene!==!0&&(B=gt);let W=Mt.get(C),F=p.state.lights,et=p.state.shadowsArray,ht=F.state.version,yt=Y.getParameters(C,F.state,et,B,V),mt=Y.getProgramCacheKey(yt),Lt=W.programs;W.environment=C.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(C.isMeshStandardMaterial?Ne:qe).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Lt===void 0&&(C.addEventListener("dispose",j),Lt=new Map,W.programs=Lt);let Ut=Lt.get(mt);if(Ut!==void 0){if(W.currentProgram===Ut&&W.lightsStateVersion===ht)return wf(C,yt),Ut}else yt.uniforms=Y.getUniforms(C),C.onBeforeCompile(yt,y),Ut=Y.acquireProgram(yt,mt),Lt.set(mt,Ut),W.uniforms=yt.uniforms;let Rt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=st.uniform),wf(C,yt),W.needsLights=gx(C),W.lightsStateVersion=ht,W.needsLights&&(Rt.ambientLightColor.value=F.state.ambient,Rt.lightProbe.value=F.state.probe,Rt.directionalLights.value=F.state.directional,Rt.directionalLightShadows.value=F.state.directionalShadow,Rt.spotLights.value=F.state.spot,Rt.spotLightShadows.value=F.state.spotShadow,Rt.rectAreaLights.value=F.state.rectArea,Rt.ltc_1.value=F.state.rectAreaLTC1,Rt.ltc_2.value=F.state.rectAreaLTC2,Rt.pointLights.value=F.state.point,Rt.pointLightShadows.value=F.state.pointShadow,Rt.hemisphereLights.value=F.state.hemi,Rt.directionalShadowMap.value=F.state.directionalShadowMap,Rt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Rt.spotShadowMap.value=F.state.spotShadowMap,Rt.spotLightMatrix.value=F.state.spotLightMatrix,Rt.spotLightMap.value=F.state.spotLightMap,Rt.pointShadowMap.value=F.state.pointShadowMap,Rt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ut,W.uniformsList=null,Ut}function Mf(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Fr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function wf(C,B){let V=Mt.get(C);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function px(C,B,V,W,F){B.isScene!==!0&&(B=gt),Wt.resetTextureUnits();let et=B.fog,ht=W.isMeshStandardMaterial?B.environment:null,yt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Je,mt=(W.isMeshStandardMaterial?Ne:qe).get(W.envMap||ht),Lt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,fe=!!V.morphAttributes.color,Le=Vi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=y.toneMapping);let Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=Me!==void 0?Me.length:0,Ct=Mt.get(W),Te=p.state.lights;if(Ot===!0&&(X===!0||C!==w)){let un=C===w&&W.id===M;st.setState(W,C,un)}let ie=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Te.state.version||Ct.outputColorSpace!==yt||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==mt||W.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Lt||Ct.vertexTangents!==Ut||Ct.morphTargets!==Rt||Ct.morphNormals!==Qt||Ct.morphColors!==fe||Ct.toneMapping!==Le||Ct.morphTargetsCount!==ge)&&(ie=!0):(ie=!0,Ct.__version=W.version);let Sn=Ct.currentProgram;ie===!0&&(Sn=Ra(W,B,F));let Qs=!1,Tn=!1,po=!1,Ae=Sn.getUniforms(),Un=Ct.uniforms;if(bt.useProgram(Sn.program)&&(Qs=!0,Tn=!0,po=!0),W.id!==M&&(M=W.id,Tn=!0),Qs||w!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ae.setValue(N,"projectionMatrix",C.projectionMatrix),Ae.setValue(N,"viewMatrix",C.matrixWorldInverse);let yn=Ae.map.cameraPosition;yn!==void 0&&yn.setValue(N,pt.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Tn=!0,po=!0)}if(F.isSkinnedMesh){Ae.setOptional(N,F,"bindMatrix"),Ae.setOptional(N,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ae.setValue(N,"boneTexture",un.boneTexture,Wt))}F.isBatchedMesh&&(Ae.setOptional(N,F,"batchingTexture"),Ae.setValue(N,"batchingTexture",F._matricesTexture,Wt),Ae.setOptional(N,F,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",F._indirectTexture,Wt),Ae.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",F._colorsTexture,Wt));let On=V.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&nt.update(F,V,Sn),(Tn||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,Ae.setValue(N,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Un.envMap.value=mt,Un.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Un.envMapIntensity.value=B.environmentIntensity),Tn&&(Ae.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&mx(Un,po),et&&W.fog===!0&&Q.refreshFogUniforms(Un,et),Q.refreshMaterialUniforms(Un,W,G,$,p.state.transmissionRenderTarget[C.id]),Fr.upload(N,Mf(Ct),Un,Wt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fr.upload(N,Mf(Ct),Un,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(N,"center",F.center),Ae.setValue(N,"modelViewMatrix",F.modelViewMatrix),Ae.setValue(N,"normalMatrix",F.normalMatrix),Ae.setValue(N,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let un=W.uniformsGroups;for(let yn=0,ch=un.length;yn<ch;yn++){let ws=un[yn];Gt.update(ws,Sn),Gt.bind(ws,Sn)}}return Sn}function mx(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function gx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,B,V){let W=Mt.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Mt.get(C.texture).__webglTexture=B,Mt.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let V=Mt.get(C);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};let xx=N.createFramebuffer();this.setRenderTarget=function(C,B=0,V=0){R=C,E=B,S=V;let W=!0,F=null,et=!1,ht=!1;if(C){let mt=Mt.get(C);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(C);else if(mt.__hasExternalTextures)Wt.rebindTextures(C,Mt.get(C.texture).__webglTexture,Mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Rt=C.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&Mt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let Ut=Mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?F=Ut[B][V]:F=Ut[B],et=!0):C.samples>0&&Wt.useMultisampledRTT(C)===!1?F=Mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ut)?F=Ut[V]:F=Ut,P.copy(C.viewport),I.copy(C.scissor),D=C.scissorTest}else P.copy(rt).multiplyScalar(G).floor(),I.copy(_t).multiplyScalar(G).floor(),D=Pt;if(V!==0&&(F=xx),bt.bindFramebuffer(N.FRAMEBUFFER,F)&&W&&bt.drawBuffers(C,F),bt.viewport(P),bt.scissor(I),bt.setScissorTest(D),et){let mt=Mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,V)}else if(ht){let mt=B;for(let Lt=0;Lt<C.textures.length;Lt++){let Ut=Mt.get(C.textures[Lt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,V,mt)}}else if(C!==null&&V!==0){let mt=Mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(C,B,V,W,F,et,ht,yt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt){bt.bindFramebuffer(N.FRAMEBUFFER,mt);try{let Lt=C.textures[yt],Ut=Lt.format,Rt=Lt.type;if(!Nt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-W&&V>=0&&V<=C.height-F&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(B,V,W,F,St.convert(Ut),St.convert(Rt),et))}finally{let Lt=R!==null?Mt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,B,V,W,F,et,ht,yt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt)if(B>=0&&B<=C.width-W&&V>=0&&V<=C.height-F){bt.bindFramebuffer(N.FRAMEBUFFER,mt);let Lt=C.textures[yt],Ut=Lt.format,Rt=Lt.type;if(!Nt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(B,V,W,F,St.convert(Ut),St.convert(Rt),0);let fe=R!==null?Mt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,fe);let Le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await em(N,Le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(Qt),N.deleteSync(Le),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,V=0){let W=Math.pow(2,-V),F=Math.floor(C.image.width*W),et=Math.floor(C.image.height*W),ht=B!==null?B.x:0,yt=B!==null?B.y:0;Wt.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,ht,yt,F,et),bt.unbindTexture()};let yx=N.createFramebuffer(),vx=N.createFramebuffer();this.copyTextureToTexture=function(C,B,V=null,W=null,F=0,et=null){et===null&&(F!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ht,yt,mt,Lt,Ut,Rt,Qt,fe,Le,Me=C.isCompressedTexture?C.mipmaps[et]:C.image;if(V!==null)ht=V.max.x-V.min.x,yt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Ut=V.min.y,Rt=V.isBox3?V.min.z:0;else{let On=Math.pow(2,-F);ht=Math.floor(Me.width*On),yt=Math.floor(Me.height*On),C.isDataArrayTexture?mt=Me.depth:C.isData3DTexture?mt=Math.floor(Me.depth*On):mt=1,Lt=0,Ut=0,Rt=0}W!==null?(Qt=W.x,fe=W.y,Le=W.z):(Qt=0,fe=0,Le=0);let ge=St.convert(B.format),Ct=St.convert(B.type),Te;B.isData3DTexture?(Wt.setTexture3D(B,0),Te=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Te=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Te=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let ie=N.getParameter(N.UNPACK_ROW_LENGTH),Sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qs=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),po=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Lt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rt);let Ae=C.isDataArrayTexture||C.isData3DTexture,Un=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let On=Mt.get(C),un=Mt.get(B),yn=Mt.get(On.__renderTarget),ch=Mt.get(un.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,yn.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ch.__webglFramebuffer);for(let ws=0;ws<mt;ws++)Ae&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(C).__webglTexture,F,Rt+ws),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,et,Le+ws)),N.blitFramebuffer(Lt,Ut,ht,yt,Qt,fe,ht,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(F!==0||C.isRenderTargetTexture||Mt.has(C)){let On=Mt.get(C),un=Mt.get(B);bt.bindFramebuffer(N.READ_FRAMEBUFFER,yx),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,vx);for(let yn=0;yn<mt;yn++)Ae?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,F,Rt+yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,F),Un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,et,Le+yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,et),F!==0?N.blitFramebuffer(Lt,Ut,ht,yt,Qt,fe,ht,yt,N.COLOR_BUFFER_BIT,N.NEAREST):Un?N.copyTexSubImage3D(Te,et,Qt,fe,Le+yn,Lt,Ut,ht,yt):N.copyTexSubImage2D(Te,et,Qt,fe,Lt,Ut,ht,yt);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Un?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Te,et,Qt,fe,Le,ht,yt,mt,ge,Ct,Me.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,et,Qt,fe,Le,ht,yt,mt,ge,Me.data):N.texSubImage3D(Te,et,Qt,fe,Le,ht,yt,mt,ge,Ct,Me):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,et,Qt,fe,ht,yt,ge,Ct,Me.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,et,Qt,fe,Me.width,Me.height,ge,Me.data):N.texSubImage2D(N.TEXTURE_2D,et,Qt,fe,ht,yt,ge,Ct,Me);N.pixelStorei(N.UNPACK_ROW_LENGTH,ie),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,po),et===0&&B.generateMipmaps&&N.generateMipmap(Te),bt.unbindTexture()},this.initRenderTarget=function(C){Mt.get(C).__webglFramebuffer===void 0&&Wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Wt.setTextureCube(C,0):C.isData3DTexture?Wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Wt.setTexture2DArray(C,0):Wt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){E=0,S=0,R=null,bt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Nm={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Ws=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new nd(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,n,i){let s=new Vu,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](s));s.setPlugins(o),s.setTextureUtils(this.textureUtils),s.writeAsync(t,e,i).catch(n)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,i,s,e)})}},$t={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},zu="KHR_mesh_quantization",In={};In[ze]=$t.NEAREST;In[Ir]=$t.NEAREST_MIPMAP_NEAREST;In[Gi]=$t.NEAREST_MIPMAP_LINEAR;In[Ze]=$t.LINEAR;In[us]=$t.LINEAR_MIPMAP_NEAREST;In[Pn]=$t.LINEAR_MIPMAP_LINEAR;In[Bn]=$t.CLAMP_TO_EDGE;In[si]=$t.REPEAT;In[ns]=$t.MIRRORED_REPEAT;var Um={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},$b=new At,Om=12,jb=1179937895,Zb=2,km=8,Jb=1313821514,Qb=5130562;function ca(r,t){return r.length===t.length&&r.every(function(e,n){return e===t[n]})}function tM(r){return new TextEncoder().encode(r).buffer}function eM(r){return ca(r.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function nM(r,t,e){let n={min:new Array(r.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(r.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=t;i<t+e;i++)for(let s=0;s<r.itemSize;s++){let o;r.itemSize>4?o=r.array[i*r.itemSize+s]:(s===0?o=r.getX(i):s===1?o=r.getY(i):s===2?o=r.getZ(i):s===3&&(o=r.getW(i)),r.normalized===!0&&(o=wn.normalize(o,r.array))),n.min[s]=Math.min(n.min[s],o),n.max[s]=Math.max(n.max[s],o)}return n}function Fm(r){return Math.ceil(r/4)*4}function Hu(r,t=0){let e=Fm(r.byteLength);if(e!==r.byteLength){let n=new Uint8Array(e);if(n.set(new Uint8Array(r)),t!==0)for(let i=r.byteLength;i<e;i++)n[i]=t;return n.buffer}return r}function Bm(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function iM(r,t){if(typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas){let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),r.convertToBlob({type:t,quality:e})}else return new Promise(e=>r.toBlob(e,t))}var Vu=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let i=this,s=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let f=Hu(d.result),g=new DataView(new ArrayBuffer(km));g.setUint32(0,f.byteLength,!0),g.setUint32(4,Qb,!0);let x=Hu(tM(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(km));m.setUint32(0,x.byteLength,!0),m.setUint32(4,Jb,!0);let p=new ArrayBuffer(Om),v=new DataView(p);v.setUint32(0,jb,!0),v.setUint32(4,Zb,!0);let _=Om+m.byteLength+x.byteLength+g.byteLength+f.byteLength;v.setUint32(8,_,!0);let y=new Blob([p,m,x,g,f],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(y),b.onloadend=function(){e(b.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let f=d.result;o.buffers[0].uri=f,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&s.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in s.gltfExtensions)e.extensions[o]=s.gltfExtensions[o],i[o]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(e.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(t,i)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let n=new A;for(let i=0,s=t.count;i<s;i++)if(Math.abs(n.fromBufferAttribute(t,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let n=t.clone(),i=new A;for(let s=0,o=n.count;s<o;s++)i.fromBufferAttribute(n,s),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(s,i.x,i.y,i.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1,i={};(e.offset.x!==0||e.offset.y!==0)&&(i.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(i.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(i.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function n(f){return f.colorSpace===Re?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}t instanceof Ls&&(t=await this.decompressTextureAsync(t)),e instanceof Ls&&(e=await this.decompressTextureAsync(e));let i=t?t.image:null,s=e?e.image:null,o=Math.max(i?i.width:0,s?s.width:0),a=Math.max(i?i.height:0,s?s.height:0),l=Bm();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let f=n(t),g=c.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)h.data[x]=f(g[x]/256)*256}if(s){c.drawImage(s,0,0,o,a);let f=n(e),g=c.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)h.data[x]=f(g[x]/256)*256}c.putImageData(h,0,0);let d=(t||e).clone();return d.source=new is(l),d.colorSpace=Qn,d.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,i,s){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case $t.BYTE:case $t.UNSIGNED_BYTE:a=1;break;case $t.SHORT:case $t.UNSIGNED_SHORT:a=2;break;default:a=4}let l=t.itemSize*a;s===$t.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=Fm(i*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let g=n;g<n+i;g++){for(let x=0;x<t.itemSize;x++){let m;t.itemSize>4?m=t.array[g*t.itemSize+x]:(x===0?m=t.getX(g):x===1?m=t.getY(g):x===2?m=t.getZ(g):x===3&&(m=t.getW(g)),t.normalized===!0&&(m=wn.normalize(m,t.array))),e===$t.FLOAT?h.setFloat32(u,m,!0):e===$t.INT?h.setInt32(u,m,!0):e===$t.UNSIGNED_INT?h.setUint32(u,m,!0):e===$t.SHORT?h.setInt16(u,m,!0):e===$t.UNSIGNED_SHORT?h.setUint16(u,m,!0):e===$t.BYTE?h.setInt8(u,m):e===$t.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(d.target=s),s===$t.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let s=new FileReader;s.readAsArrayBuffer(t),s.onloadend=function(){let o=Hu(s.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(t,e,n,i){let s=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=$t.FLOAT;else if(t.array.constructor===Int32Array)a=$t.INT;else if(t.array.constructor===Uint32Array)a=$t.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=$t.SHORT;else if(t.array.constructor===Uint16Array)a=$t.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=$t.BYTE;else if(t.array.constructor===Uint8Array)a=$t.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=t.count),i===0)return null;let l=nM(t,n,i),c;e!==void 0&&(c=t===e.index?$t.ELEMENT_ARRAY_BUFFER:$t.ARRAY_BUFFER);let h=this.processBufferView(t,a,n,i,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[t.itemSize]};return t.normalized===!0&&(u.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(u)-1}processImage(t,e,n,i="image/png"){if(t!==null){let s=this,o=s.cache,a=s.json,l=s.options,c=s.pending;o.images.has(t)||o.images.set(t,{});let h=o.images.get(t),u=i+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:i},f=Bm();f.width=Math.min(t.width,l.maxTextureSize),f.height=Math.min(t.height,l.maxTextureSize);let g=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,f.height),g.scale(1,-1)),t.data!==void 0){e!==pn&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>l.maxTextureSize||t.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let m=new Uint8ClampedArray(t.height*t.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=t.data[p+0],m[p+1]=t.data[p+1],m[p+2]=t.data[p+2],m[p+3]=t.data[p+3];g.putImageData(new ImageData(m,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)g.drawImage(t,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(iM(f,i).then(m=>s.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=Sr.getDataURL(f,i);let x=a.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let n={magFilter:In[t.magFilter],minFilter:In[t.minFilter],wrapS:In[t.wrapS],wrapT:In[t.wrapT]};return e.samplers.push(n)-1}async processTextureAsync(t){let n=this.options,i=this.cache,s=this.json;if(i.textures.has(t))return i.textures.get(t);s.textures||(s.textures=[]),t instanceof Ls&&(t=await this.decompressTextureAsync(t,n.maxTextureSize));let o=t.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(t),source:this.processImage(t.image,t.format,t.flipY,o)};t.name&&(a.name=t.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(t,a)});let l=s.textures.push(a)-1;return i.textures.set(t,l),l}async processMaterialAsync(t){let e=this.cache,n=this.json;if(e.materials.has(t))return e.materials.get(t);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let i={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let s=t.color.toArray().concat([t.opacity]);if(ca(s,[1,1,1,1])||(i.pbrMetallicRoughness.baseColorFactor=s),t.isMeshStandardMaterial?(i.pbrMetallicRoughness.metallicFactor=t.metalness,i.pbrMetallicRoughness.roughnessFactor=t.roughness):(i.pbrMetallicRoughness.metallicFactor=0,i.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let a=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),i.pbrMetallicRoughness.metallicRoughnessTexture=l}if(t.map){let a={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(a,t.map),i.pbrMetallicRoughness.baseColorTexture=a}if(t.emissive){let a=t.emissive;if(Math.max(a.r,a.g,a.b)>0&&(i.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let c={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(c,t.emissiveMap),i.emissiveTexture=c}}if(t.normalMap){let a={index:await this.processTextureAsync(t.normalMap),texCoord:t.normalMap.channel};t.normalScale&&t.normalScale.x!==1&&(a.scale=t.normalScale.x),this.applyTextureTransform(a,t.normalMap),i.normalTexture=a}if(t.aoMap){let a={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(a.strength=t.aoMapIntensity),this.applyTextureTransform(a,t.aoMap),i.occlusionTexture=a}t.transparent?i.alphaMode="BLEND":t.alphaTest>0&&(i.alphaMode="MASK",i.alphaCutoff=t.alphaTest),t.side===Ie&&(i.doubleSided=!0),t.name!==""&&(i.name=t.name),this.serializeUserData(t,i),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(t,i)});let o=n.materials.push(i)-1;return e.materials.set(t,o),o}async processMeshAsync(t){let e=this.cache,n=this.json,i=[t.geometry.uuid];if(Array.isArray(t.material))for(let y=0,b=t.material.length;y<b;y++)i.push(t.material[y].uuid);else i.push(t.material.uuid);let s=i.join(":");if(e.meshes.has(s))return e.meshes.get(s);let o=t.geometry,a;t.isLineSegments?a=$t.LINES:t.isLineLoop?a=$t.LINE_LOOP:t.isLine?a=$t.LINE_STRIP:t.isPoints?a=$t.POINTS:a=t.material.wireframe?$t.LINES:$t.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let g=null;for(let y in o.attributes){if(y.slice(0,5)==="morph")continue;let b=o.attributes[y];if(y=d[y]||y.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(y)||(y="_"+y),e.attributes.has(this.getUID(b))){c[y]=e.attributes.get(this.getUID(b));continue}g=null;let S=b.array;y==="JOINTS_0"&&!(S instanceof Uint16Array)&&!(S instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Kt(new Uint16Array(S),b.itemSize,b.normalized)):(S instanceof Uint32Array||S instanceof Int32Array)&&!y.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${y}" converted to type FLOAT.`),g=Ws.Utils.toFloat32BufferAttribute(b));let R=this.processAccessor(g||b,o);R!==null&&(y.startsWith("_")||this.detectMeshQuantization(y,b),c[y]=R,e.attributes.set(this.getUID(b),R))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(c).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let y=[],b=[],E={};if(t.morphTargetDictionary!==void 0)for(let S in t.morphTargetDictionary)E[t.morphTargetDictionary[S]]=S;for(let S=0;S<t.morphTargetInfluences.length;++S){let R={},M=!1;for(let w in o.morphAttributes){if(w!=="position"&&w!=="normal"){M||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),M=!0);continue}let P=o.morphAttributes[w][S],I=w.toUpperCase(),D=o.attributes[w];if(e.attributes.has(this.getUID(P,!0))){R[I]=e.attributes.get(this.getUID(P,!0));continue}let U=P.clone();if(!o.morphTargetsRelative)for(let k=0,H=P.count;k<H;k++)for(let $=0;$<P.itemSize;$++)$===0&&U.setX(k,P.getX(k)-D.getX(k)),$===1&&U.setY(k,P.getY(k)-D.getY(k)),$===2&&U.setZ(k,P.getZ(k)-D.getZ(k)),$===3&&U.setW(k,P.getW(k)-D.getW(k));R[I]=this.processAccessor(U,o),e.attributes.set(this.getUID(D,!0),R[I])}u.push(R),y.push(t.morphTargetInfluences[S]),t.morphTargetDictionary!==void 0&&b.push(E[S])}l.weights=y,b.length>0&&(l.extras={},l.extras.targetNames=b)}let x=Array.isArray(t.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let y=[];for(let b=0,E=o.attributes.position.count;b<E;b++)y[b]=b;o.setIndex(y),m=!0}let p=x?t.material:[t.material],v=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let y=0,b=v.length;y<b;y++){let E={mode:a,attributes:c};if(this.serializeUserData(o,E),u.length>0&&(E.targets=u),o.index!==null){let R=this.getUID(o.index);(v[y].start!==void 0||v[y].count!==void 0)&&(R+=":"+v[y].start+":"+v[y].count),e.attributes.has(R)?E.indices=e.attributes.get(R):(E.indices=this.processAccessor(o.index,o,v[y].start,v[y].count),e.attributes.set(R,E.indices)),E.indices===null&&delete E.indices}let S=await this.processMaterialAsync(p[v[y].materialIndex]);S!==null&&(E.material=S),h.push(E)}m===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(y){y.writeMesh&&y.writeMesh(t,l)});let _=n.meshes.push(l)-1;return e.meshes.set(s,_),_}detectMeshQuantization(t,e){if(this.extensionsUsed[zu])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");let i=t.split("_",1)[0];Nm[i]&&Nm[i].includes(n)&&(this.extensionsUsed[zu]=!0,this.extensionsRequired[zu]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let n=t.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:t.right*2,ymag:t.top*2,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:i.perspective={aspectRatio:t.aspect,yfov:wn.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(i.name=t.type),e.cameras.push(i)-1}processAnimation(t,e){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),t=Ws.Utils.mergeMorphTargetTracks(t.clone(),e);let s=t.tracks,o=[],a=[];for(let c=0;c<s.length;++c){let h=s[c],u=se.parseTrackName(h.name),d=se.findNode(e,u.nodeName),f=Um[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let g=1,x=h.values.length/h.times.length;f===Um.morphTargetInfluences&&(x/=d.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):h.getInterpolation()===Pi?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new Kt(h.times,g)),output:this.processAccessor(new Kt(h.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:i.get(d),path:f}})}let l={name:t.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(t,l),n.animations.push(l),n.animations.length-1}processSkin(t){let e=this.json,n=this.nodeMap,i=e.nodes[n.get(t)],s=t.skeleton;if(s===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(s.bones.length*16),c=new ft;for(let u=0;u<s.bones.length;++u)a.push(n.get(s.bones[u])),c.copy(s.boneInverses[u]),c.multiply(t.bindMatrix).toArray(l,u*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new Kt(l,16)),joints:a,skeleton:n.get(o)}),i.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,n=this.options,i=this.nodeMap;e.nodes||(e.nodes=[]);let s={};if(n.trs){let a=t.quaternion.toArray(),l=t.position.toArray(),c=t.scale.toArray();ca(a,[0,0,0,1])||(s.rotation=a),ca(l,[0,0,0])||(s.translation=l),ca(c,[1,1,1])||(s.scale=c)}else t.matrixAutoUpdate&&t.updateMatrix(),eM(t.matrix)===!1&&(s.matrix=t.matrix.elements);if(t.name!==""&&(s.name=String(t.name)),this.serializeUserData(t,s),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(s.mesh=a)}else t.isCamera&&(s.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let o=e.nodes.push(s)-1;if(i.set(t,o),t.children.length>0){let a=[];for(let l=0,c=t.children.length;l<c;l++){let h=t.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(s.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,s)}),o}async processSceneAsync(t){let e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);let i={};t.name!==""&&(i.name=t.name),e.scenes.push(i);let s=[];for(let o=0,a=t.children.length;o<a;o++){let l=t.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(i.nodes=s),this.serializeUserData(t,i)}async processObjectsAsync(t){let e=new li;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(t)});let n=[];for(let i=0;i<t.length;i++)t[i]instanceof li?await this.processSceneAsync(t[i]):n.push(t[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);for(let i=0;i<e.animations.length;++i)this.processAnimation(e.animations[i],t[0]);await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,n=this.plugins.length;e<n;e++)await t(this.plugins[e])}},Gu=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let n=this.writer,i=n.json,s=n.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},s[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},Wu=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},i[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},Xu=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await n.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(o,t.clearcoatMap),s.clearcoatTexture=o}if(s.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,t.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await n.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),n.applyTextureTransform(o,t.clearcoatNormalMap),s.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},qu=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let i=this.writer.extensionsUsed,s={};s.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},Yu=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await n.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(o,t.iridescenceMap),s.iridescenceTexture=o}if(s.iridescenceIor=t.iridescenceIOR,s.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1],t.iridescenceThicknessMap){let o={index:await n.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(o,t.iridescenceThicknessMap),s.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},Ku=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await n.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(o,t.transmissionMap),s.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},$u=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await n.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(o,t.thicknessMap),s.thicknessTexture=o}t.attenuationDistance!==1/0&&(s.attenuationDistance=t.attenuationDistance),s.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},ju=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let i=this.writer.extensionsUsed,s={};s.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},Zu=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals($b)&&!t.specularIntensityMap&&!t.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(t.specularIntensityMap){let o={index:await n.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(o,t.specularIntensityMap),s.specularTexture=o}if(t.specularColorMap){let o={index:await n.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(o,t.specularColorMap),s.specularColorTexture=o}s.specularFactor=t.specularIntensity,s.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},Ju=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(t.sheenRoughnessMap){let o={index:await n.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(o,t.sheenRoughnessMap),s.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await n.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(o,t.sheenColorMap),s.sheenColorTexture=o}s.sheenRoughnessFactor=t.sheenRoughness,s.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},Qu=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(t.anisotropyMap){let o={index:await n.processTextureAsync(t.anisotropyMap)};n.applyTextureTransform(o,t.anisotropyMap),s.anisotropyTexture=o}s.anisotropyStrength=t.anisotropy,s.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},td=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},ed=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(t.bumpMap){let o={index:await n.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(o,t.bumpMap),s.bumpTexture=o}s.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=s,i[this.name]=!0}},nd=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let n=this.writer,i=t,s=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new ft,c=new A,h=new Pe,u=new A;for(let f=0;f<i.count;f++)i.getMatrixAt(f,l),l.decompose(c,h,u),c.toArray(s,f*3),h.toArray(o,f*4),u.toArray(a,f*3);let d={TRANSLATION:n.processAccessor(new Kt(s,3)),ROTATION:n.processAccessor(new Kt(o,4)),SCALE:n.processAccessor(new Kt(a,3))};i.instanceColor&&(d._COLOR_0=n.processAccessor(i.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Ws.Utils={insertKeyframe:function(r,t){let n=r.getValueSize(),i=new r.TimeBufferType(r.times.length+1),s=new r.ValueBufferType(r.values.length+n),o=r.createInterpolant(new r.ValueBufferType(n)),a;if(r.times.length===0){i[0]=t;for(let l=0;l<n;l++)s[l]=0;a=0}else if(t<r.times[0]){if(Math.abs(r.times[0]-t)<.001)return 0;i[0]=t,i.set(r.times,1),s.set(o.evaluate(t),0),s.set(r.values,n),a=0}else if(t>r.times[r.times.length-1]){if(Math.abs(r.times[r.times.length-1]-t)<.001)return r.times.length-1;i[i.length-1]=t,i.set(r.times,0),s.set(r.values,0),s.set(o.evaluate(t),r.values.length),a=i.length-1}else for(let l=0;l<r.times.length;l++){if(Math.abs(r.times[l]-t)<.001)return l;if(r.times[l]<t&&r.times[l+1]>t){i.set(r.times.slice(0,l+1),0),i[l+1]=t,i.set(r.times.slice(l+1),l+2),s.set(r.values.slice(0,(l+1)*n),0),s.set(o.evaluate(t),(l+1)*n),s.set(r.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return r.times=i,r.values=s,a},mergeMorphTargetTracks:function(r,t){let e=[],n={},i=r.tracks;for(let s=0;s<i.length;++s){let o=i[s],a=se.parseTrackName(o.name),l=se.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Ii)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let f=new u.ValueBufferType(c*u.times.length);for(let g=0;g<u.times.length;g++)f[g*c+h]=u.values[g];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,e.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=d.evaluate(u.times[f]);for(let f=0;f<o.times.length;f++){let g=this.insertKeyframe(u,o.times[f]);u.values[g*c+h]=o.values[f]}}return r.tracks=e,r},toFloat32BufferAttribute:function(r){let t=new Kt(new Float32Array(r.count*r.itemSize),r.itemSize,!1);if(!r.normalized&&!r.isInterleavedBufferAttribute)return t.array.set(r.array),t;for(let e=0,n=r.count;e<n;e++)for(let i=0;i<r.itemSize;i++)t.setComponent(e,i,r.getComponent(e,i));return t}};var Ln=25.4,sM={mm:1,cm:10,m:1e3,\u00B5m:.001,um:.001,in:Ln,inch:Ln,inches:Ln,'"':Ln,"\u2033":Ln,ft:304.8,foot:304.8,feet:304.8,"'":304.8,"\u2032":304.8},zm=r=>r?sM[r.trim().toLowerCase()]??null:null,Hm=r=>Math.min(6,r+2);function Vm(r,t){let e=zm(t),n=r.trim().replace(/[−–]/g,"-").replace(/[×x](?=\s*[\d.(])/gi,"*").replace(/÷/g,"/");if(n=n.includes(".")?n.replace(/(\d),(?=\d{3}\b)/g,"$1"):n.replace(/(\d),(\d)/g,"$1.$2"),!n)return{ok:!1,error:"Enter a number."};let i=e===Ln?"":'(?=\\s*(?:inch(?:es)?\\b|in\\b|["\u2033]))';n=n.replace(new RegExp(`(?<![\\d.,/])(\\d+)(?:-|\\s+)(\\d+)\\/(\\d+)(?![\\d.])${i}`,"g"),"($1+$2/$3)");let s=[],o=/\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[+\-*/()]|[a-zµ]+|["″'′])/giy,a,l=0;for(;l<n.length&&(a=o.exec(n));)s.push(a[1]),l=o.lastIndex;if(n.slice(l).trim())return{ok:!1,error:`Cannot read \u201C${n.slice(l).trim()}\u201D.`};let c=0,h=!1,u=()=>s[c],d=p=>p!==void 0&&/^([a-zµ]+|["″'′])$/i.test(p),f=p=>{throw new Error(p)},g=()=>{let p=s[c++];if(p===void 0)return f("The calculation ends too early.");if(p==="-")return-g();if(p==="+")return g();if(p==="("){let _=m();return s[c++]!==")"&&f("A bracket is not closed."),_}let v=Number(p);return Number.isFinite(v)||f(`Cannot read \u201C${p}\u201D.`),v},x=()=>{let p=g();for(;;){let v=u();if(v==="*"||v==="/"){c++;let _=g();v==="/"&&_===0&&f("Division by zero."),p=v==="*"?p*_:p/_}else if(d(v)){c++;let _=zm(v);_===null&&f(`\u201C${v}\u201D is not a unit SOMA knows. Lengths: mm, cm, m, in, ft.`),e===null&&f(t?`This field is in ${t}, not a length.`:"This field has no unit, leave out the unit."),p=p*_/e,h=!0}else return p}},m=()=>{let p=x();for(;u()==="+"||u()==="-";)p=s[c++]==="+"?p+x():p-x();return p};try{let p=m();return c<s.length?{ok:!1,error:s[c]===")"?"A bracket is closed that was not opened.":`Cannot read \u201C${s.slice(c).join(" ")}\u201D.`}:Number.isFinite(p)?{ok:!0,value:p,units:h}:{ok:!1,error:"The result is not a number."}}catch(p){return{ok:!1,error:p instanceof Error?p.message:String(p)}}}var W1={mm:{unit:"in",k:1/Ln,digits:1},"mm\xB2":{unit:"in\xB2",k:1/Ln**2,digits:2},"mm\xB3":{unit:"in\xB3",k:1/Ln**3,digits:2},MPa:{unit:"psi",k:145.0377377,digits:-2},N:{unit:"lbf",k:.2248089431,digits:0}};var Gr=r=>r.split(",").map(t=>{let[e,n,i]=t.trim().split(" ");return{mod:e==="-"?"":e,button:n,action:i}}),ha=[{id:"soma",label:"SOMA",bindings:Gr("- left rotate, shift left pan, ctrl left pan, - right pan, shift right rotate, ctrl right rotate, - middle zoom, shift middle zoom, ctrl middle zoom")},{id:"solidworks",label:"SolidWorks",bindings:Gr("- middle rotate, ctrl middle pan, shift middle zoom")},{id:"fusion",label:"Fusion 360, Inventor",bindings:Gr("- middle pan, shift middle rotate")},{id:"onshape",label:"Onshape",bindings:Gr("- right rotate, ctrl right pan, - middle pan")},{id:"creo",label:"Creo, NX, Blender",bindings:Gr("- middle rotate, shift middle pan, ctrl middle zoom")},{id:"rhino",label:"Rhino",bindings:Gr("- right rotate, shift right pan, ctrl right zoom")}],rM=r=>ha.find(t=>t.id===r)??ha[0];function Gm(r,t,e){return rM(r).bindings.find(n=>n.button===t&&n.mod===e)?.action??null}var oM={cube:'<path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="M3.5 7.2 12 12l8.5-4.8M12 12v9.5"/>',logo:'<path d="M12 2.6 19.9 7.1 12 11.6 4.1 7.1z" fill="currentColor"/><path d="M12 2.6 19.9 7.1v9L12 20.6l-4.3-2.45-5.3 3.2 1.7-7.5V7.1z"/><path d="M4.1 7.1 12 11.6l7.9-4.5M12 11.6v9"/>',down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',key:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',tree:'<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="13" y="10.5" width="8" height="4.5" rx="1"/><rect x="13" y="17" width="8" height="4.5" rx="1"/><path d="M6.5 8v11.2H13M6.5 12.7H13"/>',okcirc:'<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.8 2.8L16.2 9.6"/>',xcirc:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',force:'<path d="M12 20.5V4.5M6.5 10 12 4.5l5.5 5.5"/>',more:'<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.5"/><path d="M20 3.5v5h-5"/>',export:'<path d="M12 15V4M7 9l5-5 5 5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',import:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',book:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',pkg:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',cog:'<path d="M21.42 10.17L21.42 13.83L18.89 14.11L18.36 15.38L19.96 17.37L17.37 19.96L15.38 18.36L14.11 18.89L13.83 21.42L10.17 21.42L9.89 18.89L8.62 18.36L6.63 19.96L4.04 17.37L5.64 15.38L5.11 14.11L2.58 13.83L2.58 10.17L5.11 9.89L5.64 8.62L4.04 6.63L6.63 4.04L8.62 5.64L9.89 5.11L10.17 2.58L13.83 2.58L14.11 5.11L15.38 5.64L17.37 4.04L19.96 6.63L18.36 8.62L18.89 9.89Z"/><circle cx="12" cy="12" r="3"/>',reset:'<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5"/><path d="M4 3.5v5h5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',ruler:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',section:'<path d="M5 9 12 5l7 4v8l-7 4-7-4z"/><path d="M2 13h20"/>',explode:'<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M4 4l3 3M20 4l-3 3M4 20l3-3M20 20l-3-3M4 8V4h4M16 4h4v4M4 16v4h4M20 16v4h-4"/>',flip:'<path d="M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',axes:'<path d="M6 18V4M6 18h14M6 18l7.5-7.5"/><path d="m3.5 6.5 2.5-2.5 2.5 2.5M17.5 15.5l2.5 2.5-2.5 2.5"/><circle cx="6" cy="18" r="1.4" fill="currentColor"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',send:'<path d="M5 12h14M13 6l6 6-6 6"/>',history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',term:'<path d="m5 8 4 4-4 4M12 16h7"/>',panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',sidel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',route:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',wrench:'<path d="M15 4.5a4.5 4.5 0 0 0-4.3 5.8L4 17a2.1 2.1 0 0 0 3 3l6.7-6.7A4.5 4.5 0 0 0 19.5 9l-2.8 2.8-3.2-.7-.7-3.2z"/>',compass:'<circle cx="12" cy="4.5" r="2"/><path d="m10.9 6.3-5.4 14.2M13.1 6.3l5.4 14.2M7.8 14.5h8.4"/>',target:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',alert:'<path d="M12 4 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',"f-py":'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/>',"f-text":'<path d="M5 6h14M5 10h14M5 14h14M5 18h9"/>',"f-table":'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10"/>',"f-data":'<path d="M9 4C7 4 6.5 5 6.5 7s0 3.5-2.5 5c2.5 1.5 2.5 3 2.5 5s.5 3 2.5 3M15 4c2 0 2.5 1 2.5 3s0 3.5 2.5 5c-2.5 1.5-2.5 3-2.5 5s-.5 3-2.5 3"/>',"f-cad":'<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',"f-mesh":'<path d="M12 3.5 21 19.5H3z"/><path d="M7.5 11.5h9M12 19.5l-4.5-8M12 19.5l4.5-8"/>',"f-draw":'<path d="M12 3 5.5 13.5 12 21l6.5-7.5z"/><circle cx="12" cy="13" r="2"/><path d="M12 3v8"/>',"f-image":'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',"f-pdf":'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9.5 18v-7H12a2 2 0 0 1 0 4H9.5"/>',"f-zip":'<rect x="3.5" y="4" width="17" height="5" rx="1"/><path d="M5 9v10.5h14V9M10 13h4"/>',"f-lock":'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',fileplus:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v6M9 14h6"/>',folderplus:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10.5v6M9 13.5h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>',arrowup:'<path d="M12 19V5M5 12l7-7 7 7"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',openext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',disk:'<path d="M3 14 6 5h12l3 9"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 17h.01M11 17h6"/>',spin:'<path d="M12 3a9 9 0 1 1-9 9"/>',play:'<path d="M7 5v14l11-7z"/>',pause:'<path d="M8 5v14M16 5v14"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.3a8 8 0 0 1 0 11.4"/>',volumelow:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',anim:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',drawing:'<rect x="2.5" y="4.5" width="19" height="15" rx="1"/><path d="M13 19.5v-4.5h8.5"/><rect x="5.5" y="8" width="5" height="4.5"/><path d="M13.5 10.2h4.5"/>',gauge:'<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 14 4.5-5"/><circle cx="12" cy="14" r="1.2"/>',stepback:'<path d="M18 6v12l-8-6zM6 6v12"/>',stepfwd:'<path d="M6 6v12l8-6zM18 6v12"/>',loop:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',"f-video":'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',pointer:'<path d="M6 3v16l4.2-4.1 2.9 6.2 2.6-1.2-2.9-6.1H18.5z"/>',ghost:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".45"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',arrow:'<path d="M5 19 19 5M9 5h10v10"/>',line:'<path d="M5 19 19 5"/>',grid:'<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>',square:'<rect x="4" y="4" width="16" height="16" rx="1.5"/>',circle:'<circle cx="12" cy="12" r="8"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',pages:'<rect x="6" y="2.5" width="12" height="8" rx="1"/><rect x="6" y="13.5" width="12" height="8" rx="1"/>',page1:'<rect x="5.5" y="3" width="13" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',thumbs:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.3 8h1.4M5.3 12h1.4M5.3 16h1.4"/>',fitw:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 12h10M9.5 9.5 7 12l2.5 2.5M14.5 9.5 17 12l-2.5 2.5"/>',fitp:'<rect x="3" y="3" width="18" height="18" rx="1.5"/><rect x="7.5" y="6" width="9" height="12" rx="1"/>',sparkle:'<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7z"/>',clip:'<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',chatplus:'<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v5M9.5 10.5h5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',wifioff:'<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.5-1.8M2 9.5a15 15 0 0 1 4.5-2.8M22 9.5A15 15 0 0 0 12 5.5c-.7 0-1.4 0-2 .1"/><path d="M12 20h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',apikey:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14.5 8.5l2 2"/>',download:'<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'};function je(r,t=16,e=1.8){let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("width",String(t)),n.setAttribute("height",String(t)),n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("fill","none"),n.setAttribute("stroke","currentColor"),n.setAttribute("stroke-width",String(e)),n.setAttribute("stroke-linecap","round"),n.setAttribute("stroke-linejoin","round"),n.setAttribute("aria-hidden","true"),n.classList.add("ic"),n.innerHTML=oM[r]??"",n}function Wm(r=document){r.querySelectorAll("i[data-icon]").forEach(t=>{t.replaceWith(je(t.dataset.icon,Number(t.dataset.size??16),Number(t.dataset.stroke??1.8)))})}var ut=r=>document.getElementById(r);function zt(r,t={},...e){let n=Object.assign(document.createElement(r),t);for(let i of e)i&&n.append(i);return n}var Xm;function _c(r,t="ok"){let e=ut("toast");e.replaceChildren(zt("span",{className:"ti"},je(t==="error"?"alert":t==="info"?"info":"check",16,2.1)),zt("span",{},r)),e.className=t,e.hidden=!1,clearTimeout(Xm),Xm=setTimeout(()=>{e.hidden=!0},t==="error"?12e3:6e3)}function qm(r,t=!1){let e=new Date(r),n=new Date,i=e.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});if(e.toDateString()===n.toDateString())return t?`today ${i}`:i;let s=new Date(n);return s.setDate(n.getDate()-1),e.toDateString()===s.toDateString()?`yesterday ${i}`:`${e.toLocaleDateString("en-GB",{day:"numeric",month:"short"})} ${i}`}var id=class{cur=null;constructor(){document.addEventListener("pointerdown",t=>{let e=this.cur;e&&!e.menu.contains(t.target)&&!e.anchor?.contains(t.target)&&this.close()},!0),document.addEventListener("keydown",t=>{t.key==="Escape"&&this.cur&&(t.stopPropagation(),this.close())},!0),document.addEventListener("click",t=>{let e=t.target.closest?.(".menu .mi");e&&!e.classList.contains("keep")&&this.cur?.menu.contains(e)&&this.close()}),window.addEventListener("resize",()=>this.close()),window.addEventListener("blur",()=>this.close())}isOpen(t){return this.cur?.menu===t}toggle(t,e,n="left",i){if(this.isOpen(t)){this.close();return}let s=e.getBoundingClientRect();n==="beside"?this.show(t,s.left-8,s.top,e,"right",i):this.show(t,n==="left"?s.left:s.right,s.bottom+6,e,n,i)}at(t,e,n,i){this.show(t,e,n,null,"left",i)}close(){let t=this.cur;t&&(this.cur=null,t.menu.hidden=!0,t.anchor?.setAttribute("aria-expanded","false"),t.onClose?.())}show(t,e,n,i,s,o){this.close(),t.hidden=!1,t.style.left="0px",t.style.top="0px";let a=t.offsetWidth,l=t.offsetHeight,c=s==="left"?e:e-a;c=Math.max(8,Math.min(c,innerWidth-a-8));let h=n;h+l>innerHeight-8&&(h=Math.max(8,(i?i.getBoundingClientRect().top-6:n)-l)),t.style.left=`${c}px`,t.style.top=`${h}px`,i?.setAttribute("aria-expanded","true"),this.cur={menu:t,anchor:i,onClose:o}}},fs=new id;var Z1=Promise.resolve();var aM=200,bc=class{owner=0;cancel=null;timer;t0=0;tick;root=ut("viewer-busy");title=ut("viewer-busy-title");sub=ut("viewer-busy-detail");time=ut("viewer-busy-time");bar=ut("viewer-busy-bar");fill=ut("viewer-busy-fill");constructor(){ut("btn-busy-cancel").addEventListener("click",()=>this.abort()),window.addEventListener("keydown",t=>{this.root.hidden||t.key!=="Escape"||t.defaultPrevented||t.target?.closest?.("#terminals, #code-view, input, textarea, .menu")||(t.preventDefault(),this.abort())},!0)}show(t,e){let n=++this.owner;this.cancel=e,this.title.textContent=t,this.sub.textContent="",this.time.textContent="",this.setProgress(null),clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0,this.t0=performance.now(),this.timer=setTimeout(()=>{n===this.owner&&(this.root.hidden=!1,this.tick=setInterval(()=>{this.time.textContent=`${Math.round((performance.now()-this.t0)/1e3)} s`},1e3))},aM);let i=()=>n===this.owner;return{progress:s=>{i()&&this.setProgress(s)},detail:s=>{i()&&(this.sub.textContent=s)},close:()=>{i()&&this.hide()}}}get visible(){return!this.root.hidden}state(){if(!this.cancel)return null;let t=this.fill.style.width;return{title:this.title.textContent??"",detail:this.sub.textContent??"",progress:this.bar.classList.contains("indet")?null:parseFloat(t)/100}}setProgress(t){this.bar.classList.toggle("indet",t===null),this.fill.style.width=t===null?"":`${Math.round(Math.min(1,Math.max(0,t))*100)}%`}abort(){let t=this.cancel;this.hide(),t?.()}hide(){this.owner++,this.cancel=null,clearTimeout(this.timer),clearInterval(this.tick),this.root.hidden=!0}};var Ym=.05,Wr=.5,lM=3,Km=450,cM=700,hM=[.25,.5,1,2],uM=.001,dM=.1,fM=.004,pM=.5,mM=600,gM=.9,xM={x:[1,0,0],y:[0,1,0],z:[0,0,1]},sd={x:0,y:1,z:2},ua=(r,t)=>r.map((e,n)=>e+t[n]),Jm=(r,t)=>r.map((e,n)=>e-t[n]),Wi=(r,t)=>r.map(e=>e*t),zn=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2],$m=r=>r.min.map((t,e)=>(t+r.max[e])/2),Mc=r=>(r.max[0]-r.min[0])*(r.max[1]-r.min[1])*(r.max[2]-r.min[2]);function wc(r){if(!r.length)return 1;let t=[0,1,2].map(n=>Math.min(...r.map(i=>i.min[n]))),e=[0,1,2].map(n=>Math.max(...r.map(i=>i.max[n])));return Math.max(Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),1e-6)}var Ec=(r,t,e,n)=>Math.min(t,n)-Math.max(r,e);function yM(r){let t=r.filter(a=>a.role!=="reference"),e=a=>{let l=null;for(let c of["z","x","y"])a[sd[c]]>0&&(!l||a[sd[c]]>a[sd[l]])&&(l=c);return l},n=[0,0,0];for(let a of t){if(!a.axis)continue;let l=[0,1,2].reduce((c,h)=>Math.abs(a.axis[h])>Math.abs(a.axis[c])?h:c,0);Math.abs(a.axis[l])>gM&&n[l]++}let i=e(n);if(i)return i;if(t.length<2)return"z";let s=wc(t)*.001,o=[0,0,0];for(let a=0;a<t.length;a++)for(let l=a+1;l<t.length;l++){let c=t[a],h=t[l];for(let u=0;u<3;u++){let[d,f]=[0,1,2].filter(m=>m!==u),g=Ec(c.min[d],c.max[d],h.min[d],h.max[d]),x=Ec(c.min[f],c.max[f],h.min[f],h.max[f]);g<=s||x<=s||(Math.abs(c.max[u]-h.min[u])<=s||Math.abs(h.max[u]-c.min[u])<=s)&&(o[u]+=g*x)}}return e(o)??"z"}var vM=12,_M=6;function bM(r){let t=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e=s=>t.some(o=>Math.abs(zn(o,s))>.9995),n=s=>{t.push(s,Wi(s,-1))};for(let s of r)s.axis&&!e(s.axis)&&n(s.axis);let i=[];for(let s of r)if(!s.axis)for(let o of s.dirs){if(e(o))continue;let a=i.find(l=>Math.abs(zn(l.d,o))>.9995);a?a.n++:i.push({d:o,n:1})}for(let s of i.sort((o,a)=>a.n-o.n).slice(0,vM))n(s.d);return{dirs:t,opp:t.map(s=>t.findIndex(o=>zn(o,s)<-.9995))}}function MM(r,t){let e=0,n=new Map,i=new Map,s=[],o=new Set,a=[],l=c=>{n.set(c,e),i.set(c,e),e++,s.push(c),o.add(c);for(let h of t(c))n.has(h)?o.has(h)&&i.set(c,Math.min(i.get(c),n.get(h))):(l(h),i.set(c,Math.min(i.get(c),i.get(h))));if(i.get(c)===n.get(c)){let h=[],u;do u=s.pop(),o.delete(u),h.push(u);while(u!==c);a.push(h)}};for(let c of r)n.has(c)||l(c);return a}var jm=r=>({min:[0,1,2].map(t=>Math.min(...r.map(e=>e.min[t]))),max:[0,1,2].map(t=>Math.max(...r.map(e=>e.max[t])))}),rd=(r,t)=>{for(let e=0;e<r.length;e++)if(r[e]!==t[e])return r[e]>t[e];return!1};function wM(r,t,e,n,i){let s=r.filter(o=>o.role!=="reference");return Qm(s.map(o=>o.id),{byId:new Map(s.map(o=>[o.id,o])),dirs:t,opp:e,block:n,prefer:i,units:0})}function Qm(r,t){let{byId:e,dirs:n,opp:i,block:s,prefer:o}=t,a=new Map;if(!r.length)return{base:null,steps:a,dirs:n};let l=r.map(y=>e.get(y)),c=l.filter(y=>!y.axis),h=(c.length?c:l).reduce((y,b)=>Mc(b)>Mc(y)?b:y).id,u=new Set(r),d=(y,b)=>s.some(E=>(E.get(y)?.get(b)?.inside??0)>0),f=(y,b)=>{let E=e.get(y).axis,S=!!E&&zn(n[b],E)>.999;return[...s[b].get(y)?.keys()??[]].filter(R=>u.has(R)&&!(S&&d(y,R)))},g=(y,b)=>y.some(E=>[...s[b].get(E)??[]].some(([S,R])=>u.has(S)&&!y.includes(S)&&R.touch>0)),x=$m(e.get(h)),m=(y,b)=>b<_M||y.some(E=>{let S=e.get(E);return(S.axis?[S.axis]:S.dirs).some(R=>Math.abs(zn(R,n[b]))>.9995)}),p=(y,b)=>{let E=n[b],S=y.length===1?e.get(y[0]):null;return[S?.axis&&zn(E,S.axis)>.999?1:0,g(y,i[b])?1:0,Math.abs(zn(E,o))>.999?1:0,zn(E,Jm($m(jm(y.map(R=>e.get(R)))),x))]},v=0;for(;u.size>1;){let y=[];for(let E of u){if(E===h)continue;let S=-1;for(let R=0;R<n.length;R++)m([E],R)&&!f(E,R).length&&(S<0||rd(p([E],R),p([E],S)))&&(S=R);S>=0&&y.push({members:[E],dir:S})}if(!y.length){let E=null,S=[];for(let R=0;R<n.length;R++)for(let M of MM([...u],w=>f(w,R))){if(M.length<2||M.includes(h)||!m(M,R))continue;let w=new Set(M);if(!M.every(I=>f(I,R).every(D=>w.has(D))))continue;let P=[-M.length,...p(M,R),-Mc(jm(M.map(I=>e.get(I))))];(!E||rd(P,S))&&(E={members:M,dir:R},S=P)}E&&(y=[E])}let b=!1;if(!y.length){let E=null,S=[];for(let R of u)if(R!==h)for(let M=0;M<n.length;M++){if(!m([R],M))continue;let w=[-f(R,M).length,...p([R],M),-Mc(e.get(R))];(!E||rd(w,S))&&(E={members:[R],dir:M},S=w)}y=[E],b=!0}for(let E of y){let S=E.members.length===1?E.members[0]:`#${++t.units}`;a.set(S,{id:S,members:E.members,dir:E.dir,parent:h,level:v,forced:b})}for(let E of y)for(let S of E.members)u.delete(S);v++}let _=new Map([[h,h]]);for(let[y,b]of a)for(let E of b.members)_.set(E,y);for(let y of a.values()){let b=n[y.dir],E=new Map;for(let R of y.members)for(let M=0;M<n.length;M++)for(let[w,P]of s[M].get(R)??[]){let I=_.get(w);if(!I||I===y.id)continue;let D=a.get(I);if(I!==h&&!(D&&D.level>y.level&&zn(n[D.dir],b)>-.1))continue;let U=E.get(I)??{sides:new Set,touch:0,dist:1/0};P.touch>0&&(U.sides.add(M),U.touch+=P.touch),M===i[y.dir]&&(U.dist=Math.min(U.dist,P.dist)),E.set(I,U)}let S=[...E].filter(([R,M])=>{if(!(M.touch>0||M.dist<1/0))return!1;let w=a.get(R);return R===h||w&&zn(n[w.dir],b)>.99||M.sides.size>=3}).sort((R,M)=>M[1].sides.size-R[1].sides.size||M[1].touch-R[1].touch||R[1].dist-M[1].dist)[0];S&&(y.parent=S[0])}for(let y of a.values())y.members.length>1&&(y.sub=Qm(y.members,t));return{base:h,steps:a,dirs:n}}function Zm(r,t,e){let n=new Map(r.map(m=>[m.id,m])),i=wc(r)*.001,s=m=>[0,1,2,3,4,5,6,7].map(p=>[p&1?m.max[0]:m.min[0],p&2?m.max[1]:m.min[1],p&4?m.max[2]:m.min[2]]),o=(m,p)=>{let v=s(m).map(_=>zn(_,p));return[Math.min(...v),Math.max(...v)]},a=m=>{let p=Math.abs(m[0])<.9?[1,0,0]:[0,1,0],v=Jm(p,Wi(m,zn(p,m))),_=Wi(v,1/Math.hypot(v[0],v[1],v[2]));return[_,[m[1]*_[2]-m[2]*_[1],m[2]*_[0]-m[0]*_[2],m[0]*_[1]-m[1]*_[0]]]},l=(m,p,v)=>a(v).every(_=>{let[y,b]=o(m,_),[E,S]=o(p,_);return Ec(y,b,E,S)>i}),c=(m,p)=>({min:ua(m.min,p),max:ua(m.max,p)}),h=(m,p)=>({min:m.min.map((v,_)=>Math.min(v,p.min[_])),max:m.max.map((v,_)=>Math.max(v,p.max[_]))}),u=(m,p)=>[0,1,2].every(v=>Ec(m.min[v],m.max[v],p.min[v],p.max[v])>i),d=m=>{let p=n.get(m);return{off:new Map([[m,[0,0,0]]]),legs:new Map,box:{min:p.min,max:p.max}}},f=new Map,g=m=>{let p=new Map,v=new Map;if(!m.base)return{off:p,legs:v,box:{min:[0,0,0],max:[0,0,0]}};let _=new Map([[m.base,d(m.base)]]);for(let[M,w]of m.steps)_.set(M,w.sub?g(w.sub):d(M));let y=new Map;for(let M of m.steps.values())y.set(M.parent,[...y.get(M.parent)??[],M]);let b=new Map,E=M=>{let w=_.get(M).box,P=w,I=[{box:w,dir:-1}];for(let D of[...y.get(M)??[]].sort((U,k)=>k.level-U.level)){let U=m.dirs[D.dir],k=E(D.id),H=o(k,U)[0],$=-1/0;for(let K of I)(K.dir<0||K.dir===D.dir)&&l(k,K.box,U)&&($=Math.max($,o(K.box,U)[1]-H+e));$=$===-1/0?e:Math.max($,e/2);for(let K=0;K<I.length;K++){let J=I.find(rt=>rt.dir>=0&&rt.dir!==D.dir&&u(c(k,Wi(U,$)),rt.box)&&l(k,rt.box,U));if(!J)break;$=Math.max($,o(J.box,U)[1]-H+e)}b.set(D.id,Wi(U,$));let G=c(k,Wi(U,$));I.push({box:G,dir:D.dir}),P=h(P,G)}return P},S=E(m.base);for(let[M,w]of b)f.set(M,w);let R=(M,w)=>{let P=_.get(M);for(let[U,k]of P.off)p.set(U,ua(w,k));for(let[U,k]of P.legs)v.set(U,k);let I=b.get(M),D=m.steps.get(M);I&&D&&v.set(D.sub?.base??M,I);for(let U of y.get(M)??[])R(U.id,ua(w,b.get(U.id)))};return R(m.base,[0,0,0]),{off:p,legs:v,box:S}},x=g(t);return{offsets:x.off,legs:x.legs,rel:f}}function EM(r){let t=[],e=n=>{let i=new Map;for(let s of n.steps.values())i.set(s.level,[...i.get(s.level)??[],s]);for(let s of[...i.keys()].sort((o,a)=>o-a)){let o=i.get(s);t.push(o.map(a=>a.id));for(let a of o)a.sub&&e(a.sub)}};return e(r),t}function SM(r){let t=new Map,e=(n,i)=>{if(!n.base)return;let s=o=>{let a=n.steps.get(o);return a?[o,...s(a.parent)]:[]};t.set(n.base,i);for(let[o,a]of n.steps){let l=[...s(o),...i];a.sub?e(a.sub,l):t.set(o,l)}};return e(r,[]),t}var Sc=class{constructor(t,e){this.deps=e;let n=i=>{let s=t.card.querySelector(`#${i}`);if(!s)throw new Error(`Exploded view card: #${i} is missing in index.html`);return s};this.ui={...t,assemble:t.assemble??n("btn-explode-assemble"),speed:t.speed??n("explode-speed"),names:t.names??n("explode-names")},t.button.addEventListener("click",()=>this.setActive(!this.active)),t.close.addEventListener("click",()=>this.setActive(!1)),t.range.addEventListener("input",()=>{this.amount=Math.min(1,Math.max(0,Number(t.range.value)/100)),this.stopAnim(),this.stepPos=null,this.show(this.amount),this.render()}),t.range.addEventListener("change",()=>this.deps.settled()),t.trails.addEventListener("click",()=>{this.trails=!this.trails,this.deps.viewer.setTrails(this.trails),this.render()}),t.fit.addEventListener("click",()=>this.deps.viewer.setView("fit")),t.next.addEventListener("click",()=>this.stepBy(1)),t.back.addEventListener("click",()=>this.stepBy(-1)),t.play.addEventListener("click",()=>this.togglePlay(1)),this.ui.assemble.addEventListener("click",()=>this.togglePlay(-1)),this.ui.speed.addEventListener("change",()=>this.setSpeed(Number(this.ui.speed.value))),t.send.addEventListener("click",()=>{let i=this.orderText();i&&this.deps.insert(i)}),this.deps.viewer.setTrails(this.trails),this.render()}active=!1;amount=Wr;shown=0;axis="z";analysis=null;plan=null;near={offsets:new Map,legs:new Map,rel:new Map};far={offsets:new Map,legs:new Map,rel:new Map};order=[];index=new Map;chain=new Map;stepPos=null;playing=!1;playDir=1;speed=1;moving=0;forced=0;refs=0;trails=!0;anim=null;loading=null;ui;get isActive(){return this.active}setActive(t,e=!0){if(t!==this.active){if(this.active=t,this.ui.button.setAttribute("aria-pressed",String(t)),this.ui.viewerEl.classList.toggle("exploding",t),this.stepPos=null,t){if(this.deps.beforeOn(),!this.analysis){this.ui.card.hidden=!0,this.prepare(()=>{this.compute(),this.ui.card.hidden=!1,this.goTo(!0,e)});return}this.compute()}else this.cancelLoad();this.ui.card.hidden=!t}this.loading||this.goTo(t,e)}goTo(t,e){let n=t?this.amount:0;e?this.moveTo(n):(this.anim||this.shown!==n)&&(this.stopAnim(),this.show(n),this.deps.settled()),this.render()}refresh(){if(this.analysis=null,this.cancelLoad(),!this.active){this.shown>0&&(this.stopAnim(),this.show(0)),this.plan=null;return}this.anim?.goal&&this.stopAnim(),this.prepare(()=>{this.compute(),this.shown>0&&this.show(this.shown),this.render(),this.deps.settled()})}async prepare(t){this.cancelLoad();let e=new AbortController;this.loading=e;let{viewer:n}=this.deps,i=this.deps.busy.show("Preparing the exploded view",()=>this.setActive(!1,!1));try{this.shown>0&&n.setOffsets(null);let s=n.explodeParts().filter(u=>u.role!=="reference"),o=wc(s),a=performance.now(),{dirs:l,opp:c}=bM(s);i.detail(`${s.length} ${s.length===1?"part":"parts"}: what blocks what?`);let h=await n.explodeRays(s.map(u=>u.id),l,c,{eps:Math.max(dM,uM*o),touch:Math.max(pM,fM*o),samples:mM},{signal:e.signal,progress:u=>i.progress(u)});if(!h||this.loading!==e)return;this.analysis={dirs:l,opp:c,block:h,ms:performance.now()-a},this.loading=null,t()}finally{this.loading===e&&(this.loading=null),i.close()}}cancelLoad(){this.loading?.abort(),this.loading=null}agentText(){if(!this.active||this.shown<=0||!this.moving)return null;let t=this.stepPos===null?"":`, step ${this.shownStep()} of ${this.order.length} of the disassembly`;return`exploded view (${Math.round(this.shown*100)} %${t}): the parts are only pulled apart for display, their position in the picture is not the assembled position`}compute(){let{viewer:t}=this.deps;if(!this.analysis)return;this.anim?.goal&&this.stopAnim(),this.shown>0&&t.setOffsets(null);let e=t.explodeParts(),n=e.filter(c=>c.role!=="reference"),i=wc(n);this.axis=yM(e);let{dirs:s,opp:o,block:a}=this.analysis;this.plan=wM(n,s,o,a,xM[this.axis]),this.near=Zm(n,this.plan,Ym*i),this.far=Zm(n,this.plan,Ym*lM*i),this.order=EM(this.plan),this.index=new Map(this.order.flatMap((c,h)=>c.map(u=>[u,h]))),this.chain=SM(this.plan),this.stepPos=null,this.refs=e.length-n.length;let l=c=>[...c.steps.values()].reduce((h,u)=>h+(u.forced?u.members.length:0)+(u.sub?l(u.sub):0),0);this.forced=l(this.plan),this.moving=[...this.near.offsets.values()].filter(c=>Math.hypot(c[0],c[1],c[2])>1e-6).length}show(t){if(this.shown=t,t<=0){this.deps.viewer.setOffsets(null);return}let e=(t-Wr)/(1-Wr),n=(c,h)=>{let u=new Map;for(let[d,f]of c){let g=h.get(d)??f;u.set(d,t<=Wr?Wi(f,t/Wr):f.map((x,m)=>x+(g[m]-x)*e))}return u};if(this.stepPos===null){this.deps.viewer.setOffsets(n(this.near.offsets,this.far.offsets),n(this.near.legs,this.far.legs));return}let i=n(this.near.rel,this.far.rel),s=this.stepPos,o=c=>{let h=Math.min(1,Math.max(0,s-(this.index.get(c)??0)));return h<.5?2*h*h:1-(-2*h+2)**2/2},a=new Map,l=new Map;for(let[c,h]of this.chain){let u=[0,0,0];for(let d of h)u=ua(u,Wi(i.get(d)??[0,0,0],o(d)));a.set(c,u),h.length&&l.set(c,Wi(i.get(h[0])??[0,0,0],o(h[0])))}this.deps.viewer.setOffsets(a,l)}shownStep(){let t=this.order.length;return this.stepPos===null?this.amount>0?t:0:Math.min(t,Math.max(0,Math.ceil(this.stepPos-1e-6)))}enterSteps(){this.stepPos===null&&(this.stepPos=this.amount>0?this.order.length:0),this.amount<=0&&(this.amount=Wr),this.show(this.amount)}stepBy(t){if(!this.active||!this.order.length)return;this.stopAnim(),this.enterSteps();let e=this.order.length,n=this.stepPos;this.stepTo(t>0?Math.min(e,Math.floor(n+1e-6)+1):Math.max(0,Math.ceil(n-1e-6)-1))}togglePlay(t){if(!this.active||!this.order.length)return;let e=this.order.length;if(this.playing&&this.playDir===t){this.stopAnim();let i=this.stepPos??0;this.stepTo(t>0?Math.ceil(i-1e-6):Math.floor(i+1e-6));return}this.stopAnim(),this.enterSteps();let n=t>0?e:0;Math.abs(this.stepPos-n)<1e-6&&(this.stepPos=e-n,this.show(this.amount)),this.playDir=t,this.stepTo(n,!0)}setSpeed(t){this.speed=hM.includes(t)?t:1;let e=this.anim?.goal;e?this.stepTo(e.target,e.play):this.render()}stepTo(t,e=!1){this.stopAnim();let n=this.stepPos??0,i=Math.abs(t-n)*cM/this.speed;if(i<1){this.stepPos=t,this.show(this.amount),this.render();return}let s=performance.now(),o=()=>n+(t-n)*Math.min(1,(performance.now()-s)/i),a=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(a),clearTimeout(d),this.stepPos!==null&&(this.stepPos=o()),this.anim===f&&(this.anim=null),this.playing=!1)},h=()=>{l||(c(),this.stepPos=t,this.show(this.amount),this.render(),this.deps.settled())},u=()=>{if(!l){if(performance.now()-s>=i){h();return}this.stepPos=o(),this.show(this.amount),this.render(),a=requestAnimationFrame(u)}},d=setTimeout(h,i+60),f={stop:c,goal:{target:t,play:e}};this.anim=f,this.playing=e,this.render(),a=requestAnimationFrame(u)}label(t,e){let n=s=>{for(let o of s?.steps.values()??[]){if(o.id===t)return o;let a=n(o.sub);if(a)return a}},i=n(this.plan??void 0);return i&&i.members.length>1?i.members.map(s=>e.get(s)??s).join(" + "):e.get(t)??t}orderText(){let t=this.plan;if(!t?.base||!this.order.length)return null;let e=new Map(this.deps.viewer.partList().map(l=>[l.id,l.name])),n=l=>`"${e.get(l)??l}"`,i=new Map,s=l=>{for(let c of l.steps.values())i.set(c.id,{st:c,pl:l}),c.sub&&s(c.sub)};s(t);let o=l=>{let c=l.findIndex(h=>Math.abs(h)>.999);return c>=0?`${l[c]>0?"+":"-"}${"XYZ"[c]}`:`(${l.map(h=>+h.toFixed(3)).join(", ")})`},a=this.order.map((l,c)=>`${c+1}. ${l.map(h=>{let{st:u,pl:d}=i.get(h);return`${u.members.length>1?`assembly of ${u.members.map(n).join(", ")}`:n(h)} towards ${o(d.dirs[u.dir])}${u.forced?" (stuck)":""}`}).join("; ")}`);return`Disassembly order from the exploded view (ray test on the mesh, not guaranteed; read backwards to assemble). Stays in place: ${n(t.base)}.
${a.join(`
`)}
`}moveTo(t){this.stopAnim();let e=this.shown;if(Math.abs(t-e)<1e-9){this.show(t);return}let n=performance.now(),i=0,s=!1,o=()=>{s=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{s||(o(),this.show(t),this.deps.settled())},l=()=>{if(s)return;let u=Math.min(1,(performance.now()-n)/Km);if(u>=1){a();return}this.show(e+(t-e)*(u<.5?2*u*u:1-(-2*u+2)**2/2)),i=requestAnimationFrame(l)},c=setTimeout(a,Km+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}stopAnim(){this.anim?.stop(),this.playing=!1}render(){let{ui:t}=this,e=Math.round(this.amount*100);t.range.min="0",t.range.max="100",t.range.step="1",t.range.value=String(e),t.value.textContent=`${e} %`,t.trails.setAttribute("aria-pressed",String(this.trails));let n=this.order.length,i=(c,h,u,d)=>{c.replaceChildren(je(h?"pause":"play",15)),c.classList.toggle("on",h),c.setAttribute("aria-label",h?"Pause":u),c.title=h?"Pause (the current step still finishes)":d};i(t.play,this.playing&&this.playDir>0,"Play disassembly","Play the disassembly step by step"),i(t.assemble,this.playing&&this.playDir<0,"Play assembly","Play the assembly step by step");let s=this.stepPos??this.shownStep();t.back.disabled=!n||s<=1e-6,t.next.disabled=!n||s>=n-1e-6,t.play.disabled=t.assemble.disabled=t.speed.disabled=t.send.disabled=!n,t.speed.value!==String(this.speed)&&(t.speed.value=String(this.speed));let o=this.shownStep();t.step.textContent=n?`Step ${o} of ${n}`:"";let a="";if(n)if(o===0)a="Assembled";else if(this.stepPos===null)a="All steps at once";else{let c=new Map(this.deps.viewer.partList().map(h=>[h.id,h.name]));a=this.order[o-1].map(h=>this.label(h,c)).join(", ")}if(t.names.textContent=a,t.names.title=a,t.names.hidden=!a,t.step.title=a?`${t.step.textContent}: ${a}`:t.step.textContent,!this.active)return;let l=[];this.plan?.base?this.moving||l.push("Only one part, nothing moves apart."):l.push("No parts to pull apart."),this.forced&&l.push(`${this.forced===1?"One part is":`${this.forced} parts are`} stuck (jammed or enclosed) and ${this.forced===1?"moves":"move"} through others.`),this.refs&&this.plan?.base&&l.push("Reference parts stay in place."),t.hint.textContent=l.join(" "),t.hint.hidden=!l.length,t.hint.classList.toggle("warn",this.forced>0),t.viewerEl.style.setProperty("--excard-h",`${t.card.offsetHeight}px`)}state(){let t=(i,s=null,o={})=>{for(let[a,l]of i.steps)o[a]={members:l.members,dir:i.dirs[l.dir].map(c=>+c.toFixed(4)),parent:l.parent,level:l.level,forced:l.forced,unit:s,base:l.sub?.base??null},l.sub&&t(l.sub,a,o);return o},e=i=>Object.fromEntries([...i].map(([s,o])=>[s,o.map(a=>+a.toFixed(4))])),n=this.plan;return{active:this.active,amount:this.amount,shown:this.shown,trails:this.trails,axis:this.axis,moving:this.moving,forced:this.forced,animating:!!this.anim||!!this.loading,loading:!!this.loading,analysisMs:this.analysis?Math.round(this.analysis.ms):null,base:n?.base??null,steps:n?t(n):{},spreads:e(this.near.offsets),far:e(this.far.offsets),order:this.order,stepPos:this.stepPos,playing:this.playing,chains:Object.fromEntries(this.chain),orderText:this.orderText(),direction:this.playing?this.playDir>0?"apart":"together":null,speed:this.speed,shownStep:this.order.length?this.shownStep():null,hint:this.ui.hint.hidden?null:this.ui.hint.textContent,text:this.ui.card.innerText,agent:this.agentText()}}};var TM=3,Xs=19,Xr=[5,3],mi=6,AM=24,RM=9,CM=6,qr=20,tg=5,PM=8,Yr=r=>getComputedStyle(document.documentElement).getPropertyValue(r).trim(),da=r=>structuredClone(r),Kr=(r,t,e)=>[t*Math.cos(r)-e*Math.sin(r),t*Math.sin(r)+e*Math.cos(r)],ps=(r,t)=>Math.hypot(r[0]-t[0],r[1]-t[1]),Tc=class{constructor(t,e=()=>{}){this.ui=t;this.closed=e;this.color=Yr("--mk-orange")||"#f29a38",t.tools.querySelectorAll("[data-tool]").forEach(n=>n.addEventListener("click",()=>this.setTool(n.dataset.tool))),t.colorBtn.addEventListener("click",()=>fs.toggle(t.palette,t.colorBtn)),t.palette.querySelectorAll("[data-color]").forEach(n=>n.addEventListener("click",()=>{this.setColor(Yr(`--mk-${n.dataset.color}`)||this.color,n.dataset.color),fs.close()})),t.custom.addEventListener("change",()=>this.setColor(t.custom.value,null)),t.undo.addEventListener("click",()=>this.undo()),t.del.addEventListener("click",()=>this.removeSelected()),t.blank.addEventListener("click",()=>{this.blankBg=!this.blankBg||!this.bg,this.renderUi(),this.draw()}),t.grid.addEventListener("click",()=>{this.grid=!this.grid,this.renderUi(),this.draw()}),this.installPointer(),t.text.addEventListener("keydown",n=>{n.key==="Enter"?(n.preventDefault(),this.commitText()):n.key==="Escape"&&(n.preventDefault(),n.stopPropagation(),this.cancelText())}),window.addEventListener("keydown",n=>{if(!this.active||n.target===t.text||n.target?.closest?.("#terminals"))return;let i=n.key.length===1?n.key.toLowerCase():n.key;i==="Escape"?(n.preventDefault(),this.escape()):n.ctrlKey&&!n.altKey&&(i==="y"||i==="z"&&n.shiftKey)?(n.preventDefault(),this.redo()):n.ctrlKey&&!n.altKey&&i==="z"?(n.preventDefault(),this.undo()):(i==="Delete"||i==="Backspace")&&this.selected!=null?(n.preventDefault(),this.removeSelected()):i.startsWith("Arrow")&&this.selected!=null&&!n.ctrlKey&&!n.altKey?(n.preventDefault(),this.nudge(i,n.shiftKey?10:1)):n.ctrlKey&&!n.altKey&&i==="0"&&(n.preventDefault(),this.fit())}),new ResizeObserver(()=>{this.active&&this.layout()}).observe(t.layer)}shapes=[];history=[];future=[];nextId=1;selected=null;drag=null;tool="pen";color;colorName="orange";bg=null;blankBg=!1;grid=!1;scale=1;size=[0,0];zoom=1;pan=[0,0];k=1;off=[0,0];panning=null;takenAt=Date.now();sourceFile=null;editing=null;escUntil=0;lastPress=null;input=null;get active(){return!this.ui.layer.hidden}get drawn(){return this.shapes.length>0||!!this.editing&&!!this.ui.text.value.trim()}get source(){return this.blankBg?null:this.sourceFile}open(t,e=null){let n=this.ui.viewer.clientWidth,i=this.ui.viewer.clientHeight;this.bg=t&&t.width&&t.height?t:null,this.scale=this.bg?this.bg.width/n:window.devicePixelRatio||1,this.size=[n,i],this.reset(),this.blankBg=!this.bg,this.takenAt=Date.now(),this.sourceFile=this.bg?e:null;let s=this.ui.canvas;s.width=this.bg?this.bg.width:Math.round(n*this.scale),s.height=this.bg?this.bg.height:Math.round(i*this.scale),this.zoom=1,this.pan=[0,0],this.ui.layer.hidden=!1,this.layout(),this.ui.viewer.classList.add("marking"),this.ui.blank.disabled=!this.bg,this.renderUi(),this.draw()}close(){fs.isOpen(this.ui.palette)&&fs.close();let t=!this.ui.layer.hidden;this.reset(),this.bg=null,this.ui.layer.hidden=!0,this.ui.viewer.classList.remove("marking"),this.ui.canvas.width=0,this.ui.canvas.height=0,t&&this.closed()}reset(){this.shapes=[],this.history=[],this.future=[],this.selected=null,this.drag=null,this.editing=null,this.lastPress=null,this.escUntil=0,this.panning=null,this.input=null,this.ui.text.hidden=!0}layout(){let t=this.ui.layer.clientWidth,e=this.ui.layer.clientHeight,[n,i]=this.size;if(!t||!e||!n||!i)return;this.k=Math.min(t/n,e/i)*this.zoom;let s=n*this.k,o=i*this.k,a=(l,c)=>l>=0?l/2:Math.max(l,Math.min(0,l/2+c));this.off=[a(t-s,this.pan[0]),a(e-o,this.pan[1])],this.pan=[t-s>=0?0:this.off[0]-(t-s)/2,e-o>=0?0:this.off[1]-(e-o)/2],Object.assign(this.ui.canvas.style,{left:`${this.off[0]}px`,top:`${this.off[1]}px`,width:`${s}px`,height:`${o}px`}),this.placeInput()}zoomAt(t,e,n){let i=Math.max(1,Math.min(PM,this.zoom*t));if(i===this.zoom)return;let s=[(e-this.off[0])/this.k,(n-this.off[1])/this.k],o=this.ui.layer.clientWidth,a=this.ui.layer.clientHeight,[l,c]=this.size,h=Math.min(o/l,a/c)*i;this.zoom=i,this.pan=[e-s[0]*h-(o-l*h)/2,n-s[1]*h-(a-c*h)/2],this.layout()}fit(){this.zoom=1,this.pan=[0,0],this.layout()}undo(){if(this.editing){this.cancelText();return}let t=this.history.pop();t&&(this.future.push(da(this.shapes)),this.shapes=t,this.changed())}redo(){let t=this.future.pop();t&&(this.history.push(da(this.shapes)),this.shapes=t,this.changed())}async image(){this.commitText(),this.drag=null,this.draw(!1);let t=await new Promise(e=>this.ui.canvas.toBlob(e,"image/png"));if(this.draw(),!t)throw new Error("Could not create the image.");return new Uint8Array(await t.arrayBuffer())}sel(){return this.selected==null?void 0:this.shapes.find(t=>t.id===this.selected)}remember(t=da(this.shapes)){this.history.push(t),this.future=[]}changed(){this.sel()||(this.selected=null),this.renderUi(),this.draw()}setTool(t){this.tool=t,t!=="select"&&(this.selected=null),this.renderUi(),this.draw()}setColor(t,e){this.color=t,this.colorName=e;let n=this.sel();n&&n.color!==t&&(this.remember(),n.color=t),this.editing&&(this.editing.color=t,this.ui.text.style.color=t),this.renderUi(),this.draw()}removeSelected(){let t=this.sel();t&&(this.remember(),this.shapes=this.shapes.filter(e=>e!==t),this.changed())}nudge(t,e){let n=this.sel();n&&(this.remember(),t==="ArrowLeft"?n.x-=e:t==="ArrowRight"?n.x+=e:t==="ArrowUp"?n.y-=e:t==="ArrowDown"&&(n.y+=e),this.changed())}escape(){if(this.selected!=null){this.selected=null,this.changed();return}if(!this.shapes.length||Date.now()<this.escUntil){this.close();return}this.escUntil=Date.now()+3e3,_c("Press Escape again to discard the drawing.","info")}makeShape(t,e,n,i=0){let s=n.map(c=>c[0]),o=n.map(c=>c[1]),a=(Math.min(...s)+Math.max(...s))/2,l=(Math.min(...o)+Math.max(...o))/2;return{id:i,tool:t,color:e,pts:n.map(c=>[c[0]-a,c[1]-l]),x:a,y:l,rot:0,sx:1,sy:1}}bounds(t){if(t.box)return[-t.box[0]/2,-t.box[1]/2,t.box[0]/2,t.box[1]/2];let e=t.pts.map(i=>i[0]),n=t.pts.map(i=>i[1]);return[Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)]}world(t,e){let[n,i]=Kr(t.rot,e[0]*t.sx,e[1]*t.sy);return[t.x+n,t.y+i]}outline(t){if(t.tool==="pen"||t.tool==="line"||t.tool==="arrow")return t.pts.map(h=>this.world(t,h));let[e,n,i,s]=this.bounds(t);if(t.tool==="rect")return[[e,n],[i,n],[i,s],[e,s],[e,n]].map(h=>this.world(t,h));let o=(e+i)/2,a=(n+s)/2,l=(i-e)/2,c=(s-n)/2;return Array.from({length:73},(h,u)=>this.world(t,[o+l*Math.cos(u/72*2*Math.PI),a+c*Math.sin(u/72*2*Math.PI)]))}frame(t){let[e,n,i,s]=this.bounds(t),o=e*t.sx-mi,a=i*t.sx+mi,l=n*t.sy-mi,c=s*t.sy+mi,h=(u,d)=>{let[f,g]=Kr(t.rot,u,d);return[t.x+f,t.y+g]};return{corners:[h(o,l),h(a,l),h(a,c),h(o,c)],top:h((o+a)/2,l),rotate:h((o+a)/2,l-AM),rect:[o,l,a,c]}}hits(t,e){if(t.tool==="text"){let[s,o,a,l]=this.bounds(t),[c,h]=Kr(-t.rot,e[0]-t.x,e[1]-t.y);return c/t.sx>=s&&c/t.sx<=a&&h/t.sy>=o&&h/t.sy<=l}let n=this.outline(t),i=CM/this.k;if(n.length===1)return ps(e,n[0])<=i;for(let s=1;s<n.length;s++)if(DM(e,n[s-1],n[s])<=i)return!0;return!1}hit(t){for(let e=this.shapes.length-1;e>=0;e--)if(this.hits(this.shapes[e],t))return this.shapes[e]}handleAt(t,e){let n=this.frame(t),i=RM/this.k;if(ps(e,n.rotate)<=i)return{kind:"rotate"};let s=n.corners.findIndex(d=>ps(e,d)<=i);if(s>=0)return{kind:"scale",corner:s};let[o,a]=Kr(-t.rot,e[0]-t.x,e[1]-t.y),[l,c,h,u]=n.rect;return o>=l&&o<=h&&a>=c&&a<=u?{kind:"move"}:null}scaleTo(t,e,n,i,s){let[o,a,l,c]=this.bounds(e),h=l-o,u=c-a,d=this.frame(e).corners[(n+2)%4],f=n===1||n===2?1:-1,g=n>=2?1:-1,[x,m]=Kr(-e.rot,i[0]-d[0],i[1]-d[1]),p=h>1?Math.max(.05,(f*x-2*mi)/h):e.sx,v=u>1?Math.max(.05,(g*m-2*mi)/u):e.sy;if(s||e.tool==="text"){let b=Math.max(h>1?p/e.sx:0,u>1?v/e.sy:0)||1;p=e.sx*b,v=e.sy*b}let[_,y]=Kr(e.rot,f>0?o*p-mi:l*p+mi,g>0?a*v-mi:c*v+mi);t.sx=p,t.sy=v,t.x=d[0]-_,t.y=d[1]-y}at(t){let e=this.ui.canvas.getBoundingClientRect(),n=(t.clientX-e.left)/(e.width||1)*this.size[0],i=(t.clientY-e.top)/(e.height||1)*this.size[1];return[Math.max(0,Math.min(this.size[0],n)),Math.max(0,Math.min(this.size[1],i))]}installPointer(){let t=this.ui.canvas,e=this.ui.layer,n=s=>!!s.target.closest(".float, .mk-actions, .mk-text");e.addEventListener("wheel",s=>{if(n(s))return;s.preventDefault();let o=e.getBoundingClientRect();this.zoomAt(Math.exp(-s.deltaY*.0015),s.clientX-o.left,s.clientY-o.top)},{passive:!1}),e.addEventListener("pointerdown",s=>{if(!(s.button!==1&&s.button!==2||n(s))){s.preventDefault(),this.panning={id:s.pointerId,x:s.clientX,y:s.clientY,pan:[...this.pan]};try{e.setPointerCapture(s.pointerId)}catch{}e.style.cursor="grabbing"}}),e.addEventListener("pointermove",s=>{let o=this.panning;!o||o.id!==s.pointerId||(this.pan=[o.pan[0]+s.clientX-o.x,o.pan[1]+s.clientY-o.y],this.layout())});let i=s=>{this.panning?.id===s.pointerId&&(this.panning=null,e.style.cursor="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("contextmenu",s=>{n(s)||s.preventDefault()}),t.addEventListener("pointerdown",s=>{if(s.button!==0||this.panning)return;s.preventDefault(),this.commitText();let o=this.at(s);if(this.tool==="select")this.pressSelect(o);else if(this.tool==="text"){let a=this.hit(o);a?.tool==="text"?this.editText(a):this.openText(o);return}else this.drag={kind:"draw",tool:this.tool,color:this.color,raw:[this.tool==="pen"?o:this.snap(o,s.altKey)]};if(this.drag)try{t.setPointerCapture(s.pointerId)}catch{}this.draw()}),t.addEventListener("pointermove",s=>{if(this.panning)return;let o=this.at(s);if(!this.drag){this.tool==="select"&&(t.style.cursor=this.cursorAt(o));return}this.dragTo(o,s.shiftKey,s.altKey),this.draw()}),t.addEventListener("pointerup",s=>{let o=this.drag;if(o){if(this.dragTo(this.at(s),s.shiftKey,s.altKey),this.drag=null,o.kind==="draw"){let[a,l=a]=o.raw;(o.tool==="pen"||ps(a,l)>=4)&&(this.remember(),this.shapes.push(this.makeShape(o.tool,o.color,o.raw,this.nextId++)))}else o.moved&&this.remember(o.before);this.renderUi(),this.draw()}}),t.addEventListener("pointercancel",()=>{let s=this.drag;this.drag=null,s&&s.kind!=="draw"&&s.moved&&(this.shapes=s.before),this.changed()})}pressSelect(t){let e=this.sel(),n=e,i=e?this.handleAt(e,t):null;if(i||(n=this.hit(t),i=n?{kind:"move"}:null),!n||!i){this.selected=null,this.lastPress=null,this.renderUi();return}let s=Date.now();if(i.kind==="move"&&n.tool==="text"&&this.lastPress?.id===n.id&&s-this.lastPress.t<450){this.lastPress=null,this.editText(n);return}this.lastPress={id:n.id,t:s},this.selected=n.id,this.drag={kind:i.kind,corner:i.kind==="scale"?i.corner:0,id:n.id,start:t,orig:da(n),before:da(this.shapes),moved:!1},this.renderUi()}dragTo(t,e,n=!1){let i=this.drag;if(i.kind==="draw"){i.tool==="pen"?ps(t,i.raw[i.raw.length-1])>=1.5&&i.raw.push(t):e&&(i.tool==="line"||i.tool==="arrow")?i.raw[1]=LM(i.raw[0],t):e?i.raw[1]=IM(i.raw[0],this.snap(t,n)):i.raw[1]=this.snap(t,n);return}let s=this.shapes.find(a=>a.id===i.id);if(!s||!i.moved&&ps(t,i.start)<1)return;i.moved=!0;let o=i.orig;if(i.kind==="move")s.x=o.x+t[0]-i.start[0],s.y=o.y+t[1]-i.start[1];else if(i.kind==="rotate"){let a=o.rot+Math.atan2(t[1]-o.y,t[0]-o.x)-Math.atan2(i.start[1]-o.y,i.start[0]-o.x);e&&(a=Math.round(a/(Math.PI/12))*(Math.PI/12)),s.rot=a}else this.scaleTo(s,o,i.corner,t,e)}snap(t,e){if(!this.grid||e)return t;let n=(i,s)=>Math.max(0,Math.min(s,Math.round(i/qr)*qr));return[n(t[0],this.size[0]),n(t[1],this.size[1])]}cursorAt(t){let e=this.sel(),n=e?this.handleAt(e,t):null;if(n?.kind==="rotate")return"grab";if(n?.kind==="scale"){let i=this.frame(e).corners[n.corner],s=(Math.atan2(i[1]-e.y,i[0]-e.x)*180/Math.PI+180)%180;return["ew-resize","nwse-resize","ns-resize","nesw-resize"][Math.round(s/45)%4]}return n||this.hit(t)?"move":"default"}font(){return`600 ${Xs}px ${Yr("--sans")||"sans-serif"}`}textBox(t){let e=this.ui.canvas.getContext("2d");if(!e)return[t.length*Xs*.6+2*Xr[0],Xs+2*Xr[1]];e.save(),e.font=this.font();let n=e.measureText(t).width;return e.restore(),[n+2*Xr[0],Xs+2*Xr[1]]}openText(t){this.editing={id:null,p:t,color:this.color},this.showInput("",t,"",Xs)}editText(t){this.editing={id:t.id,p:[t.x,t.y],color:t.color},this.showInput(t.text??"",[t.x,t.y],"translate(-50%, -50%)",Xs*t.sx),this.draw()}showInput(t,e,n,i){let s=this.ui.text;s.value=t,Object.assign(s.style,{fontSize:`${i}px`,color:this.editing.color}),this.input={p:e,transform:n},this.placeInput(),s.hidden=!1,setTimeout(()=>{s.focus(),s.setSelectionRange(s.value.length,s.value.length)},0)}placeInput(){let t=this.input;t&&Object.assign(this.ui.text.style,{left:`${this.off[0]+t.p[0]*this.k}px`,top:`${this.off[1]+t.p[1]*this.k}px`,transformOrigin:"0 0",transform:`scale(${this.k}) ${t.transform}`})}commitText(){let t=this.editing;if(!t)return;this.editing=null,this.input=null;let e=this.ui.text.value.trim();if(this.ui.text.hidden=!0,t.id!=null){let n=this.shapes.find(i=>i.id===t.id);n&&(e!==n.text||t.color!==n.color)&&(this.remember(),e?(n.text=e,n.color=t.color,n.box=this.textBox(e)):this.shapes=this.shapes.filter(i=>i!==n))}else if(e){this.remember();let n=this.textBox(e);this.shapes.push({id:this.nextId++,tool:"text",color:t.color,pts:[],text:e,box:n,x:t.p[0]+n[0]/2,y:t.p[1]+n[1]/2,rot:0,sx:1,sy:1})}this.changed()}cancelText(){this.editing=null,this.input=null,this.ui.text.hidden=!0,this.draw()}draw(t=!0){let e=this.ui.canvas,n=e.getContext("2d");if(!n||!e.width)return;n.setTransform(1,0,0,1,0,0),this.bg&&!this.blankBg?n.drawImage(this.bg,0,0):(n.fillStyle=Yr("--s2")||"#1b1e23",n.fillRect(0,0,e.width,e.height)),n.setTransform(this.scale,0,0,this.scale,0,0),this.grid&&this.paintGrid(n);for(let o of this.shapes)o.id!==this.editing?.id&&this.paint(n,o);let i=this.drag;i?.kind==="draw"&&this.paint(n,this.makeShape(i.tool,i.color,i.raw));let s=t&&this.tool==="select"?this.sel():void 0;s&&s.id!==this.editing?.id&&this.paintSelection(n,s)}paint(t,e){if(t.save(),t.strokeStyle=t.fillStyle=e.color,t.lineWidth=TM,t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(0,0,0,.55)",t.shadowBlur=3*this.scale,e.tool==="text"&&e.text&&e.box){t.translate(e.x,e.y),t.rotate(e.rot),t.scale(e.sx,e.sy),t.font=this.font();let o=t.measureText(e.text),a=o.fontBoundingBoxAscent,l=o.fontBoundingBoxDescent;t.fillText(e.text,-e.box[0]/2+Xr[0],-e.box[1]/2+Xr[1]+(Xs-a-l)/2+a),t.restore();return}let n=this.outline(e),[i,s=i]=n;if(t.beginPath(),t.moveTo(i[0],i[1]),e.tool==="pen"){n.length===1&&t.lineTo(i[0]+.01,i[1]);for(let o=1;o<n.length-1;o++)t.quadraticCurveTo(n[o][0],n[o][1],(n[o][0]+n[o+1][0])/2,(n[o][1]+n[o+1][1])/2);n.length>1&&t.lineTo(n[n.length-1][0],n[n.length-1][1])}else if(e.tool==="line")t.lineTo(s[0],s[1]);else if(e.tool==="arrow"){let o=Math.atan2(s[1]-i[1],s[0]-i[0]),a=Math.min(16,ps(i,s)*.4);t.lineTo(s[0],s[1]);for(let l of[-.5,.5])t.moveTo(s[0],s[1]),t.lineTo(s[0]-a*Math.cos(o+l),s[1]-a*Math.sin(o+l))}else{for(let o of n.slice(1))t.lineTo(o[0],o[1]);t.closePath()}t.stroke(),t.restore()}paintGrid(t){let[e,n]=this.size;t.save();let i=s=>(Math.round(s*this.scale)+.5)/this.scale;for(let s of[!1,!0]){t.beginPath();for(let o=0;o*qr<=e;o++)if(o%tg===0===s){let a=i(o*qr);t.moveTo(a,0),t.lineTo(a,n)}for(let o=0;o*qr<=n;o++)if(o%tg===0===s){let a=i(o*qr);t.moveTo(0,a),t.lineTo(e,a)}t.strokeStyle=s?"rgba(150,158,170,.42)":"rgba(150,158,170,.2)",t.lineWidth=1/this.scale,t.stroke()}t.restore()}paintSelection(t,e){let n=this.frame(e);t.save(),t.strokeStyle=Yr("--acc")||"#f29a38",t.fillStyle=Yr("--tx")||"#e6e8eb",t.lineWidth=1,t.setLineDash([4,3]),t.beginPath(),n.corners.forEach((i,s)=>s?t.lineTo(i[0],i[1]):t.moveTo(i[0],i[1])),t.closePath(),t.moveTo(n.top[0],n.top[1]),t.lineTo(n.rotate[0],n.rotate[1]),t.stroke(),t.setLineDash([]),t.lineWidth=1.5;for(let i of n.corners)t.fillRect(i[0]-4,i[1]-4,8,8),t.strokeRect(i[0]-4,i[1]-4,8,8);t.beginPath(),t.arc(n.rotate[0],n.rotate[1],5,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}renderUi(){let t=this.ui;t.tools.querySelectorAll("[data-tool]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.tool===this.tool))),t.palette.querySelectorAll("[data-color]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.color===this.colorName))),t.colorSwatch.style.setProperty("--c",this.color),/^#[0-9a-f]{6}$/i.test(this.color)&&(t.custom.value=this.color),t.undo.disabled=!this.history.length&&!this.editing,t.del.disabled=this.selected==null,t.blank.setAttribute("aria-pressed",String(this.blankBg)),t.grid.setAttribute("aria-pressed",String(this.grid)),t.canvas.style.cursor=this.tool==="select"?"default":this.tool==="text"?"text":"crosshair";let e=this.blankBg?"Blank canvas. The image is saved in ":this.sourceFile?`Image ${this.sourceFile}. The markup is saved as a new file in `:`Viewer image from ${qm(this.takenAt)}. It is saved in `;t.hint.replaceChildren(e,zt("code",{textContent:".soma/feedback/"}),", and its path goes into the agent\u2019s input. Scroll to zoom, drag with the right mouse button to pan, Ctrl 0 fits.")}state(){let t=(e,n=2)=>+e.toFixed(n);return{active:this.active,source:this.source,zoom:+this.zoom.toFixed(3),view:[+this.k.toFixed(3),+this.off[0].toFixed(1),+this.off[1].toFixed(1)],tool:this.tool,color:this.color,blank:this.blankBg,grid:this.grid,size:this.size,pixels:[this.ui.canvas.width,this.ui.canvas.height],shapes:this.shapes.map(e=>e.tool),items:this.shapes.map(e=>({tool:e.tool,color:e.color,text:e.text??null,x:t(e.x),y:t(e.y),rot:t(e.rot,4),sx:t(e.sx,3),sy:t(e.sy,3)})),selected:this.shapes.findIndex(e=>e.id===this.selected),editing:!!this.editing,undo:this.history.length,redo:this.future.length}}relayout(){this.active&&this.layout()}handles(){let t=this.sel();if(!t)return null;let e=this.frame(t);return{corners:e.corners,rotate:e.rotate,center:[t.x,t.y]}}pixel(t,e){let n=this.ui.canvas.getContext("2d");return n?[...n.getImageData(Math.round(t*this.scale),Math.round(e*this.scale),1,1).data]:[]}};function IM(r,t){let e=Math.max(Math.abs(t[0]-r[0]),Math.abs(t[1]-r[1]));return[r[0]+Math.sign(t[0]-r[0]||1)*e,r[1]+Math.sign(t[1]-r[1]||1)*e]}function LM(r,t){let e=Math.PI/12,n=Math.round(Math.atan2(t[1]-r[1],t[0]-r[0])/e)*e,i=ps(r,t);return[r[0]+i*Math.cos(n),r[1]+i*Math.sin(n)]}function DM(r,t,e){let n=e[0]-t[0],i=e[1]-t[1],s=n*n+i*i,o=s?Math.max(0,Math.min(1,((r[0]-t[0])*n+(r[1]-t[1])*i)/s)):0;return Math.hypot(r[0]-t[0]-o*n,r[1]-t[1]-o*i)}var NM={x:[1,0,0],y:[0,1,0],z:[0,0,1]},UM={x:1,y:-1,z:1},eg=(r,t=2)=>(Math.abs(r)<5e-4?0:r).toLocaleString("en-US",{minimumFractionDigits:t,maximumFractionDigits:Math.max(3,t),useGrouping:!1}).replace(/^-/,"\u2212"),Ac=r=>(Math.abs(r)<5e-4?0:r).toFixed(3),ng=r=>`(${r.map(t=>+(Math.abs(t)<5e-7?0:t).toFixed(4)).join(", ")})`,ig=(r,t)=>r[0]*t[0]+r[1]*t[1]+r[2]*t[2];function OM(r){let t=Math.max(r/500,1e-4),e=10**Math.floor(Math.log10(t));return[1,2,5,10].map(n=>n*e).find(n=>n>=t)??e*10}var Rc=class{constructor(t,e){this.ui=t;this.deps=e;t.button.addEventListener("click",()=>this.setActive(!this.active)),t.close.addEventListener("click",()=>this.setActive(!1)),t.axes.querySelectorAll("[data-axis]").forEach(n=>n.addEventListener("click",()=>{let i=n.dataset.axis;i==="face"?this.startPick():this.setAxis(i)})),t.range.addEventListener("input",()=>this.setShown(Number(t.range.value))),t.value.addEventListener("change",()=>this.takeInput()),t.value.addEventListener("blur",()=>this.showValue()),t.value.addEventListener("keydown",n=>{if(n.key==="Enter")n.preventDefault(),this.takeInput(),this.showValue(),t.value.select();else if(n.key==="Escape")n.preventDefault(),n.stopPropagation(),this.showValue(),t.value.blur();else if(n.key==="ArrowUp"||n.key==="ArrowDown"){n.preventDefault();let i=(n.shiftKey?10:n.altKey?.1:1)*(this.units==="in"?.1*Ln:1)*(n.key==="ArrowUp"?1:-1);this.setShown(this.shown()+i),this.showValue(),t.value.select()}}),t.flip.addEventListener("click",()=>{this.flipped=!this.flipped,this.apply()}),t.look.addEventListener("click",()=>this.deps.viewer.lookFrom(this.removedDir())),window.addEventListener("keydown",n=>{!this.picking||n.key!=="Escape"||n.target?.closest?.("#terminals, #code-view, .menu")||(n.preventDefault(),n.stopPropagation(),this.cancelPick())},!0),this.render()}active=!1;axis="x";value=0;flipped=!1;face=null;range=[0,1];picking=!1;note="";units="mm";get isActive(){return this.active}setUnits(t){t!==this.units&&(this.units=t,this.ui.unit.textContent=t,this.ui.value.title=t==="in"?"Enter a value or a calculation (1/4 + 0.1, 1-1/2, 6 mm) and press Enter. Arrow keys: 0.1 in, with Shift 1 in, with Alt 0.01 in":"Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm",this.render())}len(t){return this.units==="in"?eg(t/Ln,Hm(2)):eg(t)}setActive(t){t!==this.active&&(this.active=t,this.ui.button.setAttribute("aria-pressed",String(t)),this.ui.card.hidden=!t,this.stopPick(),this.note="",t?(this.updateRange(),this.value=this.mid(),this.apply()):this.deps.viewer.setSection(null),this.render())}showPlane(t,e,n){let i=Math.hypot(e[0],e[1],e[2]);if(!(i>1e-9))return;this.stopPick();let s=e.map(o=>o/i);this.axis="face",this.flipped=!1,this.note="",this.face={normal:s,point:[...t],name:n,base:ig(s,t),drawing:!0},this.active||(this.active=!0,this.ui.button.setAttribute("aria-pressed","true"),this.ui.card.hidden=!1),this.updateRange(),this.value=this.face.base,this.apply()}get fromDrawing(){return this.active&&this.axis==="face"&&!!this.face?.drawing}refresh(){this.active&&(this.updateRange(),this.apply())}agentText(){if(!this.active)return null;if(this.axis!=="face"){let n=this.axis.toUpperCase(),i=this.removedSign()>0?">":"<";return`section view at ${n} = ${Ac(this.value)} mm, ${n} ${i} ${Ac(this.value)} is cut away`}let t=this.removedDir(),e=this.planePoint();return this.face.drawing?`section view as ${this.face.name}, plane through (${e.map(Ac).join(", ")}) mm, the side towards ${ng(t)} is cut away`:`section view, plane through (${e.map(Ac).join(", ")}) mm parallel to a face of "${this.face.name}", the side towards ${ng(t)} is cut away`}dir(){return this.axis==="face"?this.face.normal:NM[this.axis]}removedSign(){let t=this.axis==="face"?1:UM[this.axis];return this.flipped?-t:t}removedDir(){return this.dir().map(t=>t*this.removedSign())}planePoint(){let t=this.dir();if(this.axis!=="face")return t.map(n=>n*this.value);let e=this.value-this.face.base;return this.face.point.map((n,i)=>n+t[i]*e)}shown(){return this.axis==="face"?this.face.base-this.value:this.value}setShown(t){Number.isFinite(t)&&(this.value=this.axis==="face"?this.face.base-t:t,this.apply())}showValue(){this.active&&(this.ui.value.value=this.len(this.shown()))}takeInput(){let t=Vm(this.ui.value.value,this.units);if(!t.ok){this.render();return}this.setShown(this.units==="in"?t.value*Ln:t.value)}updateRange(){this.range=this.deps.viewer.extent(this.dir())??[-1,1]}mid(){return(this.range[0]+this.range[1])/2}setAxis(t){if(this.stopPick(),this.note="",this.axis===t){this.render();return}this.axis=t,this.flipped=!1,this.updateRange(),this.value=this.mid(),this.apply()}startPick(){this.picking=!0,this.note="",this.deps.viewer.pickPlane(t=>this.picked(t)),this.render()}picked(t){if(!this.picking)return;if(!t||t.surface!=="PLANE"){this.note=t?"That is not a planar face. Please click a planar face.":"There is no face there. Please click a planar face.",this.deps.viewer.pickPlane(n=>this.picked(n)),this.render();return}this.picking=!1,this.note="",this.axis="face",this.flipped=!1,this.face={normal:t.normal,point:t.point,name:t.name,base:ig(t.normal,t.point)},this.updateRange();let e=this.deps.viewer.extent(t.normal,[t.partId]);this.value=e?(e[0]+e[1])/2:this.mid(),this.apply()}cancelPick(){this.stopPick(),this.note="",this.render()}stopPick(){this.picking&&(this.picking=!1,this.deps.viewer.pickPlane(null))}apply(){if(!this.active)return;let t=this.removedSign(),e=this.dir().map(n=>-t*n);this.deps.viewer.setSection({normal:e,constant:t*this.value}),this.render()}render(){let{ui:t}=this;if(t.axes.querySelectorAll("[data-axis]").forEach(l=>{let c=l.dataset.axis,h=this.picking?c==="face":c===this.axis;l.setAttribute("aria-checked",String(h)),l.classList.toggle("waiting",this.picking&&c==="face")}),!this.active)return;let e=this.axis==="face"&&!!this.face,[n,i]=e?[this.face.base-this.range[1],this.face.base-this.range[0]]:this.range,s=this.shown(),o=OM(i-n);t.range.min=String(Math.min(n,s)),t.range.max=String(Math.max(i,s)),t.range.step=String(o),t.range.value=String(s),document.activeElement!==t.value&&this.showValue(),t.label.textContent=e?"Depth":`${this.axis.toUpperCase()} =`,t.flip.disabled=t.look.disabled=this.picking,t.range.disabled=t.value.disabled=this.picking;let a;this.picking?a=this.note||"Click a planar face in the model. Escape cancels.":e&&this.face.drawing?a=`As ${this.face.name}, depth from its cutting plane.`:e?a=`Parallel to a face of \u201C${this.face.name}\u201D, depth from the face.`:a=`Cut away: ${this.axis.toUpperCase()} ${this.removedSign()>0?">":"<"} ${this.len(this.value)} ${this.units}`,t.hint.textContent=a,t.hint.classList.toggle("warn",!!this.note)}state(){return{active:this.active,axis:this.axis,value:this.value,shown:this.active?this.shown():null,flipped:this.flipped,picking:this.picking,range:this.range,face:this.face,text:this.ui.card.innerText,agent:this.agentText()}}};var fa="ref",Cc=class r{constructor(t,e){this.root=t;this.hooks=e;let n=zt("button",{className:"hb",title:"Close the search (Escape)",ariaLabel:"Close the search"},je("x",13,2));n.addEventListener("click",()=>this.setSearching(!1)),this.search.append(je("search",14,1.9),this.input,this.hits,n),this.input.addEventListener("input",()=>{this.filter=this.input.value.trim().toLowerCase(),this.render()}),this.input.addEventListener("keydown",i=>{i.key==="Escape"&&(i.stopPropagation(),this.setSearching(!1))}),t.replaceChildren(this.head,this.note,this.search,this.rowsEl,this.foot),window.addEventListener("pointerup",()=>{this.painting=null}),window.addEventListener("pointercancel",()=>{this.painting=null}),this.render()}parts=[];only=null;selected=new Set;anchor=null;painting=null;open=!1;searching=!1;filter="";placeholder="";title="";expanded=new Set;comps=new Map;head=zt("div",{className:"tr-hd"});note=zt("div",{className:"tr-note",hidden:!0});search=zt("div",{className:"tr-search",hidden:!0});input=zt("input",{type:"search",placeholder:"Search part",ariaLabel:"Search part",spellcheck:!1});hits=zt("span",{className:"tr-hits"});rowsEl=zt("div",{className:"tr-rows",role:"tree"});foot=zt("div",{className:"tr-ft",hidden:!0});setTitle(t){this.title=t,this.render()}message(t){this.placeholder=t,this.parts=[],this.render()}setComponents(t){this.comps=new Map(t.map(e=>[e.folder.replace(/^components\//,""),e])),this.render()}set(t,e){this.parts=t,this.selected=new Set(e),this.placeholder="",this.render()}select(t){this.selected=new Set(t),t.length===1&&(this.anchor=t[0]),this.render(),this.rowsEl.querySelector(".tr-row.sel")?.scrollIntoView({block:"nearest"})}limit(t){this.only=t?new Set(t):null,this.render()}get isOpen(){return this.open}setOpen(t){t!==this.open&&(this.open=t,t||this.setSearching(!1,!1),this.render(),this.hooks.resized())}names(){return this.shown().map(t=>t.name)}shown(){let t=this.parts.filter(n=>n.role!=="reference"&&(!this.only||this.only.has(n.name))),e=this.parts.filter(n=>n.role==="reference"&&(!this.only||this.only.has(n.name)));return[...r.flat(r.build("own",t)),...r.flat(r.build(fa,e))]}setSearching(t,e=!0){this.searching=t,this.search.hidden=!t,this.head.hidden=t,t||(this.input.value="",this.filter=""),e&&this.render(),t&&this.input.focus()}render(){let t=this.parts.filter(l=>!this.only||this.only.has(l.name)),e=t.filter(l=>!this.hooks.isVisible(l.id)).length;if(this.root.classList.toggle("open",this.open),this.renderHead(t.length,e),this.renderNote(),this.rowsEl.hidden=!this.open,this.foot.hidden=!this.open||!e,!this.open)return;let n=zt("button",{textContent:"Show all",title:"Show all hidden parts again"});if(n.addEventListener("click",()=>{this.hooks.showAll(),this.render()}),this.foot.replaceChildren(je("eyeoff",13,1.8),zt("span",{textContent:`${e} hidden`}),n),!t.length){this.rowsEl.replaceChildren(zt("div",{className:"tr-hint",textContent:this.placeholder||"No parts yet."})),this.hits.textContent="";return}let i=l=>!this.filter||l.name.toLowerCase().includes(this.filter)||(l.group??"").toLowerCase().includes(this.filter),s=r.build("own",t.filter(l=>l.role!=="reference"&&i(l))),o=r.build(fa,t.filter(l=>l.role==="reference"&&i(l)));o.items.length&&s.items.push({group:{...o,name:"References"}});let a=this.rows(s,[]);this.hits.textContent=this.filter?`${r.ids(s).length} of ${t.length}`:"",a.length||a.push(zt("div",{className:"tr-hint",textContent:"No part matches the search."})),this.rowsEl.replaceChildren(...a)}renderHead(t,e){let n=zt("button",{className:"tr-toggle",title:this.open?"Collapse the structure tree (F3)":"Show the parts of the model (F3)"},zt("span",{className:"chev"},je(this.open?"down":"right",13,2)),zt("span",{className:"ico"},je("tree",15,1.8)),zt("b",{textContent:this.title||"Model"}),!this.open&&e?zt("span",{className:"n",textContent:`\xB7 ${e} hidden`}):null);n.setAttribute("aria-expanded",String(this.open)),n.addEventListener("click",()=>this.setOpen(!this.open));let i=[n];if(this.open&&t){let s=zt("button",{className:"hb",title:"Search parts",ariaLabel:"Search parts"},je("search",14,1.9));s.addEventListener("click",()=>this.setSearching(!0)),i.push(zt("span",{className:"sp"}),s)}this.head.replaceChildren(...i)}renderNote(){let t=[...this.comps.values()].filter(s=>s.mode==="link"),e=t.filter(s=>s.state==="outdated"),n=t.filter(s=>s.state==="missing");if(this.note.hidden=!e.length&&!n.length,this.note.hidden){this.note.replaceChildren();return}let i=[];if(e.length){let s=e.map(a=>a.name).join(", "),o=zt("button",{className:"tr-upd",textContent:e.length>1?"Update all":"Update",title:"Copy the current state of the original into this model"});o.addEventListener("click",()=>this.hooks.updateComponents(null)),i.push(zt("div",{className:"tr-note-row warn"},je("alert",13,2),zt("span",{textContent:e.length>1?`${e.length} components out of date: ${s}`:`${s}: the original has changed`,title:e.map(a=>a.source??"").join(`
`)}),o))}for(let s of n)i.push(zt("div",{className:"tr-note-row miss"},je("link",13,2),zt("span",{textContent:`${s.name}: original not found`,title:`${s.message??""}
The component keeps working with its copy.`.trim()})));this.note.replaceChildren(...i)}static build(t,e){let n={key:t,name:"",items:[]};for(let i of e){let s=n,o=[];for(let a of(i.group??"").split("/").filter(Boolean)){o.push(a);let l=s.items.find(c=>"group"in c&&c.group.name===a)?.group;l||(l={key:`${s.key}/${a}`,name:a,items:[]},s.items.push({group:l})),i.component&&t!==fa&&i.componentGroup===o.join("/")&&(l.component=i.component),s=l}s.items.push({part:i})}return n}static flat(t){return t.items.flatMap(e=>"part"in e?[e.part]:r.flat(e.group))}static ids(t){return r.flat(t).map(e=>e.id)}rows(t,e){let n=[];return t.items.forEach((i,s)=>{let o=s===t.items.length-1;if("part"in i){n.push(this.row(i.part,e,o));return}let a=i.group,l=!!this.filter||this.expanded.has(a.key);n.push(this.groupRow(a,e,o,l)),l&&n.push(...this.rows(a,[...e,!o]))}),n}static branches(t,e,n){let i=zt("span",{className:"br"});for(let s of t)i.append(zt("i",{className:s?"v":""}));return i.append(zt("i",{className:e?"l":"t"})),n&&i.append(zt("i",{className:"h"})),i}groupRow(t,e,n,i){let s=r.ids(t),o=s.some(g=>this.hooks.isVisible(g)),a=s.filter(g=>this.hooks.isGhost(g)).length,l=()=>{i?this.expanded.delete(t.key):this.expanded.add(t.key),this.render()},c=!i&&s.some(g=>this.selected.has(g)),h=zt("button",{className:"chev",title:i?"Collapse group":"Expand group",ariaLabel:`${i?"Collapse":"Expand"} group ${t.name}`},je(i?"down":"right",12,2));h.setAttribute("aria-expanded",String(i)),h.addEventListener("click",l);let u=zt("button",{className:"nm",textContent:t.name,title:i?"Collapse group":"Expand group"});u.addEventListener("click",l);let d=t.component?this.comps.get(t.component)??null:null,f=zt("div",{className:"tr-row gr"+(o?"":" off")+(c?" sel":"")},r.branches(e,n,!1),h,this.eyeButton(`group ${t.name}`,t.key,o,g=>this.hooks.setVisible(s,!g)),this.ghostButton(`group ${t.name}`,t.key,a===s.length,a>0&&a<s.length,g=>this.hooks.setGhost(s,g)),u,t.component?this.componentChip(t.component,d):null,zt("span",{className:"cnt",textContent:String(s.length)}));return f.setAttribute("role","treeitem"),f.dataset.group=t.key,t.component&&(f.dataset.component=t.component),f.addEventListener("contextmenu",g=>{g.preventDefault(),this.hooks.groupContext(s,t.name,g.clientX,g.clientY,d)}),f}row(t,e,n){let i=this.hooks.isVisible(t.id),s=this.hooks.isGhost(t.id),o=zt("button",{className:"nm",textContent:t.name,title:`${t.name}: select and show the code location. Ctrl adds or removes, Shift selects a range. Right-click for more.`});o.addEventListener("click",l=>this.clickName(t.id,l));let a=zt("div",{className:"tr-row"+(this.selected.has(t.id)?" sel":"")+(i?"":" off")},r.branches(e,n,!0),this.eyeButton(t.name,t.id,i,l=>this.hooks.setVisible([t.id],!l)),this.ghostButton(t.name,t.id,s,!1,l=>this.hooks.setGhost([t.id],l)),o);return a.setAttribute("role","treeitem"),a.dataset.id=t.id,a.addEventListener("contextmenu",l=>{l.preventDefault(),this.hooks.context(t.id,l.clientX,l.clientY)}),a}componentChip(t,e){let n=e?.mode==="link",i=e?.state??"copy",s=e?{copy:"Independent copy of another model",current:"Linked to another model, up to date",outdated:"Linked, the original has changed: click to update",missing:"Linked, the original is not found"}[i]+(e.source?`
${e.source}`:"")+(e.changed?`
Changed in this model`:""):`Component (${t})`,o=zt("button",{className:`tr-comp ${i}`,title:s,ariaLabel:s},je(n?"link":"copy",12,2),i==="outdated"?zt("span",{textContent:"Update"}):null);return o.tabIndex=i==="outdated"?0:-1,o.addEventListener("click",a=>{a.stopPropagation(),i==="outdated"&&e&&this.hooks.updateComponents(e.name)}),o}clickName(t,e){if(e.shiftKey&&this.anchor){let n=[...this.rowsEl.querySelectorAll(".tr-row[data-id]")].map(o=>o.dataset.id),i=n.indexOf(this.anchor),s=n.indexOf(t);if(i>=0&&s>=0){this.hooks.select({how:"range",id:t,ids:n.slice(Math.min(i,s),Math.max(i,s)+1)});return}}this.anchor=t,this.hooks.select({how:e.ctrlKey||e.metaKey?"toggle":"replace",id:t})}paintable(t,e,n,i,s){return t.dataset.paint=e,t.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),this.painting={kind:e,on:!i,done:new Set([n])},s(!i),this.render())}),t.addEventListener("pointerover",o=>{let a=this.painting;!a||a.kind!==e||a.done.has(n)||!(o.buttons&1)||(a.done.add(n),i!==a.on&&(s(a.on),this.render()))}),t.addEventListener("click",o=>{o.detail===0&&(s(!i),this.render())}),t}eyeButton(t,e,n,i){let s=zt("button",{className:"tg eye"+(n?"":" on"),title:n?"Hide (drag across eyes: several)":"Show (drag across eyes: several)"},je(n?"eye":"eyeoff",14,1.8));return s.setAttribute("aria-label",`${n?"Hide":"Show"} ${t}`),this.paintable(s,"eye",e,!n,i)}ghostButton(t,e,n,i,s){let o=zt("button",{className:"tg gh"+(n?" on":i?" partly":""),title:n?"Not transparent":"Make transparent"},je("ghost",14,1.8));return o.setAttribute("aria-label",`${n?"Make opaque":"Make transparent"}: ${t}`),o.setAttribute("aria-pressed",String(n)),this.paintable(o,"gh",e,n,s)}expandAll(){let t=e=>e.items.forEach(n=>{"group"in n&&(this.expanded.add(n.group.key),t(n.group))});t(r.build("own",this.parts.filter(e=>e.role!=="reference"))),t(r.build(fa,this.parts.filter(e=>e.role==="reference"))),this.expanded.add(fa),this.render()}state(){return{open:this.open,searching:this.searching,title:this.title,names:this.names(),head:this.head.textContent,note:this.note.hidden?"":this.note.textContent,hits:this.hits.textContent,foot:this.foot.hidden?"":this.foot.textContent,rows:[...this.rowsEl.querySelectorAll(".tr-row")].map(t=>({name:t.querySelector(".nm")?.textContent??"",group:t.classList.contains("gr"),depth:t.querySelectorAll(".br i").length-(t.classList.contains("gr")?1:2),hidden:t.classList.contains("off"),ghost:!!t.querySelector(".gh.on"),partly:!!t.querySelector(".gh.partly"),sel:t.classList.contains("sel"),count:t.querySelector(".cnt")?.textContent??null,component:t.dataset.component??null,compState:t.querySelector(".tr-comp")?.classList[1]??null}))}}};var sg={type:"change"},ad={type:"start"},og={type:"end"},Pc=new vn,rg=new Ke,kM=Math.cos(70*wn.DEG2RAD),Xe=new A,En=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},od=1e-6,Ic=class extends Qo{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mn.ROTATE,MIDDLE:Mn.DOLLY,RIGHT:Mn.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Pe,this._lastTargetPosition=new A,this._quat=new Pe().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cs,this._sphericalDelta=new cs,this._scale=1,this._panOffset=new A,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new A,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=FM.bind(this),this._onPointerDown=BM.bind(this),this._onPointerUp=zM.bind(this),this._onContextMenu=YM.bind(this),this._onMouseWheel=GM.bind(this),this._onKeyDown=WM.bind(this),this._onTouchStart=XM.bind(this),this._onTouchMove=qM.bind(this),this._onMouseDown=HM.bind(this),this._onMouseMove=VM.bind(this),this._interceptControlDown=KM.bind(this),this._interceptControlUp=$M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sg),this.update(),this.state=pe.NONE}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),i<-Math.PI?i+=En:i>Math.PI&&(i-=En),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<kM?this.object.lookAt(this.target):(rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(rg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>od||8*(1-this._lastQuaternion.dot(this.object.quaternion))>od||this._lastTargetPosition.distanceToSquared(this.target)>od?(this.dispatchEvent(sg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Xe.copy(i).sub(this.target);let s=Xe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function BM(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function FM(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function zM(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(og),this.state=pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function HM(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=pe.DOLLY;break;case Mn.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=pe.ROTATE}break;case Mn.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(ad)}function VM(r){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function GM(r){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(r.preventDefault(),this.dispatchEvent(ad),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(og))}function WM(r){this.enabled!==!1&&this._handleKeyDown(r)}function XM(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=pe.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=pe.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(ad)}function qM(r){switch(this._trackPointer(r),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=pe.NONE}}function YM(r){this.enabled!==!1&&r.preventDefault()}function KM(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $M(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ld(r,t){if(t===uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Or||t===ra){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Or)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Lc=class extends fi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new md(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new Cd(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=zi.extractUrlBase(t);o=zi.resolveURL(c,this.path)}else o=zi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Pr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===ug){try{o[jt.KHR_BINARY_GLTF]=new Pd(t)}catch(u){i&&i(u);return}s=JSON.parse(o[jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new kd(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case jt.KHR_MATERIALS_UNLIT:o[u]=new fd;break;case jt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Id(s,this.dracoLoader);break;case jt.KHR_TEXTURE_TRANSFORM:o[u]=new Ld;break;case jt.KHR_MESH_QUANTIZATION:o[u]=new Dd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function jM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dd=class{constructor(t){this.parser=t,this.name=jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new At(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Je);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Us(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jo(h),c.distance=u;break;case"spot":c=new $o(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},fd=class{constructor(){this.name=jt.KHR_MATERIALS_UNLIT}getMaterialType(){return He}extendParams(t,e,n){let i=[];t.color=new At(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Je),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Re))}return Promise.all(i)}},pd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},md=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ot(a,a)}return Promise.all(s)}},gd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},xd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},yd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new At(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Je)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Re)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},vd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},_d=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new At().setRGB(a[0],a[1],a[2],Je),Promise.all(s)}},bd=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Md=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new At().setRGB(a[0],a[1],a[2],Je),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Re)),Promise.all(s)}},wd=class{constructor(t){this.parser=t,this.name=jt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ed=class{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Sd=class{constructor(t){this.parser=t,this.name=jt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Td=class{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Ad=class{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Rd=class{constructor(t){this.name=jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Cd=class{constructor(t){this.name=jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new ft,m=new A,p=new Pe,v=new A(1,1,1),_=new Fo(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let b=l[y];_.instanceColor=new rs(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);xe.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ug="glTF",pa=12,ag={JSON:1313821514,BIN:5130562},Pd=class{constructor(t){this.name=jt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-pa,s=new DataView(t,pa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===ag.JSON){let c=new Uint8Array(t,pa+o,a);this.content=n.decode(c)}else if(l===ag.BIN){let c=pa+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Id=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ud[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Ud[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=$r[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,Je,d)})})}},Ld=class{constructor(){this.name=jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Dd=class{constructor(){this.name=jt.KHR_MESH_QUANTIZATION}},Dc=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,m=-2*f+3*d,p=f-d,v=1-m,_=p-d+u;for(let y=0;y!==a;y++){let b=o[x+y+a],E=o[x+y+l]*h,S=o[g+y+a],R=o[g+y]*h;s[y]=v*b+_*E+m*S+p*R}return s}},ZM=new Pe,Nd=class extends Dc{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return ZM.fromArray(s).normalize().toArray(s),s}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lg={9728:ze,9729:Ze,9984:Ir,9985:us,9986:Gi,9987:Pn},cg={33071:Bn,33648:ns,10497:si},cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},JM={CUBICSPLINE:void 0,LINEAR:Ii,STEP:Pi},hd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function QM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Oi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:an})),r.DefaultMaterial}function qs(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function gi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function tw(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function ew(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nw(r){let t,e=r.extensions&&r.extensions[jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ud(e.attributes):t=r.indices+":"+ud(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ud(r.targets[n]);return t}function ud(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Od(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iw(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sw=new ft,kd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new qo(this.options.manager):this.textureLoader=new Jo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return qs(s,a,i),gi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[jt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(zi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=cd[i.type],a=$r[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Kt(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=cd[i.type],c=$r[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(v);_||(x=new c(a,p*f,i.count*f/h),_=new ss(x,f/h),e.cache.add(v,_)),m=new ln(_,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Kt(x,l,g);if(i.sparse!==void 0){let p=cd.SCALAR,v=$r[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new v(o[1],_,i.sparse.count*p),E=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,R=b.length;S<R;S++){let M=b[S];if(m.setX(M,E[S*l]),l>=2&&m.setY(M,E[S*l+1]),l>=3&&m.setZ(M,E[S*l+2]),l>=4&&m.setW(M,E[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=lg[d.magFilter]||Ze,h.minFilter=lg[d.minFilter]||Pn,h.wrapS=cg[d.wrapS]||si,h.wrapT=cg[d.wrapT]||si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ze&&h.minFilter!==Ze,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let m=new Be(x);m.needsUpdate=!0,d(m)}),e.load(zi.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),gi(u,o),u.userData.mimeType=o.mimeType||iw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[jt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ci,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new jn,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Oi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[jt.KHR_MATERIALS_UNLIT]){let u=i[jt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new At(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Je),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Re)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Ie);let h=s.alphaMode||hd.OPAQUE;if(h===hd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==He&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ot(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==He&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==He){let u=s.emissiveFactor;a.emissive=new At().setRGB(u[0],u[1],u[2],Je)}return s.emissiveTexture!==void 0&&o!==He&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Re)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),gi(u,s),e.associations.set(u,{materials:t}),s.extensions&&qs(i,u,s),u})}createUniqueName(t){let e=se.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return hg(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=nw(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[jt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=hg(new ye,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?QM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,v=c[f];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Oo(x,v):new ue(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=ld(p.geometry,ra):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=ld(p.geometry,Or));else if(m.mode===Hn.LINES)p=new Di(x,v);else if(m.mode===Hn.LINE_STRIP)p=new Li(x,v);else if(m.mode===Hn.LINE_LOOP)p=new zo(x,v);else if(m.mode===Hn.POINTS)p=new Ni(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ew(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),gi(p,s),m.extensions&&qs(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&qs(i,u[0],s),u[0];let d=new Ce;s.extensions&&qs(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ke(wn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Zn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),gi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ft;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Bo(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let _=0,y=d.length;_<y;_++){let b=d[_],E=f[_],S=g[_],R=x[_],M=m[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,E,S,R,M);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let v=new Xo(s,void 0,p);return gi(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Cr:c.length>1?h=new Ce:c.length===1?h=c[0]:h=new xe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),gi(h,s),s.extensions&&qs(n,h,s),s.matrix!==void 0){let u=new ft;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ce;n.name&&(s.name=i.createUniqueName(n.name)),gi(s,n),n.extensions&&qs(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof fn||d instanceof Be)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];ms[s.path]===ms.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ms[s.path]){case ms.weights:c=hi;break;case ms.rotation:c=ui;break;case ms.translation:case ms.scale:c=di;break;default:switch(n.itemSize){case 1:c=hi;break;case 2:case 3:default:c=di;break}break}let h=i.interpolation!==void 0?JM[i.interpolation]:Ii,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ms[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Od(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ui?Nd:Dc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rw(r,t,e){let n=t.attributes,i=new Xt;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Od($r[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new A,l=new A;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Od($r[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Fe;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function hg(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Ud[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return te.workingColorSpace!==Je&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${te.workingColorSpace}" not supported.`),gi(r,t),rw(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?tw(r,t.targets,e):r})}at.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ot(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};mn.line={uniforms:aa.merge([at.common,at.fog,at.line]),vertexShader:`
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
		`};var Xi=class extends Cn{constructor(t){super({type:"LineMaterial",uniforms:aa.clone(mn.line.uniforms),vertexShader:mn.line.vertexShader,fragmentShader:mn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var dg=new Xt,Nc=new A,gs=class extends Zo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Se(t,3)),this.setAttribute("uv",new Se(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ls(e,6,1);return this.setAttribute("instanceStart",new ln(n,3,0)),this.setAttribute("instanceEnd",new ln(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ls(e,6,1);return this.setAttribute("instanceColorStart",new ln(n,3,0)),this.setAttribute("instanceColorEnd",new ln(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Go(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),dg.setFromBufferAttribute(e),this.boundingBox.union(dg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Nc.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Nc)),Nc.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nc));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};var Bd=new Yt,fg=new A,pg=new A,tn=new Yt,en=new Yt,xi=new Yt,Fd=new A,zd=new ft,nn=new Qe,mg=new A,Uc=new Xt,Oc=new Fe,yi=new Yt,vi,Ys;function gg(r,t,e){return yi.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),yi.multiplyScalar(1/yi.w),yi.x=Ys/e.width,yi.y=Ys/e.height,yi.applyMatrix4(r.projectionMatrixInverse),yi.multiplyScalar(1/yi.w),Math.abs(Math.max(yi.x,yi.y))}function ow(r,t){let e=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,l=o;a<l;a++){nn.start.fromBufferAttribute(i,a),nn.end.fromBufferAttribute(s,a),nn.applyMatrix4(e);let c=new A,h=new A;vi.distanceSqToSegment(nn.start,nn.end,h,c),h.distanceTo(c)<Ys*.5&&t.push({point:h,pointOnLine:c,distance:vi.origin.distanceTo(h),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function aw(r,t,e){let n=t.projectionMatrix,s=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;vi.at(1,xi),xi.w=1,xi.applyMatrix4(t.matrixWorldInverse),xi.applyMatrix4(n),xi.multiplyScalar(1/xi.w),xi.x*=s.x/2,xi.y*=s.y/2,xi.z=0,Fd.copy(xi),zd.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(tn.fromBufferAttribute(l,d),en.fromBufferAttribute(c,d),tn.w=1,en.w=1,tn.applyMatrix4(zd),en.applyMatrix4(zd),tn.z>u&&en.z>u)continue;if(tn.z>u){let _=tn.z-en.z,y=(tn.z-u)/_;tn.lerp(en,y)}else if(en.z>u){let _=en.z-tn.z,y=(en.z-u)/_;en.lerp(tn,y)}tn.applyMatrix4(n),en.applyMatrix4(n),tn.multiplyScalar(1/tn.w),en.multiplyScalar(1/en.w),tn.x*=s.x/2,tn.y*=s.y/2,en.x*=s.x/2,en.y*=s.y/2,nn.start.copy(tn),nn.start.z=0,nn.end.copy(en),nn.end.z=0;let x=nn.closestPointToPointParameter(Fd,!0);nn.at(x,mg);let m=wn.lerp(tn.z,en.z,x),p=m>=-1&&m<=1,v=Fd.distanceTo(mg)<Ys*.5;if(p&&v){nn.start.fromBufferAttribute(l,d),nn.end.fromBufferAttribute(c,d),nn.start.applyMatrix4(o),nn.end.applyMatrix4(o);let _=new A,y=new A;vi.distanceSqToSegment(nn.start,nn.end,y,_),e.push({point:y,pointOnLine:_,distance:vi.origin.distanceTo(y),object:r,face:null,faceIndex:d,uv:null,uv1:null})}}}var jr=class extends ue{constructor(t=new gs,e=new Xi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)fg.fromBufferAttribute(e,o),pg.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+fg.distanceTo(pg);let s=new ls(i,2,1);return t.setAttribute("instanceDistanceStart",new ln(s,1,0)),t.setAttribute("instanceDistanceEnd",new ln(s,1,1)),this}raycast(t,e){let n=this.material.worldUnits,i=t.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;vi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Ys=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),Oc.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Ys*.5;else{let u=Math.max(i.near,Oc.distanceToPoint(vi.origin));c=gg(i,u,l.resolution)}if(Oc.radius+=c,vi.intersectsSphere(Oc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Uc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Ys*.5;else{let u=Math.max(i.near,Uc.distanceToPoint(vi.origin));h=gg(i,u,l.resolution)}Uc.expandByScalar(h),vi.intersectsBox(Uc)!==!1&&(n?ow(this,e):aw(this,i,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Bd),this.material.uniforms.resolution.value.set(Bd.z,Bd.w))}};var Zr=Math.pow(2,-24),ma=Symbol("SKIP_GENERATION"),kc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ma]:!1};function ve(r,t,e){return e.min.x=t[r],e.min.y=t[r+1],e.min.z=t[r+2],e.max.x=t[r+3],e.max.y=t[r+4],e.max.z=t[r+5],e}function ga(r){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=r[n+3]-r[n];i>e&&(e=i,t=n)}return t}function Hd(r,t,e){for(let n=0;n<3;n++){let i=t[r+2*n],s=t[r+2*n+1],o=i-s,a=i+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Bc(r){let t=r[3]-r[0],e=r[4]-r[1],n=r[5]-r[2];return 2*(t*e+e*n+n*t)}function ee(r,t){return t[r+15]===65535}function le(r,t){return t[r+6]}function me(r,t){return t[r+14]}function re(r){return r+8}function oe(r,t){let e=t[r+6];return r+e*8}function Jr(r,t){return t[r+7]}function Fc(r,t,e,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,g=-1/0,x=-1/0,m=-1/0,p=r.offset||0;for(let v=(t-p)*6,_=(t+e-p)*6;v<_;v+=6){let y=r[v+0],b=r[v+1],E=y-b,S=y+b;E<s&&(s=E),S>l&&(l=S),y<u&&(u=y),y>g&&(g=y);let R=r[v+2],M=r[v+3],w=R-M,P=R+M;w<o&&(o=w),P>c&&(c=P),R<d&&(d=R),R>x&&(x=R);let I=r[v+4],D=r[v+5],U=I-D,k=I+D;U<a&&(a=U),k>h&&(h=k),I<f&&(f=I),I>m&&(m=I)}n[0]=s,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,i[0]=u,i[1]=d,i[2]=f,i[3]=g,i[4]=x,i[5]=m}var bi=8,Gd=8,Vd=new Int32Array(bi),_i=new Float32Array(bi*6),Qr=new Float32Array(bi*6),ti=new Float32Array(6),zc=new Float32Array(6),xs=new Int32Array(Gd),yg=new Float32Array(Gd*6);function hw(r,t,e,n){for(let i=0;i<3;i++){let s=t[r+2*i],o=t[r+2*i+1],a=s-o,l=s+o;a<e[n+i]&&(e[n+i]=a),l>e[n+i+3]&&(e[n+i+3]=l)}}function vg(r,t){let e=r[t+3]-r[t],n=r[t+4]-r[t+1],i=r[t+5]-r[t+2];return 2*(e*n+n*i+i*e)}function _g(r,t,e,n,i,s){let o=-1,a=0;if(s===0)o=ga(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=ga(r),o!==-1&&(a=uw(e,n,i,o));else if(s===2){let l=Bc(r),c=1.25*i,h=e.offset||0,u=(n-h)*6,d=(n+i-h)*6;for(let f=0;f<3;f++){let g=t[f],p=(t[f+3]-g)/bi;if(i<Gd){for(let v=0;v<i;v++){let _=u+v*6,y=e[_+2*f],b=v;for(;b>0&&e[xs[b-1]+2*f]>y;)xs[b]=xs[b-1],b--;xs[b]=_}for(let v=0;v<3;v++)ti[v]=1/0,ti[v+3]=-1/0,zc[v]=1/0,zc[v+3]=-1/0;for(let v=i-1;v>=0;v--)Hd(xs[v],e,zc),yg.set(zc,v*6);for(let v=0;v<i-1;v++){Hd(xs[v],e,ti);let _=e[xs[v+1]+2*f];if(e[xs[v]+2*f]===_)continue;let y=v+1,b=i-y,E=Bc(ti)/l,S=vg(yg,y*6)/l,R=1+1.25*(E*y+S*b);R<c&&(o=f,c=R,a=_)}}else{for(let y=0;y<bi;y++){Vd[y]=0;for(let b=0;b<3;b++)_i[y*6+b]=1/0,_i[y*6+b+3]=-1/0}for(let y=u;y<d;y+=6){let S=~~((e[y+2*f]-g)/p);S>=bi&&(S=bi-1),Vd[S]++,hw(y,e,_i,S*6)}let v=(bi-1)*6;for(let y=0;y<6;y++)Qr[v+y]=_i[v+y];for(let y=bi-2;y>=0;y--){let b=y*6,E=b+6;for(let S=0;S<3;S++)Qr[b+S]=Math.min(_i[b+S],Qr[E+S]),Qr[b+S+3]=Math.max(_i[b+S+3],Qr[E+S+3])}let _=0;for(let y=0;y<bi-1;y++){let b=y*6,E=Vd[y];if(E!==0)for(let P=0;P<3;P++)_===0?(ti[P]=_i[b+P],ti[P+3]=_i[b+P+3]):(ti[P]=Math.min(ti[P],_i[b+P]),ti[P+3]=Math.max(ti[P+3],_i[b+P+3]));_+=E;let S=0,R=0;_!==0&&(S=Bc(ti)/l);let M=i-_;M!==0&&(R=vg(Qr,b+6)/l);let w=1+1.25*(S*_+R*M);w<c&&(o=f,c=w,a=g+p+y*p)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function uw(r,t,e,n){let i=0,s=r.offset;for(let o=t,a=t+e;o<a;o++)i+=r[(o-s)*6+n*2];return i/e}function bg(r,t,e,n,i,s){let o=n,a=n+i-1,l=s.pos,c=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<t;u++){let d=r[o*t+u];r[o*t+u]=r[a*t+u],r[a*t+u]=d}for(let u=0;u<6;u++){let d=o-h,f=a-h,g=e[d*6+u];e[d*6+u]=e[f*6+u],e[f*6+u]=g}o++,a--}else return o}}var dw=Math.pow(2,32),to=new Float32Array(6),Hc=new Float32Array(6);function fw(r,t,e,n,i,s){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=i,f=r.primitiveBuffer,g=r.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,m=new x(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),v=new Uint32Array(m),_=new Uint16Array(m),y=0,b=!1;return Fc(t,e,n,to,Hc),R(e,n,0),m.slice(0,y*32);function E(M){u&&u((M-s.offset)/s.count)}function S(M,w,P){let I=M*2;v[M+6]=w,_[I+14]=P,_[I+15]=65535,E(w+P)}function R(M,w,P){let I=y++,D=I*8;p.set(to,D),!b&&P>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let U=w>c;if(w<=l&&!U||P>=o){S(D,M,w);return}let k=_g(to,Hc,t,M,w,h),H=k.axis===-1?-1:bg(f,g,t,M,w,k);if(k.axis===-1||H===M||H===M+w){if(!U){S(D,M,w);return}k.axis=Math.max(0,ga(to)),H=M+Math.max(1,Math.floor(w/2))}v[D+7]=k.axis;let $=H-M;Fc(t,M,$,to,Hc),R(M,$,P+1);let G=y-I;if(G>dw)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[D+6]=G;let K=w-$;Fc(t,H,K,to,Hc),R(H,K,P+1)}}function Mg(r,t){let e=r.getRootRanges(t.range),n=e[0],i=e[e.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=e.map(a=>fw(r,o,a.offset,a.count,t,s))}var ys=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Wd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Zt=new Wd;var vs,no,eo=[],Vc=new ys(()=>new Xt);function wg(r,t,e,n,i,s){vs=Vc.getPrimitive(),no=Vc.getPrimitive(),eo.push(vs,no),Zt.setBuffer(r._roots[t]);let o=Xd(0,r.geometry,e,n,i,s);Zt.clearBuffer(),Vc.releasePrimitive(vs),Vc.releasePrimitive(no),eo.pop(),eo.pop();let a=eo.length;return a>0&&(no=eo[a-1],vs=eo[a-2]),o}function Xd(r,t,e,n,i=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Zt,h=r*2;if(ee(h,l)){let d=le(r,c),f=me(h,l);return ve(r,a,vs),n(d,f,!1,o,s+r/8,vs)}else{let w=function(I){let{uint16Array:D,uint32Array:U}=Zt,k=I*2;for(;!ee(k,D);)I=re(I),k=I*2;return le(I,U)},P=function(I){let{uint16Array:D,uint32Array:U}=Zt,k=I*2;for(;!ee(k,D);)I=oe(I,U),k=I*2;return le(I,U)+me(k,D)},d=re(r),f=oe(r,c),g=d,x=f,m,p,v,_;if(i&&(v=vs,_=no,ve(g,a,v),ve(x,a,_),m=i(v),p=i(_),p<m)){g=f,x=d;let I=m;m=p,p=I,v=_}v||(v=vs,ve(g,a,v));let y=ee(g*2,l),b=e(v,y,m,o+1,s+g/8),E;if(b===2){let I=w(g),U=P(g)-I;E=n(I,U,!0,o+1,s+g/8,v)}else E=b&&Xd(g,t,e,n,i,s,o+1);if(E)return!0;_=no,ve(x,a,_);let S=ee(x*2,l),R=e(_,S,p,o+1,s+x/8),M;if(R===2){let I=w(x),U=P(x)-I;M=n(I,U,!0,o+1,s+x/8,_)}else M=R&&Xd(x,t,e,n,i,s,o+1);return!!M}}var xa=new Zt.constructor,Gc=new Zt.constructor,_s=new ys(()=>new Xt),io=new Xt,so=new Xt,Yd=new Xt,Kd=new Xt,$d=!1;function Eg(r,t,e,n){if($d)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");$d=!0;let i=r._roots,s=t._roots,o,a=0,l=0,c=new ft().copy(e).invert();for(let h=0,u=i.length;h<u;h++){xa.setBuffer(i[h]),l=0;let d=_s.getPrimitive();ve(0,xa.float32Array,d),d.applyMatrix4(c);for(let f=0,g=s.length;f<g&&(Gc.setBuffer(s[f]),o=ei(0,0,e,c,n,a,l,0,0,d),Gc.clearBuffer(),l+=s[f].byteLength/32,!o);f++);if(_s.releasePrimitive(d),xa.clearBuffer(),a+=i[h].byteLength/32,o)break}return $d=!1,o}function ei(r,t,e,n,i,s=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Gc,d=xa):(u=xa,d=Gc);let f=u.float32Array,g=u.uint32Array,x=u.uint16Array,m=d.float32Array,p=d.uint32Array,v=d.uint16Array,_=r*2,y=t*2,b=ee(_,x),E=ee(y,v),S=!1;if(E&&b)h?S=i(le(t,p),me(t*2,v),le(r,g),me(r*2,x),l,o+t/8,a,s+r/8):S=i(le(r,g),me(r*2,x),le(t,p),me(t*2,v),a,s+r/8,l,o+t/8);else if(E){let R=_s.getPrimitive();ve(t,m,R),R.applyMatrix4(e);let M=re(r),w=oe(r,g);ve(M,f,io),ve(w,f,so);let P=R.intersectsBox(io),I=R.intersectsBox(so);S=P&&ei(t,M,n,e,i,o,s,l,a+1,R,!h)||I&&ei(t,w,n,e,i,o,s,l,a+1,R,!h),_s.releasePrimitive(R)}else{let R=re(t),M=oe(t,p);ve(R,m,Yd),ve(M,m,Kd);let w=c.intersectsBox(Yd),P=c.intersectsBox(Kd);if(w&&P)S=ei(r,R,e,n,i,s,o,a,l+1,c,h)||ei(r,M,e,n,i,s,o,a,l+1,c,h);else if(w)if(b)S=ei(r,R,e,n,i,s,o,a,l+1,c,h);else{let I=_s.getPrimitive();I.copy(Yd).applyMatrix4(e);let D=re(r),U=oe(r,g);ve(D,f,io),ve(U,f,so);let k=I.intersectsBox(io),H=I.intersectsBox(so);S=k&&ei(R,D,n,e,i,o,s,l,a+1,I,!h)||H&&ei(R,U,n,e,i,o,s,l,a+1,I,!h),_s.releasePrimitive(I)}else if(P)if(b)S=ei(r,M,e,n,i,s,o,a,l+1,c,h);else{let I=_s.getPrimitive();I.copy(Kd).applyMatrix4(e);let D=re(r),U=oe(r,g);ve(D,f,io),ve(U,f,so);let k=I.intersectsBox(io),H=I.intersectsBox(so);S=k&&ei(M,D,n,e,i,o,s,l,a+1,I,!h)||H&&ei(M,U,n,e,i,o,s,l,a+1,I,!h),_s.releasePrimitive(I)}}return S}var Wc=new class{constructor(){let r=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=e=new Uint16Array(r),this.uint32Array=t=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!ee(o,e);)s=re(s),o=s*2;return le(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!ee(o,e);)s=oe(s,t),o=s*2;return le(s,t)+me(o,e)};let i=(s,o,a)=>{let l=o*2,c=ee(l,e);if(!s(a,c,o)&&!c){let u=re(o),d=oe(o,t);i(s,u,a+1),i(s,d,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=t[l+6],u=e[c+14];return s(o,a,new Float32Array(r,l*4,6),h,u)}else{let c=Jr(l,t);return s(o,a,new Float32Array(r,l*4,6),c)}})}}};var Sg=new Xt,ro=new Float32Array(6),Xc=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...kc,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Mg(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,d=t+e;u<d;u++){this.writePrimitiveBounds(u,ro,0);let[f,g,x,m,p,v]=ro;f<s&&(s=f),m>l&&(l=m),g<o&&(o=g),p>c&&(c=p),x<a&&(a=x),v>h&&(h=v)}return n[i+0]=s,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=h,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,ro,0);let[a,l,c,h,u,d]=ro,f=(a+h)/2,g=(l+u)/2,x=(c+d)/2,m=(h-a)/2,p=(u-l)/2,v=(d-c)/2,_=(s-i)*6;n[_+0]=f,n[_+1]=m+(Math.abs(f)+m)*Zr,n[_+2]=g,n[_+3]=p+(Math.abs(g)+p)*Zr,n[_+4]=x,n[_+5]=v+(Math.abs(x)+v)*Zr}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e)for(let n=0,i=e.length;n<i;n++)e[n]+=t;else{let n=this._roots;for(let i=0;i<n.length;i++){let s=n[i],o=new Uint32Array(s),a=new Uint16Array(s),l=s.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ee(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){Wc.setBVH(this,e),Wc.traverse(t),Wc.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],s=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ee(u,o)){let f=le(h,s),g=me(u,o);this.writePrimitiveRangeBounds(f,g,ro,0),a.set(ro,h)}else{let f=re(h),g=oe(h,s);for(let x=0;x<3;x++){let m=a[f+x],p=a[f+x+3],v=a[g+x],_=a[g+x+3];a[h+x]=m<v?m:v,a[h+x+3]=p>_?p:_}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ve(0,new Float32Array(n),Sg),t.union(Sg)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(i&&s){let u=i;i=(d,f,g,x,m)=>u(d,f,g,x,m)?!0:a(d,f,this,s,g,x,o)}else i||(s?i=(u,d,f,g)=>a(u,d,this,s,f,g,o):i=(u,d,f)=>f);let l=!1,c=0,h=this._roots;for(let u=0,d=h.length;u<d;u++){let f=h[u];if(l=wg(this,u,n,i,e,c),l)break;c+=f.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Eg(this,t,e,i)}};function Tg(){return typeof SharedArrayBuffer<"u"}function jd(r){return r.index?r.index.count:r.attributes.position.count}function bs(r){return jd(r)/3}function mw(r,t=ArrayBuffer){return r>65535?new Uint32Array(new t(4*r)):new Uint16Array(new t(2*r))}function Ag(r,t){if(!r.index){let e=r.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=mw(e,n);r.setIndex(new Kt(i,1));for(let s=0;s<e;s++)i[s]=s}}function gw(r,t,e){let n=jd(r)/e,i=t||r.drawRange,s=i.start/e,o=(i.start+i.count)/e,a=Math.max(0,s),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function xw(r,t){return r.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Zd(r,t,e){let n=gw(r,t,e),i=xw(r,e);if(!i.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,l=jd(r)/e,c=[];for(let d of i){let{offset:f,count:g}=d,x=f,m=isFinite(g)?g:l-f,p=f+m;x<a&&p>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(let d of c){let f=d.pos;h!==0&&f!==u&&s.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return s}function yw(r,t){let e=r[r.length-1],n=e.offset+e.count>2**16,i=r.reduce((c,h)=>c+h.count,0),s=n?4:2,o=t?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<r.length;c++){let{offset:h,count:u}=r[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}var qc=class extends Xc{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Tg())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...kc,...e},e[ma]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=Zd(e,t.range,n),s=yw(i,t.useSharedArrayBuffer);this._indirectBuffer=s}else Ag(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Xt))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Zd(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Nn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let s=0,o=t.length;s<o;s++){let l=t[s][e];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],l=t.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};Nn.prototype.setFromBox=(function(){let r=new A;return function(e,n){let i=n.min,s=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){r.x=i.x*l+s.x*(1-l),r.y=i.y*c+s.y*(1-c),r.z=i.z*h+s.z*(1-h);let u=e.dot(r);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var vw=(function(){let r=new A,t=new A,e=new A;return function(i,s,o){let a=i.start,l=r,c=s.start,h=t;e.subVectors(a,c),r.subVectors(i.end,i.start),t.subVectors(s.end,s.start);let u=e.dot(h),d=h.dot(l),f=h.dot(h),g=e.dot(l),m=l.dot(l)*f-d*d,p,v;m!==0?p=(u*d-g*f)/m:p=0,v=(u+p*d)/f,o.x=p,o.y=v}})(),ya=(function(){let r=new ot,t=new A,e=new A;return function(i,s,o,a){vw(i,s,r);let l=r.x,c=r.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=i.start:h=i.end;let u;c<0?u=s.start:u=s.end;let d=t,f=e;if(i.closestPointToPoint(u,!0,t),s.closestPointToPoint(h,!0,e),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),Rg=(function(){let r=new A,t=new A,e=new Ke,n=new Qe;return function(s,o){let{radius:a,center:l}=s,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,r).distanceTo(l)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){let p=x.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}})();var _w=["x","y","z"],qi=1e-15,Cg=qi*qi;function Vn(r){return Math.abs(r)<qi}var sn=class extends $e{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new A),this.satBounds=new Array(4).fill().map(()=>new Nn),this.points=[this.a,this.b,this.c],this.plane=new Ke,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Qe,this.needsUpdate=!0}intersectsSphere(t){return Rg(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);let c=s[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,i);let u=s[2],d=o[2];u.subVectors(e,n),d.setFromPoints(u,i);let f=s[3],g=o[3];f.subVectors(n,t),g.setFromPoints(f,i);let x=c.length(),m=u.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<qi?m<qi||p<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<qi?p<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<qi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};sn.prototype.closestPointToSegment=(function(){let r=new A,t=new A,e=new Qe;return function(i,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,h,u=1/0,d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let g=0;g<3;g++){let x=(g+1)%3;e.start.copy(c[g]),e.end.copy(c[x]),ya(e,i,r,t),h=r.distanceToSquared(t),h<u&&(u=h,s&&s.copy(r),o&&o.copy(t))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(l,r),h=l.distanceToSquared(r),h<u&&(u=h,s&&s.copy(r),o&&o.copy(l)),Math.sqrt(u)}})();sn.prototype.intersectsTriangle=(function(){let r=new sn,t=new Nn,e=new Nn,n=new A,i=new A,s=new A,o=new A,a=new Qe,l=new Qe,c=new A,h=new ot,u=new ot;function d(_,y,b,E){let S=n;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?S.copy(_.plane.normal):S.copy(y.plane.normal);let R=_.satBounds,M=_.satAxes;for(let I=1;I<4;I++){let D=R[I],U=M[I];if(t.setFromPoints(U,y.points),D.isSeparated(t)||(o.copy(S).cross(U),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}let w=y.satBounds,P=y.satAxes;for(let I=1;I<4;I++){let D=w[I],U=P[I];if(t.setFromPoints(U,_.points),D.isSeparated(t)||(o.crossVectors(S,U),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return b&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(_,y,b,E,S,R,M,w,P,I,D){let U=M/(M-w);I.x=E+(S-E)*U,D.start.subVectors(y,_).multiplyScalar(U).add(_),U=M/(M-P),I.y=E+(R-E)*U,D.end.subVectors(b,_).multiplyScalar(U).add(_)}function g(_,y,b,E,S,R,M,w,P,I,D){if(S>0)f(_.c,_.a,_.b,E,y,b,P,M,w,I,D);else if(R>0)f(_.b,_.a,_.c,b,y,E,w,M,P,I,D);else if(w*P>0||M!=0)f(_.a,_.b,_.c,y,b,E,M,w,P,I,D);else if(w!=0)f(_.b,_.a,_.c,b,y,E,w,M,P,I,D);else if(P!=0)f(_.c,_.a,_.b,E,y,b,P,M,w,I,D);else return!0;return!1}function x(_,y,b,E){let S=y.degenerateSegment,R=_.plane.distanceToPoint(S.start),M=_.plane.distanceToPoint(S.end);return Vn(R)?Vn(M)?d(_,y,b,E):(b&&(b.start.copy(S.start),b.end.copy(S.start)),_.containsPoint(S.start)):Vn(M)?(b&&(b.start.copy(S.end),b.end.copy(S.end)),_.containsPoint(S.end)):_.plane.intersectLine(S,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),_.containsPoint(n)):!1}function m(_,y,b){let E=y.a;return Vn(_.plane.distanceToPoint(E))&&_.containsPoint(E)?(b&&(b.start.copy(E),b.end.copy(E)),!0):!1}function p(_,y,b){let E=_.degenerateSegment,S=y.a;return E.closestPointToPoint(S,!0,n),S.distanceToSquared(n)<Cg?(b&&(b.start.copy(S),b.end.copy(S)),!0):!1}function v(_,y,b,E){if(_.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let S=_.degenerateSegment,R=y.degenerateSegment,M=i,w=s;S.delta(M),R.delta(w);let P=n.subVectors(R.start,S.start),I=M.x*w.y-M.y*w.x;if(Vn(I))return!1;let D=(P.x*w.y-P.y*w.x)/I,U=-(M.x*P.y-M.y*P.x)/I;if(D<0||D>1||U<0||U>1)return!1;let k=S.start.z+M.z*D,H=R.start.z+w.z*U;return Vn(k-H)?(b&&(b.start.copy(S.start).addScaledVector(M,D),b.end.copy(S.start).addScaledVector(M,D)),!0):!1}else return y.isDegenerateIntoPoint?p(_,y,b):x(y,_,b,E);else{if(_.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(_.a)<Cg?(b&&(b.start.copy(_.a),b.end.copy(_.a)),!0):!1:y.isDegenerateIntoSegment?p(y,_,b):m(y,_,b);if(y.isDegenerateIntoPoint)return m(_,y,b);if(y.isDegenerateIntoSegment)return x(_,y,b,E)}}return function(y,b=null,E=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(r.copy(y),r.update(),y=r);let S=v(this,y,b,E);if(S!==void 0)return S;let R=this.plane,M=y.plane,w=M.distanceToPoint(this.a),P=M.distanceToPoint(this.b),I=M.distanceToPoint(this.c);Vn(w)&&(w=0),Vn(P)&&(P=0),Vn(I)&&(I=0);let D=w*P,U=w*I;if(D>0&&U>0)return!1;let k=R.distanceToPoint(y.a),H=R.distanceToPoint(y.b),$=R.distanceToPoint(y.c);Vn(k)&&(k=0),Vn(H)&&(H=0),Vn($)&&($=0);let G=k*H,K=k*$;if(G>0&&K>0)return!1;i.copy(R.normal),s.copy(M.normal);let J=i.cross(s),rt=0,_t=Math.abs(J.x),Pt=Math.abs(J.y);Pt>_t&&(_t=Pt,rt=1),Math.abs(J.z)>_t&&(rt=2);let Ot=_w[rt],X=this.a[Ot],Z=this.b[Ot],pt=this.c[Ot],It=y.a[Ot],gt=y.b[Ot],Bt=y.c[Ot];if(g(this,X,Z,pt,D,U,w,P,I,h,a))return d(this,y,b,E);if(g(y,It,gt,Bt,G,K,k,H,$,u,l))return d(this,y,b,E);if(h.y<h.x){let de=h.y;h.y=h.x,h.x=de,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let de=u.y;u.y=u.x,u.x=de,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(b&&(u.x>h.x?b.start.copy(l.start):b.start.copy(a.start),u.y<h.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();sn.prototype.distanceToPoint=(function(){let r=new A;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();sn.prototype.distanceToTriangle=(function(){let r=new A,t=new A,e=["a","b","c"],n=new Qe,i=new Qe;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d,f=e[u],g=o[f];this.closestPointToPoint(g,r),d=g.distanceToSquared(r),d<h&&(h=d,a&&a.copy(r),l&&l.copy(g));let x=this[f];o.closestPointToPoint(x,r),d=x.distanceToSquared(r),d<h&&(h=d,a&&a.copy(x),l&&l.copy(r))}for(let u=0;u<3;u++){let d=e[u],f=e[(u+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];i.set(o[x],o[m]),ya(n,i,r,t);let p=r.distanceToSquared(t);p<h&&(h=p,a&&a.copy(r),l&&l.copy(t))}}return Math.sqrt(h)}})();var De=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new A,this.max=new A,this.matrix=new ft,this.invMatrix=new ft,this.points=new Array(8).fill().map(()=>new A),this.satAxes=new Array(3).fill().map(()=>new A),this.satBounds=new Array(3).fill().map(()=>new Nn),this.alignedSatBounds=new Array(3).fill().map(()=>new Nn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};De.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let d=1*c|2*h|4*u,f=i[d];f.x=c?n.x:e.x,f.y=h?n.y:e.y,f.z=u?n.z:e.z,f.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){let h=o[c],u=s[c],d=1<<c,f=i[d];h.subVectors(a,f),u.setFromPoints(h,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();De.prototype.intersectsBox=(function(){let r=new Nn;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,a[0].isSeparated(r)||(r.min=n.y,r.max=i.y,a[1].isSeparated(r))||(r.min=n.z,r.max=i.z,a[2].isSeparated(r)))return!1;for(let l=0;l<3;l++){let c=o[l],h=s[l];if(r.setFromBox(c,e),h.isSeparated(r))return!1}return!0}})();De.prototype.intersectsTriangle=(function(){let r=new sn,t=new Array(3),e=new Nn,n=new Nn,i=new A;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){let f=a[d],g=l[d];if(e.setFromPoints(g,t),f.isSeparated(e))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){let f=c[d],g=h[d];if(e.setFromPoints(g,u),f.isSeparated(e))return!1}for(let d=0;d<3;d++){let f=l[d];for(let g=0;g<4;g++){let x=h[g];if(i.crossVectors(f,x),e.setFromPoints(i,t),n.setFromPoints(i,u),e.isSeparated(n))return!1}}return!0}})();De.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();De.prototype.distanceToPoint=(function(){let r=new A;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();De.prototype.distanceToBox=(function(){let r=["x","y","z"],t=new Array(12).fill().map(()=>new Qe),e=new Array(12).fill().map(()=>new Qe),n=new A,i=new A;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let h=a*a,u=o.min,d=o.max,f=this.points,g=1/0;for(let m=0;m<8;m++){let p=f[m];i.copy(p).clamp(u,d);let v=p.distanceToSquared(i);if(v<g&&(g=v,l&&l.copy(p),c&&c.copy(i),v<h))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,y=(m+2)%3,b=p<<_|v<<y,E=1<<m|p<<_|v<<y,S=f[b],R=f[E];t[x].set(S,R);let w=r[m],P=r[_],I=r[y],D=e[x],U=D.start,k=D.end;U[w]=u[w],U[P]=p?u[P]:d[P],U[I]=v?u[I]:d[I],k[w]=d[w],k[P]=p?u[P]:d[P],k[I]=v?u[I]:d[I],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?d.x:u.x,i.y=p?d.y:u.y,i.z=v?d.z:u.z,this.closestPointToPoint(i,n);let _=i.distanceToSquared(n);if(_<g&&(g=_,l&&l.copy(n),c&&c.copy(i),_<h))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let _=e[v];ya(p,_,n,i);let y=n.distanceToSquared(i);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(i),y<h))return Math.sqrt(y)}}return Math.sqrt(g)}})();var Jd=class extends ys{constructor(){super(()=>new sn)}},gn=new Jd;var va=new A,Qd=new A;function Pg(r,t,e={},n=0,i=1/0){let s=n*n,o=i*i,a=1/0,l=null;if(r.shapecast({boundsTraverseOrder:h=>(va.copy(t).clamp(h.min,h.max),va.distanceToSquared(t)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,va);let d=t.distanceToSquared(va);return d<a&&(Qd.copy(va),a=d,l=u),d<s}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(Qd):e.point=Qd.clone(),e.distance=c,e.faceIndex=l,e}var Yc=parseInt("180")>=169,bw=parseInt("180")<=161,Ks=new A,$s=new A,js=new A,Kc=new ot,$c=new ot,jc=new ot,Ig=new A,Lg=new A,Dg=new A,_a=new A;function Mw(r,t,e,n,i,s,o,a){let l;if(s===Ve?l=r.intersectTriangle(n,e,t,!0,i):l=r.intersectTriangle(t,e,n,s!==Ie,i),l===null)return null;let c=r.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function Ng(r,t,e,n,i,s,o,a,l,c,h){Ks.fromBufferAttribute(t,s),$s.fromBufferAttribute(t,o),js.fromBufferAttribute(t,a);let u=Mw(r,Ks,$s,js,_a,l,c,h);if(u){if(n){Kc.fromBufferAttribute(n,s),$c.fromBufferAttribute(n,o),jc.fromBufferAttribute(n,a),u.uv=new ot;let f=$e.getInterpolation(_a,Ks,$s,js,Kc,$c,jc,u.uv);Yc||(u.uv=f)}if(i){Kc.fromBufferAttribute(i,s),$c.fromBufferAttribute(i,o),jc.fromBufferAttribute(i,a),u.uv1=new ot;let f=$e.getInterpolation(_a,Ks,$s,js,Kc,$c,jc,u.uv1);Yc||(u.uv1=f),bw&&(u.uv2=u.uv1)}if(e){Ig.fromBufferAttribute(e,s),Lg.fromBufferAttribute(e,o),Dg.fromBufferAttribute(e,a),u.normal=new A;let f=$e.getInterpolation(_a,Ks,$s,js,Ig,Lg,Dg,u.normal);u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1),Yc||(u.normal=f)}let d={a:s,b:o,c:a,normal:new A,materialIndex:0};if($e.getNormal(Ks,$s,js,d.normal),u.face=d,u.faceIndex=s,Yc){let f=new A;$e.getBarycoord(_a,Ks,$s,js,f),u.barycoord=f}}return u}function Ug(r){return r&&r.isMaterial?r.side:r}function oo(r,t,e,n,i,s,o){let a=n*3,l=a+0,c=a+1,h=a+2,{index:u,groups:d}=r;r.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:f,normal:g,uv:x,uv1:m}=r.attributes;if(Array.isArray(t)){let p=n*3;for(let v=0,_=d.length;v<_;v++){let{start:y,count:b,materialIndex:E}=d[v];if(p>=y&&p<y+b){let S=Ug(t[E]),R=Ng(e,f,g,x,m,l,c,h,S,s,o);if(R)if(R.faceIndex=n,R.face.materialIndex=E,i)i.push(R);else return R}}}else{let p=Ug(t),v=Ng(e,f,g,x,m,l,c,h,p,s,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function _e(r,t,e,n){let i=r.a,s=r.b,o=r.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),s.x=n.getX(l),s.y=n.getY(l),s.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Og(r,t,e,n,i,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++)oo(l,t,e,h,s,o,a)}function kg(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=oo(a,t,e,u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function Bg(r,t,e,n,i,s,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let d;if(d=h,_e(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function Fg(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,l,c=0,h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){let x=d*2;if(ee(x,a)){let m=le(d,o),p=me(x,a),v=1/0,_=1/0,y=1/0,b=-1/0,E=-1/0,S=-1/0;for(let R=3*m,M=3*(m+p);R<M;R++){let w=n[R],P=i.getX(w),I=i.getY(w),D=i.getZ(w);P<v&&(v=P),P>b&&(b=P),I<_&&(_=I),I>E&&(E=I),D<y&&(y=D),D>S&&(S=D)}return l[d+0]!==v||l[d+1]!==_||l[d+2]!==y||l[d+3]!==b||l[d+4]!==E||l[d+5]!==S?(l[d+0]=v,l[d+1]=_,l[d+2]=y,l[d+3]=b,l[d+4]=E,l[d+5]=S,!0):!1}else{let m=re(d),p=oe(d,o),v=g,_=!1,y=!1;if(t){if(!v){let w=m/8+f/32,P=p/8+f/32;_=t.has(w),y=t.has(P),v=!_&&!y}}else _=!0,y=!0;let b=v||_,E=v||y,S=!1;b&&(S=u(m,f,v));let R=!1;E&&(R=u(p,f,v));let M=S||R;if(M)for(let w=0;w<3;w++){let P=m+w,I=p+w,D=l[P],U=l[P+3],k=l[I],H=l[I+3];l[d+w]=D<k?D:k,l[d+w+3]=U>H?U:H}return M}}}function hn(r,t,e,n,i){let s,o,a,l,c,h,u=1/e.direction.x,d=1/e.direction.y,f=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,p=t[r],v=t[r+3],_=t[r+1],y=t[r+3+1],b=t[r+2],E=t[r+3+2];return u>=0?(s=(p-g)*u,o=(v-g)*u):(s=(v-g)*u,o=(p-g)*u),d>=0?(a=(_-x)*d,l=(y-x)*d):(a=(y-x)*d,l=(_-x)*d),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(b-m)*f,h=(E-m)*f):(c=(E-m)*f,h=(b-m)*f),s>h||c>o)?!1:((c>s||s!==s)&&(s=c),(h<o||o!==o)&&(o=h),s<=i&&o>=n)}function zg(r,t,e,n,i,s,o,a){let{geometry:l,_indirectBuffer:c}=r;for(let h=n,u=n+i;h<u;h++){let d=c?c[h]:h;oo(l,t,e,d,s,o,a)}}function Hg(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:l}=r,c=1/0,h=null;for(let u=n,d=n+i;u<d;u++){let f;f=oo(a,t,e,l?l[u]:u,null,s,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function Vg(r,t,e,n,i,s,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=r,u=t+r;h<u;h++){let d;if(d=e.resolveTriangleIndex(h),_e(o,d*3,l,c),o.needsUpdate=!0,n(o,d,i,s))return!0}return!1}function Gg(r,t,e,n,i,s,o){Zt.setBuffer(r._roots[t]),hn(0,Zt.float32Array,n,s,o)&&tf(0,r,e,n,i,s,o),Zt.clearBuffer()}function tf(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Zt,h=r*2;if(ee(h,l)){let d=le(r,c),f=me(h,l);Og(t,e,n,d,f,i,s,o)}else{let d=re(r);hn(d,a,n,s,o)&&tf(d,t,e,n,i,s,o);let f=oe(r,c);hn(f,a,n,s,o)&&tf(f,t,e,n,i,s,o)}}var ww=["x","y","z"];function Wg(r,t,e,n,i,s){Zt.setBuffer(r._roots[t]);let o=null;return hn(0,Zt.float32Array,n,i,s)&&(o=ef(0,r,e,n,i,s)),Zt.clearBuffer(),o}function ef(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:l}=Zt,c=r*2;if(ee(c,a)){let u=le(r,l),d=me(c,a);return kg(t,e,n,u,d,i,s)}else{let u=Jr(r,l),d=ww[u],g=n.direction[d]>=0,x,m;g?(x=re(r),m=oe(r,l)):(x=oe(r,l),m=re(r));let v=hn(x,o,n,i,s)?ef(x,t,e,n,i,s):null;if(v){let b=v.point[d];if(g?b<=o[m+u]:b>=o[m+u+3])return v}let y=hn(m,o,n,i,s)?ef(m,t,e,n,i,s):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var Zc=new Xt,ao=new sn,lo=new sn,ba=new ft,Xg=new De,Jc=new De;function qg(r,t,e,n){Zt.setBuffer(r._roots[t]);let i=nf(0,r,e,n);return Zt.clearBuffer(),i}function nf(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Zt,l=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),Xg.set(e.boundingBox.min,e.boundingBox.max,n),i=Xg),ee(l,o)){let h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,g=e.attributes.position,x=le(r,a),m=me(l,o);if(ba.copy(n).invert(),e.boundsTree)return ve(r,s,Jc),Jc.matrix.copy(ba),Jc.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Jc.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x*3,y=(m+x)*3;_<y;_+=3)if(_e(lo,_,u,d),lo.needsUpdate=!0,v.intersectsTriangle(lo))return!0;return!1}});{let p=bs(e);for(let v=x*3,_=(m+x)*3;v<_;v+=3){_e(ao,v,u,d),ao.a.applyMatrix4(ba),ao.b.applyMatrix4(ba),ao.c.applyMatrix4(ba),ao.needsUpdate=!0;for(let y=0,b=p*3;y<b;y+=3)if(_e(lo,y,f,g),lo.needsUpdate=!0,ao.intersectsTriangle(lo))return!0}}}else{let h=re(r),u=oe(r,a);return ve(h,s,Zc),!!(i.intersectsBox(Zc)&&nf(h,t,e,n,i)||(ve(u,s,Zc),i.intersectsBox(Zc)&&nf(u,t,e,n,i)))}}var Qc=new ft,sf=new De,Ma=new De,Ew=new A,Sw=new A,Tw=new A,Aw=new A;function Yg(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),sf.set(t.boundingBox.min,t.boundingBox.max,e),sf.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=gn.getPrimitive(),f=gn.getPrimitive(),g=Ew,x=Sw,m=null,p=null;i&&(m=Tw,p=Aw);let v=1/0,_=null,y=null;return Qc.copy(e).invert(),Ma.matrix.copy(Qc),r.shapecast({boundsTraverseOrder:b=>sf.distanceToBox(b),intersectsBounds:(b,E,S)=>S<v&&S<o?(E&&(Ma.min.copy(b.min),Ma.max.copy(b.max),Ma.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>Ma.distanceToBox(R),intersectsBounds:(R,M,w)=>w<v&&w<o,intersectsRange:(R,M)=>{for(let w=R,P=R+M;w<P;w++){_e(f,3*w,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let I=b,D=b+E;I<D;I++){_e(d,3*I,c,l),d.needsUpdate=!0;let U=d.distanceToTriangle(f,g,m);if(U<v&&(x.copy(g),p&&p.copy(m),v=U,_=I,y=w),U<s)return!0}}}});{let S=bs(t);for(let R=0,M=S;R<M;R++){_e(f,3*R,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let w=b,P=b+E;w<P;w++){_e(d,3*w,c,l),d.needsUpdate=!0;let I=d.distanceToTriangle(f,g,m);if(I<v&&(x.copy(g),p&&p.copy(m),v=I,_=w,y=R),I<s)return!0}}}}}),gn.releasePrimitive(d),gn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Qc),x.applyMatrix4(Qc),i.distance=x.sub(i.point).length(),i.faceIndex=y),n)}function Kg(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,l,c=0,h=r._roots;for(let d=0,f=h.length;d<f;d++)s=h[d],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),u(0,c),c+=s.byteLength;function u(d,f,g=!1){let x=d*2;if(ee(x,a)){let m=le(d,o),p=me(x,a),v=1/0,_=1/0,y=1/0,b=-1/0,E=-1/0,S=-1/0;for(let R=m,M=m+p;R<M;R++){let w=3*r.resolveTriangleIndex(R);for(let P=0;P<3;P++){let I=w+P;I=n?n[I]:I;let D=i.getX(I),U=i.getY(I),k=i.getZ(I);D<v&&(v=D),D>b&&(b=D),U<_&&(_=U),U>E&&(E=U),k<y&&(y=k),k>S&&(S=k)}}return l[d+0]!==v||l[d+1]!==_||l[d+2]!==y||l[d+3]!==b||l[d+4]!==E||l[d+5]!==S?(l[d+0]=v,l[d+1]=_,l[d+2]=y,l[d+3]=b,l[d+4]=E,l[d+5]=S,!0):!1}else{let m=re(d),p=oe(d,o),v=g,_=!1,y=!1;if(t){if(!v){let w=m/8+f/32,P=p/8+f/32;_=t.has(w),y=t.has(P),v=!_&&!y}}else _=!0,y=!0;let b=v||_,E=v||y,S=!1;b&&(S=u(m,f,v));let R=!1;E&&(R=u(p,f,v));let M=S||R;if(M)for(let w=0;w<3;w++){let P=m+w,I=p+w,D=l[P],U=l[P+3],k=l[I],H=l[I+3];l[d+w]=D<k?D:k,l[d+w+3]=U>H?U:H}return M}}}function $g(r,t,e,n,i,s,o){Zt.setBuffer(r._roots[t]),hn(0,Zt.float32Array,n,s,o)&&rf(0,r,e,n,i,s,o),Zt.clearBuffer()}function rf(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Zt,h=r*2;if(ee(h,l)){let d=le(r,c),f=me(h,l);zg(t,e,n,d,f,i,s,o)}else{let d=re(r);hn(d,a,n,s,o)&&rf(d,t,e,n,i,s,o);let f=oe(r,c);hn(f,a,n,s,o)&&rf(f,t,e,n,i,s,o)}}var Rw=["x","y","z"];function jg(r,t,e,n,i,s){Zt.setBuffer(r._roots[t]);let o=null;return hn(0,Zt.float32Array,n,i,s)&&(o=of(0,r,e,n,i,s)),Zt.clearBuffer(),o}function of(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:l}=Zt,c=r*2;if(ee(c,a)){let u=le(r,l),d=me(c,a);return Hg(t,e,n,u,d,i,s)}else{let u=Jr(r,l),d=Rw[u],g=n.direction[d]>=0,x,m;g?(x=re(r),m=oe(r,l)):(x=oe(r,l),m=re(r));let v=hn(x,o,n,i,s)?of(x,t,e,n,i,s):null;if(v){let b=v.point[d];if(g?b<=o[m+u]:b>=o[m+u+3])return v}let y=hn(m,o,n,i,s)?of(m,t,e,n,i,s):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var th=new Xt,co=new sn,ho=new sn,wa=new ft,Zg=new De,eh=new De;function Jg(r,t,e,n){Zt.setBuffer(r._roots[t]);let i=af(0,r,e,n);return Zt.clearBuffer(),i}function af(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Zt,l=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),Zg.set(e.boundingBox.min,e.boundingBox.max,n),i=Zg),ee(l,o)){let h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,g=e.attributes.position,x=le(r,a),m=me(l,o);if(wa.copy(n).invert(),e.boundsTree)return ve(r,s,eh),eh.matrix.copy(wa),eh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>eh.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x,y=m+x;_<y;_++)if(_e(ho,3*t.resolveTriangleIndex(_),u,d),ho.needsUpdate=!0,v.intersectsTriangle(ho))return!0;return!1}});{let p=bs(e);for(let v=x,_=m+x;v<_;v++){let y=t.resolveTriangleIndex(v);_e(co,3*y,u,d),co.a.applyMatrix4(wa),co.b.applyMatrix4(wa),co.c.applyMatrix4(wa),co.needsUpdate=!0;for(let b=0,E=p*3;b<E;b+=3)if(_e(ho,b,f,g),ho.needsUpdate=!0,co.intersectsTriangle(ho))return!0}}}else{let h=re(r),u=oe(r,a);return ve(h,s,th),!!(i.intersectsBox(th)&&af(h,t,e,n,i)||(ve(u,s,th),i.intersectsBox(th)&&af(u,t,e,n,i)))}}var nh=new ft,lf=new De,Ea=new De,Cw=new A,Pw=new A,Iw=new A,Lw=new A;function Qg(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),lf.set(t.boundingBox.min,t.boundingBox.max,e),lf.needsUpdate=!0;let a=r.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=gn.getPrimitive(),f=gn.getPrimitive(),g=Cw,x=Pw,m=null,p=null;i&&(m=Iw,p=Lw);let v=1/0,_=null,y=null;return nh.copy(e).invert(),Ea.matrix.copy(nh),r.shapecast({boundsTraverseOrder:b=>lf.distanceToBox(b),intersectsBounds:(b,E,S)=>S<v&&S<o?(E&&(Ea.min.copy(b.min),Ea.max.copy(b.max),Ea.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(t.boundsTree){let S=t.boundsTree;return S.shapecast({boundsTraverseOrder:R=>Ea.distanceToBox(R),intersectsBounds:(R,M,w)=>w<v&&w<o,intersectsRange:(R,M)=>{for(let w=R,P=R+M;w<P;w++){let I=S.resolveTriangleIndex(w);_e(f,3*I,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let D=b,U=b+E;D<U;D++){let k=r.resolveTriangleIndex(D);_e(d,3*k,c,l),d.needsUpdate=!0;let H=d.distanceToTriangle(f,g,m);if(H<v&&(x.copy(g),p&&p.copy(m),v=H,_=D,y=w),H<s)return!0}}}})}else{let S=bs(t);for(let R=0,M=S;R<M;R++){_e(f,3*R,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let w=b,P=b+E;w<P;w++){let I=r.resolveTriangleIndex(w);_e(d,3*I,c,l),d.needsUpdate=!0;let D=d.distanceToTriangle(f,g,m);if(D<v&&(x.copy(g),p&&p.copy(m),v=D,_=w,y=R),D<s)return!0}}}}}),gn.releasePrimitive(d),gn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(nh),x.applyMatrix4(nh),i.distance=x.sub(i.point).length(),i.faceIndex=y),n)}function cf(r,t,e){return r===null?null:(r.point.applyMatrix4(t.matrixWorld),r.distance=r.point.distanceTo(e.ray.origin),r.object=t,r)}var ih=new De,sh=new vn,tx=new A,ex=new ft,nx=new A,hf=["getX","getY","getZ"],rh=class r extends qc{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(s));let a=new r(e,{...n,[ma]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let h=new Kt(t.index,1,!1);e.setIndex(h)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let g=0,x=u.byteLength/32;g<x;g++){let m=8*g,p=2*m;ee(p,f)||(d[m+6]=d[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(s?s[t]:t)*3,h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){let g=o[hf[f]](h),x=o[hf[f]](u),m=o[hf[f]](d),p=g;x<p&&(p=x),m<p&&(p=m);let v=g;x>v&&(v=x),m>v&&(v=m),e[n+f]=p,e[n+f+3]=v}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let d=["getX","getY","getZ"],f=n.offset;for(let g=t,x=t+e;g<x;g++){let p=(s?s[g]:g)*3,v=(g-f)*6,_=p+0,y=p+1,b=p+2;a&&(_=a[_],y=a[y],b=a[b]),l||(_=_*u+h,y=y*u+h,b=b*u+h);for(let E=0;E<3;E++){let S,R,M;l?(S=o[d[E]](_),R=o[d[E]](y),M=o[d[E]](b)):(S=c[_+E],R=c[y+E],M=c[b+E]);let w=S;R<w&&(w=R),M<w&&(w=M);let P=S;R>P&&(P=R),M>P&&(P=M);let I=(P-w)/2,D=E*2;n[v+D+0]=w+I,n[v+D+1]=I+(Math.abs(w)+I)*Zr}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;ex.copy(t.matrixWorld).invert(),sh.copy(e.ray).applyMatrix4(ex),nx.setFromMatrixScale(t.matrixWorld),tx.copy(sh.direction).multiply(nx);let s=tx.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let l=this.raycastFirst(sh,i,o,a);l=cf(l,t,e),l&&n.push(l)}else{let l=this.raycast(sh,i,o,a);for(let c=0,h=l.length;c<h;c++){let u=cf(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?Kg:Fg)(this,t)}raycast(t,e=an,n=0,i=1/0){let s=this._roots,o=[],a=this.indirect?$g:Gg;for(let l=0,c=s.length;l<c;l++)a(this,l,e,t,o,n,i);return o}raycastFirst(t,e=an,n=0,i=1/0){let s=this._roots,o=null,a=this.indirect?jg:Wg;for(let l=0,c=s.length;l<c;l++){let h=a(this,l,e,t,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,i=this._roots,s=this.indirect?Jg:qg;for(let o=0,a=i.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=gn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Vg:Bg});return gn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:s}=n,o=gn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);_e(o,x*3,a,l)}:g=>{_e(o,g*3,a,l)},h=gn.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position,f=t.indirect?g=>{let x=t.resolveTriangleIndex(g);_e(h,x*3,u,d)}:g=>{_e(h,g*3,u,d)};if(s){if(!(t instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(x,m,p,v,_,y,b,E)=>{for(let S=p,R=p+v;S<R;S++){f(S),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let M=x,w=x+m;M<w;M++)if(c(M),o.needsUpdate=!0,s(o,h,M,S,_,y,b,E))return!0}return!1};if(i){let x=i;i=function(m,p,v,_,y,b,E,S){return x(m,p,v,_,y,b,E,S)?!0:g(m,p,v,_,y,b,E,S)}}else i=g}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return ih.set(t.min,t.max,e),ih.needsUpdate=!0,this.shapecast({intersectsBounds:n=>ih.intersectsBox(n),intersectsTriangle:n=>ih.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},s=0,o=1/0){return(this.indirect?Qg:Yg)(this,t,e,n,i,s,o)}closestPointToPoint(t,e={},n=0,i=1/0){return Pg(this,t,e,n,i)}};var Dw=[{n:[0,0,1],up:[0,1,0],text:"TOP",bg:"#2b3139"},{n:[0,0,-1],up:[0,-1,0],text:"BOTTOM",bg:"#2b3139"},{n:[0,-1,0],up:[0,0,1],text:"FRONT",bg:"#262b33"},{n:[0,1,0],up:[0,0,1],text:"BACK",bg:"#262b33"},{n:[1,0,0],up:[0,0,1],text:"RIGHT",bg:"#20252c"},{n:[-1,0,0],up:[0,0,1],text:"LEFT",bg:"#20252c"}],uo=.62,uf=116,Nw=3,Uw=[{dir:[1,0,0],color:"#e5534b",label:"X"},{dir:[0,1,0],color:"#57ab5a",label:"Y"},{dir:[0,0,1],color:"#539bf5",label:"Z"}];function Ow(r){let e=[r[2]>0?"top":r[2]<0?"bottom":"",r[1]<0?"front":r[1]>0?"back":"",r[0]>0?"right":r[0]<0?"left":""].filter(Boolean).join(" ");return e.charAt(0).toUpperCase()+e.slice(1)}var oh=class{constructor(t,e){this.el=t;this.host=e;this.renderer=new zr({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(uf,uf),this.renderer.setClearColor(0,0),t.appendChild(this.renderer.domElement),this.build(),this.installPointer(),document.fonts?.ready.then(()=>{for(let n of this.textures)n.draw(),n.tex.needsUpdate=!0;this.render()})}renderer;scene=new li;cam=new Zn(-2.05,2.05,2.05,-2.05,.1,20);faces=[];textures=[];hl=new Ce;hoverKey="";raycaster=new Os;build(){for(let n of Dw){let i=document.createElement("canvas");i.width=i.height=256;let s=()=>{let u=i.getContext("2d");u.fillStyle=n.bg,u.fillRect(0,0,256,256),u.fillStyle="#c9ced4",u.font='600 44px "IBM Plex Sans", "Segoe UI", sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(n.text,128,132)};s();let o=new as(i);o.colorSpace=Re,o.anisotropy=4,this.textures.push({tex:o,draw:s});let a=new A(...n.n),l=new A(...n.up),c=l.clone().cross(a),h=new ue(new Ui(2,2),new He({map:o}));h.applyMatrix4(new ft().makeBasis(c,l,a).setPosition(a)),h.userData.normal=a,this.faces.push(h),this.scene.add(h)}let t=new Di(new Ds(new ai(2.01,2.01,2.01)),new jn({color:5660780}));this.scene.add(t,this.hl);let e=new A(-1.02,-1.02,-1.02);for(let n of Uw){let i=new A(...n.dir),s=new ye().setFromPoints([e,e.clone().addScaledVector(i,2.4)]);this.scene.add(new Li(s,new jn({color:n.color})));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d");a.fillStyle=n.color,a.font='700 44px "IBM Plex Sans", "Segoe UI", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(n.label,32,34);let l=new Uo(new Rr({map:new as(o),depthTest:!1}));l.position.copy(e).addScaledVector(i,2.66),l.scale.setScalar(.38),this.scene.add(l)}}render(){let t=this.host.camera(),e=t.position.clone().sub(this.host.target());e.lengthSq()<1e-18||(this.cam.position.copy(e.normalize().multiplyScalar(6)),this.cam.up.copy(t.up),this.cam.lookAt(0,0,0),this.renderer.render(this.scene,this.cam))}regionAt(t,e){let n=this.renderer.domElement.getBoundingClientRect();this.raycaster.setFromCamera(new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.cam);let i=this.raycaster.intersectObjects(this.faces,!1)[0];if(!i)return null;let s=i.point,o=i.object.userData.normal;return[s.x,s.y,s.z].map((a,l)=>o.getComponent(l)!==0?o.getComponent(l):a>uo?1:a<-uo?-1:0)}installPointer(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",n=>{if(n.button===0){n.preventDefault(),e={x:n.clientX,y:n.clientY,lx:n.clientX,ly:n.clientY,dragged:!1};try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{if(e){if(!e.dragged&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>Nw&&(e.dragged=!0,this.setHover(null)),e.dragged){let i=2*Math.PI/(uf*3);this.host.orbit(-(n.clientX-e.lx)*i,-(n.clientY-e.ly)*i),e.lx=n.clientX,e.ly=n.clientY}return}this.setHover(this.regionAt(n.clientX,n.clientY))}),t.addEventListener("pointerup",n=>{let i=e;if(e=null,!i||i.dragged)return;let s=this.regionAt(n.clientX,n.clientY);s&&this.host.orient(new A(s[0],s[1],s[2]))}),t.addEventListener("pointerleave",()=>{e||this.setHover(null)})}setHover(t){let e=t?t.join(","):"";if(e!==this.hoverKey){this.hoverKey=e;for(let n of[...this.hl.children])this.hl.remove(n),n.geometry.dispose(),n.material.dispose();if(this.el.title=t?`${Ow(t)}: view from there (click). Drag to rotate.`:"Click a face, edge or corner to view from there. Drag to rotate the view.",t){let n=i=>i<0?[-1,-uo]:i>0?[uo,1]:[-uo,uo];for(let i=0;i<3;i++){if(!t[i])continue;let[s,o]=[0,1,2].filter(g=>g!==i),[a,l]=n(t[s]),[c,h]=n(t[o]),u=(g,x)=>{let m=[0,0,0];return m[i]=t[i]*1.004,m[s]=g,m[o]=x,m},d=[...u(a,c),...u(l,c),...u(l,h),...u(a,c),...u(l,h),...u(a,h)],f=new ye;f.setAttribute("position",new Se(d,3)),this.hl.add(new ue(f,new He({color:15899192,transparent:!0,opacity:.6,side:Ie})))}}this.renderer.domElement.style.cursor=t?"pointer":"grab",this.render()}}screenOf(t){this.render();let e=new A(t[0],t[1],t[2]).project(this.cam),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(e.x+1)/2*n.width,y:n.top+(1-e.y)/2*n.height}}};xe.DEFAULT_UP.set(0,0,1);var kw=.2,Bw=30,ix=[[1/3,1/3,1/3],[.7,.15,.15],[.15,.7,.15],[.15,.15,.7],[.425,.425,.15],[.15,.425,.425],[.425,.15,.425]],sx=7,Fw=9,df=15899192,rx=100,zw=1e5,Hw=855826,Vw=new At(7107194),Gw={0:"left",1:"middle",2:"right"},Ww={left:"LEFT",middle:"MIDDLE",right:"RIGHT"},Zs=-1,Xw=[{dir:[1,0,0],color:15029067,label:"X"},{dir:[0,1,0],color:5745498,label:"Y"},{dir:[0,0,1],color:5479413,label:"Z"}],ah=class r{constructor(t,e={}){this.container=t;this.opts=e;this.renderer=new zr({antialias:!0,preserveDrawingBuffer:!0,alpha:!0,stencil:!0}),this.renderer.localClippingEnabled=!0,this.renderer.setPixelRatio(e.pixelRatio??window.devicePixelRatio),this.renderer.setClearColor(0,0),t.appendChild(this.renderer.domElement),this.paint=document.createElement("canvas"),this.paint.className="v-paint",this.paint.style.pointerEvents="none",t.appendChild(this.paint),this.persp.up.set(0,0,1),this.ortho.up.set(0,0,1),this.scene.add(new Yo(16777215,4478310,1.6));let n=new Us(16777215,2.2);n.position.set(80,-120,200),this.scene.add(n,this.highlight,this.hover,this.marks,this.caps,this.trails,this.axes),this.overlay=document.createElement("div"),this.overlay.className="v-overlay",t.appendChild(this.overlay),this.controls=new Ic(this.camera,this.renderer.domElement),this.controls.enableDamping=!1,this.controls.zoomToCursor=!0,this.controls.minDistance=.05,this.controls.addEventListener("change",()=>{this.fitClip(),this.requestRender()}),this.controls.addEventListener("start",()=>{this.anim?.stop(),this.showPivot(!0)}),this.controls.addEventListener("end",()=>this.showPivot(!1,350)),t.addEventListener("pointerdown",s=>this.routeButton(s),!0);let i=new ye;i.setAttribute("position",new Se([0,0,0],3)),this.pivot=new Ni(i,new ci({color:15132907,size:11,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1})),this.pivot.renderOrder=12,this.pivot.visible=!1,this.scene.add(this.pivot),new ResizeObserver(()=>this.resize()).observe(t),this.resize(),this.installPicking()}renderer;scene=new li;persp=new ke(35,1,.5,2e4);ortho=new Zn(-1,1,1,-1,0,2e4);camera=this.persp;controls;nav="soma";model=null;parts=new Map;highlight=new Ce;hidden=new Set;ghosted=new Set;raycaster=new Os;renderQueued=!1;hasFitted=!1;edges=!0;wire=!1;ghost=!1;axes=new Ce;showAxes=!1;axisItems=[];selectedId=null;selectedIds=new Set;box=null;mode="select";hover=new Ce;marks=new Ce;hoverKey="";lineMats=new Set;overlay;overlayItems=[];tagItems=[];center=new A;radius=1;cube=null;anim=null;pivot;pivotTimer;clip=[];plane=new Ke(new A(1,0,0),0);caps=new Ce;contour=null;contourOf=[];contourDirty=!1;trails=new Ce;showTrails=!0;legs=null;planePick=null;animHidden=new Set;animGhost=new Set;animHighlight=new Set;modelHidden=!1;standIns=[];paint;painter=null;onPick=()=>{};onContext=()=>{};onBox=()=>{};onMeasurePick=()=>{};onMeasureCut=()=>{};async load(t){let e=await new Lc().parseAsync(t,""),n=this.hasFitted?this.visibleSphere():null,i=n?this.sphereInView(n):"out",s=new Map;e.scene.traverse(o=>{let a=o.userData.soma;if(!a)return;let l=[],c=[];o.traverse(h=>{h.isMesh&&l.push(h),h.isLineSegments&&c.push(h)});for(let h of c)h.material=h.material.clone(),h.material.clippingPlanes=this.clip;for(let h of l){let u=h.material.clone();u.clippingPlanes=this.clip,h.material=u,u.polygonOffset=!0,u.polygonOffsetFactor=1,u.polygonOffsetUnits=1,u.userData.baseOpacity=u.opacity,u.userData.baseTransparent=u.transparent,u.userData.seeThrough=a.role==="reference"&&u.opacity<1,u.userData.seeThrough&&(u.depthWrite=!1,h.renderOrder=1)}s.set(a.partId,{group:o,meta:a,meshes:l,lines:c,base:o.position.clone(),offset:new A})}),this.clearCaps(),this.disposeModel(),this.model=e.scene,this.parts=s,this.linkStandIns(),this.scene.add(e.scene);for(let o of[...this.hidden])this.parts.has(o)||this.hidden.delete(o);for(let o of[...this.ghosted])this.parts.has(o)||this.ghosted.delete(o);this.applyVisibility(),this.applyDisplay(),this.highlight.clear(),this.clearGroup(this.hover),this.hoverKey="",this.selectedId&&!this.parts.has(this.selectedId)&&(this.selectedId=null);for(let o of[...this.selectedIds])this.parts.has(o)||this.selectedIds.delete(o);this.applySelection(),this.updateExtent(),this.buildAxes(),!this.hasFitted&&this.parts.size?(this.setView("iso"),this.hasFitted=!0):n&&this.outgrown(n,i)&&this.setView("fit"),this.fitClip(),this.syncSection(),this.requestRender()}outgrown(t,e){let n=this.visibleSphere();if(!n)return!1;let i=n.radius/t.radius;if(i>3||i<1/3)return!0;let s=this.sphereInView(n);return e==="in"&&s!=="in"||e!=="out"&&s==="out"}visibleSphere(){let t=this.bounds();return t.isEmpty()?null:new Fe(t.getCenter(new A),Math.max(t.getSize(new A).length()/2,1))}sphereInView(t){this.camera.updateMatrixWorld();let e=new ft().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),n=new os().setFromProjectionMatrix(e).planes,i=!0;for(let s of[0,1,2,3,5]){let o=n[s].distanceToPoint(t.center);if(o<-t.radius)return"out";s<4&&o<t.radius*.85&&(i=!1)}return i?"in":"part"}clear(){this.clearCaps(),this.disposeModel(),this.parts.clear(),this.linkStandIns(),this.hidden.clear(),this.ghosted.clear(),this.hasFitted=!1,this.highlight.clear(),this.clearGroup(this.hover),this.clearGroup(this.trails),this.setMeasureMarks(null),this.applyStandIns(),this.syncSection(),this.requestRender()}disposeModel(){this.model&&(this.scene.remove(this.model),this.model.traverse(t=>{let e=t;e.geometry?.dispose(),(Array.isArray(e.material)?e.material:e.material?[e.material]:[]).forEach(i=>i.dispose())}),this.model=null)}partList(){return[...this.parts.values()].map(t=>({id:t.meta.partId,name:t.meta.name,role:t.meta.role,group:t.meta.group??null,component:t.meta.component??null,componentGroup:t.meta.componentGroup??null,color:t.meshes[0]?"#"+t.meshes[0].material.color.getHexString():"#888"}))}isVisible(t){return!this.hidden.has(t)}setVisible(t,e){for(let n of typeof t=="string"?[t]:t)e?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isolate(t){let e=new Set(typeof t=="string"?[t]:t);for(let n of this.parts.keys())e.has(n)?this.hidden.delete(n):this.hidden.add(n);this.applyVisibility(),this.requestRender()}isGhosted(t){return this.ghosted.has(t)}setGhosted(t,e){for(let n of typeof t=="string"?[t]:t)e?this.ghosted.add(n):this.ghosted.delete(n);this.applyDisplay(),this.requestRender()}showAll(){this.hidden.clear(),this.applyVisibility(),this.requestRender()}get hiddenCount(){return this.hidden.size}applyVisibility(){for(let[t,e]of this.parts)e.group.visible=!this.hidden.has(t)&&!this.animHidden.has(t)&&!this.modelHidden;this.applyStandIns(),this.syncTrails(),this.syncSection()}ownGhost(t){return this.ghosted.has(t)||this.animGhost.has(t)}applyStandIns(){for(let t of this.standIns){let e=t.part?.meta.partId,n=!e||!this.hidden.has(e)&&!this.animHidden.has(e),i=!!e&&this.ownGhost(e);t.mesh.visible=n;let s=t.mesh.material;s.wireframe=this.wire,s.opacity=i?.18:this.ghost?.35:1,s.transparent=i||this.ghost,s.depthWrite=!i,t.mesh.renderOrder=i?2:0,s.needsUpdate=!0;for(let o of t.lines){o.visible=n&&this.edges;let a=o.material;a.transparent=i,a.opacity=i?.3:1}}}setEdges(t){this.edges=t,this.applyDisplay(),this.requestRender()}setWireframe(t){this.wire=t,this.applyDisplay(),this.requestRender()}setGhost(t){this.ghost=t,this.applyDisplay(),this.requestRender()}setAxes(t){this.showAxes=t,this.buildAxes(),this.fitClip(),this.requestRender()}buildAxes(){this.clearGroup(this.axes);for(let o of this.axisItems)o.el.remove();if(this.axisItems=[],!this.showAxes)return;let t=Math.max(this.radius*.3,1),e=10**Math.floor(Math.log10(t)),n=[1,2,5,10].map(o=>o*e).find(o=>o>=t*.75)??t;for(let o of Xw){let a=o.dir.map(h=>h*n),l=this.fatLines([0,0,0,...a],o.color,2,!1);l.renderOrder=11,this.axes.add(l);let c=document.createElement("div");c.className="v-axis",c.textContent=o.label,c.style.color=`#${o.color.toString(16).padStart(6,"0")}`,this.overlay.appendChild(c),this.axisItems.push({el:c,at:new A(...o.dir.map(h=>h*n*1.08))})}let i=new ye;i.setAttribute("position",new Se([0,0,0],3));let s=new Ni(i,new ci({color:15132907,size:7,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1}));s.renderOrder=11,this.axes.add(s)}applyDisplay(){for(let[t,e]of this.parts){let n=this.ghosted.has(t)||this.animGhost.has(t);for(let i of e.lines){i.visible=this.edges;let s=i.material;s.transparent=n,s.opacity=n?.3:1}for(let i of e.meshes){let s=i.material;s.wireframe=this.wire;let o=s.userData.baseOpacity??1;s.opacity=n?Math.min(o,.18):this.ghost?Math.min(o,.35):o,s.transparent=n||this.ghost||s.userData.baseTransparent;let a=s.userData.seeThrough;s.depthWrite=!n&&!a,i.renderOrder=n?2:a?1:0,s.needsUpdate=!0}}this.applyStandIns(),this.syncSection()}pickSets(){let t=this.modelHidden?this.standIns.flatMap(e=>e.part&&e.mesh.visible?[e.part]:[]):[...this.parts.values()].filter(e=>e.group.visible);return[t.filter(e=>!this.ghosted.has(e.meta.partId)),t.filter(e=>this.ghosted.has(e.meta.partId))]}firstHit(){let[t,e]=this.pickSets();return this.visibleHit(t.flatMap(n=>n.meshes))??this.visibleHit(e.flatMap(n=>n.meshes))}partOf(t){return[...this.parts.values()].find(e=>e.meshes.includes(t))}visibleHit(t){let e=this.raycaster.intersectObjects(t,!1);if(!this.clip.length)return e[0];let n=e.find(l=>!this.clipped(l.point));if(!n?.face)return n;let i=this.raycaster.ray,s=i.intersectPlane(this.plane,new A);if(!s)return n;let o=s.distanceTo(i.origin),a=n.face.normal.clone().transformDirection(n.object.matrixWorld).dot(i.direction)>0;return o<n.distance&&a&&this.capShown(n.object)?{...n,point:s,distance:o,face:null,faceIndex:void 0,cut:!0}:n}capShown(t){let e=this.partOf(t);return e?!!e.cap?.plate.visible||this.standIns.some(n=>n.part===e&&!!n.cap?.plate.visible):this.standIns.some(n=>n.mesh===t&&!!n.cap?.plate.visible)}clipped(t){return this.clip.length>0&&this.plane.distanceToPoint(t)<-Math.max(1e-6,this.radius*1e-7)}bounds(t){let e=new Xt;for(let[n,i]of this.parts)t&&!t.includes(n)||!t&&!i.group.visible||e.expandByObject(i.group);if(!t)for(let n of this.standIns)n.mesh.visible&&e.expandByObject(n.mesh);return e}updateExtent(){let t=this.bounds([...this.parts.keys()]);for(let e of this.standIns)t.expandByObject(e.mesh);t.isEmpty()||(t.getCenter(this.center),this.radius=Math.max(t.getSize(new A).length()/2,1))}setView(t,e){this.viewFrom({iso:new A(.8,-1.2,.9),front:new A(0,-1,0),back:new A(0,1,0),top:new A(0,-1e-4,1),bottom:new A(0,-1e-4,-1),right:new A(1,0,0),left:new A(-1,0,0),fit:this.camera.position.clone().sub(this.controls.target)}[t],e)}viewFrom(t,e,n=1){let i=this.bounds(e);if(i.isEmpty()||t.lengthSq()<1e-18)return;let s=i.getCenter(new A),o=Math.max(i.getSize(new A).length()/2,1),a=t.clone().normalize();Math.abs(a.z)>.99999&&a.set(0,-1e-4,Math.sign(a.z)).normalize();let l=this.fitDist(o)/Math.max(n,.01);this.anim?.stop(),this.placeAt(s,a,l),this.controls.update(),this.fitClip(),this.requestRender()}frame(t,e,n){if(t.lengthSq()<1e-18||!(n>0))return;let i=t.clone().normalize();Math.abs(i.z)>.99999&&i.set(0,-1e-4,Math.sign(i.z)).normalize(),this.anim?.stop(),this.placeAt(e,i,this.fitDist(n)),this.controls.update(),this.fitClip(),this.requestRender()}get halfTan(){return Math.tan(wn.degToRad(this.persp.fov/2))}fitDist(t){let e=Math.min(wn.degToRad(this.persp.fov/2),Math.atan(this.halfTan*this.persp.aspect));return t/Math.sin(e)*1.05}placeAt(t,e,n){this.controls.target.copy(t),this.camera.position.copy(t).addScaledVector(e,n),this.camera===this.ortho&&(this.ortho.zoom=this.ortho.top/Math.max(n*this.halfTan,1e-6),this.ortho.updateProjectionMatrix())}viewDist(){return this.camera===this.ortho?this.ortho.top/this.ortho.zoom/this.halfTan:this.camera.position.distanceTo(this.controls.target)}get projection(){return this.camera===this.ortho?"orthographic":"perspective"}setProjection(t){if(t===this.projection)return;this.anim?.stop();let e=this.controls.target.clone(),n=this.camera.position.clone().sub(e),i=n.lengthSq()>1e-18?n.normalize():new A(.8,-1.2,.9).normalize(),s=this.viewDist()||100;this.camera=t==="orthographic"?this.ortho:this.persp,this.controls.object=this.camera,this.placeAt(e,i,s),this.controls.update(),this.resize(),this.fitClip(),this.requestRender()}setNavigation(t,e){this.nav=t,this.controls.zoomSpeed=e?-1:1}routeButton(t){if(t.pointerType==="touch"||t.target!==this.renderer.domElement)return;if(t.altKey&&t.button===0&&!this.modelHidden&&this.mode==="select"&&!this.planePick){this.controls.mouseButtons={LEFT:Zs,MIDDLE:Zs,RIGHT:Zs},this.startBox(t);return}let e=Gw[t.button];if(!e)return;let n=t.ctrlKey||t.metaKey||t.shiftKey,i=Gm(this.nav,e,t.ctrlKey||t.metaKey?"ctrl":t.shiftKey?"shift":""),s=i==="zoom"?Mn.DOLLY:i==="rotate"?n?Mn.PAN:Mn.ROTATE:i==="pan"?n?Mn.ROTATE:Mn.PAN:Zs;this.controls.mouseButtons={LEFT:Zs,MIDDLE:Zs,RIGHT:Zs,[Ww[e]]:s},t.button===1&&t.preventDefault()}attachCube(t){this.cube=new oh(t,{camera:()=>this.camera,target:()=>this.controls.target,orient:e=>this.orient(e),orbit:(e,n)=>this.orbit(e,n)}),this.cube.render()}orient(t){let e=this.controls.target.clone(),n=this.camera.position.distanceTo(e),i=this.camera.position.clone().sub(e).normalize(),s=t.clone().normalize();Math.abs(s.z)>.999999&&s.set(0,-1e-4,Math.sign(s.z)).normalize();let o=new Pe().setFromUnitVectors(i,s),a=new Pe;this.animate(280,l=>{this.camera.position.copy(e).addScaledVector(i.clone().applyQuaternion(a.clone().slerp(o,l)),n),this.controls.update()})}lookFrom(t){this.orient(new A(t[0],t[1],t[2]))}orbit(t,e){this.anim?.stop();let n=this.controls.target,i=new Pe().setFromUnitVectors(this.camera.up,new A(0,1,0)),s=this.camera.position.clone().sub(n).applyQuaternion(i),o=new cs().setFromVector3(s);o.theta+=t,o.phi=Math.min(Math.PI-1e-4,Math.max(1e-4,o.phi+e)),s.setFromSpherical(o).applyQuaternion(i.invert()),this.camera.position.copy(n).add(s),this.controls.update()}setPivot(t){let e=this.controls.target.clone(),n=this.camera.position.clone(),i=t.clone().sub(e);this.animate(250,s=>{this.controls.target.copy(e).addScaledVector(i,s),this.camera.position.copy(n).addScaledVector(i,s),this.controls.update()}),this.showPivot(!0),this.showPivot(!1,900)}animate(t,e){this.anim?.stop();let n=performance.now(),i=0,s=!1,o=()=>{s=!0,cancelAnimationFrame(i),clearTimeout(c),this.anim===h&&(this.anim=null)},a=()=>{s||(o(),e(1))},l=()=>{if(s)return;let u=Math.min(1,(performance.now()-n)/t);if(u>=1){a();return}e(u<.5?2*u*u:1-(-2*u+2)**2/2),i=requestAnimationFrame(l)},c=setTimeout(a,t+60),h={stop:o};this.anim=h,i=requestAnimationFrame(l)}showPivot(t,e=0){clearTimeout(this.pivotTimer);let n=()=>{this.pivot.visible=t&&this.parts.size>0,this.requestRender()};e?this.pivotTimer=setTimeout(n,e):n()}fitClip(){if(this.camera===this.ortho){this.fitOrtho();return}let t=Math.max(this.camera.position.distanceTo(this.controls.target),.001),e=Math.max(t/200,.001),n=this.showAxes?this.camera.position.length()+this.radius:0,i=Math.max(this.camera.position.distanceTo(this.center)+this.radius*2,n,e*100);(Math.abs(e-this.camera.near)>e*.02||Math.abs(i-this.camera.far)>i*.02)&&(this.camera.near=e,this.camera.far=i,this.camera.updateProjectionMatrix())}fitOrtho(){let t=this.controls.target,e=Math.max(t.distanceTo(this.center),this.showAxes?t.length():0)+this.radius*2+1,n=this.ortho.position.clone().sub(t);n.lengthSq()<1e-18&&n.set(.8,-1.2,.9),n.length()<e&&this.ortho.position.copy(t).addScaledVector(n.normalize(),e);let i=this.ortho.position.distanceTo(this.center)+this.radius*2;(this.ortho.near!==0||Math.abs(i-this.ortho.far)>i*.02)&&(this.ortho.near=0,this.ortho.far=i,this.ortho.updateProjectionMatrix())}focusPart(t){this.parts.has(t)&&this.setView("fit",[t])}static faceOfTriangle(t,e){let n=0,i=t.length-1,s=-1;for(;n<=i;){let o=n+i>>1;t[o].triStart<=e?(s=o,n=o+1):i=o-1}for(;s>=0&&!(e<t[s].triStart+t[s].triCount);)s--;return s>=0?t[s]:null}pickAt(t,e){this.raycaster.setFromCamera(new ot(t,e),this.camera);let n=this.modelHidden?void 0:this.firstHit();if(this.highlight.clear(),!n)return this.selectedId=null,this.selectedIds.clear(),this.applySelection(),this.requestRender(),null;let i=this.partOf(n.object),s=n.faceIndex!=null?r.faceOfTriangle(i.meta.faces,n.faceIndex):null;return this.selectedId=i.meta.partId,this.selectedIds=new Set([i.meta.partId]),this.applySelection(),s&&s.triCount&&this.highlightFace(i,s),this.requestRender(),{partId:i.meta.partId,name:i.meta.name,role:i.meta.role,faceId:s?.id??null,surface:s?.surface??null,area:s?.area??null,point:this.restPoint(i,n.point).toArray().map(o=>+o.toFixed(3)),...n.cut?{cut:!0}:{}}}highlightFace(t,e){let n=t.meshes.find(o=>o.geometry.index);if(!n)return;let i=new ye;i.setAttribute("position",n.geometry.getAttribute("position")),i.setIndex(Array.from(n.geometry.index.array.slice(e.triStart*3,(e.triStart+e.triCount)*3)));let s=new ue(i,new He({color:15899192,transparent:!0,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ie,clippingPlanes:this.clip}));s.renderOrder=2,this.attach(s,n),this.highlight.add(s)}attach(t,e){t.matrixAutoUpdate=!1,t.userData.follow=e,e.updateMatrixWorld(),t.matrix.copy(e.matrixWorld)}follow(){for(let t of[this.highlight,this.hover,this.marks])for(let e of t.children){let n=e.userData.follow;n&&(e.matrix.copy(n.matrixWorld),e.matrixWorldNeedsUpdate=!0)}}installPicking(){let t=this.renderer.domElement,e=null,n=null;t.addEventListener("pointerdown",s=>{e=s.button===0&&!s.altKey?[s.clientX,s.clientY]:null,n=s.button===2?[s.clientX,s.clientY]:null}),t.addEventListener("contextmenu",s=>s.preventDefault()),t.addEventListener("pointerup",s=>{s.button!==2||!n||Math.hypot(s.clientX-n[0],s.clientY-n[1])>4||(n=null,!(this.mode!=="select"||this.planePick)&&this.onContext(this.partAt(s.clientX,s.clientY),s.clientX,s.clientY))}),t.addEventListener("pointerup",s=>{if(!e||s.button!==0||Math.hypot(s.clientX-e[0],s.clientY-e[1])>4)return;if(this.planePick){let a=this.planePick;this.pickPlane(null),a(this.planeAt(s.clientX,s.clientY));return}if(this.mode==="measure"){let a=this.probeAt(s.clientX,s.clientY);a==="cut"?this.onMeasureCut():this.onMeasurePick(a);return}let o=t.getBoundingClientRect();this.onPick(this.pickAt((s.clientX-o.left)/o.width*2-1,-((s.clientY-o.top)/o.height)*2+1),{shift:s.shiftKey,ctrl:s.ctrlKey||s.metaKey})});let i=null;t.addEventListener("pointermove",s=>{this.mode!=="measure"&&!this.planePick||s.buttons||(i||requestAnimationFrame(()=>{let o=i;if(i=null,!!o)if(this.planePick){let a=this.planeAt(o[0],o[1]);this.showHover(a?{partId:a.partId,name:a.name,kind:"face",id:a.faceId,type:a.surface,size:null,point:a.point}:null)}else this.mode==="measure"&&this.showHover(this.probe(o[0],o[1]))}),i=[s.clientX,s.clientY])}),t.addEventListener("pointerleave",()=>this.showHover(null)),t.addEventListener("dblclick",s=>{let o=t.getBoundingClientRect();this.raycaster.setFromCamera(new ot((s.clientX-o.left)/o.width*2-1,-((s.clientY-o.top)/o.height)*2+1),this.camera);let a=this.firstHit();a&&this.setPivot(a.point.clone())})}setMode(t){this.mode=t,this.updateCursor(),t!=="measure"&&this.showHover(null)}updateCursor(){this.renderer.domElement.style.cursor=this.mode==="measure"||this.planePick?"crosshair":""}probe(t,e){let n=this.probeAt(t,e);return n==="cut"?null:n}probeAt(t,e){let i=this.renderer.domElement.getBoundingClientRect();if(!i.width||!i.height)return null;let s=t-i.left,o=e-i.top;this.camera.updateMatrixWorld();let[a,l]=this.pickSets();return this.probeIn(s,o,i.width,i.height,a)??this.probeIn(s,o,i.width,i.height,l)}probeIn(t,e,n,i,s){if(!s.length)return null;let o=s.flatMap(f=>f.meshes);this.raycaster.setFromCamera(new ot(t/n*2-1,-(e/i)*2+1),this.camera);let a=this.visibleHit(o),l=this.nearestVertex(t,e,n,i,s,o);if(l)return l;let c=this.nearestEdge(t,e,n,i,s,o);if(c)return c;let h=this.nearestContour(t,e,n,i,s,o);if(h)return h;if(!a)return null;if(a.cut)return"cut";let u=this.partOf(a.object),d=a.faceIndex!=null?r.faceOfTriangle(u.meta.faces,a.faceIndex):null;return d?{partId:u.meta.partId,name:u.meta.name,kind:"face",id:d.id,type:d.surface,size:d.area??null,point:a.point.toArray()}:null}occluded(t,e){let n=this.camera.position,i=n.distanceTo(t);if(this.camera===this.ortho){let o=this.ortho.getWorldDirection(new A);i=o.dot(t.clone().sub(n)),n=t.clone().addScaledVector(o,-i)}this.raycaster.set(n,t.clone().sub(n).normalize());let s=this.visibleHit(e);return!!s&&s.distance<i-Math.max(.5,i*.002)}nearestVertex(t,e,n,i,s,o){let a=new A,l=new A,c=[];for(let h of s)if(!(!h.meta.vertices?.length||!h.lines.some(u=>u.visible))){h.group.updateMatrixWorld();for(let u of h.meta.vertices){if(a.set(u.p[0],u.p[1],u.p[2]).applyMatrix4(h.group.matrixWorld),this.clipped(a)||(l.copy(a).project(this.camera),l.z>1))continue;let d=Math.hypot((l.x+1)/2*n-t,(1-l.y)/2*i-e);d<=Fw&&c.push({part:h,vx:u,d,point:a.clone()})}}c.sort((h,u)=>h.d-u.d);for(let h of c.slice(0,8))if(!this.occluded(h.point,o))return{partId:h.part.meta.partId,name:h.part.meta.name,kind:"vertex",id:h.vx.id,type:"VERTEX",size:null,point:h.point.toArray()};return null}nearestEdge(t,e,n,i,s,o){let a=new A,l=new A,c=new A,h=new A,u=[];for(let d of s)if(d.meta.edges?.length)for(let f of d.lines){if(!f.visible)continue;let g=f.geometry.getAttribute("position");f.updateMatrixWorld();for(let x=0;x+1<g.count;x+=2){if(a.fromBufferAttribute(g,x).applyMatrix4(f.matrixWorld),l.fromBufferAttribute(g,x+1).applyMatrix4(f.matrixWorld),c.copy(a).project(this.camera),h.copy(l).project(this.camera),c.z>1||h.z>1)continue;let m=(c.x+1)/2*n,p=(1-c.y)/2*i,v=(h.x+1)/2*n,_=(1-h.y)/2*i,y=v-m,b=_-p,E=y*y+b*b,S=E?Math.max(0,Math.min(1,((t-m)*y+(e-p)*b)/E)):0,R=Math.hypot(t-m-S*y,e-p-S*b);R<=sx&&u.push({part:d,seg:x/2,d:R,point:a.clone().lerp(l,S)})}}u.sort((d,f)=>d.d-f.d);for(let d of u.slice(0,8)){if(this.clipped(d.point)||this.occluded(d.point,o))continue;let f=r.edgeOfSegment(d.part.meta.edges,d.seg);if(f)return{partId:d.part.meta.partId,name:d.part.meta.name,kind:"edge",id:f.id,type:f.curve,size:f.length??null,point:d.point.toArray()}}return null}nearestContour(t,e,n,i,s,o){if(!this.clip.length||(this.prepareSection(),!this.contour))return null;let a=this.contour.geometry.getAttribute("instanceStart"),l=this.contour.geometry.getAttribute("instanceEnd"),c=new Set(s),h=new A,u=new A,d=new A,f=new A,g=[];for(let x=0;x<this.contourOf.length;x++){let m=this.contourOf[x].part;if(!m||!c.has(m)||(h.fromBufferAttribute(a,x),u.fromBufferAttribute(l,x),d.copy(h).project(this.camera),f.copy(u).project(this.camera),d.z>1||f.z>1))continue;let p=(d.x+1)/2*n,v=(1-d.y)/2*i,_=(f.x+1)/2*n,y=(1-f.y)/2*i,b=_-p,E=y-v,S=b*b+E*E,R=S?Math.max(0,Math.min(1,((t-p)*b+(e-v)*E)/S)):0,M=Math.hypot(t-p-R*b,e-v-R*E);M<=sx&&g.push({k:x,d:M,point:h.clone().lerp(u,R)})}g.sort((x,m)=>x.d-m.d);for(let x of g.slice(0,8)){if(this.occluded(x.point,o))continue;let{part:m,face:p}=this.contourOf[x.k],v=m?.meta.faces.find(_=>_.id===p);if(!(!m||!v))return{partId:m.meta.partId,name:m.meta.name,kind:"face",id:v.id,type:v.surface,size:v.area??null,point:x.point.toArray()}}return null}static edgeOfSegment(t,e){let n=0,i=t.length-1,s=-1;for(;n<=i;){let o=n+i>>1;t[o].segStart<=e?(s=o,n=o+1):i=o-1}return s>=0&&e<t[s].segStart+t[s].segCount?t[s]:null}showHover(t){let e=t?`${t.partId}|${t.kind}|${t.id}`:"";e!==this.hoverKey&&(this.hoverKey=e,this.clearGroup(this.hover),t&&this.addEntity(this.hover,t.partId,t.kind,t.id,16777215,.22,2),this.requestRender())}setMeasureMarks(t){this.clearGroup(this.marks);for(let e of this.overlayItems)e.el.remove();if(this.overlayItems=[],t){for(let e of t.entities)this.addEntity(this.marks,e.partId,e.kind,e.id,df,.5,3);for(let e of t.lines)this.marks.add(this.fatLines([...e.a,...e.b],e.primary?df:15132907,e.primary?2.5:1.5,!e.primary));for(let e of t.points)this.addOverlay("v-pt","",e);t.label&&this.addOverlay("v-label",t.label.text,t.label.at)}this.requestRender()}addOverlay(t,e,n){let i=document.createElement("div");i.className=t,i.textContent=e,this.overlay.appendChild(i),this.overlayItems.push({el:i,at:new A(...n)})}addEntity(t,e,n,i,s,o,a){let l=this.parts.get(e);if(!l)return;if(n==="vertex"){let g=l.meta.vertices?.find(v=>v.id===i);if(!g)return;let x=new ye;x.setAttribute("position",new Se(g.p.slice(0,3),3));let m=new ci({color:s,size:6+a*3,sizeAttenuation:!1,map:r.dot(),transparent:!0,alphaTest:.2,depthTest:!1}),p=new Ni(x,m);p.renderOrder=11,this.attach(p,l.group),t.add(p);return}if(n==="face"){let g=l.meta.faces.find(b=>b.id===i),x=l.meshes.find(b=>b.geometry.index);if(!g||!g.triCount||!x)return;let m=x.geometry.getAttribute("position"),p=x.geometry.index,v=new Float32Array(g.triCount*9);for(let b=0;b<g.triCount*3;b++){let E=p.getX(g.triStart*3+b);v[b*3]=m.getX(E),v[b*3+1]=m.getY(E),v[b*3+2]=m.getZ(E)}let _=new ye;_.setAttribute("position",new Kt(v,3));let y=new ue(_,new He({color:s,transparent:!0,opacity:o,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ie,clippingPlanes:this.clip}));y.renderOrder=3,this.attach(y,x),t.add(y);return}let c=l.meta.edges?.find(g=>g.id===i),h=l.lines[0];if(!c||!h)return;let u=h.geometry.getAttribute("position"),d=[];for(let g=c.segStart;g<c.segStart+c.segCount;g++)for(let x of[g*2,g*2+1])d.push(u.getX(x),u.getY(x),u.getZ(x));let f=this.fatLines(d,s,a,!1,!0);this.attach(f,h),t.add(f)}static dotTexture=null;static dot(){if(!r.dotTexture){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d");e.beginPath(),e.arc(32,32,26,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.lineWidth=8,e.strokeStyle="rgba(0,0,0,0.65)",e.stroke(),r.dotTexture=new as(t)}return r.dotTexture}fatLines(t,e,n,i,s=!1){let o=new gs;o.setPositions(t);let a=new Xi({color:e,linewidth:n,depthTest:!1,transparent:!0,dashed:i,dashSize:1.2,gapSize:.9});s&&(a.clippingPlanes=this.clip),a.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(a);let l=new jr(o,a);return i&&l.computeLineDistances(),l.renderOrder=10,l}clearGroup(t){for(let e of[...t.children]){t.remove(e);let n=e;n.geometry?.dispose();let i=n.material;i&&(i instanceof Xi&&this.lineMats.delete(i),i.dispose())}}setTags(t){for(let e of this.tagItems)e.el.remove();this.tagItems=(t??[]).map(e=>({el:e.el,at:new A(...e.at)}));for(let e of this.tagItems)this.overlay.appendChild(e.el);this.requestRender()}placeOverlay(){if(!this.overlayItems.length&&!this.tagItems.length&&!this.axisItems.length)return;let t=this.container.clientWidth,e=this.container.clientHeight,n=new A;for(let i of[...this.overlayItems,...this.tagItems,...this.axisItems]){n.copy(i.at).project(this.camera);let s=n.z>1||n.x<-1.2||n.x>1.2||n.y<-1.2||n.y>1.2;i.el.hidden=s,s||(i.el.style.transform=`translate(${(n.x+1)/2*t}px, ${(1-n.y)/2*e}px)`)}}select(t){this.setSelection(t?[t]:[],t)}setSelection(t,e){(e!==this.selectedId||t.length!==1)&&this.highlight.clear(),this.selectedIds=new Set(t.filter(n=>this.parts.has(n))),this.selectedId=e&&this.selectedIds.has(e)?e:null,this.applySelection(),this.requestRender()}get selectionIds(){return[...this.selectedIds]}partAt(t,e){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;if(this.modelHidden){let s=this.pickLayer(t,e);return s?this.standIns.find(o=>o.mesh===s.object)?.part?.meta.partId??null:null}this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();return i?this.partOf(i.object)?.meta.partId??null:null}startBox(t){let e=this.container.getBoundingClientRect(),n=document.createElement("div");n.className="v-box",this.container.appendChild(n),this.box={x:t.clientX-e.left,y:t.clientY-e.top,el:n,id:t.pointerId};let i=this.renderer.domElement;try{i.setPointerCapture(t.pointerId)}catch{}let s=a=>this.drawBox(a.clientX-e.left,a.clientY-e.top),o=a=>{i.removeEventListener("pointermove",s),i.removeEventListener("pointerup",o),i.removeEventListener("pointercancel",o);let l=this.box;if(this.box=null,n.remove(),!l||a.type==="pointercancel")return;let c=a.clientX-e.left,h=a.clientY-e.top;Math.hypot(c-l.x,h-l.y)<4||this.onBox(this.partsInRect(Math.min(l.x,c),Math.min(l.y,h),Math.max(l.x,c),Math.max(l.y,h),c<l.x),a.shiftKey||a.ctrlKey||a.metaKey)};i.addEventListener("pointermove",s),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),this.drawBox(this.box.x,this.box.y)}drawBox(t,e){let n=this.box;n&&(n.el.style.left=`${Math.min(n.x,t)}px`,n.el.style.top=`${Math.min(n.y,e)}px`,n.el.style.width=`${Math.abs(t-n.x)}px`,n.el.style.height=`${Math.abs(e-n.y)}px`,n.el.classList.toggle("cross",t<n.x))}partsInRect(t,e,n,i,s){let o=this.container.clientWidth,a=this.container.clientHeight;this.camera.updateMatrixWorld();let l=new A,c=new Set;for(let[h,u]of this.parts){if(!u.group.visible)continue;let d=!1,f=!0,g=0;for(let x of u.meshes){let m=x.geometry.getAttribute("position");if(!m)continue;x.updateMatrixWorld();let p=Math.max(1,Math.floor(m.count/3e3));for(let v=0;v<m.count;v+=p){l.fromBufferAttribute(m,v).applyMatrix4(x.matrixWorld).project(this.camera);let _=(l.x+1)/2*o,y=(1-l.y)/2*a,b=l.z<=1&&_>=t&&_<=n&&y>=e&&y<=i;if(g++,b?d=!0:f=!1,s&&d||!s&&!f)break}if(s&&d||!s&&!f)break}g&&(s?d:f)&&c.add(h)}if(s)for(let u=0;u<=12;u++)for(let d=0;d<=12;d++){let f=t+(n-t)*u/12,g=e+(i-e)*d/12;this.raycaster.setFromCamera(new ot(f/o*2-1,-(g/a)*2+1),this.camera);let x=this.firstHit(),m=x?this.partOf(x.object)?.meta.partId:void 0;m&&c.add(m)}return[...this.parts.keys()].filter(h=>c.has(h))}applySelection(){for(let[t,e]of this.parts)for(let n of e.meshes){let i=n.material;i.emissive?.setHex(this.selectedIds.has(t)?5910016:0);let s=i.userData.baseColor,o=s instanceof At?s:i.userData.baseColor=i.color.clone();this.animHighlight.has(t)?i.color.copy(o).lerp(r.highlightColor,.65):i.color.copy(o)}}get selection(){return this.selectedId}resize(){let t=this.container.clientWidth,e=this.container.clientHeight;if(!t||!e)return;this.renderer.setSize(t,e,!1);let n=this.renderer.getPixelRatio();this.paint.width=Math.round(t*n),this.paint.height=Math.round(e*n);for(let i of this.lineMats)i.resolution.set(t,e);this.persp.aspect=t/e,this.persp.updateProjectionMatrix(),this.ortho.left=-t/e,this.ortho.right=t/e,this.ortho.updateProjectionMatrix(),this.requestRender()}requestRender(){this.renderQueued||(this.renderQueued=!0,requestAnimationFrame(()=>{this.renderQueued=!1,this.pivot.position.copy(this.controls.target),this.prepareSection(),this.renderer.render(this.scene,this.camera),this.placeOverlay(),this.paintLive(),this.cube?.render()}))}snapshot(){let t=this.selectedId,e=this.selectedIds;this.selectedId=null,this.selectedIds=new Set,this.applySelection(),this.highlight.visible=!1,this.hover.visible=!1,this.marks.visible=!1;let n=this.pivot.visible;this.pivot.visible=!1,this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=document.createElement("canvas");try{this.paintSnapshot(i)}finally{this.selectedId=t,this.selectedIds=e,this.applySelection(),this.highlight.visible=!this.modelHidden,this.hover.visible=!0,this.marks.visible=!0,this.pivot.visible=n,this.requestRender()}return i}paintSnapshot(t){let e=this.renderer.domElement;t.width=e.width,t.height=e.height;let n=t.getContext("2d");if(!n||!t.width||!t.height)return;let i=t.width,s=t.height,o=i*.52,a=s*.44,l=Math.min(o,i-o)/Math.min(a,s-a),c=Math.hypot(Math.max(o,i-o)/l,Math.max(a,s-a)),h=c*l;n.save(),n.translate(o,a),n.scale(1,c/h);let u=n.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,"#272c34"),u.addColorStop(.6,"#1b1e23"),u.addColorStop(1,"#16181c"),n.fillStyle=u,n.fillRect(-o,-a*h/c,i,s*h/c),n.restore(),n.drawImage(e,0,0),this.painter&&this.painter(n,i,s,d=>this.project(d,i,s))}thumbnail(t=360,e=240){let n=this.renderer.domElement;if(!this.parts.size||!n.width||!n.height)return null;let i=this.clip.length>0;i&&(this.clip.length=0,this.caps.visible=!1,this.contour&&(this.contour.visible=!1)),this.renderer.render(this.scene,this.camera),i&&(this.clip.push(this.plane),this.caps.visible=!0,this.contour&&(this.contour.visible=!0),this.requestRender());let s=document.createElement("canvas");s.width=t,s.height=e;let o=s.getContext("2d");if(!o)return null;let a=o.createRadialGradient(t/2,e*.45,0,t/2,e*.45,t*.7);a.addColorStop(0,"#272c34"),a.addColorStop(1,"#1b1e23"),o.fillStyle=a,o.fillRect(0,0,t,e);let l=Math.min(t/n.width,e/n.height),c=n.width*l,h=n.height*l;return o.drawImage(n,0,0,n.width,n.height,(t-c)/2,(e-h)/2,c,h),s.toDataURL("image/jpeg",.82)}setSection(t){t?(this.plane.normal.set(t.normal[0],t.normal[1],t.normal[2]).normalize(),this.plane.constant=t.constant,this.clip.length||this.clip.push(this.plane)):this.clip.length=0,this.syncSection(),this.requestRender()}get section(){return this.clip.length?{normal:this.plane.normal.toArray(),constant:this.plane.constant}:null}extent(t,e){let n=new A(t[0],t[1],t[2]).normalize(),i=1/0,s=-1/0,o=a=>{for(let l of a){let c=l.pos;for(let h=0;h<c.length;h+=3){let u=n.x*c[h]+n.y*c[h+1]+n.z*c[h+2];u<i&&(i=u),u>s&&(s=u)}}};for(let[a,l]of this.parts)(e?!e.includes(a):!l.group.visible)||o(this.worldOf(l));if(!e)for(let a of this.standIns)a.mesh.visible&&o(this.standInWorld(a));return i<=s?[i,s]:null}pickPlane(t){this.planePick=t,this.updateCursor(),t||this.showHover(null)}get pickingPlane(){return!!this.planePick}planeAt(t,e){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera);let i=this.firstHit();if(!i||i.cut||!i.face||i.faceIndex==null)return null;let s=this.partOf(i.object),o=r.faceOfTriangle(s.meta.faces,i.faceIndex);if(!o)return null;let a=i.face.normal.clone().transformDirection(i.object.matrixWorld),l=a.toArray().map(h=>Math.abs(h)<1e-6?0:Math.abs(Math.abs(h)-1)<1e-6?Math.sign(h):h);a.fromArray(l).normalize();let c=o.center&&o.surface==="PLANE"?new A(...o.center).applyMatrix4(s.group.matrixWorld):i.point;return{partId:s.meta.partId,name:s.meta.name,faceId:o.id,surface:o.surface,normal:a.toArray(),point:c.toArray()}}worldOf(t){return t.world||(t.group.updateMatrixWorld(!0),t.world=r.worldTriangles(t.meshes,t.meshes.find(e=>e.geometry.index))),t.world}standInWorld(t){return t.world||(t.mesh.updateWorldMatrix(!0,!1),t.world=r.worldTriangles([t.mesh])),t.world}static worldTriangles(t,e){let n=new A;return t.map(i=>{let s=i.geometry.getAttribute("position"),o=new Float32Array(s.count*3);for(let l=0;l<s.count;l++)n.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),o[l*3]=n.x,o[l*3+1]=n.y,o[l*3+2]=n.z;let a=i.geometry.index?i.geometry.index.array:Array.from({length:s.count},(l,c)=>c);return{pos:o,idx:a,faces:i===e}})}syncSection(){let t=this.clip.length>0,e=0,n=(i,s)=>{for(let o of i.stencils)o.visible=s,o.renderOrder=rx+2*e;i.plate.visible=s,i.plate.renderOrder=rx+2*e+1,s&&e++};for(let[i,s]of this.parts){let o=s.meshes[0]?.material,a=t&&!this.wire&&s.group.visible&&s.meta.solid!==!1&&!this.ghosted.has(i)&&!!o&&!o.userData.baseTransparent;a&&!s.cap&&(s.cap=this.makeCap(s.meshes,o.color)),s.cap&&n(s.cap,a)}for(let i of this.standIns){let s=t&&!this.wire&&i.mesh.visible&&i.part?.meta.solid!==!1&&!(i.part&&this.ownGhost(i.part.meta.partId));s&&!i.cap&&(i.cap=this.makeCap([i.mesh],Vw)),i.cap&&n(i.cap,s)}t&&this.placeCaps(),this.contourDirty=!0}makeCap(t,e){let n=[];for(let l of t)for(let c of[!0,!1]){let h=c?fu:pu,u=new He({side:c?Ve:an,depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Ro,stencilFail:h,stencilZFail:h,stencilZPass:h});u.clippingPlanes=this.clip;let d=new ue(l.geometry,u);d.raycast=()=>{},l.add(d),n.push(d)}let i=new He({color:e.clone().multiplyScalar(.72),side:Ie,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,stencilWrite:!0,stencilRef:0,stencilFunc:mu,stencilFail:oa,stencilZFail:oa,stencilZPass:oa}),s=window.devicePixelRatio||1,o=new A(this.caps.children.length%2?-1:1,7*s,.6*s);i.onBeforeCompile=l=>{l.uniforms.uHatch={value:o},l.fragmentShader=`uniform vec3 uHatch;
`+l.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float hu = (gl_FragCoord.x * uHatch.x + gl_FragCoord.y) * 0.70710678;
        float hd = abs(mod(hu, uHatch.y) - 0.5 * uHatch.y);
        gl_FragColor.rgb *= 1.0 - 0.45 * smoothstep(0.5 * uHatch.y - uHatch.z - 0.6, 0.5 * uHatch.y - uHatch.z + 0.6, hd);`)};let a=new ue(r.plateGeometry,i);return a.raycast=()=>{},a.onAfterRender=l=>l.clearStencil(),this.caps.add(a),{stencils:n,plate:a}}static plateGeometry=new Ui(1,1);placeCaps(){let t=this.plane.projectPoint(this.center,new A),e=new Pe().setFromUnitVectors(new A(0,0,1),this.plane.normal),n=this.radius*4;for(let i of this.caps.children)i.position.copy(t),i.quaternion.copy(e),i.scale.set(n,n,1)}clearCaps(){for(let t of[...this.parts.values(),...this.standIns])t.cap&&(r.dropCap(t.cap),t.cap=void 0);this.caps.clear(),this.setContour(null)}static dropCap(t){for(let e of t.stencils)e.removeFromParent(),e.material.dispose();t.plate.removeFromParent(),t.plate.material.dispose()}prepareSection(){this.contourDirty&&(this.contourDirty=!1,this.setContour(this.clip.length?this.computeContour():null))}computeContour(){let t=this.plane.normal,e=this.plane.constant,n=[],i=[],s=(a,l,c,h,u)=>{let d=h/(h-u);n.push(a[l]+(a[c]-a[l])*d,a[l+1]+(a[c+1]-a[l+1])*d,a[l+2]+(a[c+2]-a[l+2])*d)},o=(a,l)=>{for(let c of a){let{pos:h,idx:u}=c,d=null;for(let f=0;f+2<u.length;f+=3){let g=u[f]*3,x=u[f+1]*3,m=u[f+2]*3,p=t.x*h[g]+t.y*h[g+1]+t.z*h[g+2]+e,v=t.x*h[x]+t.y*h[x+1]+t.z*h[x+2]+e,_=t.x*h[m]+t.y*h[m+1]+t.z*h[m+2]+e,y=p>=0,b=v>=0,E=_>=0;if(y===b&&b===E)continue;y!==b&&s(h,g,x,p,v),b!==E&&s(h,x,m,v,_),E!==y&&s(h,m,g,_,p);let S=f/3;l&&c.faces&&!(d&&S>=d.triStart&&S<d.triStart+d.triCount)&&(d=r.faceOfTriangle(l.meta.faces,S)),i.push({part:l,face:l&&c.faces&&d?d.id:-1})}}};for(let[a,l]of this.parts)!l.group.visible||this.ghosted.has(a)||o(this.worldOf(l),l);for(let a of this.standIns)!a.mesh.visible||a.part&&this.ownGhost(a.part.meta.partId)||o(this.standInWorld(a),null);return{flat:n,of:i}}setContour(t){if(this.contour&&(this.scene.remove(this.contour),this.contour.geometry.dispose(),this.lineMats.delete(this.contour.material),this.contour.material.dispose(),this.contour=null),this.contourOf=t?.of??[],!t||!t.flat.length)return;let e=new gs;e.setPositions(t.flat);let n=new Xi({color:Hw,linewidth:1.6});n.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(n),this.contour=new jr(e,n),this.contour.renderOrder=zw,this.contour.raycast=()=>{},this.scene.add(this.contour)}explodeParts(){return[...this.parts.values()].map(t=>{let e=new Xt().setFromObject(t.group).translate(t.offset.clone().negate()),n=t.meta.axis,i=Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&Math.hypot(n[0],n[1],n[2])>1e-9?new A(n[0],n[1],n[2]).normalize():null,s=null;if(i){let h=1/0,u=-1/0,d=i.dot(t.offset);for(let f of this.worldOf(t))for(let g=0;g<f.pos.length;g+=3){let x=i.x*f.pos[g]+i.y*f.pos[g+1]+i.z*f.pos[g+2]-d;x<h&&(h=x),x>u&&(u=x)}h<=u&&(s=[h,u])}let o=[],a=h=>{if(!Array.isArray(h)||h.length!==3||!h.every(Number.isFinite))return;let u=Math.hypot(h[0],h[1],h[2]);if(u<1e-9)return;let d=h.map(f=>f/u);o.some(f=>Math.abs(f[0]*d[0]+f[1]*d[1]+f[2]*d[2])>.9995)||o.push(d)},l=t.meta.faces.filter(h=>h.surface==="PLANE"&&h.normal&&h.area),c=Math.max(0,...l.map(h=>h.area));for(let h of t.meta.faces)(h.surface==="CYLINDER"||h.surface==="CONE")&&a(h.axis);for(let h of l)h.area>=kw*c&&a(h.normal);return{id:t.meta.partId,group:t.meta.group??null,role:t.meta.role,min:e.min.toArray(),max:e.max.toArray(),axis:i?i.toArray():null,span:s,dirs:o}})}async explodeRays(t,e,n,i,s={}){let o=performance.now(),a=()=>performance.now()-o>=Bw,l=async K=>(s.progress?.(K),await new Promise(J=>setTimeout(J,0)),o=performance.now(),!s.signal?.aborted),c=t.flatMap(K=>{let J=this.parts.get(K);return J?[{id:K,p:J,w:this.worldOf(J)}]:[]}),h=0,u=0;for(let K of c)for(let J of K.w)h+=J.pos.length/3,u+=J.idx.length;let d=new Float32Array(h*3),f=new Uint32Array(u),g=[],x=[],m=0,p=0;for(let K of c){g.push(m);let J=p,rt=K.p.offset;for(let _t of K.w){for(let Pt=0;Pt<_t.pos.length;Pt+=3)d[m*3+Pt]=_t.pos[Pt]-rt.x,d[m*3+Pt+1]=_t.pos[Pt+1]-rt.y,d[m*3+Pt+2]=_t.pos[Pt+2]-rt.z;for(let Pt=0;Pt<_t.idx.length;Pt++)f[p+Pt]=_t.idx[Pt]+m;m+=_t.pos.length/3,p+=_t.idx.length}x.push({id:K.id,i0:J,i1:p})}let v=K=>{let J=0,rt=g.length-1;for(;J<rt;){let _t=J+rt+1>>1;g[_t]<=K?J=_t:rt=_t-1}return c[J].id},_=e.map(()=>new Map);if(!u)return _;if(!await l(0))return null;let y=f.slice(),b=new ye;b.setAttribute("position",new Kt(d,3)),b.setIndex(new Kt(f,1));let E=new rh(b),S=x.reduce((K,J)=>{let rt=(J.i1-J.i0)/3;return K+(rt?Math.ceil(rt/Math.max(1,Math.ceil(rt/i.samples))):0)},0)||1,R=0,M=(K,J,rt,_t,Pt,ne)=>{let Ot=K.get(J);Ot||(Ot=new Map,K.set(J,Ot));let X=Ot.get(rt);X?(X.dist=Math.min(X.dist,_t),X.touch+=Pt,X.inside+=ne):Ot.set(rt,{dist:_t,touch:Pt,inside:ne})},w=new Set,P=e.map(K=>new A(K[0],K[1],K[2]).normalize()),I=new vn,D=new A,U=new A,k=new A,H=new A,$=new A,G=new A;for(let K of x){let J=(K.i1-K.i0)/3;if(!J)continue;let rt=Math.max(1,Math.min(ix.length,Math.floor(i.samples/J))),_t=Math.max(1,Math.ceil(J/i.samples));for(let Pt=0;Pt<J;Pt+=_t){if(a()&&!await l(R/S))return b.dispose(),null;R++;let ne=K.i0+Pt*3;D.fromArray(d,y[ne]*3),U.fromArray(d,y[ne+1]*3),k.fromArray(d,y[ne+2]*3),H.subVectors(U,D).cross($.subVectors(k,D));let Ot=H.length();if(!(Ot<1e-12)){H.divideScalar(Ot);for(let X=0;X<rt;X++){let[Z,pt,It]=ix[X];G.set(0,0,0).addScaledVector(D,Z).addScaledVector(U,pt).addScaledVector(k,It).addScaledVector(H,-i.eps);for(let gt=0;gt<P.length;gt++){I.origin.copy(G),I.direction.copy(P[gt]),w.clear();for(let Bt of E.raycast(I,Ie).sort((de,N)=>de.distance-N.distance)){if(!Bt.face)continue;let de=v(Bt.face.a);if(de===K.id)continue;let N=!w.has(de)&&Bt.face.normal.dot(P[gt])>0?1:0;w.add(de),M(_[gt],K.id,de,Bt.distance,Bt.distance<i.touch?1:0,N),M(_[n[gt]],de,K.id,Bt.distance,0,N)}}}}}}return b.dispose(),_}setOffsets(t,e=null){for(let[n,i]of this.parts){let s=t?.get(n),o=new A(s?.[0]??0,s?.[1]??0,s?.[2]??0);o.equals(i.offset)||(i.offset.copy(o),i.group.position.copy(i.base).add(i.offset),i.group.updateMatrixWorld(!0),i.world=void 0)}this.legs=t?e:null,this.follow(),this.updateExtent(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender()}setTrails(t){this.showTrails=t,this.syncTrails(),this.requestRender()}syncTrails(){if(this.clearGroup(this.trails),!this.showTrails)return;let t=[],e=new A;for(let[o,a]of this.parts){let l=this.legs?.get(o),c=l?new A(l[0],l[1],l[2]):a.offset;!a.group.visible||c.length()<this.radius*.001||(new Xt().setFromObject(a.group).getCenter(e),t.push(e.x-c.x,e.y-c.y,e.z-c.z,e.x,e.y,e.z))}if(!t.length)return;let n=new gs;n.setPositions(t);let i=new Xi({color:9279395,linewidth:1.2,transparent:!0,opacity:.85,dashed:!0,dashSize:this.radius/50,gapSize:this.radius/70});i.clippingPlanes=this.clip,i.resolution.set(this.container.clientWidth||1,this.container.clientHeight||1),this.lineMats.add(i);let s=new jr(n,i);s.computeLineDistances(),s.raycast=()=>{},this.trails.add(s)}static highlightColor=new At(df);setPoses(t){let e=new A,n=new Pe,i=new A,s=!1;for(let o of this.parts.values()){let a=t?.get(o.meta.partId)??null;!a&&!o.pose||a&&o.pose&&a.equals(o.pose)||(o.pose=a?a.clone():void 0,a?a.decompose(e,n,i):(e.set(0,0,0),n.identity()),o.group.position.copy(o.base).add(e).add(o.offset),o.group.quaternion.copy(n),o.group.updateMatrixWorld(!0),o.world=void 0,s=!0)}s&&(this.follow(),this.syncTrails(),this.syncSection(),this.fitClip(),this.requestRender())}setAnimState(t){let e=(i,s)=>i.size===s.size&&[...i].every(o=>s.has(o)),n=t??{hidden:new Set,ghost:new Set,highlight:new Set};e(n.hidden,this.animHidden)&&e(n.ghost,this.animGhost)&&e(n.highlight,this.animHighlight)||(this.animHidden=new Set(n.hidden),this.animGhost=new Set(n.ghost),this.animHighlight=new Set(n.highlight),this.applyVisibility(),this.applyDisplay(),this.applySelection(),this.requestRender())}setCamera(t,e){this.anim?.stop();let n=t.clone().sub(e),i=n.length();this.placeAt(e,i>1e-9?n.divideScalar(i):new A(0,-1,0),i),this.controls.update(),this.fitClip(),this.requestRender()}setPainter(t){this.painter=t,this.requestRender()}project(t,e,n){let i=t.clone().project(this.camera);return i.z>1?null:{x:(i.x+1)/2*e,y:(1-i.y)/2*n}}paintLive(){let t=this.paint.getContext("2d");t&&(t.clearRect(0,0,this.paint.width,this.paint.height),this.painter&&this.painter(t,this.paint.width,this.paint.height,e=>this.project(e,this.paint.width,this.paint.height)))}restPoint(t,e){let n=e.clone().sub(t.offset);return t.pose?n.applyMatrix4(t.pose.clone().invert()):n}setModelHidden(t){this.modelHidden!==t&&(this.modelHidden=t,this.highlight.visible=!t,this.applyVisibility(),this.requestRender())}addLayer(t){this.scene.add(t),this.requestRender()}removeLayer(t){this.scene.remove(t),this.requestRender()}get clipPlanes(){return this.clip}setStandIns(t){for(let e of this.standIns)e.cap&&r.dropCap(e.cap);this.standIns=(t??[]).map(e=>({mesh:e.mesh,name:e.name,lines:e.lines??[]})),this.linkStandIns(),this.updateExtent(),this.applyVisibility(),this.fitClip(),this.requestRender()}standInsMoved(){for(let t of this.standIns)t.world=void 0;this.contourDirty=!0,this.requestRender()}linkStandIns(){let t=new Map;for(let e of this.parts.values()){let n=t.get(e.meta.name);n?n.push(e):t.set(e.meta.name,[e])}for(let e of this.standIns)e.part=t.get(e.name)?.shift()}pickLayer(t,e){let n=this.renderer.domElement.getBoundingClientRect();if(!n.width||!n.height)return null;this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new ot((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera);let i=this.standIns.filter(o=>o.mesh.visible),s=o=>!!o.part&&this.ownGhost(o.part.meta.partId);return this.visibleHit(i.filter(o=>!s(o)).map(o=>o.mesh))??this.visibleHit(i.filter(s).map(o=>o.mesh))??null}pickObjects(t,e,n){let i=this.renderer.domElement.getBoundingClientRect();return!i.width||!i.height?null:(this.camera.updateMatrixWorld(),this.raycaster.setFromCamera(new ot((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera),this.raycaster.intersectObjects(n,!0).find(s=>!this.clipped(s.point))??null)}resizeTo(t,e){this.container.style.width=`${t}px`,this.container.style.height=`${e}px`,this.resize()}partPose(t){let e=this.parts.get(t);return e?{center:new Xt().setFromObject(e.group).getCenter(new A).toArray().map(i=>+i.toFixed(3)),quaternion:e.group.quaternion.toArray().map(i=>+i.toFixed(4))}:null}animViewState(){return{hidden:[...this.animHidden],ghost:[...this.animGhost],highlight:[...this.animHighlight],modelHidden:this.modelHidden,painter:!!this.painter}}explodeState(){let t={};for(let[n,i]of this.parts)i.offset.lengthSq()>0&&(t[n]=i.offset.toArray().map(s=>+s.toFixed(4)));let e=this.trails.children[0];return{offsets:t,trails:e?e.geometry.getAttribute("instanceStart").count:0,radius:this.radius}}facesOf(t){return this.parts.get(t)?.meta.faces??[]}edgesOf(t){let e=this.parts.get(t),n=e?.lines[0];if(!e||!n)return[];let i=n.geometry.getAttribute("position"),s=this.renderer.domElement.getBoundingClientRect();return this.camera.updateMatrixWorld(),n.updateMatrixWorld(),(e.meta.edges??[]).map(o=>{let a=o.segStart+Math.floor(o.segCount/2),l=new A().fromBufferAttribute(i,a*2).applyMatrix4(n.matrixWorld),c=new A().fromBufferAttribute(i,a*2+1).applyMatrix4(n.matrixWorld),h=l.clone().lerp(c,.5),u=h.clone().project(this.camera);return{id:o.id,curve:o.curve,length:o.length,mid:h.toArray(),screen:{x:s.left+(u.x+1)/2*s.width,y:s.top+(1-u.y)/2*s.height}}})}verticesOf(t){return(this.parts.get(t)?.meta.vertices??[]).map(e=>({id:e.id,p:e.p,screen:this.screenAt(e.p)}))}partLook(t){let e=this.parts.get(t)?.meshes[0]?.material;return e?{opacity:e.opacity,depthWrite:e.depthWrite}:null}viewState(){let t=this.camera.position.clone().sub(this.controls.target),e=this.controls.mouseButtons;return{target:this.controls.target.toArray(),dir:t.clone().normalize().toArray(),dist:this.viewDist(),near:this.camera.near,far:this.camera.far,zoomToCursor:this.controls.zoomToCursor,animating:!!this.anim,projection:this.projection,navigation:this.nav,zoomSpeed:this.controls.zoomSpeed,buttons:[e.LEFT,e.MIDDLE,e.RIGHT]}}axesState(){return{on:this.showAxes,objects:this.axes.children.length,labels:this.axisItems.filter(t=>!t.el.hidden).map(t=>t.el.textContent),len:this.axisItems[0]?this.axisItems[0].at.x/1.08:0}}sectionState(){this.prepareSection();let t=[...this.parts.values()].filter(i=>i.cap?.plate.visible).map(i=>i.meta.partId),e=[...this.parts.values()].every(i=>i.meshes.every(s=>s.material.clippingPlanes===this.clip)),n=this.contour?.geometry.boundingBox;return{plane:this.section,capped:t,contour:this.contourOf.length,contourBox:n?[n.min.toArray(),n.max.toArray()]:null,clipped:e,picking:!!this.planePick}}layerState(){return this.prepareSection(),this.standIns.map(t=>({name:t.name,partId:t.part?.meta.partId??null,visible:t.mesh.visible,opacity:t.mesh.material.opacity,capped:!!t.cap?.plate.visible,edges:t.lines.some(e=>e.visible)}))}pixels(t,e,n=6){this.prepareSection(),this.renderer.render(this.scene,this.camera);let i=this.renderer.domElement,s=i.getBoundingClientRect(),o=document.createElement("canvas");o.width=i.width,o.height=i.height;let a=o.getContext("2d");a.drawImage(i,0,0);let l=i.width/s.width,c=Math.round((t-s.left)*l),h=Math.round((e-s.top)*l),u=Math.round(n*l),d=a.getImageData(c-u,h-u,2*u+1,2*u+1).data,f=255,g=0,x=0,m=[0,0,0],p=d.length/4;for(let v=0;v<d.length;v+=4){let _=.299*d[v]+.587*d[v+1]+.114*d[v+2];f=Math.min(f,_),g=Math.max(g,_),x+=_,m[0]+=d[v]/p,m[1]+=d[v+1]/p,m[2]+=d[v+2]/p}return this.requestRender(),{mean:x/p,span:g-f,rgb:m.map(Math.round)}}cubeScreen(t){return this.cube?this.cube.screenOf(t):null}screenAt(t){this.camera.updateMatrixWorld();let e=new A(...t).project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return{x:n.left+(e.x+1)/2*n.width,y:n.top+(1-e.y)/2*n.height}}partSize(t){let e=this.parts.get(t);if(!e)return null;let n=new Xt().setFromObject(e.group).getSize(new A);return[+n.x.toFixed(3),+n.y.toFixed(3),+n.z.toFixed(3)]}screenOf(t,e){let n=this.facesOf(t).find(o=>o.id===e);this.camera.updateMatrixWorld();let i=new A(...n.center).applyMatrix4(this.parts.get(t).group.matrixWorld).project(this.camera),s=this.renderer.domElement.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}}};var ox=`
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
`;var ax=`/* Generated by scripts/extract-css.mjs from app/src/renderer/style.css (the Electron app). Do not edit by hand,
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

`;var lx=`/* What the Rust app adds to the Electron viewer's styles: the viewer is the whole page, not a column of the app. */
html, body { margin:0; height:100%; overflow:hidden; background:var(--bg); }
#app { position:fixed; inset:0; display:block; }
#viewer { position:absolute; inset:0; min-height:0; }
`;var Yi=r=>{try{window.ipc?.postMessage(JSON.stringify(r))}catch{}};for(let r of[ax,lx])document.head.append(Object.assign(document.createElement("style"),{textContent:r}));document.title="SOMA viewer";var pf=document.createElement("div");pf.id="app";pf.innerHTML=ox;document.body.append(pf);Wm();var Jt=new ah(ut("viewer"));Jt.attachCube(ut("cube-view"));function mf(r){ut("btn-axes").setAttribute("aria-pressed",String(r)),document.querySelector('[data-display="axes"]')?.setAttribute("aria-checked",String(r)),Jt.setAxes(r)}var ff=(r,t)=>document.querySelector(`[data-display="${r}"]`)?.setAttribute("aria-checked",String(t));ut("btn-display").addEventListener("click",()=>fs.toggle(ut("menu-display"),ut("btn-display"),"beside"));ut("btn-axes").addEventListener("click",()=>mf(ut("btn-axes").getAttribute("aria-pressed")!=="true"));document.querySelectorAll("[data-display]").forEach(r=>r.addEventListener("click",()=>{let t=r.getAttribute("aria-checked")!=="true";r.setAttribute("aria-checked",String(t)),r.dataset.display==="edges"?Jt.setEdges(t):r.dataset.display==="wire"?Jt.setWireframe(t):r.dataset.display==="axes"?mf(t):Jt.setGhost(t)}));document.querySelectorAll("[data-view]").forEach(r=>r.addEventListener("click",()=>Jt.setView(r.dataset.view)));var Kw=new bc,Sa=new Rc({card:ut("section-card"),button:ut("btn-section"),close:ut("btn-section-close"),axes:ut("section-axes"),label:ut("section-label"),range:ut("section-range"),value:ut("section-value"),unit:ut("section-unit"),hint:ut("section-hint"),flip:ut("btn-section-flip"),look:ut("btn-section-look")},{viewer:Jt}),Ta=new Sc({card:ut("explode-card"),button:ut("btn-explode"),close:ut("btn-explode-close"),range:ut("explode-range"),value:ut("explode-value"),hint:ut("explode-hint"),trails:ut("btn-explode-trails"),fit:ut("btn-explode-fit"),viewerEl:ut("viewer"),back:ut("btn-explode-back"),play:ut("btn-explode-play"),next:ut("btn-explode-next"),step:ut("explode-step"),send:ut("btn-explode-agent")},{viewer:Jt,busy:Kw,insert:r=>Yi({type:"insert",text:r}),beforeOn:()=>{},settled:()=>Sa.refresh()}),Ki=new Tc({viewer:ut("viewer"),layer:ut("markup"),canvas:ut("mark-canvas"),text:ut("mark-text"),hint:ut("mark-hint"),tools:ut("mark-tools"),undo:ut("btn-mark-undo"),del:ut("btn-mark-delete"),blank:ut("btn-mark-blank"),grid:ut("btn-mark-grid"),colorBtn:ut("btn-mark-color"),colorSwatch:ut("mark-color-sw"),palette:ut("menu-mark-color"),custom:ut("mark-color-custom")});function gf(){Ki.active||(fs.close(),Ki.open(Jt.partList().length?Jt.snapshot():null))}async function hx(){try{let r=await Ki.image(),t="";for(let e=0;e<r.length;e+=32768)t+=String.fromCharCode(...r.subarray(e,e+32768));Yi({type:"markup_png",data:`data:image/png;base64,${btoa(t)}`}),Ki.close()}catch(r){_c(String(r instanceof Error?r.message:r),"error")}}ut("btn-mark").addEventListener("click",()=>gf());ut("btn-mark-cancel").addEventListener("click",()=>Ki.close());ut("btn-mark-send").addEventListener("click",()=>void hx());var xn=[],$w=r=>Jt.partList().find(t=>t.id===r)?.name??r;function Js(r,t){xn=[...new Set(r)];let e=t&&xn.includes(t)?t:xn.at(-1)??null;Jt.setSelection(xn,e),fo.select(xn),Yi({type:"pick",name:e?$w(e):null})}var fo=new Cc(ut("tree"),{select:r=>{if(r.how==="replace")Js([r.id],r.id);else if(r.how==="range")Js(r.ids,r.id);else{let t=xn.includes(r.id);Js(t?xn.filter(e=>e!==r.id):[...xn,r.id],t?null:r.id)}},setVisible:(r,t)=>Jt.setVisible(r,t),isVisible:r=>Jt.isVisible(r),setGhost:(r,t)=>Jt.setGhosted(r,t),isGhost:r=>Jt.isGhosted(r),showAll:()=>Jt.showAll(),context:()=>{},groupContext:()=>{},updateComponents:()=>{},resized:()=>xf()});fo.setTitle("Model");function xf(){let r=ut("dock"),t=ut("vtop");ut("tree-space").style.width=`${ut("tree").offsetWidth}px`,r.classList.remove("compact");let e=t.clientWidth-ut("tree-space").offsetWidth-t.querySelector(".cubespace").offsetWidth-36;r.classList.toggle("compact",r.scrollWidth>e)}new ResizeObserver(()=>xf()).observe(ut("viewer"));Jt.onPick=(r,t)=>{if(!(t.shift||t.ctrl)){Js(r?[r.partId]:[],r?.partId??null);return}if(r){if(t.ctrl&&xn.includes(r.partId)){let e=xn.filter(n=>n!==r.partId);Js(e,e.at(-1)??null);return}Js([...xn,r.partId],r.partId)}};Jt.onBox=(r,t)=>Js(t?[...xn,...r]:r,r.at(-1)??null);function jw(r){let t=Jt.partList();xn=xn.filter(o=>t.some(a=>a.id===o)),fo.set(t,xn),xf();let e=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],i=Jt.explodeParts();for(let o of i)for(let a=0;a<3;a++)e[a]=Math.min(e[a],o.min[a]),n[a]=Math.max(n[a],o.max[a]);let s=i.length?n.map((o,a)=>o-e[a]):[0,0,0];Yi({type:"loaded",label:r,parts:t.map(o=>o.name),size:s})}async function ux(r,t){await Jt.load(r),jw(t)}async function Zw(r){try{let t=await fetch(r);if(!t.ok)throw new Error(`${t.status} ${t.statusText}: ${r}`);await ux(await t.arrayBuffer(),r)}catch(t){Yi({type:"error",message:String(t instanceof Error?t.message:t)})}}async function Jw(){let r=new Ce,t=(n,i,s,o,a,l,c,h,u,d)=>{let f=new Ce;f.name=i,f.userData.soma={partId:`${n}:${i}`,name:i,role:s,faces:[]};let g=new ue(new ai(o,a,l),new Oi({color:d,metalness:.1,roughness:.6}));g.name=i,g.position.set(c,h,u);let x=new Di(new Ds(g.geometry,30),new jn({color:2105376}));x.position.copy(g.position),f.add(g,x),r.add(f)};t(0,"base","part",40,30,10,0,0,5,12106948),t(1,"column","part",10,10,20,0,0,20,10135240),t(2,"cap","part",40,30,4,0,0,32,13215082);let e=await new Promise((n,i)=>new Ws().parse(r,s=>n(s),i,{binary:!0}));await ux(e,"demo")}var Qw=r=>{let t=JSON.stringify(r),e=n=>JSON.stringify(n.map(({mod:i,button:s,action:o})=>({mod:i,button:s,action:o})));return ha.find(n=>e(n.bindings)===t)?.id??"soma"},tE=(r,t=2e4)=>new Promise(e=>{let n=performance.now();(function i(){r()?e(!0):performance.now()-n>t?e(!1):setTimeout(i,50)})()}),dx=(r,t)=>{r.value=String(t),r.dispatchEvent(new Event("input",{bubbles:!0})),r.dispatchEvent(new Event("change",{bubbles:!0}))};function eE(r){if(r.enabled===!1){Sa.setActive(!1);return}if(Sa.setActive(!0),r.axis&&["x","y","z"].includes(r.axis)&&ut("section-axes").querySelector(`[data-axis="${r.axis}"]`)?.click(),r.flip!==void 0&&Sa.state().flipped!==!!r.flip&&ut("btn-section-flip").click(),r.offset!==void 0){let t=ut("section-range");dx(t,Number(t.min)+Math.max(0,Math.min(1,r.offset))*(Number(t.max)-Number(t.min)))}}var fx=0;async function nE(r){let t=Math.max(0,Math.min(1,Number(r)||0));if(fx=t,t===0){Ta.setActive(!1);return}Ta.isActive||Ta.setActive(!0),await tE(()=>!ut("explode-card").hidden)&&dx(ut("explode-range"),Math.round(t*100))}async function iE(){gf();let r=Ki;r.shapes.push({id:1,tool:"pen",color:"#f0524d",pts:[[-90,-40],[0,40],[90,-20]],x:120,y:90,rot:0,sx:1,sy:1}),r.draw(),await hx()}function cx(){let r=Jt.partList(),t=Jt.explodeState(),e=Jt.viewState(),n=Sa.state();return{markup:Ki.active,markupStrokes:Ki.state().shapes.length,section:{enabled:n.active,axis:n.axis,offset:n.range[1]>n.range[0]&&n.shown!==null?(n.shown-n.range[0])/(n.range[1]-n.range[0]):null,flip:n.flipped},explode:fx,explodeShown:Ta.state().shown,explodeActive:Ta.isActive,parts:r.map(i=>[i.name,Jt.isVisible(i.id),t.offsets[i.id]??[0,0,0]]),meshes:r.length,camera:e.dir.map(i=>i*e.dist).map((i,s)=>i+e.target[s]),edges:!0,projection:Jt.projection,selection:Jt.selectionIds,tree:fo.names()}}var sE={receive(r){switch(r.type){case"load":Zw(r.url);break;case"demo":Jw();break;case"fit":Jt.setView("fit");break;case"view":Jt.setView(r.name);break;case"title":fo.setTitle(String(r.name??"Model"));break;case"display":{let t=r.display??{};"edges"in t&&(Jt.setEdges(!!t.edges),ff("edges",!!t.edges)),"wireframe"in t&&(Jt.setWireframe(!!t.wireframe),ff("wire",!!t.wireframe)),"transparent"in t&&(Jt.setGhost(!!t.transparent),ff("ghost",!!t.transparent)),"axes"in t&&mf(!!t.axes),t.projection&&Jt.setProjection(t.projection);break}case"navigation":Jt.setNavigation(r.preset&&ha.some(t=>t.id===r.preset)?r.preset:Qw(r.bindings),!!r.invertZoom);break;case"markup":r.on?gf():Ki.close();break;case"markup_demo":iE();break;case"stats":Yi({type:"stats",stats:cx()});break;case"section":eE(r.section??{});break;case"explode":nE(r.amount);break;case"visibility":{let t=Jt.partList().filter(e=>e.name===r.name).map(e=>e.id);Jt.setVisible(t,!!r.visible),fo.render();break}default:Yi({type:"error",message:`unknown message ${r.type}`})}},stats:cx};window.soma=sE;window.addEventListener("error",r=>Yi({type:"error",message:String(r.message)}));Yi({type:"ready"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
