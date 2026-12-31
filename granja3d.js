(()=>{var Wh=0,hc=1,Xh=2;var zr=1,Eo=2,Os=3,Ni=0,mn=1,ai=2,Qi=0,Bs=1,zs=2,uc=3,fc=4,qh=5;var ts=100,Yh=101,Zh=102,Jh=103,$h=104,Kh=200,jh=201,Qh=202,tu=203,dc=204,pc=205,eu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,za=0,Ha=1,Ga=2,Es=3,ka=4,Va=5,Wa=6,Xa=7,mc=0,hu=1,uu=2,oi=0,gc=1,_c=2,xc=3,Hr=4,vc=5,yc=6,Mc=7;var Sc=300,vi=301,Ui=302,Gr=303,kr=304,qa=1e3,Qn=1001,Ya=1002,Je=1003,To=1004;var bc=1005;var un=1006,fu=1007;var es=1008;var gn=1009,Ec=1010,Tc=1011,Hs=1012,wo=1013,qn=1014,Fn=1015,Rn=1016,Ao=1017,Ro=1018,ns=1020,wc=35902,Ac=35899,Rc=1021,Cc=1022,Yn=1023,ei=1026,li=1027,Pc=1028,Co=1029,Fi=1030,Po=1031;var Io=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Lo=35840,Do=35841,No=35842,Uo=35843,Fo=36196,Oo=37492,Bo=37496,zo=37488,Ho=37489,Yr=37490,Go=37491,ko=37808,Vo=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,Zo=37814,Jo=37815,$o=37816,Ko=37817,jo=37818,Qo=37819,tl=37820,el=37821,nl=36492,il=36494,sl=36495,rl=36283,al=36284,Zr=36285,ol=36286;var lr=2300,Za=2301,Oa=2302,Jl=2303,$l=2400,Kl=2401,jl=2402;var du=3200;var ll=0,pu=1,yi="",je="srgb",cr="srgb-linear",hr="linear",De="srgb";var Ba=7680;var mu=519,gu=512,_u=513,xu=514,Ic=515,vu=516,yu=517,Lc=518,Dc=519,Mu=35044;var Nc="300 es",Ln=2e3,Ts=2001;function Sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bf.Float16Array=Float16Array);function Ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=ur("canvas");return i.style.display="block",i}var sh={},ws=null;function Uc(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=bu(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=bu(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in sh||(sh[t]=!0,ae(...i))}function Eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tu={[za]:za,[Ga]:Wa,[ka]:ka,[Es]:Va,[Ha]:Ha,[Wa]:Ga,[Xa]:Xa,[Va]:Es},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,fr=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Tf(i,t){return(i%t+t)%t}function Sl(i,t,e){return(1-e)*i+e*t}function cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],u=r[a+0],x=r[a+1],y=r[a+2],g=r[a+3];if(p!==g||l!==u||c!==x||f!==y){let d=l*u+c*x+f*y+p*g;d<0&&(u=-u,x=-x,y=-y,g=-g,d=-d);let h=1-o;if(d<.9995){let _=Math.acos(d),b=Math.sin(_);h=Math.sin(h*_)/b,o=Math.sin(o*_)/b,l=l*h+u*o,c=c*h+x*o,f=f*h+y*o,p=p*h+g*o}else{l=l*h+u*o,c=c*h+x*o,f=f*h+y*o,p=p*h+g*o;let _=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=_,c*=_,f*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[a],u=r[a+1],x=r[a+2],y=r[a+3];return t[e]=o*y+f*p+l*x-c*u,t[e+1]=l*y+f*u+c*p-o*x,t[e+2]=c*y+f*x+o*u-l*p,t[e+3]=f*y-o*p-l*u-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(r/2),u=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*f*p+c*x*y,this._y=c*x*p-u*f*y,this._z=c*f*y+u*x*p,this._w=c*f*p-u*x*y;break;case"YXZ":this._x=u*f*p+c*x*y,this._y=c*x*p-u*f*y,this._z=c*f*y-u*x*p,this._w=c*f*p+u*x*y;break;case"ZXY":this._x=u*f*p-c*x*y,this._y=c*x*p+u*f*y,this._z=c*f*y+u*x*p,this._w=c*f*p-u*x*y;break;case"ZYX":this._x=u*f*p-c*x*y,this._y=c*x*p+u*f*y,this._z=c*f*y-u*x*p,this._w=c*f*p+u*x*y;break;case"YZX":this._x=u*f*p+c*x*y,this._y=c*x*p+u*f*y,this._z=c*f*y-u*x*p,this._w=c*f*p-u*x*y;break;case"XZY":this._x=u*f*p-c*x*y,this._y=c*x*p-u*f*y,this._z=c*f*y+u*x*p,this._w=c*f*p+u*x*y;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],p=e[10],u=n+o+p;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>p){let x=2*Math.sqrt(1+n-o-p);this._w=(f-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>p){let x=2*Math.sqrt(1+o-n-p);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+p-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*f,this.y=n+l*f+o*c-r*p,this.z=s+l*p+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new U,rh=new bn,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],u=n[2],x=n[5],y=n[8],g=s[0],d=s[3],h=s[6],_=s[1],b=s[4],S=s[7],R=s[2],T=s[5],v=s[8];return r[0]=a*g+o*_+l*R,r[3]=a*d+o*b+l*T,r[6]=a*h+o*S+l*v,r[1]=c*g+f*_+p*R,r[4]=c*d+f*b+p*T,r[7]=c*h+f*S+p*v,r[2]=u*g+x*_+y*R,r[5]=u*d+x*b+y*T,r[8]=u*h+x*S+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*a-o*c,u=o*l-f*r,x=c*r-a*l,y=e*p+n*u+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/y;return t[0]=p*g,t[1]=(s*c-f*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(f*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=x*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new ge,ah=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:De,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Pe=Rf();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=ur("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cf=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Pf=0,wl=new U,fn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=un,a=es,o=Yn,l=gn,c=i.DEFAULT_ANISOTROPY,f=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Gs(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Sc;fn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],x=l[5],y=l[9],g=l[2],d=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-g)<.01&&Math.abs(y-d)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+g)<.1&&Math.abs(y+d)<.1&&Math.abs(c+x+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(x+1)/2,R=(h+1)/2,T=(f+u)/4,v=(p+g)/4,m=(y+d)/4;return b>S&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=v/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=m/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=m/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-y)*(d-y)+(p-g)*(p-g)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(d-y)/_,this.y=(p-g)/_,this.z=(u-f)/_,this.w=Math.acos((c+x+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,f,p,u,x,y,g,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,p,u,x,y,g,d)}set(t,e,n,s,r,a,o,l,c,f,p,u,x,y,g,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=x,h[7]=y,h[11]=g,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*f,x=a*p,y=o*f,g=o*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=x+y*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=y+x*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,x=l*p,y=c*f,g=c*p;e[0]=u+g*o,e[4]=y*o-x,e[8]=a*c,e[1]=a*p,e[5]=a*f,e[9]=-o,e[2]=x*o-y,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,x=l*p,y=c*f,g=c*p;e[0]=u-g*o,e[4]=-a*p,e[8]=y+x*o,e[1]=x+y*o,e[5]=a*f,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,x=a*p,y=o*f,g=o*p;e[0]=l*f,e[4]=y*c-x,e[8]=u*c+g,e[1]=l*p,e[5]=g*c+u,e[9]=x*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,x=a*c,y=o*l,g=o*c;e[0]=l*f,e[4]=g-u*p,e[8]=y*p+x,e[1]=p,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=x*p+y,e[10]=u-g*p}else if(t.order==="XZY"){let u=a*l,x=a*c,y=o*l,g=o*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=u*p+g,e[5]=a*f,e[9]=x*p-y,e[2]=y*p-x,e[6]=o*f,e[10]=g*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Lf)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),bi.crossVectors(n,vn),bi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),bi.crossVectors(n,vn)),bi.normalize(),aa.crossVectors(vn,bi),s[0]=bi.x,s[4]=aa.x,s[8]=vn.x,s[1]=bi.y,s[5]=aa.y,s[9]=vn.y,s[2]=bi.z,s[6]=aa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],u=n[9],x=n[13],y=n[2],g=n[6],d=n[10],h=n[14],_=n[3],b=n[7],S=n[11],R=n[15],T=s[0],v=s[4],m=s[8],E=s[12],M=s[1],A=s[5],P=s[9],I=s[13],F=s[2],O=s[6],V=s[10],k=s[14],Q=s[3],Y=s[7],et=s[11],ut=s[15];return r[0]=a*T+o*M+l*F+c*Q,r[4]=a*v+o*A+l*O+c*Y,r[8]=a*m+o*P+l*V+c*et,r[12]=a*E+o*I+l*k+c*ut,r[1]=f*T+p*M+u*F+x*Q,r[5]=f*v+p*A+u*O+x*Y,r[9]=f*m+p*P+u*V+x*et,r[13]=f*E+p*I+u*k+x*ut,r[2]=y*T+g*M+d*F+h*Q,r[6]=y*v+g*A+d*O+h*Y,r[10]=y*m+g*P+d*V+h*et,r[14]=y*E+g*I+d*k+h*ut,r[3]=_*T+b*M+S*F+R*Q,r[7]=_*v+b*A+S*O+R*Y,r[11]=_*m+b*P+S*V+R*et,r[15]=_*E+b*I+S*k+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],x=t[14],y=t[3],g=t[7],d=t[11],h=t[15],_=l*x-c*u,b=o*x-c*p,S=o*u-l*p,R=a*x-c*f,T=a*u-l*f,v=a*p-o*f;return e*(g*_-d*b+h*S)-n*(y*_-d*R+h*T)+s*(y*b-g*R+h*v)-r*(y*S-g*T+d*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],x=t[11],y=t[12],g=t[13],d=t[14],h=t[15],_=e*o-n*a,b=e*l-s*a,S=e*c-r*a,R=n*l-s*o,T=n*c-r*o,v=s*c-r*l,m=f*g-p*y,E=f*d-u*y,M=f*h-x*y,A=p*d-u*g,P=p*h-x*g,I=u*h-x*d,F=_*I-b*P+S*A+R*M-T*E+v*m;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*I-l*P+c*A)*O,t[1]=(s*P-n*I-r*A)*O,t[2]=(g*v-d*T+h*R)*O,t[3]=(u*T-p*v-x*R)*O,t[4]=(l*M-a*I-c*E)*O,t[5]=(e*I-s*M+r*E)*O,t[6]=(d*S-y*v-h*b)*O,t[7]=(f*v-u*S+x*b)*O,t[8]=(a*P-o*M+c*m)*O,t[9]=(n*M-e*P-r*m)*O,t[10]=(y*T-g*S+h*_)*O,t[11]=(p*S-f*T-x*_)*O,t[12]=(o*E-a*A-l*m)*O,t[13]=(e*A-n*E+s*m)*O,t[14]=(g*b-y*R-d*_)*O,t[15]=(f*R-p*b+u*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,p=o+o,u=r*c,x=r*f,y=r*p,g=a*f,d=a*p,h=o*p,_=l*c,b=l*f,S=l*p,R=n.x,T=n.y,v=n.z;return s[0]=(1-(g+h))*R,s[1]=(x+S)*R,s[2]=(y-b)*R,s[3]=0,s[4]=(x-S)*T,s[5]=(1-(u+h))*T,s[6]=(d+_)*T,s[7]=0,s[8]=(y+b)*v,s[9]=(d-_)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,f=1/o,p=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=f,zn.elements[5]*=f,zn.elements[6]*=f,zn.elements[8]*=p,zn.elements[9]*=p,zn.elements[10]*=p,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,f=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),x=(n+s)/(n-s),y,g;if(l)y=r/(a-r),g=a*r/(a-r);else if(o===Ln)y=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ts)y=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,f=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),x=-(n+s)/(n-s),y,g;if(l)y=1/(a-r),g=a/(a-r);else if(o===Ln)y=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ts)y=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new U,zn=new xe,If=new U(0,0,0),Lf=new U(1,1,1),bi=new U,aa=new U,vn=new U,lh=new xe,ch=new bn,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Df=0,hh=new U,fs=new bn,fi=new xe,oa=new U,tr=new U,Nf=new U,Uf=new bn,uh=new U(1,0,0),fh=new U(0,1,0),dh=new U(0,0,1),ph={type:"added"},Ff={type:"removed"},ds={type:"childadded",child:null},Al={type:"childremoved",child:null},Rl=!0,Cl=!0,Qe=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Vn,n=new bn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ge}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(tr,oa,this.up):fi.lookAt(oa,tr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(fi),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ds.child=t,this.dispatchEvent(ds),ds.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),p=a(t.shapes),u=a(t.skeletons),x=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=t}};Qe.DEFAULT_UP=new U(0,1,0);var Oe=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,n),h=this._getHandJoint(c,g);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),x=.02,y=.005;c.inputState.pinching&&u>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Pl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Tf(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pl(a,r,t+1/3),this.g=Pl(a,r,t),this.b=Pl(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Pe.workingToColorSpace(cn.copy(this),t),Math.round(be(cn.r*255,0,255))*65536+Math.round(be(cn.g*255,0,255))*256+Math.round(be(cn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=je){Pe.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ki),Hn.s===0&&(Hn.h=ki.h),ki.s===0&&(ki.h=Hn.h);let n=Sl(Hn.h,ki.h,e),s=Sl(Hn.s,ki.s,e),r=Sl(Hn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ce;ce.NAMES=wu;var pr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new U,di=new U,Il=new U,pi=new U,ps=new U,ms=new U,mh=new U,Ll=new U,Dl=new U,Nl=new U,Ul=new Be,Fl=new Be,Ol=new Be,mr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),di.subVectors(n,e),Il.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(di),l=Gn.dot(Il),c=di.dot(di),f=di.dot(Il),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,x=(c*l-o*f)*u,y=(a*f-o*l)*u;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ul.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),di.subVectors(t,e),Gn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Gn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),Ll.subVectors(t,n);let l=ps.dot(Ll),c=ms.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,s);let f=ps.dot(Dl),p=ms.dot(Dl);if(f>=0&&p<=f)return e.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ps,a);Nl.subVectors(t,r);let x=ps.dot(Nl),y=ms.dot(Nl);if(y>=0&&x<=y)return e.copy(r);let g=x*c-l*y;if(g<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(ms,o);let d=f*y-x*p;if(d<=0&&p-f>=0&&x-y>=0)return mh.subVectors(r,s),o=(p-f)/(p-f+(x-y)),e.copy(s).addScaledVector(mh,o);let h=1/(d+g+u);return a=g*h,o=u*h,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),ca.subVectors(this.max,er),gs.subVectors(t.a,er),_s.subVectors(t.b,er),xs.subVectors(t.c,er),!Bl(Bf,gs,_s,xs,ca)))return!1;Ei.subVectors(_s,gs),Ti.subVectors(xs,_s),Vi.subVectors(gs,xs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Vi.y,Vi.x,0];return Bl(e,gs,_s,xs,ca)?(ha.crossVectors(Ei,Ti),e=[ha.x,ha.y,ha.z],Bl(e,gs,_s,xs,ca)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,la=new Ai,gs=new U,_s=new U,xs=new U,Ei=new U,Ti=new U,Vi=new U,er=new U,ca=new U,ha=new U,Wi=new U,Bf=[1,0,0,0,1,0,0,0,1];function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),f=n.dot(Wi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ke=new U,ua=new ft,zf=0,Sn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var gr=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _r=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=new Ai,nr=new U,zl=new U,Ri=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(zl)),this.expandByPoint(nr.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gf=0,In=new xe,Hl=new Qe,vs=new U,yn=new Ai,ir=new Ai,Kn=new U,fa=new U,da=new U,Ue=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?_r:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,yn.min),da.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(yn.min,ir.min),da.addVectors(yn.max,ir.max),yn.expandByPoint(fa),yn.expandByPoint(da)):(yn.expandByPoint(ir.min),yn.expandByPoint(ir.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Kn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Kn.add(vs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new U,l[E]=new U;let f=new U,p=new U,u=new U,x=new ft,y=new ft,g=new ft,d=new U,h=new U;function _(E,M,A){c[E]=c[M]=c[A]=1,f.fromBufferAttribute(n,E),p.fromBufferAttribute(n,M),u.fromBufferAttribute(n,A),x.fromBufferAttribute(r,E),y.fromBufferAttribute(r,M),g.fromBufferAttribute(r,A),p.sub(f),u.sub(f),y.sub(x),g.sub(x);let P=1/(y.x*g.y-g.x*y.y);isFinite(P)&&(d.copy(p).multiplyScalar(g.y).addScaledVector(u,-y.y).multiplyScalar(P),h.copy(u).multiplyScalar(y.x).addScaledVector(p,-g.x).multiplyScalar(P),o[E].add(d),o[M].add(d),o[A].add(d),l[E].add(h),l[M].add(h),l[A].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,M=b.length;E<M;++E){let A=b[E],P=A.start,I=A.count;for(let F=P,O=Math.min(t.count,P+I);F<O;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new U,R=new U,T=new U,v=new U;function m(E){T.fromBufferAttribute(s,E),v.copy(T);let M=o[E];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),R.crossVectors(v,M);let P=R.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,P)}for(let E=0,M=n.count;E<M;++E)c[E]&&m(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,x=n.count;u<x;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,f=new U,p=new U;if(t)for(let u=0,x=t.count;u<x;u+=3){let y=t.getX(u+0),g=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,d),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),o.add(f),l.add(f),c.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,x=e.count;u<x;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),x=0,y=0;for(let g=0,d=l.length;g<d;g++){o.isInterleavedBufferAttribute?x=l[g]*o.data.stride+o.offset:x=l[g]*f;for(let h=0;h<f;h++)u[y++]=c[x++]}return new Sn(u,f,p)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],x=t(u,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let x=c[p];f.push(x.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],p=r[c];for(let u=0,x=p.length;u<x;u++)f.push(p[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new U,kf=new U,Vf=new ge,Mn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gl.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vf.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wf=0,ii=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Bs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new U,kl=new U,pa=new U,ma=new U,Yi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(kl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),f=Math.abs(1-a*a),p,u,x,y;if(f>0)if(p=a*l-o,u=a*o-l,y=r*f,p>=0)if(u>=-y)if(u<=y){let g=1/f;p*=g,u*=g,x=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),x=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),x=-p*p+u*(u+2*l)+c;else u<=-y?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+u*(u+2*l)+c):u<=y?(p=0,u=Math.min(Math.max(-r,-l),r),x=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),x=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(kl).addScaledVector(pa,u),x}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-a.x,u=t.y-a.y,x=t.z-a.z,y=e.x-a.x,g=e.y-a.y,d=e.z-a.z,h=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(f),v,m,E,M,A,P,I,F,O,V,k,Q;if(S>=R&&S>=T?(E=l,P=p,O=y,Q=h,l>=0?(v=c,m=f,M=u,A=x,I=g,F=d,V=_,k=b):(v=f,m=c,M=x,A=u,I=d,F=g,V=b,k=_)):R>=T?(E=c,P=u,O=g,Q=_,c>=0?(v=f,m=l,M=x,A=p,I=d,F=y,V=b,k=h):(v=l,m=f,M=p,A=x,I=y,F=d,V=h,k=b)):(E=f,P=x,O=d,Q=b,f>=0?(v=l,m=c,M=p,A=u,I=y,F=g,V=h,k=_):(v=c,m=l,M=u,A=p,I=g,F=y,V=_,k=h)),E===0)return null;let Y=v/E,et=m/E,ut=1/E,It=M-Y*P,oe=A-et*P,j=I-Y*O,Tt=F-et*O,Ot=V-Y*Q,qt=k-et*Q,Mt=Ot*Tt-qt*j,Kt=It*qt-oe*Ot,Ne=j*oe-Tt*It;if(s){if(Mt<0||Kt<0||Ne<0)return null}else if((Mt<0||Kt<0||Ne<0)&&(Mt>0||Kt>0||Ne>0))return null;let Qt=Mt+Kt+Ne;if(Qt===0)return null;let ye=ut*(Mt*P+Kt*O+Ne*Q);return(Qt>0?ye<0:ye>0)?null:this.at(ye/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gh=new xe,Xi=new Yi,ga=new Ri,_h=new U,_a=new U,xa=new U,va=new U,xh=new U,vh=new U,yh=new U,ya=new ft,Ma=new ft,Sa=new ft,Vl=new Be,ba=new Be,Mh=new U,Ea=new U,ne=class extends Qe{constructor(t=new Ue,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ba.setScalar(0);for(let c=0,f=a.length;c<f;c++){let p=l[c];p!==0&&(Vl.fromBufferAttribute(a[c],e),o?ba.addScaledVector(Vl,p):ba.addScaledVector(Vl.sub(n),p))}n.add(ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ga.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ga,_h)===null||Xi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,u=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,g=u.length;y<g;y++){let d=u[y],h=a[d.materialIndex],_=Math.max(d.start,x.start),b=Math.min(o.count,Math.min(d.start+d.count,x.start+x.count));for(let S=_,R=b;S<R;S+=3){let T=o.getX(S),v=o.getX(S+1),m=o.getX(S+2);s=Ta(this,h,t,n,c,f,p,T,v,m),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),g=Math.min(o.count,x.start+x.count);for(let d=y,h=g;d<h;d+=3){let _=o.getX(d),b=o.getX(d+1),S=o.getX(d+2);s=Ta(this,a,t,n,c,f,p,_,b,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,g=u.length;y<g;y++){let d=u[y],h=a[d.materialIndex],_=Math.max(d.start,x.start),b=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let S=_,R=b;S<R;S+=3){let T=S,v=S+1,m=S+2;s=Ta(this,h,t,n,c,f,p,T,v,m),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let d=y,h=g;d<h;d+=3){let _=d,b=d+1,S=d+2;s=Ta(this,a,t,n,c,f,p,_,b,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Xf(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,_a),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",c,va);let f=Xf(i,t,e,n,_a,xa,va,Mh);if(f){let p=new U;mr.getBarycoord(Mh,_a,xa,va,p),s&&(i.getVertexAttribute("uv",o,ya),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,Sa),f.uv=new ft().addScaledVector(ya,p.x).addScaledVector(Ma,p.y).addScaledVector(Sa,p.z)),r&&(i.getVertexAttribute("uv1",o,ya),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,Sa),f.uv1=new ft().addScaledVector(ya,p.x).addScaledVector(Ma,p.y).addScaledVector(Sa,p.z)),a&&(i.getVertexAttribute("normal",o,xh),i.getVertexAttribute("normal",l,vh),i.getVertexAttribute("normal",c,yh),f.normal=new U().addScaledVector(xh,p.x).addScaledVector(vh,p.y).addScaledVector(yh,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};mr.getNormal(_a,xa,va,u.normal),f.face=u,f.barycoord=p}return f}var ja=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,f=Je,p,u){super(null,a,o,l,c,f,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=new Ri,qf=new ft(.5,.5),wa=new U,Ci=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],p=r[5],u=r[6],x=r[7],y=r[8],g=r[9],d=r[10],h=r[11],_=r[12],b=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,x-f,h-y,R-_).normalize(),s[1].setComponents(c+a,x+f,h+y,R+_).normalize(),s[2].setComponents(c+o,x+p,h+g,R+b).normalize(),s[3].setComponents(c-o,x-p,h-g,R-b).normalize(),n)s[4].setComponents(l,u,d,S).normalize(),s[5].setComponents(c-l,x-u,h-d,R-S).normalize();else if(s[4].setComponents(c-l,x-u,h-d,R-S).normalize(),e===Ln)s[5].setComponents(c+l,x+u,h+d,R+S).normalize();else if(e===Ts)s[5].setComponents(l,u,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=qf.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new xe,Qa=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Is=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},to=new U,eo=new U,bh=new xe,sr=new Yi,Aa=new Ri,Wl=new U,Eh=new U,no=class extends Qe{constructor(t=new Ue,e=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)to.fromBufferAttribute(e,s-1),eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=to.distanceTo(eo);t.setAttribute("lineDistance",new ee(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;bh.copy(s).invert(),sr.copy(t.ray).applyMatrix4(bh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let x=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let g=x,d=y-1;g<d;g+=c){let h=f.getX(g),_=f.getX(g+1),b=Ra(this,t,sr,l,h,_,g);b&&e.push(b)}if(this.isLineLoop){let g=f.getX(y-1),d=f.getX(x),h=Ra(this,t,sr,l,g,d,y-1);h&&e.push(h)}}else{let x=Math.max(0,a.start),y=Math.min(u.count,a.start+a.count);for(let g=x,d=y-1;g<d;g+=c){let h=Ra(this,t,sr,l,g,g+1,g);h&&e.push(h)}if(this.isLineLoop){let g=Ra(this,t,sr,l,y-1,x,y-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ra(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(to.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),e.distanceSqToSegment(to,eo,Wl,Eh)>n)return;Wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wl);if(!(c<t.near||c>t.far))return{distance:c,point:Eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Th=new U,wh=new U,xr=class extends no{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Th.fromBufferAttribute(e,s),wh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Th.distanceTo(wh);t.setAttribute("lineDistance",new ee(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pi=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ah=new xe,Ql=new Yi,Ca=new Ri,Pa=new U,Zi=class extends Qe{constructor(t=new Ue,e=new Pi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Ah.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(Ah);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let y=u,g=x;y<g;y++){let d=c.getX(y);Pa.fromBufferAttribute(p,d),Rh(Pa,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let y=u,g=x;y<g;y++)Pa.fromBufferAttribute(p,y),Rh(Pa,y,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(i,t,e,n,s,r,a){let o=Ql.distanceSqToPoint(i);if(o<e){let l=new U;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends fn{constructor(t=[],e=vi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends fn{constructor(t,e,n=qn,s,r,a,o=Je,l=Je,c,f=ei,p=1){if(f!==ei&&f!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends Wn{constructor(t,e=qn,n=vi,s,r,a=Je,o=Je,l,c=ei){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],p=[],u=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(p,2));function y(g,d,h,_,b,S,R,T,v,m,E){let M=S/v,A=R/m,P=S/2,I=R/2,F=T/2,O=v+1,V=m+1,k=0,Q=0,Y=new U;for(let et=0;et<V;et++){let ut=et*A-I;for(let It=0;It<O;It++){let oe=It*M-P;Y[g]=oe*_,Y[d]=ut*b,Y[h]=F,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[d]=0,Y[h]=T>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(It/v),p.push(1-et/m),k+=1}}for(let et=0;et<m;et++)for(let ut=0;ut<v;ut++){let It=u+ut+O*et,oe=u+ut+O*(et+1),j=u+(ut+1)+O*(et+1),Tt=u+(ut+1)+O*et;l.push(It,oe,Tt),l.push(oe,j,Tt),Q+=6}o.addGroup(x,Q,E),x+=Q,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pn=class i extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],f=e/2,p=Math.PI/2*t,u=e,x=2*p+u,y=n*2+r,g=s+1,d=new U,h=new U;for(let _=0;_<=y;_++){let b=0,S=0,R=0,T=0;if(_<=n){let E=_/n,M=E*Math.PI/2;S=-f-t*Math.cos(M),R=t*Math.sin(M),T=-t*Math.cos(M),b=E*p}else if(_<=n+r){let E=(_-n)/r;S=-f+E*e,R=t,T=0,b=p+E*u}else{let E=(_-n-r)/n,M=E*Math.PI/2;S=f+t*Math.sin(M),R=t*Math.cos(M),T=t*Math.sin(M),b=p+u+E*p}let v=Math.max(0,Math.min(1,b/x)),m=0;_===0?m=-.5/s:_===y&&(m=.5/s);for(let E=0;E<=s;E++){let M=E/s,A=M*Math.PI*2,P=Math.sin(A),I=Math.cos(A);h.x=-R*I,h.y=S,h.z=R*P,o.push(h.x,h.y,h.z),d.set(-R*I,T,R*P),d.normalize(),l.push(d.x,d.y,d.z),c.push(M+m,v)}if(_>0){let E=(_-1)*g;for(let M=0;M<s;M++){let A=E+M,P=E+M+1,I=_*g+M,F=_*g+M+1;a.push(A,P,I),a.push(P,F,I)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},En=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,f=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let x=n+p/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nn=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],u=[],x=[],y=0,g=[],d=n/2,h=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(x,2));function _(){let S=new U,R=new U,T=0,v=(e-t)/n;for(let m=0;m<=r;m++){let E=[],M=m/r,A=M*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,F=I*l+o,O=Math.sin(F),V=Math.cos(F);R.x=A*O,R.y=-M*n+d,R.z=A*V,p.push(R.x,R.y,R.z),S.set(O,v,V).normalize(),u.push(S.x,S.y,S.z),x.push(I,1-M),E.push(y++)}g.push(E)}for(let m=0;m<s;m++)for(let E=0;E<r;E++){let M=g[E][m],A=g[E+1][m],P=g[E+1][m+1],I=g[E][m+1];(t>0||E!==0)&&(f.push(M,A,I),T+=3),(e>0||E!==r-1)&&(f.push(A,P,I),T+=3)}c.addGroup(h,T,0),h+=T}function b(S){let R=y,T=new ft,v=new U,m=0,E=S===!0?t:e,M=S===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,d*M,0),u.push(0,M,0),x.push(.5,.5),y++;let A=y;for(let P=0;P<=s;P++){let F=P/s*l+o,O=Math.cos(F),V=Math.sin(F);v.x=E*V,v.y=d*M,v.z=E*O,p.push(v.x,v.y,v.z),u.push(0,M,0),T.x=O*.5+.5,T.y=V*.5*M+.5,x.push(T.x,T.y),y++}for(let P=0;P<s;P++){let I=R+P,F=A+P;S===!0?f.push(F,F+1,I):f.push(F+1,F,I),m+=3}c.addGroup(h,m,S===!0?1:2),h+=m}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rn=class i extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new U,S=new U,R=new U;for(let T=0;T<e.length;T+=3)x(e[T+0],b),x(e[T+1],S),x(e[T+2],R),l(b,S,R,_)}function l(_,b,S,R){let T=R+1,v=[];for(let m=0;m<=T;m++){v[m]=[];let E=_.clone().lerp(S,m/T),M=b.clone().lerp(S,m/T),A=T-m;for(let P=0;P<=A;P++)P===0&&m===T?v[m][P]=E:v[m][P]=E.clone().lerp(M,P/A)}for(let m=0;m<T;m++)for(let E=0;E<2*(T-m)-1;E++){let M=Math.floor(E/2);E%2===0?(u(v[m][M+1]),u(v[m+1][M]),u(v[m][M])):(u(v[m][M+1]),u(v[m+1][M+1]),u(v[m+1][M]))}}function c(_){let b=new U;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(_),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function f(){let _=new U;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let S=d(_)/2/Math.PI+.5,R=h(_)/Math.PI+.5;a.push(S,1-R)}y(),p()}function p(){for(let _=0;_<a.length;_+=6){let b=a[_+0],S=a[_+2],R=a[_+4],T=Math.max(b,S,R),v=Math.min(b,S,R);T>.9&&v<.1&&(b<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function x(_,b){let S=_*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function y(){let _=new U,b=new U,S=new U,R=new U,T=new ft,v=new ft,m=new ft;for(let E=0,M=0;E<r.length;E+=9,M+=6){_.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),T.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),m.set(a[M+4],a[M+5]),R.copy(_).add(b).add(S).divideScalar(3);let A=d(R);g(T,M+0,_,A),g(v,M+2,b,A),g(m,M+4,S,A)}}function g(_,b,S,R){R<0&&_.x===1&&(a[b]=_.x-1),S.x===0&&S.z===0&&(a[b]=R/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,x=(a-f)/u;return(s+x)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new xe;for(let x=0;x<=t;x++){let y=x/t;s[x]=this.getTangentAt(y,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=t;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(s[x-1],s[x]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(be(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(l.makeRotationAxis(o,y))}a[x].crossVectors(s[x],r[x])}if(e===!0){let x=Math.acos(be(r[0].dot(r[t]),-1,1));x/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(x=-x);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],x*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,x=c-this.aY;l=u*f-x*p+this.aX,c=u*p+x*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},so=class extends Ls{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,p){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,x=(o-a)/f-(l-a)/(f+p)+(l-o)/p;u*=f,x*=f,s(a,o,u,x)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ch=new U,Ph=new U,Xl=new Oc,ql=new Oc,Yl=new Oc,Xn=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Ph.subVectors(s[0],s[1]).add(s[0]),c=Ph);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Ch.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ch),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(p),x),g=Math.pow(p.distanceToSquared(u),x),d=Math.pow(u.distanceToSquared(f),x);g<1e-4&&(g=1),y<1e-4&&(y=g),d<1e-4&&(d=g),Xl.initNonuniformCatmullRom(c.x,p.x,u.x,f.x,y,g,d),ql.initNonuniformCatmullRom(c.y,p.y,u.y,f.y,y,g,d),Yl.initNonuniformCatmullRom(c.z,p.z,u.z,f.z,y,g,d)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,p.x,u.x,f.x,this.tension),ql.initCatmullRom(c.y,p.y,u.y,f.y,this.tension),Yl.initCatmullRom(c.z,p.z,u.z,f.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ih(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Yf(i,t){let e=1-i;return e*e*t}function Zf(i,t){return 2*(1-i)*i*t}function Jf(i,t){return i*i*t}function ar(i,t,e,n){return Yf(i,t)+Zf(i,e)+Jf(i,n)}function $f(i,t){let e=1-i;return e*e*e*t}function Kf(i,t){let e=1-i;return 3*e*e*i*t}function jf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function or(i,t,e,n,s){return $f(i,t)+Kf(i,e)+jf(i,n)+Qf(i,s)}var Sr=class extends Tn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends Tn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(t,s.x,r.x,a.x,o.x),or(t,s.y,r.y,a.y,o.y),or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},br=class extends Tn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Tn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends Tn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Tn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(t,s.x,r.x,a.x),ar(t,s.y,r.y,a.y),ar(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Ih(o,l.x,c.x,f.x,p.x),Ih(o,l.y,c.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:Xn,CubicBezierCurve:Sr,CubicBezierCurve3:ro,EllipseCurve:Ls,LineCurve:br,LineCurve3:ao,QuadraticBezierCurve:Er,QuadraticBezierCurve3:oo,SplineCurve:Tr}),lo=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wr=class extends lo{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new br(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Er(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Sr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Tr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ls(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wn=class extends wr{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wr().fromJSON(s))}return this}};function td(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Au(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,p=l;for(let u=e;u<s;u+=e){let x=i[u],y=i[u+1];x<o&&(o=x),y<l&&(l=y),x>f&&(f=x),y>p&&(p=y)}c=Math.max(f-o,p-l),c=c!==0?32767/c:0}return Ar(r,a,e,o,l,c,0),a}function Au(i,t,e,n,s){let r;if(s===gd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Lh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Lh(a/n|0,i[a],i[a+1],r);return r&&Ds(r,r.next)&&(Cr(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ds(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nd(i,n,s,r):ed(i)){t.push(l.i,i.i,c.i),Cr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=id(Ji(i),t),Ar(i,t,e,n,s,r,2)):a===2&&sd(i,t,e,n,s,r):Ar(Ji(i),t,e,n,s,r,1);break}}}function ed(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),x=Math.max(o,l,c),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=u&&y.y>=p&&y.y<=x&&rr(s,o,r,l,a,c,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function nd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,p=r.y,u=a.y,x=Math.min(o,l,c),y=Math.min(f,p,u),g=Math.max(o,l,c),d=Math.max(f,p,u),h=ec(x,y,t,e,n),_=ec(g,d,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=h&&S&&S.z<=_;){if(b.x>=x&&b.x<=g&&b.y>=y&&b.y<=d&&b!==s&&b!==a&&rr(o,f,l,p,c,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=x&&S.x<=g&&S.y>=y&&S.y<=d&&S!==s&&S!==a&&rr(o,f,l,p,c,u,S.x,S.y)&&Ze(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=h;){if(b.x>=x&&b.x<=g&&b.y>=y&&b.y<=d&&b!==s&&b!==a&&rr(o,f,l,p,c,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=x&&S.x<=g&&S.y>=y&&S.y<=d&&S!==s&&S!==a&&rr(o,f,l,p,c,u,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function id(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ds(n,s)&&Cu(n,e,e.next,s)&&Rr(n,s)&&Rr(s,n)&&(t.push(n.i,e.i,s.i),Cr(e),Cr(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function sd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dd(a,o)){let l=Pu(a,o);a=Ji(a,a.next),l=Ji(l,l.next),Ar(a,t,e,n,s,r,0),Ar(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Au(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fd(c))}s.sort(ad);for(let r=0;r<s.length;r++)e=od(s[r],e);return e}function ad(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function od(i,t){let e=ld(i,t);if(!e)return t;let n=Pu(e,i);return Ji(n,n.next),Ji(e,e.next)}function ld(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ds(i,e))return e;do{if(Ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ru(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Rr(e,i)&&(p<f||p===f&&(e.x>a.x||e.x===a.x&&cd(a,e)))&&(a=e,f=p)}e=e.next}while(e!==o);return a}function cd(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function hd(i,t,e,n){let s=i;do s.z===0&&(s.z=ec(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ud(s)}function ud(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ec(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ru(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ru(i,t,e,n,s,r,a,o)}function dd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pd(i,t)&&(Rr(i,t)&&Rr(t,i)&&md(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Ds(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ds(i,t){return i.x===t.x&&i.y===t.y}function Cu(i,t,e,n){let s=La(Ze(i,t,e)),r=La(Ze(i,t,n)),a=La(Ze(e,n,i)),o=La(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||a===0&&Ia(e,i,n)||o===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function pd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function md(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pu(i,t){let e=nc(i.i,i.x,i.y),n=nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(i,t,e,n){let s=nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ic=class{static triangulate(t,e,n=2){return td(t,e,n)}},ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Dh(t),Nh(n,t);let a=t.length;e.forEach(Dh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nh(n,e[l]);let o=ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xi=class i extends Ue{constructor(t=new wn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:x-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:_d,b,S=!1,R,T,v,m;if(h){b=h.getSpacedPoints(f),S=!0,u=!1;let st=h.isCatmullRomCurve3?h.closed:!1;R=h.computeFrenetFrames(f,st),T=new U,v=new U,m=new U}u||(d=0,x=0,y=0,g=0);let E=o.extractPoints(c),M=E.shape,A=E.holes;!ti.isClockWise(M)&&(M=M.reverse());for(let st=0,dt=A.length;st<dt;st++){let _t=A[st];ti.isClockWise(_t)&&(A[st]=_t.reverse())}function I(st){let _t=10000000000000001e-36,Rt=st[0];for(let pt=1;pt<=st.length;pt++){let Bt=pt%st.length,kt=st[Bt],le=kt.x-Rt.x,de=kt.y-Rt.y,Ae=le*le+de*de,z=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Se=_t*z*z;if(Ae<=Se){st.splice(Bt,1),pt--;continue}Rt=kt}}I(M),A.forEach(I);let F=A.length,O=M;for(let st=0;st<F;st++){let dt=A[st];M=M.concat(dt)}function V(st,dt,_t){return dt||re("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(dt,_t)}let k=M.length;function Q(st,dt,_t){let Rt,pt,Bt,kt=st.x-dt.x,le=st.y-dt.y,de=_t.x-st.x,Ae=_t.y-st.y,z=kt*kt+le*le,Se=kt*Ae-le*de;if(Math.abs(Se)>Number.EPSILON){let se=Math.sqrt(z),pe=Math.sqrt(de*de+Ae*Ae),xt=dt.x-le/se,Ie=dt.y+kt/se,te=_t.x-Ae/pe,ie=_t.y+de/pe,L=((te-xt)*Ae-(ie-Ie)*de)/(kt*Ae-le*de);Rt=xt+kt*L-st.x,pt=Ie+le*L-st.y;let w=Rt*Rt+pt*pt;if(w<=2)return new ft(Rt,pt);Bt=Math.sqrt(w/2)}else{let se=!1;kt>Number.EPSILON?de>Number.EPSILON&&(se=!0):kt<-Number.EPSILON?de<-Number.EPSILON&&(se=!0):Math.sign(le)===Math.sign(Ae)&&(se=!0),se?(Rt=-le,pt=kt,Bt=Math.sqrt(z)):(Rt=kt,pt=le,Bt=Math.sqrt(z/2))}return new ft(Rt/Bt,pt/Bt)}let Y=[];for(let st=0,dt=O.length,_t=dt-1,Rt=st+1;st<dt;st++,_t++,Rt++)_t===dt&&(_t=0),Rt===dt&&(Rt=0),Y[st]=Q(O[st],O[_t],O[Rt]);let et=[],ut,It=Y.concat();for(let st=0,dt=F;st<dt;st++){let _t=A[st];ut=[];for(let Rt=0,pt=_t.length,Bt=pt-1,kt=Rt+1;Rt<pt;Rt++,Bt++,kt++)Bt===pt&&(Bt=0),kt===pt&&(kt=0),ut[Rt]=Q(_t[Rt],_t[Bt],_t[kt]);et.push(ut),It=It.concat(ut)}let oe;if(d===0)oe=ti.triangulateShape(O,A);else{let st=[],dt=[];for(let _t=0;_t<d;_t++){let Rt=_t/d,pt=x*Math.cos(Rt*Math.PI/2),Bt=y*Math.sin(Rt*Math.PI/2)+g;for(let kt=0,le=O.length;kt<le;kt++){let de=V(O[kt],Y[kt],Bt);Kt(de.x,de.y,-pt),Rt===0&&st.push(de)}for(let kt=0,le=F;kt<le;kt++){let de=A[kt];ut=et[kt];let Ae=[];for(let z=0,Se=de.length;z<Se;z++){let se=V(de[z],ut[z],Bt);Kt(se.x,se.y,-pt),Rt===0&&Ae.push(se)}Rt===0&&dt.push(Ae)}}oe=ti.triangulateShape(st,dt)}let j=oe.length,Tt=y+g;for(let st=0;st<k;st++){let dt=u?V(M[st],It[st],Tt):M[st];S?(v.copy(R.normals[0]).multiplyScalar(dt.x),T.copy(R.binormals[0]).multiplyScalar(dt.y),m.copy(b[0]).add(v).add(T),Kt(m.x,m.y,m.z)):Kt(dt.x,dt.y,0)}for(let st=1;st<=f;st++)for(let dt=0;dt<k;dt++){let _t=u?V(M[dt],It[dt],Tt):M[dt];S?(v.copy(R.normals[st]).multiplyScalar(_t.x),T.copy(R.binormals[st]).multiplyScalar(_t.y),m.copy(b[st]).add(v).add(T),Kt(m.x,m.y,m.z)):Kt(_t.x,_t.y,p/f*st)}for(let st=d-1;st>=0;st--){let dt=st/d,_t=x*Math.cos(dt*Math.PI/2),Rt=y*Math.sin(dt*Math.PI/2)+g;for(let pt=0,Bt=O.length;pt<Bt;pt++){let kt=V(O[pt],Y[pt],Rt);Kt(kt.x,kt.y,p+_t)}for(let pt=0,Bt=A.length;pt<Bt;pt++){let kt=A[pt];ut=et[pt];for(let le=0,de=kt.length;le<de;le++){let Ae=V(kt[le],ut[le],Rt);S?Kt(Ae.x,Ae.y+b[f-1].y,b[f-1].x+_t):Kt(Ae.x,Ae.y,p+_t)}}}Ot(),qt();function Ot(){let st=s.length/3;if(u){let dt=0,_t=k*dt;for(let Rt=0;Rt<j;Rt++){let pt=oe[Rt];Ne(pt[2]+_t,pt[1]+_t,pt[0]+_t)}dt=f+d*2,_t=k*dt;for(let Rt=0;Rt<j;Rt++){let pt=oe[Rt];Ne(pt[0]+_t,pt[1]+_t,pt[2]+_t)}}else{for(let dt=0;dt<j;dt++){let _t=oe[dt];Ne(_t[2],_t[1],_t[0])}for(let dt=0;dt<j;dt++){let _t=oe[dt];Ne(_t[0]+k*f,_t[1]+k*f,_t[2]+k*f)}}n.addGroup(st,s.length/3-st,0)}function qt(){let st=s.length/3,dt=0;Mt(O,dt),dt+=O.length;for(let _t=0,Rt=A.length;_t<Rt;_t++){let pt=A[_t];Mt(pt,dt),dt+=pt.length}n.addGroup(st,s.length/3-st,1)}function Mt(st,dt){let _t=st.length;for(;--_t>=0;){let Rt=_t,pt=_t-1;pt<0&&(pt=st.length-1);for(let Bt=0,kt=f+d*2;Bt<kt;Bt++){let le=k*Bt,de=k*(Bt+1),Ae=dt+Rt+le,z=dt+pt+le,Se=dt+pt+de,se=dt+Rt+de;Qt(Ae,z,Se,se)}}}function Kt(st,dt,_t){l.push(st),l.push(dt),l.push(_t)}function Ne(st,dt,_t){ye(st),ye(dt),ye(_t);let Rt=s.length/3,pt=_.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);he(pt[0]),he(pt[1]),he(pt[2])}function Qt(st,dt,_t,Rt){ye(st),ye(dt),ye(Rt),ye(dt),ye(_t),ye(Rt);let pt=s.length/3,Bt=_.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);he(Bt[0]),he(Bt[1]),he(Bt[3]),he(Bt[1]),he(Bt[2]),he(Bt[3])}function ye(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function he(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,t.options)}},_d={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],p=t[n*3+2],u=t[s*3],x=t[s*3+1],y=t[s*3+2],g=t[r*3],d=t[r*3+1],h=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-p),new ft(u,1-y),new ft(g,1-h)]:[new ft(o,1-l),new ft(f,1-p),new ft(x,1-y),new ft(d,1-h)]}};function xd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$i=class i extends Ue{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,p=new U,u=new ft,x=new U,y=new U,g=new U,d=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:d=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,x.x=h*1,x.y=-d,x.z=h*0,g.copy(x),x.normalize(),l.push(x.x,x.y,x.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:d=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,x.x=h*1,x.y=-d,x.z=h*0,y.copy(x),x.x+=g.x,x.y+=g.y,x.z+=g.z,x.normalize(),l.push(x.x,x.y,x.z),g.copy(y)}for(let _=0;_<=e;_++){let b=n+_*f*s,S=Math.sin(b),R=Math.cos(b);for(let T=0;T<=t.length-1;T++){p.x=t[T].x*S,p.y=t[T].y,p.z=t[T].x*R,a.push(p.x,p.y,p.z),u.x=_/e,u.y=T/(t.length-1),o.push(u.x,u.y);let v=l[3*T+0]*S,m=l[3*T+1],E=l[3*T+0]*R;c.push(v,m,E)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let S=b+_*t.length,R=S,T=S+t.length,v=S+t.length+1,m=S+1;r.push(R,T,m),r.push(v,m,T)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Nn=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=e/l,x=[],y=[],g=[],d=[];for(let h=0;h<f;h++){let _=h*u-a;for(let b=0;b<c;b++){let S=b*p-r;y.push(S,-_,0),g.push(0,0,1),d.push(b/o),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<o;_++){let b=_+c*h,S=_+c*(h+1),R=_+1+c*(h+1),T=_+1+c*h;x.push(b,S,T),x.push(S,R,T)}this.setIndex(x),this.setAttribute("position",new ee(y,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class i extends Ue{constructor(t=new wn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(f){let p=s.length/3,u=f.extractPoints(e),x=u.shape,y=u.holes;ti.isClockWise(x)===!1&&(x=x.reverse());for(let d=0,h=y.length;d<h;d++){let _=y[d];ti.isClockWise(_)===!0&&(y[d]=_.reverse())}let g=ti.triangulateShape(x,y);for(let d=0,h=y.length;d<h;d++){let _=y[d];x=x.concat(_)}for(let d=0,h=x.length;d<h;d++){let _=x[d];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let d=0,h=g.length;d<h;d++){let _=g[d],b=_[0]+p,S=_[1]+p,R=_[2]+p;n.push(b,S,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function vd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],p=new U,u=new U,x=[],y=[],g=[],d=[];for(let h=0;h<=n;h++){let _=[],b=h/n,S=a+b*o,R=t*Math.cos(S),T=Math.sqrt(t*t-R*R),v=0;h===0&&a===0?v=.5/e:h===n&&l===Math.PI&&(v=-.5/e);for(let m=0;m<=e;m++){let E=m/e,M=s+E*r;p.x=-T*Math.cos(M),p.y=R,p.z=T*Math.sin(M),y.push(p.x,p.y,p.z),u.copy(p).normalize(),g.push(u.x,u.y,u.z),d.push(E+v,1-b),_.push(c++)}f.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){let b=f[h][_+1],S=f[h][_],R=f[h+1][_],T=f[h+1][_+1];(h!==0||a>0)&&x.push(b,S,T),(h!==n-1||l<Math.PI)&&x.push(S,R,T)}this.setIndex(x),this.setAttribute("position",new ee(y,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new U,x=new U,y=new U;for(let g=0;g<=n;g++){let d=a+g/n*o;for(let h=0;h<=s;h++){let _=h/s*r;x.x=(t+e*Math.cos(d))*Math.cos(_),x.y=(t+e*Math.cos(d))*Math.sin(_),x.z=e*Math.sin(d),c.push(x.x,x.y,x.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),y.subVectors(x,u).normalize(),f.push(y.x,y.y,y.z),p.push(h/s),p.push(g/n)}}for(let g=1;g<=n;g++)for(let d=1;d<=s;d++){let h=(s+1)*g+d-1,_=(s+1)*(g-1)+d-1,b=(s+1)*(g-1)+d,S=(s+1)*g+d;l.push(h,_,S),l.push(_,b,S)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uh(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function Uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var Iu={clone:is,merge:hn},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ir=class extends Fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ho=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),g=y*y,d=g*y,h=-u*d+2*u*g-u*y,_=(1+u)*d+(-1.5-2*u)*g+(-.5+u)*y+1,b=(-1-x)*d+(1.5+x)*g+.5*y,S=x*d-x*g;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+_*a[c+R]+b*a[l+R]+S*a[p+R];return r}},po=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),p=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*f;return r}},mo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},go=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let y=(n-e)/(s-e),g=1-y;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*y;return r}let u=o*2,x=t-1;for(let y=0;y!==o;++y){let g=a[c+y],d=a[l+y],h=x*u+y*2,_=p[h],b=p[h+1],S=t*u+y*2,R=f[S],T=f[S+1],v=Ed(n,e,_,R,s);r[y]=Lu(v,g,b,T,d)}return r}};function Lu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ef(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,x=p+n;for(let y=0;y!==n;++y){let g=e[p+y];if(g!==e[u+y]||g!==e[x+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let x=0;x!==n;++x)e[u+x]=e[p+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Oh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Za;var Li=class extends An{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="color";var xo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="number";var vo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends An{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=lr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="vector";var Mo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let x=c[p],y=c[p+1];if(x.global&&(x.lastIndex=0),x.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new Mo,So=class{constructor(t){this.manager=t!==void 0?t:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Dr=class extends Ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new xe,Bh=new U,zh=new U,Us=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new U,Ua=new bn,jn=new U,Nr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Na,Ua,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new U,Hh=new ft,Gh=new ft,sn=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Gh),e.subVectors(Gh,Hh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sc=class extends Us{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=fr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ur=class extends Ki{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},rc=class extends Us{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Fr=class extends Ki{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ji=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ac=class extends Us{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Fs=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new sn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new sn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new sn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new sn(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new sn(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,u,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},bo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",Td=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",wd="[^"+zc.replace("\\.","")+"]",Ad=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Rd=/(WCOD+)?/.source.replace("WCOD",wd),Cd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Id=new RegExp("^"+Ad+Rd+Cd+Pd+"$"),Ld=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],oc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(t){let e=Id.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=oc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1);var kh=new xe,Br=class{constructor(t,e,n=0,s=1/0){this.ray=new Yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,n=[]){return lc(t,this,n,e),n.sort(Vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,n,e);return n.sort(Vh),n}};function Vh(i,t){return i.distance-t.distance}function lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],t,e,!0)}}var cc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gc(i,t,e,n){let s=Dd(n);switch(e){case Rc:return i*t;case Pc:return i*t/s.components*s.byteLength;case Co:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Po:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Io:return i*t*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case No:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Yr:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rl:case al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dd(i){switch(i){case gn:case Ec:return{byteLength:1,components:1};case Hs:case Tc:case Rn:return{byteLength:2,components:1};case Ao:case Ro:return{byteLength:2,components:4};case qn:case wo:case Fn:return{byteLength:4,components:1};case wc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ud(i){let t=new WeakMap;function e(l,c){let f=l.array,p=l.usage,u=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,p),l.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let p=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,p);else{u.sort(s);let x=0;for(let y=1;y<u.length;y++){let g=u[x],d=u[y];d.start<=g.start+g.count+1?g.count=Math.max(g.count,d.start+d.count-g.start):(++x,u[x]=d)}u.length=x+1;for(let y=0,g=u.length;y<g;y++){let d=u[y];i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:Hd,alphatest_pars_fragment:Gd,aomap_fragment:kd,aomap_pars_fragment:Vd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:fp,envmap_fragment:dp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Tp,lights_pars_begin:wp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:kp,map_pars_fragment:Vp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:Hm,depth_vert:Gm,depth_frag:km,distance_vert:Vm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:a0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:f0,sprite_vert:d0,sprite_frag:p0},Kr=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Qi});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=un),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new ne(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dl(i,t,e){return new Kr(i,{minFilter:es,generateMipmaps:t,type:Rn,colorSpace:cr,depthBuffer:e})}function Vs(i,t,e){return new Un({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:mn,blending:Qi,depthTest:!1,depthWrite:!1})}function Nu(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m0=256,Fu=256,g0=512,Wc=class{constructor(t){this._cubeMapGenerator=new fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cl(6/r),16),m0),o=Math.min(2*a,Fu),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dl(a,!1,!1),n.texture.minFilter=un);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_0());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(cl(s),Fu),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _0(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},hi={basic:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:hn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:hn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:hn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:hn([Lt.points,Lt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:hn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:hn([Lt.common,Lt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:hn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:hn([Lt.sprite,Lt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:hn([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:hn([Lt.lights,Lt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var hl={r:0,b:0,g:0},x0=new xe,nf=new ge;nf.set(-1,0,0,0,1,0,0,0,1);function v0(i,t,e,n,s,r){let a=new ce(0),o=s===!0?0:1,l,c,f=null,p=0,u=null,x=new WeakMap,y=null;function g(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let v=T.mapping;(v===vi||v===Ui||v===Gr||v===kr)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(R):T=t.get(T)}return T}function d(R){let T=R.background,v=x.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},x.set(R,v));let m=R.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==m){let E=T.image;if(!(E&&(T.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;y===null&&(y=new Wc(i)),v.renderTarget=y.fromTexture(T,m,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=m}return v.renderTarget.texture}function h(R){let T=!1,v=g(R);v===null?b(a,o):v&&v.isColor&&(b(v,1),T=!0);let m=i.xr.getEnvironmentBlendMode();m==="additive"?e.buffers.color.setClear(0,0,0,1,r):m==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,T){let v=g(T);v&&v.isCubeTexture?(c===void 0&&(c=new ne(new ri(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:is(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nf),c.material.toneMapped=Pe.getTransfer(v.colorSpace)!==De,(f!==v||p!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ne(new Nn(2,2),new Un({name:"BackgroundMaterial",uniforms:is(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function b(R,T){R.getRGB(hl,Bc(i)),e.buffers.color.setClear(hl.r,hl.g,hl.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,b(a,o)},render:h,addToRenderList:_,dispose:S}}function y0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,P,I,F,O){let V=!1,k=p(A,F,I,P);r!==k&&(r=k,c(r.object)),V=x(A,F,I,O),V&&y(A,F,I,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(A,P,I,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function p(A,P,I,F){let O=F.wireframe===!0,V=n[P.id];V===void 0&&(V={},n[P.id]=V);let k=A.isInstancedMesh===!0?A.id:0,Q=V[k];Q===void 0&&(Q={},V[k]=Q);let Y=Q[I.id];Y===void 0&&(Y={},Q[I.id]=Y);let et=Y[O];return et===void 0&&(et=u(l()),Y[O]=et),et}function u(A){let P=[],I=[],F=[];for(let O=0;O<e;O++)P[O]=0,I[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:F,object:A,attributes:{},index:null}}function x(A,P,I,F){let O=r.attributes,V=P.attributes,k=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ut=O[Y],It=V[Y];if(It===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(It=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(It=A.instanceColor)),ut===void 0||ut.attribute!==It||It&&ut.data!==It.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function y(A,P,I,F){let O={},V=P.attributes,k=0,Q=I.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ut=V[Y];ut===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ut=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ut=A.instanceColor));let It={};It.attribute=ut,ut&&ut.data&&(It.data=ut.data),O[Y]=It,k++}r.attributes=O,r.attributesNum=k,r.index=F}function g(){let A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function d(A){h(A,0)}function h(A,P){let I=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;I[A]=1,F[A]===0&&(i.enableVertexAttribArray(A),F[A]=1),O[A]!==P&&(i.vertexAttribDivisor(A,P),O[A]=P)}function _(){let A=r.newAttributes,P=r.enabledAttributes;for(let I=0,F=P.length;I<F;I++)P[I]!==A[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(A,P,I,F,O,V,k){k===!0?i.vertexAttribIPointer(A,P,I,O,V):i.vertexAttribPointer(A,P,I,F,O,V)}function S(A,P,I,F){g();let O=F.attributes,V=I.getAttributes(),k=P.defaultAttributeValues;for(let Q in V){let Y=V[Q];if(Y.location>=0){let et=O[Q];if(et===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(et=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(et=A.instanceColor)),et!==void 0){let ut=et.normalized,It=et.itemSize,oe=t.get(et);if(oe===void 0)continue;let j=oe.buffer,Tt=oe.type,Ot=oe.bytesPerElement,qt=Tt===i.INT||Tt===i.UNSIGNED_INT||et.gpuType===wo;if(et.isInterleavedBufferAttribute){let Mt=et.data,Kt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ne=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Qt=0;Qt<Y.locationSize;Qt++)h(Y.location+Qt,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Qt=0;Qt<Y.locationSize;Qt++)d(Y.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Qt=0;Qt<Y.locationSize;Qt++)b(Y.location+Qt,It/Y.locationSize,Tt,ut,Kt*Ot,(Ne+It/Y.locationSize*Qt)*Ot,qt)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)h(Y.location+Mt,et.meshPerAttribute);A.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)d(Y.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Mt=0;Mt<Y.locationSize;Mt++)b(Y.location+Mt,It/Y.locationSize,Tt,ut,It*Ot,It/Y.locationSize*Mt*Ot,qt)}}else if(k!==void 0){let ut=k[Q];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(Y.location,ut);break;case 3:i.vertexAttrib3fv(Y.location,ut);break;case 4:i.vertexAttrib4fv(Y.location,ut);break;default:i.vertexAttrib1fv(Y.location,ut)}}}}_()}function R(){E();for(let A in n){let P=n[A];for(let I in P){let F=P[I];for(let O in F){let V=F[O];for(let k in V)f(V[k].object),delete V[k];delete F[O]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let I in P){let F=P[I];for(let O in F){let V=F[O];for(let k in V)f(V[k].object),delete V[k];delete F[O]}}delete n[A.id]}function v(A){for(let P in n){let I=n[P];for(let F in I){let O=I[F];if(O[A.id]===void 0)continue;let V=O[A.id];for(let k in V)f(V[k].object),delete V[k];delete O[A.id]}}}function m(A){for(let P in n){let I=n[P],F=A.isInstancedMesh===!0?A.id:0,O=I[F];if(O!==void 0){for(let V in O){let k=O[V];for(let Q in k)f(k[Q].object),delete k[Q];delete O[V]}delete I[F],Object.keys(I).length===0&&delete n[P]}}}function E(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:m,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:d,disableUnusedAttributes:_}}function M0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let x=0;x<f;x++)u+=c[x];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let m=v===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gn&&v!==Fn&&!m&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ae("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:y,maxTextureSize:g,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:T}}function b0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let x=p.length!==0||u||n!==0||s;return s=u,n=p.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=f(p,u,0)},this.setState=function(p,u,x){let y=p.clippingPlanes,g=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!s||y===null||y.length===0||r&&!d)r?f(null):c();else{let _=r?0:n,b=_*4,S=h.clippingState||null;l.value=S,S=f(y,u,b,x);for(let R=0;R!==b;++R)S[R]=e[R];h.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,u,x,y){let g=p!==null?p.length:0,d=null;if(g!==0){if(d=l.value,y!==!0||d===null){let h=x+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<h)&&(d=new Float32Array(h));for(let b=0,S=x;b!==g;++b,S+=4)a.copy(p[b]).applyMatrix4(_,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}var Ou=256,E0=3,T0=20,sf=256,rf=16,w0=3,A0=new U,R0=new ce,pl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=A0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(R0));let d=new Fs(n,s,f);return d.position.copy(o),d.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=x,l.autoClearStencil=y,t.background=g,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,cl(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Ui?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dl(t,!1,!1),n=Math.log2(t)-E0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=P0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function C0(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function P0(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function I0(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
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
	`)}function L0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,x=!1){return u==null?null:x?a(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===Gr||x===kr)if(t.has(u)){let y=t.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let g=new Kr(y.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,y=x===Gr||x===kr,g=x===vi||x===Ui;if(y||g){let d=e.get(u),h=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new pl(i)),d=y?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return y&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new pl(i)),d=y?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",f),d.texture):null}}}return u}function o(u,x){return x===Gr?u.mapping=vi:x===kr&&(u.mapping=Ui),u}function l(u){let x=0,y=6;for(let g=0;g<y;g++)u[g]!==void 0&&x++;return x===y}function c(u){let x=u.target;x.removeEventListener("dispose",c);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function f(u){let x=u.target;x.removeEventListener("dispose",f);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function D0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let d in y.attributes)t.remove(y.attributes[d]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let g=r.get(y);g&&(t.remove(g),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function f(y){let g=y.attributes;for(let d in g)t.update(g[d],i.ARRAY_BUFFER)}function p(y){let g=y.index,d=y.attributes.position,h=0;if(d===void 0)return;let _=g!==null?g.count:d.count-1,b=d.count>=65535?_r:gr,S=new b(Math.ceil(_/3)*6,1),R=S.array;if(g!==null){let v=g.array;h=g.version;for(let m=0,E=0;m<_;m+=3){let M=v[m+0],A=v[m+1],P=v[m+2];R[E++]=M,R[E++]=A,R[E++]=A,R[E++]=P,R[E++]=P,R[E++]=M}}else{h=d.version;for(let v=0,m=0;v<_;v+=3){let E=v+0,M=v+1,A=v+2;R[m++]=E,R[m++]=M,R[m++]=M,R[m++]=A,R[m++]=A,R[m++]=E}}S.version=h;let T=r.get(y);T&&t.remove(T),r.set(y,S)}function u(y){let g=r.get(y);if(g){let d=y.index;d!==null&&g.version<d.version&&p(y)}else p(y);return r.get(y)}function x(){for(let y in s){let g=s[y].deref();g!==void 0&&l(g)}}return{get:c,update:f,getWireframeAttribute:u,dispose:x}}function U0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,p*a,x),e.update(u,n,x))}function f(p,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,x);let g=0;for(let d=0;d<x;d++)g+=u[d];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function F0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==p){let E=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;x===!0&&(b=1),y===!0&&(b=2),g===!0&&(b=3);let S=o.attributes.position.count*b,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*R*4*p),v=new dr(T,S,R,p);v.type=Fn,v.needsUpdate=!0;let m=b*4;for(let M=0;M<p;M++){let A=d[M],P=h[M],I=_[M],F=S*R*4*M;for(let O=0;O<A.count;O++){let V=O*m;x===!0&&(s.fromBufferAttribute(A,O),T[F+V+0]=s.x,T[F+V+1]=s.y,T[F+V+2]=s.z,T[F+V+3]=0),y===!0&&(s.fromBufferAttribute(P,O),T[F+V+4]=s.x,T[F+V+5]=s.y,T[F+V+6]=s.z,T[F+V+7]=0),g===!0&&(s.fromBufferAttribute(I,O),T[F+V+8]=s.x,T[F+V+9]=s.y,T[F+V+10]=s.z,T[F+V+11]=I.itemSize===4?s.w:1)}}u={count:p,texture:v,size:new ft(S,R)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function B0(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var z0={[gc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function H0(i,t,e,n,s,r){let a=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ue;f.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ee([0,2,0,0,2,0],2));let p=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(f,p),x=new ji(-1,1,1,-1,0,1),y=null,g=null,d=!1,h,_=null,b=[],S=!1,R=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let m=0;m<b.length;m++){let E=b[m];E.setSize&&E.setSize(T,v)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let v=a.width,m=a.height;b.length>0&&o===null&&(o=new dn(v,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(v,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(M=>M.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Wn(v,m),r===!0&&(c.format=li,c.type=ns)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let M=0;M<b.length;M++){let A=b[M];A.setSize&&A.setSize(v,m),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,v){if(d||T.toneMapping===oi&&b.length===0)return!1;if(_=v,v!==null){let m=v.width,E=v.height;(a.width!==m||a.height!==E)&&this.setSize(m,E)}return S===!1&&T.setRenderTarget(a),h=T.toneMapping,T.toneMapping=oi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=h,d=!0;let v=performance.now(),m=(v-R)/1e3;R=v;let E=a,M=o;for(let A=0;A<b.length;A++){let P=b[A];P.enabled!==!1&&(P.render(T,M,E,m),P.needsSwap!==!1&&(E=M,M=M===o?l:o))}if(y!==T.outputColorSpace||g!==T.toneMapping){y=T.outputColorSpace,g=T.toneMapping,p.defines={},Pe.getTransfer(y)===De&&(p.defines.SRGB_TRANSFER="");let A=z0[g];A&&(p.defines[A]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(_),T.render(u,x),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var af=new fn,of=new Wn(1,1),lf=new yr(1),cf=new dr,hf=new Ka,uf=new vr,Bu=[],zu=[],Hu=new Float32Array(16),Gu=new Float32Array(9),ku=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gl(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),en(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),en(e,n)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),en(e,n)}}function Z0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function j0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function _l(i){return i.version===0&&(i.compareFunction=Dc,i.needsUpdate=!0),i}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_l(of):r=af,e.setTexture2D(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_l(lf):r=uf,e.setTextureCube(t||r,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function ag(i){switch(i){case 5126:return G0;case 35664:return k0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return Q0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,t){i.uniform1fv(this.addr,t)}function lg(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function cg(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function hg(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fg(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pg(i,t){i.uniform1iv(this.addr,t)}function mg(i,t){i.uniform2iv(this.addr,t)}function gg(i,t){i.uniform3iv(this.addr,t)}function _g(i,t){i.uniform4iv(this.addr,t)}function xg(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_l(of):a=af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hf,r[a])}function Eg(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_l(lf):a=uf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function Vu(i,t){i.seq.push(t),i.map[t.id]=t}function Ag(i,t,e){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),a=kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vu(e,c===void 0?new Xc(o,i,t):new qc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Yc(o),Vu(e,p)),e=p}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ag(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Cg=0;function Pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xu=new ge;function Ig(i){Pe._getMatrix(Xu,Pe.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(t),o)}else return r}function Lg(i,t){let e=Ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[gc]:"Linear",[_c]:"Reinhard",[xc]:"Cineon",[Hr]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[vc]:"Custom"};function Ng(i,t){let e=Dg[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new U;function Ug(){Pe.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $r(i){return i!==""}function Yu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(zg,Hg)}function Hg(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(Gg,kg)}function kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vg={[zr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Ui]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[mc]:"ENVMAP_BLENDING_MULTIPLY",[hu]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=qg(e),p=Zg(e),u=Fg(e),x=Og(r),y=s.createProgram(),g,d,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),d.length>0&&(d+=`
`)):(g=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),d=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==oi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=Zc(a),a=Yu(a,e),a=Zu(a,e),o=Zc(o),o=Yu(o,e),o=Zu(o,e),a=Ju(a),o=Ju(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=h+g+a,b=h+d+o,S=Wu(s,s.VERTEX_SHADER,_),R=Wu(s,s.FRAGMENT_SHADER,b);s.attachShader(y,S),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(M){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(R)||"",F=A.trim(),O=P.trim(),V=I.trim(),k=!0,Q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,R);else{let Y=qu(s,S,"vertex"),et=qu(s,R,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+Y+`
`+et)}else F!==""?ae("WebGLProgram: Program Info Log:",F):(O===""||V==="")&&(Q=!1);Q&&(M.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:d}})}s.deleteShader(S),s.deleteShader(R),v=new ks(s,y),m=Bg(s,y)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let m;this.getAttributes=function(){return m===void 0&&T(this),m};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,Rg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=R,this}var $g=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Kg(i){return i===Fi||i===Yr||i===Zr}function jg(i,t,e,n,s,r){let a=new Rs,o=new Jc,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function y(v,m,E,M,A,P){let I=M.fog,F=A.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?M.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||O,V),Q=u[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&ae("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ut=et!==void 0?et.length:0,It=0;F.morphAttributes.position!==void 0&&(It=1),F.morphAttributes.normal!==void 0&&(It=2),F.morphAttributes.color!==void 0&&(It=3);let oe,j,Tt,Ot;if(Q){let Ct=hi[Q];oe=Ct.vertexShader,j=Ct.fragmentShader}else{oe=v.vertexShader,j=v.fragmentShader;let Ct=o.getVertexShaderStage(v),ue=o.getFragmentShaderStage(v);o.update(v,Ct,ue),Tt=Ct.id,Ot=ue.id}let qt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Kt=A.isInstancedMesh===!0,Ne=A.isBatchedMesh===!0,Qt=!!v.map,ye=!!v.matcap,he=!!k,st=he&&k.isPMREMTexture===!0,dt=!!v.aoMap,_t=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,pt=!!v.normalMap,Bt=!!v.displacementMap,kt=!!v.emissiveMap,le=!!v.metalnessMap,de=!!v.roughnessMap,Ae=v.anisotropy>0,z=v.clearcoat>0,Se=v.diffuseRoughness>0,se=v.dispersion>0,pe=v.retroreflectivity>0,xt=v.iridescence>0,Ie=v.sheen>0,te=v.transmission>0,ie=Ae&&!!v.anisotropyMap,L=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,X=z&&!!v.clearcoatRoughnessMap,ht=Se&&!!v.diffuseRoughnessMap,it=xt&&!!v.iridescenceMap,vt=xt&&!!v.iridescenceThicknessMap,mt=Ie&&!!v.sheenColorMap,tt=Ie&&!!v.sheenRoughnessMap,K=!!v.specularMap,lt=!!v.specularColorMap,Ht=!!v.specularIntensityMap,D=te&&!!v.transmissionMap,G=te&&!!v.thicknessMap,at=!!v.gradientMap,gt=!!v.alphaMap,St=v.alphaTest>0,bt=!!v.alphaHash,Zt=!!v.extensions,ct=oi;v.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let me=st?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:oe,fragmentShader:j,defines:v.defines,customVertexShaderID:Tt,customFragmentShaderID:Ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Ne,batchingColor:Ne&&A._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&A.instanceColor!==null,instancingMorph:Kt&&A.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:ye,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:st,envMapMaxLod:st?me.length-1:null,envMapSize:st?me[0].width:null,aoMap:dt,lightMap:_t,bumpMap:Rt,normalMap:pt,displacementMap:Bt,emissiveMap:kt,normalMapObjectSpace:pt&&v.normalMapType===pu,normalMapTangentSpace:pt&&v.normalMapType===ll,packedNormalMap:pt&&v.normalMapType===ll&&Kg(v.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:Ae,anisotropyMap:ie,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Se,diffuseRoughnessMap:ht,dispersion:se,retroreflection:pe,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:Ie,sheenColorMap:mt,sheenRoughnessMap:tt,specularMap:K,specularColorMap:lt,specularIntensityMap:Ht,transmission:te,transmissionMap:D,thicknessMap:G,gradientMap:at,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:bt,combine:v.combine,mapUv:Qt&&x(v.map.channel),aoMapUv:dt&&x(v.aoMap.channel),lightMapUv:_t&&x(v.lightMap.channel),bumpMapUv:Rt&&x(v.bumpMap.channel),normalMapUv:pt&&x(v.normalMap.channel),displacementMapUv:Bt&&x(v.displacementMap.channel),emissiveMapUv:kt&&x(v.emissiveMap.channel),metalnessMapUv:le&&x(v.metalnessMap.channel),roughnessMapUv:de&&x(v.roughnessMap.channel),anisotropyMapUv:ie&&x(v.anisotropyMap.channel),clearcoatMapUv:L&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&x(v.sheenRoughnessMap.channel),specularMapUv:K&&x(v.specularMap.channel),specularColorMapUv:lt&&x(v.specularColorMap.channel),specularIntensityMapUv:Ht&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:G&&x(v.thicknessMap.channel),alphaMapUv:gt&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||Ae),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(Qt||gt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:It,numSunLights:m.sun.length,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numSunLightShadows:m.sunShadowMap.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Pe.getTransfer(v.map.colorSpace)===De,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(v.emissiveMap.colorSpace)===De,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function g(v){let m=[];if(v.shaderID?m.push(v.shaderID):(m.push(v.customVertexShaderID),m.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)m.push(E),m.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(d(m,v),h(m,v)),m.push(v.customProgramCacheKey),m.join()}function d(v,m){v.push(m.precision),v.push(m.outputColorSpace),v.push(m.envMapMode),v.push(m.envMapPMREM),v.push(m.envMapMaxLod),v.push(m.envMapSize),v.push(m.mapUv),v.push(m.alphaMapUv),v.push(m.lightMapUv),v.push(m.aoMapUv),v.push(m.bumpMapUv),v.push(m.normalMapUv),v.push(m.displacementMapUv),v.push(m.emissiveMapUv),v.push(m.metalnessMapUv),v.push(m.roughnessMapUv),v.push(m.anisotropyMapUv),v.push(m.clearcoatMapUv),v.push(m.clearcoatNormalMapUv),v.push(m.clearcoatRoughnessMapUv),v.push(m.diffuseRoughnessMapUv),v.push(m.iridescenceMapUv),v.push(m.iridescenceThicknessMapUv),v.push(m.sheenColorMapUv),v.push(m.sheenRoughnessMapUv),v.push(m.specularMapUv),v.push(m.specularColorMapUv),v.push(m.specularIntensityMapUv),v.push(m.transmissionMapUv),v.push(m.thicknessMapUv),v.push(m.combine),v.push(m.fogExp2),v.push(m.sizeAttenuation),v.push(m.morphTargetsCount),v.push(m.numSunLights),v.push(m.numDirLights),v.push(m.numPointLights),v.push(m.numSpotLights),v.push(m.numSpotLightMaps),v.push(m.numHemiLights),v.push(m.numRectAreaLights),v.push(m.numSunLightShadows),v.push(m.numDirLightShadows),v.push(m.numPointLightShadows),v.push(m.numSpotLightShadows),v.push(m.numSpotLightShadowsWithMaps),v.push(m.numLightProbeGrids),v.push(m.shadowMapType),v.push(m.toneMapping),v.push(m.numClippingPlanes),v.push(m.numClipIntersection),v.push(m.depthPacking)}function h(v,m){a.disableAll(),m.instancing&&a.enable(0),m.instancingColor&&a.enable(1),m.instancingMorph&&a.enable(2),m.matcap&&a.enable(3),m.envMap&&a.enable(4),m.normalMapObjectSpace&&a.enable(5),m.normalMapTangentSpace&&a.enable(6),m.clearcoat&&a.enable(7),m.iridescence&&a.enable(8),m.alphaTest&&a.enable(9),m.vertexColors&&a.enable(10),m.vertexAlphas&&a.enable(11),m.vertexUv1s&&a.enable(12),m.vertexUv2s&&a.enable(13),m.vertexUv3s&&a.enable(14),m.vertexTangents&&a.enable(15),m.anisotropy&&a.enable(16),m.alphaHash&&a.enable(17),m.batching&&a.enable(18),m.dispersion&&a.enable(19),m.retroreflection&&a.enable(24),m.diffuseRoughness&&a.enable(25),m.batchingColor&&a.enable(20),m.gradientMap&&a.enable(21),m.packedNormalMap&&a.enable(22),m.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),m.numLightProbeGrids>0&&a.enable(22),m.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let m=u[v.type],E;if(m){let M=hi[m];E=Iu.clone(M.uniforms)}else E=v.uniforms;return E}function b(v,m){let E=f.get(m);return E!==void 0?++E.usedTimes:(E=new Jg(i,m,v,s),c.push(E),f.set(m,E)),E}function S(v){if(--v.usedTimes===0){let m=c.indexOf(v);c[m]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function T(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function Qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function o(u,x,y,g,d,h){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:x,material:y,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:d,group:h},i[t]=_):(_.id=u.id,_.object=u,_.geometry=x,_.material=y,_.materialVariant=a(u),_.groupOrder=g,_.renderOrder=u.renderOrder,_.z=d,_.group=h),t++,_}function l(u,x,y,g,d,h,_){_.reversedDepth===!0&&(d=-d);let b=o(u,x,y,g,d,h);y.transmission>0?n.push(b):y.transparent===!0?s.push(b):e.push(b)}function c(u,x,y,g,d,h){let _=o(u,x,y,g,d,h);y.transmission>0?n.unshift(_):y.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,x){e.length>1&&e.sort(u||t_),n.length>1&&n.sort(x||Ku),s.length>1&&s.sort(x||Ku)}function p(){for(let u=t,x=i.length;u<x;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function e_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ce};break;case"SpotLight":e={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a_(i){let t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new xe,a=new xe;function o(c){let f=0,p=0,u=0,x=0,y=0,g=0,d=0,h=0,_=0,b=0,S=0,R=0,T=0,v=0,m=0,E=0;c.sort(r_);for(let A=0,P=c.length;A<P;A++){let I=c[A],F=I.color,O=I.intensity,V=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fi?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=F.r*O,p+=F.g*O,u+=F.b*O;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[y]=et,n.sunShadowMap[y]=k;let ut=Y.getViewportCount();for(let It=0;It<ut;It++)n.sunShadowMatrix[g+It]=Y.getMatrix(It),n.sunShadowCascade[g+It]=Y._cascadeData[It];g+=ut,y++}n.sun[x]=Q,x++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=I.shadow.matrix,R++}n.directional[d]=Q,d++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(O),Q.distance=V,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[_]=Q;let Y=I.shadow;if(I.map&&(n.spotLightMap[m]=I.map,m++,Y.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=Y.matrix,I.castShadow){let et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,n.spotShadow[_]=et,n.spotShadowMap[_]=k,v++}_++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(F).multiplyScalar(O),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=Q,b++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,et.shadowCameraNear=Y.camera.near,et.shadowCameraFar=Y.camera.far,n.pointShadow[h]=et,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=I.shadow.matrix,T++}n.point[h]=Q,h++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(O),Q.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[S]=Q,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=u;let M=n.hash;(M.sunLength!==x||M.directionalLength!==d||M.pointLength!==h||M.spotLength!==_||M.rectAreaLength!==b||M.hemiLength!==S||M.numSunShadows!==y||M.numDirectionalShadows!==R||M.numPointShadows!==T||M.numSpotShadows!==v||M.numSpotMaps!==m)&&(n.sun.length=x,n.directional.length=d,n.spot.length=_,n.rectArea.length=b,n.point.length=h,n.hemi.length=S,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+m-E,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=E,M.sunLength=x,M.directionalLength=d,M.pointLength=h,M.spotLength=_,M.rectAreaLength=b,M.hemiLength=S,M.numSunShadows=y,M.numDirectionalShadows=R,M.numPointShadows=T,M.numSpotShadows=v,M.numSpotMaps=m,n.version=s_++)}function l(c,f){let p=0,u=0,x=0,y=0,g=0,d=0,h=f.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),p++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(S.isSpotLight){let R=n.spot[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),y++}else if(S.isRectAreaLight){let R=n.rectArea[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let R=n.point[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),x++}else if(S.isHemisphereLight){let R=n.hemi[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),d++}}}return{setup:o,setupView:l,state:n}}function Qu(i){let t=new a_(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qu(i),t.set(s,[o])):r>=a.length?(o=new Qu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],u_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],tf=new xe,Jr=new U,Vc=new U;function f_(i,t,e){let n=new Ci,s=new ft,r=new ft,a=new Be,o=new ho,l=new uo,c={},f=e.maxTextureSize,p={[Ni]:mn,[mn]:Ni,[ai]:ai},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let y=new Ue;y.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ne(y,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let h=this.type;this.render=function(T,v,m){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Eo&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let E=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=h!==this.type;I&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=T.length;F<O;F++){let V=T[F],k=V.shadow;if(k===void 0){ae("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Os){if(V.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new dn(s.x,s.y,{format:Fi,type:Rn,minFilter:un,magFilter:un,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Wn(s.x,s.y,Fn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=ei,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Je,k.map.depthTexture.magFilter=Je}else V.isPointLight?(k.map=new Kr(s.x),k.map.depthTexture=new yr(s.x,qn)):(k.map=new dn(s.x,s.y),k.map.depthTexture=new Wn(s.x,s.y,qn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=ei,this.type===zr?(k.map.depthTexture.compareFunction=Y?Lc:Ic,k.map.depthTexture.minFilter=un,k.map.depthTexture.magFilter=un):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Je,k.map.depthTexture.magFilter=Je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let et=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,m);let ut=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:m.layers;for(let It=0;It<et;It++){let oe=k.getCamera(It);if(V.isPointLight){let j=k.camera,Tt=k.matrix,Ot=V.distance||j.far;Ot!==j.far&&(j.far=Ot,j.updateProjectionMatrix()),Jr.setFromMatrixPosition(V.matrixWorld),j.position.copy(Jr),Vc.copy(j.position),Vc.add(h_[It]),j.up.copy(u_[It]),j.lookAt(Vc),j.updateMatrixWorld(),Tt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),tf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(tf,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,It),i.clear();else{It===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(It);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(a)}n=k.getFrustum(It),S(v,m,oe,V,ut,this.type)}k.isPointLightShadow!==!0&&this.type===Os&&_(k,m),k.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(E,M,A)};function _(T,v){let m=t.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new dn(s.x,s.y,{format:Fi,type:Rn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,m,u,g,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,m,x,g,null)}function b(T,v,m,E){let M=null,A=m.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=m.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=M.uuid,I=v.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let O=F[I];O===void 0&&(O=M.clone(),F[I]=O,v.addEventListener("dispose",R)),M=O}if(M.visible=v.visible,M.wireframe=v.wireframe,E===Os?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:p[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,m.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=m}return M}function S(T,v,m,E,M,A){if(T.visible===!1)return;if(T.layers.test(M)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,T.matrixWorld);let F=t.update(T),O=T.material;if(Array.isArray(O)){let V=F.groups;for(let k=0,Q=V.length;k<Q;k++){let Y=V[k],et=O[Y.materialIndex];if(et&&et.visible){let ut=b(T,et,E,A);T.onBeforeShadow(i,T,v,m,F,ut,Y),i.renderBufferDirect(m,null,F,ut,T,Y),T.onAfterShadow(i,T,v,m,F,ut,Y)}}}else if(O.visible){let V=b(T,O,E,A);T.onBeforeShadow(i,T,v,m,F,V,null),i.renderBufferDirect(m,null,F,V,T,null),T.onAfterShadow(i,T,v,m,F,V,null)}}let I=T.children;for(let F=0,O=I.length;F<O;F++)S(I[F],v,m,E,M,A)}function R(T){T.target.removeEventListener("dispose",R);for(let m in c){let E=c[m],M=T.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function d_(i,t){function e(){let D=!1,G=new Be,at=null,gt=new Be(0,0,0,0);return{setMask:function(St){at!==St&&!D&&(i.colorMask(St,St,St,St),at=St)},setLocked:function(St){D=St},setClear:function(St,bt,Zt,ct,me){me===!0&&(St*=ct,bt*=ct,Zt*=ct),G.set(St,bt,Zt,ct),gt.equals(G)===!1&&(i.clearColor(St,bt,Zt,ct),gt.copy(G))},reset:function(){D=!1,at=null,gt.set(-1,0,0,0)}}}function n(){let D=!1,G=!1,at=null,gt=null,St=null;return{setReversed:function(bt){if(G!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),G=bt;let ct=St;St=null,this.setClear(ct)}},getReversed:function(){return G},setTest:function(bt){bt?Mt(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(bt){at!==bt&&!D&&(i.depthMask(bt),at=bt)},setFunc:function(bt){if(G&&(bt=Tu[bt]),gt!==bt){switch(bt){case za:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=bt}},setLocked:function(bt){D=bt},setClear:function(bt){St!==bt&&(St=bt,G&&(bt=1-bt),i.clearDepth(bt))},reset:function(){D=!1,at=null,gt=null,St=null,G=!1}}}function s(){let D=!1,G=null,at=null,gt=null,St=null,bt=null,Zt=null,ct=null,me=null;return{setTest:function(Vt){D||(Vt?Mt(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Vt){G!==Vt&&!D&&(i.stencilMask(Vt),G=Vt)},setFunc:function(Vt,Ct,ue){(at!==Vt||gt!==Ct||St!==ue)&&(i.stencilFunc(Vt,Ct,ue),at=Vt,gt=Ct,St=ue)},setOp:function(Vt,Ct,ue){(bt!==Vt||Zt!==Ct||ct!==ue)&&(i.stencilOp(Vt,Ct,ue),bt=Vt,Zt=Ct,ct=ue)},setLocked:function(Vt){D=Vt},setClear:function(Vt){me!==Vt&&(i.clearStencil(Vt),me=Vt)},reset:function(){D=!1,G=null,at=null,gt=null,St=null,bt=null,Zt=null,ct=null,me=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},p={},u={},x=new WeakMap,y=[],g=null,d=!1,h=null,_=null,b=null,S=null,R=null,T=null,v=null,m=new ce(0,0,0),E=0,M=!1,A=null,P=null,I=null,F=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=Q>=2);let et=null,ut={},It=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),j=new Be().fromArray(It),Tt=new Be().fromArray(oe);function Ot(D,G,at,gt){let St=new Uint8Array(4),bt=i.createTexture();i.bindTexture(D,bt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<at;Zt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(G+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return bt}let qt={};qt[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Es),pt(!1),Bt(hc),Mt(i.CULL_FACE),_t(Qi);function Mt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Kt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function Ne(D,G){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===G&&u[i.READ_FRAMEBUFFER]===G?!1:(i.bindFramebuffer(i.FRAMEBUFFER,G),u[i.DRAW_FRAMEBUFFER]=G,u[i.READ_FRAMEBUFFER]=G,!0):u[D]===G?!1:(i.bindFramebuffer(D,G),u[D]=G,!0)}function Qt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function ye(D,G){let at=y,gt=!1;if(D){at=x.get(G),at===void 0&&(at=[],x.set(G,at));let St=D.textures;if(at.length!==St.length||at[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=St.length;bt<Zt;bt++)at[bt]=i.COLOR_ATTACHMENT0+bt;at.length=St.length,gt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,gt=!0);gt&&i.drawBuffers(at)}function he(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let st={[ts]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};st[Jh]=i.MIN,st[$h]=i.MAX;let dt={[Kh]:i.ZERO,[jh]:i.ONE,[Qh]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(D,G,at,gt,St,bt,Zt,ct,me,Vt){if(D===Qi){d===!0&&(Kt(i.BLEND),d=!1);return}if(d===!1&&(Mt(i.BLEND),d=!0),D!==qh){if(D!==h||Vt!==M){if((_!==ts||R!==ts)&&(i.blendEquation(i.FUNC_ADD),_=ts,R=ts),Vt)switch(D){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",D);break}else switch(D){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",D);break}b=null,S=null,T=null,v=null,m.set(0,0,0),E=0,h=D,M=Vt}return}St=St||G,bt=bt||at,Zt=Zt||gt,(G!==_||St!==R)&&(i.blendEquationSeparate(st[G],st[St]),_=G,R=St),(at!==b||gt!==S||bt!==T||Zt!==v)&&(i.blendFuncSeparate(dt[at],dt[gt],dt[bt],dt[Zt]),b=at,S=gt,T=bt,v=Zt),(ct.equals(m)===!1||me!==E)&&(i.blendColor(ct.r,ct.g,ct.b,me),m.copy(ct),E=me),h=D,M=!1}function Rt(D,G){D.side===ai?Kt(i.CULL_FACE):Mt(i.CULL_FACE);let at=D.side===mn;G&&(at=!at),pt(at),D.blending===Bs&&D.transparent===!1?_t(Qi):_t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let gt=D.stencilWrite;o.setTest(gt),gt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(D){A!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),A=D)}function Bt(D){D!==Wh?(Mt(i.CULL_FACE),D!==P&&(D===hc?i.cullFace(i.BACK):D===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),P=D}function kt(D){D!==I&&(k&&i.lineWidth(D),I=D)}function le(D,G,at){D?(Mt(i.POLYGON_OFFSET_FILL),(F!==G||O!==at)&&(F=G,O=at,a.getReversed()&&(G=-G,at=-at),i.polygonOffset(G,at))):Kt(i.POLYGON_OFFSET_FILL)}function de(D){D?Mt(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function Ae(D){D===void 0&&(D=i.TEXTURE0+V-1),et!==D&&(i.activeTexture(D),et=D)}function z(D,G,at){at===void 0&&(et===null?at=i.TEXTURE0+V-1:at=et);let gt=ut[at];gt===void 0&&(gt={type:void 0,texture:void 0},ut[at]=gt),(gt.type!==D||gt.texture!==G)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(D,G||qt[D]),gt.type=D,gt.texture=G)}function Se(){let D=ut[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(D){re("WebGLState:",D)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(D){re("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){re("WebGLState:",D)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(D){re("WebGLState:",D)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(D){re("WebGLState:",D)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(D){re("WebGLState:",D)}}function L(){try{i.texStorage2D(...arguments)}catch(D){re("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){re("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){re("WebGLState:",D)}}function ht(){try{i.texImage3D(...arguments)}catch(D){re("WebGLState:",D)}}function it(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function vt(D,G){p[D]!==G&&(i.pixelStorei(D,G),p[D]=G)}function mt(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function tt(D){Tt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Tt.copy(D))}function K(D,G){let at=c.get(G);at===void 0&&(at=new WeakMap,c.set(G,at));let gt=at.get(D);gt===void 0&&(gt=i.getUniformBlockIndex(G,D.name),i.uniformBlockBinding(G,gt,gt),at.set(D,gt))}function lt(D,G,at){let St=c.get(G).get(D);l[St]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,at),l[St]=at)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},et=null,ut={},u={},l={},x=new WeakMap,y=[],g=null,d=!1,h=null,_=null,b=null,S=null,R=null,T=null,v=null,m=new ce(0,0,0),E=0,M=!1,A=null,P=null,I=null,F=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Kt,bindFramebuffer:Ne,getBoundFramebuffer:Qt,drawBuffers:ye,useProgram:he,setBlending:_t,setMaterial:Rt,setFlipSided:pt,setCullFace:Bt,setLineWidth:kt,setPolygonOffset:le,setScissorTest:de,activeTexture:Ae,bindTexture:z,unbindTexture:Se,compressedTexImage2D:se,compressedTexImage3D:pe,texImage2D:X,texImage3D:ht,pixelStorei:vt,getParameter:it,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:L,texStorage3D:w,texSubImage2D:xt,texSubImage3D:Ie,compressedTexSubImage2D:te,compressedTexSubImage3D:ie,scissor:mt,viewport:tt,reset:Ht}}function p_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,f=new WeakMap,p=new Set,u,x=new WeakMap,y=new Set,g=new FinalizationRegistry(L=>y.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,w){return d?new OffscreenCanvas(L,w):ur("canvas")}function _(L,w,X){let ht=1,it=ie(L);if((it.width>X||it.height>X)&&(ht=X/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(ht*it.width),mt=Math.floor(ht*it.height);u===void 0&&(u=h(vt,mt));let tt=w?h(vt,mt):u;return tt.width=vt,tt.height=mt,tt.getContext("2d").drawImage(L,0,0,vt,mt),ae("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+mt+")."),tt}else return"data"in L&&ae("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function b(L){return L.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,w,X,ht,it,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;ht&&(mt=t.get("EXT_texture_norm16"),mt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8),X===i.UNSIGNED_SHORT&&mt&&(tt=mt.R16_EXT),X===i.SHORT&&mt&&(tt=mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),w===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8),X===i.UNSIGNED_SHORT&&mt&&(tt=mt.RG16_EXT),X===i.SHORT&&mt&&(tt=mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&mt&&(tt=mt.RGB16_EXT),X===i.SHORT&&mt&&(tt=mt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let K=vt?hr:Pe.getTransfer(it);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=K===De?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&mt&&(tt=mt.RGBA16_EXT),X===i.SHORT&&mt&&(tt=mt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(L,w){let X;return L?w===null||w===qn||w===ns?X=i.DEPTH24_STENCIL8:w===Fn?X=i.DEPTH32F_STENCIL8:w===Hs&&(X=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===ns?X=i.DEPTH_COMPONENT24:w===Fn?X=i.DEPTH_COMPONENT32F:w===Hs&&(X=i.DEPTH_COMPONENT16),X}function m(L,w){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Je&&L.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){let w=new WeakRef(L);n.get(L).__ref=w,y.add(w),g.register(L,w,w)}function M(L){let w=n.get(L).__ref;w!==void 0&&(y.delete(w),g.unregister(w))}function A(L){I(L.target)}function P(L){F(L.target)}function I(L){L.removeEventListener("dispose",A),M(L),V(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function F(L){L.removeEventListener("dispose",P),M(L),Q(L)}function O(){for(let L of y){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):I(w))}y.clear(),p.clear()}function V(L){let w=n.get(L);if(w.__webglInit===void 0)return;let X=L.source,ht=x.get(X);if(ht){let it=ht[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(L),Object.keys(ht).length===0&&x.delete(X)}n.remove(L)}function k(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let X=L.source,ht=x.get(X);delete ht[w.__cacheKey],a.memory.textures--}function Q(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&I(X),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let vt=0;vt<w.__webglFramebuffer[it].length;vt++)i.deleteFramebuffer(w.__webglFramebuffer[it][vt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ht=L.textures;for(let it=0,vt=ht.length;it<vt;it++){let mt=n.get(ht[it]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(ht[it])}n.remove(L)}let Y=0;function et(){Y=0}function ut(){return Y}function It(L){Y=L}function oe(){let L=Y;return L>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function j(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Tt(L,w){let X=n.get(L);if(L.isVideoTexture&&Ie(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ht=L.image;if(ht===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(X,L,w);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function Ot(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){_t(X,L,w);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function qt(L,w){let X=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){_t(X,L,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function Mt(L,w){let X=n.get(L);if(L.version>0&&X.__version!==L.version){Rt(X,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Kt={[qa]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},Ne={[Je]:i.NEAREST,[To]:i.NEAREST_MIPMAP_NEAREST,[bc]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[fu]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},Qt={[gu]:i.NEVER,[Dc]:i.ALWAYS,[_u]:i.LESS,[Ic]:i.LEQUAL,[xu]:i.EQUAL,[Lc]:i.GEQUAL,[vu]:i.GREATER,[yu]:i.NOTEQUAL};function ye(L,w){let X=w.magFilter,ht=w.minFilter;if(w.type===Fn&&w.format!==ei&&w.format!==li&&t.has("OES_texture_float_linear")===!1&&((X!==Je||ht!==Je&&ht!==To)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Je,ht=ht!==Je&&ht!==un&&w.mipmaps.length>0?To:Je),i.texParameteri(L,i.TEXTURE_WRAP_S,Kt[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Kt[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Kt[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ne[X]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ne[ht]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==bc&&w.minFilter!==es||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A),E(w));let ht=w.source,it=x.get(ht);it===void 0&&(it={},x.set(ht,it));let vt=j(w);if(vt!==L.__cacheKey){it[vt]===void 0&&(it[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[vt].usedTimes++;let mt=it[L.__cacheKey];mt!==void 0&&(it[L.__cacheKey].usedTimes--,mt.usedTimes===0&&k(w)),L.__cacheKey=vt,L.__webglTexture=it[vt].texture}return X}function st(L,w,X){return Math.floor(Math.floor(L/X)/w)}function dt(L,w,X,ht){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,ht,w.data);else{vt.sort((Ht,D)=>Ht.start-D.start);let mt=0;for(let Ht=1;Ht<vt.length;Ht++){let D=vt[mt],G=vt[Ht],at=D.start+D.count,gt=st(G.start,w.width,4),St=st(D.start,w.width,4);G.start<=at+1&&gt===St&&st(G.start+G.count-1,w.width,4)===gt?D.count=Math.max(D.count,G.start+G.count-D.start):(++mt,vt[mt]=G)}vt.length=mt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ht=0,D=vt.length;Ht<D;Ht++){let G=vt[Ht],at=Math.floor(G.start/4),gt=Math.ceil(G.count/4),St=at%w.width,bt=Math.floor(at/w.width),Zt=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,St,bt,Zt,ct,X,ht,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function _t(L,w,X){let ht=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=i.TEXTURE_3D);let it=he(L,w),vt=w.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+X);let mt=n.get(vt);if(vt.version!==mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=Pe.getPrimaries(Pe.workingColorSpace),me=w.colorSpace===yi?null:Pe.getPrimaries(w.colorSpace),Vt=w.colorSpace===yi||ct===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=_(w.image,!1,s.maxTextureSize);K=te(w,K);let lt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),D=T(w.internalFormat,lt,Ht,w.normalized,w.colorSpace,w.isVideoTexture);ye(ht,w);let G,at=w.mipmaps,gt=w.isVideoTexture!==!0,St=mt.__version===void 0||it===!0,bt=vt.dataReady,Zt=m(w,K);if(w.isDepthTexture)D=v(w.format===li,w.type),St&&(gt?e.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,lt,Ht,null));else if(w.isDataTexture)if(at.length>0){gt&&St&&e.texStorage2D(i.TEXTURE_2D,Zt,D,at[0].width,at[0].height);for(let ct=0,me=at.length;ct<me;ct++)G=at[ct],gt?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,G.width,G.height,lt,Ht,G.data):e.texImage2D(i.TEXTURE_2D,ct,D,G.width,G.height,0,lt,Ht,G.data);w.generateMipmaps=!1}else gt?(St&&e.texStorage2D(i.TEXTURE_2D,Zt,D,K.width,K.height),bt&&dt(w,K,lt,Ht)):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,lt,Ht,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,D,at[0].width,at[0].height,K.depth);for(let ct=0,me=at.length;ct<me;ct++)if(G=at[ct],w.format!==Yn)if(lt!==null)if(gt){if(bt)if(w.layerUpdates.size>0){let Vt=Gc(G.width,G.height,w.format,w.type);for(let Ct of w.layerUpdates){let ue=G.data.subarray(Ct*Vt/G.data.BYTES_PER_ELEMENT,(Ct+1)*Vt/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ct,G.width,G.height,1,lt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,G.width,G.height,K.depth,lt,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,D,G.width,G.height,K.depth,0,G.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,G.width,G.height,K.depth,lt,Ht,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,D,G.width,G.height,K.depth,0,lt,Ht,G.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(i.TEXTURE_2D,Zt,D,at[0].width,at[0].height);for(let ct=0,me=at.length;ct<me;ct++)G=at[ct],w.format!==Yn?lt!==null?gt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,G.width,G.height,lt,G.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,D,G.width,G.height,0,G.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,G.width,G.height,lt,Ht,G.data):e.texImage2D(i.TEXTURE_2D,ct,D,G.width,G.height,0,lt,Ht,G.data)}else if(w.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,D,K.width,K.height,K.depth),bt)if(w.layerUpdates.size>0){let ct=Gc(K.width,K.height,w.format,w.type);for(let me of w.layerUpdates){let Vt=K.data.subarray(me*ct/K.data.BYTES_PER_ELEMENT,(me+1)*ct/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,K.width,K.height,1,lt,Ht,Vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,Ht,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,lt,Ht,K.data);else if(w.isData3DTexture)gt?(St&&e.texStorage3D(i.TEXTURE_3D,Zt,D,K.width,K.height,K.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,Ht,K.data)):e.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,lt,Ht,K.data);else if(w.isFramebufferTexture){if(St)if(gt)e.texStorage2D(i.TEXTURE_2D,Zt,D,K.width,K.height);else{let ct=K.width,me=K.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,D,ct,me,0,lt,Ht,null),ct>>=1,me>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ct){ct.appendChild(K),p.add(w),ct.onpaint=ue=>{let Ye=ue.changedElements;for(let an of p)Ye.includes(an.image)&&(an.needsUpdate=!0)},ct.requestPaint();return}let me;try{me=ct.getElementImageDefaultSize(K)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;ct.requestPaint();return}let Vt=Math.ceil(me.width),Ct=Math.ceil(me.height);if(Vt===0||Ct===0)return;(St||L.__width!==Vt||L.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Vt,L.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Vt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(gt&&St){let ct=ie(at[0]);e.texStorage2D(i.TEXTURE_2D,Zt,D,ct.width,ct.height)}for(let ct=0,me=at.length;ct<me;ct++)G=at[ct],gt?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,lt,Ht,G):e.texImage2D(i.TEXTURE_2D,ct,D,lt,Ht,G);w.generateMipmaps=!1}else if(gt){if(St){let ct=ie(K);e.texStorage2D(i.TEXTURE_2D,Zt,D,ct.width,ct.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Ht,K)}else e.texImage2D(i.TEXTURE_2D,0,D,lt,Ht,K);b(w)&&w.mipmapsAutoUpdate===!0&&S(ht),mt.__version=vt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Rt(L,w,X){if(w.image.length!==6)return;let ht=he(L,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);let vt=n.get(it);if(it.version!==vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let mt=Pe.getPrimaries(Pe.workingColorSpace),tt=w.colorSpace===yi?null:Pe.getPrimaries(w.colorSpace),K=w.colorSpace===yi||mt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ht=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!lt&&!Ht?D[Ct]=_(w.image[Ct],!0,s.maxCubemapSize):D[Ct]=Ht?w.image[Ct].image:w.image[Ct],D[Ct]=te(w,D[Ct]);let G=D[0],at=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),St=T(w.internalFormat,at,gt,w.normalized,w.colorSpace),bt=w.isVideoTexture!==!0,Zt=vt.__version===void 0||ht===!0,ct=it.dataReady,me=m(w,G);ye(i.TEXTURE_CUBE_MAP,w);let Vt;if(w.isDepthTexture){if(St=v(w.format===li,w.type),Zt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,G.width,G.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,G.width,G.height,0,at,gt,null)}else if(lt){bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,St,G.width,G.height);for(let Ct=0;Ct<6;Ct++){Vt=D[Ct].mipmaps;for(let ue=0;ue<Vt.length;ue++){let Ye=Vt[ue];w.format!==Yn?at!==null?bt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,0,0,Ye.width,Ye.height,at,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,St,Ye.width,Ye.height,0,Ye.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,0,0,Ye.width,Ye.height,at,gt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue,St,Ye.width,Ye.height,0,at,gt,Ye.data)}}}else{if(Vt=w.mipmaps,bt&&Zt){Vt.length>0&&me++;let Ct=ie(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ht){bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,at,gt,D[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,D[Ct].width,D[Ct].height,0,at,gt,D[Ct].data);for(let ue=0;ue<Vt.length;ue++){let an=Vt[ue].image[Ct].image;bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,0,0,an.width,an.height,at,gt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,St,an.width,an.height,0,at,gt,an.data)}}else{bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,at,gt,D[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,at,gt,D[Ct]);for(let ue=0;ue<Vt.length;ue++){let Ye=Vt[ue];bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,0,0,at,gt,Ye.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ue+1,St,at,gt,Ye.image[Ct])}}}b(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),vt.__version=it.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function pt(L,w,X,ht,it,vt){let mt=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),K=T(X.internalFormat,mt,tt,X.normalized,X.colorSpace),lt=n.get(w),Ht=n.get(X);if(Ht.__renderTarget=w,!lt.__hasExternalTextures){let D=Math.max(1,w.width>>vt),G=Math.max(1,w.height>>vt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,K,D,G,w.depth,0,mt,tt,null):e.texImage2D(it,vt,K,D,G,0,mt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,it,Ht.__webglTexture,0,pe(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,it,Ht.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(L,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let ht=w.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,vt=v(w.stencilBuffer,it),mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(w),vt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(w),vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,L)}else{let ht=w.textures;for(let it=0;it<ht.length;it++){let vt=ht[it],mt=r.convert(vt.format,vt.colorSpace),tt=r.convert(vt.type),K=T(vt.internalFormat,mt,tt,vt.normalized,vt.colorSpace);xt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(w),K,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(L,w,X){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let vt=ht?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||vt.width!==w.width||vt.height!==w.height)&&(vt.width=w.width,vt.height=w.height,w.depthTexture.needsUpdate=!0),ht?Mt(w.depthTexture,0):Tt(w.depthTexture,0);let mt=it.__webglTexture,tt=pe(w),K=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,lt=w.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ei)xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,mt,0);else if(w.depthTexture.format===li)xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(L){let w=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ht=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=ht}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)kt(w.__webglFramebuffer[ht],L,ht);else L.texture.mipmaps.length>0?kt(w.__webglFramebuffer[0],L,0):kt(w.__webglFramebuffer,L,0);else if(X){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=i.createRenderbuffer(),Bt(w.__webglDepthbuffer[ht],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Bt(w.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(L,w,X){let ht=n.get(L);w!==void 0&&pt(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&le(L)}function Ae(L){let w=L.texture,X=n.get(L),ht=n.get(w);L.addEventListener("dispose",P),E(L);let it=L.textures,vt=L.isWebGLCubeRenderTarget===!0,mt=it.length>1;if(mt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=w.version,a.memory.textures++),vt){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let K=0;K<w.mipmaps.length;K++)X.__webglFramebuffer[tt][K]=i.createFramebuffer()}else X.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(mt)for(let tt=0,K=it.length;tt<K;tt++){let lt=n.get(it[tt]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&xt(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let K=it[tt];X.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let lt=r.convert(K.format,K.colorSpace),Ht=r.convert(K.type),D=T(K.internalFormat,lt,Ht,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),G=pe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,D,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ye(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)pt(X.__webglFramebuffer[tt][K],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,K);else pt(X.__webglFramebuffer[tt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let tt=0,K=it.length;tt<K;tt++){let lt=it[tt],Ht=n.get(lt),D=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Ht.__webglTexture),ye(D,lt),pt(X.__webglFramebuffer,L,lt,i.COLOR_ATTACHMENT0+tt,D,0),b(lt)&&S(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ht.__webglTexture),ye(tt,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)pt(X.__webglFramebuffer[K],L,w,i.COLOR_ATTACHMENT0,tt,K);else pt(X.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,tt,0);b(w)?S(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&le(L)}function z(L){let w=L.textures;for(let X=0,ht=w.length;X<ht;X++){let it=w[X];if(b(it)&&it.mipmapsAutoUpdate===!0){let vt=R(L),mt=n.get(it).__webglTexture;e.bindTexture(vt,mt),S(vt),e.unbindTexture()}}}let Se=[];function se(L){if(L.samples>0){if(xt(L)===!1){let w=L.textures,X=L.width,ht=L.height,it=i.COLOR_BUFFER_BIT,vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(L),tt=w.length>1;if(tt)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[lt]);let Ht=n.get(w[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,it,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Se.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[lt]);let Ht=n.get(w[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function pe(L){return Math.min(s.maxSamples,L.samples)}function xt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(L){let w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function te(L,w){let X=L.colorSpace,ht=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==cr&&X!==yi&&(Pe.getTransfer(X)===De?(ht!==Yn||it!==gn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",X)),w}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=et,this.getTextureUnits=ut,this.setTextureUnits=It,this.setTexture2D=Tt,this.setTexture2DArray=Ot,this.setTexture3D=qt,this.setTextureCube=Mt,this.rebindTextures=de,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=xt,this.dispose=O}function m_(i,t){function e(n,s=yi){let r,a=Pe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===Yn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===No||n===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo||n===zo||n===Ho||n===Yr||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return r.COMPRESSED_R11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===al||n===Zr||n===ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:g_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,x=null,y=null,g=typeof XRWebGLBinding<"u",d=new Kc,h={},_=e.getContextAttributes(),b=null,S=null,R=[],T=[],v=new ft,m=null,E=null,M=new sn;M.viewport=new Be;let A=new sn;A.viewport=new Be;let P=[M,A],I=new bo,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Tt=R[j];return Tt===void 0&&(Tt=new Cs,R[j]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(j){let Tt=R[j];return Tt===void 0&&(Tt=new Cs,R[j]=Tt),Tt.getGripSpace()},this.getHand=function(j){let Tt=R[j];return Tt===void 0&&(Tt=new Cs,R[j]=Tt),Tt.getHandSpace()};function V(j){let Tt=T.indexOf(j.inputSource);if(Tt===-1)return;let Ot=R[Tt];Ot!==void 0&&(Ot.update(j.inputSource,j.frame,c||a),Ot.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<R.length;j++){let Tt=T[j];Tt!==null&&(T[j]=null,R[j].disconnect(Tt))}F=null,O=null,d.reset();for(let j in h)delete h[j];if(t.setRenderTarget(b),x=null,u=null,p=null,s=null,S=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(v.width,v.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,qt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=_.stencil?li:ei,qt=_.stencil?ns:qn);let Kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new dn(u.textureWidth,u.textureHeight,{format:Yn,type:gn,depthTexture:new Wn(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new dn(x.framebufferWidth,x.framebufferHeight,{format:Yn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q(j){for(let Tt=0;Tt<j.removed.length;Tt++){let Ot=j.removed[Tt],qt=T.indexOf(Ot);qt>=0&&(T[qt]=null,R[qt].disconnect(Ot))}for(let Tt=0;Tt<j.added.length;Tt++){let Ot=j.added[Tt],qt=T.indexOf(Ot);if(qt===-1){for(let Kt=0;Kt<R.length;Kt++)if(Kt>=T.length){T.push(Ot),qt=Kt;break}else if(T[Kt]===null){T[Kt]=Ot,qt=Kt;break}if(qt===-1)break}let Mt=R[qt];Mt&&Mt.connect(Ot)}}function Y(j,Tt){Tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Tt=j.near,Ot=j.far;d.texture!==null&&(d.depthNear>0&&(Tt=d.depthNear),d.depthFar>0&&(Ot=d.depthFar)),I.near=A.near=M.near=Tt,I.far=A.far=M.far=Ot,(F!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,O=I.far),I.layers.mask=j.layers.mask|6,M.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let qt=j.parent,Mt=I.cameras;Y(I,qt);for(let Kt=0;Kt<Mt.length;Kt++)Y(Mt[Kt],qt);I.projectionMatrix.copy(M.projectionMatrix),I.projectionMatrixInverse.copy(M.projectionMatrixInverse),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),et(j,I,qt)};function et(j,Tt,Ot){Ot===null?j.matrix.copy(Tt.matrixWorld):(j.matrix.copy(Ot.matrixWorld),j.matrix.invert(),j.matrix.multiply(Tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Tt.projectionMatrix),j.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&x===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(j){return h[j]};let ut=null;function It(j,Tt){if(f=Tt.getViewerPose(c||a),y=Tt,f!==null){let Ot=f.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let qt=!1;Ot.length!==I.cameras.length&&(I.cameras.length=0,qt=!0);for(let Qt=0;Qt<Ot.length;Qt++){let ye=Ot[Qt],he=null;if(x!==null)he=x.getViewport(ye);else{let dt=p.getViewSubImage(u,ye);he=dt.viewport,Qt===0&&(t.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(S))}let st=P[Qt];st===void 0&&(st=new sn,st.layers.enable(Qt),st.viewport=new Be,P[Qt]=st),st.matrix.fromArray(ye.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ye.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(he.x,he.y,he.width,he.height),Qt===0&&(I.matrix.copy(st.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),qt===!0&&I.cameras.push(st)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let Qt=p.getDepthInformation(Ot[0]);Qt&&Qt.isValid&&Qt.texture&&d.init(Qt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let Qt=0;Qt<Ot.length;Qt++){let ye=Ot[Qt].camera;if(ye){let he=h[ye];he||(he=new Mr,h[ye]=he);let st=p.getCameraImage(ye);he.sourceTexture=st}}}}for(let Ot=0;Ot<R.length;Ot++){let qt=T[Ot],Mt=R[Ot];qt!==null&&Mt!==void 0&&Mt.update(qt,Tt,c||a)}ut&&ut(j,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),y=null}let oe=new ef;oe.setAnimationLoop(It),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}},x_=new xe,ff=new ge;ff.set(-1,0,0,0,1,0,0,0,1);function v_(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Bc(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,_,b,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),p(d,h)):h.isMeshPhongMaterial?(r(d,h),f(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),u(d,h),h.isMeshPhysicalMaterial&&x(d,h,S)):h.isMeshMatcapMaterial?(r(d,h),y(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),g(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?l(d,h,_,b):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===mn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===mn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let _=t.get(h),b=_.envMap,S=_.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ff),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,_,b){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*_,d.scale.value=b*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function x(d,h,_){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===mn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,h){h.matcap&&(d.matcap.value=h.matcap)}function g(d,h){let _=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(y(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",d));let R=b.program;n.updateUBOMapping(_,R);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let b=i.createBuffer(),S=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,v=S.length;T<v;T++){let m=S[T];if(Array.isArray(m))for(let E=0,M=m.length;E<M;E++)f(m[E],T,E,R);else f(m,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,S,R){if(u(_,b,S,R)===!0){let T=_.__offset,v=_.value;if(Array.isArray(v)){let m=0;for(let E=0;E<v.length;E++){let M=v[E],A=g(M,!0);p(M,_.__data,m),m+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function p(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function u(_,b,S,R){let T=_.value,v=b+"_"+S;if(Array.isArray(T)){R[v]===void 0&&(R[v]=[]);let m=R[v],E=!1;for(let M=0;M<T.length;M++)x(T[M],m,M)===!0&&(E=!0);return E}return x(T,R,v)}function x(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let R=b[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function y(_){let b=_.uniforms,S=0,R=16;for(let v=0,m=b.length;v<m;v++){let E=Array.isArray(b[v])?b[v]:[b[v]];for(let M=0,A=E.length;M<A;M++){let P=E[M],I=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(b[v])||Array.isArray(P.value),O=S;for(let k=0,Q=I.length;k<Q;k++){let Y=I[k],et=g(Y,F),ut=S%R,It=ut%et.boundary,oe=ut+It;S+=It,oe!==0&&R-oe<et.storage&&(S+=R-oe),k===0&&(O=S),S+=et.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((S-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let T=S%R;return T>0&&(S+=R-T),_.__size=S,_.__cache={},this}function g(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(_){let b=_.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function S_(){return ci===null&&(ci=new ja(M_,16,16,Fi,Rn),ci.name="DFG_LUT",ci.minFilter=un,ci.magFilter=un,ci.wrapS=Qn,ci.wrapT=Qn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var ml=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:x=gn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let g=x,d=new Set([Io,Po,Co]),h=new Set([gn,qn,Hs,ns,Ao,Ro]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,v=[],m=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,P=null,I=null,F=null,O=null;this._outputColorSpace=je;let V=0,k=0,Q=null,Y=-1,et=null,ut=new Be,It=new Be,oe=null,j=new ce(0),Tt=0,Ot=e.width,qt=e.height,Mt=1,Kt=null,Ne=null,Qt=new Be(0,0,Ot,qt),ye=new Be(0,0,Ot,qt),he=!1,st=new Ci,dt=new Qa,_t=!1,Rt=!1,pt=new xe,Bt=new U,kt=new Be,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Ae(){return Q===null?Mt:1}let z=n;function Se(C,B){return e.getContext(C,B)}let se,pe,xt,Ie,te,ie,L,w,X,ht,it,vt,mt,tt,K,lt,Ht,D,G,at,gt,St,bt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let B="webgl2";if(z=Se(B,C),z===null)throw Se(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(C){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),re("WebGLRenderer: "+C.message),C}function Zt(){se=new D0(z),se.init(),gt=new m_(z,se),pe=new S0(z,se,t,gt),xt=new d_(z,se),pe.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),I=z.createFramebuffer(),F=z.createFramebuffer(),O=z.createFramebuffer(),Ie=new F0(z),te=new Qg,ie=new p_(z,se,xt,te,pe,gt,Ie),L=new L0(M),w=new Ud(z),St=new y0(z,w),X=new N0(z,w,Ie,St),ht=new B0(z,X,w,St,Ie),D=new O0(z,pe,ie),K=new b0(te),it=new jg(M,L,se,pe,St,K),vt=new v_(M,te),mt=new e_,tt=new o_(se),Ht=new v0(M,L,xt,ht,y,l),lt=new f_(M,ht,pe),bt=new y_(z,Ie,pe,xt),G=new M0(z,se,Ie),at=new U0(z,se,Ie),Ie.programs=it.programs,M.capabilities=pe,M.extensions=se,M.properties=te,M.renderLists=mt,M.shadowMap=lt,M.state=xt,M.info=Ie}g!==gn&&(E=new H0(g,e.width,e.height,o,s,r));let ct=new jc(M,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(C){C===void 0||C===Mt||(Mt=C,this.setSize(Ot,qt,!1))},this.getSize=function(C){return C.set(Ot,qt)},this.setSize=function(C,B,$=!0){if(ct.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=C,qt=B,e.width=Math.floor(C*Mt),e.height=Math.floor(B*Mt),$===!0&&(e.style.width=C+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(Ot*Mt,qt*Mt).floor()},this.setDrawingBufferSize=function(C,B,$){Ot=C,qt=B,Mt=$,e.width=Math.floor(C*$),e.height=Math.floor(B*$),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(g===gn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ut)},this.getViewport=function(C){return C.copy(Qt)},this.setViewport=function(C,B,$,q){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,B,$,q),xt.viewport(ut.copy(Qt).multiplyScalar(Ae()).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,B,$,q){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,B,$,q),xt.scissor(It.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){xt.setScissorTest(he=C)},this.setOpaqueSort=function(C){Kt=C},this.setTransparentSort=function(C){Ne=C},this.getClearColor=function(C){return C.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,$=!0){let q=0;if(C){let Z=!1;if(Q!==null){let At=Q.texture.format;Z=d.has(At)}if(Z){let At=Q.texture.type,Gt=h.has(At),wt=Ht.getClearColor(),Pt=Ht.getClearAlpha(),Jt=wt.r,jt=wt.g,Te=wt.b;Gt?(_[0]=Jt,_[1]=jt,_[2]=Te,_[3]=Pt,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=Jt,b[1]=jt,b[2]=Te,b[3]=Pt,z.clearBufferiv(z.COLOR,0,b))}else q|=z.COLOR_BUFFER_BIT}B&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),E!==null&&E.dispose(),Ht.dispose(),mt.dispose(),tt.dispose(),ie.dispose(),te.dispose(),L.dispose(),ht.dispose(),X.dispose(),St.dispose(),bt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Jn),ct.removeEventListener("sessionend",Si),xn.stop()};function me(C){C.preventDefault(),Uc("WebGLRenderer: Context Lost."),A=!0}function Vt(){Uc("WebGLRenderer: Context Restored."),A=!1;let C=Ie.autoReset,B=lt.enabled,$=lt.autoUpdate,q=lt.needsUpdate,Z=lt.type;Zt(),Ie.autoReset=C,lt.enabled=B,lt.autoUpdate=$,lt.needsUpdate=q,lt.type=Z}function Ct(C){re("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){let B=C.target;B.removeEventListener("dispose",ue),Ye(B)}function Ye(C){an(C),te.remove(C)}function an(C){let B=te.get(C).programs;B!==void 0&&(B.forEach(function($){it.releaseProgram($)}),(C.isShaderMaterial||C.isNodeMaterial)&&it.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,$,q,Z,At){B===null&&(B=le);let Gt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wt=ih(C,B,$,q,Z);xt.setMaterial(q,Gt);let Pt=$.index,Jt=1;if(q.wireframe===!0){if(Pt=X.getWireframeAttribute($),Pt===void 0)return;Jt=2}let jt=$.drawRange,Te=$.attributes.position,Wt=jt.start*Jt,N=(jt.start+jt.count)*Jt;At!==null&&(Wt=Math.max(Wt,At.start*Jt),N=Math.min(N,(At.start+At.count)*Jt)),Pt!==null?(Wt=Math.max(Wt,0),N=Math.min(N,Pt.count)):Te!=null&&(Wt=Math.max(Wt,0),N=Math.min(N,Te.count));let J=N-Wt;if(J<0||J===1/0)return;St.setup(Z,q,wt,$,Pt);let ot,yt=G;if(Pt!==null&&(ot=w.get(Pt),yt=at,yt.setIndex(ot)),Z.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*Ae()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(Z.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),xt.setLineWidth(Dt*Ae()),Z.isLineSegments?yt.setMode(z.LINES):Z.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else Z.isPoints?yt.setMode(z.POINTS):Z.isSprite&&yt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Dt=Z._multiDrawStarts,nt=Z._multiDrawCounts,ve=Z._multiDrawCount,Ut=Pt?w.get(Pt).bytesPerElement:1,Re=te.get(q).currentProgram.getUniforms();for(let W=0;W<ve;W++)Re.setValue(z,"_gl_DrawID",W),yt.render(Dt[W]/Ut,nt[W])}else if(Z.isInstancedMesh)yt.renderInstances(Wt,J,Z.count);else if($.isInstancedBufferGeometry){let Dt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,nt=Math.min($.instanceCount,Dt);yt.renderInstances(Wt,J,nt)}else yt.render(Wt,J)};function Js(C,B,$,q){P!==null&&C.isNodeMaterial&&P.setObject(q,C),_t===!0&&K.setState(C,$,!1),C.transparent===!0&&C.side===ai&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Hi(C,B,q),C.side=Ni,C.needsUpdate=!0,Hi(C,B,q),C.side=ai):Hi(C,B,q)}this.compile=function(C,B,$=null){$===null&&($=C),P!==null&&P.renderStart(C,B,$),T=tt.get($),T.init(B),m.push(T),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),C!==$&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,_t=K.init(this.clippingPlanes,Rt),_t===!0&&K.setGlobalState(this.clippingPlanes,B),P!==null&&lt.render(T.state.shadowsArray,$,B);let q=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Gt=0;Gt<At.length;Gt++){let wt=At[Gt];Js(wt,$,B,Z),q.add(wt)}else Js(At,$,B,Z),q.add(At)}),T=m.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(C,B,$=null){let q=this.compile(C,B,$);return new Promise(Z=>{function At(){if(q.forEach(function(Gt){let Pt=te.get(Gt).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(Gt)}),q.size===0){Z(C);return}setTimeout(At,10)}se.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ss=null;function ea(C){ss&&ss(C)}function Jn(){xn.stop()}function Si(){xn.start()}let xn=new ef;xn.setAnimationLoop(ea),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(C){ss=C,ct.setAnimationLoop(C),C===null?xn.stop():xn.start()},ct.addEventListener("sessionstart",Jn),ct.addEventListener("sessionend",Si),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(C,B);let $=ct.enabled===!0&&ct.isPresenting===!0,q=E!==null&&(Q===null||$)&&E.begin(M,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,B,Q),T=tt.get(C,m.length),T.init(B),T.state.textureUnits=ie.getTextureUnits(),m.push(T),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?dt.setFromArrayCamera(B):st.setFromProjectionMatrix(pt,Ln,B.reversedDepth),Rt=this.localClippingEnabled,_t=K.init(this.clippingPlanes,Rt),R=mt.get(C,v.length),R.init(),v.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Gt=M.xr.getDepthSensingMesh();Gt!==null&&$s(Gt,B,-1/0,M.sortObjects)}$s(C,B,0,M.sortObjects),R.finish(),P!==null&&P.updateLights(T.state.lightsArray),M.sortObjects===!0&&R.sort(Kt,Ne),de=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,de&&Ht.addToRenderList(R,C),this.info.autoReset===!0&&this.info.reset(),_t===!0&&K.beginShadows();let Z=T.state.shadowsArray;if(lt.render(Z,C,B),_t===!0&&K.endShadows(),(q&&E.hasRenderPass())===!1){let Gt=R.opaque,wt=R.transmissive;if(T.setupLights(),B.isArrayCamera){let Pt=B.cameras;if(wt.length>0)for(let Jt=0,jt=Pt.length;Jt<jt;Jt++){let Te=Pt[Jt];js(Gt,wt,C,Te)}de&&Ht.render(C);for(let Jt=0,jt=Pt.length;Jt<jt;Jt++){let Te=Pt[Jt];Ks(R,C,Te,Te.viewport)}}else wt.length>0&&js(Gt,wt,C,B),de&&Ht.render(C),Ks(R,C,B)}Q!==null&&k===0&&(ie.updateMultisampleRenderTarget(Q),ie.updateRenderTargetMipmap(Q)),q&&E.end(M),C.isScene===!0&&C.onAfterRender(M,C,B),St.resetDefaultState(),Y=-1,et=null,m.pop(),m.length>0?(T=m[m.length-1],ie.setTextureUnits(T.state.textureUnits),_t===!0&&K.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,P!==null&&P.renderEnd()};function $s(C,B,$,q){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let Gt=B.isArrayCamera?dt:st;if(!C.frustumCulled||C.intersectsFrustum(Gt)){q&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let wt=ht.update(C),Pt=C.material;Pt.visible&&R.push(C,wt,Pt,$,kt.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let Gt=B.isArrayCamera?dt:st;if(!C.frustumCulled||C.intersectsFrustum(Gt)){let wt=ht.update(C),Pt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),kt.copy(wt.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Pt)){let Jt=wt.groups;for(let jt=0,Te=Jt.length;jt<Te;jt++){let Wt=Jt[jt],N=Pt[Wt.materialIndex];N&&N.visible&&R.push(C,wt,N,$,kt.z,Wt,B)}}else Pt.visible&&R.push(C,wt,Pt,$,kt.z,null,B)}}}let At=C.children;for(let Gt=0,wt=At.length;Gt<wt;Gt++)$s(At[Gt],B,$,q)}function Ks(C,B,$,q){let{opaque:Z,transmissive:At,transparent:Gt}=C;T.setupLightsView($),_t===!0&&K.setGlobalState(M.clippingPlanes,$),q&&xt.viewport(ut.copy(q)),Z.length>0&&zi(Z,B,$),At.length>0&&zi(At,B,$),Gt.length>0&&zi(Gt,B,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function js(C,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Wt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new dn(1,1,{generateMipmaps:!0,type:Wt?Rn:gn,minFilter:es,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let At=T.state.transmissionRenderTarget[q.id],Gt=q.viewport||ut;At.setSize(Gt.z*M.transmissionResolutionScale,Gt.w*M.transmissionResolutionScale);let wt=M.getRenderTarget(),Pt=M.getActiveCubeFace(),Jt=M.getActiveMipmapLevel();M.setRenderTarget(At),M.getClearColor(j),Tt=M.getClearAlpha(),Tt<1&&M.setClearColor(16777215,.5),M.clear(),de&&Ht.render($);let jt=M.toneMapping;M.toneMapping=oi;let Te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),_t===!0&&K.setGlobalState(M.clippingPlanes,q),zi(C,$,q),ie.updateMultisampleRenderTarget(At),ie.updateRenderTargetMipmap(At),se.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let N=0,J=B.length;N<J;N++){let ot=B[N],{object:yt,geometry:Dt,material:nt,group:ve}=ot;if(nt.side===ai&&yt.layers.test(q.layers)){let Ut=nt.side;nt.side=mn,nt.needsUpdate=!0,rs(yt,$,q,Dt,nt,ve),nt.side=Ut,nt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ie.updateMultisampleRenderTarget(At),ie.updateRenderTargetMipmap(At))}M.setRenderTarget(wt,Pt,Jt),M.setClearColor(j,Tt),Te!==void 0&&(q.viewport=Te),M.toneMapping=jt}function zi(C,B,$){let q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,At=C.length;Z<At;Z++){let Gt=C[Z],{object:wt,geometry:Pt,group:Jt}=Gt,jt=Gt.material;jt.allowOverride===!0&&q!==null&&(jt=q),wt.layers.test($.layers)&&rs(wt,B,$,Pt,jt,Jt)}}function rs(C,B,$,q,Z,At){P!==null&&Z.isNodeMaterial&&P.setObject(C,Z),C.onBeforeRender(M,B,$,q,Z,At),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(M,B,$,q,C,At),Z.transparent===!0&&Z.side===ai&&Z.forceSinglePass===!1?(Z.side=mn,Z.needsUpdate=!0,M.renderBufferDirect($,B,q,Z,C,At),Z.side=Ni,Z.needsUpdate=!0,M.renderBufferDirect($,B,q,Z,C,At),Z.side=ai):M.renderBufferDirect($,B,q,Z,C,At),C.onAfterRender(M,B,$,q,Z,At)}function na(C){let B=0;for(let $ of C)$.texture!==null&&B++;return B}function Hi(C,B,$){B.isScene!==!0&&(B=le);let q=te.get(C),Z=T.state.lights,At=T.state.shadowsArray,Gt=Z.state.version,wt=it.getParameters(C,Z.state,At,B,$,T.state.lightProbeGridArray),Pt=it.getProgramCacheKey(wt),Jt=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=L.get(C.envMap||q.environment,jt),q.envMapRotation=q.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Jt===void 0&&(C.addEventListener("dispose",ue),Jt=new Map,q.programs=Jt,q.programVariants=new Map);let Te=Jt.get(Pt);if(Te!==void 0){if(q.currentProgram===Te&&q.lightsStateVersion===Gt)return as(C,wt),Te}else wt.uniforms=it.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,$,wt),C.onBeforeCompile(wt,M),Te=it.acquireProgram(wt,Pt),Jt.set(Pt,Te),q.uniforms=wt.uniforms;let Wt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=K.uniform),as(C,wt),q.needsLights=ia(C),q.lightsStateVersion=Gt,q.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.sunLights.value=Z.state.sun,Wt.sunLightShadows.value=Z.state.sunShadow,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Wt.sunShadowCascade.value=Z.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=na(T.state.lightProbeGridArray),q.currentProgram=Te,q.uniformsList=null,Te}function We(C,B,$,q,Z){let At=te.get(C),Gt=At.currentProgram.id+","+q+","+Z,wt=At.programVariants.get(Gt);return wt===void 0?(wt=Hi(C,B,$),At.programVariants.set(Gt,wt)):(At.currentProgram=wt,At.uniformsList=null,At.outputColorSpace=q,At.toneMapping=Z),wt}function Gi(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=ks.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function as(C,B){let $=te.get(C);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ih(C,B,$,q,Z){B.isScene!==!0&&(B=le),ie.resetTextureUnits();let At=B.fog,Gt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,wt=Q===null?M.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Pe.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Jt=L.get(q.envMap||Gt,Pt),jt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Te=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Wt=!!$.morphAttributes.position,N=!!$.morphAttributes.normal,J=!!$.morphAttributes.color,ot=oi;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ot=M.toneMapping);let yt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=yt!==void 0?yt.length:0,nt=te.get(q),ve=T.state.lights;if(_t===!0&&(Rt===!0||C!==et)){let Yt=C===et&&q.id===Y;K.setState(q,C,Yt)}let Ut=!1,Re=!1;q.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==ve.state.version||Z.isBatchedMesh&&nt.batching===!1||!Z.isBatchedMesh&&nt.batching===!0||Z.isBatchedMesh&&nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&nt.instancing===!1||!Z.isInstancedMesh&&nt.instancing===!0||Z.isSkinnedMesh&&nt.skinning===!1||!Z.isSkinnedMesh&&nt.skinning===!0||Z.isInstancedMesh&&nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&nt.instancingMorph===!1&&Z.morphTexture!==null||nt.envMap!==Jt||q.fog===!0&&nt.fog!==At||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==K.numPlanes||nt.numIntersection!==K.numIntersection)||nt.vertexAlphas!==jt||nt.vertexTangents!==Te||nt.morphTargets!==Wt||nt.morphNormals!==N||nt.morphColors!==J||nt.morphTargetsCount!==Dt||nt.numLightProbeGrids!==na(T.state.lightProbeGridArray)?Ut=!0:(nt.outputColorSpace!==wt||nt.toneMapping!==ot)&&(Re=!0):(Ut=!0,nt.__version=q.version);let W=nt.currentProgram;(Ut===!0||Re===!0)&&(W=Re===!0?We(q,B,Z,wt,ot):Hi(q,B,Z),P&&q.isNodeMaterial&&P.onUpdateProgram(q,W,nt));let Et=!1,_e=!1,we=!1,Xt=W.getUniforms(),$t=nt.uniforms;if(xt.useProgram(W.program)&&(Et=!0,_e=!0,we=!0),q.id!==Y&&(Y=q.id,_e=!0),Et||et!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Xt.setValue(z,"projectionMatrix",C.projectionMatrix),Xt.setValue(z,"viewMatrix",C.matrixWorldInverse);let Ce=Xt.map.cameraPosition;Ce!==void 0&&Ce.setValue(z,Bt.setFromMatrixPosition(C.matrixWorld)),pe.logarithmicDepthBuffer&&Xt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Xt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),et!==C&&(et=C,_e=!0,we=!0)}if(nt.needsLights&&(ve.state.sunShadowMap.length>0&&Xt.setValue(z,"sunShadowMap",ve.state.sunShadowMap,ie),ve.state.directionalShadowMap.length>0&&Xt.setValue(z,"directionalShadowMap",ve.state.directionalShadowMap,ie),ve.state.spotShadowMap.length>0&&Xt.setValue(z,"spotShadowMap",ve.state.spotShadowMap,ie),ve.state.pointShadowMap.length>0&&Xt.setValue(z,"pointShadowMap",ve.state.pointShadowMap,ie)),Z.isSkinnedMesh){Xt.setOptional(z,Z,"bindMatrix"),Xt.setOptional(z,Z,"bindMatrixInverse");let Yt=Z.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Xt.setValue(z,"boneTexture",Yt.boneTexture,ie))}Z.isBatchedMesh&&(Xt.setOptional(z,Z,"batchingTexture"),Xt.setValue(z,"batchingTexture",Z._matricesTexture,ie),Xt.setOptional(z,Z,"batchingIdTexture"),Xt.setValue(z,"batchingIdTexture",Z._indirectTexture,ie),Xt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Xt.setValue(z,"batchingColorTexture",Z._colorsTexture,ie));let ke=$.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&D.update(Z,$,W),(_e||nt.receiveShadow!==Z.receiveShadow)&&(nt.receiveShadow=Z.receiveShadow,Xt.setValue(z,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&($t.envMapIntensity.value=B.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=S_()),_e){if(Xt.setValue(z,"toneMappingExposure",M.toneMappingExposure),nt.needsLights&&os($t,we),At&&q.fog===!0&&vt.refreshFogUniforms($t,At),vt.refreshMaterialUniforms($t,q,Mt,qt,T.state.transmissionRenderTarget[C.id]),nt.needsLights&&nt.numLightProbeGrids>0){let Yt=S,Ce=0;for(let on of T.state.lightProbeGridArray)on.texture!==null&&(Yt.textures[Ce]=on.texture,Yt.min[Ce]=on.boundingBox.min,Yt.max[Ce]=on.boundingBox.max,Yt.resolution[Ce]=on.resolution,Yt.intensity[Ce]=on.intensity,Ce++);for(let on in Yt)Yt[on].length=Ce;$t.probesSH.value=Yt.textures,$t.probesMin.value=Yt.min,$t.probesMax.value=Yt.max,$t.probesResolution.value=Yt.resolution,$t.probesIntensity.value=Yt.intensity}ks.upload(z,Gi(nt),$t,ie)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ks.upload(z,Gi(nt),$t,ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Xt.setValue(z,"center",Z.center),Xt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Xt.setValue(z,"normalMatrix",Z.normalMatrix),Xt.setValue(z,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Yt=q.uniformsGroups;for(let Ce=0,on=Yt.length;Ce<on;Ce++){let $n=Yt[Ce];bt.update($n,W),bt.bind($n,W)}}return W}function os(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function ia(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,B,$){let q=te.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),te.get(C.texture).__webglTexture=B,te.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let $=te.get(C);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,$=0){Q=C,V=B,k=$;let q=null,Z=!1,At=!1;if(C){let wt=te.get(C);if(wt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(z.FRAMEBUFFER,wt.__webglFramebuffer),ut.copy(C.viewport),It.copy(C.scissor),oe=C.scissorTest,xt.viewport(ut),xt.scissor(It),xt.setScissorTest(oe),Y=-1;return}else if(wt.__webglFramebuffer===void 0)ie.setupRenderTarget(C);else if(wt.__hasExternalTextures)ie.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let jt=C.depthTexture;if(wt.__boundDepthTexture!==jt){if(jt!==null&&te.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(C)}}let Pt=C.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let Jt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?q=Jt[B][$]:q=Jt[B],Z=!0):C.samples>0&&ie.useMultisampledRTT(C)===!1?q=te.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[$]:q=Jt,ut.copy(C.viewport),It.copy(C.scissor),oe=C.scissorTest}else ut.copy(Qt).multiplyScalar(Mt).round(),It.copy(ye).multiplyScalar(Mt).round(),oe=he;if($!==0&&(q=I),xt.bindFramebuffer(z.FRAMEBUFFER,q)&&xt.drawBuffers(C,q),xt.viewport(ut),xt.scissor(It),xt.setScissorTest(oe),Z){let wt=te.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,$)}else if(At){let wt=B;for(let Pt=0;Pt<C.textures.length;Pt++){let Jt=te.get(C.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Jt.__webglTexture,$,wt)}}else if(C!==null&&$!==0){let wt=te.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,$)}Y=-1};function sa(C){let B=te.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=pe.textureFormatReadable(C.format),B.__typeReadable=pe.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,$,q,Z,At,Gt,wt=0){if(!(C&&C.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Pt=Pt[Gt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Jt=xt.getBoundFramebuffer(z.READ_FRAMEBUFFER);xt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);try{let jt=C.textures[wt],Te=jt.format,Wt=jt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let N=sa(jt);if(N.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(N.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-q&&$>=0&&$<=C.height-Z&&z.readPixels(B,$,q,Z,gt.convert(Te),gt.convert(Wt),At)}finally{xt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(C,B,$,q,Z,At,Gt,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Pt=Pt[Gt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(B>=0&&B<=C.width-q&&$>=0&&$<=C.height-Z){let Jt=xt.getBoundFramebuffer(z.READ_FRAMEBUFFER);xt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let jt=C.textures[wt],Te=jt.format,Wt=jt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+wt);let N=sa(jt);if(N.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(N.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let J=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,J),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(B,$,q,Z,gt.convert(Te),gt.convert(Wt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(z.READ_FRAMEBUFFER,Jt);let ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Eu(z,ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,J),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(J),z.deleteSync(ot),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(C.image.width*q),At=Math.floor(C.image.height*q),Gt=B!==null?B.x:0,wt=B!==null?B.y:0;ie.setTexture2D(C,0),xt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Gt,wt,Z,At),xt.unbindTexture()},this.copyTextureToTexture=function(C,B,$=null,q=null,Z=0,At=0){let Gt,wt,Pt,Jt,jt,Te,Wt,N,J,ot=C.isCompressedTexture?C.mipmaps[At]:C.image;if($!==null)Gt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Jt=$.min.x,jt=$.min.y,Te=$.isBox3?$.min.z:0;else{let Xt=Math.pow(2,-Z);Gt=Math.floor(C.width*Xt),wt=Math.floor(C.height*Xt),C.isDataArrayTexture?Pt=ot.depth:C.isData3DTexture?Pt=Math.floor(ot.depth*Xt):Pt=1,Jt=0,jt=0,Te=0}q!==null?(Wt=q.x,N=q.y,J=q.z):(Wt=0,N=0,J=0);let yt=gt.convert(B.format),Dt=gt.convert(B.type),nt;B.isData3DTexture?(ie.setTexture3D(B,0),nt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),nt=z.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),nt=z.TEXTURE_2D),xt.activeTexture(z.TEXTURE0),xt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),xt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let ve=xt.getParameter(z.UNPACK_ROW_LENGTH),Ut=xt.getParameter(z.UNPACK_IMAGE_HEIGHT),Re=xt.getParameter(z.UNPACK_SKIP_PIXELS),W=xt.getParameter(z.UNPACK_SKIP_ROWS),Et=xt.getParameter(z.UNPACK_SKIP_IMAGES);xt.pixelStorei(z.UNPACK_ROW_LENGTH,ot.width),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot.height),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Jt),xt.pixelStorei(z.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Te);let _e=C.isDataArrayTexture||C.isData3DTexture,we=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let Xt=te.get(C),$t=te.get(B),ke=te.get(Xt.__renderTarget),Yt=te.get($t.__renderTarget);xt.bindFramebuffer(z.READ_FRAMEBUFFER,ke.__webglFramebuffer),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ce=0;Ce<Pt;Ce++)_e&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,te.get(C).__webglTexture,Z,Te+Ce),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,te.get(B).__webglTexture,At,J+Ce)),z.blitFramebuffer(Jt,jt,Jt+Gt,jt+wt,Wt,N,Wt+Gt,N+wt,z.DEPTH_BUFFER_BIT,z.NEAREST);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||te.has(C)){let Xt=te.get(C),$t=te.get(B);xt.bindFramebuffer(z.READ_FRAMEBUFFER,F),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let ke=0;ke<Pt;ke++)_e?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,Z,Te+ke):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,Z),we?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,At,J+ke):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$t.__webglTexture,At),Z!==0?z.blitFramebuffer(Jt,jt,Jt+Gt,jt+wt,Wt,N,Wt+Gt,N+wt,z.COLOR_BUFFER_BIT,z.NEAREST):we?z.copyTexSubImage3D(nt,At,Wt,N,J+ke,Jt,jt,Gt,wt):z.copyTexSubImage2D(nt,At,Wt,N,Jt,jt,Gt,wt);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(nt,At,Wt,N,J,Gt,wt,Pt,yt,Dt,ot.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(nt,At,Wt,N,J,ot.width,ot.height,Pt,yt,ot.data):z.texSubImage3D(nt,At,Wt,N,J,Gt,wt,Pt,yt,Dt,ot):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,Wt,N,Gt,wt,yt,Dt,ot.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,Wt,N,ot.width,ot.height,yt,ot.data):z.texSubImage2D(z.TEXTURE_2D,At,Wt,N,Gt,wt,yt,Dt,ot);xt.pixelStorei(z.UNPACK_ROW_LENGTH,ve),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Re),xt.pixelStorei(z.UNPACK_SKIP_ROWS,W),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,Et),At===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(nt),xt.unbindTexture()},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&ie.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ie.setTextureCube(C,0):C.isData3DTexture?ie.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ie.setTexture2DArray(C,0):ie.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){V=0,k=0,Q=null,xt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var jr=new U;function On(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(t),jr[n]=0,jr.normalize();let c=.5*a/(a+o),f=1-jr.angleTo(i)/l;return Math.sign(jr[e])===1?f*c:o/(a+o)+c+c*(1-f)}var Xs=class i extends ri{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,f=new U(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,x=this.attributes.uv.array,y=p.length/6,g=new U,d=.5/a;for(let h=0,_=0;h<p.length;h+=3,_+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[h+0]=f.x*Math.sign(l.x)+c.x*r,p[h+1]=f.y*Math.sign(l.y)+c.y*r,p[h+2]=f.z*Math.sign(l.z)+c.z*r,u[h+0]=c.x,u[h+1]=c.y,u[h+2]=c.z,Math.floor(h/y)){case 0:g.set(1,0,0),x[_+0]=On(g,c,"z","y",r,n),x[_+1]=1-On(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),x[_+0]=1-On(g,c,"z","y",r,n),x[_+1]=1-On(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),x[_+0]=1-On(g,c,"x","z",r,t),x[_+1]=On(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),x[_+0]=1-On(g,c,"x","z",r,t),x[_+1]=1-On(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),x[_+0]=1-On(g,c,"x","y",r,t),x[_+1]=1-On(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),x[_+0]=On(g,c,"x","y",r,t),x[_+1]=1-On(g,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Bi=!1,vl=7,Me=()=>(vl=vl*16807%2147483647,vl/2147483647),Nt=(i,t)=>i+Me()*(t-i);function Oi(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new si(e);return n.wrapS=n.wrapT=1e3,n.anisotropy=8,n.colorSpace=je,n}var Mi={nieve:{value:0},moja:{value:0}},ta=i=>(i.onBeforeCompile=t=>{t.uniforms.uNieve=Mi.nieve,t.uniforms.uMoja=Mi.moja,t.fragmentShader=`uniform float uNieve,uMoja;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{float nv=inverseTransformDirection(normal,viewMatrix).y;float k=uNieve*smoothstep(.3,.8,nv);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*uMoja),vec3(.66,.72,.82),k*.93);roughnessFactor=mix(roughnessFactor,.32,uMoja*smoothstep(.7,.95,nv)*(1.-uNieve));}`)},i.customProgramCacheKey=()=>"clima",i),xl=i=>`rgb(${i|0},${i|0},${i|0})`,ui={grass:Oi(1024,(i,t)=>{i.fillStyle="#d2d2d2",i.fillRect(0,0,t,t);for(let e=0;e<260;e++){let n=Me()>.5?255:135,s=Me()*t,r=Me()*t,a=Nt(20,80);for(let o=0;o<a*5;o++){let l=Me()*6.3,c=Math.sqrt(Me())*a;i.fillStyle=`rgba(${n},${n},${n*.75},.4)`,i.fillRect((s+Math.cos(l)*c+t)%t&-4,(r+Math.sin(l)*c+t)%t&-4,4,4)}}for(let e=0;e<3e4;e++){let n=Me()>.5?Nt(200,255):Nt(90,150);i.fillStyle=`rgba(${n},${n},${n*.7},.55)`,i.fillRect(Me()*t&-2,Me()*t&-2,2,Nt(4,9))}}),leaf:Oi(256,(i,t)=>{i.fillStyle="#6e6e6e",i.fillRect(0,0,t,t);for(let e=0;e<2600;e++){let n=(Me()<.4?Nt(70,130):Nt(150,255))*(.75+.25*e/2600);i.fillStyle=`rgb(${n|0},${n|0},${n*.8|0})`,i.beginPath();let s=Me()*t,r=Me()*t,a=Nt(4,8);i.ellipse(s,r,a,a*.5,Me()*6.3,0,7),i.fill()}}),stone:Oi(512,(i,t)=>{i.fillStyle="#6d665c",i.fillRect(0,0,t,t);let e=32;for(let n=0;n<t/e;n++){let s=-Nt(0,40);for(;s<t;){let r=Nt(34,84),a=Nt(165,250);i.fillStyle=`rgb(${a},${a*.95|0},${a*.86|0})`,i.beginPath(),i.roundRect(s+2,n*e+2,r-4,e-4,8),i.fill(),i.fillStyle="rgba(0,0,0,.12)",i.fillRect(s+4,n*e+e-9,r-8,4);for(let o=0;o<9;o++)i.fillStyle=`rgba(60,50,40,${Me()*.25})`,i.fillRect(s+Nt(3,r-6),n*e+Nt(3,e-6),3,3);s+=r}}}),roof:Oi(256,(i,t)=>{i.fillStyle="#7a7a7a",i.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let n=0;n<9;n++){let s=Nt(170,255),r=i.createLinearGradient(n*32,0,n*32+32,0);r.addColorStop(0,xl(s*.55)),r.addColorStop(.5,xl(s)),r.addColorStop(1,xl(s*.5)),i.fillStyle=r,i.beginPath(),i.roundRect(n*32+1,e*32,30,31,[0,0,12,12]),i.fill()}}),wood:Oi(256,(i,t)=>{for(let e=0;e<8;e++){let n=Nt(180,245);i.fillStyle=xl(n),i.fillRect(e*32,0,31,t),i.fillStyle="#555",i.fillRect(e*32+30,0,2,t);for(let s=0;s<26;s++)i.fillStyle=`rgba(40,25,10,${Me()*.2})`,i.fillRect(e*32+Nt(0,28),Nt(0,t),1.5,Nt(20,90))}}),soil:Oi(256,(i,t)=>{i.fillStyle="#bbb",i.fillRect(0,0,t,t);for(let e=0;e<9e3;e++)i.fillStyle=`rgba(${Me()>.5?255:20},${Me()>.5?230:20},200,${Me()*.3})`,i.fillRect(Me()*t,Me()*t,Nt(1,4),Nt(1,3))}),gravel:Oi(256,(i,t)=>{i.fillStyle="#b5b0a6",i.fillRect(0,0,t,t);for(let e=0;e<7e3;e++){let n=Nt(130,255);i.fillStyle=`rgba(${n},${n},${n*.94},.75)`,i.beginPath(),i.arc(Me()*t,Me()*t,Nt(.8,2.6),0,7),i.fill()}}),solar:Oi(256,(i,t)=>{i.fillStyle="#16305e",i.fillRect(0,0,t,t),i.strokeStyle="#7f9fd0",i.lineWidth=2;for(let e=0;e<=8;e++)i.beginPath(),i.moveTo(e*32,0),i.lineTo(e*32,t),i.moveTo(0,e*32),i.lineTo(t,e*32),i.stroke();i.strokeStyle="#e8eef5",i.lineWidth=7,i.strokeRect(0,0,t,t)})},b_={grass:30,leaf:3.4,stone:4.2,roof:3.2,wood:3,soil:5,gravel:4,solar:2.4},Ys={},Qr=new ce,$e=new U,Zn=new U;function rt(i,t,e,n,s,r,a={}){(i.liso||/Cylinder|Cone|Sphere|Torus|Capsule|Lathe/.test(i.type))&&(a={...a,sm:1}),i=i.index?i.toNonIndexed():i;let o=new xe().compose(new U(n,s,r),new bn().setFromEuler(new Vn(a.rx||0,a.ry||0,a.rz||0,"YXZ")),new U(a.sx||1,a.sy||1,a.sz||1));a.pre&&o.multiply(a.pre),a.in&&o.premultiply(a.in),i=i.clone().applyMatrix4(o),a.sm||(i.deleteAttribute("normal"),i.computeVertexNormals());let l=Ys[t]||(Ys[t]={p:[],n:[],c:[],u:[]}),c=i.attributes.position,f=i.attributes.normal,p=i.attributes.uv,u=1/(b_[t]||1);Qr.set(e),a.j&&Qr.offsetHSL(Nt(-.02,.02)*a.j,0,Nt(-.05,.05)*a.j);for(let x=0;x<c.count;x++)if($e.fromBufferAttribute(c,x),Zn.fromBufferAttribute(f,x),l.p.push($e.x,$e.y,$e.z),l.n.push(Zn.x,Zn.y,Zn.z),l.c.push(Qr.r,Qr.g,Qr.b),a.uv)l.u.push(p.getX(x),p.getY(x));else{let y=Math.abs(Zn.x),g=Math.abs(Zn.y),d=Math.abs(Zn.z);t==="roof"?Math.max(y,d)===y?l.u.push($e.z*u,$e.y*u*1.6):l.u.push($e.x*u,$e.y*u*1.6):g>y&&g>d?l.u.push($e.x*u,$e.z*u):y>d?l.u.push($e.z*u,$e.y*u):l.u.push($e.x*u,$e.y*u)}}var He=(i,t,e)=>new ri(i,t,e),Le=(i,t,e,n=.38)=>{let s=new Xs(i,t,e,2,Math.min(i,t,e)*n);return s.liso=1,s},zt=(i,t=10,e=8)=>new ze(i,t,e),fe=(i,t)=>new pn(i,t,3,9),Ge=(i,t,e,n=14)=>new nn(i,t,e,n),H=(i,t,e,n,s,r,a,o,l)=>rt((i==="plain"||i==="emi")&&Math.min(e,n,s)>=.28?Le(e,n,s):He(e,n,s),i,t,r,a+n/2,o,l),Ft=(i,t,e,n,s,r,a,o,l={})=>rt(Ge(e,n,s,l.n),i,t,r,a+s/2,o,l);function _n(i,t,e,n,s,r={}){let a=t>.75&&!r.duro,o=new Pr(t,a?Bi?2:3:r.duro?1:Math.max(1,r.d||0)).toNonIndexed(),l=o.attributes.position,c=o.attributes.normal,f=(p,u,x)=>{let y=Math.sin(p*12.9+u*78.2+x*37.7+e*3+s)*43758.5;return y-Math.floor(y)};for(let p=0;p<l.count;p++){$e.fromBufferAttribute(l,p);let u=1+(f(Math.round($e.x*50/t),Math.round($e.y*50/t),Math.round($e.z*50/t))-.5)*(a?.3:.35);r.duro||(Zn.copy($e).normalize(),c.setXYZ(p,Zn.x,Zn.y,Zn.z)),l.setXYZ(p,$e.x*u,$e.y*u*(r.f||.9),$e.z*u)}rt(o,a?"leaf":"plain",i,e,n,s,{j:1,sm:!r.duro&&!/^#(b9b2a5|8f887c)$/.test(i),...r})}function Qc(i,t,e,n,s,r,a,o){let l=Math.hypot(n/2,s)+.7,c=Math.atan2(s,n/2);for(let f of[1,-1])rt(He(e,.3,l),i,t,r,a+s/2-.1,o+f*(n/4+.15),{rx:f*c});Ft(i,t,.25,.25,e,r,a+s-e/2+.12,o,{rz:Math.PI/2,n:8})}function qs(i,t,e,n,s,r,a,o){let l=new wn;l.moveTo(-e/2,0),l.lineTo(e/2,0),l.lineTo(0,n);let c=new xi(l,{depth:s,bevelEnabled:!1});rt(c,i,t,r,a,o-0,{ry:Math.PI/2})}function _f(i,t){Bi=t,vl=7;for(let m in Ys)delete Ys[m];let e=new Oe,n=[],s=[],r="#7fa348";{let m=new Nn(420,420,Bi?90:150,Bi?90:150);m.rotateX(-Math.PI/2);let E=m.attributes.position;for(let P=0;P<E.count;P++)E.setY(P,Cn(E.getX(P),E.getZ(P))-.42);m.computeVertexNormals();let M=m.attributes.uv;for(let P=0;P<M.count;P++)M.setXY(P,E.getX(P)/30,E.getZ(P)/30);let A=new ne(m,ta(new Fe({map:ui.grass,color:"#8bb052",roughness:1})));A.receiveShadow=!0,e.add(A)}e.add(T_()),C_(e,n);let a=(m,E,M,A)=>{H("stone","#c4bba9",m,3,E,M,0,A),H("stone","#e2dccf",m+.3,.35,E+.3,M,3,A)};a(100,1.3,0,-38),a(1.3,60,-50,-8),a(1.3,12,-50,32),gf(-50,24,1),gf(-33,38,0),a(1.3,76,50,0),a(15,1.3,-42.5,38),a(27,1.3,-17.5,38),a(46,1.3,27,38);for(let[m,E]of[[-50,-38],[50,-38],[-50,38],[50,38]]){Ft("stone","#c9bfac",2.5,2.9,6.4,m,0,E,{n:22}),Ft("stone","#e2dacb",2.95,2.6,.7,m,6.3,E,{n:22});for(let M=0;M<9;M++){let A=M/9*6.283;H("stone","#d8cfbf",.95,.9,.6,m+Math.cos(A)*2.55,6.95,E+Math.sin(A)*2.55,{ry:-A+1.57})}Ft("plain","#444",.12,.12,1.6,m,6.7,E),s.push([m*.94,4.6,E*.93])}for(let m of[-1,1])Ft("stone","#c9bfac",1.25,1.45,5,m*4.4,0,38,{n:18}),rt(zt(1.35,16,8),"stone","#e2dacb",m*4.4,5,38,{sy:.7}),s.push([m*4.4,5.7,37]);let o=0,l=-26;H("stone","#ecd9b2",19,7,11,o,0,l),Qc("roof","#e0714c",21,13.4,5,o,7,l),qs("stone","#ecd9b2",11,4.6,.6,o-9.4,7,l),qs("stone","#ecd9b2",11,4.6,.6,o+8.8,7,l),H("stone","#ecd9b2",8,8,7,o+3.5,0,l+7);{let m=Math.hypot(4,3.4)+.7,E=Math.atan2(3.4,4);for(let A of[1,-1])rt(He(m,.3,9.4),"roof","#e0714c",o+3.5+A*2.15,9.6,l+6.4,{rz:-A*E});let M=new wn;M.moveTo(-4,0),M.lineTo(4,0),M.lineTo(0,3.3),rt(new xi(M,{depth:.5,bevelEnabled:!1}),"stone","#ecd9b2",o+3.5,8,l+10)}let c=(m,E,M,A=1.5,P=1.7,I=0)=>{H("wood","#6b4527",A+.5,P+.5,.25,m,E,M,{ry:I}),H("emi","#ffcf7a",A,P,.32,m,E+.25,M,{ry:I}),H("wood","#6b4527",.1,P,.38,m,E+.25,M,{ry:I}),H("wood","#6b4527",A,.1,.38,m,E+.25+P/2,M,{ry:I});let F=Math.cos(I),O=Math.sin(I);for(let V of[-1,1])H("wood","#3f8a6a",A*.42,P+.4,.14,m+V*F*(A*.8),E+.05,M-V*O*(A*.8)+(I?0:.16),{ry:I});if(!I){H("wood","#8a5a33",A+.3,.32,.45,m,E-.3,M+.35);for(let V=0;V<6;V++)rt(zt(.15,7,5),"plain",["#e8455a","#ffd23f","#fff"][V%3],m-A/2+.1+V*A/5.5,E+.12,M+.4)}};c(o+1.7,5.2,l+10.5),c(o+5.3,5.2,l+10.5),c(o+5.4,1.4,l+10.5,1.6,2),H("wood","#5b3518",2.1,3.6,.3,o+2.2,.1,l+10.5),H("stone","#cfc6b4",3,.3,1.6,o+2.2,0,l+11.2);for(let m of[-7.6,-4.6,-1.8])c(o+m,1.6,l+5.55);for(let m of[-3,0,3])for(let E of[-1,1])c(o+E*9.55,2.6,l+m,1.4,1.7,Math.PI/2);for(let m of[-9,-5.3,-1.4])H("wood","#7a4e2b",.4,3.7,.4,o+m,0,l+10);rt(He(9,.25,6),"roof","#e0714c",o-5.2,4.5,l+7.6,{rx:.22}),H("wood","#8a5a33",3,.18,1.4,o-5.3,1.1,l+7.6);for(let m of[-1.1,1.1])H("wood","#6b4527",.15,1.1,1.1,o-5.3+m,0,l+7.6);for(let m of[6.2,9])H("wood","#a06d40",2.6,.6,.6,o-5.3,0,l+m);H("stone","#b8a68a",1.8,5.4,1.8,o-5.5,9,l-1.6),H("stone","#ddd",2.2,.4,2.2,o-5.5,14.4,l-1.6),s.push([o-5,3.6,l+8],[o+3.6,4.6,l+11.5]);{let m=Math.atan2(5,6.7);for(let E=0;E<4;E++)for(let M=0;M<2;M++)rt(He(1.75,.12,2.5),"solar","#fff",o-8.6+E*1.95,8.6+M*1.95-0,l+5.4-M*2.6,{rx:m,uv:1})}for(let m=0;m<5;m++)H("stone","#c98a68",.7,1.2+m*.45,1.1,12.6,0,l+4+m*1.1);H("stone","#c98a68",4,1.1,.7,14.5,0,l+9),H("wood","#c69558",2,.9,1.5,11,0,l+11),H("stone","#c4694a",1.8,1.2,1.3,11,.9,l+11),Ft("plain","#e2a32b",.6,.9,1.3,14.6,.5,l+11.5,{rx:.5});let f=(m,E,M,A)=>{Ft("wood","#7a5a3a",.22*M,.36*M,2*M,m,0,E,{n:7});let P=["#6fb844","#7fc94e","#5da23c"];for(let[I,F,O,V]of[[0,3.1,0,1.6],[.95,2.7,.4,1.15],[-.9,2.8,-.3,1.15],[.1,2.6,-1,1.05],[-.2,2.7,1,1.05],[.2,4,.1,1]])_n(P[Me()*3|0],V*M,m+I*M,F*M,E+O*M);if(A)for(let I=0;I<16;I++){let F=Me()*6.3,O=Nt(1.9,4)*M,V=(1.75-Math.abs(O/M-2.9)*.5)*M;rt(zt(.19*M,7,5),"plain",A,m+Math.cos(F)*V,O,E+Math.sin(F)*V)}},p=["#d92b1f","#f08a1c","#f4cf2e","#8d2f6b"];for(let m=0;m<4;m++)for(let E=0;E<5;E++)f(-46+E*6.2+m%2*1.2,-34+m*6.2,Nt(1,1.2),p[m]);let u=(m,E,M,A)=>{let P=Math.hypot(M-m,A-E),I=Math.atan2(-(A-E),M-m),F=Math.round(P/2.4);for(let O=0;O<=F;O++)H("wood","#8a6239",.25,1.5,.25,m+(M-m)*O/F,0,E+(A-E)*O/F);for(let O of[.55,1.1])H("wood","#a5784a",P,.18,.12,(m+M)/2,O,(E+A)/2,{ry:I})},x=(m,E,M,A)=>{u(m,E,M,E),u(m,A,M,A),u(m,E,m,A),u(M,E,M,A)};x(-47.5,-7,-34,11),x(-32,4,-19.5,11),H("wood","#d2432f",10,4.6,7,-41.5,0,-3),rt(new nn(3.95,3.95,11,26,1,!0,0,Math.PI),"roof","#b3aaa4",-41.5,4.5,-3,{in:null,rz:Math.PI/2,ry:0,sz:1});for(let m of[-1,1])rt(new nn(3.6,3.6,.3,26,1,!1,0,Math.PI),"wood","#d2432f",-41.5+m*4.85,4.5,-3,{rz:Math.PI/2});H("wood","#f3ece0",2.8,3.2,.2,-41.5,0,.6),H("wood","#8c2a20",2.4,2.9,.25,-41.5,0,.62);let y=(m,E,M,A,P,I={})=>{let F=new xe().makeRotationY(M).setPosition(m,I.y||0,E),O=(Y,et,ut,It,oe,j={})=>rt(et,"plain",Y,ut*P,It*P,oe*P,{in:F,sx:P*(j.x||1),sy:P*(j.y||1),sz:P*(j.z||1),rx:j.rx,ry:j.ry,rz:j.rz}),V=I.h||A,k=I.a||1.62,Q=I.a?1.3:1.28;O(A,zt(.62,14,10),-.05,1.22,0,{x:1.62,y:.88,z:.86}),O(A,zt(.55,12,9),.62,1.3,0,{x:.95,y:.98,z:.85}),O(A,zt(.55,12,9),-.7,1.28,0,{x:.95,z:.88});for(let Y of[-.72,.66])for(let et of[-.27,.27])O(I.p||A,fe(.13,.5),Y,.68,et),O("#2a211c",Ge(.12,.14,.16,8),Y,.08,et);O(A,fe(I.a?.27:.3,I.a?.85:.35),I.a?1:.98,I.a?1.72:1.5,0,{rz:I.a?-.5:-.95}),O(V,zt(.32,12,9),Q,k+.02,0,{x:1.05,z:.88}),O(V,fe(.18,.26),Q+.32,k-.12,0,{rz:-1.25}),O("#5a3d34",zt(.13,8,6),Q+.55,k-.2,0,{z:1.2});for(let Y of[-1,1])O(V,zt(.15,8,6),Q-.12,k+.27,Y*.3,{x:.55,y:.7,z:1.4,rx:Y*.4}),O("#120d0b",zt(.055,6,5),Q+.2,k+.1,Y*.24);if(O(V,fe(.05,.6),-1.22,1.05,0,{rz:-.25}),I.m){O(I.m,zt(.42,10,8),-.35,1.42,.2,{y:.85,z:.92}),O(I.m,zt(.33,10,8),.5,1.35,-.24,{y:.9,z:.9});for(let Y of[-1,1])O("#e9dcc0",new rn(.06,.25,6),Q-.1,k+.42,Y*.2)}if(I.a&&A!=="#e8963a"&&O("#2b1a12",fe(.1,.75),.86,1.95,0,{rz:-.5}),I.lana)for(let Y=0;Y<26;Y++){let et=Y*2.4,ut=Y/26*2-1,It=Math.sqrt(1-ut*ut);O(A,zt(.24,7,5),ut*.95,1.25+Math.sin(et)*It*.42,Math.cos(et)*It*.46)}};y(-44,5,.6,"#f2ede4",1.15,{m:"#3b2a20",h:"#3b2a20"}),y(-39,8,2.6,"#f2ede4",1.15,{m:"#3b2a20"}),y(-37,3.6,-.6,"#8a5430",1.15,{a:1.9});for(let[m,E,M]of[[-44.5,9.5,1],[-41.6,5.6,3],[-36,9.4,4.4]])y(m,E,M,"#efe9dc",.72,{h:"#3a3430",p:"#3a3430",lana:1});H("soil","#8a6b4a",12.4,.1,7,-25.8,.05,7.5),H("wood","#c08a4e",4.4,2.6,3.2,-29,.8,6.6);for(let m of[-1.9,1.9])for(let E of[-1.3,1.3])H("wood","#7a5230",.25,.8,.25,-29+m,0,6.6+E);rt(He(5.2,.25,4.2),"wood","#3f7d3a",-29,3.6,6.6,{rx:.16}),H("plain","#2b1a10",.9,1.1,.1,-28,1,8.25),rt(He(.8,.1,2.4),"wood","#a5784a",-28,.5,9.2,{rx:.45});let g=(m,E,M,A,P=1,I)=>{let F=new xe().makeRotationY(M).setPosition(m,I?.05:0,E),O=(V,k,Q,Y,et,ut={})=>rt(k,"plain",V,Q*P,Y*P,et*P,{in:F,sx:P*(ut.x||1),sy:P*(ut.y||1),sz:P*(ut.z||1),rz:ut.rz});O(A,zt(.3,11,8),0,I?.3:.5,0,{x:1.35,y:.95}),O(A,zt(.2,8,6),-.36,I?.42:.68,0,{x:1.1,y:1.1,z:.6,rz:-.7}),O(A,fe(.11,.2),.3,I?.6:.78,0,{rz:-.25}),O(A,zt(.15,9,7),.36,I?.8:.98,0),O(I?"#f2a332":"#f2b632",new rn(.055,.2,6),.55,I?.77:.95,0,{rz:-1.57});for(let V of[-1,1])O(A,zt(.2,8,6),-.04,I?.36:.54,V*.24,{x:1.2,y:.7,z:.4});if(!I){O("#e0302a",zt(.08,7,5),.36,1.13,0,{x:1.5,y:1.2,z:.5}),O("#e0302a",zt(.05,6,5),.44,.84,0,{y:1.4});for(let V of[-.1,.1])O("#e0a030",Ge(.025,.025,.3,5),.02,.14,V)}};for(let m=0;m<9;m++)g(Nt(-26,-20.5),Nt(5,10.4),m*1.3,["#c4622d","#f8f1e4","#8a4520"][m%3],1.05);for(let[m,E]of[[-30.5,-4.6],[-27.6,-4.6],[-30.5,-1.7],[-27.6,-1.7],[-29,-3.2]])Ft("wood","#e0b44c",1.15,1.15,1.7,m,m===-29?1.75:.1,E,{n:14});Ft("stone","#cfd3d6",1.9,1.9,9,-22.6,0,-3.6,{n:18}),rt(new ze(1.9,16,8,0,6.3,0,1.57),"plain","#b9bfc4",-22.6,9,-3.6,{flat:!1});{let m=new wn;for(let A=0;A<=40;A++){let P=A/40*Math.PI*2,I=1+.1*Math.sin(P*3)+.07*Math.cos(P*5);m[A?"lineTo":"moveTo"](Math.cos(P)*8.6*I,Math.sin(P)*6.3*I)}let E=new Ns(m,1),M=new ne(E,new Fe({color:"#2f86a8",roughness:.12,metalness:.35}));M.rotation.x=-Math.PI/2,M.position.set(-37,.14,27),M.receiveShadow=!0,e.add(M);for(let A=0;A<46;A++){let P=A/46*Math.PI*2,I=1+.1*Math.sin(P*3)+.07*Math.cos(P*5);{let F=-37+Math.cos(P)*8.9*I,O=27+Math.sin(P)*6.6*I;if(Zs(F,O)<2||Math.hypot(F+41.4,O-32.6)<5.3)continue}_n(A%3?"#b9b2a5":"#8f887c",Nt(.45,.74),-37+Math.cos(P)*8.9*I,.15,27+Math.sin(P)*6.6*I,{d:0})}for(let A=0;A<5;A++)g(-38+A*1.4,26+Math.sin(A*2)*2,A,"#fff",1.05,1)}Ft("stone","#c4bba9",1.6,1.6,1.4,-23.5,0,21,{n:16}),Ft("plain","#1d3b4c",1.25,1.25,.1,-23.5,1.36,21,{n:16});for(let m of[-1,1])H("wood","#7a4e2b",.25,3.4,.25,-23.5+m*1.5,0,21);for(let m of[1,-1])rt(He(4.2,.2,1.9),"roof","#e0714c",-23.5,3.8,21+m*.75,{rx:m*.7});Ft("wood","#6b4527",.18,.18,3,-23.5,1.3,21,{rz:Math.PI/2});for(let m of[-24.8,-21.4])Ft("plain","#3a7fb0",1.4,1.4,3,m,.3,32,{n:16}),Ft("plain","#2d678f",.5,1.4,.6,m,3.3,32,{n:16}),Ft("stone","#aaa",1.6,1.6,.3,m,0,32,{n:16});let d=["#4f9a2f","#7a2f4e","#8fc04a","#2f7a4a","#58a83a","#c7d65a"];for(let m=0;m<3;m++)for(let E=0;E<4;E++){let M=-13+m*4.2,A=18.8+E*4.9;H("wood","#a5713f",3.3,.85,4.1,M,0,A),H("soil","#4d3421",2.9,.1,3.7,M,.82,A);let P=(m*4+E)%6;for(let I=0;I<4;I++)for(let F=0;F<6;F++){let O=M-1.05+I*.7,V=A-1.5+F*.6;P===5?Ft("plain","#8fbf3f",.03,.07,Nt(.9,1.4),O,.9,V,{n:4}):(_n(d[P],Nt(.24,.36),O,1.1,V,{d:0}),(P===0||P===4)&&Me()>.45&&rt(zt(.13,7,5),"plain",P?"#f08a1c":"#e0301e",O+.15,1.4,V))}}let h={x:9.3,z:25.5};{let m=new Ir({color:"#dff4f2",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:2,depthWrite:!1}),E=(M,A,P,I,F,O,V=0)=>{let k=new ne(He(M,A,P),m);k.position.set(h.x+I,F,h.z+O),k.rotation.x=V,e.add(k)};{let M=new ne(new nn(4.6,4.6,12,30,1,!0,0,Math.PI),m);M.rotation.z=Math.PI/2,M.position.set(h.x,.9,h.z),e.add(M);for(let A of[-1,1]){let P=new ne(new En(4.6,30,0,Math.PI),m);P.rotation.y=Math.PI/2,P.position.set(h.x+A*6,.9,h.z),e.add(P);let I=new ne(He(.05,.6,9.2),m);I.position.set(h.x+A*6,.6,h.z),e.add(I)}}Ft("stone","#c4bba9",.01,.01,.01,h.x,0,h.z);for(let M of[-1,1])H("stone","#d2c9b7",12.4,.95,.4,h.x,0,h.z+M*4.6),H("stone","#d2c9b7",.4,.95,3.4,h.x+M*6,0,h.z+2.9),H("stone","#d2c9b7",.4,.95,3.4,h.x+M*6,0,h.z-2.9),H("plain","#f4f6f4",.16,2.9,.14,h.x+M*6,.2,h.z-1.1),H("plain","#f4f6f4",.16,2.9,.14,h.x+M*6,.2,h.z+1.1),H("plain","#f4f6f4",.16,.14,2.3,h.x+M*6,3,h.z);for(let M=0;M<=8;M++)rt(new qe(4.62,.075,5,30,Math.PI),"plain","#f4f6f4",h.x-6+M*1.5,.9,h.z,{ry:Math.PI/2});for(let M of[.55,1.05,1.57,2.09,2.59])H("plain","#f4f6f4",12,.1,.1,h.x,.9+Math.sin(M)*4.62,h.z+Math.cos(M)*4.62);H("soil","#8a6b4a",11.6,.12,8.8,h.x,.06,h.z);for(let M=0;M<3;M++)for(let A=0;A<12;A++){let P=h.x-5+A*.9,I=h.z-3+M*3;_n(["#4f9a2f","#3b8a3a","#6aa83f"][M],.55,P,1.1,I,{d:0}),A%2&&rt(zt(.18,7,5),"plain","#e0301e",P+.3,1.4,I+.3)}s.push([h.x,3.2,h.z])}H("grass","#a9d264",13,.12,19.5,-8.8,-.1,2),H("grass","#a9d264",13,.12,19.5,8.8,-.1,2);{H("stone","#ccc",5,.2,4,-9,.05,2),Ft("plain","#eceff1",.1,.14,7,-9-1.6,.2,2);let M=new Oe;M.position.set(-9-1.6,7.2,2);for(let A=0;A<3;A++){let P=new ne(new ze(.34,8,6),new Fe({color:"#d93a2b"}));P.position.set(Math.cos(A*2.09)*1,0,Math.sin(A*2.09)*1);let I=new ne(He(1,.07,.07),P.material);I.position.copy(P.position).multiplyScalar(.5),I.rotation.y=-A*2.09,M.add(P,I)}e.add(M),n.push(A=>M.rotation.y=A*3);for(let A=0;A<5;A++)H("plain","#fff",1.3,.16,1.3,-8,1.7+A*.3,2);Ft("plain","#ddd",.09,.09,1.7,-8,0,2),Ft("plain","#7fd0e8",.35,.35,1.1,-9+.3,.2,2+1.4,{n:12}),rt(Ge(0,.5,1.8,8),"plain","#f36b21",-9-1.6,6.2,2+.9,{rx:Math.PI/2})}{for(let A=0;A<10;A++){let P=A*.628;_n("#8f887c",.45,8.6+Math.cos(P)*1.5,.2,2.4+Math.sin(P)*1.5,{d:0})}for(let A=0;A<5;A++)Ft("wood","#5a3a20",.16,.16,2,8.6+Math.cos(A*1.25)*.4,.1,2.4+Math.sin(A*1.25)*.4,{rx:.6,ry:A*1.25,n:6});let M=[];for(let[A,P]of[["#ff5a14",1],["#ffa51f",.7],["#ffe27a",.42]]){let I=new ne(new rn(.85*P,2.5*P,8),new Xe({color:A}));I.position.set(8.6,1.25*P+.3,2.4),e.add(I),M.push(I)}n.push(A=>M.forEach((P,I)=>{P.scale.set(1+.15*Math.sin(A*9+I),1+.25*Math.sin(A*12+I*2),1)}));for(let A of[.4,1.9,3.5,5])Ft("wood","#8a5f38",.5,.5,2.6,8.6+Math.cos(A)*3.8,.5-1.3+.5,2.4+Math.sin(A)*3.8,{rz:Math.PI/2,ry:-A+1.57,n:9});s.push([8.6,2.6,2.4,1])}for(let[m,E]of[[-13,-5.5],[13,-5.5],[-13,9.5],[13,9.5]])f(m,E,.95);for(let m=0;m<3;m++)for(let E=0;E<5;E++){let M=21+E*3.3,A=-31+m*6;rt(He(3.1,.14,3.9),"solar","#fff",M,2,A,{rx:.5,uv:1});for(let P of[-1,1])H("plain","#9aa3a8",.14,P<0?2.7:1,.14,M,0,A+P*1.4)}{Ft("plain","#eef1f3",.3,.7,17,45.6,0,-33.6,{n:12});let M=new Oe;M.position.set(45.6,17.3,-33.6+.9);let A=new Fe({color:"#fafafa"}),P=new ne(new ze(.6,12,8),A);M.add(P);for(let I=0;I<3;I++){let F=new Oe,O=new ne(He(.75,7.4,.14),A);O.position.y=3.9,O.castShadow=!0,F.add(O),F.rotation.z=I*2.094,M.add(F)}H("plain","#dfe4e7",1,1,2.2,45.6,16.8,-33.6-.3),e.add(M),n.push(I=>M.rotation.z=I*1.5)}H("wood","#dcd6c8",4.4,1.6,2.4,43.4,0,-17.4),rt(He(5,.2,3.1),"roof","#8795a3",43.4,1.8,-17.4,{rx:.1});for(let m=0;m<3;m++)H("plain",m?"#3d9a4f":"#f0b429",1,1.05,.35,42+m*1.4,.3,-16.1);for(let m=0;m<4;m++)for(let E=0;E<10;E++)Ft("wood","#c08a55",.32,.32,1.9,47.2,.3+m*.6-.95+.3,-20.4+E*.62,{rz:Math.PI/2,n:8,j:1});H("wood","#8f6238",10,4.6,8,25,0,-1),Qc("roof","#7f9470",11.2,9.6,2.8,25,4.6,-1),qs("wood","#8f6238",8,2.7,.3,20,4.6,-1),qs("wood","#8f6238",8,2.7,.3,29.7,4.6,-1),H("emi","#ffd58a",4.6,3.2,.2,24,.2,3),H("wood","#6b4527",4.4,.9,1,24,.2,4.2);for(let m=0;m<5;m++)H("plain",["#d33","#ccc","#e8a020","#357","#ccc"][m],.18,Nt(.6,1.2),.12,22.3+m*.8,1.8,3.2);c(28.6,1.8,3.05),H("wood","#c69558",4,.25,1.6,24.5,1.1,8);for(let m of[-1.7,1.7])H("wood","#7a5230",.3,1.1,1.4,24.5+m,0,8);Ft("plain","#444",.7,.7,.25,29.4,.6,8,{rx:1.57,n:14}),H("plain","#6f7a80",1,.7,.5,24.5,1.35,8),s.push([24,3.6,5]),H("wood","#d9d2c3",.3,4,9,34,0,-2.4),H("wood","#d9d2c3",.3,4,9,47.6,0,-2.4),H("wood","#d9d2c3",13.6,4,.3,40.8,0,-6.8),rt(He(14.8,.3,10.4),"roof","#8795a3",40.8,4.6,-2.4,{rx:.1}),s.push([41,3.4,0]);let _=(m,E,M,A)=>{let P=new xe().makeRotationY(M).setPosition(m,0,E),I=(F,O,V,k,Q=.13)=>{let Y=new wn;Y.moveTo(...F[0]);for(let ut of F.slice(1))ut.length===2?Y.lineTo(...ut):Y.quadraticCurveTo(...ut);let et=new xi(Y,{depth:O-Q*2,bevelEnabled:!0,bevelSize:Q,bevelThickness:Q,bevelSegments:3,curveSegments:8});et.translate(0,0,-(O-Q*2)/2),et.liso=1,rt(et,V,k,0,0,0,{in:P})};I([[-2.7,.7],[-2.75,1.45,-2.55,1.5],[-.7,1.55],[-.35,2.55,.1,2.62],[1,2.62,1.05,2.62],[1.3,2.55,1.65,1.62],[2.5,1.5,2.72,1.25],[2.85,.9,2.7,.62],[2.35,.6],[2.3,1.28,1.72,1.3],[1.1,1.28,1.05,.58],[-1.05,.58],[-1.1,1.28,-1.7,1.3],[-2.3,1.28,-2.35,.6]],2.15,"plain",A),I([[-.42,1.68],[-.15,2.42,.12,2.46],[.38,2.46],[.38,1.68]],2.2,"plain","#22343f",.05),I([[.5,1.68],[.5,2.46],[1,2.46],[1.18,2.4,1.45,1.68]],2.2,"plain","#22343f",.05);{let F=Le(.08,1,1.75);rt(He(.08,.98,1.75),"plain","#2a414e",1.36,2.1,0,{in:P,rz:.36})}rt(Le(1.9,.7,1.6),"plain","#5b6b3a",-1.65,1.75,0,{in:P});for(let F of[-.45,.35])rt(fe(.03,1.5),"plain","#e2c48a",-1.65+F,2.12,0,{in:P,rx:1.57});rt(fe(.13,2),"plain","#2a2d30",2.78,.72,0,{in:P,rx:1.57}),rt(fe(.13,2),"plain","#2a2d30",-2.75,.72,0,{in:P,rx:1.57});for(let F of[-1,1])rt(zt(.2,10,8),"emi","#fff3c4",2.66,1.18,F*.75,{in:P,sx:.6}),rt(zt(.13,8,6),"emi","#ff4030",-2.72,1.2,F*.85,{in:P,sx:.5}),rt(zt(.16,8,6),"plain",A,.95,1.82,F*1.22,{in:P,sx:.7}),rt(Ge(.12,.12,.06),"plain","#ddd",-.1,1.42,F*1.09,{in:P,rx:1.57,sx:1.6,sz:.5});for(let F of[-.75,1.05])rt(fe(.045,1.8),"plain","#222",F-.1,2.72,0,{in:P,rx:1.57});for(let F of[-1.7,1.72])for(let O of[-.98,.98])rt(new qe(.42,.2,8,20),"plain","#1b1b1b",F,.6,O,{in:P}),rt(Ge(.33,.33,.2,16),"plain","#c3c9cd",F,.6,O*1.04,{in:P,rx:1.57}),rt(Ge(.1,.1,.26,8),"plain","#555",F,.6,O*1.05,{in:P,rx:1.57})};_(38,-1.4,-1.57,"#b8322a"),_(44,8,-2.6,"#4d6040");{let m=(E,M,A)=>{for(let P of[-.8,.8]){rt(new qe(.46,.12,8,20),"plain","#1c1c1c",E,.58,M+P,{ry:1.57}),rt(Ge(.1,.1,.2),"plain","#c3c9cd",E,.58,M+P,{rz:1.57});for(let I of[-1,1])rt(fe(.03,.75),"plain","#c3c9cd",E+I*.14,.95,M+P*.88,{rx:-P*.35})}rt(fe(.2,.5),"plain","#555c62",E,.72,M,{rx:1.57}),rt(zt(.3,12,9),"plain",A,E,1.18,M+.22,{sz:1.45,sy:.85,sx:.8}),rt(zt(.24,10,8),"plain",A,E,1.12,M-.85,{sz:1.3,sy:.45,sx:.7}),rt(fe(.16,.6),"plain","#1f1f1f",E,1.3,M-.4,{rx:1.5,sx:.95}),rt(fe(.04,.8),"plain","#ccc",E,1.62,M+.6,{rz:1.57}),rt(zt(.13,8,6),"emi","#fff3c4",E,1.35,M+.82)};m(43.4,-2.6,"#e07b1c"),m(45.6,-2.6,"#2f7fc0")}H("stone","#f1efe8",9,4,7,25,0,30),Qc("roof","#6cb87a",10.2,8.6,2.6,25,4,30),qs("stone","#f1efe8",7,2.5,.3,20.5,4,30),qs("stone","#f1efe8",7,2.5,.3,29.2,4,30),H("plain","#1f8f4a",2,2,.2,25,1.95+.6,26.4,{}),H("plain","#fff",.5,1.5,.3,25,2.8,26.35),H("plain","#fff",1.5,.5,.3,25,3.3,26.35);{let m=Math.atan2(2.6,3.5);for(let[E,M,A,P]of[[3,3,"#fff",.22],[2.3,.75,"#1f8f4a",.32],[.75,2.3,"#1f8f4a",.32]])rt(He(E,.12,M),"plain",A,25,5.35+P,31.9+P*.6,{rx:m})}c(22.2,1.2,26.45),H("wood","#5a7a4a",1.7,2.9,.2,28,.1,26.4),s.push([26.6,3.4,25]);for(let m=0;m<4;m++){H("stone","#c4bba9",2.6,.6,2.6,20.8+m*3.2,0,20);let E=["#8e6cc0","#f2c230","#e77aa8","#7aa85a"][m];for(let M=0;M<12;M++)_n(M%2?E:"#5b8a3a",.26,20+m*3.2+M%4*.55,.8,19.3+(M/4|0)*.7,{d:0})}H("wood","#2f6fa3",9,3.6,3.6,42,0,32.6);for(let m=0;m<17;m++)H("plain","#28608f",.16,3.4,3.75,37.8+m*.53,.1,32.6);H("plain","#f2b632",1.4,1,.1,40,1.6,30.74);for(let[m,E,M]of[[38,28.4,0],[39.6,28.4,0],[38.8,28.4,1.3]])H("wood","#b98549",1.4,1.25,1.4,m,M,E);H("wood","#8a5220",2.4,1.1,1.5,43.4,0,27.6),Ft("wood","#a5672c",.75,.75,2.4,43.4,.35-.75+.3,27.6,{rz:1.57,n:12}),H("plain","#f2c230",.4,.5,.2,43.4,.8,28.4),H("plain","#5b6b3a",1.3,1.8,.9,46.4,0,27.6),H("plain","#7a8a50",1.1,.7,.4,46.4,.3,28.2),Ft("plain","#c86a2a",.32,.32,1.5,46.4,1.95-.75+.3,27.6,{rz:1.57}),rt(new ze(2.7,20,10,0,6.3,0,1.57),"plain","#e08a34",41.5,.05,21.4,{sy:.82}),rt(new ze(1.25,14,8,0,6.3,0,1.57),"plain","#3a2a1c",41.5,.05,23.2,{sy:1.1,sz:.9});for(let m of[.785,2.356])rt(new qe(2.74,.06,5,24,Math.PI),"plain","#f6e3b8",41.5,.05,21.4,{ry:m,sy:.83});{for(let[M,A]of[[-.7,-.7],[.7,-.7],[0,.8]])Ft("plain","#d9443a",.09,.13,15,13.2+M,0,-33+A,{n:6});for(let M=0;M<11;M++)H("plain",M%2?"#fff":"#d9443a",1.6,.12,.12,13.2,.8+M*1.35,-33-.7),H("plain","#eee",.12,.12,1.6,13.2-.35,1.3+M*1.35,-33,{ry:.4}),H("plain","#eee",.12,.12,1.6,13.2+.35,1.3+M*1.35,-33,{ry:-.4});for(let M of[13,14,15.2])H("plain","#e8eef0",3.4-(M-13)*.7,.09,.09,13.2,M,-33);rt(new ze(1.7,16,6,0,6.3,0,.95),"plain","#f2f4f5",13.2-.4,9.3,-31,{rx:-2.1,flat:!1}),H("emi","#ff3020",.4,.4,.4,13.2,15.6,-33),H("wood","#e9e4d6",3,2.6,2.6,13.2+.6,0,-29),H("emi","#7fe0ff",1,.7,.1,13.2+.6,1.2,-33+5.35)}H("wood","#a5713f",2,1.5,2,9.4,0,34.8+.2);for(let m of[1,-1])rt(He(2.4,.15,1.6),"roof","#e0714c",9.4,1.95,35+m*.6,{rx:m*.7});let b=(m,E)=>{Ft("plain","#2b2b2b",.09,.12,1.5,m,0,E,{n:6}),H("emi","#ffd27a",.42,.42,.42,m,1.5,E)};for(let m of[18,24,30,35])for(let E of[-1,1])b(E*2.7,m);for(let m of[-6,0,6,11])for(let E of[-1,1])b(E*2.7,m);for(let m of[-44,-36,-28,-21,21,28,36,44])b(m,15.9+.2),b(m,-8.1);for(let m=0;m<70;m++){let E=m%4,M=Nt(-46,46),A=Nt(-34,34),[P,I]=E===0?[M,-36.6]:E===1?[-48.6,A]:E===2?[48.6,A]:[Math.abs(M)<7?12:M,36.6];Math.hypot(P+41.4,I-33.2)<6.6||_n(["#74ad4c","#8cc255","#639a43"][m%3],Nt(.6,1.1),P,.5,I)}let S=[0,1,2,3].map(m=>{let E=new $i([[0,3],[.42,1.9],[1.05,.7],[1.75,.05],[.5,.3]].map(([A,P])=>new ft(A,P)),Bi?7:9),M=E.attributes.position;for(let A=0;A<M.count;A++){let P=Math.atan2(M.getZ(A),M.getX(A)),I=Math.hypot(M.getX(A),M.getZ(A)),F=1+.13*Math.sin(P*5+m*2)*(I/1.7);M.setXYZ(A,M.getX(A)*F,M.getY(A)-.16*Math.cos(P*5+m*2)*(I/1.7),M.getZ(A)*F)}return E.computeVertexNormals(),E.liso=1,E}),R=(m,E,M)=>{let A=Cn(m,E)-.4;Ft("plain","#6b4c30",.2*M,.34*M,1.6*M,m,A,E,{n:7});let P=["#5fa35c","#6fb55e","#4e8e58"][Me()*3|0];for(let I=0;I<4;I++){let F=(1.25-I*.26)*M;rt(S[Me()*4|0],"leaf",P,m,A+(1+I*1.35)*M,E,{j:1,ry:Me()*6,sx:F,sy:M*(.95-I*.07),sz:F})}};for(let m=0;m<(Bi?300:560);m++){let E=Me()*6.283,M=Nt(1.14,2.6),A=Math.cos(E)*62*M,P=Math.sin(E)*50*M;Math.abs(A)<60&&Math.abs(P)<48||Zs(A,P)<5||Math.abs(A)<5&&P>0||R(A,P,Nt(.62,1.25))}for(let m=0;m<34;m++){let E=m/34*6.283,M=Nt(165,200),A=Nt(26,60),P=new rn(Nt(30,46),A,7,3).toNonIndexed();rt(P,"plain",m%2?"#6f7f86":"#7d8a86",Math.cos(E)*M,A/2-4,Math.sin(E)*M,{ry:Me()*6,j:1}),A>40&&rt(new rn(11,A*.27,7),"plain","#f4f6fa",Math.cos(E)*M,A-4-A*.12,Math.sin(E)*M,{ry:Me()*6})}E_(e,n,o,l,y,f),A_(e,n,s),R_(),D_(e,n);let T=w_(e,n),v=L_(e);for(let m in Ys){let E=Ys[m],M=new Ue;M.setAttribute("position",new ee(E.p,3)),M.setAttribute("normal",new ee(E.n,3)),M.setAttribute("color",new ee(E.c,3)),M.setAttribute("uv",new ee(E.u,2));let A=m==="emi"?new Xe({vertexColors:!0,toneMapped:!i}):ta(new Fe({vertexColors:!0,map:ui[m]||null,bumpMap:!Bi&&/stone|roof|wood|leaf|soil/.test(m)?ui[m]:null,bumpScale:m==="leaf"?3:2.2,roughness:m==="solar"?.28:.88,metalness:m==="solar"?.15:0})),P=new ne(M,A);P.castShadow=m!=="emi",P.receiveShadow=!0,e.add(P)}return{root:e,anim:n,luz:s,andador:T,halo:v,can:N_(e,n)}}function Bn(i,t,e,n,s,r={}){if(!r.rifle)return;let a=new xe().makeRotationY(e).setPosition(i,r.y||0,t);a.scale(new U(r.k||1,r.k||1,r.k||1));let o=r.piel||"#e6b18a",l=r.pelo||"#4a2c18",c=(p,u,x,y,g,d={})=>rt(u,"plain",p,x,y,g,{in:a,sx:d.x||1,sy:d.y||1,sz:d.z||1,rx:d.rx,rz:d.rz,ry:d.ry}),f=p=>new $i(p.map(([u,x])=>new ft(u,x)),14);for(let p of[-1,1])c(s,fe(.135,.72),p*.17,.62,p*.04,{rx:-p*.08}),c("#2b2018",zt(.15,9,7),p*.18,.1,.1,{x:.85,y:.65,z:1.5});c(s,zt(.31,12,8),0,1.04,0,{y:.62,z:.75}),c(n,f([[0,0],[.3,0],[.29,.25],[.34,.55],[.36,.72],[.22,.86],[.1,.93],[0,.95]]),0,1.02,0,{z:.66}),c(o,Ge(.09,.1,.16,9),0,2,0),c(o,zt(.22,14,11),0,2.23,.01,{y:1.18}),c(o,zt(.045,6,5),0,2.2,.24);for(let p of[-1,1])c("#1a1210",zt(.03,6,5),p*.08,2.27,.205),c(o,zt(.05,6,5),p*.22,2.22,0);c(l,new ze(.245,14,9,0,6.3,0,1.75),0,2.27,-.03,{y:1.12,rx:-.32});for(let p of[-1,1]){if(r.rifle){c(n,fe(.11,.32),p*.4,1.58,.08,{rz:p*.18,rx:-.5}),c(o,fe(.08,.32),p*.3,1.38+p*.12,.34,{rx:-1.1,rz:p*.75}),c(o,zt(.095,8,6),p*.2,1.47+p*.13,.47);continue}let u=r.palo&&p>0?-.75:-.2;c(n,fe(.1,.32),p*.4,1.6,.02,{rz:p*.22,rx:u*.4}),c(o,fe(.075,.34),p*.47,1.24,.16,{rx:u,rz:p*.05}),c(o,zt(.085,8,6),p*.48,1.05,.27)}if(r.atras&&(c(r.atras,new ze(.262,16,9,0,6.3,0,1.5),0,2.31,-.01,{y:1.05}),c(r.atras,Le(.36,.045,.3,.4),0,2.33,-.36,{rx:-.22}),c("#f4f6f6",zt(.03,6,5),0,2.585,0),c("#f4f6f6",Le(.2,.035,.03,.4),0,2.35,.25)),r.rifle){let p=new xe().multiplyMatrices(a,new xe().makeRotationZ(.52).setPosition(0,1.47,.52)),u=(x,y,g,d,h={},_="plain")=>rt(y,_,x,g,d,0,{in:p,...h});u("#6b3f1f",Le(.5,.17,.08,.4),-.55,-.05,{rz:-.12},"wood"),u("#6b3f1f",Le(.62,.1,.09,.4),.02,-.03,{},"wood"),u("#1d2226",Le(.42,.11,.08,.4),-.12,.05),u("#1d2226",fe(.028,1.05),.62,.05,{rz:1.57}),u("#1d2226",Le(.1,.17,.06,.4),-.08,-.13),u("#111517",fe(.048,.34),-.08,.18,{rz:1.57});for(let x of[-.2,.05])u("#111517",Ge(.02,.02,.08,6),x,.12)}r.gorro&&c(r.gorro,r.gorro==="#d9b45a"?f([[.62,.02],[.4,.05],[.27,.06],[.25,.24],[.12,.32],[0,.33]]):f([[.3,0],[.27,.02],[.27,.16],[.16,.28],[0,.31]]),0,2.36,0),r.delantal&&c("#f4f1e6",f([[0,0],[.33,0],[.36,.5],[.32,.85],[0,.85]]),0,.86,.03,{z:.68}),r.palo&&(rt(fe(.035,2.2),"wood","#a5713f",.52,1.25,.42,{in:a,rx:.15}),c("#8d979d",zt(.16,8,6),.52,.12,.24,{x:1.4,y:.35}))}function E_(i,t,e,n,s,r){let a=(g,d,h,_,b)=>rt(zt(d,7,5),"plain",g,h,_,b),o=[[-47.6,28.6,-35.4,37.2],[-31.2,17.6,-27.4,21.6],[-10,-32,10,-14],[-16,-15.5,-9.5,-34],[3,20.5,15.6,30.4],[-15,16.5,-2.6,35.8],[20,26,30,34],[19.5,18.4,32,21.6],[-47,18,-27,35],[-47.5,-7,-34,1],[-32,4,-19.5,11],[19.5,-5.5,30.5,4.8],[33.5,-7.5,48,3.2],[37,30.6,47,34.6],[-11.8,-.3,-6,4.2],[6.8,.6,10.6,4.2],[40,-21,46,-15],[37,-31,47.2,-20.6],[-32,-6.5,-20.5,.5],[-26.5,29.5,-19.7,34]],l=(g,d,h,_,b,S)=>b>Math.min(g,h)&&b<Math.max(g,h)&&S>Math.min(d,_)&&S<Math.max(d,_),c=(g,d)=>!(Math.abs(g)<2.6&&d>-13)&&Math.abs(d+10)>2.1&&Math.abs(d-14)>2.1&&Math.abs(Math.abs(g)-17)>1.9&&Zs(g,d)>2.5&&!o.some(h=>l(...h,g,d)),f=new rn(.1,.62,3,1,!0),p=0,u=Bi?1100:3600;for(let g=0;g<u*2&&p<u;g++){let d=Me()<.24,h=d?Nt(-75,75):Nt(-48.5,48.5),_=d?Nt(-58,60):Nt(-36.5,36.5);if(d&&(Math.abs(h)<52&&Math.abs(_)<40||Zs(h,_)<2.6)||!d&&!c(h,_))continue;p++;let b=["#7fb646","#a9d95c","#5f9a3a","#c3e070"][Me()*4|0],S=d?Cn(h,_)-.12:.32;for(let R=0;R<3;R++)rt(f,"plain",b,h+Nt(-.22,.22),S,_+Nt(-.22,.22),{rx:Nt(-.35,.35),rz:Nt(-.35,.35),sy:Nt(.7,1.3)});if(p%6===0){let R=["#fff","#ffd84a","#f2607d","#b58cf0","#ff9a3c"][Me()*5|0];for(let T=0;T<3;T++)a(R,.13,h+Nt(-.4,.4),S+.42,_+Nt(-.4,.4))}}for(let g=0;g<34;g++)_n(["#4f8f3a","#69a844"][g%2],Nt(.3,.6),e-9.75,Nt(.3,6.2),n+Nt(-5,1.4),{d:0});for(let g=0;g<20;g++)_n("#5c9c40",Nt(.28,.5),e+7.6,Nt(.3,5.6),n+Nt(4.5,8.6),{d:0});for(let[g,d]of[[-9.6,10.4],[-1.6,10.6],[.5,11.6],[4.2,11.6],[7,11.4]]){Ft("plain","#c4623c",.42,.3,.7,e+g,.1,n+d),_n("#5aa23c",.5,e+g,1.15,n+d,{d:0});for(let h=0;h<5;h++)a(["#ff5a6e","#ffe04f"][h%2],.13,e+g+Nt(-.4,.4),1.45+Nt(-.1,.25),n+d+Nt(-.3,.4))}Ft("wood","#7f5834",.75,.75,1.7,e-10.4,0,n+5.2,{n:12});for(let g of[.35,1.2])Ft("plain","#444",.79,.79,.1,e-10.4,g,n+5.2,{n:12});Ft("plain","#3f9ad0",.66,.66,.06,e-10.4,1.68,n+5.2,{n:12}),H("plain","#8b9298",.18,5.4,.18,e-9.9,1.6,n+5.7),H("plain","#8b9298",20.6,.2,.25,e,6.75,n+6.5),s(e-7.6,n+9,1.1,"#e8963a",.36,{a:1.5}),H("wood","#c48a4c",.9,.9,.9,e-3,0,n+7),H("plain","#7fbf4a",.7,.2,.7,e-3,.9,n+7);{let g=[],d=new Xe({color:"#e9e4e0",transparent:!0,opacity:.55});for(let h=0;h<7;h++){let _=new ne(zt(.7,7,5),d);i.add(_),g.push(_)}t.push(h=>g.forEach((_,b)=>{let S=(h*.16+b/7)%1;_.position.set(e-5.5+S*4+Math.sin(S*9+b)*.4,15+S*7,n-1.6-S*2),_.scale.setScalar(.5+S*1.7*(1-S*.4)),_.visible=S<.93}))}for(let g of[-30.5,-23.5])Ft("wood","#8a5a33",.12,.14,2.6,-12.7,0,g);H("plain","#ddd",.05,.05,7,-12.7,2.45,-27),["#f4f4f0","#4f8fd0","#e8553f","#f4c945","#f4f4f0","#6fbf6a"].forEach((g,d)=>H("plain",g,.08,1.15,.8,-12.7,1.3,-29.6+d*1.05));for(let g of[-1,1])for(let d of[-1,1])H("wood","#7d5532",.25,5,.25,-13+g,0,-34+d);H("wood","#94693f",3.2,.25,3.2,-13,4.9,-34),Ft("wood","#b98a55",1.6,1.6,2.6,-13,5.1,-34,{n:16});for(let g of[5.5,7])Ft("plain","#555",1.65,1.65,.12,-13,g,-34,{n:16});rt(Ge(0,1.9,1.1,16),"roof","#8795a3",-13,8.2,-34),H("grass","#93bd55",5,1.3,5,-12.5,0,-17.4),H("stone","#c9c4b8",4.4,1.9,.5,-12.5,0,-14.9),H("plain","#59636b",2,1.6,.2,-12.5,.05,-14.6);for(let g of[.35,1.1])H("plain","#e8b52c",2,.14,.24,-12.5,g,-14.58);Ft("plain","#333",.22,.22,.1,-12,.9,-14.45,{rx:1.57}),Ft("plain","#9aa3a8",.18,.18,1.3,-13.6,1.3,-18.4),H("plain","#9aa3a8",.5,.3,.5,-13.6,2.5,-18.4);for(let g=0;g<4;g++){let d=-22+g*-2.2;H("wood","#f5e6bd",1.2,.7,1.1,d,.35,-13),H("wood",g%2?"#7fc3e8":"#f2c84a",1.2,.6,1.1,d,1.05,-13),H("plain","#dfe3e6",1.4,.14,1.3,d,1.65,-13),H("plain","#222",.6,.1,.05,d,.45,-12.42);for(let h of[-.45,.45])H("wood","#7a5230",.14,.35,.9,d+h,0,-13)}for(let g of[-.35,.35])H("wood","#c79255",.1,4,.1,-36.2+g,0,-18.7,{rx:-.3});for(let g=0;g<7;g++)H("wood","#c79255",.7,.09,.09,-36.2,.5+g*.5,-18.6-g*.16);for(let[g,d,h]of[[-34.8,-18,"#e0402f"],[-33.4,-17.6,"#f39a24"],[-39,-24.6,"#e0402f"],[-28,-24.8,"#ffd84a"]]){H("wood","#b98549",1.2,.6,.9,g,0,d);for(let _=0;_<9;_++)a(h,.2,g-.4+_%3*.4,.68,d-.28+(_/3|0)*.28)}H("wood","#7d5532",2.8,.6,.9,-46,0,2.4),H("plain","#4aa3d4",2.5,.08,.6,-46,.55,2.4);for(let[g,d,h]of[[-36,6.6,.5],[-38,5.4,2.2],[-40.6,9.7,4]])s(g,d,h,"#f2a6a0",.62);for(let g of[-1,1])H("wood","#fff",.18,3,.22,-41.5+g*1.15,.1,.72);for(let g of[-1,1])H("wood","#fff",.16,3.5,.24,-41.5,-.05,.72,{rz:g*.68});{for(let h=0;h<6;h++)H("wood","#b88350",.85,.14,2.4,-33+4.4-h*.95,.5,24+4.4);for(let h of[0,-4.6])for(let _ of[-1,1])Ft("wood","#6b4527",.13,.13,1,-33+4.3+h,-.2,24+4.4+_);P_(i,t),I_(i,t)}let x=(g,d,h,_)=>{let b=new xe().makeRotationY(h).setPosition(g,0,d);H("plain","#d9443a",1.5,.55,1,0,.55,0,{in:b});for(let S=0;S<5;S++)a(_,.3,g+Nt(-.4,.4),1.15,d+Nt(-.3,.3));for(let S of[-.4,.4])H("wood","#8a5a33",2.6,.09,.09,-.7,.6,S,{in:b}),H("plain","#555",.1,.6,.1,-.7,0,S,{in:b});rt(new qe(.3,.1,5,10),"plain","#222",1,.32,0,{in:b})};x(-3.2-12.2+.2,33.2,1.2,"#6b4a2e"),x(-24.5,-1,.4,"#e0b44c");{H("wood","#8a5a33",.16,3.2,.16,-8.8,.8,23.7),H("wood","#8a5a33",2.4,.14,.14,-8.8,2.7,23.7),H("plain","#b5452f",1,1.1,.5,-8.8,1.8,23.7);for(let h of[-1,1])H("plain","#b5452f",.8,.36,.4,-8.8+h*.8,2.55,23.7),H("plain","#e8c65a",.3,.24,.3,-8.8+h*1.3,2.6,23.7);H("plain","#4a5f8a",.8,.7,.45,-8.8,1.15,23.7),a("#e8cf8a",.42,-8.8,3.35,23.7),Ft("plain","#8a6a34",.75,.75,.1,-8.8,3.6,23.7),rt(Ge(0,.45,.8,8),"plain","#8a6a34",-8.8,4,23.7)}for(let g=0;g<3;g++)for(let d=0;d<4;d++){let h=-13+g*4.2,_=18.8+d*4.9;if(H("wood","#e8d6ab",.6,.4,.08,h+1.3,1.2,_+1.95),H("wood","#8a5a33",.08,.6,.08,h+1.3,.7,_+1.93),H("plain","#2b2f33",.07,.07,3.6,h+.35,.93,_),(g*4+d)%6===0)for(let b=0;b<3;b++)Ft("wood","#c79255",.05,.05,1.9,h-1+b,.8,_-.9,{n:4});for(let b of[-1.65,1.65])for(let S of[-2.05,2.05])H("wood","#7a4e2b",.22,1,.22,h+b,0,_+S)}for(let g=0;g<3;g++)H("wood","#8a6239",1.7,1.3,1.7,12.4+0,0,33),H("soil","#4a3322",1.4,.1,1.4,12.4,1.25,33);a("#e0402f",.18,12.2,1.42,33.2),a("#ffd84a",.18,12.7,1.42,32.7);{H("wood","#b98549",4.4,1.2,1.4,6.6,0,10);for(let h=0;h<8;h++)Ft("plain",["#e0402f","#f2a33c","#7fbf4a","#b04a8a"][h%4],.2,.2,.45,6.6-1.8+h*.52,1.2,10+.25,{n:8}),Ft("plain","#f4f1e6",.2,.2,.1,6.6-1.8+h*.52,1.65,10+.25,{n:8});for(let h=0;h<9;h++)a(["#f08a1c","#e0402f","#8fc04a"][h%3],.22,6.6-1.8+h*.45,1.4,10-.3);for(let h of[-2.1,2.1])for(let _ of[-.6,.9])H("wood","#7a5230",.14,3.1,.14,6.6+h,0,10+_);for(let h=0;h<8;h++)rt(He(.6,.1,2.4),"plain",h%2?"#fff":"#e0402f",6.6-2.1+h*.6,3.2,10+.2,{rx:.22})}{for(let h=0;h<3;h++){let _=h*2.09;rt(Ge(.05,.05,3.4,5),"plain","#333",8.6+Math.cos(_)*.7,1.7,2.4+Math.sin(_)*.7,{ry:-_+1.57,rx:-.42})}Ft("plain","#2b2b2b",.55,.42,.6,8.6,1.95,2.4),Ft("plain","#c86a2a",.48,.48,.05,8.6,2.5,2.4)}Bn(2.2,-13.1,-.35,"#5b6b3a","#3b4452",{k:1.35,y:.12,pelo:"#3a2416",atras:"#c43a2f",rifle:1}),Bn(11.2,.2,-1,"#c9423a","#3c4a63",{delantal:1,gorro:"#f4f1e6"}),Bn(5.7,4.2,1.8,"#4a7fc0","#5a4632",{pelo:"#d9a441"}),Bn(-6.7,28.8,2.4,"#6a9a3e","#4a5a7a",{gorro:"#d9b45a",palo:1}),Bn(-1,36.6,0,"#4d5a35","#3a4228",{gorro:"#3a4228",palo:1}),Bn(29.7,24.6,-.6,"#f4f6f6","#4fa06a",{pelo:"#2a1a12"}),Bn(27.4,6.6,-2.2,"#e0912c","#3c4a63",{piel:"#a8714a"}),Bn(14.6,-13,2.6,"#f2c230","#46536b",{gorro:"#ffd84a"}),Bn(-21.4,8.8,-1,"#b05a9a","#5a4632",{pelo:"#7a3b1c"}),Bn(40.2,26,.4,"#5b6b3a","#4a4236",{});{for(let h of[-1.5,1.5])H("plain","#33393e",.16,3,.16,21.6+h,0,23.7);H("plain","#8d979d",3.1,.12,.12,21.6,2.9,23.7);for(let h=0;h<4;h++)a("#20262b",.28,21.6-1+h*.7,.3,23.7+1.1),rt(new qe(.17,.05,4,8),"plain","#20262b",21.6-1+h*.7,.62,23.7+1.1);H("plain","#3f86c8",1,.07,2.2,21.6+2.9,.05,23.7+.2);for(let h of[-.9,.9])for(let _=0;_<2;_++)rt(Ge(.4,.4,.14,10),"plain","#c43a2f",21.6+h*1.1+_*.16,.42,23.7-1.1,{rz:1.57});Ft("plain","#ccc",.05,.05,2.8,21.6,-.98+0,23.7-1.1,{rz:1.57})}{H("wood","#b98549",3.2,.16,1.3,-6.6,1.1,9.6);for(let h of[-1.2,1.2])for(let _ of[-1,1])H("wood","#7a5230",.14,1.3,.14,-6.6+h,0,9.6+_*.45,{rx:-_*.2});for(let h of[-1.2,1.2]){H("wood","#a5713f",3.2,.12,.45,-6.6,.6,9.6+h);for(let _ of[-1.2,1.2])H("wood","#7a5230",.12,.6,.12,-6.6+_,0,9.6+h)}for(let h=0;h<4;h++)Ft("plain","#fff",.26,.26,.05,-6.6-1.1+h*.73,1.27,9.6);Ft("plain","#4a90c0",.16,.2,.5,-6.6+.3,1.27,9.6+.3)}{let g=new xe().makeRotationY(.22).setPosition(23.6,0,-14),d="#f3f4f2",h=(S,R,T,v,m=.12,E=0)=>{let M=new wn;M.moveTo(...S[0]);for(let P of S.slice(1))P.length===2?M.lineTo(...P):M.quadraticCurveTo(...P);let A=new xi(M,{depth:R-m*2,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:3,curveSegments:8});A.translate(0,E,-(R-m*2)/2),A.liso=1,rt(A,T,v,0,0,0,{in:g})},_=(S,R,T,v,m,E={},M="plain")=>rt(R,M,S,T,v,m,{in:g,sx:E.x||1,sy:E.y||1,sz:E.z||1,rx:E.rx,rz:E.rz});h([[-3.35,.85],[-3.35,1.05],[2.2,1.15],[2.9,1.1],[3.35,1.02,3.4,.75],[3.4,.62],[2.95,.6],[2.85,1.3,2.15,1.32],[1.45,1.3,1.38,.6],[-1.45,.6],[-1.5,1.3,-2.2,1.32],[-2.9,1.3,-2.95,.62],[-3.35,.62]],2.25,"plain",d),h([[.95,1.1],[1.35,1.62],[2.75,1.5],[3.3,1.42,3.32,1.05]],2.15,"plain",d),h([[-.95,1.1],[-.95,1.75],[-.85,2.5,-.45,2.55],[.65,2.55],[.95,2.52,1.75,1.6],[1.75,1.1]],2.1,"plain",d),h([[-.72,1.75],[-.6,2.36,-.4,2.38],[.02,2.38],[.02,1.75]],2.16,"plain","#1f2f3a",.04),h([[.16,1.75],[.16,2.38],[.6,2.38],[.85,2.3,1.35,1.75]],2.16,"plain","#1f2f3a",.04),_("#2a414e",Le(.07,1.05,1.7),1.32,2.08,0,{rz:.72}),_("#1f2f3a",Le(.06,.5,1.6),-1.02,2.1,0);for(let S of[-1,1])_(d,Le(2.35,.72,.12,.4),-2.2,1.42,S*1.02),_("#2b2f33",fe(.05,2.2),-2.2,1.8,S*1.02,{rz:1.57});_(d,Le(.12,.72,2.05,.4),-3.32,1.42,0),_("#33383d",Le(2.3,.1,2,.4),-2.2,1.12,0);let b=(S,R,T,v,m,E,M,A)=>{rt(He(v,m,E),"wood",M,S,R+m/2,T,{in:g});for(let P of[-1,1])rt(He(v+.05,.07,E+.05),"wood","#8a5a33",S,R+m/2+P*m*.42,T,{in:g});if(A)for(let P=0;P<8;P++)_(A,zt(.15,8,6),S-v*.3+P%4*v*.2,R+m+.05,T-E*.2+(P/4|0)*E*.4)};b(-1.55,1.16,-.5,.95,.72,.9,"#c79255"),b(-1.55,1.16,.5,.95,.72,.9,"#b98549","#e0402f"),b(-2.6,1.16,-.5,1,.62,.9,"#d1a066","#f39a24"),b(-2.6,1.16,.5,1,.8,.9,"#c79255"),b(-1.6,1.9,-.45,.85,.6,.8,"#b98549"),b(-2.5,1.98,.45,.8,.5,.75,"#c79255","#7fbf4a"),_("#3f7fc0",Ge(.26,.26,.72,12),-2.95,2.15,-.45);for(let S of[-1.25,-2.05])rt(fe(.025,1.9),"plain","#f2c230",S,2.55,0,{in:g,rx:1.57});_("#23282c",Le(.16,.42,1.5,.4),3.36,1.12,0);for(let S of[1.02,1.14,1.26])_("#c3c9cd",fe(.02,1.2),3.46,S,0,{rx:1.57});_("#2a2d30",fe(.14,1.95),3.42,.68,0,{rx:1.57}),_("#2a2d30",fe(.13,1.95),-3.42,.7,0,{rx:1.57});for(let S of[-1,1]){_("#fff3c4",zt(.19,10,8),3.3,1.2,S*.92,{x:.7,y:.75,z:1.1},"emi"),_("#ff4030",Le(.08,.42,.16,.4),-3.4,1.42,S*1.02,{},"emi"),_(d,zt(.16,8,6),1.05,1.8,S*1.22,{x:.7}),_("#2a2d30",fe(.06,2.3),0,.55,S*1.12,{rz:1.57});for(let R of[-.45,.6])_("#c3c9cd",fe(.03,.16),R,1.5,S*1.09,{rz:1.57})}for(let S of[-2.2,2.15])for(let R of[-1,1])rt(new qe(.44,.2,8,20),"plain","#1b1b1b",S,.63,R,{in:g}),_("#c3c9cd",Ge(.34,.34,.22,16),S,.63,R*1.03,{rx:1.57}),_("#555",Ge(.1,.1,.28,8),S,.63,R*1.04,{rx:1.57})}Ft("wood","#a87343",.65,.75,.8,34.6,0,-19.5,{n:12}),H("wood","#8a5a33",.1,1.5,.1,34.9,.9,-19.5,{rz:-.6}),H("plain","#b9c2c8",.5,.35,.1,34.5,.85,-19.5);for(let g=0;g<16;g++)H("wood","#d9a868",.35,.1,.2,34.6+Nt(-1.6,1.6),.02,-19.5+Nt(-1.4,1.4),{ry:Me()*3});for(let g=0;g<3;g++)H("plain","#30363b",16.5,.09,.09,27.6,.1,-29.2+g*6);H("plain","#f4f6f6",.8,1.7,.5,35.4,0,-14),H("emi","#5dff8a",.4,.25,.06,35.4,1.2,-13.73);for(let g=0;g<4;g++)rt(new qe(.5,.2,6,12),"plain","#1f1f1f",46.6,.22+g*.38,5.4,{rx:1.57});for(let g=0;g<3;g++){Ft("plain",["#c43a2f","#3f7fc0","#4a8a4a"][g],.55,.55,1.5,35.4+g*1.25,0,5.4,{n:14});for(let d of[.45,1])Ft("plain","#222",.57,.57,.06,35.4+g*1.25,d,5.4,{n:14})}{for(let h of[-.85,.85])rt(new qe(.62,.07,5,16),"plain","#222",40.4+h,.7,6.4);H("plain","#2fa36b",1.5,.09,.09,40.4,.95,6.4,{rz:.3}),H("plain","#2fa36b",.09,.95,.09,40.4-.35,.6,6.4,{rz:.25}),H("plain","#2fa36b",.09,.95,.09,40.4+.6,.65,6.4,{rz:-.25}),H("plain","#222",.45,.1,.2,40.4-.45,1.5,6.4),H("plain","#222",.1,.1,.7,40.4+.72,1.6,6.4)}H("plain","#e8f0f2",2.6,.16,1,22.8,.9,25.1-.1);for(let g of[-1,1])H("plain","#9aa3a8",.1,.9,.8,22.8+g,0,25);H("plain","#3f86c8",.6,.14,.8,21.9,1.05,25),Ft("plain","#ddd",.09,.12,8,35.6,0,34,{n:6}),H("plain","#f2b632",2.2,1.3,.06,36.8,6.4,34),H("plain","#c43a2f",.7,.5,.08,36.8,6.8,34);for(let g=0;g<5;g++)H("wood","#b98549",1.2,1.1,1.2,47+g%2*.3-.6,g>2?1.1:0,20+g%3*1.35);_n("#7a8a50",.55,39.6,.4,20.4,{duro:1}),H("plain","#5b8ac0",2,.35,.9,43.8,.05,22.4,{ry:.3});let y=(g,d,h,_)=>{let b=Math.hypot(h-g,_-d),S=b/1.05|0,R=Math.abs(h-g)>1;for(let T=0;T<S;T++){let v=T/S;rt(new qe(.42,.035,3,8),"plain","#cfd6da",g+(h-g)*v,3.72,d+(_-d)*v,{ry:R?1.1:.5})}};y(-47,-38,47,-38),y(-50,-35,-50,35),y(50,-35,50,35),y(-47,38,-6,38),y(6,38,47,38);for(let g=0;g<90;g++){let d=g%4,h=Nt(-46,46),_=Nt(-35,35);if(d===2&&Math.abs(h)<7)continue;let[b,S]=d===0?[h,-37.25]:d===1?[-49.25,_]:d===2?[h,38.8]:[49.25,_];_n("#6fa548",Nt(.2,.45),b,Nt(.1,2.4),S,{d:0})}Ft("wood","#7a5230",.14,.16,3.6,6.4,-.4,42),H("wood","#e8c98a",2.4,.65,.14,7,2.4,42.1,{ry:.15}),H("wood","#e8c98a",2.2,.65,.14,5.8,1.6,42.1,{ry:-.15});for(let g=0;g<120;g++){let d=Me()*6.283,h=Nt(1.12,1.9),_=Math.cos(d)*62*h,b=Math.sin(d)*50*h;Zs(_,b)<3||Math.abs(_)<58.5&&Math.abs(b)<46.5||Math.abs(_)<4&&b>0||(g%3?_n(["#a7a398","#8d8a82"][g%2],Nt(.4,1.1),_,Cn(_,b)-.3,b,{duro:1}):(Ft("wood","#a87343",.5,.65,.8,_,Cn(_,b)-.5,b,{n:12}),Ft("plain","#e0b57c",.42,.42,.04,_,Cn(_,b)+.31,b,{n:12})))}for(let[g,d,h]of[[-62,34,.4],[-64,30.6,1.2],[62,12,2.6]])s(g,d,h,"#b9793f",1,{a:1.95,y:Cn(g,d)-.4})}function Cn(i,t){let e=Math.max(Math.abs(i)-52,Math.abs(t)-40,0),n=Math.min(1,e/45);return n=n*n*(3-2*n),t>30&&(n*=Math.min(1,Math.max(0,(Math.abs(i-7*Math.sin((t-38)/16))-4)/14))),n*=Math.min(1,Math.max(0,(Zs(i,t)-3)/13)),n*(7+5*Math.sin(i*.045+1)*Math.cos(t*.05)+3*Math.sin(i*.09+t*.07))}function T_(){let n=document.createElement("canvas");n.width=2080,n.height=1600;let s=n.getContext("2d"),r=v=>(v+52)*20,a=v=>(v+40)*20,o=(v,m,E)=>{let M=document.createElement("canvas");M.width=M.height=E;let A=M.getContext("2d");return A.drawImage(v.image,0,0,E,E),A.globalCompositeOperation="multiply",A.fillStyle=m,A.fillRect(0,0,E,E),s.createPattern(M,"repeat")};s.fillStyle=o(ui.grass,"#a3cf63",600),s.fillRect(0,0,2080,1600);for(let v=0;v<60;v++){let m=Me()*2080,E=Me()*1600,M=Nt(40,150),A=s.createRadialGradient(m,E,0,m,E,M);A.addColorStop(0,Me()>.5?"rgba(70,120,30,.28)":"rgba(230,240,120,.22)"),A.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=A,s.fillRect(m-M,E-M,M*2,M*2)}let l=(v,m,E,M,A,P)=>{s.beginPath();for(let I=0;I<=48;I++){let F=I/48*6.2832,O=1+.09*Math.sin(F*3+P)+.06*Math.sin(F*7+P*2);s[I?"lineTo":"moveTo"](r(v+Math.cos(F)*E*O),a(m+Math.sin(F)*M*O))}s.fillStyle=A,s.fill()},c=o(ui.soil,"#a98256",128);l(-8.6,26.4,8,11.4,c,1),l(-41,4.6,6.6,5.4,"rgba(150,115,70,.55)",2),l(41,4,7.6,6,c,3),l(24.5,7,6,4,"rgba(165,125,80,.6)",4),l(12.6,-17.8,4.4,5.4,c,5),l(8.6,2.4,4.9,4.7,"rgba(170,130,85,.7)",6),l(25.6,20,6.8,2.6,c,7),l(42,27,6,4.4,"rgba(165,125,80,.6)",8);let f=[[[0,40],[.9,30],[-.7,22],[0,14],[1,4],[-.8,-3],[0,-10],[0,-15]],[[-46,-9],[-36,-11],[-26,-9.4],[-17,-10],[-8,-10.8],[0,-10],[8,-9.3],[17,-10],[28,-11],[38,-9.2],[46,-10.4]],[[-46,14.6],[-36,13.2],[-26,14.8],[-17,14],[-8,13.3],[0,14],[8,14.7],[17,14],[28,13.2],[38,14.8],[46,13.6]],[[-17,34],[-18,26],[-16.4,20],[-17,14],[-17.9,4],[-16.4,-3],[-17,-10],[-17.8,-20],[-16.6,-28],[-17.4,-34]],[[17,34],[17.8,27],[16.6,20],[17,14],[16.4,5],[17.8,-3],[17,-10],[16.5,-20],[17.6,-28],[17,-34]],[[17,-13],[28,-15.6],[38,-14.6],[44,-10.4]],[[36.2,-14.6],[35.9,-19],[37.4,-22.2],[42,-22.6]],[[28,24.6],[24,23.6],[17,21]],[[-23.5,18.8],[-20,16],[-17,14.4]]],p=[4,3.2,3.2,2.7,2.7,1.8,1.6,1.7,1.7],u=()=>{f.forEach((v,m)=>{let E=new Xn(v.map(([M,A])=>new U(M,0,A)));s.beginPath(),E.getPoints(90).forEach((M,A)=>s[A?"lineTo":"moveTo"](r(M.x),a(M.z))),s.lineWidth=(p[m]+x)*20,s.stroke()});for(let[v,m,E]of[[0,14,4],[0,-10,3.4],[-17,-10,2.7],[17,-10,2.7],[-17,14,2.7],[17,14,2.7],[-3,-15.4,5],[4,-14.6,3.6]])s.beginPath(),s.arc(r(v),a(m),(E+x/2)*20,0,7),s.fill()},x;s.lineCap=s.lineJoin="round",x=1.3,s.strokeStyle=s.fillStyle="rgba(60,90,25,.35)",u(),x=.75,s.strokeStyle=s.fillStyle=o(ui.stone,"#b9b1a0",90),u(),x=0,s.strokeStyle=s.fillStyle=o(ui.gravel,"#f3e5c6",128),u(),s.strokeStyle="rgba(120,95,60,.35)";for(let v of[])s.lineWidth=4,s.beginPath(),s.arc(r(0),a(14),v*20,0,7),s.stroke();let y=new si(n);y.colorSpace=je,y.anisotropy=8;let g=new ne(new Nn(104,80),ta(new Fe({map:y,roughness:1})));g.rotation.x=-Math.PI/2,g.position.y=.1,g.receiveShadow=!0;let d=new Oe;d.add(g);let h=[],_=[],b=40;for(let v=0;v<b;v++){let m=39+v*2.2,E=7*Math.sin((m-38)/16)*Math.min(1,(m-38)/10);for(let M of[-1,1])h.push(E+M*2.4,.02,m),_.push(M*.6,m/4)}let S=[];for(let v=0;v<b-1;v++){let m=v*2;S.push(m,m+2,m+1,m+1,m+2,m+3)}let R=new Ue;R.setAttribute("position",new ee(h,3)),R.setAttribute("uv",new ee(_,2)),R.setIndex(S),R.computeVertexNormals();let T=new ne(R,ta(new Fe({map:ui.gravel,color:"#e6d6b4",roughness:1,side:2})));return T.receiveShadow=!0,d.add(T),d}function xf(i,t){let e=h=>new Fe(h),n=e({color:i,roughness:.32,metalness:.35}),s=e({color:"#1b2025",roughness:.45,metalness:.3}),r=e({color:"#6f7a83",roughness:.35,metalness:.5}),a=new Xe({color:t,toneMapped:!1}),o=(h,_,b,S)=>{let R=new Oe;return R.position.set(_,b,S),h.add(R),R},l=(h,_,b,S,R,T,v={})=>{let m=new ne(_,b);return m.position.set(S,R,T),m.scale.set(v.x||1,v.y||1,v.z||1),m.rotation.set(v.rx||0,v.ry||0,v.rz||0),m.receiveShadow=!0,h.add(m),m},c=(h,_=18)=>new $i(h.map(([b,S])=>new ft(b,S)),_),f=new Oe,p=o(f,0,1,0);l(p,zt(.15,16,12),s,0,.02,0,{x:1.15,y:.8,z:.85}),l(p,c([[0,-.1],[.1,-.1],[.17,-.02],[.165,.07],[.1,.11],[0,.11]]),n,0,0,0,{z:.78}),l(p,Ge(.085,.1,.2,14),s,0,.17,0);for(let h of[.13,.18,.23])l(p,new qe(.098,.012,6,18),r,0,h,0,{rx:1.57,y:.9});let u=o(p,0,.24,0);l(u,c([[0,0],[.12,0],[.16,.06],[.205,.2],[.235,.34],[.215,.44],[.13,.51],[.07,.53],[0,.53]]),n,0,0,0,{x:1.06,z:.66}),l(u,c([[.02,0],[.125,-.005],[.175,.09],[.2,.18]]),s,0,.005,.012,{x:1.03,z:.69}),l(u,Le(.2,.2,.05,.4),s,0,.31,-.15),l(u,fe(.017,.13),a,0,.37,.158,{rz:1.57});for(let h of[-1,1])l(u,fe(.012,.16),r,h*.1,.24,.142,{rz:h*.25,rx:-.12});l(u,Ge(.045,.055,.12,12),s,0,.56,0);let x=o(u,0,.62,0);l(x,zt(.115,20,16),n,0,.1,-.008,{x:.92,y:1.25,z:1.02}),l(x,new ze(.117,20,12,.35,2.44,.95,.95),s,0,.1,.002,{x:.94,y:1.26,z:1.06});for(let h of[-1,1])l(x,zt(.016,8,6),a,h*.04,.115,.119),l(x,Ge(.036,.036,.03,14),r,h*.104,.095,-.005,{rz:1.57});l(x,zt(.06,10,8),s,0,-.02,.01,{y:.7});let y=[-1,1].map(h=>{let _=o(u,h*.275,.405,0);l(_,zt(.085,16,12),n,0,0,0,{x:.95}),l(_,Ge(.05,.05,.1,14),s,-h*.05,0,0,{rz:1.57}),l(_,c([[0,0],[.05,0],[.062,-.08],[.052,-.22],[.04,-.25],[0,-.25]].map(([R,T])=>[R,T])),n,0,-.05,0);let b=o(_,0,-.33,0);l(b,zt(.05,12,10),s,0,0,0),l(b,Ge(.034,.034,.115,12),r,0,0,0,{rz:1.57}),l(b,c([[0,0],[.045,-.02],[.057,-.08],[.044,-.2],[.034,-.23],[0,-.23]]),n,0,-.02,0);let S=o(b,0,-.28,0);l(S,Ge(.026,.028,.05,10),r,0,.01,0),l(S,Le(.045,.09,.075,.4),s,0,-.055,.005);for(let R=0;R<3;R++)l(S,fe(.011,.05),s,0,-.13,-.022+R*.024,{rx:-.2});return l(S,fe(.011,.04),s,-h*.012,-.07,.055,{rx:-.7}),{h:_,co:b}}),g=[-1,1].map(h=>{let _=o(p,h*.115,-.04,0);l(_,zt(.078,14,12),s,0,0,0),l(_,Ge(.045,.045,.05,14),r,h*.07,0,0,{rz:1.57}),l(_,c([[0,0],[.07,-.02],[.088,-.1],[.074,-.26],[.056,-.37],[0,-.38]]),n,0,-.03,0,{z:1.08});let b=o(_,0,-.45,0);l(b,zt(.058,14,10),s,0,0,0),l(b,Ge(.036,.036,.135,14),r,0,0,0,{rz:1.57}),l(b,Le(.085,.1,.05,.45),n,0,.005,.045),l(b,c([[0,0],[.05,-.02],[.066,-.11],[.05,-.25],[.034,-.36],[0,-.37]]),n,0,-.03,-.012,{z:1.12}),l(b,fe(.017,.24),s,0,-.2,.05);let S=o(b,0,-.44,0);return l(S,zt(.036,10,8),r,0,0,0),l(S,Le(.085,.05,.235,.45),s,0,-.05,.04),l(S,Le(.07,.035,.13,.45),n,0,-.022,.055),{h:_,ro:b,to:S}});return{R:f,ca:x,br:y,paso:(h,_=1)=>{let b=Math.sin(h),S=Math.cos(h);g.forEach((R,T)=>{let v=T?b:-b,m=T?S:-S,E=-.46*v*_,M=(.12+.8*Math.max(0,m))*_;R.h.rotation.x=E,R.ro.rotation.x=M,R.to.rotation.x=-(E+M)*.72}),y.forEach((R,T)=>{let v=T?b:-b;R.h.rotation.x=.4*v*_,R.h.rotation.z=(T?1:-1)*.1,R.co.rotation.x=-.32-.18*(1-v)*_}),p.position.y=1-.035*_*Math.abs(b)-.012,p.rotation.y=.06*b*_,u.rotation.y=-.1*b*_,u.rotation.x=.04*_}}}var th=new Xn([[0,14],[8,14.6],[17,13.8],[16.5,5],[17.7,-3],[16.8,-9.8],[8,-9.4],[0,-10.2],[-8,-10.8],[-16.8,-9.8],[-16.5,-3],[-17.8,4],[-16.8,13.8],[-8,13.4]].map(([i,t])=>new U(i,0,t)),!0,"centripetal");function w_(i,t){let n=xf("#c3cad1","#59e6ff"),s=th.getLength(),r=new U,a=new U;n.R.scale.setScalar(1.62),i.add(n.R);let o=new ne(new En(.62,18),new Xe({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}));return o.rotation.x=-Math.PI/2,i.add(o),t.push(l=>{let p=Math.floor(l/16),u=l-p*16,x=u<.6?u*u/1.2:u<12.4?u-.3:u<13?12.4-.3+(u-12.4)-(u-12.4)**2/1.2:12.4,y=u<.6?u/.6:u<12.4?1:u<13?(13-u)/.6:0,g=(p*12.4+x)*1.75,d=g%s/s;th.getPointAt(d,r),th.getPointAt((d+.004)%1,a),n.R.position.set(r.x,.13,r.z),n.R.rotation.y=Math.atan2(a.x-r.x,a.z-r.z),n.paso(g/2.52*Math.PI*2,y);let h=y?0:Math.sin((u-13)/3*Math.PI);n.ca.rotation.y=y?.12*Math.sin(l*.7):Math.sin((u-13)*2.1)*.75,y||(n.br[1].h.rotation.x=-2.5*h,n.br[1].co.rotation.x=-.4-.35*h,n.br[1].h.rotation.z=.1+h*(.35+.22*Math.sin(l*9))),o.position.set(r.x+.35,.16,r.z-.3)}),n.R}function pf(i,t,e,n,s,r,a,o=1.5){let l=xf(s,r);l.R.scale.setScalar(o),l.R.position.set(t,.32,e),l.R.rotation.y=n,l.paso(0,0),a&&a(l),l.R.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),i.add(l.R)}function A_(i,t,e){H("stone","#cfd3d4",9.4+.8,.3,6+4.6,42,0,-27.6+1.9),H("plain","#e9edee",9.4,4.2,.35,42,.3,-27.6-6/2);for(let g of[-1,1])H("plain","#e9edee",.35,4.2,6,42+g*9.4/2,.3,-27.6),H("plain","#2f3f4c",2.1,4.2,.35,42+g*3.65,.3,-27.6+6/2),H("emi","#54e0ff",.12,3.4,.1,42+g*2.52,.5,-27.6+6/2+.2),H("emi","#a8ecff",1.2,.9,.1,42+g*3.7,2.4,-27.6+6/2+.2);H("plain","#2f3f4c",5.4,.9,.35,42,3.6,-27.6+6/2),H("emi","#8fdff2",5,3.1,.1,42,.35,-27.6+6/2-.5),rt(new nn(6.4,6.4,9.4+1,24,1,!0,-.62,1.24),"roof","#4fa3b5",42,-.35,-27.6,{pre:new xe().makeRotationZ(Math.PI/2).multiply(new xe().makeRotationY(Math.PI/2))});for(let g of[-3,0,3])H("emi","#c9f6ff",1.5,.12,1.3,42+g,6,-27.6);Ft("plain","#dfe5e8",.05,.07,3.4,46,5.4,-27.6-1.5),rt(new ze(1.1,16,6,0,6.3,0,.95),"plain","#f4f6f7",42-3.6,7,-27.6-.6,{rx:-2.2}),Ft("plain","#8d979d",.08,.08,1.3,42-3.6,5.5,-27.6-.7);for(let g=0;g<3;g++)H("plain","#dfe5e8",1.3-g*.3,.07,.07,46,7.4+g*.6,-27.6-1.5);{let g=document.createElement("canvas");g.width=512,g.height=96;let d=g.getContext("2d");d.fillStyle="#0f1d28",d.fillRect(0,0,512,96),d.strokeStyle="#54e0ff",d.lineWidth=8,d.strokeRect(4,4,504,88),d.fillStyle="#eafcff",d.font='900 74px "Arial Black",Impact,sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("TECNOLOG\xCDA",256,51,486);let h=new si(g);h.colorSpace=je;let _=new ne(new Nn(9.2,1.75),new Xe({map:h,toneMapped:!1}));_.position.set(42,5.35,-27.6+6/2+.75),_.rotation.x=-.35,i.add(_);for(let b of[-1,1])H("plain","#555",.14,1.5,.14,42+b*3.8,4.2,-27.6+6/2+.45)}let o=.3,l=-27.6+6/2+.75;H("wood","#c79255",2.6,.14,1,42-3.5,1.25,l+.1);for(let g of[-1,1])H("plain","#555",.1,.95,.8,42-3.5+g*1.15,o,l+.1);for(let g of[-.75,.2])H("plain","#1b242b",.85,.6,.08,42-3.5+g,1.5,l-.15,{rx:-.12}),H("emi",g<0?"#7dffb0":"#6fd0ff",.74,.48,.06,42-3.5+g,1.56,l-.08,{rx:-.12});H("plain","#f0a53a",.6,.7,.6,42-2.55,1.4,l+.1),H("emi","#fff2c0",.4,.3,.05,42-2.55,1.5,l+.42);for(let g=0;g<2;g++){H("plain","#222b32",.8,2.4,.8,42+3.1+g*.95,o,l-.05);for(let d=0;d<5;d++)H("emi",d%2?"#54e0ff":"#7dff8a",.5,.08,.04,42+3.1+g*.95,.7+d*.4,l+.37)}pf(i,42-1.1,-27.6+5.1,.15,"#bfc7ce","#59e6ff",g=>{g.br[0].h.rotation.x=-.5,g.br[0].co.rotation.x=-1.1}),pf(i,42+4.1,-27.6+5.3,-.5,"#3b444c","#ffb03a",g=>{g.br[1].h.rotation.x=-1.2,g.br[1].co.rotation.x=-.5},1.45);{let g=new xe().makeRotationY(-.5).setPosition(42.6,.3,-21.5),d=(h,_,b,S,R,T={},v="plain")=>rt(_,v,h,b,S,R,{in:g,...T});d("#f2c230",fe(.24,.8),0,.85,0,{rz:1.57}),d("#20272c",Le(.42,.3,.32,.4),.75,.95,0),d("#54e0ff",zt(.06,6,5),.97,.98,.09,{},"emi"),d("#54e0ff",zt(.06,6,5),.97,.98,-.09,{},"emi");for(let h of[-.42,.42])for(let _ of[-.26,.26])d("#20272c",fe(.075,.3),h-.08,.62,_,{rz:.6}),d("#20272c",fe(.06,.3),h-.08,.27,_,{rz:-.6})}let c=42+2.2,f=-27.6+4.6;Ft("plain","#26323b",1.35,1.45,.16,c,.3,f,{n:28}),rt(new qe(1.12,.07,5,28),"emi","#ffd23f",c,.48,f,{rx:1.57});for(let g of[-1,1])H("emi","#fff",.13,.03,.9,c+g*.3,.46,f);H("emi","#fff",.6,.03,.13,c,.46,f);let p=g=>{let d=new Oe,h=new Fe({color:g,roughness:.4}),_=new Fe({color:"#252c32"}),b=[],S=(R,T,v,m,E)=>{let M=new ne(R,T);return M.position.set(v,m,E),M.castShadow=!0,d.add(M),M};S(zt(.42,14,10),h,0,0,0).scale.set(1.4,.5,.9),S(zt(.15,8,6),_,.5,-.16,0);for(let R of[-1,1])for(let T of[-1,1]){let v=S(fe(.06,1),h,R*.6,.05,T*.5);v.rotation.order="YXZ",v.rotation.z=1.57,v.rotation.y=-R*T*.7,S(Ge(.1,.12,.24),_,R*.98,.1,T*.85);let m=S(zt(.6,10,5),_,R*.98,.26,T*.85);m.scale.set(1,.04,.12),b.push(m)}for(let R of[-1,1])S(new qe(.34,.035,5,12,Math.PI),_,0,-.12,R*.3).rotation.z=Math.PI;return i.add(d),[d,b]},[u]=p("#ff6a3c");u.position.set(c,.98,f),u.rotation.y=.6;let[x,y]=p("#54c8ff");t.push(g=>{x.position.set(42-1.5+Math.sin(g*.7)*2.4,8.4+Math.sin(g*1.7)*.4,-27.6+4.4+Math.cos(g*.7)*1.6),x.rotation.y=-g*.7,y.forEach((d,h)=>d.rotation.y=g*30*(h%2?1:-1))}),Bn(42-3.6,-27.6+5.3,3,"#3b6fb0","#2f3640",{pelo:"#2a1a12"}),e.splice(8,0,[42,3.2,-27.6+4.6])}function R_(){let i="#6f7c86",t="#39434b";for(let o of[-1,1]){let l=o*1.56;H("plain","#4d5963",3,4.1,.16,l,.15,38);for(let c of[.15,2.1,4.05])H("plain",i,3.04,.26,.34,l,c,38);for(let c of[-1.4,1.4])H("plain",i,.26,4.1,.34,l+c,.15,38);for(let c of[-1,1])rt(He(3.1,.2,.24),"plain",i,l,1.25,38,{rz:c*.6}),rt(He(3.1,.2,.24),"plain",i,l,3.2,38,{rz:c*.6});for(let c=0;c<8;c++)rt(new rn(.1,.7,6),"plain","#c3ccd2",l-1.3+c*.37,4.62,38);for(let c=0;c<4;c++)for(let f of[-1,1])rt(zt(.07,6,5),"plain","#d5dce0",l-1.4+c*.93,2.24,38+f*.19);for(let c of[.8,3.4])Ft("plain","#2b3238",.13,.13,.55,o*3.12,c,38);for(let c=0;c<5;c++)rt(He(.3,.3,.03),"plain",c%2?"#17150c":"#f2b632",l-1.12+c*.56,.62,38.2)}for(let o of[-1,1])fe&&rt(fe(.07,.7),"plain","#e6ecef",o*.24,2,38.32);H("plain","#2b3238",.4,.6,.2,3.55,1.7,39.25),H("emi","#ff4030",.14,.14,.06,3.55,2.05,39.37);let e=55.6,n=43.6,s=-3,r=5.6,a=[[-e,-n,e,-n],[e,-n,e,n],[-e,-n,-e,n],[-e,n,s,n],[r,n,e,n]];for(let[o,l,c,f]of a){let p=Math.hypot(c-o,f-l),u=Math.atan2(-(f-l),c-o),x=Math.round(p/.8),y=h=>[o+(c-o)*h,l+(f-l)*h],g=Math.round(p/5.5);for(let h=0;h<=x;h++){let[_,b]=y(h/x),S=Cn(_,b)-.35;H("plain",i,.13,2.7,.13,_,S,b),rt(new rn(.13,.62,5),"plain","#dbe2e6",_,S+3,b)}for(let h=0;h<=g;h++){let[_,b]=y(h/g),S=Cn(_,b)-.4;if(H("plain",t,.34,3.4,.34,_,S,b),rt(zt(.24,8,6),"plain","#dbe2e6",_,S+3.5,b),h<g){let[R,T]=y((h+1)/g),v=p/g,m=(_+R)/2,E=(b+T)/2,M=Cn(m,E)-.35;for(let A of[.45,2.35])H("plain",t,v,.14,.14,m,M+A,E,{ry:u})}}let d=p/1.5|0;for(let h=0;h<d;h++){let[_,b]=y((h+.5)/d);rt(new qe(.4,.035,3,8),"plain","#c7d0d5",_,Cn(_,b)+2.75,b,{ry:u+1})}}for(let[o,l]of[[s,-1],[r,1]]){H("plain",t,.7,4,.7,o,-.4,n),rt(zt(.42,10,8),"plain","#dbe2e6",o,3.8,n);for(let c=0;c<5;c++)H("plain",i,.12,2.5,.12,o+l*.25,-.1,n-.7-c*.6),rt(new rn(.12,.5,5),"plain","#dbe2e6",o+l*.25,2.65,n-.7-c*.6);for(let c of[.3,2.1])H("plain",t,.14,.14,3,o+l*.25,c,n-1.8)}}var vf=new Xn([[-195,-10],[-140,14],[-95,2],[-70,12],[-58,21],[-50,24],[-43,25.6],[-37,28],[-33.6,32.6],[-33,38],[-35,47],[-44,60],[-50,78],[-40,110],[-52,150],[-46,195]].map(([i,t])=>new U(i,0,t)),!1,"centripetal"),nh=vf.getSpacedPoints(190);function Zs(i,t){let e=1e9;for(let n of nh){let s=n.x-i,r=n.z-t,a=s*s+r*r;a<e&&(e=a)}return Math.sqrt(e)}function C_(i,t){let e=document.createElement("canvas");e.width=64,e.height=256;let n=e.getContext("2d");n.fillStyle="#2f86a8",n.fillRect(0,0,64,256);for(let y=0;y<110;y++)n.fillStyle=["#4fa3c2","#2a7a9c","#8fcbdd","#3f95b6"][y%4],n.fillRect(Me()*62|0,Me()*256|0,2,Nt(10,46));let s=new si(e);s.wrapS=s.wrapT=1e3,s.colorSpace=je;let r=260,a=[],o=[],l=[],c=[],f=vf.getSpacedPoints(r),p=y=>y.x>-54.4&&y.z<42.6?.15:-.24;f.forEach((y,g)=>{let d=f[Math.min(r,g+1)],h=f[Math.max(0,g-1)],_=d.x-h.x,b=d.z-h.z,S=Math.hypot(_,b),R=-b/S,T=_/S,v=Math.min(Math.hypot(y.x+50,y.z-24),Math.hypot(y.x+33,y.z-38)),m=v<3?1.35:1.75+.25*Math.sin(g*.7);for(let E of[-1,1])a.push(y.x+R*m*E,p(y),y.z+T*m*E),o.push((E+1)/2,g*.22),v>2.2&&mf(y)&&Math.abs(y.x)<120&&y.z<100&&c.push([y.x+R*(m+.25)*E,p(y)-.05,y.z+T*(m+.25)*E]);if(g<r&&mf(y,.62)){let E=g*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}});let u=new Ue;u.setAttribute("position",new ee(a,3)),u.setAttribute("uv",new ee(o,2)),u.setIndex(l),u.computeVertexNormals();let x=new ne(u,new Fe({map:s,roughness:.15,metalness:.2,side:2}));x.receiveShadow=!0,i.add(x),t.push(y=>s.offset.y=-y*.55),c.forEach(([y,g,d],h)=>{for(let _=0;_<2;_++)_n(h%3?"#b9b2a5":"#8f887c",Nt(.28,.6),y+Nt(-.3,.3),g,d+Nt(-.3,.3),{d:0})})}var mf=(i,t=1.05)=>{let e=(i.x+37)/8.9,n=(i.z-27)/6.6;return e*e+n*n>t};function gf(i,t,e){let n=e?Math.PI/2:0,s=4.4,r=new wn;r.moveTo(-s/2,0),r.lineTo(-1.45,0),r.lineTo(-1.45,.75),r.absarc(0,.75,1.45,Math.PI,0,!0),r.lineTo(1.45,0),r.lineTo(s/2,0),r.lineTo(s/2,3),r.lineTo(-s/2,3),r.closePath();let a=new xi(r,{depth:1.36,bevelEnabled:!1,curveSegments:14});a.translate(0,0,-.68),rt(a,"stone","#c4bba9",i,0,t,{ry:n}),H("stone","#e2dccf",s,.35,1.6,i,3,t,{ry:n});let o=new xe().makeRotationY(n).setPosition(i,0,t);for(let l of[-.74,.74]){for(let c=0;c<=10;c++){let f=c/10*Math.PI;rt(He(.5,.42,.2),"stone",c===5?"#fff3dc":"#ddd2bd",Math.cos(f)*1.68,.75+Math.sin(f)*1.68,l,{in:o,rz:f})}for(let c of[-1,1])rt(He(.5,.75,.2),"stone","#ddd2bd",c*1.7,.38,l,{in:o})}for(let l=-2;l<=2;l++)rt(fe(.055,1.9-Math.abs(l)*.28),"plain","#2b3238",l*.5,1-Math.abs(l)*.12,0,{in:o});rt(fe(.05,2.6),"plain","#2b3238",0,1.15,0,{in:o,rz:1.57})}function P_(i,t){let e=(p,u,x,y,g="plain")=>{let d=new U(...p),h=new U(...u),_=h.clone().sub(d),b=_.length(),S=new nn(x*.55,x,b,6),R=new xe().compose(d.clone().add(h).multiplyScalar(.5),new bn().setFromUnitVectors(new U(0,1,0),_.normalize()),new U(1,1,1));rt(S,g,y,0,0,0,{in:R})};Bn(-32.8,28.6,-1.57,"#c9793a","#46536b",{y:.64,gorro:"#d9b45a"}),H("wood","#7a5230",.16,.7,.16,-33.1,.6,28.9),e([-32.2,.7,28.8],[-37.4,4.3,29.5],.075,"#7a3f1d","wood"),e([-37.4,4.3,29.5],[-37.8,.2,29.6],.022,"#f4f6f6");let n=new ne(zt(.2,10,8),new Fe({color:"#e8321c"}));i.add(n),t.push(p=>n.position.set(-37.8,.26+Math.sin(p*2.2)*.07,29.6)),e([-29.4,.6,27.5],[-31.8,3.7,25.6],.07,"#2f6f4a"),e([-31.8,3.7,25.6],[-33.4,.2,24.9],.02,"#f4f6f6"),rt(zt(.15,8,6),"plain","#ffd23f",-33.4,.26,24.9),Ft("plain","#4a90c0",.34,.27,.55,-29.7,.64,29.1);for(let p=0;p<3;p++)rt(zt(.13,8,6),"plain","#c9d3d8",-29.8+p*.12,1.22,29+p*.08,{sx:2,rz:.7});let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.strokeStyle="#f3ead0",r.lineWidth=5;for(let p=-128;p<256;p+=21)r.beginPath(),r.moveTo(p,0),r.lineTo(p+128,128),r.moveTo(p+128,0),r.lineTo(p,128),r.stroke();let a=new si(s);a.colorSpace=je,a.wrapS=a.wrapT=1e3,a.repeat.set(3,1.6);let o=new Fe({map:a,transparent:!0,alphaTest:.35,side:2,roughness:1}),l=new Nn(4,1.9,14,4),c=l.attributes.position;for(let p=0;p<c.count;p++){let u=c.getX(p);c.setZ(p,Math.sin(u*2.4)*.14),c.setY(p,c.getY(p)-.28*(1-u/2*(u/2)))}l.computeVertexNormals();let f=new ne(l,o);f.position.set(-29.3,1.62,19.6),f.rotation.y=.25,f.castShadow=!0,i.add(f);for(let p of[-1,1])Ft("wood","#8a5a33",.09,.12,3,-29.3+p*2*Math.cos(.25),0,19.6-p*2*Math.sin(.25));e([-31.2,2.65,20.1],[-27.4,2.65,19.1],.04,"#e8d6ab");for(let p=0;p<7;p++)rt(zt(.12,7,5),"plain","#f08a1c",-31.1+p*.6,2.42-.2*Math.sin(p/6*3.14),20.08-p*.155);e([-28.4,.3,30.6],[-30.6,1.3,31.8],.06,"#a5713f","wood"),rt(new qe(.48,.05,5,16),"plain","#c3ccd2",-31,1.45,32.05,{rx:1.2,ry:.5});{let p=new ne(new ze(.47,12,7,0,6.3,1.57,1.57),o);p.position.set(-31,1.42,32.05),i.add(p)}}function I_(i,t){let e=new Oe;e.position.set(-41.3,0,33.4),e.rotation.y=2.6,e.updateMatrix(),i.add(e);let n=e.matrix.clone(),s=(c,f,p,u=0,x=0)=>n.clone().multiply(new xe().makeRotationY(x).setPosition(c,f,p)).multiply(new xe().makeRotationX(u)),r=(c,f,p,u,x,y)=>{let g=new wn;for(let S=0;S<=56;S++){let R=S/56*6.2832,T=1+.05*Math.sin(R*3+y)+.04*Math.sin(R*5+y*2);g[S?"lineTo":"moveTo"](Math.cos(R)*f*T,-Math.sin(R)*p*T)}let d=new Ns(g),h=d.attributes.uv,_=d.attributes.position;for(let S=0;S<h.count;S++)h.setXY(S,_.getX(S)/5,_.getY(S)/5);let b=new ne(d,x);return b.rotation.x=-Math.PI/2,b.position.set(0,u,c),b.receiveShadow=!0,e.add(b),b},a=(c,f={})=>ta(new Fe({color:c,roughness:1,...f})),o=r(1.25,5.1,2.9,.158,new Fe({color:"#7fd6dc",transparent:!0,opacity:.6,roughness:.2,depthWrite:!1}),1),l=r(.6,5.15,2.75,.166,new Xe({color:"#f4fbfb",transparent:!0,opacity:.55,depthWrite:!1}),1);r(.4,5.05,2.75,.176,a("#cbb07a",{map:ui.soil,roughness:.6}),1),r(-.2,5,2.6,.19,a("#f5e2b2",{map:ui.soil}),1),t.push(c=>{let f=1+.018*Math.sin(c*1.1);l.scale.set(f,1+.05*Math.sin(c*1.1),1),o.material.opacity=.5+.12*Math.sin(c*1.1+1)});for(let[c,f,p,u]of[[-2.15,.08,"#3f9fd0","#ff8a4c"],[.35,-.08,"#3fb37a","#ffd23f"]]){let x=s(c,.2,.1,0,f),y="#b9793f",g=(d,h,_,b,S,R,T={})=>rt(_,d,h,b,S,R,{in:x,...T});for(let d of[-1,1])g("wood",y,Le(.12,.13,2.3,.3),d*.47,.52,.35),g("wood",y,Le(.12,.52,.12,.3),d*.47,.26,1.35),g("wood",y,Le(.12,.52,.12,.3),d*.47,.26,-.65),g("wood",y,Le(.11,.12,1.35,.3),d*.47,.74,-1.2,{rx:.32}),g("wood",y,fe(.045,.5),d*.4,.42,-1.4,{rx:-.2}),g("wood","#d39a5c",Le(.1,.08,.8,.4),d*.55,.88,-.1);for(let d=0;d<8;d++)g("wood","#d39a5c",Le(.9,.06,.2,.3),0,.6,-.55+d*.27);g("plain","#f6f1e4",Le(.84,.16,2,.45),0,.72,.4),g("plain","#f6f1e4",Le(.84,.16,1.35,.45),0,.92,-1.15,{rx:.32});for(let d of[-.35,.05,.45,.85,1.25])g("plain",p,Le(.86,.17,.13,.4),0,.722,d);g("plain",u,fe(.13,.42),0,1.14,-1.55,{rz:1.57});for(let d of[0,.26])rt(fe(.07,.18),"plain",p,c-.1+d,.24,1.95,{in:n,rx:1.57,sz:.5})}{let c=s(3.15,.2,-1.35,-.05);rt(fe(.055,3.5),"wood","#c98f52",0,1.8,0,{in:c});for(let f=0;f<10;f++)rt(new ze(1.75,5,6,f*Math.PI/5,Math.PI/5,0,1.02),"plain",f%2?"#fffaf0":"#e8452f",0,1.75,0,{in:c,sy:.95});for(let f=0;f<10;f++){let p=(f+.5)*Math.PI/5;rt(Le(.88,.22,.05,.4),"plain",f%2?"#fffaf0":"#e8452f",-Math.cos(p)*1.46,2.56,Math.sin(p)*1.46,{in:c,ry:p+1.57})}rt(zt(.12,10,8),"plain","#ffd23f",0,3.45,0,{in:c})}Ft("wood","#b9793f",.42,.42,.09,-.9,.72,.25,{n:18,in:n}),Ft("wood","#b9793f",.07,.1,.6,-.9,.18,.25,{in:n});for(let[c,f]of[[-1.06,"#ffb347"],[-.74,"#ff6f61"]])Ft("plain",f,.1,.08,.3,c,.81,.25,{in:n}),rt(fe(.012,.3),"plain","#fff",c+.04,1.18,.25,{in:n,rz:-.3});for(let c=0;c<6;c++)rt(new ze(.36,4,9,c*Math.PI/3,Math.PI/3),"plain",["#e8452f","#fff","#ffd23f","#fff","#3f9fd0","#fff"][c],2.1,.54,1.2,{in:n});Ft("plain","#3f9fd0",.22,.16,.36,-3.9,.18,.5,{in:n}),rt(zt(.2,9,7),"plain","#f0d9a0",-3.9,.52,.5,{in:n,sy:.6})}function L_(i){let t=[],e=[[-3.9,18.4],[3.7,9.6],[-3.6,-5.9],[3.9,-12.9],[-19.9,-7.2],[19.9,-7.2],[-19.9,17],[19.8,16.9],[-31,16.9],[-44.6,17],[30.6,16.6],[37.4,17],[-31.4,-8],[29.6,-8.1],[39.4,-12.4],[-15,-22.5],[15.2,-24.5],[-14.9,2.6],[14.7,1.6],[-19.8,27],[19.4,28.4],[14.6,33.6],[-3.4,30.6],[3.2,31.4],[-6.6,41.2],[8.6,42],[-24.6,35],[33.2,34.4],[-19.2,-32],[35,-20.4],[-48,8],[47.6,14.8]];for(let[_,b]of e){Ft("plain","#2a3138",.2,.28,.45,_,0,b,{n:10}),Ft("plain","#2a3138",.075,.11,4,_,.3,b,{n:8});let S=Math.atan2(-b,-_),R=_+Math.cos(S)*.62,T=b+Math.sin(S)*.62;rt(new qe(.4,.05,5,10,Math.PI*.9),"plain","#2a3138",_+Math.cos(S)*.35,4.25,b+Math.sin(S)*.35,{ry:-S}),Ft("plain","#2a3138",.12,.4,.24,R,4.12,T,{n:12}),rt(zt(.24,10,8),"emi","#ffe3a0",R,4.02,T),t.push([R,T,6.4,1,4])}for(let _ of[18,24,30,35,-6,0,6,11])for(let b of[-1,1])t.push([b*2.7,_,2.5,.7,1.7]);for(let _ of[-44,-36,-28,-21,21,28,36,44])t.push([_,16.1,2.5,.7,1.7]),t.push([_,-8.1,2.5,.7,1.7]);for(let[_,b,S]of[[-5,-17,6.5],[4,-13.4,6],[24,5.6,6],[41,1.6,7],[27,24.4,5.5],[42,-22.6,6],[-41.5,1.6,5],[-25.4,7.4,5],[9.3,25.5,7],[42,28,5.5],[-41,33.4,5],[0,36.4,5],[43,20.6,4.5],[-24,-14,4.5]])t.push([_,b,S,.8,0]);let n=(_,b,S,R)=>{H("plain","#2a3138",.24,.5,.24,_+S*.8,2,b+R*.8),rt(zt(.17,8,6),"emi","#ffd58a",_+S*1,2.05,b+R*1),t.push([_+S*2.2,b+R*2.2,4.2,.75,2])};for(let _=-40;_<=40;_+=13.4)n(_,-38,0,1);for(let _ of[-20,-10,14,26,40])n(_,38,0,-1);for(let _ of[-26,-13,14,29])n(50,_,-1,0);for(let _ of[-26,-13,12])n(-50,_,1,0);let s=(_,b,S,R=.55)=>{for(let T=0;T<=S;T++){let v=T/S;rt(zt(.11,7,5),"emi",["#ffd27a","#ff9a6b","#ffe9b0","#ffc24a"][T%4],_[0]+(b[0]-_[0])*v,_[1]+(b[1]-_[1])*v-R*Math.sin(v*3.1416),_[2]+(b[2]-_[2])*v)}},r=[[3.9,3.4,-3.2],[13.7,3.4,-3.2],[13.7,3.4,7.4],[3.9,3.4,7.4]];for(let[_,,b]of r)Ft("wood","#7a5230",.07,.1,3.4,_,.1,b);r.forEach((_,b)=>s(_,r[(b+1)%4],11)),s([-9.4,4.1,-15.4],[-1.2,4.1,-15.4],11,.3);for(let[_,b]of[[-46.4,31.6],[-36.2,36]])Ft("wood","#7a5230",.06,.08,1.9,_,.1,b),rt(new rn(.17,.5,8),"emi","#ff9a2f",_,2.2,b),t.push([_,b,4,.9,2.1]);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,222,160,1)"),l.addColorStop(.25,"rgba(255,196,112,.62)"),l.addColorStop(.6,"rgba(255,160,70,.2)"),l.addColorStop(1,"rgba(255,140,50,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new si(a);c.colorSpace=je;let f=[],p=[],u=[];for(let[_,b,S,R]of t){let T=.24+Math.random()*.03;for(let[v,m]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])f.push(_+v*S,T,b+m*S),p.push((v+1)/2,(m+1)/2),u.push(R,R,R)}let x=new Ue;x.setAttribute("position",new ee(f,3)),x.setAttribute("uv",new ee(p,2)),x.setAttribute("color",new ee(u,3));let y=new ne(x,new Xe({map:c,vertexColors:!0,transparent:!0,opacity:0,blending:zs,depthWrite:!1,fog:!1}));y.renderOrder=3,i.add(y);let g=t.filter(_=>_[4]>0),d=new Ue;d.setAttribute("position",new ee(g.flatMap(_=>[_[0],_[4]+(_[4]>3?.55:.25),_[1]]),3));let h=new Zi(d,new Pi({map:c,size:2.6,transparent:!0,opacity:0,blending:zs,depthWrite:!1,fog:!1}));return h.renderOrder=4,i.add(h),[y,h]}function D_(i,t){let s=new U(0,1,0),r=new U,a=new U,o=new Fe({color:"#f2f5f6",roughness:.4}),l=new Fe({color:"#1c2226",roughness:.4}),c=(p,u)=>new Xe({color:p,transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,fog:!1}),f=[[-50,-38],[50,-38],[50,38],[-50,38]].map(([p,u],x)=>{let y=new Oe;y.position.set(p,8.6,u),y.rotation.order="YXZ";let g=(S,R,T,v,m,E=0)=>{let M=new ne(S,R);return M.position.set(T,v,m),M.rotation.x=E,M.castShadow=!0,y.add(M),M};g(new Xs(.95,.85,1.9,3,.16),o,0,0,0),g(new Xs(1.15,.12,2.3,2,.05),o,0,.52,.15),g(new nn(.33,.33,.3,14),l,0,0,1.02,1.57);let d=g(new ze(.2,10,8),new Xe({color:"#0c3a16",toneMapped:!1}),0,0,1.14);d.castShadow=!1;let h=(S,R,T)=>{let v=new nn(S,S*.7,1,8,1,!0);v.translate(0,.5,0);let m=new ne(v,c(R,T));return m.renderOrder=4,i.add(m),m},_=new ne(new En(2.1,24),c("#00f040",.55));_.rotation.x=-1.57,_.renderOrder=4,i.add(_);let b=new ne(new En(.5,16),c("#eafff0",1));return b.rotation.x=-1.57,b.renderOrder=5,i.add(b),i.add(y),{h:y,led:d,x:p,z:u,i:x,a:x===3?-2.45:Math.atan2(p,u),t:[h(.6,"#00e83a",.5),h(.2,"#d6ffe0",1)],p:_,p2:b}});t.push(p=>{for(let u of f){let x=((p-u.i*24/4)%24+24)%24,y=x<5,g=y?Math.min(1,x/.35,(5-x)/.35):0,d=y?-Math.cos(x/5*Math.PI):Math.cos((x-5)/19*Math.PI),h=u.a+d*(u.i===3?.95:2.1),_=25+4*Math.sin(h*3);a.set(u.x+Math.sin(h)*_,0,u.z+Math.cos(h)*_),a.y=Cn(a.x,a.z)+.35,u.p.position.copy(a),u.p2.position.copy(a),u.p2.position.y+=.05,a.y-=8.6,a.x-=u.x,a.z-=u.z,u.h.rotation.set(Math.atan2(-a.y,_),h,0);let b=a.length();a.normalize(),r.set(u.x,8.6,u.z).addScaledVector(a,1.15),u.led.material.color.set(y?"#4dff78":"#0c3a16");for(let S of[...u.t,u.p,u.p2])S.visible=g>0;g>0&&u.t.forEach((S,R)=>{S.position.copy(r),S.quaternion.setFromUnitVectors(s,a),S.scale.set(g,b-1.15,g)}),u.p.scale.setScalar(g*(1+.12*Math.sin(p*5))),u.p2.scale.setScalar(g)}})}function yf(i,t,e){let n=(l,c)=>new Xe({color:l,transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!1}),s=new U(0,1,0),r=new U,a=[[.5,t,.5],[.17,e,1]].map(([l,c,f])=>{let p=new nn(l,l*.6,1,8,1,!0);p.translate(0,.5,0);let u=new ne(p,n(c,f));return u.renderOrder=4,i.add(u),u}),o=[[1.8,t,.55],[.45,e,1]].map(([l,c,f],p)=>{let u=new ne(new En(l,22),n(c,f));return u.rotation.x=-1.57,u.renderOrder=4+p,i.add(u),u});return(l,c,f,p)=>{for(let y of[...a,...o])y.visible=p>0;if(!(p>0))return;let u=Cn(c,f)+.35;r.set(c-l.x,u-l.y,f-l.z);let x=r.length();r.normalize();for(let y of a)y.position.copy(l),y.quaternion.setFromUnitVectors(s,r),y.scale.set(p,x,p);o.forEach((y,g)=>{y.position.set(c,u+g*.05,f),y.scale.setScalar(p)})}}var eh=new Xn([[1.2,31],[1.2,21],[2.4,15.6],[10,15.9],[17.8,15.2],[28,14.4],[37,15.6],[44,14.6],[44.6,13],[37,13.4],[28,12],[18.4,12.4],[18.4,4],[19,-3],[18.4,-8.6],[28,-9.8],[38,-8.2],[44,-9],[44,-11],[38,-10.4],[28,-12],[18,-11.4],[8,-10.6],[0,-11.4],[-8,-12],[-18,-11.2],[-26,-10.6],[-36,-12],[-44,-10.6],[-44,-8.4],[-36,-9.8],[-26,-8.2],[-18.6,-8.6],[-18,-3],[-19.2,4],[-18.4,12.2],[-26,13.4],[-36,12],[-44,13],[-44,15.4],[-36,14.6],[-26,16],[-17,15.4],[-8,14.8],[-1.6,15.6],[-2,22],[-1,30]].map(([i,t])=>new U(i,0,t)),!0,"centripetal");function N_(i,t){let e=new Oe,n=new Oe;e.add(n),e.scale.setScalar(1.5),i.add(e);let s=(T,v=.95)=>new Fe({color:T,roughness:v}),r=s("#b67a3c"),a=s("#1d1916"),o=s("#d8a869"),l=s("#0b0908",.3),c=s("#c23b2e",.6),f=(T,v,m,E,M,A,P=1,I=1,F=1,O=0,V=0)=>{let k=new ne(v,m);return k.position.set(E,M,A),k.scale.set(P,I,F),k.rotation.set(O,0,V),k.castShadow=!1,T.add(k),k},p=new ze(.3,14,10);f(n,new pn(.27,.75,5,14),r,0,.98,0,1,1,1,1.5),f(n,p,r,0,.98,.42,.98,1.22,1.05),f(n,p,o,0,.84,.5,.75,.95,.85),f(n,p,r,0,.93,-.46,.98,1.1,1.1),f(n,new pn(.265,.62,5,14),a,0,1.06,-.04,1.04,1,1,1.5),f(n,new pn(.17,.34,4,12),r,0,1.24,.66,1.05,1,1.15,.72),f(n,new pn(.15,.3,4,12),a,0,1.32,.55,1.1,1,1.1,.72),f(n,new qe(.2,.035,6,16),c,0,1.27,.7,1,1.1,1,-.85);let u=new Oe;u.position.set(0,1.46,.84),n.add(u),f(u,p,r,0,.02,.02,.68,.64,.76),f(u,p,a,0,.09,-.03,.62,.52,.66),f(u,new pn(.085,.2,4,10),a,0,-.06,.29,1.05,1,.95,1.57),f(u,p,l,0,-.03,.45,.17,.14,.14);for(let T of[-1,1])f(u,new rn(.085,.27,8),a,T*.12,.27,-.05,1,1,.55,-.08,-T*.12),f(u,p,l,T*.105,.06,.19,.1,.1,.1),f(u,p,o,T*.12,-.06,.12,.24,.3,.4);let x=new Oe;x.position.set(0,1.02,-.72),n.add(x),f(x,new pn(.085,.5,4,10),a,0,-.22,-.2,1,1,1,.72),f(x,p,r,0,-.4,-.36,.32,.42,.36);let y=[[-1,.4],[1,.4],[-1,-.46],[1,-.46]].map(([T,v])=>{let m=new Oe,E=new Oe;return m.position.set(T*.17,.86,v),f(m,new pn(v>0?.085:.125,.26,4,10),r,0,-.16,0),E.position.set(0,-.4,0),f(E,new pn(.056,.32,4,8),o,0,-.2,0),f(E,p,o,0,-.41,.05,.25,.17,.36),m.add(E),n.add(m),{h:m,b:E,f:T>0==v>0?0:Math.PI,z:v}}),g=new ne(new En(.6,18),new Xe({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.scale.set(.6,1.15,1),e.add(g),g.position.y=.03;let d=eh.getLength(),h=new U,_=new U,b=4.4,S=15,R=19;return t.push(T=>{T+=9;let v=Math.floor(T/R),m=T-v*R,E=(v*(S-.8)+(m<.8?m*m/1.6:m<S-.8?m-.4:m<S?S-1.2+(m-S+.8)-(m-S+.8)**2/1.6:S-.8))*b,M=m<.8?m/.8:m<S-.8?1:m<S?(S-m)/.8:0,A=E%d/d;eh.getPointAt(A,h),eh.getPointAt((A+.003)%1,_),e.position.set(h.x,.13,h.z),e.rotation.y=Math.atan2(_.x-h.x,_.z-h.z);let P=E/1.9*Math.PI*2;for(let O of y){let V=Math.sin(P+O.f);O.h.rotation.x=(O.z<0?.12:0)+V*.6*M,O.b.rotation.x=(O.z<0?-.22:0)+Math.max(0,Math.cos(P+O.f))*.95*M}n.position.y=Math.abs(Math.sin(P))*.07*M,n.rotation.x=0;let I=M?0:Math.sin(Math.min(1,(m-S)/(R-S))*Math.PI),F=v%2;u.rotation.set(M?.04*Math.sin(P*2):F?.75*I:-.12*I,M?0:Math.sin((m-S)*2)*.8*(F?.35:1),0),u.position.y=1.46-(F?.3*I:0),u.position.z=.84+(F?.1*I:0),x.rotation.set(-.35-.25*M,0,Math.sin(T*(M?5:11))*(M?.14:.42))}),e}function U_(){let i=document.getElementById("game");if(!i||i.dataset.g3)return;i.dataset.g3=1;let t=document.createElement("canvas"),e=null;try{e=t.getContext("webgl2",{failIfMajorPerformanceCaveat:!1})}catch{}if(!e)return;e.getExtension("WEBGL_lose_context")?.loseContext();let n=document.createElement("div");n.id="g3-caja",n.innerHTML='<canvas id="g3-c" aria-label="Granja autosuficiente en 3D vista desde un dron"></canvas><div id="g3-carteles"></div><button id="g3-luna"><svg class="so" viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#ffb21c" d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 3h3v3H3zM18 3h3v3h-3zM3 18h3v3H3zM18 18h3v3h-3z"/><path fill="#ffd84a" d="M9 6h6v1h2v2h1v6h-1v2h-2v1H9v-1H7v-2H6V9h1V7h2z"/><path fill="#fff3b0" d="M9 8h3v1H10v2H8V9h1z"/></svg><svg class="lu" viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#f3edcf" d="M9 2h5v1h-2v2h-1v3h-1v4h1v3h2v2h3v1h4v1h-1v1h-2v1h-2v1H9v-1H6v-1H5v-2H4v-2H3V9h1V7h1V5h1V4h3z"/><path fill="#cfc6a0" d="M6 9h2v2H6zM8 15h2v2H8z"/><path fill="#fff" d="M18 4h1v2h2v1h-2v2h-1V7h-2V6h2z"/></svg></button><div id="g3-osd"></div><div id="g3-ayu"><span class="te">Pilota el dron: <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> o pulsa en la granja \xB7 Rueda: zoom</span><span class="ta">Toca la granja para mandar el dron \xB7 Dos dedos: zoom</span></div><div id="g3-pie"><div id="g3-pts"></div><button id="g3-pau">\u275A\u275A Pausa</button><button id="g3-gen">Vista general</button><button id="g3-auto" hidden>\u21BB Vuelo autom\xE1tico</button></div>',i.appendChild(n);let s=document.getElementById("hudDown");s&&n.querySelector("#g3-pie").appendChild(s);try{F_(i)}catch(r){console.warn("Portada 3D no disponible:",r.message),s&&i.appendChild(s),n.remove()}}function F_(i){let t="https://plansurvival.com/",e=["","#3fa7d6","#8fb8e8","#d99a3a","#e0663a","#f2c230","#4fd0c0","#4fbf6b","#e0453a","#c98a5a","#a98be0","#ff7d6b"],n=[[1,1,"Agua y Comida","R\xEDo, estanque, pesca y pozo",-37,1.2,27,"agua-comida/","\u{1F4A7}"],[1,0,"Frutales","20 \xE1rboles, fruta todo el a\xF1o",-33,5,-24,"agua-comida/#agricultura-emergencia","\u{1F34E}"],[1,0,"Animales","Vacas, ovejas y caballo",-41,8,-2,"agua-comida/#animales-granja","\u{1F404}"],[1,0,"Gallinero","9 gallinas, huevos a diario",-27,4,7,"agua-comida/#animales-granja","\u{1F414}"],[1,0,"Huerto","12 bancales elevados",-9,1.6,26,"agua-comida/#agricultura-emergencia","\u{1F955}"],[1,0,"Invernadero","Verdura tambi\xE9n en invierno",9.3,6,25.5,"agua-comida/#agricultura-emergencia","\u{1F345}"],[1,0,"Silo y pajar","Reservas para meses",-24,9,-3.5,"agua-comida/#conservacion-alimentos","\u{1F33E}"],[2,1,"Climatolog\xEDa","Estaci\xF3n del tiempo, fr\xEDo y calor",-10.6,7.5,2,"climatologia/","\u{1F326}\uFE0F"],[3,1,"Herramientas","Taller manual y el\xE9ctrico",25,7.6,-1,"herramientas/","\u{1F527}"],[4,1,"Transporte","Pickup, todoterreno y motos",41,5,-2,"transporte/","\u{1F699}"],[5,1,"Energ\xEDa y Fuego","15 paneles, e\xF3lica y bater\xEDas",27.5,3.4,-25,"energia-fuego/","\u26A1"],[5,0,"Aerogenerador","Luz cuando no hay sol",45.6,15,-33.2,"energia-fuego/#electricidad-baterias","\u{1F300}"],[5,0,"Fuego","Hoguera, le\xF1a y cocina",8.6,3,2.4,"energia-fuego/#fuego","\u{1F525}"],[6,1,"Tecnolog\xEDa","Taller con drones, robots e IA",39.2,6.2,-28,"tecnologia/","\u{1F916}"],[6,0,"Robot","Recorre la finca \xB7 Ir a Tecnolog\xEDa",0,4.2,14,"tecnologia/","\u{1F9BE}"],[6,0,"Antenas","Radio, walkies y red de malla",13.2,14,-33,"tecnologia/#radio-walkies","\u{1F4E1}"],[1,0,"Colmenas","Miel y polinizaci\xF3n",-25,3,-13,"agua-comida/#extras","\u{1F41D}"],[2,0,"Refugio","B\xFAnker con reservas",-12.5,3,-15.5,"climatologia/#refugio","\u{1F6AA}"],[7,0,"Ejercicio","Barra, pesas y esterilla",21.6,3.2,23.7,"salud/#musculacion-mantenimiento","\u{1F4AA}"],[7,1,"Salud","Botiqu\xEDn, plantas e higiene",25,7,30,"salud/","\u{1FA79}"],[7,0,"Plantas medicinales","Con dosis y peligros",25.5,1.4,20,"salud/#naturaleza","\u{1F33F}"],[8,1,"Defensa","Muralla, valla con pinchos y perro",0,5.4,38,"defensa/","\u{1F6E1}\uFE0F"],[9,1,"Construcci\xF3n","Finca, gremios y obra",-4,11.5,-25,"construccion/","\u{1F3E0}"],[10,1,"Otros","Documentos, dinero y mochila",42,4,31,"otros/","\u{1F392}"],[10,0,"Ocio","Cine, m\xFAsica, libros y juegos",-41.6,3.6,33.2,"otros/#ocio","\u{1F3D6}\uFE0F"],[8,0,"Pastor alem\xE1n","Perro guardi\xE1n de la finca",0,2.6,0,"defensa/#defensa-domestica","\u{1F415}"],[8,0,"Drones de vigilancia","Tipos, precios y normas de vuelo",0,18,0,"defensa/#drones-defensa","\u{1F6A8}"],[8,0,"Defensa dom\xE9stica","Muros, vallas, alarmas y c\xE1maras",0,4.4,-38,"defensa/#defensa-domestica","\u{1F9F1}"],[7,0,"Naturaleza","Plantas \xFAtiles y peligros del campo",-58,2,21,"salud/#naturaleza","\u{1F332}"],[11,1,"Sobre m\xED","Qui\xE9n est\xE1 detr\xE1s de esta web",2.2,3.9,-13.1,"contacto/","\u{1F9E2}"]],s=[[-70,17],[-60,22],[-51,24.5],[-44,30],[-37,27],[-26,10],[-33,-2],[-36,-14],[-31,-25],[-20,-29],[-10,-20],[-4,-24],[10,-31],[22,-26],[40,-28],[43,-18],[41,-4],[28,-1],[15,4],[4,2],[-8,2],[-12,16],[-9,26],[3,33],[9,25],[22,20],[26,29],[40,30],[30,36],[14,37],[6,50],[-14,55]],r=[[0,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[6,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[7,"#6d6f9c","#8d88ac",110,290,"#ffb08a",2,70,30,20,"#8f9fd0","#54503a",1.6,1.12,.7],[8.3,"#f3c3a0","#eebfa0",120,310,"#ffc894",4.6,64,42,34,"#c0cef0","#7f7850",1.7,1,.15],[10,"#86c6f0","#afd6ef",150,330,"#fff0d2",4.8,42,62,42,"#cfe2ff","#7c8248",2,1,0],[14,"#7cc0ee","#a9d3ee",150,330,"#fff6e4",5,-10,74,42,"#cfe2ff","#7c8248",2.05,1,0],[17,"#8fc4ea","#b9d5e8",145,325,"#ffeccb",4.9,-48,58,42,"#cbdcf8","#7f8048",1.95,1,0],[18.8,"#f0b98a","#e6ad86",120,310,"#ffc689",5.5,-64,42,42,"#c3d0f4","#857850",1.7,1,.4],[20,"#a0688a","#a27392",110,290,"#ff8f5c",2.8,-74,24,38,"#8f8fcc","#5a4a3c",1.55,1.1,.9],[20.8,"#34386e","#3a4078",120,300,"#a4a8f0",1.9,-60,34,20,"#7a82cc","#4a4c38",2.3,1.36,1],[21.5,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[24,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1]],a={sol:["Despejado",0,0,0,0],nubes:["Nubes",.6,0,0,0],lluvia:["Lluvia",.8,1,0,.25],tormenta:["Tormenta",1,1.35,0,.3],niebla:["Niebla",.7,0,0,1],nieve:["Nieve",.7,0,1,.35]},o=17.7,l=o,c=null,f="sol",p,u,x=[],y,g,d=0,h=9,_=[0,0,0,0],b=()=>{let N=new Date;return N.getHours()+N.getMinutes()/60+N.getSeconds()/3600},S=()=>l??b();function R(){let N=new Date().getMonth()+1,J=N>=11||N<=3,ot=[["sol",38],["nubes",18],["lluvia",16],["tormenta",8],["niebla",J?8:4],["nieve",J?16:0]].filter(Dt=>Dt[0]!==f||Dt[0]==="sol"),yt=Math.random()*ot.reduce((Dt,nt)=>Dt+nt[1],0);for(let[Dt,nt]of ot)if(yt-=nt,yt<=0)return Dt;return"sol"}let T=new ce,v=new ce,m=new ce;function E(N,J){let ot=S()%24,yt=1;for(;r[yt][0]<ot;)yt++;let Dt=r[yt-1],nt=r[yt],ve=(ot-Dt[0])/(nt[0]-Dt[0]),Ut=Yt=>Dt[Yt]+(nt[Yt]-Dt[Yt])*ve,Re=(Yt,Ce)=>Yt.copy(T.set(Dt[Ce])).lerp(v.set(nt[Ce]),ve),W=a[f];for(let Yt=0;Yt<4;Yt++)_[Yt]+=(W[Yt+1]-_[Yt])*(J?1:1-Math.exp(-N*.55));let[Et,_e,we,Xt]=_,$t=Ut(14);m.set("#9aa6b2").multiplyScalar(1-.8*$t),Re(Bt.background,1).lerp(m,Et*.75),Re(Bt.fog.color,2).lerp(m,Math.max(Et*.7,Xt*.9)),Bt.fog.cerca=Ut(3)*(1-Xt*.86),Bt.fog.lejos=Ut(4)*(1-Xt*.58),Re(p.color,5),p.intensity=Ut(6)*(1-Et*.72),p.position.set(Ut(7),Ut(8),Ut(9)),Re(u.color,10).lerp(m,Et*.35),Re(u.groundColor,11),u.intensity=Ut(12)*(1+Et*.12)+d*4.5,Rt.toneMappingExposure=Ut(13),M-=N,(J||M<0)&&(M=5,Rt.shadowMap.needsUpdate=!0);let ke=Math.max($t,Et*.45);if(Y.forEach((Yt,Ce)=>{Yt.visible=ke>.05,Yt.material.opacity=ke*(Ce?.9:.56)*(1-.35*Mi.nieve.value)}),x.forEach(Yt=>{Yt.visible=ke>.03,Yt.intensity=ke*(ot>=20||ot<7?115:70)*(Yt.fu?1.6:1)}),le){let Yt=$t>.6;le.visible=Yt,V.visible=Yt}Mi.moja.value+=((_e>.2?1:0)-Mi.moja.value)*(J?1:1-Math.exp(-N*.12)),Mi.nieve.value+=((we>.2?1:0)-Mi.nieve.value)*(J?.85:1-Math.exp(-N*.06)),f==="tormenta"&&!A&&(h-=N,h<0&&(d=.55,h=9+Math.random()*12)),d*=Math.exp(-N*3.2),d<.01&&(d=0);for(let[Yt,Ce]of[[y,_e],[g,we]])Yt.visible=Ce>.02,Yt.visible&&I(Yt,Ce,N)}let M=0,A=matchMedia("(prefers-reduced-motion:reduce)").matches;function P(){let N=pe?700:1700,J=new Float32Array(N*6);y=new xr(new Ue().setAttribute("position",new Sn(J,3)),new Is({color:"#cfe3f5",transparent:!0,opacity:.5,fog:!1,depthWrite:!1})),y.g=Array.from({length:N},()=>[Math.random(),Math.random(),Math.random(),.8+Math.random()*.5]);let ot=pe?700:1800,yt=new Float32Array(ot*3);g=new Zi(new Ue().setAttribute("position",new Sn(yt,3)),new Pi({color:"#fff",size:.42,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),g.g=Array.from({length:ot},()=>[Math.random(),Math.random(),Math.random(),.7+Math.random()*.6]),y.frustumCulled=g.frustumCulled=!1,Bt.add(y,g)}function I(N,J,ot){let yt=N===y,Dt=N.geometry.attributes.position,nt=Dt.array,ve=74+et*.55,Ut=30+et*.2,Re=Math.min(N.g.length,N.g.length*J);for(let W=0;W<N.g.length;W++){let Et=N.g[W];Et[1]-=ot*(yt?46:3.4)*Et[3]/Ut,Et[1]<0&&(Et[1]+=1,Et[0]=Math.random(),Et[2]=Math.random());let _e=It.x+(Et[0]-.5)*ve+(yt?0:Math.sin(D*1.1+W)*1.1),we=W<Re?Et[1]*Ut:-50,Xt=It.z+(Et[2]-.5)*ve;if(yt){let $t=W*6;nt[$t]=_e,nt[$t+1]=we,nt[$t+2]=Xt,nt[$t+3]=_e+.28,nt[$t+4]=we+1.7,nt[$t+5]=Xt}else nt[W*3]=_e,nt[W*3+1]=we,nt[W*3+2]=Xt}Dt.needsUpdate=!0}let F,O=[],V,k,Q,Y,et=47,ut=()=>w.find(N=>N.rob),It=new U,oe=1600,j=800,Tt=0,Ot=16,qt,Mt,Kt=new ji(-1,1,1,-1,0,1),Ne=new Ps;function Qt(){Mt=new Un({uniforms:{c:{value:null},z:{value:null},r:{value:new ft},n:{value:1},f:{value:700},fn:{value:100},ff:{value:300},ao:{value:1.5}},defines:pe?{}:{FINO:1},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D c,z;uniform vec2 r;uniform float n,f,fn,ff;
float d(vec2 o){float q=texture2D(z,u+o/r).x;return n*f/(f-q*(f-n));}
uniform float ao;
float par(vec2 o,float m){float h=m-(d(o)+d(-o))*.5;return smoothstep(.06,.55,h)*(1.-smoothstep(1.6,4.5,h));}
void main(){vec4 k=texture2D(c,u);float m=d(vec2(0)),oc=0.;
if(m<ff){float R=ao*r.y/m;oc=par(vec2(1.,.1)*R,m)+par(vec2(.1,1.)*R,m)+par(vec2(.72,.7)*R,m)+par(vec2(-.7,.72)*R,m);
#ifdef FINO
oc+=par(vec2(.42,-.18)*R,m)+par(vec2(.18,.42)*R,m)+par(vec2(1.6,.7)*R,m)+par(vec2(-.7,1.6)*R,m);oc*=.5;
#endif
oc*=.25*(1.-smoothstep(fn*.8,ff,m));}
gl_FragColor=vec4(k.rgb*1.1*(1.-.62*oc),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
vec3 q=gl_FragColor.rgb;float l=dot(q,vec3(.3,.59,.11));q=mix(vec3(l),q,1.06);q=mix(q,q*q*(3.-2.*q),.34);q*=mix(vec3(.96,.99,1.05),vec3(1.05,1.,.92),smoothstep(.05,.6,l));
vec2 w=u-.5;q*=1.-dot(w,w)*.3;q+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(q,1.);}`}),Ne.add(new ne(new Nn(2,2),Mt))}let ye=i.querySelector(".hud"),he=N=>document.querySelector(N),st=he("#g3-c"),dt=he("#g3-caja"),_t=he("#g3-carteles"),Rt,pt=new sn(38,1,1,700),Bt,kt,le,de,Ae=[],z="a",Se=1,se=1,pe=!1,xt=new Xn(s.map(([N,J])=>new U(N,0,J)),!1,"centripetal"),Ie=54,te=9,ie=3.2,L=Ie+te+ie,w=n.map(([N,J,ot,yt,Dt,nt,ve,Ut,Re])=>{let W=document.createElement("a");W.className="ct"+(J?" pr":"");{let[_e,we]=Ut.split("/"),Xt=(we||"").replace("#","");W.href=typeof url=="function"?url(_e,Xt||void 0):"./"+Ut,W.dataset.go=_e+(Xt?"/"+Xt:"")}W.style.setProperty("--k",e[N]),W.innerHTML=`<b class="ic">${Re}</b><span><strong><i>${N}</i>${ot}</strong><small>${yt}</small></span>`;let Et=document.createElement("u");return Et.style.setProperty("--k",e[N]),_t.append(Et,W),{e:W,l:Et,a:N,m:J,u:Ut,rob:ot==="Robot",n8:ot==="Pastor alem\xE1n"?1:ot==="Drones de vigilancia"?2:0,din:ot==="Defensa dom\xE9stica"?1:ot==="Naturaleza"?2:0,p:new U(Dt,nt,ve),on:0,ult:-99,w:0,h:0}});function X(N){let J=new Oe,ot=new Fe({color:N?"#d81f1f":"#e8ecef",roughness:.35,emissive:N?"#ff1010":"#000",emissiveIntensity:N?.55:0}),yt=new Fe({color:"#2a3036",roughness:.5}),Dt=new Xe({color:"#dfe8ec",transparent:!0,opacity:.35,depthWrite:!1});N||(Ae=[]);let nt=(W,Et,_e,we,Xt)=>{let $t=new ne(W,Et);return $t.position.set(_e,we,Xt),J.add($t),$t};nt(new ze(.62,20,14),ot,0,0,0).scale.set(1.5,.48,.85),nt(new ze(.4,16,10),yt,.1,.17,0).scale.set(1.5,.5,.8),nt(new ze(.24,14,10),yt,.7,-.3,0),nt(new nn(.11,.11,.16,12),new Fe({color:"#f2b632"}),.9,-.32,0).rotation.z=1.57;for(let W of[-1,1])for(let Et of[-1,1]){let _e=nt(new pn(.09,1.35,4,10),ot,W*.95,.08,Et*.72);_e.rotation.z=Math.PI/2,_e.rotation.order="YXZ",_e.rotation.y=-W*Et*.65,nt(new nn(.16,.19,.36,14),yt,W*1.5,.16,Et*1.15);let we=new ne(new nn(.85,.85,.03,24),Dt);we.position.set(W*1.5,.4,Et*1.15),J.add(we);let Xt=nt(new ze(.8,12,6),yt,W*1.5,.42,Et*1.15);Xt.scale.set(1,.03,.1),Ae.push(Xt)}for(let W of[-1,1]){let Et=nt(new qe(.55,.05,6,16,Math.PI),yt,0,-.2,W*.4);Et.rotation.z=Math.PI}let Re=new ne(new ze(.11),new Xe({color:"#ff2020"}));return Re.position.set(-.88,.05,0),J.add(Re),J.scale.setScalar(.6),J}function ht(){Rt=new ml({canvas:st,antialias:!1,powerPreference:"high-performance"}),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Eo,Rt.shadowMap.autoUpdate=!1,Rt.toneMapping=Hr,Qt(),Bt=new Ps,Bt.background=new ce,Bt.fog=new pr("#fff",100,300);let N=_f(0,pe);Bt.add(N.root),kt=N.anim,Q=N.andador,F=N.can,Y=N.halo,p=new Or("#fff",1),p.castShadow=!0,p.shadow.mapSize.set(pe?2048:4096,pe?2048:4096),p.shadow.radius=3,Object.assign(p.shadow.camera,{left:-68,right:68,top:62,bottom:-62,near:1,far:220}),p.shadow.bias=-6e-4,p.shadow.normalBias=.06,u=new Dr("#fff","#777",1),Bt.add(p,u),N.luz.slice(0,pe?7:15).forEach(([J,ot,yt,Dt])=>{let nt=new Fr(Dt?"#ff7a2a":"#ffb765",0,24,1.7);nt.position.set(J,ot,yt),nt.fu=Dt,x.push(nt),Bt.add(nt)}),de=X(),Bt.add(de,ue),[[27,20,18,.19,0,2,5],[57,45,17,-.13,2.1,0,0],[36,29,21,-.16,4.2,0,0]].forEach(([J,ot,yt,Dt,nt,ve,Ut],Re)=>{let W=X(1);W.scale.setScalar(1.55),Bt.add(W);let Et=yf(Bt,"#ff1a1a","#ffd9d0"),_e=new ne(new En(1.3,16),new Xe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));_e.rotation.x=-Math.PI/2,Bt.add(_e),O.push(W);let we=new U;kt.push(Xt=>{let $t=Xt*Dt+nt,ke=Dt>0?1:-1,Yt=ve+Math.cos($t)*J+Math.sin($t*2.3)*2,Ce=Ut+Math.sin($t)*ot,on=yt+Math.sin(Xt*1.3+Re*2)*.5,$n=-Math.sin($t)*J*ke,Pn=Math.cos($t)*ot*ke,ls=Math.hypot($n,Pn);W.position.set(Yt,on,Ce),W.rotation.set(0,Math.atan2(-Pn,$n),-.09),_e.position.set(Yt+2,.34,Ce-2),_e.visible=Math.abs(Yt)<50&&Math.abs(Ce)<38;let cs=(Xt+Re*3)%9,yl=cs<3?Math.min(1,cs/.3,(3-cs)/.3):0,ra=Math.sin(cs*2.1+Re)*8,Qs=6;we.set(Yt,on-.4,Ce),Et(we,Yt+$n/ls*Qs-Pn/ls*ra,Ce+Pn/ls*Qs+$n/ls*ra,yl)})}),le=new Ur("#dfeaff",420,60,.5,.55,1.6),le.target=new Qe,Bt.add(le,le.target),V=new ne(new rn(6.6,13,28,1,!0),new Xe({color:"#bcd2ff",transparent:!0,opacity:.07,depthWrite:!1,side:2,fog:!1})),V.scale.setScalar(1.9),V.position.y=-12.6,V.renderOrder=5,de.add(V);{let J=new ne(new En(1,18),new Xe({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));J.rotation.x=-Math.PI/2,Bt.add(J),k=J}P(),f=A?"sol":R(),it(),E(0,1)}function it(){Se=dt.clientWidth,se=dt.clientHeight,pe=Se<620;let N=Se>se?Math.min(oe,Se*devicePixelRatio):Math.min(Se*devicePixelRatio,j),J=Math.round(N*se/Se);Rt.setPixelRatio(1),Rt.setSize(N|0,J,!1),qt&&qt.dispose(),qt=new dn(N|0,J,{type:Rn,samples:Tt?0:pe?2:4,depthTexture:new Wn(N|0,J)}),Mt.uniforms.c.value=qt.texture,Mt.uniforms.z.value=qt.depthTexture,Mt.uniforms.r.value.set(N|0,J),pt.aspect=Se/se,pt.updateProjectionMatrix(),w.forEach(ot=>{ot.w=ot.e.offsetWidth,ot.h=ot.e.offsetHeight})}let vt=-.52,mt=new U,tt=new U,K=new U,lt=new U,Ht=N=>N<0?0:N>1?1:N*N*(3-2*N),D=0,G=null,at=0,gt=0,St=0,bt=new Set,Zt=[88,70],ct=new Mn(new U(0,1,0),0),me=new Br,Vt=new ft,Ct=new U,ue=new ne(new qe(1.5,.17,6,24),new Xe({color:"#ffd23f"}));ue.rotation.x=-Math.PI/2;function Ye(){G||(G={p:lt.clone(),d:null}),gt=0,Pt(!1),he("#g3-auto").hidden=!1}function an(){if(!G)return;let N=9e9,J=0;for(let ot=0;ot<=400;ot++){xt.getPointAt(ot/400,K);let yt=Math.hypot(K.x-G.p.x,K.z-G.p.z);yt<N&&(N=yt,J=ot/400)}We=Math.max(2.3,1+J*(Ie-1)),Ct.copy(G.p),G=null,he("#g3-auto").hidden=!0}let Js=N=>Math.hypot(N.x+41.3,N.z-33.6)<4.2,ss=(N,J)=>{let ot=we=>(K.set(Q.position.x,we,Q.position.z).project(pt),[(K.x*.5+.5)*J.width,(-K.y*.5+.5)*J.height]),[yt,Dt]=ot(.2),[nt,ve]=ot(3.5),Ut=N.clientX-J.left,Re=N.clientY-J.top,W=nt-yt,Et=ve-Dt,_e=Math.max(0,Math.min(1,((Ut-yt)*W+(Re-Dt)*Et)/(W*W+Et*Et||1)));return Math.hypot(yt+W*_e-Ut,Dt+Et*_e-Re)<Math.max(N.pointerType==="touch"?24:16,Math.hypot(W,Et)*.3)};st.addEventListener("mousemove",N=>{st.style.cursor=(()=>{let J=dt.getBoundingClientRect();return ss(N,J)?!0:(Vt.set((N.clientX-J.left)/J.width*2-1,1-(N.clientY-J.top)/J.height*2),me.setFromCamera(Vt,pt),!!me.ray.intersectPlane(ct,K)&&Js(K))})()?"pointer":""});function ea(N){let J=dt.getBoundingClientRect();if(N.type==="click"&&ss(N,J)){ut().e.click();return}if(Vt.set((N.clientX-J.left)/J.width*2-1,1-(N.clientY-J.top)/J.height*2),me.setFromCamera(Vt,pt),!!me.ray.intersectPlane(ct,K)){if(N.type==="click"&&Js(K)){w.find(ot=>ot.u==="otros/#ocio").e.click();return}Ye(),G.d=new U(Math.max(-Zt[0],Math.min(Zt[0],K.x)),0,Math.max(-Zt[1],Math.min(Zt[1],K.z)))}}let Jn=1,Si=1,xn=0,$s=.3,Ks=1.7,js=N=>{Jn=Math.max($s,Math.min(Ks,Jn*N))};dt.addEventListener("wheel",N=>{N.ctrlKey||N.deltaY>0&&Jn>=Ks||(N.preventDefault(),js(Math.exp(Math.max(-120,Math.min(120,N.deltaY*(N.deltaMode?30:1)))*.0016)))},{passive:!1});let zi=N=>Math.hypot(N.touches[0].clientX-N.touches[1].clientX,N.touches[0].clientY-N.touches[1].clientY);dt.addEventListener("touchstart",N=>{N.touches.length===2&&(xn=zi(N))},{passive:!0}),dt.addEventListener("touchmove",N=>{if(N.touches.length===2&&xn){N.preventDefault();let J=zi(N);js(xn/J),xn=J}},{passive:!1}),dt.addEventListener("touchend",()=>xn=0),st.addEventListener("click",ea);let rs=!1;st.addEventListener("pointerdown",N=>rs=N.pointerType==="mouse"),addEventListener("pointerup",()=>rs=!1),st.addEventListener("pointermove",N=>rs&&N.buttons&&ea(N));let na=N=>/^(INPUT|TEXTAREA|SELECT)$/.test(N.target.tagName)||N.ctrlKey||N.metaKey||N.altKey;addEventListener("keydown",N=>{let J=N.code;if(na(N)||!/^Key[WASD]$/.test(J))return;let ot=dt.getBoundingClientRect();ot.bottom<120||ot.top>innerHeight-120||(bt.add(J),Ye(),G.d=null,N.preventDefault())}),addEventListener("keyup",N=>bt.delete(N.code)),addEventListener("blur",()=>bt.clear());function Hi(N){if(at+=((G?1:0)-at)*(1-Math.exp(-N*3.2)),!G&&at<.002&&(at=0),!G)return;let J=Math.sin(vt),ot=Math.cos(vt),yt=(bt.has("KeyW")?1:0)-(bt.has("KeyS")?1:0),Dt=(bt.has("KeyD")?1:0)-(bt.has("KeyA")?1:0),nt=-J*yt+ot*Dt,ve=-ot*yt-J*Dt,Ut=0,Re=Math.hypot(nt,ve);if(Re)nt/=Re,ve/=Re,Ut=21;else if(G.d){nt=G.d.x-G.p.x,ve=G.d.z-G.p.z;let Et=Math.hypot(nt,ve);Et<.25?(G.d=null,Ut=0):(nt/=Et,ve/=Et,Ut=Math.min(26,Et*2.2+1.5))}if(G.v=(G.v||0)+(Ut-(G.v||0))*(1-Math.exp(-N*6)),Ut){G.x=nt,G.z=ve,gt=0;let Et=Math.atan2(-ve,nt);St+=Math.atan2(Math.sin(Et-St),Math.cos(Et-St))*(1-Math.exp(-N*7))}else gt+=N;let W=G.v*N;G.d&&(W=Math.min(W,Math.hypot(G.d.x-G.p.x,G.d.z-G.p.z))),G.p.x=Math.max(-Zt[0],Math.min(Zt[0],G.p.x+(G.x||0)*W)),G.p.z=Math.max(-Zt[1],Math.min(Zt[1],G.p.z+(G.z||0)*W)),gt>25&&an()}let We=0,Gi=0,as=!1,ih=null;function os(){let N;We<Ie?N=We<2.2?1-Ht(We/2.2):0:N=Ht((We-Ie)/ie);let J=Math.min(1,Math.max(0,(We-1)/(Ie-1)));xt.getPointAt(J,mt),at&&(N*=1-at,mt.lerp(G?G.p:Ct,at)),lt.copy(mt);let ot=vt+(1-N)*(1-at)*Math.sin(J*9)*.1,yt=Se/se,Dt=yt<.8?1.75:yt<1.25?1.25:1,nt=78*(yt<.8?1.1:1),ve=(innerWidth>900?153:146)*Dt,Ut=Math.min(230,(nt+(ve-nt)*N)*Si),Re=.8+.1*N;mt.multiplyScalar(1-N),mt.z+=N*(pe?2:5),mt.x+=N*0,mt.y=3;let W=ot*(1-N)+vt*N*(yt<.8?.35:1);pt.position.set(mt.x+Math.sin(W)*Math.cos(Re)*Ut,mt.y+Math.sin(Re)*Ut,mt.z+Math.cos(W)*Math.cos(Re)*Ut),pt.lookAt(mt),pt.setViewOffset(Se,se,0,-se*(pe?.02:innerWidth>900?.045-.035*N:.045),Se,se),xt.getPointAt(Math.min(1,J+.012),tt),de.position.set(lt.x,15+Math.sin(D*2)*.3,lt.z),!G&&at<.1&&(St=Math.atan2(-(tt.z-lt.z),tt.x-lt.x)||0),de.rotation.y=St,k.position.set(lt.x+1.5,.32,lt.z-1.5),k.visible=N<.9,ue.visible=!!(G&&G.d),ue.visible&&(ue.position.set(G.d.x,.5,G.d.z),ue.scale.setScalar(1+.15*Math.sin(D*7))),de.rotation.z=-.1,Ae.forEach((Et,_e)=>Et.rotation.y=D*31*(_e%2?1:-1)),de.visible=N<.9,le&&(le.intensity=de.visible?420*(1-.7*Mi.nieve.value):0);{let Et=Math.max(0,Ut-52)*1.05;Mt.uniforms.fn.value=Bt.fog.cerca+Et,Mt.uniforms.ff.value=Bt.fog.lejos+Et,Bt.fog.near=Bt.fog.cerca+Et,Bt.fog.far=Bt.fog.lejos+Et,et=Ut,It.copy(mt)}return le&&(le.position.set(lt.x,16,lt.z),le.target.position.set(lt.x+.01,0,lt.z)),N}let ia=null;function sa(){for(let N of w)if(N.din){let J=!1;if(N.din===1){let ot=Math.max(-50,Math.min(50,lt.x)),yt=Math.max(-38,Math.min(38,lt.z)),Dt=50-Math.abs(ot),nt=38-Math.abs(yt),ve=Dt<nt?Math.sign(ot||1)*50:ot,Ut=Dt<nt?yt:Math.sign(yt||1)*38;J=Math.hypot(lt.x-ve,lt.z-Ut)<4.2,J&&N.p.set(ve,3.9,Ut)}else{let ot=1e9,yt=null;for(let Dt of nh){let nt=(Dt.x-lt.x)**2+(Dt.z-lt.z)**2;nt<ot&&(ot=nt,yt=Dt)}ot<11?(J=!0,N.p.set(yt.x,.6,yt.z)):(Math.abs(lt.x)>57||Math.abs(lt.z)>45)&&(J=!0,N.p.set(lt.x,2.2,lt.z))}N.toca=J}}function C(N){sa();let J=N>.55&&(Se<1300||innerWidth>900);J!==ia&&(ia=J,dt.classList.toggle("vg",J),w.forEach(W=>{W.w=W.e.offsetWidth,W.h=W.e.offsetHeight,W.op=null}));let ot=[];if(N<.55){K.copy(de.position).project(pt);let W=pe?30:42,Et=pe?22:30;ot.push({x:(K.x*.5+.5)*Se-W/2,y:(-K.y*.5+.5)*se-Et/2,w:W,h:Et})}let yt=[{x:0,y:0,w:Se,h:ye.offsetTop+ye.offsetHeight+(pe?14:18)},{x:0,y:se-(pe?128:innerWidth>900?34:62),w:Se,h:80}],Dt=w.map(W=>{let Et=Math.hypot(W.p.x-lt.x,W.p.z-lt.z);K.copy(W.p).project(pt),W.x=(K.x*.5+.5)*Se,W.y=(-K.y*.5+.5)*se;let _e=W.x>6&&W.x<Se-6&&W.y>yt[0].h&&W.y<se-(innerWidth>900?12:50),we;return N>.55?we=W.m&&We>=Ie+W.a*.16+1.3||W.m&&We<2:((W.din?W.toca:Et<(W.m?15:13))&&(W.ult=D),we=_e&&(W.rob||D-W.ult<(G?1.4:3.1)&&D>=W.ult)),W.d=Et,W.ok=we,W}).filter(W=>W.ok).sort((W,Et)=>N>.55?W.y-Et.y:(Et.toca||0)-(W.toca||0)||(Et.rob||0)-(W.rob||0)||Et.m-W.m||W.d-Et.d),nt=W=>ot.some(Et=>W.x<Et.x+Et.w+5&&W.x+W.w+5>Et.x&&W.y<Et.y+Et.h+5&&W.y+W.h+5>Et.y)||W.y<yt[0].h||W.y+W.h>yt[1].y,ve=N>.55?20:pe?3:5,Ut=0;w.forEach(W=>W.vis=0);for(let W of Dt){if(Ut>=ve)break;let Et=(N>.55,1),_e=W.w*Et,we=W.h*Et,Xt=null,$t=N>.55?26:46,ke=[[0,-$t],[0,-$t-34],[-.42,-$t],[.42,-$t],[-.42,-$t-40],[.42,-$t-40],[0,-$t-78],[-.5,$t+we-10],[.5,$t+we-10],[0,$t+we],[.62,8],[-.62,8],[.62,40],[-.62,40],[0,$t+we+40],[-.75,-$t-20],[.75,-$t-20],[-.6,-$t-90],[.6,-$t-90],[0,-$t-130]];W.op!=null&&ke[W.op]&&ke.unshift(ke[W.op]);for(let Pn=0;Pn<ke.length;Pn++){let[ls,cs]=ke[Pn],yl=Math.max(8,Math.min(Se-_e-8,W.x-_e/2+ls*_e)),ra=W.y+cs-we,Qs={x:yl,y:ra,w:_e,h:we};if(!nt(Qs)){Xt=Qs,(Pn||W.op==null)&&(W.op=W.op!=null?Pn?Pn-1:W.op:Pn);break}}if(!Xt){W.op=null;continue}ot.push(Xt),Ut++,W.vis=1,W.rx=W.rx==null||!W.on?Xt.x:W.rx+(Xt.x-W.rx)*.25,W.ry=W.ry==null||!W.on?Xt.y:W.ry+(Xt.y-W.ry)*.25,W.e.style.transform=`translate(${W.rx.toFixed(1)}px,${W.ry.toFixed(1)}px)`;let Yt=W.rx+_e/2,Ce=W.ry+(W.ry+we/2<W.y?we:0),on=W.x-Yt,$n=W.y-Ce;W.l.style.transform=`translate(${Yt}px,${Ce}px) rotate(${Math.atan2($n,on)}rad)`,W.l.style.width=Math.hypot(on,$n)+"px"}w.forEach(W=>{W.vis!==W.on&&(W.on=W.vis,W.e.classList.toggle("on",!!W.vis),W.l.classList.toggle("on",!!W.vis),W.vis||(W.op=null))});let Re=w.filter(W=>W.vis).sort((W,Et)=>W.d-Et.d)[0];document.querySelectorAll("#g3-pts button").forEach((W,Et)=>W.classList.toggle("ya",N>.55?!0:w.some(_e=>_e.a===Et+1&&_e.vis)))}let B=()=>{let N=S();return String(Math.floor(N)%24).padStart(2,0)+":"+String(Math.floor(N%1*60)).padStart(2,0)};function $(){kt.forEach(J=>J(D));{ut().p.set(Q.position.x,3.9,Q.position.z);for(let ot of w)if(ot.n8===1)ot.p.set(F.position.x,2.6,F.position.z);else if(ot.n8===2){let yt=1e9;for(let Dt of O){let nt=(Dt.position.x-lt.x)**2+(Dt.position.z-lt.z)**2;nt<yt&&(yt=nt,ot.p.copy(Dt.position))}}}let N=os();Rt.setRenderTarget(qt),Rt.render(Bt,pt),Rt.setRenderTarget(null),Rt.render(Ne,Kt),C(N),he("#g3-osd").textContent=(N>.55?"":(G?"\u25CF MANUAL":"\u25CF REC")+"  ALT "+(60+Math.sin(D)*2).toFixed(0)+" m  ")+(Jt(S())?"Noche":"D\xEDa")+"  "+a[f][0]}let q=0,Z=!0,At=0;new IntersectionObserver(N=>{Z=N[N.length-1].isIntersecting}).observe(dt);function Gt(N){if(!Z||!dt.isConnected||!Se){Gi=N,dt.isConnected&&!Se&&it(),setTimeout(()=>requestAnimationFrame(Gt),250);return}Ot+=(Math.min(200,N-Gi)-Ot)*.05,D>3&&Tt<2&&Ot>38&&!window.__manual&&(Tt++,oe=Tt>1?760:1120,j=Tt>1?430:600,Ot=20,it());let J=Math.min(.05,(N-Gi)/1e3);Gi=N,Si+=(Jn-Si)*(1-Math.exp(-J*9)),document.hidden||E(J),!as&&!document.hidden&&(D+=J,Hi(J),G||(We+=J),We>L+1.5&&(We=0,c||(f=R()),w.forEach(ot=>ot.ult=-99))),window.__manual||$(),q||(q=1,i.classList.add("listo")),requestAnimationFrame(Gt)}function wt(N){an();let J=w.find(Dt=>Dt.a===N&&Dt.m),ot=9e9,yt=0;for(let Dt=0;Dt<=400;Dt++){xt.getPointAt(Dt/400,K);let nt=Math.hypot(K.x-J.p.x,K.z-J.p.z);nt<ot&&(ot=nt,yt=Dt/400)}We=Math.max(2.3,1+yt*(Ie-1)-.6),w.forEach(Dt=>Dt.ult=-99),Pt(!1)}let Pt=N=>{as=N,he("#g3-pau").textContent=N?"\u25B6 Seguir":"\u275A\u275A Pausa"};for(let N=1;N<=11;N++){let J=document.createElement("button");J.textContent=N,J.title=w.find(ot=>ot.a===N&&ot.m).e.querySelector("strong").textContent.replace(/^\d+/,""),J.setAttribute("aria-label","Volar a "+J.title),J.style.setProperty("--k",e[N]),J.onclick=()=>wt(N),he("#g3-pts").append(J)}he("#g3-pau").onclick=()=>Pt(!as),he("#g3-auto").onclick=an,he("#g3-gen").onclick=()=>{an(),We=Ie+ie+.1,Jn=1,Pt(!1)};let Jt=N=>N>=20||N<7.5,jt=he("#g3-luna"),Te=null,Wt=()=>{let N=Jt(S());N!==Te&&(Te=N,jt.classList.toggle("n",N),jt.title=N?"Es de noche: pulsa para ver la granja de d\xEDa":"Es de d\xEDa: pulsa para ver la granja de noche",jt.setAttribute("aria-label",jt.title))};jt.onclick=()=>{l=!Jt(S())?22:o,E(0,1),Wt()},Wt(),setInterval(Wt,2e4),pe=innerWidth<620,ht(),addEventListener("resize",it),document.fonts?.ready.then(it),matchMedia("(prefers-reduced-motion:reduce)").matches&&(We=Ie+ie+3,Pt(!0)),window.__ir=N=>{window.__manual=1,w.forEach(J=>{J.ult=-99,J.on=0,J.rx=null,J.op=null,J.e.classList.remove("on"),J.l.classList.remove("on")}),at=0,G=null;for(let J=Math.max(0,N-3);J<N;J+=.1)We=D=J,os(),pt.updateMatrixWorld(),C(os());We=D=N,$()},window.__v=(N,J)=>{window.__manual=1,G={p:new U(N,0,J),d:null},at=1,We=D=20,w.forEach(ot=>{ot.ult=-99}),$(),$()},window.__r=N=>{window.__manual=1,We=D=N,kt.forEach(J=>J(D)),G={p:new U(Q.position.x,0,Q.position.z),d:null},at=1,$(),$()},window.__z=N=>{Jn=Si=N},window.__zz=()=>[Jn,Si],window.__c=(N,J)=>{l=N,f=c=J,E(0,1);for(let ot=0;ot<30;ot++)E(.05)},window.__i=()=>{let N=[];return Bt.traverse(J=>J.geometry&&N.push((J.geometry.index||J.geometry.attributes.position).count/3)),Math.round(N.reduce((J,ot)=>J+ot)/1e3)+" mil tri\xE1ngulos"},window.__p=()=>[G&&[G.p.x,G.p.z],at,D,We],window.__todo=()=>{let N=new Set;window.__manual=1;for(let J=2.3;J<Ie;J+=.1){We=D=J;let ot=os();pt.updateMatrixWorld(),C(ot),w.forEach(yt=>yt.vis&&N.add(yt))}return w.filter(J=>!N.has(J)).map(J=>J.e.textContent)},requestAnimationFrame(Gt),window.__perro=(N=20)=>{window.__manual=1,We=D=N,kt.forEach(J=>J(D)),G={p:new U(F.position.x+3,0,F.position.z),d:null},at=1,$(),$()},window.__rojo=(N=20,J=0)=>{window.__manual=1,We=D=N,kt.forEach(ot=>ot(D)),G={p:new U(O[J].position.x+5,0,O[J].position.z+2),d:null},at=1,$(),$()}}var Mf=()=>setTimeout(U_,60);document.readyState==="complete"?Mf():addEventListener("load",Mf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
