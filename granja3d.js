(()=>{var Kh=0,_c=1,jh=2;var es=1,Qh=2,Vs=3,Ui=0,xn=1,oi=2,ns=0,Ws=1,Xs=2,xc=3,vc=4,tu=5;var is=100,eu=101,nu=102,iu=103,su=104,ru=200,au=201,ou=202,lu=203,yc=204,Mc=205,cu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,_u=214,Wa=0,Xa=1,qa=2,Rs=3,Ya=4,Za=5,Ja=6,$a=7,Co=0,xu=1,vu=2,li=0,Sc=1,bc=2,Ec=3,Yr=4,Tc=5,wc=6,Ac=7;var Rc=300,Mi=301,Fi=302,Zr=303,Jr=304,Ka=1e3,ei=1001,ja=1002,Je=1003,Po=1004;var Cc=1005;var pn=1006,yu=1007;var ss=1008;var yn=1009,Pc=1010,Ic=1011,qs=1012,Io=1013,$n=1014,Hn=1015,In=1016,Lo=1017,Do=1018,rs=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,Kn=1023,ii=1026,ci=1027,Fc=1028,No=1029,Oi=1030,Uo=1031;var Fo=1033,$r=33776,Kr=33777,jr=33778,Qr=33779,Oo=35840,Bo=35841,zo=35842,Ho=35843,Go=36196,ko=37492,Vo=37496,Wo=37488,Xo=37489,ta=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,$o=37811,Ko=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,ea=36285,fl=36286;var gr=2300,Qa=2301,ka=2302,nc=2303,ic=2400,sc=2401,rc=2402;var Mu=3200;var na=0,Su=1,Si="",Qe="srgb",_r="srgb-linear",xr="linear",De="srgb";var Va=7680;var bu=519,Eu=512,Tu=513,wu=514,Oc=515,Au=516,Ru=517,Bc=518,zc=519,Cu=35044;var Hc="300 es",Un=2e3,Cs=2001;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=vr("canvas");return i.style.display="block",i}var uh={},Ps=null;function Gc(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function Iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Iu(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Iu(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in uh||(uh[t]=!0,ae(...i))}function Lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Du={[Wa]:Wa,[qa]:Ja,[Ya]:Ya,[Rs]:Za,[Xa]:Xa,[Ja]:qa,[$a]:$a,[Za]:Rs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,yr=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Nf(i,t){return(i%t+t)%t}function Cl(i,t,e){return(1-e)*i+e*t}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ff(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],f=r[a+0],_=r[a+1],v=r[a+2],m=r[a+3];if(p!==m||l!==f||c!==_||u!==v){let d=l*f+c*_+u*v+p*m;d<0&&(f=-f,_=-_,v=-v,m=-m,d=-d);let h=1-o;if(d<.9995){let g=Math.acos(d),S=Math.sin(g);h=Math.sin(h*g)/S,o=Math.sin(o*g)/S,l=l*h+f*o,c=c*h+_*o,u=u*h+v*o,p=p*h+m*o}else{l=l*h+f*o,c=c*h+_*o,u=u*h+v*o,p=p*h+m*o;let g=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=g,c*=g,u*=g,p*=g}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],f=r[a+1],_=r[a+2],v=r[a+3];return t[e]=o*v+u*p+l*_-c*f,t[e+1]=l*v+u*f+c*p-o*_,t[e+2]=c*v+u*_+o*f-l*p,t[e+3]=u*v-o*p-l*f-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),f=l(n/2),_=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*p+c*_*v,this._y=c*_*p-f*u*v,this._z=c*u*v+f*_*p,this._w=c*u*p-f*_*v;break;case"YXZ":this._x=f*u*p+c*_*v,this._y=c*_*p-f*u*v,this._z=c*u*v-f*_*p,this._w=c*u*p+f*_*v;break;case"ZXY":this._x=f*u*p-c*_*v,this._y=c*_*p+f*u*v,this._z=c*u*v+f*_*p,this._w=c*u*p-f*_*v;break;case"ZYX":this._x=f*u*p-c*_*v,this._y=c*_*p+f*u*v,this._z=c*u*v-f*_*p,this._w=c*u*p+f*_*v;break;case"YZX":this._x=f*u*p+c*_*v,this._y=c*_*p+f*u*v,this._z=c*u*v-f*_*p,this._w=c*u*p-f*_*v;break;case"XZY":this._x=f*u*p-c*_*v,this._y=c*_*p-f*u*v,this._z=c*u*v+f*_*p,this._w=c*u*p+f*_*v;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],f=n+o+p;if(f>0){let _=.5/Math.sqrt(f+1);this._w=.25/_,this._x=(u-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(n>o&&n>p){let _=2*Math.sqrt(1+n-o-p);this._w=(u-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>p){let _=2*Math.sqrt(1+o-n-p);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+p-n-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new U,fh=new wn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],f=n[2],_=n[5],v=n[8],m=s[0],d=s[3],h=s[6],g=s[1],S=s[4],M=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*m+o*g+l*A,r[3]=a*d+o*S+l*E,r[6]=a*h+o*M+l*x,r[1]=c*m+u*g+p*A,r[4]=c*d+u*S+p*E,r[7]=c*h+u*M+p*x,r[2]=f*m+_*g+v*A,r[5]=f*d+_*S+v*E,r[8]=f*h+_*M+v*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,f=o*l-u*r,_=c*r-a*l,v=e*p+n*f+s*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=p*m,t[1]=(s*c-u*n)*m,t[2]=(o*n-s*a)*m,t[3]=f*m,t[4]=(u*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=_*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new ce,dh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:De,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Pe=Of();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=vr("canvas")),ps.width=t.width,ps.height=t.height;let s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bf=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var zf=0,Dl=new U,mn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=pn,a=ss,o=Kn,l=yn,c=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ys(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ka:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ka:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Rc;mn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],_=l[5],v=l[9],m=l[2],d=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-m)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+m)<.1&&Math.abs(v+d)<.1&&Math.abs(c+_+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(_+1)/2,A=(h+1)/2,E=(u+f)/4,x=(p+m)/4,b=(v+d)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,e),this}let g=Math.sqrt((d-v)*(d-v)+(p-m)*(p-m)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(d-v)/g,this.y=(p-m)/g,this.z=(f-u)/g,this.w=Math.acos((c+_+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _e=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,p,f,_,v,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,f,_,v,m,d)}set(t,e,n,s,r,a,o,l,c,u,p,f,_,v,m,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=p,h[14]=f,h[3]=_,h[7]=v,h[11]=m,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*u,_=a*p,v=o*u,m=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=_+v*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=v+_*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,_=l*p,v=c*u,m=c*p;e[0]=f+m*o,e[4]=v*o-_,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=_*o-v,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,_=l*p,v=c*u,m=c*p;e[0]=f-m*o,e[4]=-a*p,e[8]=v+_*o,e[1]=_+v*o,e[5]=a*u,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,_=a*p,v=o*u,m=o*p;e[0]=l*u,e[4]=v*c-_,e[8]=f*c+m,e[1]=l*p,e[5]=m*c+f,e[9]=_*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,_=a*c,v=o*l,m=o*c;e[0]=l*u,e[4]=m-f*p,e[8]=v*p+_,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=_*p+v,e[10]=f-m*p}else if(t.order==="XZY"){let f=a*l,_=a*c,v=o*l,m=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=f*p+m,e[5]=a*u,e[9]=_*p-v,e[2]=v*p-_,e[6]=o*u,e[10]=m*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Gf)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ei.crossVectors(n,bn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ei.crossVectors(n,bn)),Ei.normalize(),ua.crossVectors(bn,Ei),s[0]=Ei.x,s[4]=ua.x,s[8]=bn.x,s[1]=Ei.y,s[5]=ua.y,s[9]=bn.y,s[2]=Ei.z,s[6]=ua.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],f=n[9],_=n[13],v=n[2],m=n[6],d=n[10],h=n[14],g=n[3],S=n[7],M=n[11],A=n[15],E=s[0],x=s[4],b=s[8],L=s[12],y=s[1],P=s[5],R=s[9],T=s[13],I=s[2],N=s[6],H=s[10],F=s[14],q=s[3],W=s[7],Q=s[11],st=s[15];return r[0]=a*E+o*y+l*I+c*q,r[4]=a*x+o*P+l*N+c*W,r[8]=a*b+o*R+l*H+c*Q,r[12]=a*L+o*T+l*F+c*st,r[1]=u*E+p*y+f*I+_*q,r[5]=u*x+p*P+f*N+_*W,r[9]=u*b+p*R+f*H+_*Q,r[13]=u*L+p*T+f*F+_*st,r[2]=v*E+m*y+d*I+h*q,r[6]=v*x+m*P+d*N+h*W,r[10]=v*b+m*R+d*H+h*Q,r[14]=v*L+m*T+d*F+h*st,r[3]=g*E+S*y+M*I+A*q,r[7]=g*x+S*P+M*N+A*W,r[11]=g*b+S*R+M*H+A*Q,r[15]=g*L+S*T+M*F+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],_=t[14],v=t[3],m=t[7],d=t[11],h=t[15],g=l*_-c*f,S=o*_-c*p,M=o*f-l*p,A=a*_-c*u,E=a*f-l*u,x=a*p-o*u;return e*(m*g-d*S+h*M)-n*(v*g-d*A+h*E)+s*(v*S-m*A+h*x)-r*(v*M-m*E+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],_=t[11],v=t[12],m=t[13],d=t[14],h=t[15],g=e*o-n*a,S=e*l-s*a,M=e*c-r*a,A=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=u*m-p*v,L=u*d-f*v,y=u*h-_*v,P=p*d-f*m,R=p*h-_*m,T=f*h-_*d,I=g*T-S*R+M*P+A*y-E*L+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(o*T-l*R+c*P)*N,t[1]=(s*R-n*T-r*P)*N,t[2]=(m*x-d*E+h*A)*N,t[3]=(f*E-p*x-_*A)*N,t[4]=(l*y-a*T-c*L)*N,t[5]=(e*T-s*y+r*L)*N,t[6]=(d*M-v*x-h*S)*N,t[7]=(u*x-f*M+_*S)*N,t[8]=(a*R-o*y+c*b)*N,t[9]=(n*y-e*R-r*b)*N,t[10]=(v*E-m*M+h*g)*N,t[11]=(p*M-u*E-_*g)*N,t[12]=(o*L-a*P-l*b)*N,t[13]=(e*P-n*L+s*b)*N,t[14]=(m*S-v*A-d*g)*N,t[15]=(u*A-p*S+f*g)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,f=r*c,_=r*u,v=r*p,m=a*u,d=a*p,h=o*p,g=l*c,S=l*u,M=l*p,A=n.x,E=n.y,x=n.z;return s[0]=(1-(m+h))*A,s[1]=(_+M)*A,s[2]=(v-S)*A,s[3]=0,s[4]=(_-M)*E,s[5]=(1-(f+h))*E,s[6]=(d+g)*E,s[7]=0,s[8]=(v+S)*x,s[9]=(d-g)*x,s[10]=(1-(f+m))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,u=1/o,p=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=p,Vn.elements[9]*=p,Vn.elements[10]*=p,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),_=(n+s)/(n-s),v,m;if(l)v=r/(a-r),m=a*r/(a-r);else if(o===Un)v=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Cs)v=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),_=-(n+s)/(n-s),v,m;if(l)v=1/(a-r),m=a/(a-r);else if(o===Un)v=-2/(a-r),m=-(a+r)/(a-r);else if(o===Cs)v=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new U,Vn=new _e,Hf=new U(0,0,0),Gf=new U(1,1,1),Ei=new U,ua=new U,bn=new U,mh=new _e,gh=new wn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,_),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,_h=new U,gs=new wn,pi=new _e,fa=new U,lr=new U,Vf=new U,Wf=new wn,xh=new U(1,0,0),vh=new U(0,1,0),yh=new U(0,0,1),Mh={type:"added"},Xf={type:"removed"},_s={type:"childadded",child:null},Nl={type:"childremoved",child:null},Ul=!0,Fl=!0,tn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new On,n=new wn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ce}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ul,this.matrixWorldAutoUpdate=Fl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(lr,fa,this.up):pi.lookAt(fa,lr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(pi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),_s.child=t,this.dispatchEvent(_s),_s.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xf),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),f=a(t.skeletons),_=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),_.length>0&&(n.animations=_),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ul=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl=t}};tn.DEFAULT_UP=new U(0,1,0);var ze=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let d=e.getJointPose(m,n),h=this._getHandJoint(c,m);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),_=.02,v=.005;c.inputState.pinching&&f>_+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=_-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Nf(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ol(a,r,t+1/3),this.g=Ol(a,r,t),this.b=Ol(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Pe.workingToColorSpace(un.copy(this),t),Math.round(Te(un.r*255,0,255))*65536+Math.round(Te(un.g*255,0,255))*256+Math.round(Te(un.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Qe){Pe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Wi),Wn.s===0&&(Wn.h=Wi.h),Wi.s===0&&(Wi.h=Wn.h);let n=Cl(Wn.h,Wi.h,e),s=Cl(Wn.s,Wi.s,e),r=Cl(Wn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ie;ie.NAMES=Nu;var Sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new U,mi=new U,Bl=new U,gi=new U,xs=new U,vs=new U,Sh=new U,zl=new U,Hl=new U,Gl=new U,kl=new He,Vl=new He,Wl=new He,br=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Bl.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Bl),c=mi.dot(mi),u=mi.dot(Bl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,_=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-_-v,v,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return kl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),kl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),vs.subVectors(r,n),zl.subVectors(t,n);let l=xs.dot(zl),c=vs.dot(zl);if(l<=0&&c<=0)return e.copy(n);Hl.subVectors(t,s);let u=xs.dot(Hl),p=vs.dot(Hl);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(xs,a);Gl.subVectors(t,r);let _=xs.dot(Gl),v=vs.dot(Gl);if(v>=0&&_<=v)return e.copy(r);let m=_*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(vs,o);let d=u*v-_*p;if(d<=0&&p-u>=0&&_-v>=0)return Sh.subVectors(r,s),o=(p-u)/(p-u+(_-v)),e.copy(s).addScaledVector(Sh,o);let h=1/(d+m+f);return a=m*h,o=f*h,e.copy(n).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),pa.subVectors(this.max,cr),ys.subVectors(t.a,cr),Ms.subVectors(t.b,cr),Ss.subVectors(t.c,cr),!Xl(Yf,ys,Ms,Ss,pa)))return!1;Ti.subVectors(Ms,ys),wi.subVectors(Ss,Ms),Xi.subVectors(ys,Ss);let e=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return Xl(e,ys,Ms,Ss,pa)?(ma.crossVectors(Ti,wi),e=[ma.x,ma.y,ma.z],Xl(e,ys,Ms,Ss,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,da=new Ri,ys=new U,Ms=new U,Ss=new U,Ti=new U,wi=new U,Xi=new U,cr=new U,pa=new U,ma=new U,qi=new U,Yf=[1,0,0,0,1,0,0,0,1];function Xl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var je=new U,ga=new dt,Zf=0,dn=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.array)}};var Er=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jf=new Ri,hr=new U,ql=new U,Ci=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(ql)),this.expandByPoint(hr.copy(t.center).sub(ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$f=0,Nn=new _e,Yl=new tn,bs=new U,En=new Ri,ur=new Ri,Qn=new U,_a=new U,xa=new U,Fe=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?Tr:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,En.min),xa.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(_a),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(_a.addVectors(En.min,ur.min),xa.addVectors(En.max,ur.max),En.expandByPoint(_a),En.expandByPoint(xa)):(En.expandByPoint(ur.min),En.expandByPoint(ur.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qn.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),Qn.add(bs)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let u=new U,p=new U,f=new U,_=new dt,v=new dt,m=new dt,d=new U,h=new U;function g(L,y,P){c[L]=c[y]=c[P]=1,u.fromBufferAttribute(n,L),p.fromBufferAttribute(n,y),f.fromBufferAttribute(n,P),_.fromBufferAttribute(r,L),v.fromBufferAttribute(r,y),m.fromBufferAttribute(r,P),p.sub(u),f.sub(u),v.sub(_),m.sub(_);let R=1/(v.x*m.y-m.x*v.y);isFinite(R)&&(d.copy(p).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(R),h.copy(f).multiplyScalar(v.x).addScaledVector(p,-m.x).multiplyScalar(R),o[L].add(d),o[y].add(d),o[P].add(d),l[L].add(h),l[y].add(h),l[P].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,y=S.length;L<y;++L){let P=S[L],R=P.start,T=P.count;for(let I=R,N=Math.min(t.count,R+T);I<N;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new U,A=new U,E=new U,x=new U;function b(L){E.fromBufferAttribute(s,L),x.copy(E);let y=o[L];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,y);let R=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,y=n.count;L<y;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,_=n.count;f<_;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,p=new U;if(t)for(let f=0,_=t.count;f<_;f+=3){let v=t.getX(f+0),m=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,d),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,_=e.count;f<_;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),_=0,v=0;for(let m=0,d=l.length;m<d;m++){o.isInterleavedBufferAttribute?_=l[m]*o.data.stride+o.offset:_=l[m]*u;for(let h=0;h<u;h++)f[v++]=c[_++]}return new dn(f,u,p)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],_=t(f,n);l.push(_)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let _=c[p];u.push(_.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,_=p.length;f<_;f++)u.push(p[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new U,Kf=new U,jf=new ce,Tn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zl.subVectors(n,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jf.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qf=0,Yn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ws,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new U,Jl=new U,va=new U,ya=new U,Ji=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jl.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),u=Math.abs(1-a*a),p,f,_,v;if(u>0)if(p=a*l-o,f=a*o-l,v=r*u,p>=0)if(f>=-v)if(f<=v){let m=1/u;p*=m,f*=m,_=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),_=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),_=-p*p+f*(f+2*l)+c;else f<=-v?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+c):f<=v?(p=0,f=Math.min(Math.max(-r,-l),r),_=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),_=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),_=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Jl).addScaledVector(va,f),_}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,f=t.y-a.y,_=t.z-a.z,v=e.x-a.x,m=e.y-a.y,d=e.z-a.z,h=n.x-a.x,g=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(u),x,b,L,y,P,R,T,I,N,H,F,q;if(M>=A&&M>=E?(L=l,R=p,N=v,q=h,l>=0?(x=c,b=u,y=f,P=_,T=m,I=d,H=g,F=S):(x=u,b=c,y=_,P=f,T=d,I=m,H=S,F=g)):A>=E?(L=c,R=f,N=m,q=g,c>=0?(x=u,b=l,y=_,P=p,T=d,I=v,H=S,F=h):(x=l,b=u,y=p,P=_,T=v,I=d,H=h,F=S)):(L=u,R=_,N=d,q=S,u>=0?(x=l,b=c,y=p,P=f,T=v,I=m,H=h,F=g):(x=c,b=l,y=f,P=p,T=m,I=v,H=g,F=h)),L===0)return null;let W=x/L,Q=b/L,st=1/L,ut=y-W*R,Gt=P-Q*R,et=T-W*N,vt=I-Q*N,Dt=H-W*q,Yt=F-Q*q,Et=Dt*vt-Yt*et,$t=ut*Yt-Gt*Dt,Ne=et*Gt-vt*ut;if(s){if(Et<0||$t<0||Ne<0)return null}else if((Et<0||$t<0||Ne<0)&&(Et>0||$t>0||Ne>0))return null;let Qt=Et+$t+Ne;if(Qt===0)return null;let ye=st*(Et*R+$t*N+Ne*q);return(Qt>0?ye<0:ye>0)?null:this.at(ye/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bh=new _e,Yi=new Ji,Ma=new Ci,Eh=new U,Sa=new U,ba=new U,Ea=new U,Th=new U,wh=new U,Ah=new U,Ta=new dt,wa=new dt,Aa=new dt,$l=new He,Ra=new He,Rh=new U,Ca=new U,ee=class extends tn{constructor(t=new Fe,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ra.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&($l.fromBufferAttribute(a[c],e),o?Ra.addScaledVector($l,p):Ra.addScaledVector($l.sub(n),p))}n.add(Ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Ma.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ma,Eh)===null||Yi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,m=f.length;v<m;v++){let d=f[v],h=a[d.materialIndex],g=Math.max(d.start,_.start),S=Math.min(o.count,Math.min(d.start+d.count,_.start+_.count));for(let M=g,A=S;M<A;M+=3){let E=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Pa(this,h,t,n,c,u,p,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let v=Math.max(0,_.start),m=Math.min(o.count,_.start+_.count);for(let d=v,h=m;d<h;d+=3){let g=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=Pa(this,a,t,n,c,u,p,g,S,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,m=f.length;v<m;v++){let d=f[v],h=a[d.materialIndex],g=Math.max(d.start,_.start),S=Math.min(l.count,Math.min(d.start+d.count,_.start+_.count));for(let M=g,A=S;M<A;M+=3){let E=M,x=M+1,b=M+2;s=Pa(this,h,t,n,c,u,p,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let v=Math.max(0,_.start),m=Math.min(l.count,_.start+_.count);for(let d=v,h=m;d<h;d+=3){let g=d,S=d+1,M=d+2;s=Pa(this,a,t,n,c,u,p,g,S,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function td(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Pa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Sa),i.getVertexAttribute("position",l,ba),i.getVertexAttribute("position",c,Ea);let u=td(i,t,e,n,Sa,ba,Ea,Rh);if(u){let p=new U;br.getBarycoord(Rh,Sa,ba,Ea,p),s&&(i.getVertexAttribute("uv",o,Ta),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Aa),u.uv=new dt().addScaledVector(Ta,p.x).addScaledVector(wa,p.y).addScaledVector(Aa,p.z)),r&&(i.getVertexAttribute("uv1",o,Ta),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Aa),u.uv1=new dt().addScaledVector(Ta,p.x).addScaledVector(wa,p.y).addScaledVector(Aa,p.z)),a&&(i.getVertexAttribute("normal",o,Th),i.getVertexAttribute("normal",l,wh),i.getVertexAttribute("normal",c,Ah),u.normal=new U().addScaledVector(Th,p.x).addScaledVector(wh,p.y).addScaledVector(Ah,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};br.getNormal(Sa,ba,Ea,f.normal),u.face=f,u.barycoord=p}return u}var io=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,u=Je,p,f){super(null,a,o,l,c,u,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=new Ci,ed=new dt(.5,.5),Ia=new U,Pi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],f=r[6],_=r[7],v=r[8],m=r[9],d=r[10],h=r[11],g=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,_-u,h-v,A-g).normalize(),s[1].setComponents(c+a,_+u,h+v,A+g).normalize(),s[2].setComponents(c+o,_+p,h+m,A+S).normalize(),s[3].setComponents(c-o,_-p,h-m,A-S).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,_-f,h-d,A-M).normalize();else if(s[4].setComponents(c-l,_-f,h-d,A-M).normalize(),e===Un)s[5].setComponents(c+l,_+f,h+d,A+M).normalize();else if(e===Cs)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=ed.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new _e,so=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Us=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ro=new U,ao=new U,Ph=new _e,fr=new Ji,La=new Ci,Kl=new U,Ih=new U,oo=class extends tn{constructor(t=new Fe,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ro.fromBufferAttribute(e,s-1),ao.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ro.distanceTo(ao);t.setAttribute("lineDistance",new le(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Ph.copy(s).invert(),fr.copy(t.ray).applyMatrix4(Ph);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let _=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let m=_,d=v-1;m<d;m+=c){let h=u.getX(m),g=u.getX(m+1),S=Da(this,t,fr,l,h,g,m);S&&e.push(S)}if(this.isLineLoop){let m=u.getX(v-1),d=u.getX(_),h=Da(this,t,fr,l,m,d,v-1);h&&e.push(h)}}else{let _=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let m=_,d=v-1;m<d;m+=c){let h=Da(this,t,fr,l,m,m+1,m);h&&e.push(h)}if(this.isLineLoop){let m=Da(this,t,fr,l,v-1,_,v-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),ao.fromBufferAttribute(o,r),e.distanceSqToSegment(ro,ao,Kl,Ih)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kl);if(!(c<t.near||c>t.far))return{distance:c,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lh=new U,Dh=new U,wr=class extends oo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lh.fromBufferAttribute(e,s),Dh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lh.distanceTo(Dh);t.setAttribute("lineDistance",new le(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ii=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nh=new _e,ac=new Ji,Na=new Ci,Ua=new U,$i=class extends tn{constructor(t=new Fe,e=new Ii){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Nh.copy(s).invert(),ac.copy(t.ray).applyMatrix4(Nh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let v=f,m=_;v<m;v++){let d=c.getX(v);Ua.fromBufferAttribute(p,d),Uh(Ua,d,l,s,t,e,this)}}else{let f=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=f,m=_;v<m;v++)Ua.fromBufferAttribute(p,v),Uh(Ua,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uh(i,t,e,n,s,r,a){let o=ac.distanceSqToPoint(i);if(o<e){let l=new U;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ar=class extends mn{constructor(t=[],e=Mi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends mn{constructor(t,e,n=$n,s,r,a,o=Je,l=Je,c,u=ii,p=1){if(u!==ii&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Zn{constructor(t,e=$n,n=Mi,s,r,a=Je,o=Je,l,c=ii){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],f=0,_=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2));function v(m,d,h,g,S,M,A,E,x,b,L){let y=M/x,P=A/b,R=M/2,T=A/2,I=E/2,N=x+1,H=b+1,F=0,q=0,W=new U;for(let Q=0;Q<H;Q++){let st=Q*P-T;for(let ut=0;ut<N;ut++){let Gt=ut*y-R;W[m]=Gt*g,W[d]=st*S,W[h]=I,c.push(W.x,W.y,W.z),W[m]=0,W[d]=0,W[h]=E>0?1:-1,u.push(W.x,W.y,W.z),p.push(ut/x),p.push(1-Q/b),F+=1}}for(let Q=0;Q<b;Q++)for(let st=0;st<x;st++){let ut=f+st+N*Q,Gt=f+st+N*(Q+1),et=f+(st+1)+N*(Q+1),vt=f+(st+1)+N*Q;l.push(ut,Gt,vt),l.push(Gt,et,vt),q+=6}o.addGroup(_,q,L),_+=q,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_n=class i extends Fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,p=Math.PI/2*t,f=e,_=2*p+f,v=n*2+r,m=s+1,d=new U,h=new U;for(let g=0;g<=v;g++){let S=0,M=0,A=0,E=0;if(g<=n){let L=g/n,y=L*Math.PI/2;M=-u-t*Math.cos(y),A=t*Math.sin(y),E=-t*Math.cos(y),S=L*p}else if(g<=n+r){let L=(g-n)/r;M=-u+L*e,A=t,E=0,S=p+L*f}else{let L=(g-n-r)/n,y=L*Math.PI/2;M=u+t*Math.sin(y),A=t*Math.cos(y),E=t*Math.sin(y),S=p+f+L*p}let x=Math.max(0,Math.min(1,S/_)),b=0;g===0?b=-.5/s:g===v&&(b=.5/s);for(let L=0;L<=s;L++){let y=L/s,P=y*Math.PI*2,R=Math.sin(P),T=Math.cos(P);h.x=-A*T,h.y=M,h.z=A*R,o.push(h.x,h.y,h.z),d.set(-A*T,E,A*R),d.normalize(),l.push(d.x,d.y,d.z),c.push(y+b,x)}if(g>0){let L=(g-1)*m;for(let y=0;y<s;y++){let P=L+y,R=L+y+1,T=g*m+y,I=g*m+y+1;a.push(P,R,T),a.push(R,I,T)}}}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},An=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let _=n+p/e*s;c.x=t*Math.cos(_),c.y=t*Math.sin(_),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],f=[],_=[],v=0,m=[],d=n/2,h=0;g(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(_,2));function g(){let M=new U,A=new U,E=0,x=(e-t)/n;for(let b=0;b<=r;b++){let L=[],y=b/r,P=y*(e-t)+t;for(let R=0;R<=s;R++){let T=R/s,I=T*l+o,N=Math.sin(I),H=Math.cos(I);A.x=P*N,A.y=-y*n+d,A.z=P*H,p.push(A.x,A.y,A.z),M.set(N,x,H).normalize(),f.push(M.x,M.y,M.z),_.push(T,1-y),L.push(v++)}m.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let y=m[L][b],P=m[L+1][b],R=m[L+1][b+1],T=m[L][b+1];(t>0||L!==0)&&(u.push(y,P,T),E+=3),(e>0||L!==r-1)&&(u.push(P,R,T),E+=3)}c.addGroup(h,E,0),h+=E}function S(M){let A=v,E=new dt,x=new U,b=0,L=M===!0?t:e,y=M===!0?1:-1;for(let R=1;R<=s;R++)p.push(0,d*y,0),f.push(0,y,0),_.push(.5,.5),v++;let P=v;for(let R=0;R<=s;R++){let I=R/s*l+o,N=Math.cos(I),H=Math.sin(I);x.x=L*H,x.y=d*y,x.z=L*N,p.push(x.x,x.y,x.z),f.push(0,y,0),E.x=N*.5+.5,E.y=H*.5*y+.5,_.push(E.x,E.y),v++}for(let R=0;R<s;R++){let T=A+R,I=P+R;M===!0?u.push(I,I+1,T):u.push(I+1,I,T),b+=3}c.addGroup(h,b,M===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ln=class i extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let S=new U,M=new U,A=new U;for(let E=0;E<e.length;E+=3)_(e[E+0],S),_(e[E+1],M),_(e[E+2],A),l(S,M,A,g)}function l(g,S,M,A){let E=A+1,x=[];for(let b=0;b<=E;b++){x[b]=[];let L=g.clone().lerp(M,b/E),y=S.clone().lerp(M,b/E),P=E-b;for(let R=0;R<=P;R++)R===0&&b===E?x[b][R]=L:x[b][R]=L.clone().lerp(y,R/P)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){let y=Math.floor(L/2);L%2===0?(f(x[b][y+1]),f(x[b+1][y]),f(x[b][y])):(f(x[b][y+1]),f(x[b+1][y+1]),f(x[b+1][y]))}}function c(g){let S=new U;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(g),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let g=new U;for(let S=0;S<r.length;S+=3){g.x=r[S+0],g.y=r[S+1],g.z=r[S+2];let M=d(g)/2/Math.PI+.5,A=h(g)/Math.PI+.5;a.push(M,1-A)}v(),p()}function p(){for(let g=0;g<a.length;g+=6){let S=a[g+0],M=a[g+2],A=a[g+4],E=Math.max(S,M,A),x=Math.min(S,M,A);E>.9&&x<.1&&(S<.2&&(a[g+0]+=1),M<.2&&(a[g+2]+=1),A<.2&&(a[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function _(g,S){let M=g*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function v(){let g=new U,S=new U,M=new U,A=new U,E=new dt,x=new dt,b=new dt;for(let L=0,y=0;L<r.length;L+=9,y+=6){g.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(a[y+0],a[y+1]),x.set(a[y+2],a[y+3]),b.set(a[y+4],a[y+5]),A.copy(g).add(S).add(M).divideScalar(3);let P=d(A);m(E,y+0,g,P),m(x,y+2,S,P),m(b,y+4,M,P)}}function m(g,S,M,A){A<0&&g.x===1&&(a[S]=g.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function d(g){return Math.atan2(g.z,-g.x)}function h(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,_=(a-u)/f;return(s+_)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new _e;for(let _=0;_<=t;_++){let v=_/t;s[_]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let _=1;_<=t;_++){if(r[_]=r[_-1].clone(),a[_]=a[_-1].clone(),o.crossVectors(s[_-1],s[_]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Te(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(l.makeRotationAxis(o,v))}a[_].crossVectors(s[_],r[_])}if(e===!0){let _=Math.acos(Te(r[0].dot(r[t]),-1,1));_/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(_=-_);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],_*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,_=c-this.aY;l=f*u-_*p+this.aX,c=f*p+_*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},co=class extends Fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,_=(o-a)/u-(l-a)/(u+p)+(l-o)/p;f*=u,_*=u,s(a,o,f,_)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Fh=new U,Oh=new U,jl=new Vc,Ql=new Vc,tc=new Vc,Jn=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Oh.subVectors(s[0],s[1]).add(s[0]),c=Oh);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fh),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(p),_),m=Math.pow(p.distanceToSquared(f),_),d=Math.pow(f.distanceToSquared(u),_);m<1e-4&&(m=1),v<1e-4&&(v=m),d<1e-4&&(d=m),jl.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,v,m,d),Ql.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,v,m,d),tc.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,v,m,d)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),Ql.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),tc.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return n.set(jl.calc(l),Ql.calc(l),tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function nd(i,t){let e=1-i;return e*e*t}function id(i,t){return 2*(1-i)*i*t}function sd(i,t){return i*i*t}function pr(i,t,e,n){return nd(i,t)+id(i,e)+sd(i,n)}function rd(i,t){let e=1-i;return e*e*e*t}function ad(i,t){let e=1-i;return 3*e*e*i*t}function od(i,t){return 3*(1-i)*i*i*t}function ld(i,t){return i*i*i*t}function mr(i,t,e,n,s){return rd(i,t)+ad(i,e)+od(i,n)+ld(i,s)}var Pr=class extends Rn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Rn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y),mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends Rn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Rn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Rn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Rn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y),pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Bh(o,l.x,c.x,u.x,p.x),Bh(o,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:Jn,CubicBezierCurve:Pr,CubicBezierCurve3:ho,EllipseCurve:Fs,LineCurve:Ir,LineCurve3:uo,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:fo,SplineCurve:Dr}),po=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Nr=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ir(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Lr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Pr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Dr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Fs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class extends Nr{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Nr().fromJSON(s))}return this}};function cd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,p=l;for(let f=e;f<s;f+=e){let _=i[f],v=i[f+1];_<o&&(o=_),v<l&&(l=v),_>u&&(u=_),v>p&&(p=v)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function Uu(i,t,e,n,s){let r;if(s===Td(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=zh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zh(a/n|0,i[a],i[a+1],r);return r&&Os(r,r.next)&&(Or(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Os(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,a){if(!i)return;!a&&r&&vd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ud(i,n,s,r):hd(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fd(Ki(i),t),Ur(i,t,e,n,s,r,2)):a===2&&dd(i,t,e,n,s,r):Ur(Ki(i),t,e,n,s,r,1);break}}}function hd(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),_=Math.max(o,l,c),v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=p&&v.y<=_&&dr(s,o,r,l,a,c,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ud(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,p=r.y,f=a.y,_=Math.min(o,l,c),v=Math.min(u,p,f),m=Math.max(o,l,c),d=Math.max(u,p,f),h=lc(_,v,t,e,n),g=lc(m,d,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=h&&M&&M.z<=g;){if(S.x>=_&&S.x<=m&&S.y>=v&&S.y<=d&&S!==s&&S!==a&&dr(o,u,l,p,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=_&&M.x<=m&&M.y>=v&&M.y<=d&&M!==s&&M!==a&&dr(o,u,l,p,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=h;){if(S.x>=_&&S.x<=m&&S.y>=v&&S.y<=d&&S!==s&&S!==a&&dr(o,u,l,p,c,f,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=g;){if(M.x>=_&&M.x<=m&&M.y>=v&&M.y<=d&&M!==s&&M!==a&&dr(o,u,l,p,c,f,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Os(n,s)&&Ou(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function dd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sd(a,o)){let l=Bu(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Ur(a,t,e,n,s,r,0),Ur(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Uu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Md(c))}s.sort(md);for(let r=0;r<s.length;r++)e=gd(s[r],e);return e}function md(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gd(i,t){let e=_d(i,t);if(!e)return t;let n=Bu(e,i);return Ki(n,n.next),Ki(e,e.next)}function _d(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Os(i,e))return e;do{if(Os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&xd(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function xd(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function vd(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yd(s)}function yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Md(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function dr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fu(i,t,e,n,s,r,a,o)}function Sd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bd(i,t)&&(Fr(i,t)&&Fr(t,i)&&Ed(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Os(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Os(i,t){return i.x===t.x&&i.y===t.y}function Ou(i,t,e,n){let s=Oa(Ze(i,t,e)),r=Oa(Ze(i,t,n)),a=Oa(Ze(e,n,i)),o=Oa(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||a===0&&Fa(e,i,n)||o===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bu(i,t){let e=cc(i.i,i.x,i.y),n=cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){let s=cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Td(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hc=class{static triangulate(t,e,n=2){return cd(t,e,n)}},ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hh(t),Gh(n,t);let a=t.length;e.forEach(Hh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Gh(n,e[l]);let o=hc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yi=class i extends Fe{constructor(t=new Cn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:_-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:wd,S,M=!1,A,E,x,b;if(h){S=h.getSpacedPoints(u),M=!0,f=!1;let at=h.isCatmullRomCurve3?h.closed:!1;A=h.computeFrenetFrames(u,at),E=new U,x=new U,b=new U}f||(d=0,_=0,v=0,m=0);let L=o.extractPoints(c),y=L.shape,P=L.holes;!ni.isClockWise(y)&&(y=y.reverse());for(let at=0,pt=P.length;at<pt;at++){let yt=P[at];ni.isClockWise(yt)&&(P[at]=yt.reverse())}function T(at){let yt=10000000000000001e-36,Tt=at[0];for(let mt=1;mt<=at.length;mt++){let Ot=mt%at.length,Wt=at[Ot],oe=Wt.x-Tt.x,pe=Wt.y-Tt.y,Ce=oe*oe+pe*pe,G=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ee=yt*G*G;if(Ce<=Ee){at.splice(Ot,1),mt--;continue}Tt=Wt}}T(y),P.forEach(T);let I=P.length,N=y;for(let at=0;at<I;at++){let pt=P[at];y=y.concat(pt)}function H(at,pt,yt){return pt||re("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(pt,yt)}let F=y.length;function q(at,pt,yt){let Tt,mt,Ot,Wt=at.x-pt.x,oe=at.y-pt.y,pe=yt.x-at.x,Ce=yt.y-at.y,G=Wt*Wt+oe*oe,Ee=Wt*Ce-oe*pe;if(Math.abs(Ee)>Number.EPSILON){let se=Math.sqrt(G),me=Math.sqrt(pe*pe+Ce*Ce),Mt=pt.x-oe/se,Ie=pt.y+Wt/se,te=yt.x-Ce/me,ne=yt.y+pe/me,D=((te-Mt)*Ce-(ne-Ie)*pe)/(Wt*Ce-oe*pe);Tt=Mt+Wt*D-at.x,mt=Ie+oe*D-at.y;let w=Tt*Tt+mt*mt;if(w<=2)return new dt(Tt,mt);Ot=Math.sqrt(w/2)}else{let se=!1;Wt>Number.EPSILON?pe>Number.EPSILON&&(se=!0):Wt<-Number.EPSILON?pe<-Number.EPSILON&&(se=!0):Math.sign(oe)===Math.sign(Ce)&&(se=!0),se?(Tt=-oe,mt=Wt,Ot=Math.sqrt(G)):(Tt=Wt,mt=oe,Ot=Math.sqrt(G/2))}return new dt(Tt/Ot,mt/Ot)}let W=[];for(let at=0,pt=N.length,yt=pt-1,Tt=at+1;at<pt;at++,yt++,Tt++)yt===pt&&(yt=0),Tt===pt&&(Tt=0),W[at]=q(N[at],N[yt],N[Tt]);let Q=[],st,ut=W.concat();for(let at=0,pt=I;at<pt;at++){let yt=P[at];st=[];for(let Tt=0,mt=yt.length,Ot=mt-1,Wt=Tt+1;Tt<mt;Tt++,Ot++,Wt++)Ot===mt&&(Ot=0),Wt===mt&&(Wt=0),st[Tt]=q(yt[Tt],yt[Ot],yt[Wt]);Q.push(st),ut=ut.concat(st)}let Gt;if(d===0)Gt=ni.triangulateShape(N,P);else{let at=[],pt=[];for(let yt=0;yt<d;yt++){let Tt=yt/d,mt=_*Math.cos(Tt*Math.PI/2),Ot=v*Math.sin(Tt*Math.PI/2)+m;for(let Wt=0,oe=N.length;Wt<oe;Wt++){let pe=H(N[Wt],W[Wt],Ot);$t(pe.x,pe.y,-mt),Tt===0&&at.push(pe)}for(let Wt=0,oe=I;Wt<oe;Wt++){let pe=P[Wt];st=Q[Wt];let Ce=[];for(let G=0,Ee=pe.length;G<Ee;G++){let se=H(pe[G],st[G],Ot);$t(se.x,se.y,-mt),Tt===0&&Ce.push(se)}Tt===0&&pt.push(Ce)}}Gt=ni.triangulateShape(at,pt)}let et=Gt.length,vt=v+m;for(let at=0;at<F;at++){let pt=f?H(y[at],ut[at],vt):y[at];M?(x.copy(A.normals[0]).multiplyScalar(pt.x),E.copy(A.binormals[0]).multiplyScalar(pt.y),b.copy(S[0]).add(x).add(E),$t(b.x,b.y,b.z)):$t(pt.x,pt.y,0)}for(let at=1;at<=u;at++)for(let pt=0;pt<F;pt++){let yt=f?H(y[pt],ut[pt],vt):y[pt];M?(x.copy(A.normals[at]).multiplyScalar(yt.x),E.copy(A.binormals[at]).multiplyScalar(yt.y),b.copy(S[at]).add(x).add(E),$t(b.x,b.y,b.z)):$t(yt.x,yt.y,p/u*at)}for(let at=d-1;at>=0;at--){let pt=at/d,yt=_*Math.cos(pt*Math.PI/2),Tt=v*Math.sin(pt*Math.PI/2)+m;for(let mt=0,Ot=N.length;mt<Ot;mt++){let Wt=H(N[mt],W[mt],Tt);$t(Wt.x,Wt.y,p+yt)}for(let mt=0,Ot=P.length;mt<Ot;mt++){let Wt=P[mt];st=Q[mt];for(let oe=0,pe=Wt.length;oe<pe;oe++){let Ce=H(Wt[oe],st[oe],Tt);M?$t(Ce.x,Ce.y+S[u-1].y,S[u-1].x+yt):$t(Ce.x,Ce.y,p+yt)}}}Dt(),Yt();function Dt(){let at=s.length/3;if(f){let pt=0,yt=F*pt;for(let Tt=0;Tt<et;Tt++){let mt=Gt[Tt];Ne(mt[2]+yt,mt[1]+yt,mt[0]+yt)}pt=u+d*2,yt=F*pt;for(let Tt=0;Tt<et;Tt++){let mt=Gt[Tt];Ne(mt[0]+yt,mt[1]+yt,mt[2]+yt)}}else{for(let pt=0;pt<et;pt++){let yt=Gt[pt];Ne(yt[2],yt[1],yt[0])}for(let pt=0;pt<et;pt++){let yt=Gt[pt];Ne(yt[0]+F*u,yt[1]+F*u,yt[2]+F*u)}}n.addGroup(at,s.length/3-at,0)}function Yt(){let at=s.length/3,pt=0;Et(N,pt),pt+=N.length;for(let yt=0,Tt=P.length;yt<Tt;yt++){let mt=P[yt];Et(mt,pt),pt+=mt.length}n.addGroup(at,s.length/3-at,1)}function Et(at,pt){let yt=at.length;for(;--yt>=0;){let Tt=yt,mt=yt-1;mt<0&&(mt=at.length-1);for(let Ot=0,Wt=u+d*2;Ot<Wt;Ot++){let oe=F*Ot,pe=F*(Ot+1),Ce=pt+Tt+oe,G=pt+mt+oe,Ee=pt+mt+pe,se=pt+Tt+pe;Qt(Ce,G,Ee,se)}}}function $t(at,pt,yt){l.push(at),l.push(pt),l.push(yt)}function Ne(at,pt,yt){ye(at),ye(pt),ye(yt);let Tt=s.length/3,mt=g.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);he(mt[0]),he(mt[1]),he(mt[2])}function Qt(at,pt,yt,Tt){ye(at),ye(pt),ye(Tt),ye(pt),ye(yt),ye(Tt);let mt=s.length/3,Ot=g.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);he(Ot[0]),he(Ot[1]),he(Ot[3]),he(Ot[1]),he(Ot[2]),he(Ot[3])}function ye(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function he(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ad(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,t.options)}},wd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],p=t[n*3+2],f=t[s*3],_=t[s*3+1],v=t[s*3+2],m=t[r*3],d=t[r*3+1],h=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-p),new dt(f,1-v),new dt(m,1-h)]:[new dt(o,1-l),new dt(u,1-p),new dt(_,1-v),new dt(d,1-h)]}};function Ad(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bs=class i extends lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ji=class i extends Fe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,p=new U,f=new dt,_=new U,v=new U,m=new U,d=0,h=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:d=t[g+1].x-t[g].x,h=t[g+1].y-t[g].y,_.x=h*1,_.y=-d,_.z=h*0,m.copy(_),_.normalize(),l.push(_.x,_.y,_.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:d=t[g+1].x-t[g].x,h=t[g+1].y-t[g].y,_.x=h*1,_.y=-d,_.z=h*0,v.copy(_),_.x+=m.x,_.y+=m.y,_.z+=m.z,_.normalize(),l.push(_.x,_.y,_.z),m.copy(v)}for(let g=0;g<=e;g++){let S=n+g*u*s,M=Math.sin(S),A=Math.cos(S);for(let E=0;E<=t.length-1;E++){p.x=t[E].x*M,p.y=t[E].y,p.z=t[E].x*A,a.push(p.x,p.y,p.z),f.x=g/e,f.y=E/(t.length-1),o.push(f.x,f.y);let x=l[3*E+0]*M,b=l[3*E+1],L=l[3*E+0]*A;c.push(x,b,L)}}for(let g=0;g<e;g++)for(let S=0;S<t.length-1;S++){let M=S+g*t.length,A=M,E=M+t.length,x=M+t.length+1,b=M+1;r.push(A,E,b),r.push(x,b,E)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,f=e/l,_=[],v=[],m=[],d=[];for(let h=0;h<u;h++){let g=h*f-a;for(let S=0;S<c;S++){let M=S*p-r;v.push(M,-g,0),m.push(0,0,1),d.push(S/o),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<o;g++){let S=g+c*h,M=g+c*(h+1),A=g+1+c*(h+1),E=g+1+c*h;_.push(S,M,E),_.push(M,A,E)}this.setIndex(_),this.setAttribute("position",new le(v,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zs=class i extends Fe{constructor(t=new Cn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(a,2));function c(u){let p=s.length/3,f=u.extractPoints(e),_=f.shape,v=f.holes;ni.isClockWise(_)===!1&&(_=_.reverse());for(let d=0,h=v.length;d<h;d++){let g=v[d];ni.isClockWise(g)===!0&&(v[d]=g.reverse())}let m=ni.triangulateShape(_,v);for(let d=0,h=v.length;d<h;d++){let g=v[d];_=_.concat(g)}for(let d=0,h=_.length;d<h;d++){let g=_[d];s.push(g.x,g.y,0),r.push(0,0,1),a.push(g.x,g.y)}for(let d=0,h=m.length;d<h;d++){let g=m[d],S=g[0]+p,M=g[1]+p,A=g[2]+p;n.push(S,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Rd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ge=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new U,f=new U,_=[],v=[],m=[],d=[];for(let h=0;h<=n;h++){let g=[],S=h/n,M=a+S*o,A=t*Math.cos(M),E=Math.sqrt(t*t-A*A),x=0;h===0&&a===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let L=b/e,y=s+L*r;p.x=-E*Math.cos(y),p.y=A,p.z=E*Math.sin(y),v.push(p.x,p.y,p.z),f.copy(p).normalize(),m.push(f.x,f.y,f.z),d.push(L+x,1-S),g.push(c++)}u.push(g)}for(let h=0;h<n;h++)for(let g=0;g<e;g++){let S=u[h][g+1],M=u[h][g],A=u[h+1][g],E=u[h+1][g+1];(h!==0||a>0)&&_.push(S,M,E),(h!==n-1||l<Math.PI)&&_.push(M,A,E)}this.setIndex(_),this.setAttribute("position",new le(v,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ye=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],p=[],f=new U,_=new U,v=new U;for(let m=0;m<=n;m++){let d=a+m/n*o;for(let h=0;h<=s;h++){let g=h/s*r;_.x=(t+e*Math.cos(d))*Math.cos(g),_.y=(t+e*Math.cos(d))*Math.sin(g),_.z=e*Math.sin(d),c.push(_.x,_.y,_.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),v.subVectors(_,f).normalize(),u.push(v.x,v.y,v.z),p.push(h/s),p.push(m/n)}}for(let m=1;m<=n;m++)for(let d=1;d<=s;d++){let h=(s+1)*m+d-1,g=(s+1)*(m-1)+d-1,S=(s+1)*(m-1)+d,M=(s+1)*m+d;l.push(h,g,M),l.push(g,S,M)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kh(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var zu={clone:as,merge:fn},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hs=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Br=class extends Hs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zr=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,l=2*n-e;break;case rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,_=this._weightNext,v=(n-e)/(s-e),m=v*v,d=m*v,h=-f*d+2*f*m-f*v,g=(1+f)*d+(-1.5-2*f)*m+(-.5+f)*v+1,S=(-1-_)*d+(1.5+_)*m+.5*v,M=_*d-_*m;for(let A=0;A!==o;++A)r[A]=h*a[u+A]+g*a[c+A]+S*a[l+A]+M*a[p+A];return r}},vo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*u;return r}},yo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(n-e)/(s-e),m=1-v;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*v;return r}let f=o*2,_=t-1;for(let v=0;v!==o;++v){let m=a[c+v],d=a[l+v],h=_*f+v*2,g=p[h],S=p[h+1],M=t*f+v*2,A=u[M],E=u[M+1],x=Dd(n,e,g,A,s);r[v]=Hu(x,m,S,E,d)}return r}};function Hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ld(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ld(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,_=p+n;for(let v=0;v!==n;++v){let m=e[p+v];if(m!==e[f+v]||m!==e[_+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let _=0;_!==n;++_)e[f+_]=e[p+_]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Qa;var Di=class extends Pn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="number";var Eo=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hr=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=gr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let _=c[p],v=c[p+1];if(_.global&&(_.lastIndex=0),_.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gu=new wo,Ao=class{constructor(t){this.manager=t!==void 0?t:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends Qi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ec=new _e,Xh=new U,qh=new U,Gs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new U,Ha=new wn,ti=new U,kr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new U,Yh=new dt,Zh=new dt,on=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,Zh),e.subVectors(Zh,Yh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},uc=class extends Gs{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=yr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Vr=class extends Qi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new uc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},fc=class extends Gs{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Qi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ts=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Gs{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Qi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,ws=1,ks=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ts,ws,t,e);s.layers=this.layers,this.add(s);let r=new on(Ts,ws,t,e);r.layers=this.layers,this.add(r);let a=new on(Ts,ws,t,e);a.layers=this.layers,this.add(a);let o=new on(Ts,ws,t,e);o.layers=this.layers,this.add(o);let l=new on(Ts,ws,t,e);l.layers=this.layers,this.add(l);let c=new on(Ts,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,f,_),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ro=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",Nd=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",Ud="[^"+Xc.replace("\\.","")+"]",Fd=/((?:WC+[\/:])*)/.source.replace("WC",qc),Od=/(WCOD+)?/.source.replace("WCOD",Ud),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Hd=new RegExp("^"+Fd+Od+Bd+zd+"$"),Gd=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],pc=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nd,"")}static parseTrackName(t){let e=Hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(e.objectIndex)||Ga.includes(s)||Ga.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=pc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Jh=new _e,qr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(t,e=!0,n=[]){return mc(t,this,n,e),n.sort($h),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mc(t[s],this,n,e);return n.sort($h),n}};function $h(i,t){return i.distance-t.distance}function mc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mc(r[a],t,e,!0)}}var gc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Yc(i,t,e,n){let s=kd(n);switch(e){case Nc:return i*t;case Fc:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Uc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Ho:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case ko:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case ta:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kd(i){switch(i){case yn:case Pc:return{byteLength:1,components:1};case qs:case Ic:case In:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case $n:case Io:case Hn:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(l,c){let u=l.array,p=l.usage,f=u.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,u,p),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let p=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,p);else{f.sort(s);let _=0;for(let v=1;v<f.length;v++){let m=f[_],d=f[v];d.start<=m.start+m.count+1?m.count=Math.max(m.count,d.start+d.count-m.start):(++_,f[_]=d)}f.length=_+1;for(let v=0,m=f.length;v<m;v++){let d=f[v];i.bufferSubData(u,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,Vp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,_0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:$d,aomap_fragment:Kd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:Sp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ep,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:wp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Gp,lights_physical_pars_fragment:kp,lights_fragment_begin:Vp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:$p,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:_m,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:bm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:km,worldpos_vertex:Vm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Jm,depth_vert:$m,depth_frag:Km,distance_vert:jm,distance_frag:Qm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:c0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:_0,points_vert:x0,points_frag:v0,shadow_vert:y0,shadow_frag:M0,sprite_vert:S0,sprite_frag:b0},ra=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ns});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=pn),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ks(1,10,null),this._boxMesh=new ee(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new ra(i,{minFilter:ss,generateMipmaps:t,type:In,colorSpace:_r,depthBuffer:e})}function Js(i,t,e){return new zn({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:xn,blending:ns,depthTest:!1,depthWrite:!1})}function ku(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E0=256,Wu=256,T0=512,$c=class{constructor(t){this._cubeMapGenerator=new gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),E0),o=Math.min(2*a,Wu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=pn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w0());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),Wu),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w0(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ui={basic:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:fn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:fn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ie(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:fn([Ut.points,Ut.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:fn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:fn([Ut.common,Ut.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:fn([Ut.sprite,Ut.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:fn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:fn([Ut.lights,Ut.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var pl={r:0,b:0,g:0},A0=new _e,uf=new ce;uf.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,u=null,p=0,f=null,_=new WeakMap,v=null;function m(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Mi||x===Fi||x===Zr||x===Jr)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(A):E=t.get(E)}return E}function d(A){let E=A.background,x=_.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},_.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==b){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new $c(i)),x.renderTarget=v.fromTexture(E,b,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function h(A){let E=!1,x=m(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,E){let x=m(E);x&&x.isCubeTexture?(c===void 0&&(c=new ee(new ai(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:as(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uf),c.material.toneMapped=Pe.getTransfer(x.colorSpace)!==De,(u!==x||p!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ee(new Bn(2,2),new zn({name:"BackgroundMaterial",uniforms:as(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,E){A.getRGB(pl,Wc(i)),e.buffers.color.setClear(pl.r,pl.g,pl.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:h,addToRenderList:g,dispose:M}}function C0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,R,T,I,N){let H=!1,F=p(P,I,T,R);r!==F&&(r=F,c(r.object)),H=_(P,I,T,N),H&&v(P,I,T,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(P,R,T,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function p(P,R,T,I){let N=I.wireframe===!0,H=n[R.id];H===void 0&&(H={},n[R.id]=H);let F=P.isInstancedMesh===!0?P.id:0,q=H[F];q===void 0&&(q={},H[F]=q);let W=q[T.id];W===void 0&&(W={},q[T.id]=W);let Q=W[N];return Q===void 0&&(Q=f(l()),W[N]=Q),Q}function f(P){let R=[],T=[],I=[];for(let N=0;N<e;N++)R[N]=0,T[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:T,attributeDivisors:I,object:P,attributes:{},index:null}}function _(P,R,T,I){let N=r.attributes,H=R.attributes,F=0,q=T.getAttributes();for(let W in q)if(q[W].location>=0){let st=N[W],ut=H[W];if(ut===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function v(P,R,T,I){let N={},H=R.attributes,F=0,q=T.getAttributes();for(let W in q)if(q[W].location>=0){let st=H[W];st===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),N[W]=ut,F++}r.attributes=N,r.attributesNum=F,r.index=I}function m(){let P=r.newAttributes;for(let R=0,T=P.length;R<T;R++)P[R]=0}function d(P){h(P,0)}function h(P,R){let T=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;T[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),N[P]!==R&&(i.vertexAttribDivisor(P,R),N[P]=R)}function g(){let P=r.newAttributes,R=r.enabledAttributes;for(let T=0,I=R.length;T<I;T++)R[T]!==P[T]&&(i.disableVertexAttribArray(T),R[T]=0)}function S(P,R,T,I,N,H,F){F===!0?i.vertexAttribIPointer(P,R,T,N,H):i.vertexAttribPointer(P,R,T,I,N,H)}function M(P,R,T,I){m();let N=I.attributes,H=T.getAttributes(),F=R.defaultAttributeValues;for(let q in H){let W=H[q];if(W.location>=0){let Q=N[q];if(Q===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let st=Q.normalized,ut=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let et=Gt.buffer,vt=Gt.type,Dt=Gt.bytesPerElement,Yt=vt===i.INT||vt===i.UNSIGNED_INT||Q.gpuType===Io;if(Q.isInterleavedBufferAttribute){let Et=Q.data,$t=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ne=Q.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Qt=0;Qt<W.locationSize;Qt++)h(W.location+Qt,Et.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Qt=0;Qt<W.locationSize;Qt++)d(W.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Qt=0;Qt<W.locationSize;Qt++)S(W.location+Qt,ut/W.locationSize,vt,st,$t*Dt,(Ne+ut/W.locationSize*Qt)*Dt,Yt)}else{if(Q.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)h(W.location+Et,Q.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Et=0;Et<W.locationSize;Et++)d(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Et=0;Et<W.locationSize;Et++)S(W.location+Et,ut/W.locationSize,vt,st,ut*Dt,ut/W.locationSize*Et*Dt,Yt)}}else if(F!==void 0){let st=F[q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}g()}function A(){L();for(let P in n){let R=n[P];for(let T in R){let I=R[T];for(let N in I){let H=I[N];for(let F in H)u(H[F].object),delete H[F];delete I[N]}}delete n[P]}}function E(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let T in R){let I=R[T];for(let N in I){let H=I[N];for(let F in H)u(H[F].object),delete H[F];delete I[N]}}delete n[P.id]}function x(P){for(let R in n){let T=n[R];for(let I in T){let N=T[I];if(N[P.id]===void 0)continue;let H=N[P.id];for(let F in H)u(H[F].object),delete H[F];delete N[P.id]}}}function b(P){for(let R in n){let T=n[R],I=P.isInstancedMesh===!0?P.id:0,N=T[I];if(N!==void 0){for(let H in N){let F=N[H];for(let q in F)u(F[q].object),delete F[q];delete N[H]}delete T[I],Object.keys(T).length===0&&delete n[R]}}}function L(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:d,disableUnusedAttributes:g}}function P0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let _=0;_<u;_++)f+=c[_];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Hn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function L0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let _=p.length!==0||f||n!==0||s;return s=f,n=p.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,_){let v=p.clippingPlanes,m=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!s||v===null||v.length===0||r&&!d)r?u(null):c();else{let g=r?0:n,S=g*4,M=h.clippingState||null;l.value=M,M=u(v,f,S,_);for(let A=0;A!==S;++A)M[A]=e[A];h.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,f,_,v){let m=p!==null?p.length:0,d=null;if(m!==0){if(d=l.value,v!==!0||d===null){let h=_+m*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(d===null||d.length<h)&&(d=new Float32Array(h));for(let S=0,M=_;S!==m;++S,M+=4)a.copy(p[S]).applyMatrix4(g,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,d}}var Xu=256,D0=3,N0=20,ff=256,df=16,U0=3,F0=new U,O0=new ie,xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=F0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,_=l.autoClearDepth,v=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(O0));let d=new ks(n,s,u);return d.position.copy(o),d.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=_,l.autoClearStencil=v,t.background=m,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xu,dl(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Fi?this._setSize(t.image.length===0?Xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B0(),this._integrationMaterial=z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/df);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B0(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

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
	`)}function z0(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`)}function H0(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N0}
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
	`)}function G0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,_=!1){return f==null?null:_?a(f):r(f)}function r(f){if(f&&f.isTexture){let _=f.mapping;if(_===Zr||_===Jr)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let m=new ra(v.height);return m.fromEquirectangularTexture(i,f),t.set(f,m),f.addEventListener("dispose",c),o(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let _=f.mapping,v=_===Zr||_===Jr,m=_===Mi||_===Fi;if(v||m){let d=e.get(f),h=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new xl(i)),d=v?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let g=f.image;return v&&g&&g.height>0||m&&g&&l(g)?(n===null&&(n=new xl(i)),d=v?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,_){return _===Zr?f.mapping=Mi:_===Jr&&(f.mapping=Fi),f}function l(f){let _=0,v=6;for(let m=0;m<v;m++)f[m]!==void 0&&_++;return _===v}function c(f){let _=f.target;_.removeEventListener("dispose",c);let v=t.get(_);v!==void 0&&(t.delete(_),v.dispose())}function u(f){let _=f.target;_.removeEventListener("dispose",u);let v=e.get(_);v!==void 0&&(e.delete(_),v.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function k0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function V0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let d in v.attributes)t.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let m=r.get(v);m&&(t.remove(m),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function u(v){let m=v.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function p(v){let m=v.index,d=v.attributes.position,h=0;if(d===void 0)return;let g=m!==null?m.count:d.count-1,S=d.count>=65535?Tr:Er,M=new S(Math.ceil(g/3)*6,1),A=M.array;if(m!==null){let x=m.array;h=m.version;for(let b=0,L=0;b<g;b+=3){let y=x[b+0],P=x[b+1],R=x[b+2];A[L++]=y,A[L++]=P,A[L++]=P,A[L++]=R,A[L++]=R,A[L++]=y}}else{h=d.version;for(let x=0,b=0;x<g;x+=3){let L=x+0,y=x+1,P=x+2;A[b++]=L,A[b++]=y,A[b++]=y,A[b++]=P,A[b++]=P,A[b++]=L}}M.version=h;let E=r.get(v);E&&t.remove(E),r.set(v,M)}function f(v){let m=r.get(v);if(m){let d=v.index;d!==null&&m.version<d.version&&p(v)}else p(v);return r.get(v)}function _(){for(let v in s){let m=s[v].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:f,dispose:_}}function W0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,p*a,_),e.update(f,n,_))}function u(p,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,_);let m=0;for(let d=0;d<_;d++)m+=f[d];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function X0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==p){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],S=0;_===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*p),x=new Mr(E,M,A,p);x.type=Hn,x.needsUpdate=!0;let b=S*4;for(let y=0;y<p;y++){let P=d[y],R=h[y],T=g[y],I=M*A*4*y;for(let N=0;N<P.count;N++){let H=N*b;_===!0&&(s.fromBufferAttribute(P,N),E[I+H+0]=s.x,E[I+H+1]=s.y,E[I+H+2]=s.z,E[I+H+3]=0),v===!0&&(s.fromBufferAttribute(R,N),E[I+H+4]=s.x,E[I+H+5]=s.y,E[I+H+6]=s.z,E[I+H+7]=0),m===!0&&(s.fromBufferAttribute(T,N),E[I+H+8]=s.x,E[I+H+9]=s.y,E[I+H+10]=s.z,E[I+H+11]=T.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new dt(M,A)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];let v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y0(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==u&&(_.update(),r.set(_,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Z0={[Sc]:"LINEAR_TONE_MAPPING",[bc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function J0(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Fe;u.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new le([0,2,0,0,2,0],2));let p=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ee(u,p),_=new ts(-1,1,1,-1,0,1),v=null,m=null,d=!1,h,g=null,S=[],M=!1,A=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(E,x)}},this.setEffects=function(E){S=E,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new gn(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(y=>y.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Zn(x,b),r===!0&&(c.format=ci,c.type=rs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let y=0;y<S.length;y++){let P=S[y];P.setSize&&P.setSize(x,b),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,x){if(d||E.toneMapping===li&&S.length===0)return!1;if(g=x,x!==null){let b=x.width,L=x.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=h,d=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let L=a,y=o;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(E,y,L,b),R.needsSwap!==!1&&(L=y,y=y===o?l:o))}if(v!==E.outputColorSpace||m!==E.toneMapping){v=E.outputColorSpace,m=E.toneMapping,p.defines={},Pe.getTransfer(v)===De&&(p.defines.SRGB_TRANSFER="");let P=Z0[m];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(g),E.render(f,_),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var pf=new mn,mf=new Zn(1,1),gf=new Rr(1),_f=new Mr,xf=new no,vf=new Ar,qu=[],Yu=[],Zu=new Float32Array(16),Ju=new Float32Array(9),$u=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),nn(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),nn(e,n)}}function ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),nn(e,n)}}function ig(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Ml(i){return i.version===0&&(i.compareFunction=zc,i.needsUpdate=!0),i}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(mf):r=pf,e.setTexture2D(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xf,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(gf):r=vf,e.setTextureCube(t||r,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_f,s)}function mg(i){switch(i){case 5126:return $0;case 35664:return K0;case 35665:return j0;case 35666:return Q0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function xg(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function vg(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mg(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sg(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function wg(i,t){i.uniform4iv(this.addr,t)}function Ag(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(mf):a=pf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Lg(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xf,r[a])}function Dg(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(gf):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ng(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_f,r[a])}function Ug(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return vg;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function Fg(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(e,c===void 0?new Kc(o,i,t):new jc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Qc(o),Ku(e,p)),e=p}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Og=37297,Bg=0;function zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qu=new ce;function Hg(i){Pe._getMatrix(Qu,Pe.workingColorSpace,i);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(t),o)}else return r}function Gg(i,t){let e=Hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[Sc]:"Linear",[bc]:"Reinhard",[Ec]:"Cineon",[Yr]:"ACESFilmic",[wc]:"AgX",[Ac]:"Neutral",[Tc]:"Custom"};function Vg(i,t){let e=kg[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new U;function Wg(){Pe.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sa(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(Zg,Jg)}function Jg(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return th(e)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace($g,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jg={[es]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t_={[Fi]:"ENVMAP_MODE_REFRACTION"};function e_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n_={[Co]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function i_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n_[i.combine]||"ENVMAP_BLENDING_NONE"}function s_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e_(e),p=i_(e),f=Xg(e),_=qg(r),v=s.createProgram(),m,d,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sa).join(`
`),d.length>0&&(d+=`
`)):(m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),d=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?we.tonemapping_pars_fragment:"",e.toneMapping!==li?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=th(a),a=ef(a,e),a=nf(a,e),o=th(o),o=ef(o,e),o=nf(o,e),a=sf(a),o=sf(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=h+m+a,S=h+d+o,M=ju(s,s.VERTEX_SHADER,g),A=ju(s,s.FRAGMENT_SHADER,S);s.attachShader(v,M),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(y){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(M)||"",T=s.getShaderInfoLog(A)||"",I=P.trim(),N=R.trim(),H=T.trim(),F=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,A);else{let W=tf(s,M,"vertex"),Q=tf(s,A,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+W+`
`+Q)}else I!==""?ae("WebGLProgram: Program Info Log:",I):(N===""||H==="")&&(q=!1);q&&(y.diagnostics={runnable:F,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(M),s.deleteShader(A),x=new Zs(s,v),b=Yg(s,v)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,Og)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=A,this}var r_=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nh(t),e.set(t,n)),n}},nh=class{constructor(t){this.id=r_++,this.code=t,this.usedTimes=0}};function a_(i){return i===Oi||i===ta||i===ea}function o_(i,t,e,n,s,r){let a=new Ls,o=new eh,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,b,L,y,P,R){let T=y.fog,I=P.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||N,H),q=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ae("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=Q!==void 0?Q.length:0,ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let Gt,et,vt,Dt;if(q){let Pt=ui[q];Gt=Pt.vertexShader,et=Pt.fragmentShader}else{Gt=x.vertexShader,et=x.fragmentShader;let Pt=o.getVertexShaderStage(x),ve=o.getFragmentShaderStage(x);o.update(x,Pt,ve),vt=Pt.id,Dt=ve.id}let Yt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),$t=P.isInstancedMesh===!0,Ne=P.isBatchedMesh===!0,Qt=!!x.map,ye=!!x.matcap,he=!!F,at=he&&F.isPMREMTexture===!0,pt=!!x.aoMap,yt=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Ot=!!x.displacementMap,Wt=!!x.emissiveMap,oe=!!x.metalnessMap,pe=!!x.roughnessMap,Ce=x.anisotropy>0,G=x.clearcoat>0,Ee=x.diffuseRoughness>0,se=x.dispersion>0,me=x.retroreflectivity>0,Mt=x.iridescence>0,Ie=x.sheen>0,te=x.transmission>0,ne=Ce&&!!x.anisotropyMap,D=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,X=G&&!!x.clearcoatRoughnessMap,ft=Ee&&!!x.diffuseRoughnessMap,rt=Mt&&!!x.iridescenceMap,xt=Mt&&!!x.iridescenceThicknessMap,bt=Ie&&!!x.sheenColorMap,tt=Ie&&!!x.sheenRoughnessMap,it=!!x.specularMap,ct=!!x.specularColorMap,_t=!!x.specularIntensityMap,B=te&&!!x.transmissionMap,J=te&&!!x.thicknessMap,Z=!!x.gradientMap,ht=!!x.alphaMap,wt=x.alphaTest>0,Rt=!!x.alphaHash,Zt=!!x.extensions,lt=li;x.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let xe=at?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Xt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:et,defines:x.defines,customVertexShaderID:vt,customFragmentShaderID:Dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ne,batchingColor:Ne&&P._colorsTexture!==null,instancing:$t,instancingColor:$t&&P.instanceColor!==null,instancingMorph:$t&&P.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qt,matcap:ye,envMap:he,envMapMode:he&&F.mapping,envMapPMREM:at,envMapMaxLod:at?xe.length-1:null,envMapSize:at?xe[0].width:null,aoMap:pt,lightMap:yt,bumpMap:Tt,normalMap:mt,displacementMap:Ot,emissiveMap:Wt,normalMapObjectSpace:mt&&x.normalMapType===Su,normalMapTangentSpace:mt&&x.normalMapType===na,packedNormalMap:mt&&x.normalMapType===na&&a_(x.normalMap.format),metalnessMap:oe,roughnessMap:pe,anisotropy:Ce,anisotropyMap:ne,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Ee,diffuseRoughnessMap:ft,dispersion:se,retroreflection:me,iridescence:Mt,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:Ie,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:it,specularColorMap:ct,specularIntensityMap:_t,transmission:te,transmissionMap:B,thicknessMap:J,gradientMap:Z,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:wt,alphaHash:Rt,combine:x.combine,mapUv:Qt&&_(x.map.channel),aoMapUv:pt&&_(x.aoMap.channel),lightMapUv:yt&&_(x.lightMap.channel),bumpMapUv:Tt&&_(x.bumpMap.channel),normalMapUv:mt&&_(x.normalMap.channel),displacementMapUv:Ot&&_(x.displacementMap.channel),emissiveMapUv:Wt&&_(x.emissiveMap.channel),metalnessMapUv:oe&&_(x.metalnessMap.channel),roughnessMapUv:pe&&_(x.roughnessMap.channel),anisotropyMapUv:ne&&_(x.anisotropyMap.channel),clearcoatMapUv:D&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&_(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&_(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(x.sheenRoughnessMap.channel),specularMapUv:it&&_(x.specularMap.channel),specularColorMapUv:ct&&_(x.specularColorMap.channel),specularIntensityMapUv:_t&&_(x.specularIntensityMap.channel),transmissionMapUv:B&&_(x.transmissionMap.channel),thicknessMapUv:J&&_(x.thicknessMap.channel),alphaMapUv:ht&&_(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(mt||Ce),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Qt||ht),fog:!!T,useFog:x.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Et,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Qt&&x.map.isVideoTexture===!0&&Pe.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===oi,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function m(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(d(b,x),h(b,x)),b.push(x.customProgramCacheKey),b.join()}function d(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function h(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function g(x){let b=f[x.type],L;if(b){let y=ui[b];L=zu.clone(y.uniforms)}else L=x.uniforms;return L}function S(x,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new s_(i,b,x,s),c.push(L),u.set(b,L)),L}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:g,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function l_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let _=0;return f.isInstancedMesh&&(_+=2),f.isSkinnedMesh&&(_+=1),_}function o(f,_,v,m,d,h){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:_,material:v,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:d,group:h},i[t]=g):(g.id=f.id,g.object=f,g.geometry=_,g.material=v,g.materialVariant=a(f),g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=d,g.group=h),t++,g}function l(f,_,v,m,d,h,g){g.reversedDepth===!0&&(d=-d);let S=o(f,_,v,m,d,h);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):e.push(S)}function c(f,_,v,m,d,h){let g=o(f,_,v,m,d,h);v.transmission>0?n.unshift(g):v.transparent===!0?s.unshift(g):e.unshift(g)}function u(f,_){e.length>1&&e.sort(f||c_),n.length>1&&n.sort(_||af),s.length>1&&s.sort(_||af)}function p(){for(let f=t,_=i.length;f<_;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function h_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new of,i.set(n,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function u_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new ie};break;case"SpotLight":e={position:new U,direction:new U,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d_=0;function p_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m_(i){let t=new u_,e=f_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new _e,a=new _e;function o(c){let u=0,p=0,f=0,_=0,v=0,m=0,d=0,h=0,g=0,S=0,M=0,A=0,E=0,x=0,b=0,L=0;c.sort(p_);for(let P=0,R=c.length;P<R;P++){let T=c[P],I=T.color,N=T.intensity,H=T.distance,F=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Oi?F=T.shadow.map.texture:F=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=I.r*N,p+=I.g*N,f+=I.b*N;else if(T.isSunLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,Q=e.get(T);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=Q,n.sunShadowMap[v]=F;let st=W.getViewportCount();for(let ut=0;ut<st;ut++)n.sunShadowMatrix[m+ut]=W.getMatrix(ut),n.sunShadowCascade[m+ut]=W._cascadeData[ut];m+=st,v++}n.sun[_]=q,_++}else if(T.isDirectionalLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,Q=e.get(T);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=T.shadow.matrix,A++}n.directional[d]=q,d++}else if(T.isSpotLight){let q=t.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(I).multiplyScalar(N),q.distance=H,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,n.spot[g]=q;let W=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,W.updateMatrices(T),T.castShadow&&L++),n.spotLightMatrix[g]=W.matrix,T.castShadow){let Q=e.get(T);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[g]=Q,n.spotShadowMap[g]=F,x++}g++}else if(T.isRectAreaLight){let q=t.get(T);q.color.copy(I).multiplyScalar(N),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=q,S++}else if(T.isPointLight){let q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){let W=T.shadow,Q=e.get(T);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[h]=Q,n.pointShadowMap[h]=F,n.pointShadowMatrix[h]=T.shadow.matrix,E++}n.point[h]=q,h++}else if(T.isHemisphereLight){let q=t.get(T);q.skyColor.copy(T.color).multiplyScalar(N),q.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[M]=q,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let y=n.hash;(y.sunLength!==_||y.directionalLength!==d||y.pointLength!==h||y.spotLength!==g||y.rectAreaLength!==S||y.hemiLength!==M||y.numSunShadows!==v||y.numDirectionalShadows!==A||y.numPointShadows!==E||y.numSpotShadows!==x||y.numSpotMaps!==b)&&(n.sun.length=_,n.directional.length=d,n.spot.length=g,n.rectArea.length=S,n.point.length=h,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,y.sunLength=_,y.directionalLength=d,y.pointLength=h,y.spotLength=g,y.rectAreaLength=S,y.hemiLength=M,y.numSunShadows=v,y.numDirectionalShadows=A,y.numPointShadows=E,y.numSpotShadows=x,y.numSpotMaps=b,n.version=d_++)}function l(c,u){let p=0,f=0,_=0,v=0,m=0,d=0,h=u.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){let M=c[g];if(M.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(h),p++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),f++}else if(M.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),v++}else if(M.isRectAreaLight){let A=n.rectArea[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(h),a.identity(),r.copy(M.matrixWorld),r.premultiply(h),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let A=n.point[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(h),_++}else if(M.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(h),d++}}}return{setup:o,setupView:l,state:n}}function lf(i){let t=new m_(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lf(i),t.set(s,[o])):r>=a.length?(o=new lf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`,v_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],y_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],cf=new _e,ia=new U,Jc=new U;function M_(i,t,e){let n=new Pi,s=new dt,r=new dt,a=new He,o=new go,l=new _o,c={},u=e.maxTextureSize,p={[Ui]:xn,[xn]:Ui,[oi]:oi},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:__,fragmentShader:x_}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let v=new Fe;v.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ee(v,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let h=this.type;this.render=function(E,x,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Qh&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let L=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ns),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let T=h!==this.type;T&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=E.length;I<N;I++){let H=E[I],F=H.shadow;if(F===void 0){ae("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();s.multiply(q),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||T===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vs){if(H.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new gn(s.x,s.y,{format:Oi,type:In,minFilter:pn,magFilter:pn,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Zn(s.x,s.y,Hn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=ii,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Je,F.map.depthTexture.magFilter=Je}else H.isPointLight?(F.map=new ra(s.x),F.map.depthTexture=new Rr(s.x,$n)):(F.map=new gn(s.x,s.y),F.map.depthTexture=new Zn(s.x,s.y,$n)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=ii,this.type===es?(F.map.depthTexture.compareFunction=W?Bc:Oc,F.map.depthTexture.minFilter=pn,F.map.depthTexture.magFilter=pn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Je,F.map.depthTexture.magFilter=Je);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,b);let st=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ut=0;ut<Q;ut++){let Gt=F.getCamera(ut);if(H.isPointLight){let et=F.camera,vt=F.matrix,Dt=H.distance||et.far;Dt!==et.far&&(et.far=Dt,et.updateProjectionMatrix()),ia.setFromMatrixPosition(H.matrixWorld),et.position.copy(ia),Jc.copy(et.position),Jc.add(v_[ut]),et.up.copy(y_[ut]),et.lookAt(Jc),et.updateMatrixWorld(),vt.makeTranslation(-ia.x,-ia.y,-ia.z),cf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cf,et.coordinateSystem,et.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(F.map),i.clear());let et=F.getViewport(ut);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),R.viewport(a)}n=F.getFrustum(ut),M(x,b,Gt,H,st,this.type)}F.isPointLightShadow!==!0&&this.type===Vs&&g(F,b),F.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(L,y,P)};function g(E,x){let b=t.update(m);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,_.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(s.x,s.y,{format:Oi,type:In}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,m,null),_.uniforms.shadow_pass.value=E.mapPass.texture,_.uniforms.resolution.value.set(E.map.width,E.map.height),_.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,_,m,null)}function S(E,x,b,L){let y=null,P=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=y.uuid,T=x.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let N=I[T];N===void 0&&(N=y.clone(),I[T]=N,x.addEventListener("dispose",A)),y=N}if(y.visible=x.visible,y.wireframe=x.wireframe,L===Vs?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:p[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=b}return y}function M(E,x,b,L,y,P){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Vs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let I=t.update(E),N=E.material;if(Array.isArray(N)){let H=I.groups;for(let F=0,q=H.length;F<q;F++){let W=H[F],Q=N[W.materialIndex];if(Q&&Q.visible){let st=S(E,Q,L,P);E.onBeforeShadow(i,E,x,b,I,st,W),i.renderBufferDirect(b,null,I,st,E,W),E.onAfterShadow(i,E,x,b,I,st,W)}}}else if(N.visible){let H=S(E,N,L,P);E.onBeforeShadow(i,E,x,b,I,H,null),i.renderBufferDirect(b,null,I,H,E,null),E.onAfterShadow(i,E,x,b,I,H,null)}}let T=E.children;for(let I=0,N=T.length;I<N;I++)M(T[I],x,b,L,y,P)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let L=c[b],y=E.target.uuid;y in L&&(L[y].dispose(),delete L[y])}}}function S_(i,t){function e(){let B=!1,J=new He,Z=null,ht=new He(0,0,0,0);return{setMask:function(wt){Z!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),Z=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Rt,Zt,lt,xe){xe===!0&&(wt*=lt,Rt*=lt,Zt*=lt),J.set(wt,Rt,Zt,lt),ht.equals(J)===!1&&(i.clearColor(wt,Rt,Zt,lt),ht.copy(J))},reset:function(){B=!1,Z=null,ht.set(-1,0,0,0)}}}function n(){let B=!1,J=!1,Z=null,ht=null,wt=null;return{setReversed:function(Rt){if(J!==Rt){let Zt=t.get("EXT_clip_control");Rt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),J=Rt;let lt=wt;wt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(Rt){Rt?Et(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(Rt){Z!==Rt&&!B&&(i.depthMask(Rt),Z=Rt)},setFunc:function(Rt){if(J&&(Rt=Du[Rt]),ht!==Rt){switch(Rt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){wt!==Rt&&(wt=Rt,J&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){B=!1,Z=null,ht=null,wt=null,J=!1}}}function s(){let B=!1,J=null,Z=null,ht=null,wt=null,Rt=null,Zt=null,lt=null,xe=null;return{setTest:function(Xt){B||(Xt?Et(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Xt){J!==Xt&&!B&&(i.stencilMask(Xt),J=Xt)},setFunc:function(Xt,Pt,ve){(Z!==Xt||ht!==Pt||wt!==ve)&&(i.stencilFunc(Xt,Pt,ve),Z=Xt,ht=Pt,wt=ve)},setOp:function(Xt,Pt,ve){(Rt!==Xt||Zt!==Pt||lt!==ve)&&(i.stencilOp(Xt,Pt,ve),Rt=Xt,Zt=Pt,lt=ve)},setLocked:function(Xt){B=Xt},setClear:function(Xt){xe!==Xt&&(i.clearStencil(Xt),xe=Xt)},reset:function(){B=!1,J=null,Z=null,ht=null,wt=null,Rt=null,Zt=null,lt=null,xe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},f={},_=new WeakMap,v=[],m=null,d=!1,h=null,g=null,S=null,M=null,A=null,E=null,x=null,b=new ie(0,0,0),L=0,y=!1,P=null,R=null,T=null,I=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=q>=2);let Q=null,st={},ut=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),et=new He().fromArray(ut),vt=new He().fromArray(Gt);function Dt(B,J,Z,ht){let wt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(B,Rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<Z;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(J+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Rt}let Yt={};Yt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(Rs),mt(!1),Ot(_c),Et(i.CULL_FACE),yt(ns);function Et(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function $t(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ne(B,J){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[B]===J?!1:(i.bindFramebuffer(B,J),f[B]=J,!0)}function Qt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function ye(B,J){let Z=v,ht=!1;if(B){Z=_.get(J),Z===void 0&&(Z=[],_.set(J,Z));let wt=B.textures;if(Z.length!==wt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Zt=wt.length;Rt<Zt;Rt++)Z[Rt]=i.COLOR_ATTACHMENT0+Rt;Z.length=wt.length,ht=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ht=!0);ht&&i.drawBuffers(Z)}function he(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let at={[is]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};at[iu]=i.MIN,at[su]=i.MAX;let pt={[ru]:i.ZERO,[au]:i.ONE,[ou]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(B,J,Z,ht,wt,Rt,Zt,lt,xe,Xt){if(B===ns){d===!0&&($t(i.BLEND),d=!1);return}if(d===!1&&(Et(i.BLEND),d=!0),B!==tu){if(B!==h||Xt!==y){if((g!==is||A!==is)&&(i.blendEquation(i.FUNC_ADD),g=is,A=is),Xt)switch(B){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",B);break}S=null,M=null,E=null,x=null,b.set(0,0,0),L=0,h=B,y=Xt}return}wt=wt||J,Rt=Rt||Z,Zt=Zt||ht,(J!==g||wt!==A)&&(i.blendEquationSeparate(at[J],at[wt]),g=J,A=wt),(Z!==S||ht!==M||Rt!==E||Zt!==x)&&(i.blendFuncSeparate(pt[Z],pt[ht],pt[Rt],pt[Zt]),S=Z,M=ht,E=Rt,x=Zt),(lt.equals(b)===!1||xe!==L)&&(i.blendColor(lt.r,lt.g,lt.b,xe),b.copy(lt),L=xe),h=B,y=!1}function Tt(B,J){B.side===oi?$t(i.CULL_FACE):Et(i.CULL_FACE);let Z=B.side===xn;J&&(Z=!Z),mt(Z),B.blending===Ws&&B.transparent===!1?yt(ns):yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ht=B.stencilWrite;o.setTest(ht),ht&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function Ot(B){B!==Kh?(Et(i.CULL_FACE),B!==R&&(B===_c?i.cullFace(i.BACK):B===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),R=B}function Wt(B){B!==T&&(F&&i.lineWidth(B),T=B)}function oe(B,J,Z){B?(Et(i.POLYGON_OFFSET_FILL),(I!==J||N!==Z)&&(I=J,N=Z,a.getReversed()&&(J=-J,Z=-Z),i.polygonOffset(J,Z))):$t(i.POLYGON_OFFSET_FILL)}function pe(B){B?Et(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function Ce(B){B===void 0&&(B=i.TEXTURE0+H-1),Q!==B&&(i.activeTexture(B),Q=B)}function G(B,J,Z){Z===void 0&&(Q===null?Z=i.TEXTURE0+H-1:Z=Q);let ht=st[Z];ht===void 0&&(ht={type:void 0,texture:void 0},st[Z]=ht),(ht.type!==B||ht.texture!==J)&&(Q!==Z&&(i.activeTexture(Z),Q=Z),i.bindTexture(B,J||Yt[B]),ht.type=B,ht.texture=J)}function Ee(){let B=st[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){re("WebGLState:",B)}}function w(){try{i.texStorage3D(...arguments)}catch(B){re("WebGLState:",B)}}function X(){try{i.texImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function ft(){try{i.texImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function rt(B){return p[B]!==void 0?p[B]:i.getParameter(B)}function xt(B,J){p[B]!==J&&(i.pixelStorei(B,J),p[B]=J)}function bt(B){et.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),et.copy(B))}function tt(B){vt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),vt.copy(B))}function it(B,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let ht=Z.get(B);ht===void 0&&(ht=i.getUniformBlockIndex(J,B.name),i.uniformBlockBinding(J,ht,ht),Z.set(B,ht))}function ct(B,J,Z){let wt=c.get(J).get(B);l[wt]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,Z),l[wt]=Z)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},Q=null,st={},f={},l={},_=new WeakMap,v=[],m=null,d=!1,h=null,g=null,S=null,M=null,A=null,E=null,x=null,b=new ie(0,0,0),L=0,y=!1,P=null,R=null,T=null,I=null,N=null,et.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:$t,bindFramebuffer:Ne,getBoundFramebuffer:Qt,drawBuffers:ye,useProgram:he,setBlending:yt,setMaterial:Tt,setFlipSided:mt,setCullFace:Ot,setLineWidth:Wt,setPolygonOffset:oe,setScissorTest:pe,activeTexture:Ce,bindTexture:G,unbindTexture:Ee,compressedTexImage2D:se,compressedTexImage3D:me,texImage2D:X,texImage3D:ft,pixelStorei:xt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:ct,texStorage2D:D,texStorage3D:w,texSubImage2D:Mt,texSubImage3D:Ie,compressedTexSubImage2D:te,compressedTexSubImage3D:ne,scissor:bt,viewport:tt,reset:_t}}function b_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,p=new Set,f,_=new WeakMap,v=new Set,m=new FinalizationRegistry(D=>v.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,w){return d?new OffscreenCanvas(D,w):vr("canvas")}function g(D,w,X){let ft=1,rt=ne(D);if((rt.width>X||rt.height>X)&&(ft=X/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xt=Math.floor(ft*rt.width),bt=Math.floor(ft*rt.height);f===void 0&&(f=h(xt,bt));let tt=w?h(xt,bt):f;return tt.width=xt,tt.height=bt,tt.getContext("2d").drawImage(D,0,0,xt,bt),ae("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+bt+")."),tt}else return"data"in D&&ae("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function S(D){return D.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,w,X,ft,rt,xt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(X===i.FLOAT&&(tt=i.R32F),X===i.HALF_FLOAT&&(tt=i.R16F),X===i.UNSIGNED_BYTE&&(tt=i.R8),X===i.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),X===i.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.R8UI),X===i.UNSIGNED_SHORT&&(tt=i.R16UI),X===i.UNSIGNED_INT&&(tt=i.R32UI),X===i.BYTE&&(tt=i.R8I),X===i.SHORT&&(tt=i.R16I),X===i.INT&&(tt=i.R32I)),w===i.RG&&(X===i.FLOAT&&(tt=i.RG32F),X===i.HALF_FLOAT&&(tt=i.RG16F),X===i.UNSIGNED_BYTE&&(tt=i.RG8),X===i.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),X===i.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RG8UI),X===i.UNSIGNED_SHORT&&(tt=i.RG16UI),X===i.UNSIGNED_INT&&(tt=i.RG32UI),X===i.BYTE&&(tt=i.RG8I),X===i.SHORT&&(tt=i.RG16I),X===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),X===i.UNSIGNED_INT&&(tt=i.RGB32UI),X===i.BYTE&&(tt=i.RGB8I),X===i.SHORT&&(tt=i.RGB16I),X===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),X===i.UNSIGNED_INT&&(tt=i.RGBA32UI),X===i.BYTE&&(tt=i.RGBA8I),X===i.SHORT&&(tt=i.RGBA16I),X===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),X===i.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let it=xt?xr:Pe.getTransfer(rt);X===i.FLOAT&&(tt=i.RGBA32F),X===i.HALF_FLOAT&&(tt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(tt=it===De?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),X===i.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(D,w){let X;return D?w===null||w===$n||w===rs?X=i.DEPTH24_STENCIL8:w===Hn?X=i.DEPTH32F_STENCIL8:w===qs&&(X=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$n||w===rs?X=i.DEPTH_COMPONENT24:w===Hn?X=i.DEPTH_COMPONENT32F:w===qs&&(X=i.DEPTH_COMPONENT16),X}function b(D,w){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function L(D){let w=new WeakRef(D);n.get(D).__ref=w,v.add(w),m.register(D,w,w)}function y(D){let w=n.get(D).__ref;w!==void 0&&(v.delete(w),m.unregister(w))}function P(D){T(D.target)}function R(D){I(D.target)}function T(D){D.removeEventListener("dispose",P),y(D),H(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&p.delete(D)}function I(D){D.removeEventListener("dispose",R),y(D),q(D)}function N(){for(let D of v){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):T(w))}v.clear(),p.clear()}function H(D){let w=n.get(D);if(w.__webglInit===void 0)return;let X=D.source,ft=_.get(X);if(ft){let rt=ft[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(D),Object.keys(ft).length===0&&_.delete(X)}n.remove(D)}function F(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let X=D.source,ft=_.get(X);delete ft[w.__cacheKey],a.memory.textures--}function q(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&T(X),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let xt=0;xt<w.__webglFramebuffer[rt].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[rt][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ft=D.textures;for(let rt=0,xt=ft.length;rt<xt;rt++){let bt=n.get(ft[rt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ft[rt])}n.remove(D)}let W=0;function Q(){W=0}function st(){return W}function ut(D){W=D}function Gt(){let D=W;return D>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function et(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function vt(D,w){let X=n.get(D);if(D.isVideoTexture&&Ie(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let ft=D.image;if(ft===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(X,D,w);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function Dt(D,w){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){yt(X,D,w);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function Yt(D,w){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){yt(X,D,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function Et(D,w){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Tt(X,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let $t={[Ka]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Ne={[Je]:i.NEAREST,[Po]:i.NEAREST_MIPMAP_NEAREST,[Cc]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[yu]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Qt={[Eu]:i.NEVER,[zc]:i.ALWAYS,[Tu]:i.LESS,[Oc]:i.LEQUAL,[wu]:i.EQUAL,[Bc]:i.GEQUAL,[Au]:i.GREATER,[Ru]:i.NOTEQUAL};function ye(D,w){let X=w.magFilter,ft=w.minFilter;if(w.type===Hn&&w.format!==ii&&w.format!==ci&&t.has("OES_texture_float_linear")===!1&&((X!==Je||ft!==Je&&ft!==Po)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Je,ft=ft!==Je&&ft!==pn&&w.mipmaps.length>0?Po:Je),i.texParameteri(D,i.TEXTURE_WRAP_S,$t[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$t[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$t[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ne[X]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ne[ft]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==Cc&&w.minFilter!==ss||w.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(D,w){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",P),L(w));let ft=w.source,rt=_.get(ft);rt===void 0&&(rt={},_.set(ft,rt));let xt=et(w);if(xt!==D.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[xt].usedTimes++;let bt=rt[D.__cacheKey];bt!==void 0&&(rt[D.__cacheKey].usedTimes--,bt.usedTimes===0&&F(w)),D.__cacheKey=xt,D.__webglTexture=rt[xt].texture}return X}function at(D,w,X){return Math.floor(Math.floor(D/X)/w)}function pt(D,w,X,ft){let xt=D.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,ft,w.data);else{xt.sort((_t,B)=>_t.start-B.start);let bt=0;for(let _t=1;_t<xt.length;_t++){let B=xt[bt],J=xt[_t],Z=B.start+B.count,ht=at(J.start,w.width,4),wt=at(B.start,w.width,4);J.start<=Z+1&&ht===wt&&at(J.start+J.count-1,w.width,4)===ht?B.count=Math.max(B.count,J.start+J.count-B.start):(++bt,xt[bt]=J)}xt.length=bt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _t=0,B=xt.length;_t<B;_t++){let J=xt[_t],Z=Math.floor(J.start/4),ht=Math.ceil(J.count/4),wt=Z%w.width,Rt=Math.floor(Z/w.width),Zt=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Rt,Zt,lt,X,ft,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function yt(D,w,X){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let rt=he(D,w),xt=w.source;e.bindTexture(ft,D.__webglTexture,i.TEXTURE0+X);let bt=n.get(xt);if(xt.version!==bt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=Pe.getPrimaries(Pe.workingColorSpace),xe=w.colorSpace===Si?null:Pe.getPrimaries(w.colorSpace),Xt=w.colorSpace===Si||lt===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let it=g(w.image,!1,s.maxTextureSize);it=te(w,it);let ct=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),B=E(w.internalFormat,ct,_t,w.normalized,w.colorSpace,w.isVideoTexture);ye(ft,w);let J,Z=w.mipmaps,ht=w.isVideoTexture!==!0,wt=bt.__version===void 0||rt===!0,Rt=xt.dataReady,Zt=b(w,it);if(w.isDepthTexture)B=x(w.format===ci,w.type),wt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,B,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,ct,_t,null));else if(w.isDataTexture)if(Z.length>0){ht&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,Z[0].width,Z[0].height);for(let lt=0,xe=Z.length;lt<xe;lt++)J=Z[lt],ht?Rt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ct,_t,J.data):e.texImage2D(i.TEXTURE_2D,lt,B,J.width,J.height,0,ct,_t,J.data);w.generateMipmaps=!1}else ht?(wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,it.width,it.height),Rt&&pt(w,it,ct,_t)):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,ct,_t,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,Z[0].width,Z[0].height,it.depth);for(let lt=0,xe=Z.length;lt<xe;lt++)if(J=Z[lt],w.format!==Kn)if(ct!==null)if(ht){if(Rt)if(w.layerUpdates.size>0){let Xt=Yc(J.width,J.height,w.format,w.type);for(let Pt of w.layerUpdates){let ve=J.data.subarray(Pt*Xt/J.data.BYTES_PER_ELEMENT,(Pt+1)*Xt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Pt,J.width,J.height,1,ct,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,it.depth,ct,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,B,J.width,J.height,it.depth,0,J.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,it.depth,ct,_t,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,B,J.width,J.height,it.depth,0,ct,_t,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ht&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,B,Z[0].width,Z[0].height);for(let lt=0,xe=Z.length;lt<xe;lt++)J=Z[lt],w.format!==Kn?ct!==null?ht?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ct,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,B,J.width,J.height,0,J.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Rt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ct,_t,J.data):e.texImage2D(i.TEXTURE_2D,lt,B,J.width,J.height,0,ct,_t,J.data)}else if(w.isDataArrayTexture)if(ht){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,it.width,it.height,it.depth),Rt)if(w.layerUpdates.size>0){let lt=Yc(it.width,it.height,w.format,w.type);for(let xe of w.layerUpdates){let Xt=it.data.subarray(xe*lt/it.data.BYTES_PER_ELEMENT,(xe+1)*lt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,it.width,it.height,1,ct,_t,Xt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ct,_t,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,it.width,it.height,it.depth,0,ct,_t,it.data);else if(w.isData3DTexture)ht?(wt&&e.texStorage3D(i.TEXTURE_3D,Zt,B,it.width,it.height,it.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ct,_t,it.data)):e.texImage3D(i.TEXTURE_3D,0,B,it.width,it.height,it.depth,0,ct,_t,it.data);else if(w.isFramebufferTexture){if(wt)if(ht)e.texStorage2D(i.TEXTURE_2D,Zt,B,it.width,it.height);else{let lt=it.width,xe=it.height;for(let Xt=0;Xt<Zt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,B,lt,xe,0,ct,_t,null),lt>>=1,xe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==lt){lt.appendChild(it),p.add(w),lt.onpaint=ve=>{let Oe=ve.changedElements;for(let vn of p)Oe.includes(vn.image)&&(vn.needsUpdate=!0)},lt.requestPaint();return}let xe;try{xe=lt.getElementImageDefaultSize(it)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;lt.requestPaint();return}let Xt=Math.ceil(xe.width),Pt=Math.ceil(xe.height);if(Xt===0||Pt===0)return;(wt||D.__width!==Xt||D.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Xt,D.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Xt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ht&&wt){let lt=ne(Z[0]);e.texStorage2D(i.TEXTURE_2D,Zt,B,lt.width,lt.height)}for(let lt=0,xe=Z.length;lt<xe;lt++)J=Z[lt],ht?Rt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ct,_t,J):e.texImage2D(i.TEXTURE_2D,lt,B,ct,_t,J);w.generateMipmaps=!1}else if(ht){if(wt){let lt=ne(it);e.texStorage2D(i.TEXTURE_2D,Zt,B,lt.width,lt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,_t,it)}else e.texImage2D(i.TEXTURE_2D,0,B,ct,_t,it);S(w)&&w.mipmapsAutoUpdate===!0&&M(ft),bt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Tt(D,w,X){if(w.image.length!==6)return;let ft=he(D,w),rt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let xt=n.get(rt);if(rt.version!==xt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);let bt=Pe.getPrimaries(Pe.workingColorSpace),tt=w.colorSpace===Si?null:Pe.getPrimaries(w.colorSpace),it=w.colorSpace===Si||bt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ct=w.isCompressedTexture||w.image[0].isCompressedTexture,_t=w.image[0]&&w.image[0].isDataTexture,B=[];for(let Pt=0;Pt<6;Pt++)!ct&&!_t?B[Pt]=g(w.image[Pt],!0,s.maxCubemapSize):B[Pt]=_t?w.image[Pt].image:w.image[Pt],B[Pt]=te(w,B[Pt]);let J=B[0],Z=r.convert(w.format,w.colorSpace),ht=r.convert(w.type),wt=E(w.internalFormat,Z,ht,w.normalized,w.colorSpace),Rt=w.isVideoTexture!==!0,Zt=xt.__version===void 0||ft===!0,lt=rt.dataReady,xe=b(w,J);ye(i.TEXTURE_CUBE_MAP,w);let Xt;if(w.isDepthTexture){if(wt=x(w.format===ci,w.type),Zt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,J.width,J.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,J.width,J.height,0,Z,ht,null)}else if(ct){Rt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,wt,J.width,J.height);for(let Pt=0;Pt<6;Pt++){Xt=B[Pt].mipmaps;for(let ve=0;ve<Xt.length;ve++){let Oe=Xt[ve];w.format!==Kn?Z!==null?Rt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve,0,0,Oe.width,Oe.height,Z,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve,wt,Oe.width,Oe.height,0,Oe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve,0,0,Oe.width,Oe.height,Z,ht,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve,wt,Oe.width,Oe.height,0,Z,ht,Oe.data)}}}else{if(Xt=w.mipmaps,Rt&&Zt){Xt.length>0&&xe++;let Pt=ne(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,wt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(_t){Rt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,B[Pt].width,B[Pt].height,Z,ht,B[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,B[Pt].width,B[Pt].height,0,Z,ht,B[Pt].data);for(let ve=0;ve<Xt.length;ve++){let vn=Xt[ve].image[Pt].image;Rt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve+1,0,0,vn.width,vn.height,Z,ht,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve+1,wt,vn.width,vn.height,0,Z,ht,vn.data)}}else{Rt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Z,ht,B[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,wt,Z,ht,B[Pt]);for(let ve=0;ve<Xt.length;ve++){let Oe=Xt[ve];Rt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve+1,0,0,Z,ht,Oe.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ve+1,wt,Z,ht,Oe.image[Pt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function mt(D,w,X,ft,rt,xt){let bt=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),it=E(X.internalFormat,bt,tt,X.normalized,X.colorSpace),ct=n.get(w),_t=n.get(X);if(_t.__renderTarget=w,!ct.__hasExternalTextures){let B=Math.max(1,w.width>>xt),J=Math.max(1,w.height>>xt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,it,B,J,w.depth,0,bt,tt,null):e.texImage2D(rt,xt,it,B,J,0,bt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,rt,_t.__webglTexture,0,me(w)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,rt,_t.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(D,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let ft=w.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,xt=x(w.stencilBuffer,rt),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(w),xt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,D)}else{let ft=w.textures;for(let rt=0;rt<ft.length;rt++){let xt=ft[rt],bt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),it=E(xt.internalFormat,bt,tt,xt.normalized,xt.colorSpace);Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(w),it,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(w),it,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,it,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(D,w,X){let ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(w.depthTexture);rt.__renderTarget=w;let xt=ft?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ft?Et(w.depthTexture,0):vt(w.depthTexture,0);let bt=rt.__webglTexture,tt=me(w),it=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ct=w.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ii)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,bt,0);else if(w.depthTexture.format===ci)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(D){let w=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ft=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ft}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ft=0;ft<6;ft++)Wt(w.__webglFramebuffer[ft],D,ft);else D.texture.mipmaps.length>0?Wt(w.__webglFramebuffer[0],D,0):Wt(w.__webglFramebuffer,D,0);else if(X){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ot(w.__webglDepthbuffer[ft],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ot(w.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(D,w,X){let ft=n.get(D);w!==void 0&&mt(ft.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&oe(D)}function Ce(D){let w=D.texture,X=n.get(D),ft=n.get(w);D.addEventListener("dispose",R),L(D);let rt=D.textures,xt=D.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let it=0;it<w.mipmaps.length;it++)X.__webglFramebuffer[tt][it]=i.createFramebuffer()}else X.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[tt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(bt)for(let tt=0,it=rt.length;tt<it;tt++){let ct=n.get(rt[tt]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Mt(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let it=rt[tt];X.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let ct=r.convert(it.format,it.colorSpace),_t=r.convert(it.type),B=E(it.internalFormat,ct,_t,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),J=me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ye(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)mt(X.__webglFramebuffer[tt][it],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else mt(X.__webglFramebuffer[tt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,it=rt.length;tt<it;tt++){let ct=rt[tt],_t=n.get(ct),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,_t.__webglTexture),ye(B,ct),mt(X.__webglFramebuffer,D,ct,i.COLOR_ATTACHMENT0+tt,B,0),S(ct)&&M(B)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ft.__webglTexture),ye(tt,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)mt(X.__webglFramebuffer[it],D,w,i.COLOR_ATTACHMENT0,tt,it);else mt(X.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,tt,0);S(w)?M(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&oe(D)}function G(D){let w=D.textures;for(let X=0,ft=w.length;X<ft;X++){let rt=w[X];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let xt=A(D),bt=n.get(rt).__webglTexture;e.bindTexture(xt,bt),M(xt),e.unbindTexture()}}}let Ee=[];function se(D){if(D.samples>0){if(Mt(D)===!1){let w=D.textures,X=D.width,ft=D.height,rt=i.COLOR_BUFFER_BIT,xt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(D),tt=w.length>1;if(tt)for(let ct=0;ct<w.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ct=0;ct<w.length;ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[ct]);let _t=n.get(w[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,X,ft,0,0,X,ft,rt,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ee.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let ct=0;ct<w.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,bt.__webglColorRenderbuffer[ct]);let _t=n.get(w[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function me(D){return Math.min(s.maxSamples,D.samples)}function Mt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(D){let w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function te(D,w){let X=D.colorSpace,ft=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==_r&&X!==Si&&(Pe.getTransfer(X)===De?(ft!==Kn||rt!==yn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",X)),w}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=vt,this.setTexture2DArray=Dt,this.setTexture3D=Yt,this.setTextureCube=Et,this.rebindTextures=pe,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Mt,this.dispose=N}function E_(i,t){function e(n,s=Si){let r,a=Pe.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===Kn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===$r||n===Kr||n===jr||n===Qr)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===ko||n===Vo||n===Wo||n===Xo||n===ta||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===ko)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===ea||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:T_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,_=null,v=null,m=typeof XRWebGLBinding<"u",d=new ih,h={},g=e.getContextAttributes(),S=null,M=null,A=[],E=[],x=new dt,b=null,L=null,y=new on;y.viewport=new He;let P=new on;P.viewport=new He;let R=[y,P],T=new Ro,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let vt=A[et];return vt===void 0&&(vt=new Ds,A[et]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(et){let vt=A[et];return vt===void 0&&(vt=new Ds,A[et]=vt),vt.getGripSpace()},this.getHand=function(et){let vt=A[et];return vt===void 0&&(vt=new Ds,A[et]=vt),vt.getHandSpace()};function H(et){let vt=E.indexOf(et.inputSource);if(vt===-1)return;let Dt=A[vt];Dt!==void 0&&(Dt.update(et.inputSource,et.frame,c||a),Dt.dispatchEvent({type:et.type,data:et.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let et=0;et<A.length;et++){let vt=E[et];vt!==null&&(E[et]=null,A[et].disconnect(vt))}I=null,N=null,d.reset();for(let et in h)delete h[et];if(t.setRenderTarget(S),_=null,f=null,p=null,s=null,M=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),L!==null){let et=L.camera;et.fov=L.fov,et.zoom=L.zoom,et.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:_},this.getBinding=function(){return p===null&&m&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Yt=null,Et=null;g.depth&&(Et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=g.stencil?ci:ii,Yt=g.stencil?rs:$n);let $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new gn(f.textureWidth,f.textureHeight,{format:Kn,type:yn,depthTexture:new Zn(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),M=new gn(_.framebufferWidth,_.framebufferHeight,{format:Kn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(et){for(let vt=0;vt<et.removed.length;vt++){let Dt=et.removed[vt],Yt=E.indexOf(Dt);Yt>=0&&(E[Yt]=null,A[Yt].disconnect(Dt))}for(let vt=0;vt<et.added.length;vt++){let Dt=et.added[vt],Yt=E.indexOf(Dt);if(Yt===-1){for(let $t=0;$t<A.length;$t++)if($t>=E.length){E.push(Dt),Yt=$t;break}else if(E[$t]===null){E[$t]=Dt,Yt=$t;break}if(Yt===-1)break}let Et=A[Yt];Et&&Et.connect(Dt)}}function W(et,vt){vt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(vt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let vt=et.near,Dt=et.far;d.texture!==null&&(d.depthNear>0&&(vt=d.depthNear),d.depthFar>0&&(Dt=d.depthFar)),T.near=P.near=y.near=vt,T.far=P.far=y.far=Dt,(I!==T.near||N!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,N=T.far),T.layers.mask=et.layers.mask|6,y.layers.mask=T.layers.mask&-5,P.layers.mask=T.layers.mask&-3;let Yt=et.parent,Et=T.cameras;W(T,Yt);for(let $t=0;$t<Et.length;$t++)W(Et[$t],Yt);T.projectionMatrix.copy(y.projectionMatrix),T.projectionMatrixInverse.copy(y.projectionMatrixInverse),L===null&&et.isPerspectiveCamera&&(L={camera:et,fov:et.fov,zoom:et.zoom}),Q(et,T,Yt)};function Q(et,vt,Dt){Dt===null?et.matrix.copy(vt.matrixWorld):(et.matrix.copy(Dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(vt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(vt.projectionMatrix),et.projectionMatrixInverse.copy(vt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=yr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&_===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=et)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(T)},this.getCameraTexture=function(et){return h[et]};let st=null;function ut(et,vt){if(u=vt.getViewerPose(c||a),v=vt,u!==null){let Dt=u.views;_!==null&&(t.setRenderTargetFramebuffer(M,_.framebuffer),t.setRenderTarget(M));let Yt=!1;Dt.length!==T.cameras.length&&(T.cameras.length=0,Yt=!0);for(let Qt=0;Qt<Dt.length;Qt++){let ye=Dt[Qt],he=null;if(_!==null)he=_.getViewport(ye);else{let pt=p.getViewSubImage(f,ye);he=pt.viewport,Qt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let at=R[Qt];at===void 0&&(at=new on,at.layers.enable(Qt),at.viewport=new He,R[Qt]=at),at.matrix.fromArray(ye.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ye.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(he.x,he.y,he.width,he.height),Qt===0&&(T.matrix.copy(at.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Yt===!0&&T.cameras.push(at)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){p=n.getBinding();let Qt=p.getDepthInformation(Dt[0]);Qt&&Qt.isValid&&Qt.texture&&d.init(Qt,s.renderState)}if(Et&&Et.includes("camera-access")&&m){t.state.unbindTexture(),p=n.getBinding();for(let Qt=0;Qt<Dt.length;Qt++){let ye=Dt[Qt].camera;if(ye){let he=h[ye];he||(he=new Cr,h[ye]=he);let at=p.getCameraImage(ye);he.sourceTexture=at}}}}for(let Dt=0;Dt<A.length;Dt++){let Yt=E[Dt],Et=A[Dt];Yt!==null&&Et!==void 0&&Et.update(Yt,vt,c||a)}st&&st(et,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),v=null}let Gt=new hf;Gt.setAnimationLoop(ut),this.setAnimationLoop=function(et){st=et},this.dispose=function(){}}},A_=new _e,yf=new ce;yf.set(-1,0,0,0,1,0,0,0,1);function R_(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Wc(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,g,S,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),p(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),f(d,h),h.isMeshPhysicalMaterial&&_(d,h,M)):h.isMeshMatcapMaterial?(r(d,h),v(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),m(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?l(d,h,g,S):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===xn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===xn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let g=t.get(h),S=g.envMap,M=g.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yf),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,g,S){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*g,d.scale.value=S*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function f(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function _(d,h,g){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===xn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,h){h.matcap&&(d.matcap.value=h.matcap)}function m(d,h){let g=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={};function a(g,S){let M=S.program;n.uniformBlockBinding(g,M,s[g.id])}function o(g,S){let M=s[g.id];M===void 0&&(v(g),M=l(g),s[g.id]=M,g.addEventListener("dispose",d));let A=S.program;n.updateUBOMapping(g,A);let E=t.render.frame;r[g.id]!==E&&(c(g),r[g.id]=E)}function l(g){let S=i.createBuffer(),M=g.__size,A=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(g){let S=s[g.id],M=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,x=M.length;E<x;E++){let b=M[E];if(Array.isArray(b))for(let L=0,y=b.length;L<y;L++)u(b[L],E,L,A);else u(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,S,M,A){if(f(g,S,M,A)===!0){let E=g.__offset,x=g.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let y=x[L],P=m(y,!0);p(y,g.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,g.__data)}}function p(g,S,M){typeof g=="number"||typeof g=="boolean"?S[M]=g:g.isMatrix3?(S[M]=g.elements[0],S[M+1]=g.elements[1],S[M+2]=g.elements[2],S[M+3]=0,S[M+4]=g.elements[3],S[M+5]=g.elements[4],S[M+6]=g.elements[5],S[M+7]=0,S[M+8]=g.elements[6],S[M+9]=g.elements[7],S[M+10]=g.elements[8],S[M+11]=0):ArrayBuffer.isView(g)?S.set(g.subarray(0,S.length-M),M):g.toArray(S,M)}function f(g,S,M,A){let E=g.value,x=S+"_"+M;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let b=A[x],L=!1;for(let y=0;y<E.length;y++)_(E[y],b,y)===!0&&(L=!0);return L}return _(E,A,x)}function _(g,S,M){if(S[M]===void 0)return typeof g=="number"||typeof g=="boolean"?S[M]=g:ArrayBuffer.isView(g)?S[M]=g.slice():S[M]=g.clone(),!0;{let A=S[M];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return S[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function v(g){let S=g.uniforms,M=0,A=16;for(let x=0,b=S.length;x<b;x++){let L=Array.isArray(S[x])?S[x]:[S[x]];for(let y=0,P=L.length;y<P;y++){let R=L[y],T=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(S[x])||Array.isArray(R.value),N=M;for(let F=0,q=T.length;F<q;F++){let W=T[F],Q=m(W,I),st=M%A,ut=st%Q.boundary,Gt=st+ut;M+=ut,Gt!==0&&A-Gt<Q.storage&&(M+=A-Gt),F===0&&(N=M),M+=Q.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((M-N)/Float32Array.BYTES_PER_ELEMENT),R.__offset=N}}let E=M%A;return E>0&&(M+=A-E),g.__size=M,g.__cache={},this}function m(g,S){let M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",g),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(g){let S=g.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:a,update:o,dispose:h}}var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function I_(){return hi===null&&(hi=new io(P_,16,16,Oi,In),hi.name="DFG_LUT",hi.minFilter=pn,hi.magFilter=pn,hi.wrapS=ei,hi.wrapT=ei,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var vl=class{constructor(t={}){let{canvas:e=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:_=yn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let m=_,d=new Set([Fo,Uo,No]),h=new Set([yn,$n,qs,rs,Lo,Do]),g=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1,R=null,T=null,I=null,N=null;this._outputColorSpace=Qe;let H=0,F=0,q=null,W=-1,Q=null,st=new He,ut=new He,Gt=null,et=new ie(0),vt=0,Dt=e.width,Yt=e.height,Et=1,$t=null,Ne=null,Qt=new He(0,0,Dt,Yt),ye=new He(0,0,Dt,Yt),he=!1,at=new Pi,pt=new so,yt=!1,Tt=!1,mt=new _e,Ot=new U,Wt=new He,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Ce(){return q===null?Et:1}let G=n;function Ee(C,z){return e.getContext(C,z)}let se,me,Mt,Ie,te,ne,D,w,X,ft,rt,xt,bt,tt,it,ct,_t,B,J,Z,ht,wt,Rt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),G===null){let z="webgl2";if(G=Ee(z,C),G===null)throw Ee(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(C){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),re("WebGLRenderer: "+C.message),C}function Zt(){se=new k0(G),se.init(),ht=new E_(G,se),me=new I0(G,se,t,ht),Mt=new S_(G,se),me.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),T=G.createFramebuffer(),I=G.createFramebuffer(),N=G.createFramebuffer(),Ie=new X0(G),te=new l_,ne=new b_(G,se,Mt,te,me,ht,Ie),D=new G0(y),w=new Wd(G),wt=new C0(G,w),X=new V0(G,w,Ie,wt),ft=new Y0(G,X,w,wt,Ie),B=new q0(G,me,ne),it=new L0(te),rt=new o_(y,D,se,me,wt,it),xt=new R_(y,te),bt=new h_,tt=new g_(se),_t=new R0(y,D,Mt,ft,v,l),ct=new M_(y,ft,me),Rt=new C_(G,Ie,me,Mt),J=new P0(G,se,Ie),Z=new W0(G,se,Ie),Ie.programs=rt.programs,y.capabilities=me,y.extensions=se,y.properties=te,y.renderLists=bt,y.shadowMap=ct,y.state=Mt,y.info=Ie}m!==yn&&(L=new J0(m,e.width,e.height,o,s,r));let lt=new sh(y,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(C){C===void 0||C===Et||(Et=C,this.setSize(Dt,Yt,!1))},this.getSize=function(C){return C.set(Dt,Yt)},this.setSize=function(C,z,j=!0){if(lt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=C,Yt=z,e.width=Math.floor(C*Et),e.height=Math.floor(z*Et),j===!0&&(e.style.width=C+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Dt*Et,Yt*Et).floor()},this.setDrawingBufferSize=function(C,z,j){Dt=C,Yt=z,Et=j,e.width=Math.floor(C*j),e.height=Math.floor(z*j),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(m===yn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Qt)},this.setViewport=function(C,z,j,V){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,z,j,V),Mt.viewport(st.copy(Qt).multiplyScalar(Ce()).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,z,j,V){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,z,j,V),Mt.scissor(ut.copy(ye).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){Mt.setScissorTest(he=C)},this.setOpaqueSort=function(C){$t=C},this.setTransparentSort=function(C){Ne=C},this.getClearColor=function(C){return C.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,j=!0){let V=0;if(C){let Y=!1;if(q!==null){let At=q.texture.format;Y=d.has(At)}if(Y){let At=q.texture.type,Vt=h.has(At),Ct=_t.getClearColor(),Nt=_t.getClearAlpha(),Kt=Ct.r,jt=Ct.g,Me=Ct.b;Vt?(g[0]=Kt,g[1]=jt,g[2]=Me,g[3]=Nt,G.clearBufferuiv(G.COLOR,0,g)):(S[0]=Kt,S[1]=jt,S[2]=Me,S[3]=Nt,G.clearBufferiv(G.COLOR,0,S))}else V|=G.COLOR_BUFFER_BIT}z&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),L!==null&&L.dispose(),_t.dispose(),bt.dispose(),tt.dispose(),ne.dispose(),te.dispose(),D.dispose(),ft.dispose(),X.dispose(),wt.dispose(),Rt.dispose(),rt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",er),lt.removeEventListener("sessionend",jn),Sn.stop()};function xe(C){C.preventDefault(),Gc("WebGLRenderer: Context Lost."),P=!0}function Xt(){Gc("WebGLRenderer: Context Restored."),P=!1;let C=Ie.autoReset,z=ct.enabled,j=ct.autoUpdate,V=ct.needsUpdate,Y=ct.type;Zt(),Ie.autoReset=C,ct.enabled=z,ct.autoUpdate=j,ct.needsUpdate=V,ct.type=Y}function Pt(C){re("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ve(C){let z=C.target;z.removeEventListener("dispose",ve),Oe(z)}function Oe(C){vn(C),te.remove(C)}function vn(C){let z=te.get(C).programs;z!==void 0&&(z.forEach(function(j){rt.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,j,V,Y,At){z===null&&(z=oe);let Vt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ct=sr(C,z,j,V,Y);Mt.setMaterial(V,Vt);let Nt=j.index,Kt=1;if(V.wireframe===!0){if(Nt=X.getWireframeAttribute(j),Nt===void 0)return;Kt=2}let jt=j.drawRange,Me=j.attributes.position,kt=jt.start*Kt,Se=(jt.start+jt.count)*Kt;At!==null&&(kt=Math.max(kt,At.start*Kt),Se=Math.min(Se,(At.start+At.count)*Kt)),Nt!==null?(kt=Math.max(kt,0),Se=Math.min(Se,Nt.count)):Me!=null&&(kt=Math.max(kt,0),Se=Math.min(Se,Me.count));let Be=Se-kt;if(Be<0||Be===1/0)return;wt.setup(Y,V,Ct,j,Nt);let Ue,O=J;if(Nt!==null&&(Ue=w.get(Nt),O=Z,O.setIndex(Ue)),Y.isMesh)V.wireframe===!0?(Mt.setLineWidth(V.wireframeLinewidth*Ce()),O.setMode(G.LINES)):O.setMode(G.TRIANGLES);else if(Y.isLine){let $=V.linewidth;$===void 0&&($=1),Mt.setLineWidth($*Ce()),Y.isLineSegments?O.setMode(G.LINES):Y.isLineLoop?O.setMode(G.LINE_LOOP):O.setMode(G.LINE_STRIP)}else Y.isPoints?O.setMode(G.POINTS):Y.isSprite&&O.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(se.get("WEBGL_multi_draw"))O.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $=Y._multiDrawStarts,K=Y._multiDrawCounts,It=Y._multiDrawCount,St=Nt?w.get(Nt).bytesPerElement:1,Bt=te.get(V).currentProgram.getUniforms();for(let ue=0;ue<It;ue++)Bt.setValue(G,"_gl_DrawID",ue),O.render($[ue]/St,K[ue])}else if(Y.isInstancedMesh)O.renderInstances(kt,Be,Y.count);else if(j.isInstancedBufferGeometry){let $=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,K=Math.min(j.instanceCount,$);O.renderInstances(kt,Be,K)}else O.render(kt,Be)};function Hi(C,z,j,V){R!==null&&C.isNodeMaterial&&R.setObject(V,C),yt===!0&&it.setState(C,j,!1),C.transparent===!0&&C.side===oi&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,ki(C,z,V),C.side=Ui,C.needsUpdate=!0,ki(C,z,V),C.side=oi):ki(C,z,V)}this.compile=function(C,z,j=null){j===null&&(j=C),R!==null&&R.renderStart(C,z,j),E=tt.get(j),E.init(z),b.push(E),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),C!==j&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,yt=it.init(this.clippingPlanes,Tt),yt===!0&&it.setGlobalState(this.clippingPlanes,z),R!==null&&ct.render(E.state.shadowsArray,j,z);let V=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let At=Y.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let Ct=At[Vt];Hi(Ct,j,z,Y),V.add(Ct)}else Hi(At,j,z,Y),V.add(At)}),E=b.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(C,z,j=null){let V=this.compile(C,z,j);return new Promise(Y=>{function At(){if(V.forEach(function(Vt){let Nt=te.get(Vt).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(Vt)}),V.size===0){Y(C);return}setTimeout(At,10)}se.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ls=null;function ca(C){ls&&ls(C)}function er(){Sn.stop()}function jn(){Sn.start()}let Sn=new hf;Sn.setAnimationLoop(ca),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(C){ls=C,lt.setAnimationLoop(C),C===null?Sn.stop():Sn.start()},lt.addEventListener("sessionstart",er),lt.addEventListener("sessionend",jn),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(C,z);let j=lt.enabled===!0&&lt.isPresenting===!0,V=L!==null&&(q===null||j)&&L.begin(y,q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,z,q),E=tt.get(C,b.length),E.init(z),E.state.textureUnits=ne.getTextureUnits(),b.push(E),mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pt.setFromArrayCamera(z):at.setFromProjectionMatrix(mt,Un,z.reversedDepth),Tt=this.localClippingEnabled,yt=it.init(this.clippingPlanes,Tt),A=bt.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Vt=y.xr.getDepthSensingMesh();Vt!==null&&di(Vt,z,-1/0,y.sortObjects)}di(C,z,0,y.sortObjects),A.finish(),R!==null&&R.updateLights(E.state.lightsArray),y.sortObjects===!0&&A.sort($t,Ne),pe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,pe&&_t.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),yt===!0&&it.beginShadows();let Y=E.state.shadowsArray;if(ct.render(Y,C,z),yt===!0&&it.endShadows(),(V&&L.hasRenderPass())===!1){let Vt=A.opaque,Ct=A.transmissive;if(E.setupLights(),z.isArrayCamera){let Nt=z.cameras;if(Ct.length>0)for(let Kt=0,jt=Nt.length;Kt<jt;Kt++){let Me=Nt[Kt];nr(Vt,Ct,C,Me)}pe&&_t.render(C);for(let Kt=0,jt=Nt.length;Kt<jt;Kt++){let Me=Nt[Kt];ha(A,C,Me,Me.viewport)}}else Ct.length>0&&nr(Vt,Ct,C,z),pe&&_t.render(C),ha(A,C,z)}q!==null&&F===0&&(ne.updateMultisampleRenderTarget(q),ne.updateRenderTargetMipmap(q)),V&&L.end(y),C.isScene===!0&&C.onAfterRender(y,C,z),wt.resetDefaultState(),W=-1,Q=null,b.pop(),b.length>0?(E=b[b.length-1],ne.setTextureUnits(E.state.textureUnits),yt===!0&&it.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,R!==null&&R.renderEnd()};function di(C,z,j,V){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let Vt=z.isArrayCamera?pt:at;if(!C.frustumCulled||C.intersectsFrustum(Vt)){V&&Wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);let Ct=ft.update(C),Nt=C.material;Nt.visible&&A.push(C,Ct,Nt,j,Wt.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let Vt=z.isArrayCamera?pt:at;if(!C.frustumCulled||C.intersectsFrustum(Vt)){let Ct=ft.update(C),Nt=C.material;if(V&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Wt.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Wt.copy(Ct.boundingSphere.center)),Wt.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(Nt)){let Kt=Ct.groups;for(let jt=0,Me=Kt.length;jt<Me;jt++){let kt=Kt[jt],Se=Nt[kt.materialIndex];Se&&Se.visible&&A.push(C,Ct,Se,j,Wt.z,kt,z)}}else Nt.visible&&A.push(C,Ct,Nt,j,Wt.z,null,z)}}}let At=C.children;for(let Vt=0,Ct=At.length;Vt<Ct;Vt++)di(At[Vt],z,j,V)}function ha(C,z,j,V){let{opaque:Y,transmissive:At,transparent:Vt}=C;E.setupLightsView(j),yt===!0&&it.setGlobalState(y.clippingPlanes,j),V&&Mt.viewport(st.copy(V)),Y.length>0&&Gi(Y,z,j),At.length>0&&Gi(At,z,j),Vt.length>0&&Gi(Vt,z,j),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function nr(C,z,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:kt?In:yn,minFilter:ss,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let At=E.state.transmissionRenderTarget[V.id],Vt=V.viewport||st;At.setSize(Vt.z*y.transmissionResolutionScale,Vt.w*y.transmissionResolutionScale);let Ct=y.getRenderTarget(),Nt=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(et),vt=y.getClearAlpha(),vt<1&&y.setClearColor(16777215,.5),y.clear(),pe&&_t.render(j);let jt=y.toneMapping;y.toneMapping=li;let Me=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),yt===!0&&it.setGlobalState(y.clippingPlanes,V),Gi(C,j,V),ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At),se.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Se=0,Be=z.length;Se<Be;Se++){let Ue=z[Se],{object:O,geometry:$,material:K,group:It}=Ue;if(K.side===oi&&O.layers.test(V.layers)){let St=K.side;K.side=xn,K.needsUpdate=!0,ir(O,j,V,$,K,It),K.side=St,K.needsUpdate=!0,kt=!0}}kt===!0&&(ne.updateMultisampleRenderTarget(At),ne.updateRenderTargetMipmap(At))}y.setRenderTarget(Ct,Nt,Kt),y.setClearColor(et,vt),Me!==void 0&&(V.viewport=Me),y.toneMapping=jt}function Gi(C,z,j){let V=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,At=C.length;Y<At;Y++){let Vt=C[Y],{object:Ct,geometry:Nt,group:Kt}=Vt,jt=Vt.material;jt.allowOverride===!0&&V!==null&&(jt=V),Ct.layers.test(j.layers)&&ir(Ct,z,j,Nt,jt,Kt)}}function ir(C,z,j,V,Y,At){R!==null&&Y.isNodeMaterial&&R.setObject(C,Y),C.onBeforeRender(y,z,j,V,Y,At),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(y,z,j,V,C,At),Y.transparent===!0&&Y.side===oi&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,y.renderBufferDirect(j,z,V,Y,C,At),Y.side=Ui,Y.needsUpdate=!0,y.renderBufferDirect(j,z,V,Y,C,At),Y.side=oi):y.renderBufferDirect(j,z,V,Y,C,At),C.onAfterRender(y,z,j,V,Y,At)}function cs(C){let z=0;for(let j of C)j.texture!==null&&z++;return z}function ki(C,z,j){z.isScene!==!0&&(z=oe);let V=te.get(C),Y=E.state.lights,At=E.state.shadowsArray,Vt=Y.state.version,Ct=rt.getParameters(C,Y.state,At,z,j,E.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Ct),Kt=V.programs;V.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;V.envMap=D.get(C.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Kt===void 0&&(C.addEventListener("dispose",ve),Kt=new Map,V.programs=Kt,V.programVariants=new Map);let Me=Kt.get(Nt);if(Me!==void 0){if(V.currentProgram===Me&&V.lightsStateVersion===Vt)return Vi(C,Ct),Me}else Ct.uniforms=rt.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,j,Ct),C.onBeforeCompile(Ct,y),Me=rt.acquireProgram(Ct,Nt),Kt.set(Nt,Me),V.uniforms=Ct.uniforms;let kt=V.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=it.uniform),Vi(C,Ct),V.needsLights=hs(C),V.lightsStateVersion=Vt,V.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.sunLights.value=Y.state.sun,kt.sunLightShadows.value=Y.state.sunShadow,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,kt.sunShadowCascade.value=Y.state.sunShadowCascade,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=cs(E.state.lightProbeGridArray),V.currentProgram=Me,V.uniformsList=null,Me}function wl(C,z,j,V,Y){let At=te.get(C),Vt=At.currentProgram.id+","+V+","+Y,Ct=At.programVariants.get(Vt);return Ct===void 0?(Ct=ki(C,z,j),At.programVariants.set(Vt,Ct)):(At.currentProgram=Ct,At.uniformsList=null,At.outputColorSpace=V,At.toneMapping=Y),Ct}function We(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Zs.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Vi(C,z){let j=te.get(C);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function sr(C,z,j,V,Y){z.isScene!==!0&&(z=oe),ne.resetTextureUnits();let At=z.fog,Vt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,Ct=q===null?y.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Pe.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Kt=D.get(V.envMap||Vt,Nt),jt=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Me=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),kt=!!j.morphAttributes.position,Se=!!j.morphAttributes.normal,Be=!!j.morphAttributes.color,Ue=li;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ue=y.toneMapping);let O=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$=O!==void 0?O.length:0,K=te.get(V),It=E.state.lights;if(yt===!0&&(Tt===!0||C!==Q)){let qt=C===Q&&V.id===W;it.setState(V,C,qt)}let St=!1,Bt=!1;V.version===K.__version?K.needsLights&&K.lightsStateVersion!==It.state.version||Y.isBatchedMesh&&K.batching===!1||!Y.isBatchedMesh&&K.batching===!0||Y.isBatchedMesh&&K.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&K.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&K.instancing===!1||!Y.isInstancedMesh&&K.instancing===!0||Y.isSkinnedMesh&&K.skinning===!1||!Y.isSkinnedMesh&&K.skinning===!0||Y.isInstancedMesh&&K.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&K.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&K.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&K.instancingMorph===!1&&Y.morphTexture!==null||K.envMap!==Kt||V.fog===!0&&K.fog!==At||K.numClippingPlanes!==void 0&&(K.numClippingPlanes!==it.numPlanes||K.numIntersection!==it.numIntersection)||K.vertexAlphas!==jt||K.vertexTangents!==Me||K.morphTargets!==kt||K.morphNormals!==Se||K.morphColors!==Be||K.morphTargetsCount!==$||K.numLightProbeGrids!==cs(E.state.lightProbeGridArray)?St=!0:(K.outputColorSpace!==Ct||K.toneMapping!==Ue)&&(Bt=!0):(St=!0,K.__version=V.version);let ue=K.currentProgram;(St===!0||Bt===!0)&&(ue=Bt===!0?wl(V,z,Y,Ct,Ue):ki(V,z,Y),R&&V.isNodeMaterial&&R.onUpdateProgram(V,ue,K));let ge=!1,nt=!1,Lt=!1,gt=ue.getUniforms(),Jt=K.uniforms;if(Mt.useProgram(ue.program)&&(ge=!0,nt=!0,Lt=!0),V.id!==W&&(W=V.id,nt=!0),ge||Q!==C){Mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),gt.setValue(G,"projectionMatrix",C.projectionMatrix),gt.setValue(G,"viewMatrix",C.matrixWorldInverse);let fe=gt.map.cameraPosition;fe!==void 0&&fe.setValue(G,Ot.setFromMatrixPosition(C.matrixWorld)),me.logarithmicDepthBuffer&&gt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,nt=!0,Lt=!0)}if(K.needsLights&&(It.state.sunShadowMap.length>0&&gt.setValue(G,"sunShadowMap",It.state.sunShadowMap,ne),It.state.directionalShadowMap.length>0&&gt.setValue(G,"directionalShadowMap",It.state.directionalShadowMap,ne),It.state.spotShadowMap.length>0&&gt.setValue(G,"spotShadowMap",It.state.spotShadowMap,ne),It.state.pointShadowMap.length>0&&gt.setValue(G,"pointShadowMap",It.state.pointShadowMap,ne)),Y.isSkinnedMesh){gt.setOptional(G,Y,"bindMatrix"),gt.setOptional(G,Y,"bindMatrixInverse");let qt=Y.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),gt.setValue(G,"boneTexture",qt.boneTexture,ne))}Y.isBatchedMesh&&(gt.setOptional(G,Y,"batchingTexture"),gt.setValue(G,"batchingTexture",Y._matricesTexture,ne),gt.setOptional(G,Y,"batchingIdTexture"),gt.setValue(G,"batchingIdTexture",Y._indirectTexture,ne),gt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&gt.setValue(G,"batchingColorTexture",Y._colorsTexture,ne));let Ae=j.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0)&&B.update(Y,j,ue),(nt||K.receiveShadow!==Y.receiveShadow)&&(K.receiveShadow=Y.receiveShadow,gt.setValue(G,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(Jt.envMapIntensity.value=z.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=I_()),nt){if(gt.setValue(G,"toneMappingExposure",y.toneMappingExposure),K.needsLights&&ch(Jt,Lt),At&&V.fog===!0&&xt.refreshFogUniforms(Jt,At),xt.refreshMaterialUniforms(Jt,V,Et,Yt,E.state.transmissionRenderTarget[C.id]),K.needsLights&&K.numLightProbeGrids>0){let qt=M,fe=0;for(let Ke of E.state.lightProbeGridArray)Ke.texture!==null&&(qt.textures[fe]=Ke.texture,qt.min[fe]=Ke.boundingBox.min,qt.max[fe]=Ke.boundingBox.max,qt.resolution[fe]=Ke.resolution,qt.intensity[fe]=Ke.intensity,fe++);for(let Ke in qt)qt[Ke].length=fe;Jt.probesSH.value=qt.textures,Jt.probesMin.value=qt.min,Jt.probesMax.value=qt.max,Jt.probesResolution.value=qt.resolution,Jt.probesIntensity.value=qt.intensity}Zs.upload(G,We(K),Jt,ne)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Zs.upload(G,We(K),Jt,ne),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(G,"center",Y.center),gt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),gt.setValue(G,"normalMatrix",Y.normalMatrix),gt.setValue(G,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let qt=V.uniformsGroups;for(let fe=0,Ke=qt.length;fe<Ke;fe++){let Re=qt[fe];Rt.update(Re,ue),Rt.bind(Re,ue)}}return ue}function ch(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function hs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,z,j){let V=te.get(C);V.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),te.get(C.texture).__webglTexture=z,te.get(C.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let j=te.get(C);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,j=0){q=C,H=z,F=j;let V=null,Y=!1,At=!1;if(C){let Ct=te.get(C);if(Ct.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(G.FRAMEBUFFER,Ct.__webglFramebuffer),st.copy(C.viewport),ut.copy(C.scissor),Gt=C.scissorTest,Mt.viewport(st),Mt.scissor(ut),Mt.setScissorTest(Gt),W=-1;return}else if(Ct.__webglFramebuffer===void 0)ne.setupRenderTarget(C);else if(Ct.__hasExternalTextures)ne.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let jt=C.depthTexture;if(Ct.__boundDepthTexture!==jt){if(jt!==null&&te.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Kt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?V=Kt[z][j]:V=Kt[z],Y=!0):C.samples>0&&ne.useMultisampledRTT(C)===!1?V=te.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?V=Kt[j]:V=Kt,st.copy(C.viewport),ut.copy(C.scissor),Gt=C.scissorTest}else st.copy(Qt).multiplyScalar(Et).round(),ut.copy(ye).multiplyScalar(Et).round(),Gt=he;if(j!==0&&(V=T),Mt.bindFramebuffer(G.FRAMEBUFFER,V)&&Mt.drawBuffers(C,V),Mt.viewport(st),Mt.scissor(ut),Mt.setScissorTest(Gt),Y){let Ct=te.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,j)}else if(At){let Ct=z;for(let Nt=0;Nt<C.textures.length;Nt++){let Kt=te.get(C.textures[Nt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Nt,Kt.__webglTexture,j,Ct)}}else if(C!==null&&j!==0){let Ct=te.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ct.__webglTexture,j)}W=-1};function rr(C){let z=te.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=me.textureFormatReadable(C.format),z.__typeReadable=me.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,j,V,Y,At,Vt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Kt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Nt);try{let jt=C.textures[Ct],Me=jt.format,kt=jt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let Se=rr(jt);if(Se.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-V&&j>=0&&j<=C.height-Y&&G.readPixels(z,j,V,Y,ht.convert(Me),ht.convert(kt),At)}finally{Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(C,z,j,V,Y,At,Vt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Nt=Nt[Vt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(z>=0&&z<=C.width-V&&j>=0&&j<=C.height-Y){let Kt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Nt);let jt=C.textures[Ct],Me=jt.format,kt=jt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ct);let Se=rr(jt);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Be),G.bufferData(G.PIXEL_PACK_BUFFER,At.byteLength,G.STREAM_READ),G.readPixels(z,j,V,Y,ht.convert(Me),ht.convert(kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Kt);let Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lu(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Be),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,At),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Be),G.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,j=0){let V=Math.pow(2,-j),Y=Math.floor(C.image.width*V),At=Math.floor(C.image.height*V),Vt=z!==null?z.x:0,Ct=z!==null?z.y:0;ne.setTexture2D(C,0),Mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,Vt,Ct,Y,At),Mt.unbindTexture()},this.copyTextureToTexture=function(C,z,j=null,V=null,Y=0,At=0){let Vt,Ct,Nt,Kt,jt,Me,kt,Se,Be,Ue=C.isCompressedTexture?C.mipmaps[At]:C.image;if(j!==null)Vt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Kt=j.min.x,jt=j.min.y,Me=j.isBox3?j.min.z:0;else{let gt=Math.pow(2,-Y);Vt=Math.floor(C.width*gt),Ct=Math.floor(C.height*gt),C.isDataArrayTexture?Nt=Ue.depth:C.isData3DTexture?Nt=Math.floor(Ue.depth*gt):Nt=1,Kt=0,jt=0,Me=0}V!==null?(kt=V.x,Se=V.y,Be=V.z):(kt=0,Se=0,Be=0);let O=ht.convert(z.format),$=ht.convert(z.type),K;z.isData3DTexture?(ne.setTexture3D(z,0),K=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ne.setTexture2DArray(z,0),K=G.TEXTURE_2D_ARRAY):(ne.setTexture2D(z,0),K=G.TEXTURE_2D),Mt.activeTexture(G.TEXTURE0),Mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Mt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let It=Mt.getParameter(G.UNPACK_ROW_LENGTH),St=Mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Bt=Mt.getParameter(G.UNPACK_SKIP_PIXELS),ue=Mt.getParameter(G.UNPACK_SKIP_ROWS),ge=Mt.getParameter(G.UNPACK_SKIP_IMAGES);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,Ue.width),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ue.height),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Kt),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,jt),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,Me);let nt=C.isDataArrayTexture||C.isData3DTexture,Lt=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let gt=te.get(C),Jt=te.get(z),Ae=te.get(gt.__renderTarget),qt=te.get(Jt.__renderTarget);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ae.__webglFramebuffer),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let fe=0;fe<Nt;fe++)nt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(C).__webglTexture,Y,Me+fe),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(z).__webglTexture,At,Be+fe)),G.blitFramebuffer(Kt,jt,Kt+Vt,jt+Ct,kt,Se,kt+Vt,Se+Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||te.has(C)){let gt=te.get(C),Jt=te.get(z);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,I),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let Ae=0;Ae<Nt;Ae++)nt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gt.__webglTexture,Y,Me+Ae):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gt.__webglTexture,Y),Lt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.__webglTexture,At,Be+Ae):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Jt.__webglTexture,At),Y!==0?G.blitFramebuffer(Kt,jt,Kt+Vt,jt+Ct,kt,Se,kt+Vt,Se+Ct,G.COLOR_BUFFER_BIT,G.NEAREST):Lt?G.copyTexSubImage3D(K,At,kt,Se,Be+Ae,Kt,jt,Vt,Ct):G.copyTexSubImage2D(K,At,kt,Se,Kt,jt,Vt,Ct);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Lt?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(K,At,kt,Se,Be,Vt,Ct,Nt,O,$,Ue.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(K,At,kt,Se,Be,Ue.width,Ue.height,Nt,O,Ue.data):G.texSubImage3D(K,At,kt,Se,Be,Vt,Ct,Nt,O,$,Ue):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,At,kt,Se,Vt,Ct,O,$,Ue.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,At,kt,Se,Ue.width,Ue.height,O,Ue.data):G.texSubImage2D(G.TEXTURE_2D,At,kt,Se,Vt,Ct,O,$,Ue);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,It),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Bt),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,ue),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge),At===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(K),Mt.unbindTexture()},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&ne.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ne.setTextureCube(C,0):C.isData3DTexture?ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ne.setTexture2DArray(C,0):ne.setTexture2D(C,0),Mt.unbindTexture()},this.resetState=function(){H=0,F=0,q=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var aa=new U;function Gn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(t),aa[n]=0,aa.normalize();let c=.5*a/(a+o),u=1-aa.angleTo(i)/l;return Math.sign(aa[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ks=class i extends ai{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,f=this.attributes.normal.array,_=this.attributes.uv.array,v=p.length/6,m=new U,d=.5/a;for(let h=0,g=0;h<p.length;h+=3,g+=2)switch(l.fromArray(p,h),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),p[h+0]=u.x*Math.sign(l.x)+c.x*r,p[h+1]=u.y*Math.sign(l.y)+c.y*r,p[h+2]=u.z*Math.sign(l.z)+c.z*r,f[h+0]=c.x,f[h+1]=c.y,f[h+2]=c.z,Math.floor(h/v)){case 0:m.set(1,0,0),_[g+0]=Gn(m,c,"z","y",r,n),_[g+1]=1-Gn(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),_[g+0]=1-Gn(m,c,"z","y",r,n),_[g+1]=1-Gn(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),_[g+0]=1-Gn(m,c,"x","z",r,t),_[g+1]=Gn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),_[g+0]=1-Gn(m,c,"x","z",r,t),_[g+1]=1-Gn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),_[g+0]=1-Gn(m,c,"x","y",r,t),_[g+1]=1-Gn(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),_[g+0]=Gn(m,c,"x","y",r,t),_[g+1]=1-Gn(m,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Qs=!1,Tl=7,be=()=>(Tl=Tl*16807%2147483647,Tl/2147483647),Ft=(i,t)=>i+be()*(t-i);function Bi(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new ri(e);return n.wrapS=n.wrapT=1e3,n.anisotropy=8,n.colorSpace=Qe,n}var bi={nieve:{value:0},moja:{value:0}},la=i=>(i.onBeforeCompile=t=>{t.uniforms.uNieve=bi.nieve,t.uniforms.uMoja=bi.moja,t.fragmentShader=`uniform float uNieve,uMoja;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{float nv=inverseTransformDirection(normal,viewMatrix).y;float k=uNieve*smoothstep(.3,.8,nv);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*uMoja),vec3(.66,.72,.82),k*.93);${i.isMeshStandardMaterial?"roughnessFactor=mix(roughnessFactor,.32,uMoja*smoothstep(.7,.95,nv)*(1.-uNieve));":""}}`)},i.customProgramCacheKey=()=>"clima"+i.type,i),Sl=i=>`rgb(${i|0},${i|0},${i|0})`,fi={grass:Bi(1024,(i,t)=>{i.fillStyle="#d2d2d2",i.fillRect(0,0,t,t);for(let e=0;e<260;e++){let n=be()>.5?255:135,s=be()*t,r=be()*t,a=Ft(20,80);i.fillStyle=`rgba(${n},${n},${n*.75},.5)`;for(let o=0;o<a*3;o++){let l=be()*6.3,c=Math.sqrt(be())*a;i.fillRect((s+Math.cos(l)*c+t)%t&-4,(r+Math.sin(l)*c+t)%t&-4,4,4)}}for(let e=0;e<3e4;e++){let n=be()>.5?Ft(200,255):Ft(90,150);i.fillStyle=`rgba(${n},${n},${n*.7},.55)`,i.fillRect(be()*t&-2,be()*t&-2,2,Ft(4,9))}}),leaf:Bi(256,(i,t)=>{i.fillStyle="#6e6e6e",i.fillRect(0,0,t,t);for(let e=0;e<2600;e++){let n=(be()<.4?Ft(70,130):Ft(150,255))*(.75+.25*e/2600);i.fillStyle=`rgb(${n|0},${n|0},${n*.8|0})`,i.beginPath();let s=be()*t,r=be()*t,a=Ft(4,8);i.ellipse(s,r,a,a*.5,be()*6.3,0,7),i.fill()}}),stone:Bi(512,(i,t)=>{i.fillStyle="#6d665c",i.fillRect(0,0,t,t);let e=32;for(let n=0;n<t/e;n++){let s=-Ft(0,40);for(;s<t;){let r=Ft(34,84),a=Ft(165,250);i.fillStyle=`rgb(${a},${a*.95|0},${a*.86|0})`,i.beginPath(),i.roundRect(s+2,n*e+2,r-4,e-4,8),i.fill(),i.fillStyle="rgba(0,0,0,.12)",i.fillRect(s+4,n*e+e-9,r-8,4);for(let o=0;o<9;o++)i.fillStyle=`rgba(60,50,40,${be()*.25})`,i.fillRect(s+Ft(3,r-6),n*e+Ft(3,e-6),3,3);s+=r}}}),roof:Bi(256,(i,t)=>{i.fillStyle="#7a7a7a",i.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let n=0;n<9;n++){let s=Ft(170,255),r=i.createLinearGradient(n*32,0,n*32+32,0);r.addColorStop(0,Sl(s*.55)),r.addColorStop(.5,Sl(s)),r.addColorStop(1,Sl(s*.5)),i.fillStyle=r,i.beginPath(),i.roundRect(n*32+1,e*32,30,31,[0,0,12,12]),i.fill()}}),wood:Bi(256,(i,t)=>{for(let e=0;e<8;e++){let n=Ft(180,245);i.fillStyle=Sl(n),i.fillRect(e*32,0,31,t),i.fillStyle="#555",i.fillRect(e*32+30,0,2,t);for(let s=0;s<26;s++)i.fillStyle=`rgba(40,25,10,${be()*.2})`,i.fillRect(e*32+Ft(0,28),Ft(0,t),1.5,Ft(20,90))}}),soil:Bi(256,(i,t)=>{i.fillStyle="#bbb",i.fillRect(0,0,t,t);for(let e=0;e<9e3;e++)i.fillStyle=`rgba(${be()>.5?255:20},${be()>.5?230:20},200,${be()*.3})`,i.fillRect(be()*t,be()*t,Ft(1,4),Ft(1,3))}),gravel:Bi(256,(i,t)=>{i.fillStyle="#b5b0a6",i.fillRect(0,0,t,t);for(let e=0;e<7e3;e++){let n=Ft(130,255);i.fillStyle=`rgba(${n},${n},${n*.94},.75)`,i.beginPath(),i.arc(be()*t,be()*t,Ft(.8,2.6),0,7),i.fill()}}),solar:Bi(256,(i,t)=>{i.fillStyle="#16305e",i.fillRect(0,0,t,t),i.strokeStyle="#7f9fd0",i.lineWidth=2;for(let e=0;e<=8;e++)i.beginPath(),i.moveTo(e*32,0),i.lineTo(e*32,t),i.moveTo(0,e*32),i.lineTo(t,e*32),i.stroke();i.strokeStyle="#e8eef5",i.lineWidth=7,i.strokeRect(0,0,t,t)})},L_={grass:30,leaf:3.4,stone:4.2,roof:3.2,wood:3,soil:5,gravel:4,solar:2.4},$e=i=>{if((i.roughness??1)<=.3)return new Hs(i);let{roughness:t,metalness:e,...n}=i;return new zr(n)},os={},oa=new ie,zi=new U,bl=new U,D_=new _e,N_=new ce,U_=new wn,F_=new On,O_=new U,B_=new U,rn=new Float64Array(9),an=new Float64Array(9),El=new Float64Array(6),Tf=(i,t)=>{let e=Math.max(t,i.m*2);for(let[n,s,r]of[["p",Float32Array,3],["n",Int8Array,4],["c",Uint16Array,4],["u",Float32Array,2]]){let a=new s(e*r);i[n]&&a.set(i[n]),i[n]=a}i.m=e},z_=i=>os[i]||(Tf(os[i]={k:0,m:0},i==="plain"||i==="leaf"?4e5:3e4),os[i]);function ot(i,t,e,n,s,r,a={}){let o=i.liso||/Cylinder|Cone|Sphere|Torus|Capsule|Lathe/.test(i.type)||a.sm,l=D_.compose(O_.set(n,s,r),U_.setFromEuler(F_.set(a.rx||0,a.ry||0,a.rz||0,"YXZ")),B_.set(a.sx||1,a.sy||1,a.sz||1));a.pre&&l.multiply(a.pre),a.in&&l.premultiply(a.in);let c=l.elements,u=N_.getNormalMatrix(l).elements,p=z_(t,i),f=i.attributes.position.array,_=i.attributes.normal&&i.attributes.normal.array,v=i.attributes.uv&&i.attributes.uv.array,m=i.index&&i.index.array,d=1/(L_[t]||1),h=m?m.length:f.length/3,g=p.k;g+h>p.m&&Tf(p,g+h);let S=p.p,M=p.n,A=p.c,E=p.u;p.k=g+h,oa.set(e),a.j&&oa.offsetHSL(Ft(-.02,.02)*a.j,0,Ft(-.05,.05)*a.j);let x=Math.min(1,oa.r)*65535,b=Math.min(1,oa.g)*65535,L=Math.min(1,oa.b)*65535,y=a.uv,P=t==="roof";for(let R=0;R<h;R+=3){for(let T=0;T<3;T++){let I=(m?m[R+T]:R+T)*3,N=T*3,H=f[I],F=f[I+1],q=f[I+2];if(rn[N]=c[0]*H+c[4]*F+c[8]*q+c[12],rn[N+1]=c[1]*H+c[5]*F+c[9]*q+c[13],rn[N+2]=c[2]*H+c[6]*F+c[10]*q+c[14],o){let W=_[I],Q=_[I+1],st=_[I+2],ut=u[0]*W+u[3]*Q+u[6]*st,Gt=u[1]*W+u[4]*Q+u[7]*st,et=u[2]*W+u[5]*Q+u[8]*st,vt=1/(Math.sqrt(ut*ut+Gt*Gt+et*et)||1);an[N]=ut*vt,an[N+1]=Gt*vt,an[N+2]=et*vt}y&&(El[T*2]=v[I/3*2],El[T*2+1]=v[I/3*2+1])}if(!o){let T=rn[3]-rn[0],I=rn[4]-rn[1],N=rn[5]-rn[2],H=rn[6]-rn[0],F=rn[7]-rn[1],q=rn[8]-rn[2],W=I*q-N*F,Q=N*H-T*q,st=T*F-I*H,ut=1/(Math.sqrt(W*W+Q*Q+st*st)||1);an[0]=an[3]=an[6]=W*ut,an[1]=an[4]=an[7]=Q*ut,an[2]=an[5]=an[8]=st*ut}for(let T=0;T<9;T+=3,g++){let I=rn[T],N=rn[T+1],H=rn[T+2],F=Math.abs(an[T]),q=Math.abs(an[T+1]),W=Math.abs(an[T+2]),Q=g*3,st=g*4,ut=g*2;S[Q]=I,S[Q+1]=N,S[Q+2]=H,M[st]=an[T]*127,M[st+1]=an[T+1]*127,M[st+2]=an[T+2]*127,A[st]=x,A[st+1]=b,A[st+2]=L,A[st+3]=65535,y?(E[ut]=El[T/3*2],E[ut+1]=El[T/3*2+1]):P?(E[ut]=(F>=W?H:I)*d,E[ut+1]=N*d*1.6):q>F&&q>W?(E[ut]=I*d,E[ut+1]=H*d):(E[ut]=(F>W?H:I)*d,E[ut+1]=N*d)}}}var ke=(i,t,e)=>new ai(i,t,e),Le=(i,t,e,n=.38)=>{let s=new Ks(i,t,e,1,Math.min(i,t,e)*n);return s.liso=1,s},Ht=(i,t=10,e=8)=>new Ge(i,t,e),de=(i,t)=>new _n(i,t,3,9),Ve=(i,t,e,n=14)=>new sn(i,t,e,n),k=(i,t,e,n,s,r,a,o,l)=>ot((i==="plain"||i==="emi")&&Math.min(e,n,s)>=.28?Le(e,n,s):ke(e,n,s),i,t,r,a+n/2,o,l),zt=(i,t,e,n,s,r,a,o,l={})=>ot(Ve(e,n,s,l.n),i,t,r,a+s/2,o,l);function Mn(i,t,e,n,s,r={}){let a=t>.75&&!r.duro,o=new Bs(t,a?2:r.duro||t<.4?t<.3&&!r.duro?0:1:Math.max(1,r.d||0)),l=o.attributes.position,c=o.attributes.normal,u=(p,f,_)=>{let v=Math.sin(p*12.9+f*78.2+_*37.7+e*3+s)*43758.5;return v-Math.floor(v)};for(let p=0;p<l.count;p++){zi.fromBufferAttribute(l,p);let f=1+(u(Math.round(zi.x*50/t),Math.round(zi.y*50/t),Math.round(zi.z*50/t))-.5)*(a?.3:.35);r.duro||(bl.copy(zi).normalize(),c.setXYZ(p,bl.x,bl.y,bl.z)),l.setXYZ(p,zi.x*f,zi.y*f*(r.f||.9),zi.z*f)}ot(o,a?"leaf":"plain",i,e,n,s,{j:1,sm:!r.duro&&!/^#(b9b2a5|8f887c)$/.test(i),...r})}function rh(i,t,e,n,s,r,a,o){let l=Math.hypot(n/2,s)+.7,c=Math.atan2(s,n/2);for(let u of[1,-1])ot(ke(e,.3,l),i,t,r,a+s/2-.1,o+u*(n/4+.15),{rx:u*c});zt(i,t,.25,.25,e,r,a+s-e/2+.12,o,{rz:Math.PI/2,n:8})}function js(i,t,e,n,s,r,a,o){let l=new Cn;l.moveTo(-e/2,0),l.lineTo(e/2,0),l.lineTo(0,n);let c=new yi(l,{depth:s,bevelEnabled:!1});ot(c,i,t,r,a,o-0,{ry:Math.PI/2})}function wf(i,t){Qs=t,Tl=7;for(let y in os)delete os[y];let e=new ze,n=[],s=[],r="#7fa348";{let y=new Bn(620,620,Qs?100:160,Qs?100:160);y.rotateX(-Math.PI/2);let P=y.attributes.position;for(let I=0;I<P.count;I++)P.setY(I,Ln(P.getX(I),P.getZ(I))-.42);y.computeVertexNormals();let R=y.attributes.uv;for(let I=0;I<R.count;I++)R.setXY(I,P.getX(I)/30,P.getZ(I)/30);let T=new ee(y,la($e({map:fi.grass,color:"#8bb052",roughness:1})));T.receiveShadow=!0,e.add(T)}e.add(G_()),X_(e,n);let a=(y,P,R,T)=>{k("stone","#c4bba9",y,3,P,R,0,T),k("stone","#e2dccf",y+.3,.35,P+.3,R,3,T)};a(100,1.3,0,-38),a(1.3,60,-50,-8),a(1.3,12,-50,32),Ef(-50,24,1),Ef(-33,38,0),a(1.3,76,50,0),a(15,1.3,-42.5,38),a(27,1.3,-17.5,38),a(46,1.3,27,38);for(let[y,P]of[[-50,-38],[50,-38],[-50,38],[50,38]]){zt("stone","#c9bfac",2.5,2.9,6.4,y,0,P,{n:22}),zt("stone","#e2dacb",2.95,2.6,.7,y,6.3,P,{n:22});for(let R=0;R<9;R++){let T=R/9*6.283;k("stone","#d8cfbf",.95,.9,.6,y+Math.cos(T)*2.55,6.95,P+Math.sin(T)*2.55,{ry:-T+1.57})}zt("plain","#444",.12,.12,1.6,y,6.7,P),s.push([y*.94,4.6,P*.93])}for(let y of[-1,1])zt("stone","#c9bfac",1.25,1.45,5,y*4.4,0,38,{n:18}),ot(Ht(1.35,16,8),"stone","#e2dacb",y*4.4,5,38,{sy:.7}),s.push([y*4.4,5.7,37]);let o=0,l=-26;k("stone","#ecd9b2",19,7,11,o,0,l),rh("roof","#e0714c",21,13.4,5,o,7,l),js("stone","#ecd9b2",11,4.6,.6,o-9.4,7,l),js("stone","#ecd9b2",11,4.6,.6,o+8.8,7,l),k("stone","#ecd9b2",8,8,7,o+3.5,0,l+7);{let y=Math.hypot(4,3.4)+.7,P=Math.atan2(3.4,4);for(let T of[1,-1])ot(ke(y,.3,9.4),"roof","#e0714c",o+3.5+T*2.15,9.6,l+6.4,{rz:-T*P});let R=new Cn;R.moveTo(-4,0),R.lineTo(4,0),R.lineTo(0,3.3),ot(new yi(R,{depth:.5,bevelEnabled:!1}),"stone","#ecd9b2",o+3.5,8,l+10)}let c=(y,P,R,T=1.5,I=1.7,N=0)=>{k("wood","#6b4527",T+.5,I+.5,.25,y,P,R,{ry:N}),k("emi","#ffcf7a",T,I,.32,y,P+.25,R,{ry:N}),k("wood","#6b4527",.1,I,.38,y,P+.25,R,{ry:N}),k("wood","#6b4527",T,.1,.38,y,P+.25+I/2,R,{ry:N});let H=Math.cos(N),F=Math.sin(N);for(let q of[-1,1])k("wood","#3f8a6a",T*.42,I+.4,.14,y+q*H*(T*.8),P+.05,R-q*F*(T*.8)+(N?0:.16),{ry:N});if(!N){k("wood","#8a5a33",T+.3,.32,.45,y,P-.3,R+.35);for(let q=0;q<6;q++)ot(Ht(.15,7,5),"plain",["#e8455a","#ffd23f","#fff"][q%3],y-T/2+.1+q*T/5.5,P+.12,R+.4)}};c(o+1.7,5.2,l+10.5),c(o+5.3,5.2,l+10.5),c(o+5.4,1.4,l+10.5,1.6,2),k("wood","#5b3518",2.1,3.6,.3,o+2.2,.1,l+10.5),k("stone","#cfc6b4",3,.3,1.6,o+2.2,0,l+11.2);for(let y of[-7.6,-4.6,-1.8])c(o+y,1.6,l+5.55);for(let y of[-3,0,3])for(let P of[-1,1])c(o+P*9.55,2.6,l+y,1.4,1.7,Math.PI/2);for(let y of[-9,-5.3,-1.4])k("wood","#7a4e2b",.4,3.7,.4,o+y,0,l+10);ot(ke(9,.25,6),"roof","#e0714c",o-5.2,4.5,l+7.6,{rx:.22}),k("wood","#8a5a33",3,.18,1.4,o-5.3,1.1,l+7.6);for(let y of[-1.1,1.1])k("wood","#6b4527",.15,1.1,1.1,o-5.3+y,0,l+7.6);for(let y of[6.2,9])k("wood","#a06d40",2.6,.6,.6,o-5.3,0,l+y);k("stone","#b8a68a",1.8,5.4,1.8,o-5.5,9,l-1.6),k("stone","#ddd",2.2,.4,2.2,o-5.5,14.4,l-1.6),s.push([o-5,3.6,l+8],[o+3.6,4.6,l+11.5]);{let y=Math.atan2(5,6.7);for(let P=0;P<4;P++)for(let R=0;R<2;R++)ot(ke(1.75,.12,2.5),"solar","#fff",o-8.6+P*1.95,8.6+R*1.95-0,l+5.4-R*2.6,{rx:y,uv:1})}for(let y=0;y<5;y++)k("stone","#c98a68",.7,1.2+y*.45,1.1,12.6,0,l+4+y*1.1);k("stone","#c98a68",4,1.1,.7,14.5,0,l+9),k("wood","#c69558",2,.9,1.5,11,0,l+11),k("stone","#c4694a",1.8,1.2,1.3,11,.9,l+11),zt("plain","#e2a32b",.6,.9,1.3,14.6,.5,l+11.5,{rx:.5});let u=(y,P,R,T)=>{zt("wood","#7a5a3a",.22*R,.36*R,2*R,y,0,P,{n:7});let I=["#6fb844","#7fc94e","#5da23c"];for(let[N,H,F,q]of[[0,3.1,0,1.6],[.95,2.7,.4,1.15],[-.9,2.8,-.3,1.15],[.1,2.6,-1,1.05],[-.2,2.7,1,1.05],[.2,4,.1,1]])Mn(I[be()*3|0],q*R,y+N*R,H*R,P+F*R);if(T)for(let N=0;N<16;N++){let H=be()*6.3,F=Ft(1.9,4)*R,q=(1.75-Math.abs(F/R-2.9)*.5)*R;ot(Ht(.19*R,6,4),"plain",T,y+Math.cos(H)*q,F,P+Math.sin(H)*q)}},p=["#d92b1f","#f08a1c","#f4cf2e","#8d2f6b"];for(let y=0;y<4;y++)for(let P=0;P<5;P++)u(-46+P*6.2+y%2*1.2,-34+y*6.2,Ft(1,1.2),p[y]);let f=(y,P,R,T)=>{let I=Math.hypot(R-y,T-P),N=Math.atan2(-(T-P),R-y),H=Math.round(I/2.4);for(let F=0;F<=H;F++)k("wood","#8a6239",.25,1.5,.25,y+(R-y)*F/H,0,P+(T-P)*F/H);for(let F of[.55,1.1])k("wood","#a5784a",I,.18,.12,(y+R)/2,F,(P+T)/2,{ry:N})},_=(y,P,R,T)=>{f(y,P,R,P),f(y,T,R,T),f(y,P,y,T),f(R,P,R,T)};_(-47.5,-7,-34,11),_(-32,4,-19.5,11),k("wood","#d2432f",10,4.6,7,-41.5,0,-3),ot(new sn(3.95,3.95,11,26,1,!0,0,Math.PI),"roof","#b3aaa4",-41.5,4.5,-3,{in:null,rz:Math.PI/2,ry:0,sz:1});for(let y of[-1,1])ot(new sn(3.6,3.6,.3,26,1,!1,0,Math.PI),"wood","#d2432f",-41.5+y*4.85,4.5,-3,{rz:Math.PI/2});k("wood","#f3ece0",2.8,3.2,.2,-41.5,0,.6),k("wood","#8c2a20",2.4,2.9,.25,-41.5,0,.62);let v=(y,P,R,T,I,N={})=>{let H=new _e().makeRotationY(R).setPosition(y,N.y||0,P),F=(st,ut,Gt,et,vt,Dt={})=>ot(ut,"plain",st,Gt*I,et*I,vt*I,{in:H,sx:I*(Dt.x||1),sy:I*(Dt.y||1),sz:I*(Dt.z||1),rx:Dt.rx,ry:Dt.ry,rz:Dt.rz}),q=N.h||T,W=N.a||1.62,Q=N.a?1.3:1.28;F(T,Ht(.62,14,10),-.05,1.22,0,{x:1.62,y:.88,z:.86}),F(T,Ht(.55,12,9),.62,1.3,0,{x:.95,y:.98,z:.85}),F(T,Ht(.55,12,9),-.7,1.28,0,{x:.95,z:.88});for(let st of[-.72,.66])for(let ut of[-.27,.27])F(N.p||T,de(.13,.5),st,.68,ut),F("#2a211c",Ve(.12,.14,.16,8),st,.08,ut);F(T,de(N.a?.27:.3,N.a?.85:.35),N.a?1:.98,N.a?1.72:1.5,0,{rz:N.a?-.5:-.95}),F(q,Ht(.32,12,9),Q,W+.02,0,{x:1.05,z:.88}),F(q,de(.18,.26),Q+.32,W-.12,0,{rz:-1.25}),F("#5a3d34",Ht(.13,8,6),Q+.55,W-.2,0,{z:1.2});for(let st of[-1,1])F(q,Ht(.15,8,6),Q-.12,W+.27,st*.3,{x:.55,y:.7,z:1.4,rx:st*.4}),F("#120d0b",Ht(.055,6,5),Q+.2,W+.1,st*.24);if(F(q,de(.05,.6),-1.22,1.05,0,{rz:-.25}),N.m){F(N.m,Ht(.42,10,8),-.35,1.42,.2,{y:.85,z:.92}),F(N.m,Ht(.33,10,8),.5,1.35,-.24,{y:.9,z:.9});for(let st of[-1,1])F("#e9dcc0",new ln(.06,.25,6),Q-.1,W+.42,st*.2)}if(N.a&&T!=="#e8963a"&&F("#2b1a12",de(.1,.75),.86,1.95,0,{rz:-.5}),N.lana)for(let st=0;st<26;st++){let ut=st*2.4,Gt=st/26*2-1,et=Math.sqrt(1-Gt*Gt);F(T,Ht(.24,7,5),Gt*.95,1.25+Math.sin(ut)*et*.42,Math.cos(ut)*et*.46)}};v(-44,5,.6,"#f2ede4",1.15,{m:"#3b2a20",h:"#3b2a20"}),v(-39,8,2.6,"#f2ede4",1.15,{m:"#3b2a20"}),v(-37,3.6,-.6,"#8a5430",1.15,{a:1.9});for(let[y,P,R]of[[-44.5,9.5,1],[-41.6,5.6,3],[-36,9.4,4.4]])v(y,P,R,"#efe9dc",.72,{h:"#3a3430",p:"#3a3430",lana:1});k("soil","#8a6b4a",12.4,.1,7,-25.8,.05,7.5),k("wood","#c08a4e",4.4,2.6,3.2,-29,.8,6.6);for(let y of[-1.9,1.9])for(let P of[-1.3,1.3])k("wood","#7a5230",.25,.8,.25,-29+y,0,6.6+P);ot(ke(5.2,.25,4.2),"wood","#3f7d3a",-29,3.6,6.6,{rx:.16}),k("plain","#2b1a10",.9,1.1,.1,-28,1,8.25),ot(ke(.8,.1,2.4),"wood","#a5784a",-28,.5,9.2,{rx:.45});let m=(y,P,R,T,I=1,N)=>{let H=new _e().makeRotationY(R).setPosition(y,N?.05:0,P),F=(q,W,Q,st,ut,Gt={})=>ot(W,"plain",q,Q*I,st*I,ut*I,{in:H,sx:I*(Gt.x||1),sy:I*(Gt.y||1),sz:I*(Gt.z||1),rz:Gt.rz});F(T,Ht(.3,11,8),0,N?.3:.5,0,{x:1.35,y:.95}),F(T,Ht(.2,8,6),-.36,N?.42:.68,0,{x:1.1,y:1.1,z:.6,rz:-.7}),F(T,de(.11,.2),.3,N?.6:.78,0,{rz:-.25}),F(T,Ht(.15,9,7),.36,N?.8:.98,0),F(N?"#f2a332":"#f2b632",new ln(.055,.2,6),.55,N?.77:.95,0,{rz:-1.57});for(let q of[-1,1])F(T,Ht(.2,8,6),-.04,N?.36:.54,q*.24,{x:1.2,y:.7,z:.4});if(!N){F("#e0302a",Ht(.08,7,5),.36,1.13,0,{x:1.5,y:1.2,z:.5}),F("#e0302a",Ht(.05,6,5),.44,.84,0,{y:1.4});for(let q of[-.1,.1])F("#e0a030",Ve(.025,.025,.3,5),.02,.14,q)}};for(let y=0;y<9;y++)m(Ft(-26,-20.5),Ft(5,10.4),y*1.3,["#c4622d","#f8f1e4","#8a4520"][y%3],1.05);for(let[y,P]of[[-30.5,-4.6],[-27.6,-4.6],[-30.5,-1.7],[-27.6,-1.7],[-29,-3.2]])zt("wood","#e0b44c",1.15,1.15,1.7,y,y===-29?1.75:.1,P,{n:14});zt("stone","#cfd3d6",1.9,1.9,9,-22.6,0,-3.6,{n:18}),ot(new Ge(1.9,16,8,0,6.3,0,1.57),"plain","#b9bfc4",-22.6,9,-3.6,{flat:!1});{let y=new Cn;for(let T=0;T<=40;T++){let I=T/40*Math.PI*2,N=1+.1*Math.sin(I*3)+.07*Math.cos(I*5);y[T?"lineTo":"moveTo"](Math.cos(I)*8.6*N,Math.sin(I)*6.3*N)}let P=new zs(y,1),R=new ee(P,$e({color:"#2f86a8",roughness:.12,metalness:.35}));R.rotation.x=-Math.PI/2,R.position.set(-37,.14,27),R.receiveShadow=!0,e.add(R);for(let T=0;T<46;T++){let I=T/46*Math.PI*2,N=1+.1*Math.sin(I*3)+.07*Math.cos(I*5);{let H=-37+Math.cos(I)*8.9*N,F=27+Math.sin(I)*6.6*N;if(tr(H,F)<2||Math.hypot(H+41.4,F-32.6)<5.3)continue}Mn(T%3?"#b9b2a5":"#8f887c",Ft(.45,.74),-37+Math.cos(I)*8.9*N,.15,27+Math.sin(I)*6.6*N,{d:0})}for(let T=0;T<5;T++)m(-38+T*1.4,26+Math.sin(T*2)*2,T,"#fff",1.05,1)}zt("stone","#c4bba9",1.6,1.6,1.4,-23.5,0,21,{n:16}),zt("plain","#1d3b4c",1.25,1.25,.1,-23.5,1.36,21,{n:16});for(let y of[-1,1])k("wood","#7a4e2b",.25,3.4,.25,-23.5+y*1.5,0,21);for(let y of[1,-1])ot(ke(4.2,.2,1.9),"roof","#e0714c",-23.5,3.8,21+y*.75,{rx:y*.7});zt("wood","#6b4527",.18,.18,3,-23.5,1.3,21,{rz:Math.PI/2});for(let y of[-24.8,-21.4])zt("plain","#3a7fb0",1.4,1.4,3,y,.3,32,{n:16}),zt("plain","#2d678f",.5,1.4,.6,y,3.3,32,{n:16}),zt("stone","#aaa",1.6,1.6,.3,y,0,32,{n:16});let d=["#4f9a2f","#7a2f4e","#8fc04a","#2f7a4a","#58a83a","#c7d65a"];for(let y=0;y<3;y++)for(let P=0;P<4;P++){let R=-13+y*4.2,T=18.8+P*4.9;k("wood","#a5713f",3.3,.85,4.1,R,0,T),k("soil","#4d3421",2.9,.1,3.7,R,.82,T);let I=(y*4+P)%6;for(let N=0;N<4;N++)for(let H=0;H<6;H++){let F=R-1.05+N*.7,q=T-1.5+H*.6;I===5?zt("plain","#8fbf3f",.03,.07,Ft(.9,1.4),F,.9,q,{n:4}):(Mn(d[I],Ft(.24,.36),F,1.1,q,{d:0}),(I===0||I===4)&&be()>.45&&ot(Ht(.13,7,5),"plain",I?"#f08a1c":"#e0301e",F+.15,1.4,q))}}let h={x:9.3,z:25.5};{let y=new Br({color:"#dff4f2",transparent:!0,opacity:.28,roughness:.05,metalness:.1,side:2,depthWrite:!1}),P=(R,T,I,N,H,F,q=0)=>{let W=new ee(ke(R,T,I),y);W.position.set(h.x+N,H,h.z+F),W.rotation.x=q,e.add(W)};{let R=new ee(new sn(4.6,4.6,12,30,1,!0,0,Math.PI),y);R.rotation.z=Math.PI/2,R.position.set(h.x,.9,h.z),e.add(R);for(let T of[-1,1]){let I=new ee(new An(4.6,30,0,Math.PI),y);I.rotation.y=Math.PI/2,I.position.set(h.x+T*6,.9,h.z),e.add(I);let N=new ee(ke(.05,.6,9.2),y);N.position.set(h.x+T*6,.6,h.z),e.add(N)}}zt("stone","#c4bba9",.01,.01,.01,h.x,0,h.z);for(let R of[-1,1])k("stone","#d2c9b7",12.4,.95,.4,h.x,0,h.z+R*4.6),k("stone","#d2c9b7",.4,.95,3.4,h.x+R*6,0,h.z+2.9),k("stone","#d2c9b7",.4,.95,3.4,h.x+R*6,0,h.z-2.9),k("plain","#f4f6f4",.16,2.9,.14,h.x+R*6,.2,h.z-1.1),k("plain","#f4f6f4",.16,2.9,.14,h.x+R*6,.2,h.z+1.1),k("plain","#f4f6f4",.16,.14,2.3,h.x+R*6,3,h.z);for(let R=0;R<=8;R++)ot(new Ye(4.62,.075,5,30,Math.PI),"plain","#f4f6f4",h.x-6+R*1.5,.9,h.z,{ry:Math.PI/2});for(let R of[.55,1.05,1.57,2.09,2.59])k("plain","#f4f6f4",12,.1,.1,h.x,.9+Math.sin(R)*4.62,h.z+Math.cos(R)*4.62);k("soil","#8a6b4a",11.6,.12,8.8,h.x,.06,h.z);for(let R=0;R<3;R++)for(let T=0;T<12;T++){let I=h.x-5+T*.9,N=h.z-3+R*3;Mn(["#4f9a2f","#3b8a3a","#6aa83f"][R],.55,I,1.1,N,{d:0}),T%2&&ot(Ht(.18,7,5),"plain","#e0301e",I+.3,1.4,N+.3)}s.push([h.x,3.2,h.z])}k("grass","#a9d264",13,.12,19.5,-8.8,-.1,2),k("grass","#a9d264",13,.12,19.5,8.8,-.1,2);{k("stone","#ccc",5,.2,4,-9,.05,2),zt("plain","#eceff1",.1,.14,7,-9-1.6,.2,2);let R=new ze;R.position.set(-9-1.6,7.2,2);for(let T=0;T<3;T++){let I=new ee(new Ge(.34,8,6),$e({color:"#d93a2b"}));I.position.set(Math.cos(T*2.09)*1,0,Math.sin(T*2.09)*1);let N=new ee(ke(1,.07,.07),I.material);N.position.copy(I.position).multiplyScalar(.5),N.rotation.y=-T*2.09,R.add(I,N)}e.add(R),n.push(T=>R.rotation.y=T*3);for(let T=0;T<5;T++)k("plain","#fff",1.3,.16,1.3,-8,1.7+T*.3,2);zt("plain","#ddd",.09,.09,1.7,-8,0,2),zt("plain","#7fd0e8",.35,.35,1.1,-9+.3,.2,2+1.4,{n:12}),ot(Ve(0,.5,1.8,8),"plain","#f36b21",-9-1.6,6.2,2+.9,{rx:Math.PI/2})}{for(let T=0;T<10;T++){let I=T*.628;Mn("#8f887c",.45,8.6+Math.cos(I)*1.5,.2,2.4+Math.sin(I)*1.5,{d:0})}for(let T=0;T<5;T++)zt("wood","#5a3a20",.16,.16,2,8.6+Math.cos(T*1.25)*.4,.1,2.4+Math.sin(T*1.25)*.4,{rx:.6,ry:T*1.25,n:6});let R=[];for(let[T,I]of[["#ff5a14",1],["#ffa51f",.7],["#ffe27a",.42]]){let N=new ee(new ln(.85*I,2.5*I,8),new qe({color:T}));N.position.set(8.6,1.25*I+.3,2.4),e.add(N),R.push(N)}n.push(T=>R.forEach((I,N)=>{I.scale.set(1+.15*Math.sin(T*9+N),1+.25*Math.sin(T*12+N*2),1)}));for(let T of[.4,1.9,3.5,5])zt("wood","#8a5f38",.5,.5,2.6,8.6+Math.cos(T)*3.8,.5-1.3+.5,2.4+Math.sin(T)*3.8,{rz:Math.PI/2,ry:-T+1.57,n:9});s.push([8.6,2.6,2.4,1])}for(let[y,P]of[[-13,-5.5],[13,-5.5],[-13,9.5],[13,9.5]])u(y,P,.95);for(let y=0;y<3;y++)for(let P=0;P<5;P++){let R=21+P*3.3,T=-31+y*6;ot(ke(3.1,.14,3.9),"solar","#fff",R,2,T,{rx:.5,uv:1});for(let I of[-1,1])k("plain","#9aa3a8",.14,I<0?2.7:1,.14,R,0,T+I*1.4)}{zt("plain","#eef1f3",.3,.7,17,45.6,0,-33.6,{n:12});let R=new ze;R.position.set(45.6,17.3,-33.6+.9);let T=$e({color:"#fafafa"}),I=new ee(new Ge(.6,12,8),T);R.add(I);for(let N=0;N<3;N++){let H=new ze,F=new ee(ke(.75,7.4,.14),T);F.position.y=3.9,F.castShadow=!0,H.add(F),H.rotation.z=N*2.094,R.add(H)}k("plain","#dfe4e7",1,1,2.2,45.6,16.8,-33.6-.3),e.add(R),n.push(N=>R.rotation.z=N*1.5)}k("wood","#dcd6c8",4.4,1.6,2.4,43.4,0,-17.4),ot(ke(5,.2,3.1),"roof","#8795a3",43.4,1.8,-17.4,{rx:.1});for(let y=0;y<3;y++)k("plain",y?"#3d9a4f":"#f0b429",1,1.05,.35,42+y*1.4,.3,-16.1);for(let y=0;y<4;y++)for(let P=0;P<10;P++)zt("wood","#c08a55",.32,.32,1.9,47.2,.3+y*.6-.95+.3,-20.4+P*.62,{rz:Math.PI/2,n:8,j:1});k("wood","#8f6238",10,4.6,8,25,0,-1),rh("roof","#7f9470",11.2,9.6,2.8,25,4.6,-1),js("wood","#8f6238",8,2.7,.3,20,4.6,-1),js("wood","#8f6238",8,2.7,.3,29.7,4.6,-1),k("emi","#ffd58a",4.6,3.2,.2,24,.2,3),k("wood","#6b4527",4.4,.9,1,24,.2,4.2);for(let y=0;y<5;y++)k("plain",["#d33","#ccc","#e8a020","#357","#ccc"][y],.18,Ft(.6,1.2),.12,22.3+y*.8,1.8,3.2);c(28.6,1.8,3.05),k("wood","#c69558",4,.25,1.6,24.5,1.1,8);for(let y of[-1.7,1.7])k("wood","#7a5230",.3,1.1,1.4,24.5+y,0,8);zt("plain","#444",.7,.7,.25,29.4,.6,8,{rx:1.57,n:14}),k("plain","#6f7a80",1,.7,.5,24.5,1.35,8),s.push([24,3.6,5]),k("wood","#d9d2c3",.3,4,9,34,0,-2.4),k("wood","#d9d2c3",.3,4,9,47.6,0,-2.4),k("wood","#d9d2c3",13.6,4,.3,40.8,0,-6.8),ot(ke(14.8,.3,10.4),"roof","#8795a3",40.8,4.6,-2.4,{rx:.1}),s.push([41,3.4,0]);let g=(y,P,R,T)=>{let I=new _e().makeRotationY(R).setPosition(y,0,P),N=(H,F,q,W,Q=.13)=>{let st=new Cn;st.moveTo(...H[0]);for(let Gt of H.slice(1))Gt.length===2?st.lineTo(...Gt):st.quadraticCurveTo(...Gt);let ut=new yi(st,{depth:F-Q*2,bevelEnabled:!0,bevelSize:Q,bevelThickness:Q,bevelSegments:3,curveSegments:8});ut.translate(0,0,-(F-Q*2)/2),ut.liso=1,ot(ut,q,W,0,0,0,{in:I})};N([[-2.7,.7],[-2.75,1.45,-2.55,1.5],[-.7,1.55],[-.35,2.55,.1,2.62],[1,2.62,1.05,2.62],[1.3,2.55,1.65,1.62],[2.5,1.5,2.72,1.25],[2.85,.9,2.7,.62],[2.35,.6],[2.3,1.28,1.72,1.3],[1.1,1.28,1.05,.58],[-1.05,.58],[-1.1,1.28,-1.7,1.3],[-2.3,1.28,-2.35,.6]],2.15,"plain",T),N([[-.42,1.68],[-.15,2.42,.12,2.46],[.38,2.46],[.38,1.68]],2.2,"plain","#22343f",.05),N([[.5,1.68],[.5,2.46],[1,2.46],[1.18,2.4,1.45,1.68]],2.2,"plain","#22343f",.05);{let H=Le(.08,1,1.75);ot(ke(.08,.98,1.75),"plain","#2a414e",1.36,2.1,0,{in:I,rz:.36})}ot(Le(1.9,.7,1.6),"plain","#5b6b3a",-1.65,1.75,0,{in:I});for(let H of[-.45,.35])ot(de(.03,1.5),"plain","#e2c48a",-1.65+H,2.12,0,{in:I,rx:1.57});ot(de(.13,2),"plain","#2a2d30",2.78,.72,0,{in:I,rx:1.57}),ot(de(.13,2),"plain","#2a2d30",-2.75,.72,0,{in:I,rx:1.57});for(let H of[-1,1])ot(Ht(.2,10,8),"emi","#fff3c4",2.66,1.18,H*.75,{in:I,sx:.6}),ot(Ht(.13,8,6),"emi","#ff4030",-2.72,1.2,H*.85,{in:I,sx:.5}),ot(Ht(.16,8,6),"plain",T,.95,1.82,H*1.22,{in:I,sx:.7}),ot(Ve(.12,.12,.06),"plain","#ddd",-.1,1.42,H*1.09,{in:I,rx:1.57,sx:1.6,sz:.5});for(let H of[-.75,1.05])ot(de(.045,1.8),"plain","#222",H-.1,2.72,0,{in:I,rx:1.57});for(let H of[-1.7,1.72])for(let F of[-.98,.98])ot(new Ye(.42,.2,8,20),"plain","#1b1b1b",H,.6,F,{in:I}),ot(Ve(.33,.33,.2,16),"plain","#c3c9cd",H,.6,F*1.04,{in:I,rx:1.57}),ot(Ve(.1,.1,.26,8),"plain","#555",H,.6,F*1.05,{in:I,rx:1.57})};g(38,-1.4,-1.57,"#b8322a"),g(44,8,-2.6,"#4d6040");{let y=(P,R,T)=>{for(let I of[-.8,.8]){ot(new Ye(.46,.12,8,20),"plain","#1c1c1c",P,.58,R+I,{ry:1.57}),ot(Ve(.1,.1,.2),"plain","#c3c9cd",P,.58,R+I,{rz:1.57});for(let N of[-1,1])ot(de(.03,.75),"plain","#c3c9cd",P+N*.14,.95,R+I*.88,{rx:-I*.35})}ot(de(.2,.5),"plain","#555c62",P,.72,R,{rx:1.57}),ot(Ht(.3,12,9),"plain",T,P,1.18,R+.22,{sz:1.45,sy:.85,sx:.8}),ot(Ht(.24,10,8),"plain",T,P,1.12,R-.85,{sz:1.3,sy:.45,sx:.7}),ot(de(.16,.6),"plain","#1f1f1f",P,1.3,R-.4,{rx:1.5,sx:.95}),ot(de(.04,.8),"plain","#ccc",P,1.62,R+.6,{rz:1.57}),ot(Ht(.13,8,6),"emi","#fff3c4",P,1.35,R+.82)};y(43.4,-2.6,"#e07b1c"),y(45.6,-2.6,"#2f7fc0")}k("stone","#f1efe8",9,4,7,25,0,30),rh("roof","#6cb87a",10.2,8.6,2.6,25,4,30),js("stone","#f1efe8",7,2.5,.3,20.5,4,30),js("stone","#f1efe8",7,2.5,.3,29.2,4,30),k("plain","#1f8f4a",2,2,.2,25,1.95+.6,26.4,{}),k("plain","#fff",.5,1.5,.3,25,2.8,26.35),k("plain","#fff",1.5,.5,.3,25,3.3,26.35);{let y=Math.atan2(2.6,3.5);for(let[P,R,T,I]of[[3,3,"#fff",.22],[2.3,.75,"#1f8f4a",.32],[.75,2.3,"#1f8f4a",.32]])ot(ke(P,.12,R),"plain",T,25,5.35+I,31.9+I*.6,{rx:y})}c(22.2,1.2,26.45),k("wood","#5a7a4a",1.7,2.9,.2,28,.1,26.4),s.push([26.6,3.4,25]);for(let y=0;y<4;y++){k("stone","#c4bba9",2.6,.6,2.6,20.8+y*3.2,0,20);let P=["#8e6cc0","#f2c230","#e77aa8","#7aa85a"][y];for(let R=0;R<12;R++)Mn(R%2?P:"#5b8a3a",.26,20+y*3.2+R%4*.55,.8,19.3+(R/4|0)*.7,{d:0})}k("wood","#2f6fa3",9,3.6,3.6,42,0,32.6);for(let y=0;y<17;y++)k("plain","#28608f",.16,3.4,3.75,37.8+y*.53,.1,32.6);k("plain","#f2b632",1.4,1,.1,40,1.6,30.74);for(let[y,P,R]of[[38,28.4,0],[39.6,28.4,0],[38.8,28.4,1.3]])k("wood","#b98549",1.4,1.25,1.4,y,R,P);k("wood","#8a5220",2.4,1.1,1.5,43.4,0,27.6),zt("wood","#a5672c",.75,.75,2.4,43.4,.35-.75+.3,27.6,{rz:1.57,n:12}),k("plain","#f2c230",.4,.5,.2,43.4,.8,28.4),k("plain","#5b6b3a",1.3,1.8,.9,46.4,0,27.6),k("plain","#7a8a50",1.1,.7,.4,46.4,.3,28.2),zt("plain","#c86a2a",.32,.32,1.5,46.4,1.95-.75+.3,27.6,{rz:1.57}),ot(new Ge(2.7,20,10,0,6.3,0,1.57),"plain","#e08a34",41.5,.05,21.4,{sy:.82}),ot(new Ge(1.25,14,8,0,6.3,0,1.57),"plain","#3a2a1c",41.5,.05,23.2,{sy:1.1,sz:.9});for(let y of[.785,2.356])ot(new Ye(2.74,.06,5,24,Math.PI),"plain","#f6e3b8",41.5,.05,21.4,{ry:y,sy:.83});{for(let[R,T]of[[-.7,-.7],[.7,-.7],[0,.8]])zt("plain","#d9443a",.09,.13,15,13.2+R,0,-33+T,{n:6});for(let R=0;R<11;R++)k("plain",R%2?"#fff":"#d9443a",1.6,.12,.12,13.2,.8+R*1.35,-33-.7),k("plain","#eee",.12,.12,1.6,13.2-.35,1.3+R*1.35,-33,{ry:.4}),k("plain","#eee",.12,.12,1.6,13.2+.35,1.3+R*1.35,-33,{ry:-.4});for(let R of[13,14,15.2])k("plain","#e8eef0",3.4-(R-13)*.7,.09,.09,13.2,R,-33);ot(new Ge(1.7,16,6,0,6.3,0,.95),"plain","#f2f4f5",13.2-.4,9.3,-31,{rx:-2.1,flat:!1}),k("emi","#ff3020",.4,.4,.4,13.2,15.6,-33),k("wood","#e9e4d6",3,2.6,2.6,13.2+.6,0,-29),k("emi","#7fe0ff",1,.7,.1,13.2+.6,1.2,-33+5.35)}k("wood","#a5713f",2,1.5,2,9.4,0,34.8+.2);for(let y of[1,-1])ot(ke(2.4,.15,1.6),"roof","#e0714c",9.4,1.95,35+y*.6,{rx:y*.7});let S=(y,P)=>{zt("plain","#2b2b2b",.09,.12,1.5,y,0,P,{n:6}),k("emi","#ffd27a",.42,.42,.42,y,1.5,P)};for(let y of[18,24,30,35])for(let P of[-1,1])S(P*2.7,y);for(let y of[-6,0,6,11])for(let P of[-1,1])S(P*2.7,y);for(let y of[-44,-36,-28,-21,21,28,36,44])S(y,15.9+.2),S(y,-8.1);for(let y=0;y<70;y++){let P=y%4,R=Ft(-46,46),T=Ft(-34,34),[I,N]=P===0?[R,-36.6]:P===1?[-48.6,T]:P===2?[48.6,T]:[Math.abs(R)<7?12:R,36.6];Math.hypot(I+41.4,N-33.2)<6.6||Mn(["#74ad4c","#8cc255","#639a43"][y%3],Ft(.6,1.1),I,.5,N)}let M=y=>[0,1,2,3].map(P=>{let R=new ji([[0,3],[.42,1.9],[1.05,.7],[1.75,.05],[.5,.3]].map(([I,N])=>new dt(I,N)),y),T=R.attributes.position;for(let I=0;I<T.count;I++){let N=Math.atan2(T.getZ(I),T.getX(I)),H=Math.hypot(T.getX(I),T.getZ(I)),F=1+.13*Math.sin(N*5+P*2)*(H/1.7);T.setXYZ(I,T.getX(I)*F,T.getY(I)-.16*Math.cos(N*5+P*2)*(H/1.7),T.getZ(I)*F)}return R.computeVertexNormals(),R.liso=1,R}),A=M(7),E=M(5),x=(y,P,R)=>{let T=Ln(y,P)-.4;zt("plain","#6b4c30",.2*R,.34*R,1.6*R,y,T,P,{n:7});let I=["#5fa35c","#6fb55e","#4e8e58"][be()*3|0],N=Math.hypot(y,P)>92;for(let H=0;H<4;H++){let F=(1.25-H*.26)*R;ot((N?E:A)[be()*4|0],"leaf",I,y,T+(1+H*1.35)*R,P,{j:1,ry:be()*6,sx:F,sy:R*(.95-H*.07),sz:F})}};for(let y=0;y<(Qs?300:560);y++){let P=be()*6.283,R=Ft(1.14,2.6),T=Math.cos(P)*62*R,I=Math.sin(P)*50*R;Math.abs(T)<60&&Math.abs(I)<48||tr(T,I)<5||Math.abs(T)<5&&I>0||x(T,I,Ft(.62,1.25))}for(let y=0;y<34;y++){let P=y/34*6.283,R=Ft(165,200),T=Ft(26,60),I=new ln(Ft(30,46),T,7,3).toNonIndexed();ot(I,"plain",y%2?"#6f7f86":"#7d8a86",Math.cos(P)*R,T/2-4,Math.sin(P)*R,{ry:be()*6,j:1}),T>40&&ot(new ln(11,T*.27,7),"plain","#f4f6fa",Math.cos(P)*R,T-4-T*.12,Math.sin(P)*R,{ry:be()*6})}H_(e,n,o,l,v,u),V_(e,n,s),W_(),J_(e,n);let b=k_(e,n),L=Z_(e);for(let y in os){let P=os[y],R=new Fe,T=(H,F,q)=>new dn(H.slice(0,P.k*F),F,q);R.setAttribute("position",T(P.p,3)),R.setAttribute("normal",T(P.n,4,!0)),R.setAttribute("color",T(P.c,4,!0)),R.setAttribute("uv",T(P.u,2));let I=y==="emi"?new qe({vertexColors:!0,toneMapped:!i}):la($e({vertexColors:!0,map:fi[y]||null,bumpMap:!Qs&&/stone|roof|wood|leaf|soil/.test(y)?fi[y]:null,bumpScale:y==="leaf"?3:2.2,roughness:y==="solar"?.28:.88,metalness:y==="solar"?.15:0})),N=new ee(R,I);N.castShadow=y!=="emi",N.receiveShadow=!0,e.add(N)}return{root:e,anim:n,luz:s,andador:b,halo:L,can:$_(e,n)}}function kn(i,t,e,n,s,r={}){if(!r.rifle)return;let a=new _e().makeRotationY(e).setPosition(i,r.y||0,t);a.scale(new U(r.k||1,r.k||1,r.k||1));let o=r.piel||"#e6b18a",l=r.pelo||"#4a2c18",c=(p,f,_,v,m,d={})=>ot(f,"plain",p,_,v,m,{in:a,sx:d.x||1,sy:d.y||1,sz:d.z||1,rx:d.rx,rz:d.rz,ry:d.ry}),u=p=>new ji(p.map(([f,_])=>new dt(f,_)),14);for(let p of[-1,1])c(s,de(.135,.72),p*.17,.62,p*.04,{rx:-p*.08}),c("#2b2018",Ht(.15,9,7),p*.18,.1,.1,{x:.85,y:.65,z:1.5});c(s,Ht(.31,12,8),0,1.04,0,{y:.62,z:.75}),c(n,u([[0,0],[.3,0],[.29,.25],[.34,.55],[.36,.72],[.22,.86],[.1,.93],[0,.95]]),0,1.02,0,{z:.66}),c(o,Ve(.09,.1,.16,9),0,2,0),c(o,Ht(.22,14,11),0,2.23,.01,{y:1.18}),c(o,Ht(.045,6,5),0,2.2,.24);for(let p of[-1,1])c("#1a1210",Ht(.03,6,5),p*.08,2.27,.205),c(o,Ht(.05,6,5),p*.22,2.22,0);c(l,new Ge(.245,14,9,0,6.3,0,1.75),0,2.27,-.03,{y:1.12,rx:-.32});for(let p of[-1,1]){if(r.rifle){c(n,de(.11,.32),p*.4,1.58,.08,{rz:p*.18,rx:-.5}),c(o,de(.08,.32),p*.3,1.38+p*.12,.34,{rx:-1.1,rz:p*.75}),c(o,Ht(.095,8,6),p*.2,1.47+p*.13,.47);continue}let f=r.palo&&p>0?-.75:-.2;c(n,de(.1,.32),p*.4,1.6,.02,{rz:p*.22,rx:f*.4}),c(o,de(.075,.34),p*.47,1.24,.16,{rx:f,rz:p*.05}),c(o,Ht(.085,8,6),p*.48,1.05,.27)}if(r.atras&&(c(r.atras,new Ge(.262,16,9,0,6.3,0,1.5),0,2.31,-.01,{y:1.05}),c(r.atras,Le(.36,.045,.3,.4),0,2.33,-.36,{rx:-.22}),c("#f4f6f6",Ht(.03,6,5),0,2.585,0),c("#f4f6f6",Le(.2,.035,.03,.4),0,2.35,.25)),r.rifle){let p=new _e().multiplyMatrices(a,new _e().makeRotationZ(.52).setPosition(0,1.47,.52)),f=(_,v,m,d,h={},g="plain")=>ot(v,g,_,m,d,0,{in:p,...h});f("#6b3f1f",Le(.5,.17,.08,.4),-.55,-.05,{rz:-.12},"wood"),f("#6b3f1f",Le(.62,.1,.09,.4),.02,-.03,{},"wood"),f("#1d2226",Le(.42,.11,.08,.4),-.12,.05),f("#1d2226",de(.028,1.05),.62,.05,{rz:1.57}),f("#1d2226",Le(.1,.17,.06,.4),-.08,-.13),f("#111517",de(.048,.34),-.08,.18,{rz:1.57});for(let _ of[-.2,.05])f("#111517",Ve(.02,.02,.08,6),_,.12)}r.gorro&&c(r.gorro,r.gorro==="#d9b45a"?u([[.62,.02],[.4,.05],[.27,.06],[.25,.24],[.12,.32],[0,.33]]):u([[.3,0],[.27,.02],[.27,.16],[.16,.28],[0,.31]]),0,2.36,0),r.delantal&&c("#f4f1e6",u([[0,0],[.33,0],[.36,.5],[.32,.85],[0,.85]]),0,.86,.03,{z:.68}),r.palo&&(ot(de(.035,2.2),"wood","#a5713f",.52,1.25,.42,{in:a,rx:.15}),c("#8d979d",Ht(.16,8,6),.52,.12,.24,{x:1.4,y:.35}))}function H_(i,t,e,n,s,r){let a=(m,d,h,g,S)=>ot(d<.2?new Bs(d,0):Ht(d,7,5),"plain",m,h,g,S,{sm:1}),o=[[-47.6,28.6,-35.4,37.2],[-31.2,17.6,-27.4,21.6],[-10,-32,10,-14],[-16,-15.5,-9.5,-34],[3,20.5,15.6,30.4],[-15,16.5,-2.6,35.8],[20,26,30,34],[19.5,18.4,32,21.6],[-47,18,-27,35],[-47.5,-7,-34,1],[-32,4,-19.5,11],[19.5,-5.5,30.5,4.8],[33.5,-7.5,48,3.2],[37,30.6,47,34.6],[-11.8,-.3,-6,4.2],[6.8,.6,10.6,4.2],[40,-21,46,-15],[37,-31,47.2,-20.6],[-32,-6.5,-20.5,.5],[-26.5,29.5,-19.7,34]],l=(m,d,h,g,S,M)=>S>Math.min(m,h)&&S<Math.max(m,h)&&M>Math.min(d,g)&&M<Math.max(d,g),c=(m,d)=>!(Math.abs(m)<2.6&&d>-13)&&Math.abs(d+10)>2.1&&Math.abs(d-14)>2.1&&Math.abs(Math.abs(m)-17)>1.9&&tr(m,d)>2.5&&!o.some(h=>l(...h,m,d)),u=new ln(.1,.62,3,1,!0),p=0,f=Qs?1100:3600;for(let m=0;m<f*2&&p<f;m++){let d=be()<.24,h=d?Ft(-75,75):Ft(-48.5,48.5),g=d?Ft(-58,60):Ft(-36.5,36.5);if(d&&(Math.abs(h)<52&&Math.abs(g)<40||tr(h,g)<2.6)||!d&&!c(h,g))continue;p++;let S=["#7fb646","#a9d95c","#5f9a3a","#c3e070"][be()*4|0],M=d?Ln(h,g)-.12:.32;for(let A=0;A<3;A++)ot(u,"plain",S,h+Ft(-.22,.22),M,g+Ft(-.22,.22),{rx:Ft(-.35,.35),rz:Ft(-.35,.35),sy:Ft(.7,1.3)});if(p%6===0){let A=["#fff","#ffd84a","#f2607d","#b58cf0","#ff9a3c"][be()*5|0];for(let E=0;E<3;E++)a(A,.13,h+Ft(-.4,.4),M+.42,g+Ft(-.4,.4))}}for(let m=0;m<34;m++)Mn(["#4f8f3a","#69a844"][m%2],Ft(.3,.6),e-9.75,Ft(.3,6.2),n+Ft(-5,1.4),{d:0});for(let m=0;m<20;m++)Mn("#5c9c40",Ft(.28,.5),e+7.6,Ft(.3,5.6),n+Ft(4.5,8.6),{d:0});for(let[m,d]of[[-9.6,10.4],[-1.6,10.6],[.5,11.6],[4.2,11.6],[7,11.4]]){zt("plain","#c4623c",.42,.3,.7,e+m,.1,n+d),Mn("#5aa23c",.5,e+m,1.15,n+d,{d:0});for(let h=0;h<5;h++)a(["#ff5a6e","#ffe04f"][h%2],.13,e+m+Ft(-.4,.4),1.45+Ft(-.1,.25),n+d+Ft(-.3,.4))}zt("wood","#7f5834",.75,.75,1.7,e-10.4,0,n+5.2,{n:12});for(let m of[.35,1.2])zt("plain","#444",.79,.79,.1,e-10.4,m,n+5.2,{n:12});zt("plain","#3f9ad0",.66,.66,.06,e-10.4,1.68,n+5.2,{n:12}),k("plain","#8b9298",.18,5.4,.18,e-9.9,1.6,n+5.7),k("plain","#8b9298",20.6,.2,.25,e,6.75,n+6.5),s(e-7.6,n+9,1.1,"#e8963a",.36,{a:1.5}),k("wood","#c48a4c",.9,.9,.9,e-3,0,n+7),k("plain","#7fbf4a",.7,.2,.7,e-3,.9,n+7);{let m=[],d=new qe({color:"#e9e4e0",transparent:!0,opacity:.55});for(let h=0;h<7;h++){let g=new ee(Ht(.7,7,5),d);i.add(g),m.push(g)}t.push(h=>m.forEach((g,S)=>{let M=(h*.16+S/7)%1;g.position.set(e-5.5+M*4+Math.sin(M*9+S)*.4,15+M*7,n-1.6-M*2),g.scale.setScalar(.5+M*1.7*(1-M*.4)),g.visible=M<.93}))}for(let m of[-30.5,-23.5])zt("wood","#8a5a33",.12,.14,2.6,-12.7,0,m);k("plain","#ddd",.05,.05,7,-12.7,2.45,-27),["#f4f4f0","#4f8fd0","#e8553f","#f4c945","#f4f4f0","#6fbf6a"].forEach((m,d)=>k("plain",m,.08,1.15,.8,-12.7,1.3,-29.6+d*1.05));for(let m of[-1,1])for(let d of[-1,1])k("wood","#7d5532",.25,5,.25,-13+m,0,-34+d);k("wood","#94693f",3.2,.25,3.2,-13,4.9,-34),zt("wood","#b98a55",1.6,1.6,2.6,-13,5.1,-34,{n:16});for(let m of[5.5,7])zt("plain","#555",1.65,1.65,.12,-13,m,-34,{n:16});ot(Ve(0,1.9,1.1,16),"roof","#8795a3",-13,8.2,-34),k("grass","#93bd55",5,1.3,5,-12.5,0,-17.4),k("stone","#c9c4b8",4.4,1.9,.5,-12.5,0,-14.9),k("plain","#59636b",2,1.6,.2,-12.5,.05,-14.6);for(let m of[.35,1.1])k("plain","#e8b52c",2,.14,.24,-12.5,m,-14.58);zt("plain","#333",.22,.22,.1,-12,.9,-14.45,{rx:1.57}),zt("plain","#9aa3a8",.18,.18,1.3,-13.6,1.3,-18.4),k("plain","#9aa3a8",.5,.3,.5,-13.6,2.5,-18.4);for(let m=0;m<4;m++){let d=-22+m*-2.2;k("wood","#f5e6bd",1.2,.7,1.1,d,.35,-13),k("wood",m%2?"#7fc3e8":"#f2c84a",1.2,.6,1.1,d,1.05,-13),k("plain","#dfe3e6",1.4,.14,1.3,d,1.65,-13),k("plain","#222",.6,.1,.05,d,.45,-12.42);for(let h of[-.45,.45])k("wood","#7a5230",.14,.35,.9,d+h,0,-13)}for(let m of[-.35,.35])k("wood","#c79255",.1,4,.1,-36.2+m,0,-18.7,{rx:-.3});for(let m=0;m<7;m++)k("wood","#c79255",.7,.09,.09,-36.2,.5+m*.5,-18.6-m*.16);for(let[m,d,h]of[[-34.8,-18,"#e0402f"],[-33.4,-17.6,"#f39a24"],[-39,-24.6,"#e0402f"],[-28,-24.8,"#ffd84a"]]){k("wood","#b98549",1.2,.6,.9,m,0,d);for(let g=0;g<9;g++)a(h,.2,m-.4+g%3*.4,.68,d-.28+(g/3|0)*.28)}k("wood","#7d5532",2.8,.6,.9,-46,0,2.4),k("plain","#4aa3d4",2.5,.08,.6,-46,.55,2.4);for(let[m,d,h]of[[-36,6.6,.5],[-38,5.4,2.2],[-40.6,9.7,4]])s(m,d,h,"#f2a6a0",.62);for(let m of[-1,1])k("wood","#fff",.18,3,.22,-41.5+m*1.15,.1,.72);for(let m of[-1,1])k("wood","#fff",.16,3.5,.24,-41.5,-.05,.72,{rz:m*.68});{for(let h=0;h<6;h++)k("wood","#b88350",.85,.14,2.4,-33+4.4-h*.95,.5,24+4.4);for(let h of[0,-4.6])for(let g of[-1,1])zt("wood","#6b4527",.13,.13,1,-33+4.3+h,-.2,24+4.4+g);q_(i,t),Y_(i,t)}let _=(m,d,h,g)=>{let S=new _e().makeRotationY(h).setPosition(m,0,d);k("plain","#d9443a",1.5,.55,1,0,.55,0,{in:S});for(let M=0;M<5;M++)a(g,.3,m+Ft(-.4,.4),1.15,d+Ft(-.3,.3));for(let M of[-.4,.4])k("wood","#8a5a33",2.6,.09,.09,-.7,.6,M,{in:S}),k("plain","#555",.1,.6,.1,-.7,0,M,{in:S});ot(new Ye(.3,.1,5,10),"plain","#222",1,.32,0,{in:S})};_(-3.2-12.2+.2,33.2,1.2,"#6b4a2e"),_(-24.5,-1,.4,"#e0b44c");{k("wood","#8a5a33",.16,3.2,.16,-8.8,.8,23.7),k("wood","#8a5a33",2.4,.14,.14,-8.8,2.7,23.7),k("plain","#b5452f",1,1.1,.5,-8.8,1.8,23.7);for(let h of[-1,1])k("plain","#b5452f",.8,.36,.4,-8.8+h*.8,2.55,23.7),k("plain","#e8c65a",.3,.24,.3,-8.8+h*1.3,2.6,23.7);k("plain","#4a5f8a",.8,.7,.45,-8.8,1.15,23.7),a("#e8cf8a",.42,-8.8,3.35,23.7),zt("plain","#8a6a34",.75,.75,.1,-8.8,3.6,23.7),ot(Ve(0,.45,.8,8),"plain","#8a6a34",-8.8,4,23.7)}for(let m=0;m<3;m++)for(let d=0;d<4;d++){let h=-13+m*4.2,g=18.8+d*4.9;if(k("wood","#e8d6ab",.6,.4,.08,h+1.3,1.2,g+1.95),k("wood","#8a5a33",.08,.6,.08,h+1.3,.7,g+1.93),k("plain","#2b2f33",.07,.07,3.6,h+.35,.93,g),(m*4+d)%6===0)for(let S=0;S<3;S++)zt("wood","#c79255",.05,.05,1.9,h-1+S,.8,g-.9,{n:4});for(let S of[-1.65,1.65])for(let M of[-2.05,2.05])k("wood","#7a4e2b",.22,1,.22,h+S,0,g+M)}for(let m=0;m<3;m++)k("wood","#8a6239",1.7,1.3,1.7,12.4+0,0,33),k("soil","#4a3322",1.4,.1,1.4,12.4,1.25,33);a("#e0402f",.18,12.2,1.42,33.2),a("#ffd84a",.18,12.7,1.42,32.7);{k("wood","#b98549",4.4,1.2,1.4,6.6,0,10);for(let h=0;h<8;h++)zt("plain",["#e0402f","#f2a33c","#7fbf4a","#b04a8a"][h%4],.2,.2,.45,6.6-1.8+h*.52,1.2,10+.25,{n:8}),zt("plain","#f4f1e6",.2,.2,.1,6.6-1.8+h*.52,1.65,10+.25,{n:8});for(let h=0;h<9;h++)a(["#f08a1c","#e0402f","#8fc04a"][h%3],.22,6.6-1.8+h*.45,1.4,10-.3);for(let h of[-2.1,2.1])for(let g of[-.6,.9])k("wood","#7a5230",.14,3.1,.14,6.6+h,0,10+g);for(let h=0;h<8;h++)ot(ke(.6,.1,2.4),"plain",h%2?"#fff":"#e0402f",6.6-2.1+h*.6,3.2,10+.2,{rx:.22})}{for(let h=0;h<3;h++){let g=h*2.09;ot(Ve(.05,.05,3.4,5),"plain","#333",8.6+Math.cos(g)*.7,1.7,2.4+Math.sin(g)*.7,{ry:-g+1.57,rx:-.42})}zt("plain","#2b2b2b",.55,.42,.6,8.6,1.95,2.4),zt("plain","#c86a2a",.48,.48,.05,8.6,2.5,2.4)}kn(2.2,-13.1,-.35,"#5b6b3a","#3b4452",{k:1.35,y:.12,pelo:"#3a2416",atras:"#c43a2f",rifle:1}),kn(11.2,.2,-1,"#c9423a","#3c4a63",{delantal:1,gorro:"#f4f1e6"}),kn(5.7,4.2,1.8,"#4a7fc0","#5a4632",{pelo:"#d9a441"}),kn(-6.7,28.8,2.4,"#6a9a3e","#4a5a7a",{gorro:"#d9b45a",palo:1}),kn(-1,36.6,0,"#4d5a35","#3a4228",{gorro:"#3a4228",palo:1}),kn(29.7,24.6,-.6,"#f4f6f6","#4fa06a",{pelo:"#2a1a12"}),kn(27.4,6.6,-2.2,"#e0912c","#3c4a63",{piel:"#a8714a"}),kn(14.6,-13,2.6,"#f2c230","#46536b",{gorro:"#ffd84a"}),kn(-21.4,8.8,-1,"#b05a9a","#5a4632",{pelo:"#7a3b1c"}),kn(40.2,26,.4,"#5b6b3a","#4a4236",{});{for(let h of[-1.5,1.5])k("plain","#33393e",.16,3,.16,21.6+h,0,23.7);k("plain","#8d979d",3.1,.12,.12,21.6,2.9,23.7);for(let h=0;h<4;h++)a("#20262b",.28,21.6-1+h*.7,.3,23.7+1.1),ot(new Ye(.17,.05,4,8),"plain","#20262b",21.6-1+h*.7,.62,23.7+1.1);k("plain","#3f86c8",1,.07,2.2,21.6+2.9,.05,23.7+.2);for(let h of[-.9,.9])for(let g=0;g<2;g++)ot(Ve(.4,.4,.14,10),"plain","#c43a2f",21.6+h*1.1+g*.16,.42,23.7-1.1,{rz:1.57});zt("plain","#ccc",.05,.05,2.8,21.6,-.98+0,23.7-1.1,{rz:1.57})}{k("wood","#b98549",3.2,.16,1.3,-6.6,1.1,9.6);for(let h of[-1.2,1.2])for(let g of[-1,1])k("wood","#7a5230",.14,1.3,.14,-6.6+h,0,9.6+g*.45,{rx:-g*.2});for(let h of[-1.2,1.2]){k("wood","#a5713f",3.2,.12,.45,-6.6,.6,9.6+h);for(let g of[-1.2,1.2])k("wood","#7a5230",.12,.6,.12,-6.6+g,0,9.6+h)}for(let h=0;h<4;h++)zt("plain","#fff",.26,.26,.05,-6.6-1.1+h*.73,1.27,9.6);zt("plain","#4a90c0",.16,.2,.5,-6.6+.3,1.27,9.6+.3)}{let m=new _e().makeRotationY(.22).setPosition(23.6,0,-14),d="#f3f4f2",h=(M,A,E,x,b=.12,L=0)=>{let y=new Cn;y.moveTo(...M[0]);for(let R of M.slice(1))R.length===2?y.lineTo(...R):y.quadraticCurveTo(...R);let P=new yi(y,{depth:A-b*2,bevelEnabled:!0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});P.translate(0,L,-(A-b*2)/2),P.liso=1,ot(P,E,x,0,0,0,{in:m})},g=(M,A,E,x,b,L={},y="plain")=>ot(A,y,M,E,x,b,{in:m,sx:L.x||1,sy:L.y||1,sz:L.z||1,rx:L.rx,rz:L.rz});h([[-3.35,.85],[-3.35,1.05],[2.2,1.15],[2.9,1.1],[3.35,1.02,3.4,.75],[3.4,.62],[2.95,.6],[2.85,1.3,2.15,1.32],[1.45,1.3,1.38,.6],[-1.45,.6],[-1.5,1.3,-2.2,1.32],[-2.9,1.3,-2.95,.62],[-3.35,.62]],2.25,"plain",d),h([[.95,1.1],[1.35,1.62],[2.75,1.5],[3.3,1.42,3.32,1.05]],2.15,"plain",d),h([[-.95,1.1],[-.95,1.75],[-.85,2.5,-.45,2.55],[.65,2.55],[.95,2.52,1.75,1.6],[1.75,1.1]],2.1,"plain",d),h([[-.72,1.75],[-.6,2.36,-.4,2.38],[.02,2.38],[.02,1.75]],2.16,"plain","#1f2f3a",.04),h([[.16,1.75],[.16,2.38],[.6,2.38],[.85,2.3,1.35,1.75]],2.16,"plain","#1f2f3a",.04),g("#2a414e",Le(.07,1.05,1.7),1.32,2.08,0,{rz:.72}),g("#1f2f3a",Le(.06,.5,1.6),-1.02,2.1,0);for(let M of[-1,1])g(d,Le(2.35,.72,.12,.4),-2.2,1.42,M*1.02),g("#2b2f33",de(.05,2.2),-2.2,1.8,M*1.02,{rz:1.57});g(d,Le(.12,.72,2.05,.4),-3.32,1.42,0),g("#33383d",Le(2.3,.1,2,.4),-2.2,1.12,0);let S=(M,A,E,x,b,L,y,P)=>{ot(ke(x,b,L),"wood",y,M,A+b/2,E,{in:m});for(let R of[-1,1])ot(ke(x+.05,.07,L+.05),"wood","#8a5a33",M,A+b/2+R*b*.42,E,{in:m});if(P)for(let R=0;R<8;R++)g(P,Ht(.15,8,6),M-x*.3+R%4*x*.2,A+b+.05,E-L*.2+(R/4|0)*L*.4)};S(-1.55,1.16,-.5,.95,.72,.9,"#c79255"),S(-1.55,1.16,.5,.95,.72,.9,"#b98549","#e0402f"),S(-2.6,1.16,-.5,1,.62,.9,"#d1a066","#f39a24"),S(-2.6,1.16,.5,1,.8,.9,"#c79255"),S(-1.6,1.9,-.45,.85,.6,.8,"#b98549"),S(-2.5,1.98,.45,.8,.5,.75,"#c79255","#7fbf4a"),g("#3f7fc0",Ve(.26,.26,.72,12),-2.95,2.15,-.45);for(let M of[-1.25,-2.05])ot(de(.025,1.9),"plain","#f2c230",M,2.55,0,{in:m,rx:1.57});g("#23282c",Le(.16,.42,1.5,.4),3.36,1.12,0);for(let M of[1.02,1.14,1.26])g("#c3c9cd",de(.02,1.2),3.46,M,0,{rx:1.57});g("#2a2d30",de(.14,1.95),3.42,.68,0,{rx:1.57}),g("#2a2d30",de(.13,1.95),-3.42,.7,0,{rx:1.57});for(let M of[-1,1]){g("#fff3c4",Ht(.19,10,8),3.3,1.2,M*.92,{x:.7,y:.75,z:1.1},"emi"),g("#ff4030",Le(.08,.42,.16,.4),-3.4,1.42,M*1.02,{},"emi"),g(d,Ht(.16,8,6),1.05,1.8,M*1.22,{x:.7}),g("#2a2d30",de(.06,2.3),0,.55,M*1.12,{rz:1.57});for(let A of[-.45,.6])g("#c3c9cd",de(.03,.16),A,1.5,M*1.09,{rz:1.57})}for(let M of[-2.2,2.15])for(let A of[-1,1])ot(new Ye(.44,.2,8,20),"plain","#1b1b1b",M,.63,A,{in:m}),g("#c3c9cd",Ve(.34,.34,.22,16),M,.63,A*1.03,{rx:1.57}),g("#555",Ve(.1,.1,.28,8),M,.63,A*1.04,{rx:1.57})}zt("wood","#a87343",.65,.75,.8,34.6,0,-19.5,{n:12}),k("wood","#8a5a33",.1,1.5,.1,34.9,.9,-19.5,{rz:-.6}),k("plain","#b9c2c8",.5,.35,.1,34.5,.85,-19.5);for(let m=0;m<16;m++)k("wood","#d9a868",.35,.1,.2,34.6+Ft(-1.6,1.6),.02,-19.5+Ft(-1.4,1.4),{ry:be()*3});for(let m=0;m<3;m++)k("plain","#30363b",16.5,.09,.09,27.6,.1,-29.2+m*6);k("plain","#f4f6f6",.8,1.7,.5,35.4,0,-14),k("emi","#5dff8a",.4,.25,.06,35.4,1.2,-13.73);for(let m=0;m<4;m++)ot(new Ye(.5,.2,6,12),"plain","#1f1f1f",46.6,.22+m*.38,5.4,{rx:1.57});for(let m=0;m<3;m++){zt("plain",["#c43a2f","#3f7fc0","#4a8a4a"][m],.55,.55,1.5,35.4+m*1.25,0,5.4,{n:14});for(let d of[.45,1])zt("plain","#222",.57,.57,.06,35.4+m*1.25,d,5.4,{n:14})}{for(let h of[-.85,.85])ot(new Ye(.62,.07,5,16),"plain","#222",40.4+h,.7,6.4);k("plain","#2fa36b",1.5,.09,.09,40.4,.95,6.4,{rz:.3}),k("plain","#2fa36b",.09,.95,.09,40.4-.35,.6,6.4,{rz:.25}),k("plain","#2fa36b",.09,.95,.09,40.4+.6,.65,6.4,{rz:-.25}),k("plain","#222",.45,.1,.2,40.4-.45,1.5,6.4),k("plain","#222",.1,.1,.7,40.4+.72,1.6,6.4)}k("plain","#e8f0f2",2.6,.16,1,22.8,.9,25.1-.1);for(let m of[-1,1])k("plain","#9aa3a8",.1,.9,.8,22.8+m,0,25);k("plain","#3f86c8",.6,.14,.8,21.9,1.05,25),zt("plain","#ddd",.09,.12,8,35.6,0,34,{n:6}),k("plain","#f2b632",2.2,1.3,.06,36.8,6.4,34),k("plain","#c43a2f",.7,.5,.08,36.8,6.8,34);for(let m=0;m<5;m++)k("wood","#b98549",1.2,1.1,1.2,47+m%2*.3-.6,m>2?1.1:0,20+m%3*1.35);Mn("#7a8a50",.55,39.6,.4,20.4,{duro:1}),k("plain","#5b8ac0",2,.35,.9,43.8,.05,22.4,{ry:.3});let v=(m,d,h,g)=>{let S=Math.hypot(h-m,g-d),M=S/1.05|0,A=Math.abs(h-m)>1;for(let E=0;E<M;E++){let x=E/M;ot(new Ye(.42,.035,3,8),"plain","#cfd6da",m+(h-m)*x,3.72,d+(g-d)*x,{ry:A?1.1:.5})}};v(-47,-38,47,-38),v(-50,-35,-50,35),v(50,-35,50,35),v(-47,38,-6,38),v(6,38,47,38);for(let m=0;m<90;m++){let d=m%4,h=Ft(-46,46),g=Ft(-35,35);if(d===2&&Math.abs(h)<7)continue;let[S,M]=d===0?[h,-37.25]:d===1?[-49.25,g]:d===2?[h,38.8]:[49.25,g];Mn("#6fa548",Ft(.2,.45),S,Ft(.1,2.4),M,{d:0})}zt("wood","#7a5230",.14,.16,3.6,6.4,-.4,42),k("wood","#e8c98a",2.4,.65,.14,7,2.4,42.1,{ry:.15}),k("wood","#e8c98a",2.2,.65,.14,5.8,1.6,42.1,{ry:-.15});for(let m=0;m<120;m++){let d=be()*6.283,h=Ft(1.12,1.9),g=Math.cos(d)*62*h,S=Math.sin(d)*50*h;tr(g,S)<3||Math.abs(g)<58.5&&Math.abs(S)<46.5||Math.abs(g)<4&&S>0||(m%3?Mn(["#a7a398","#8d8a82"][m%2],Ft(.4,1.1),g,Ln(g,S)-.3,S,{duro:1}):(zt("wood","#a87343",.5,.65,.8,g,Ln(g,S)-.5,S,{n:12}),zt("plain","#e0b57c",.42,.42,.04,g,Ln(g,S)+.31,S,{n:12})))}for(let[m,d,h]of[[-62,34,.4],[-64,30.6,1.2],[62,12,2.6]])s(m,d,h,"#b9793f",1,{a:1.95,y:Ln(m,d)-.4})}function Ln(i,t){let e=Math.max(Math.abs(i)-52,Math.abs(t)-40,0),n=Math.min(1,e/45);return n=n*n*(3-2*n),t>30&&(n*=Math.min(1,Math.max(0,(Math.abs(i-7*Math.sin((t-38)/16))-4)/14))),n*=Math.min(1,Math.max(0,(tr(i,t)-3)/13)),n*(7+5*Math.sin(i*.045+1)*Math.cos(t*.05)+3*Math.sin(i*.09+t*.07))}function G_(){let n=document.createElement("canvas");n.width=2080,n.height=1600;let s=n.getContext("2d"),r=x=>(x+52)*20,a=x=>(x+40)*20,o=(x,b,L)=>{let y=document.createElement("canvas");y.width=y.height=L;let P=y.getContext("2d");return P.drawImage(x.image,0,0,L,L),P.globalCompositeOperation="multiply",P.fillStyle=b,P.fillRect(0,0,L,L),s.createPattern(y,"repeat")};s.fillStyle=o(fi.grass,"#a3cf63",600),s.fillRect(0,0,2080,1600);for(let x=0;x<60;x++){let b=be()*2080,L=be()*1600,y=Ft(40,150),P=s.createRadialGradient(b,L,0,b,L,y);P.addColorStop(0,be()>.5?"rgba(70,120,30,.28)":"rgba(230,240,120,.22)"),P.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=P,s.fillRect(b-y,L-y,y*2,y*2)}let l=(x,b,L,y,P,R)=>{s.beginPath();for(let T=0;T<=48;T++){let I=T/48*6.2832,N=1+.09*Math.sin(I*3+R)+.06*Math.sin(I*7+R*2);s[T?"lineTo":"moveTo"](r(x+Math.cos(I)*L*N),a(b+Math.sin(I)*y*N))}s.fillStyle=P,s.fill()},c=o(fi.soil,"#a98256",128);l(-8.6,26.4,8,11.4,c,1),l(-41,4.6,6.6,5.4,"rgba(150,115,70,.55)",2),l(41,4,7.6,6,c,3),l(24.5,7,6,4,"rgba(165,125,80,.6)",4),l(12.6,-17.8,4.4,5.4,c,5),l(8.6,2.4,4.9,4.7,"rgba(170,130,85,.7)",6),l(25.6,20,6.8,2.6,c,7),l(42,27,6,4.4,"rgba(165,125,80,.6)",8);let u=[[[0,40],[.9,30],[-.7,22],[0,14],[1,4],[-.8,-3],[0,-10],[0,-15]],[[-46,-9],[-36,-11],[-26,-9.4],[-17,-10],[-8,-10.8],[0,-10],[8,-9.3],[17,-10],[28,-11],[38,-9.2],[46,-10.4]],[[-46,14.6],[-36,13.2],[-26,14.8],[-17,14],[-8,13.3],[0,14],[8,14.7],[17,14],[28,13.2],[38,14.8],[46,13.6]],[[-17,34],[-18,26],[-16.4,20],[-17,14],[-17.9,4],[-16.4,-3],[-17,-10],[-17.8,-20],[-16.6,-28],[-17.4,-34]],[[17,34],[17.8,27],[16.6,20],[17,14],[16.4,5],[17.8,-3],[17,-10],[16.5,-20],[17.6,-28],[17,-34]],[[17,-13],[28,-15.6],[38,-14.6],[44,-10.4]],[[36.2,-14.6],[35.9,-19],[37.4,-22.2],[42,-22.6]],[[28,24.6],[24,23.6],[17,21]],[[-23.5,18.8],[-20,16],[-17,14.4]]],p=[4,3.2,3.2,2.7,2.7,1.8,1.6,1.7,1.7],f=()=>{u.forEach((x,b)=>{let L=new Jn(x.map(([y,P])=>new U(y,0,P)));s.beginPath(),L.getPoints(90).forEach((y,P)=>s[P?"lineTo":"moveTo"](r(y.x),a(y.z))),s.lineWidth=(p[b]+_)*20,s.stroke()});for(let[x,b,L]of[[0,14,4],[0,-10,3.4],[-17,-10,2.7],[17,-10,2.7],[-17,14,2.7],[17,14,2.7],[-3,-15.4,5],[4,-14.6,3.6]])s.beginPath(),s.arc(r(x),a(b),(L+_/2)*20,0,7),s.fill()},_;s.lineCap=s.lineJoin="round",_=1.3,s.strokeStyle=s.fillStyle="rgba(60,90,25,.35)",f(),_=.75,s.strokeStyle=s.fillStyle=o(fi.stone,"#b9b1a0",90),f(),_=0,s.strokeStyle=s.fillStyle=o(fi.gravel,"#f3e5c6",128),f(),s.strokeStyle="rgba(120,95,60,.35)";for(let x of[])s.lineWidth=4,s.beginPath(),s.arc(r(0),a(14),x*20,0,7),s.stroke();let v=new ri(n);v.colorSpace=Qe,v.anisotropy=8;let m=new ee(new Bn(104,80),la($e({map:v,roughness:1})));m.rotation.x=-Math.PI/2,m.position.y=.1,m.receiveShadow=!0;let d=new ze;d.add(m);let h=[],g=[],S=40;for(let x=0;x<S;x++){let b=39+x*2.2,L=7*Math.sin((b-38)/16)*Math.min(1,(b-38)/10);for(let y of[-1,1])h.push(L+y*2.4,.02,b),g.push(y*.6,b/4)}let M=[];for(let x=0;x<S-1;x++){let b=x*2;M.push(b,b+2,b+1,b+1,b+2,b+3)}let A=new Fe;A.setAttribute("position",new le(h,3)),A.setAttribute("uv",new le(g,2)),A.setIndex(M),A.computeVertexNormals();let E=new ee(A,la($e({map:fi.gravel,color:"#e6d6b4",roughness:1,side:2})));return E.receiveShadow=!0,d.add(E),d}function Af(i,t){let e=h=>$e(h),n=e({color:i,roughness:.32,metalness:.35}),s=e({color:"#1b2025",roughness:.45,metalness:.3}),r=e({color:"#6f7a83",roughness:.35,metalness:.5}),a=new qe({color:t,toneMapped:!1}),o=(h,g,S,M)=>{let A=new ze;return A.position.set(g,S,M),h.add(A),A},l=(h,g,S,M,A,E,x={})=>{let b=new ee(g,S);return b.position.set(M,A,E),b.scale.set(x.x||1,x.y||1,x.z||1),b.rotation.set(x.rx||0,x.ry||0,x.rz||0),b.receiveShadow=!0,h.add(b),b},c=(h,g=18)=>new ji(h.map(([S,M])=>new dt(S,M)),g),u=new ze,p=o(u,0,1,0);l(p,Ht(.15,16,12),s,0,.02,0,{x:1.15,y:.8,z:.85}),l(p,c([[0,-.1],[.1,-.1],[.17,-.02],[.165,.07],[.1,.11],[0,.11]]),n,0,0,0,{z:.78}),l(p,Ve(.085,.1,.2,14),s,0,.17,0);for(let h of[.13,.18,.23])l(p,new Ye(.098,.012,6,18),r,0,h,0,{rx:1.57,y:.9});let f=o(p,0,.24,0);l(f,c([[0,0],[.12,0],[.16,.06],[.205,.2],[.235,.34],[.215,.44],[.13,.51],[.07,.53],[0,.53]]),n,0,0,0,{x:1.06,z:.66}),l(f,c([[.02,0],[.125,-.005],[.175,.09],[.2,.18]]),s,0,.005,.012,{x:1.03,z:.69}),l(f,Le(.2,.2,.05,.4),s,0,.31,-.15),l(f,de(.017,.13),a,0,.37,.158,{rz:1.57});for(let h of[-1,1])l(f,de(.012,.16),r,h*.1,.24,.142,{rz:h*.25,rx:-.12});l(f,Ve(.045,.055,.12,12),s,0,.56,0);let _=o(f,0,.62,0);l(_,Ht(.115,20,16),n,0,.1,-.008,{x:.92,y:1.25,z:1.02}),l(_,new Ge(.117,20,12,.35,2.44,.95,.95),s,0,.1,.002,{x:.94,y:1.26,z:1.06});for(let h of[-1,1])l(_,Ht(.016,8,6),a,h*.04,.115,.119),l(_,Ve(.036,.036,.03,14),r,h*.104,.095,-.005,{rz:1.57});l(_,Ht(.06,10,8),s,0,-.02,.01,{y:.7});let v=[-1,1].map(h=>{let g=o(f,h*.275,.405,0);l(g,Ht(.085,16,12),n,0,0,0,{x:.95}),l(g,Ve(.05,.05,.1,14),s,-h*.05,0,0,{rz:1.57}),l(g,c([[0,0],[.05,0],[.062,-.08],[.052,-.22],[.04,-.25],[0,-.25]].map(([A,E])=>[A,E])),n,0,-.05,0);let S=o(g,0,-.33,0);l(S,Ht(.05,12,10),s,0,0,0),l(S,Ve(.034,.034,.115,12),r,0,0,0,{rz:1.57}),l(S,c([[0,0],[.045,-.02],[.057,-.08],[.044,-.2],[.034,-.23],[0,-.23]]),n,0,-.02,0);let M=o(S,0,-.28,0);l(M,Ve(.026,.028,.05,10),r,0,.01,0),l(M,Le(.045,.09,.075,.4),s,0,-.055,.005);for(let A=0;A<3;A++)l(M,de(.011,.05),s,0,-.13,-.022+A*.024,{rx:-.2});return l(M,de(.011,.04),s,-h*.012,-.07,.055,{rx:-.7}),{h:g,co:S}}),m=[-1,1].map(h=>{let g=o(p,h*.115,-.04,0);l(g,Ht(.078,14,12),s,0,0,0),l(g,Ve(.045,.045,.05,14),r,h*.07,0,0,{rz:1.57}),l(g,c([[0,0],[.07,-.02],[.088,-.1],[.074,-.26],[.056,-.37],[0,-.38]]),n,0,-.03,0,{z:1.08});let S=o(g,0,-.45,0);l(S,Ht(.058,14,10),s,0,0,0),l(S,Ve(.036,.036,.135,14),r,0,0,0,{rz:1.57}),l(S,Le(.085,.1,.05,.45),n,0,.005,.045),l(S,c([[0,0],[.05,-.02],[.066,-.11],[.05,-.25],[.034,-.36],[0,-.37]]),n,0,-.03,-.012,{z:1.12}),l(S,de(.017,.24),s,0,-.2,.05);let M=o(S,0,-.44,0);return l(M,Ht(.036,10,8),r,0,0,0),l(M,Le(.085,.05,.235,.45),s,0,-.05,.04),l(M,Le(.07,.035,.13,.45),n,0,-.022,.055),{h:g,ro:S,to:M}});return{R:u,ca:_,br:v,paso:(h,g=1)=>{let S=Math.sin(h),M=Math.cos(h);m.forEach((A,E)=>{let x=E?S:-S,b=E?M:-M,L=-.46*x*g,y=(.12+.8*Math.max(0,b))*g;A.h.rotation.x=L,A.ro.rotation.x=y,A.to.rotation.x=-(L+y)*.72}),v.forEach((A,E)=>{let x=E?S:-S;A.h.rotation.x=.4*x*g,A.h.rotation.z=(E?1:-1)*.1,A.co.rotation.x=-.32-.18*(1-x)*g}),p.position.y=1-.035*g*Math.abs(S)-.012,p.rotation.y=.06*S*g,f.rotation.y=-.1*S*g,f.rotation.x=.04*g}}}var ah=new Jn([[0,14],[8,14.6],[17,13.8],[16.5,5],[17.7,-3],[16.8,-9.8],[8,-9.4],[0,-10.2],[-8,-10.8],[-16.8,-9.8],[-16.5,-3],[-17.8,4],[-16.8,13.8],[-8,13.4]].map(([i,t])=>new U(i,0,t)),!0,"centripetal");function k_(i,t){let n=Af("#c3cad1","#59e6ff"),s=ah.getLength(),r=new U,a=new U;n.R.scale.setScalar(1.62),i.add(n.R);let o=new ee(new An(.62,18),new qe({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}));return o.rotation.x=-Math.PI/2,i.add(o),t.push(l=>{let p=Math.floor(l/16),f=l-p*16,_=f<.6?f*f/1.2:f<12.4?f-.3:f<13?12.4-.3+(f-12.4)-(f-12.4)**2/1.2:12.4,v=f<.6?f/.6:f<12.4?1:f<13?(13-f)/.6:0,m=(p*12.4+_)*1.75,d=m%s/s;ah.getPointAt(d,r),ah.getPointAt((d+.004)%1,a),n.R.position.set(r.x,.13,r.z),n.R.rotation.y=Math.atan2(a.x-r.x,a.z-r.z),n.paso(m/2.52*Math.PI*2,v);let h=v?0:Math.sin((f-13)/3*Math.PI);n.ca.rotation.y=v?.12*Math.sin(l*.7):Math.sin((f-13)*2.1)*.75,v||(n.br[1].h.rotation.x=-2.5*h,n.br[1].co.rotation.x=-.4-.35*h,n.br[1].h.rotation.z=.1+h*(.35+.22*Math.sin(l*9))),o.position.set(r.x+.35,.16,r.z-.3)}),n.R}function Sf(i,t,e,n,s,r,a,o=1.5){let l=Af(s,r);l.R.scale.setScalar(o),l.R.position.set(t,.32,e),l.R.rotation.y=n,l.paso(0,0),a&&a(l),l.R.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),i.add(l.R)}function V_(i,t,e){k("stone","#cfd3d4",9.4+.8,.3,6+4.6,42,0,-27.6+1.9),k("plain","#e9edee",9.4,4.2,.35,42,.3,-27.6-6/2);for(let m of[-1,1])k("plain","#e9edee",.35,4.2,6,42+m*9.4/2,.3,-27.6),k("plain","#2f3f4c",2.1,4.2,.35,42+m*3.65,.3,-27.6+6/2),k("emi","#54e0ff",.12,3.4,.1,42+m*2.52,.5,-27.6+6/2+.2),k("emi","#a8ecff",1.2,.9,.1,42+m*3.7,2.4,-27.6+6/2+.2);k("plain","#2f3f4c",5.4,.9,.35,42,3.6,-27.6+6/2),k("emi","#8fdff2",5,3.1,.1,42,.35,-27.6+6/2-.5),ot(new sn(6.4,6.4,9.4+1,24,1,!0,-.62,1.24),"roof","#4fa3b5",42,-.35,-27.6,{pre:new _e().makeRotationZ(Math.PI/2).multiply(new _e().makeRotationY(Math.PI/2))});for(let m of[-3,0,3])k("emi","#c9f6ff",1.5,.12,1.3,42+m,6,-27.6);zt("plain","#dfe5e8",.05,.07,3.4,46,5.4,-27.6-1.5),ot(new Ge(1.1,16,6,0,6.3,0,.95),"plain","#f4f6f7",42-3.6,7,-27.6-.6,{rx:-2.2}),zt("plain","#8d979d",.08,.08,1.3,42-3.6,5.5,-27.6-.7);for(let m=0;m<3;m++)k("plain","#dfe5e8",1.3-m*.3,.07,.07,46,7.4+m*.6,-27.6-1.5);{let m=document.createElement("canvas");m.width=512,m.height=96;let d=m.getContext("2d");d.fillStyle="#0f1d28",d.fillRect(0,0,512,96),d.strokeStyle="#54e0ff",d.lineWidth=8,d.strokeRect(4,4,504,88),d.fillStyle="#eafcff",d.font='900 74px "Arial Black",Impact,sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("TECNOLOG\xCDA",256,51,486);let h=new ri(m);h.colorSpace=Qe;let g=new ee(new Bn(9.2,1.75),new qe({map:h,toneMapped:!1}));g.position.set(42,5.35,-27.6+6/2+.75),g.rotation.x=-.35,i.add(g);for(let S of[-1,1])k("plain","#555",.14,1.5,.14,42+S*3.8,4.2,-27.6+6/2+.45)}let o=.3,l=-27.6+6/2+.75;k("wood","#c79255",2.6,.14,1,42-3.5,1.25,l+.1);for(let m of[-1,1])k("plain","#555",.1,.95,.8,42-3.5+m*1.15,o,l+.1);for(let m of[-.75,.2])k("plain","#1b242b",.85,.6,.08,42-3.5+m,1.5,l-.15,{rx:-.12}),k("emi",m<0?"#7dffb0":"#6fd0ff",.74,.48,.06,42-3.5+m,1.56,l-.08,{rx:-.12});k("plain","#f0a53a",.6,.7,.6,42-2.55,1.4,l+.1),k("emi","#fff2c0",.4,.3,.05,42-2.55,1.5,l+.42);for(let m=0;m<2;m++){k("plain","#222b32",.8,2.4,.8,42+3.1+m*.95,o,l-.05);for(let d=0;d<5;d++)k("emi",d%2?"#54e0ff":"#7dff8a",.5,.08,.04,42+3.1+m*.95,.7+d*.4,l+.37)}Sf(i,42-1.1,-27.6+5.1,.15,"#bfc7ce","#59e6ff",m=>{m.br[0].h.rotation.x=-.5,m.br[0].co.rotation.x=-1.1}),Sf(i,42+4.1,-27.6+5.3,-.5,"#3b444c","#ffb03a",m=>{m.br[1].h.rotation.x=-1.2,m.br[1].co.rotation.x=-.5},1.45);{let m=new _e().makeRotationY(-.5).setPosition(42.6,.3,-21.5),d=(h,g,S,M,A,E={},x="plain")=>ot(g,x,h,S,M,A,{in:m,...E});d("#f2c230",de(.24,.8),0,.85,0,{rz:1.57}),d("#20272c",Le(.42,.3,.32,.4),.75,.95,0),d("#54e0ff",Ht(.06,6,5),.97,.98,.09,{},"emi"),d("#54e0ff",Ht(.06,6,5),.97,.98,-.09,{},"emi");for(let h of[-.42,.42])for(let g of[-.26,.26])d("#20272c",de(.075,.3),h-.08,.62,g,{rz:.6}),d("#20272c",de(.06,.3),h-.08,.27,g,{rz:-.6})}let c=42+2.2,u=-27.6+4.6;zt("plain","#26323b",1.35,1.45,.16,c,.3,u,{n:28}),ot(new Ye(1.12,.07,5,28),"emi","#ffd23f",c,.48,u,{rx:1.57});for(let m of[-1,1])k("emi","#fff",.13,.03,.9,c+m*.3,.46,u);k("emi","#fff",.6,.03,.13,c,.46,u);let p=m=>{let d=new ze,h=$e({color:m,roughness:.4}),g=$e({color:"#252c32"}),S=[],M=(A,E,x,b,L)=>{let y=new ee(A,E);return y.position.set(x,b,L),y.castShadow=!0,d.add(y),y};M(Ht(.42,14,10),h,0,0,0).scale.set(1.4,.5,.9),M(Ht(.15,8,6),g,.5,-.16,0);for(let A of[-1,1])for(let E of[-1,1]){let x=M(de(.06,1),h,A*.6,.05,E*.5);x.rotation.order="YXZ",x.rotation.z=1.57,x.rotation.y=-A*E*.7,M(Ve(.1,.12,.24),g,A*.98,.1,E*.85);let b=M(Ht(.6,10,5),g,A*.98,.26,E*.85);b.scale.set(1,.04,.12),S.push(b)}for(let A of[-1,1])M(new Ye(.34,.035,5,12,Math.PI),g,0,-.12,A*.3).rotation.z=Math.PI;return i.add(d),[d,S]},[f]=p("#ff6a3c");f.position.set(c,.98,u),f.rotation.y=.6;let[_,v]=p("#54c8ff");t.push(m=>{_.position.set(42-1.5+Math.sin(m*.7)*2.4,8.4+Math.sin(m*1.7)*.4,-27.6+4.4+Math.cos(m*.7)*1.6),_.rotation.y=-m*.7,v.forEach((d,h)=>d.rotation.y=m*30*(h%2?1:-1))}),kn(42-3.6,-27.6+5.3,3,"#3b6fb0","#2f3640",{pelo:"#2a1a12"}),e.splice(8,0,[42,3.2,-27.6+4.6])}function W_(){let i="#6f7c86",t="#39434b";for(let o of[-1,1]){let l=o*1.56;k("plain","#4d5963",3,4.1,.16,l,.15,38);for(let c of[.15,2.1,4.05])k("plain",i,3.04,.26,.34,l,c,38);for(let c of[-1.4,1.4])k("plain",i,.26,4.1,.34,l+c,.15,38);for(let c of[-1,1])ot(ke(3.1,.2,.24),"plain",i,l,1.25,38,{rz:c*.6}),ot(ke(3.1,.2,.24),"plain",i,l,3.2,38,{rz:c*.6});for(let c=0;c<8;c++)ot(new ln(.1,.7,6),"plain","#c3ccd2",l-1.3+c*.37,4.62,38);for(let c=0;c<4;c++)for(let u of[-1,1])ot(Ht(.07,6,5),"plain","#d5dce0",l-1.4+c*.93,2.24,38+u*.19);for(let c of[.8,3.4])zt("plain","#2b3238",.13,.13,.55,o*3.12,c,38);for(let c=0;c<5;c++)ot(ke(.3,.3,.03),"plain",c%2?"#17150c":"#f2b632",l-1.12+c*.56,.62,38.2)}for(let o of[-1,1])de&&ot(de(.07,.7),"plain","#e6ecef",o*.24,2,38.32);k("plain","#2b3238",.4,.6,.2,3.55,1.7,39.25),k("emi","#ff4030",.14,.14,.06,3.55,2.05,39.37);let e=55.6,n=43.6,s=-3,r=5.6,a=[[-e,-n,e,-n],[e,-n,e,n],[-e,-n,-e,n],[-e,n,s,n],[r,n,e,n]];for(let[o,l,c,u]of a){let p=Math.hypot(c-o,u-l),f=Math.atan2(-(u-l),c-o),_=Math.round(p/.8),v=h=>[o+(c-o)*h,l+(u-l)*h],m=Math.round(p/5.5);for(let h=0;h<=_;h++){let[g,S]=v(h/_),M=Ln(g,S)-.35;k("plain",i,.13,2.7,.13,g,M,S),ot(new ln(.13,.62,5),"plain","#dbe2e6",g,M+3,S)}for(let h=0;h<=m;h++){let[g,S]=v(h/m),M=Ln(g,S)-.4;if(k("plain",t,.34,3.4,.34,g,M,S),ot(Ht(.24,8,6),"plain","#dbe2e6",g,M+3.5,S),h<m){let[A,E]=v((h+1)/m),x=p/m,b=(g+A)/2,L=(S+E)/2,y=Ln(b,L)-.35;for(let P of[.45,2.35])k("plain",t,x,.14,.14,b,y+P,L,{ry:f})}}let d=p/1.5|0;for(let h=0;h<d;h++){let[g,S]=v((h+.5)/d);ot(new Ye(.4,.035,3,8),"plain","#c7d0d5",g,Ln(g,S)+2.75,S,{ry:f+1})}}for(let[o,l]of[[s,-1],[r,1]]){k("plain",t,.7,4,.7,o,-.4,n),ot(Ht(.42,10,8),"plain","#dbe2e6",o,3.8,n);for(let c=0;c<5;c++)k("plain",i,.12,2.5,.12,o+l*.25,-.1,n-.7-c*.6),ot(new ln(.12,.5,5),"plain","#dbe2e6",o+l*.25,2.65,n-.7-c*.6);for(let c of[.3,2.1])k("plain",t,.14,.14,3,o+l*.25,c,n-1.8)}}var Rf=new Jn([[-195,-10],[-140,14],[-95,2],[-70,12],[-58,21],[-50,24],[-43,25.6],[-37,28],[-33.6,32.6],[-33,38],[-35,47],[-44,60],[-50,78],[-40,110],[-52,150],[-46,195]].map(([i,t])=>new U(i,0,t)),!1,"centripetal"),lh=Rf.getSpacedPoints(190);function tr(i,t){let e=1e9;for(let n of lh){let s=n.x-i,r=n.z-t,a=s*s+r*r;a<e&&(e=a)}return Math.sqrt(e)}function X_(i,t){let e=document.createElement("canvas");e.width=64,e.height=256;let n=e.getContext("2d");n.fillStyle="#2f86a8",n.fillRect(0,0,64,256);for(let v=0;v<110;v++)n.fillStyle=["#4fa3c2","#2a7a9c","#8fcbdd","#3f95b6"][v%4],n.fillRect(be()*62|0,be()*256|0,2,Ft(10,46));let s=new ri(e);s.wrapS=s.wrapT=1e3,s.colorSpace=Qe;let r=260,a=[],o=[],l=[],c=[],u=Rf.getSpacedPoints(r),p=v=>v.x>-54.4&&v.z<42.6?.15:-.24;u.forEach((v,m)=>{let d=u[Math.min(r,m+1)],h=u[Math.max(0,m-1)],g=d.x-h.x,S=d.z-h.z,M=Math.hypot(g,S),A=-S/M,E=g/M,x=Math.min(Math.hypot(v.x+50,v.z-24),Math.hypot(v.x+33,v.z-38)),b=x<3?1.35:1.75+.25*Math.sin(m*.7);for(let L of[-1,1])a.push(v.x+A*b*L,p(v),v.z+E*b*L),o.push((L+1)/2,m*.22),x>2.2&&bf(v)&&Math.abs(v.x)<120&&v.z<100&&c.push([v.x+A*(b+.25)*L,p(v)-.05,v.z+E*(b+.25)*L]);if(m<r&&bf(v,.62)){let L=m*2;l.push(L,L+1,L+2,L+1,L+3,L+2)}});let f=new Fe;f.setAttribute("position",new le(a,3)),f.setAttribute("uv",new le(o,2)),f.setIndex(l),f.computeVertexNormals();let _=new ee(f,$e({map:s,roughness:.15,metalness:.2,side:2}));_.receiveShadow=!0,i.add(_),t.push(v=>s.offset.y=-v*.55),c.forEach(([v,m,d],h)=>{for(let g=0;g<2;g++)Mn(h%3?"#b9b2a5":"#8f887c",Ft(.28,.6),v+Ft(-.3,.3),m,d+Ft(-.3,.3),{d:0})})}var bf=(i,t=1.05)=>{let e=(i.x+37)/8.9,n=(i.z-27)/6.6;return e*e+n*n>t};function Ef(i,t,e){let n=e?Math.PI/2:0,s=4.4,r=new Cn;r.moveTo(-s/2,0),r.lineTo(-1.45,0),r.lineTo(-1.45,.75),r.absarc(0,.75,1.45,Math.PI,0,!0),r.lineTo(1.45,0),r.lineTo(s/2,0),r.lineTo(s/2,3),r.lineTo(-s/2,3),r.closePath();let a=new yi(r,{depth:1.36,bevelEnabled:!1,curveSegments:14});a.translate(0,0,-.68),ot(a,"stone","#c4bba9",i,0,t,{ry:n}),k("stone","#e2dccf",s,.35,1.6,i,3,t,{ry:n});let o=new _e().makeRotationY(n).setPosition(i,0,t);for(let l of[-.74,.74]){for(let c=0;c<=10;c++){let u=c/10*Math.PI;ot(ke(.5,.42,.2),"stone",c===5?"#fff3dc":"#ddd2bd",Math.cos(u)*1.68,.75+Math.sin(u)*1.68,l,{in:o,rz:u})}for(let c of[-1,1])ot(ke(.5,.75,.2),"stone","#ddd2bd",c*1.7,.38,l,{in:o})}for(let l=-2;l<=2;l++)ot(de(.055,1.9-Math.abs(l)*.28),"plain","#2b3238",l*.5,1-Math.abs(l)*.12,0,{in:o});ot(de(.05,2.6),"plain","#2b3238",0,1.15,0,{in:o,rz:1.57})}function q_(i,t){let e=(p,f,_,v,m="plain")=>{let d=new U(...p),h=new U(...f),g=h.clone().sub(d),S=g.length(),M=new sn(_*.55,_,S,6),A=new _e().compose(d.clone().add(h).multiplyScalar(.5),new wn().setFromUnitVectors(new U(0,1,0),g.normalize()),new U(1,1,1));ot(M,m,v,0,0,0,{in:A})};kn(-32.8,28.6,-1.57,"#c9793a","#46536b",{y:.64,gorro:"#d9b45a"}),k("wood","#7a5230",.16,.7,.16,-33.1,.6,28.9),e([-32.2,.7,28.8],[-37.4,4.3,29.5],.075,"#7a3f1d","wood"),e([-37.4,4.3,29.5],[-37.8,.2,29.6],.022,"#f4f6f6");let n=new ee(Ht(.2,10,8),$e({color:"#e8321c"}));i.add(n),t.push(p=>n.position.set(-37.8,.26+Math.sin(p*2.2)*.07,29.6)),e([-29.4,.6,27.5],[-31.8,3.7,25.6],.07,"#2f6f4a"),e([-31.8,3.7,25.6],[-33.4,.2,24.9],.02,"#f4f6f6"),ot(Ht(.15,8,6),"plain","#ffd23f",-33.4,.26,24.9),zt("plain","#4a90c0",.34,.27,.55,-29.7,.64,29.1);for(let p=0;p<3;p++)ot(Ht(.13,8,6),"plain","#c9d3d8",-29.8+p*.12,1.22,29+p*.08,{sx:2,rz:.7});let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.strokeStyle="#f3ead0",r.lineWidth=5;for(let p=-128;p<256;p+=21)r.beginPath(),r.moveTo(p,0),r.lineTo(p+128,128),r.moveTo(p+128,0),r.lineTo(p,128),r.stroke();let a=new ri(s);a.colorSpace=Qe,a.wrapS=a.wrapT=1e3,a.repeat.set(3,1.6);let o=$e({map:a,transparent:!0,alphaTest:.35,side:2,roughness:1}),l=new Bn(4,1.9,14,4),c=l.attributes.position;for(let p=0;p<c.count;p++){let f=c.getX(p);c.setZ(p,Math.sin(f*2.4)*.14),c.setY(p,c.getY(p)-.28*(1-f/2*(f/2)))}l.computeVertexNormals();let u=new ee(l,o);u.position.set(-29.3,1.62,19.6),u.rotation.y=.25,u.castShadow=!0,i.add(u);for(let p of[-1,1])zt("wood","#8a5a33",.09,.12,3,-29.3+p*2*Math.cos(.25),0,19.6-p*2*Math.sin(.25));e([-31.2,2.65,20.1],[-27.4,2.65,19.1],.04,"#e8d6ab");for(let p=0;p<7;p++)ot(Ht(.12,7,5),"plain","#f08a1c",-31.1+p*.6,2.42-.2*Math.sin(p/6*3.14),20.08-p*.155);e([-28.4,.3,30.6],[-30.6,1.3,31.8],.06,"#a5713f","wood"),ot(new Ye(.48,.05,5,16),"plain","#c3ccd2",-31,1.45,32.05,{rx:1.2,ry:.5});{let p=new ee(new Ge(.47,12,7,0,6.3,1.57,1.57),o);p.position.set(-31,1.42,32.05),i.add(p)}}function Y_(i,t){let e=new ze;e.position.set(-41.3,0,33.4),e.rotation.y=2.6,e.updateMatrix(),i.add(e);let n=e.matrix.clone(),s=(c,u,p,f=0,_=0)=>n.clone().multiply(new _e().makeRotationY(_).setPosition(c,u,p)).multiply(new _e().makeRotationX(f)),r=(c,u,p,f,_,v)=>{let m=new Cn;for(let M=0;M<=56;M++){let A=M/56*6.2832,E=1+.05*Math.sin(A*3+v)+.04*Math.sin(A*5+v*2);m[M?"lineTo":"moveTo"](Math.cos(A)*u*E,-Math.sin(A)*p*E)}let d=new zs(m),h=d.attributes.uv,g=d.attributes.position;for(let M=0;M<h.count;M++)h.setXY(M,g.getX(M)/5,g.getY(M)/5);let S=new ee(d,_);return S.rotation.x=-Math.PI/2,S.position.set(0,f,c),S.receiveShadow=!0,e.add(S),S},a=(c,u={})=>la($e({color:c,roughness:1,...u})),o=r(1.25,5.1,2.9,.158,$e({color:"#7fd6dc",transparent:!0,opacity:.6,roughness:.2,depthWrite:!1}),1),l=r(.6,5.15,2.75,.166,new qe({color:"#f4fbfb",transparent:!0,opacity:.55,depthWrite:!1}),1);r(.4,5.05,2.75,.176,a("#cbb07a",{map:fi.soil,roughness:.6}),1),r(-.2,5,2.6,.19,a("#f5e2b2",{map:fi.soil}),1),t.push(c=>{let u=1+.018*Math.sin(c*1.1);l.scale.set(u,1+.05*Math.sin(c*1.1),1),o.material.opacity=.5+.12*Math.sin(c*1.1+1)});for(let[c,u,p,f]of[[-2.15,.08,"#3f9fd0","#ff8a4c"],[.35,-.08,"#3fb37a","#ffd23f"]]){let _=s(c,.2,.1,0,u),v="#b9793f",m=(d,h,g,S,M,A,E={})=>ot(g,d,h,S,M,A,{in:_,...E});for(let d of[-1,1])m("wood",v,Le(.12,.13,2.3,.3),d*.47,.52,.35),m("wood",v,Le(.12,.52,.12,.3),d*.47,.26,1.35),m("wood",v,Le(.12,.52,.12,.3),d*.47,.26,-.65),m("wood",v,Le(.11,.12,1.35,.3),d*.47,.74,-1.2,{rx:.32}),m("wood",v,de(.045,.5),d*.4,.42,-1.4,{rx:-.2}),m("wood","#d39a5c",Le(.1,.08,.8,.4),d*.55,.88,-.1);for(let d=0;d<8;d++)m("wood","#d39a5c",Le(.9,.06,.2,.3),0,.6,-.55+d*.27);m("plain","#f6f1e4",Le(.84,.16,2,.45),0,.72,.4),m("plain","#f6f1e4",Le(.84,.16,1.35,.45),0,.92,-1.15,{rx:.32});for(let d of[-.35,.05,.45,.85,1.25])m("plain",p,Le(.86,.17,.13,.4),0,.722,d);m("plain",f,de(.13,.42),0,1.14,-1.55,{rz:1.57});for(let d of[0,.26])ot(de(.07,.18),"plain",p,c-.1+d,.24,1.95,{in:n,rx:1.57,sz:.5})}{let c=s(3.15,.2,-1.35,-.05);ot(de(.055,3.5),"wood","#c98f52",0,1.8,0,{in:c});for(let u=0;u<10;u++)ot(new Ge(1.75,5,6,u*Math.PI/5,Math.PI/5,0,1.02),"plain",u%2?"#fffaf0":"#e8452f",0,1.75,0,{in:c,sy:.95});for(let u=0;u<10;u++){let p=(u+.5)*Math.PI/5;ot(Le(.88,.22,.05,.4),"plain",u%2?"#fffaf0":"#e8452f",-Math.cos(p)*1.46,2.56,Math.sin(p)*1.46,{in:c,ry:p+1.57})}ot(Ht(.12,10,8),"plain","#ffd23f",0,3.45,0,{in:c})}zt("wood","#b9793f",.42,.42,.09,-.9,.72,.25,{n:18,in:n}),zt("wood","#b9793f",.07,.1,.6,-.9,.18,.25,{in:n});for(let[c,u]of[[-1.06,"#ffb347"],[-.74,"#ff6f61"]])zt("plain",u,.1,.08,.3,c,.81,.25,{in:n}),ot(de(.012,.3),"plain","#fff",c+.04,1.18,.25,{in:n,rz:-.3});for(let c=0;c<6;c++)ot(new Ge(.36,4,9,c*Math.PI/3,Math.PI/3),"plain",["#e8452f","#fff","#ffd23f","#fff","#3f9fd0","#fff"][c],2.1,.54,1.2,{in:n});zt("plain","#3f9fd0",.22,.16,.36,-3.9,.18,.5,{in:n}),ot(Ht(.2,9,7),"plain","#f0d9a0",-3.9,.52,.5,{in:n,sy:.6})}function Z_(i){let t=[],e=[[-3.9,18.4],[3.7,9.6],[-3.6,-5.9],[3.9,-12.9],[-19.9,-7.2],[19.9,-7.2],[-19.9,17],[19.8,16.9],[-31,16.9],[-44.6,17],[30.6,16.6],[37.4,17],[-31.4,-8],[29.6,-8.1],[39.4,-12.4],[-15,-22.5],[15.2,-24.5],[-14.9,2.6],[14.7,1.6],[-19.8,27],[19.4,28.4],[14.6,33.6],[-3.4,30.6],[3.2,31.4],[-6.6,41.2],[8.6,42],[-24.6,35],[33.2,34.4],[-19.2,-32],[35,-20.4],[-48,8],[47.6,14.8]];for(let[g,S]of e){zt("plain","#2a3138",.2,.28,.45,g,0,S,{n:10}),zt("plain","#2a3138",.075,.11,4,g,.3,S,{n:8});let M=Math.atan2(-S,-g),A=g+Math.cos(M)*.62,E=S+Math.sin(M)*.62;ot(new Ye(.4,.05,5,10,Math.PI*.9),"plain","#2a3138",g+Math.cos(M)*.35,4.25,S+Math.sin(M)*.35,{ry:-M}),zt("plain","#2a3138",.12,.4,.24,A,4.12,E,{n:12}),ot(Ht(.24,10,8),"emi","#ffe3a0",A,4.02,E),t.push([A,E,6.4,1,4])}for(let g of[18,24,30,35,-6,0,6,11])for(let S of[-1,1])t.push([S*2.7,g,2.5,.7,1.7]);for(let g of[-44,-36,-28,-21,21,28,36,44])t.push([g,16.1,2.5,.7,1.7]),t.push([g,-8.1,2.5,.7,1.7]);for(let[g,S,M]of[[-5,-17,6.5],[4,-13.4,6],[24,5.6,6],[41,1.6,7],[27,24.4,5.5],[42,-22.6,6],[-41.5,1.6,5],[-25.4,7.4,5],[9.3,25.5,7],[42,28,5.5],[-41,33.4,5],[0,36.4,5],[43,20.6,4.5],[-24,-14,4.5]])t.push([g,S,M,.8,0]);let n=(g,S,M,A)=>{k("plain","#2a3138",.24,.5,.24,g+M*.8,2,S+A*.8),ot(Ht(.17,8,6),"emi","#ffd58a",g+M*1,2.05,S+A*1),t.push([g+M*2.2,S+A*2.2,4.2,.75,2])};for(let g=-40;g<=40;g+=13.4)n(g,-38,0,1);for(let g of[-20,-10,14,26,40])n(g,38,0,-1);for(let g of[-26,-13,14,29])n(50,g,-1,0);for(let g of[-26,-13,12])n(-50,g,1,0);let s=(g,S,M,A=.55)=>{for(let E=0;E<=M;E++){let x=E/M;ot(Ht(.11,7,5),"emi",["#ffd27a","#ff9a6b","#ffe9b0","#ffc24a"][E%4],g[0]+(S[0]-g[0])*x,g[1]+(S[1]-g[1])*x-A*Math.sin(x*3.1416),g[2]+(S[2]-g[2])*x)}},r=[[3.9,3.4,-3.2],[13.7,3.4,-3.2],[13.7,3.4,7.4],[3.9,3.4,7.4]];for(let[g,,S]of r)zt("wood","#7a5230",.07,.1,3.4,g,.1,S);r.forEach((g,S)=>s(g,r[(S+1)%4],11)),s([-9.4,4.1,-15.4],[-1.2,4.1,-15.4],11,.3);for(let[g,S]of[[-46.4,31.6],[-36.2,36]])zt("wood","#7a5230",.06,.08,1.9,g,.1,S),ot(new ln(.17,.5,8),"emi","#ff9a2f",g,2.2,S),t.push([g,S,4,.9,2.1]);let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,222,160,1)"),l.addColorStop(.25,"rgba(255,196,112,.62)"),l.addColorStop(.6,"rgba(255,160,70,.2)"),l.addColorStop(1,"rgba(255,140,50,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new ri(a);c.colorSpace=Qe;let u=[],p=[],f=[];for(let[g,S,M,A]of t){let E=.24+Math.random()*.03;for(let[x,b]of[[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])u.push(g+x*M,E,S+b*M),p.push((x+1)/2,(b+1)/2),f.push(A,A,A)}let _=new Fe;_.setAttribute("position",new le(u,3)),_.setAttribute("uv",new le(p,2)),_.setAttribute("color",new le(f,3));let v=new ee(_,new qe({map:c,vertexColors:!0,transparent:!0,opacity:0,blending:Xs,depthWrite:!1,fog:!1}));v.renderOrder=3,i.add(v);let m=t.filter(g=>g[4]>0),d=new Fe;d.setAttribute("position",new le(m.flatMap(g=>[g[0],g[4]+(g[4]>3?.55:.25),g[1]]),3));let h=new $i(d,new Ii({map:c,size:2.6,transparent:!0,opacity:0,blending:Xs,depthWrite:!1,fog:!1}));return h.renderOrder=4,i.add(h),[v,h]}function J_(i,t){let s=new U(0,1,0),r=new U,a=new U,o=$e({color:"#f2f5f6",roughness:.4}),l=$e({color:"#1c2226",roughness:.4}),c=(p,f)=>new qe({color:p,transparent:!0,opacity:f,depthWrite:!1,toneMapped:!1,fog:!1}),u=[[-50,-38],[50,-38],[50,38],[-50,38]].map(([p,f],_)=>{let v=new ze;v.position.set(p,8.6,f),v.rotation.order="YXZ";let m=(M,A,E,x,b,L=0)=>{let y=new ee(M,A);return y.position.set(E,x,b),y.rotation.x=L,y.castShadow=!0,v.add(y),y};m(new Ks(.95,.85,1.9,3,.16),o,0,0,0),m(new Ks(1.15,.12,2.3,2,.05),o,0,.52,.15),m(new sn(.33,.33,.3,14),l,0,0,1.02,1.57);let d=m(new Ge(.2,10,8),new qe({color:"#0c3a16",toneMapped:!1}),0,0,1.14);d.castShadow=!1;let h=(M,A,E)=>{let x=new sn(M,M*.7,1,8,1,!0);x.translate(0,.5,0);let b=new ee(x,c(A,E));return b.renderOrder=4,i.add(b),b},g=new ee(new An(2.1,24),c("#00f040",.55));g.rotation.x=-1.57,g.renderOrder=4,i.add(g);let S=new ee(new An(.5,16),c("#eafff0",1));return S.rotation.x=-1.57,S.renderOrder=5,i.add(S),i.add(v),{h:v,led:d,x:p,z:f,i:_,a:_===3?-2.45:Math.atan2(p,f),t:[h(.6,"#00e83a",.5),h(.2,"#d6ffe0",1)],p:g,p2:S}});t.push(p=>{for(let f of u){let _=((p-f.i*24/4)%24+24)%24,v=_<5,m=v?Math.min(1,_/.35,(5-_)/.35):0,d=v?-Math.cos(_/5*Math.PI):Math.cos((_-5)/19*Math.PI),h=f.a+d*(f.i===3?.95:2.1),g=25+4*Math.sin(h*3);a.set(f.x+Math.sin(h)*g,0,f.z+Math.cos(h)*g),a.y=Ln(a.x,a.z)+.35,f.p.position.copy(a),f.p2.position.copy(a),f.p2.position.y+=.05,a.y-=8.6,a.x-=f.x,a.z-=f.z,f.h.rotation.set(Math.atan2(-a.y,g),h,0);let S=a.length();a.normalize(),r.set(f.x,8.6,f.z).addScaledVector(a,1.15),f.led.material.color.set(v?"#4dff78":"#0c3a16");for(let M of[...f.t,f.p,f.p2])M.visible=m>0;m>0&&f.t.forEach((M,A)=>{M.position.copy(r),M.quaternion.setFromUnitVectors(s,a),M.scale.set(m,S-1.15,m)}),f.p.scale.setScalar(m*(1+.12*Math.sin(p*5))),f.p2.scale.setScalar(m)}})}function Cf(i,t,e){let n=(l,c)=>new qe({color:l,transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!1}),s=new U(0,1,0),r=new U,a=[[.5,t,.5],[.17,e,1]].map(([l,c,u])=>{let p=new sn(l,l*.6,1,8,1,!0);p.translate(0,.5,0);let f=new ee(p,n(c,u));return f.renderOrder=4,i.add(f),f}),o=[[1.8,t,.55],[.45,e,1]].map(([l,c,u],p)=>{let f=new ee(new An(l,22),n(c,u));return f.rotation.x=-1.57,f.renderOrder=4+p,i.add(f),f});return(l,c,u,p)=>{for(let v of[...a,...o])v.visible=p>0;if(!(p>0))return;let f=Ln(c,u)+.35;r.set(c-l.x,f-l.y,u-l.z);let _=r.length();r.normalize();for(let v of a)v.position.copy(l),v.quaternion.setFromUnitVectors(s,r),v.scale.set(p,_,p);o.forEach((v,m)=>{v.position.set(c,f+m*.05,u),v.scale.setScalar(p)})}}var oh=new Jn([[1.2,31],[1.2,21],[2.4,15.6],[10,15.9],[17.8,15.2],[28,14.4],[37,15.6],[44,14.6],[44.6,13],[37,13.4],[28,12],[18.4,12.4],[18.4,4],[19,-3],[18.4,-8.6],[28,-9.8],[38,-8.2],[44,-9],[44,-11],[38,-10.4],[28,-12],[18,-11.4],[8,-10.6],[0,-11.4],[-8,-12],[-18,-11.2],[-26,-10.6],[-36,-12],[-44,-10.6],[-44,-8.4],[-36,-9.8],[-26,-8.2],[-18.6,-8.6],[-18,-3],[-19.2,4],[-18.4,12.2],[-26,13.4],[-36,12],[-44,13],[-44,15.4],[-36,14.6],[-26,16],[-17,15.4],[-8,14.8],[-1.6,15.6],[-2,22],[-1,30]].map(([i,t])=>new U(i,0,t)),!0,"centripetal");function $_(i,t){let e=new ze,n=new ze;e.add(n),e.scale.setScalar(1.5),i.add(e);let s=(E,x=.95)=>$e({color:E,roughness:x}),r=s("#b67a3c"),a=s("#1d1916"),o=s("#d8a869"),l=s("#0b0908",.3),c=s("#c23b2e",.6),u=(E,x,b,L,y,P,R=1,T=1,I=1,N=0,H=0)=>{let F=new ee(x,b);return F.position.set(L,y,P),F.scale.set(R,T,I),F.rotation.set(N,0,H),F.castShadow=!1,E.add(F),F},p=new Ge(.3,14,10);u(n,new _n(.27,.75,5,14),r,0,.98,0,1,1,1,1.5),u(n,p,r,0,.98,.42,.98,1.22,1.05),u(n,p,o,0,.84,.5,.75,.95,.85),u(n,p,r,0,.93,-.46,.98,1.1,1.1),u(n,new _n(.265,.62,5,14),a,0,1.06,-.04,1.04,1,1,1.5),u(n,new _n(.17,.34,4,12),r,0,1.24,.66,1.05,1,1.15,.72),u(n,new _n(.15,.3,4,12),a,0,1.32,.55,1.1,1,1.1,.72),u(n,new Ye(.2,.035,6,16),c,0,1.27,.7,1,1.1,1,-.85);let f=new ze;f.position.set(0,1.46,.84),n.add(f),u(f,p,r,0,.02,.02,.68,.64,.76),u(f,p,a,0,.09,-.03,.62,.52,.66),u(f,new _n(.085,.2,4,10),a,0,-.06,.29,1.05,1,.95,1.57),u(f,p,l,0,-.03,.45,.17,.14,.14);for(let E of[-1,1])u(f,new ln(.085,.27,8),a,E*.12,.27,-.05,1,1,.55,-.08,-E*.12),u(f,p,l,E*.105,.06,.19,.1,.1,.1),u(f,p,o,E*.12,-.06,.12,.24,.3,.4);let _=new ze;_.position.set(0,1.02,-.72),n.add(_),u(_,new _n(.085,.5,4,10),a,0,-.22,-.2,1,1,1,.72),u(_,p,r,0,-.4,-.36,.32,.42,.36);let v=[[-1,.4],[1,.4],[-1,-.46],[1,-.46]].map(([E,x])=>{let b=new ze,L=new ze;return b.position.set(E*.17,.86,x),u(b,new _n(x>0?.085:.125,.26,4,10),r,0,-.16,0),L.position.set(0,-.4,0),u(L,new _n(.056,.32,4,8),o,0,-.2,0),u(L,p,o,0,-.41,.05,.25,.17,.36),b.add(L),n.add(b),{h:b,b:L,f:E>0==x>0?0:Math.PI,z:x}}),m=new ee(new An(.6,18),new qe({color:"#000",transparent:!0,opacity:.3,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.scale.set(.6,1.15,1),e.add(m),m.position.y=.03;let d=oh.getLength(),h=new U,g=new U,S=4.4,M=15,A=19;return t.push(E=>{E+=9;let x=Math.floor(E/A),b=E-x*A,L=(x*(M-.8)+(b<.8?b*b/1.6:b<M-.8?b-.4:b<M?M-1.2+(b-M+.8)-(b-M+.8)**2/1.6:M-.8))*S,y=b<.8?b/.8:b<M-.8?1:b<M?(M-b)/.8:0,P=L%d/d;oh.getPointAt(P,h),oh.getPointAt((P+.003)%1,g),e.position.set(h.x,.13,h.z),e.rotation.y=Math.atan2(g.x-h.x,g.z-h.z);let R=L/1.9*Math.PI*2;for(let N of v){let H=Math.sin(R+N.f);N.h.rotation.x=(N.z<0?.12:0)+H*.6*y,N.b.rotation.x=(N.z<0?-.22:0)+Math.max(0,Math.cos(R+N.f))*.95*y}n.position.y=Math.abs(Math.sin(R))*.07*y,n.rotation.x=0;let T=y?0:Math.sin(Math.min(1,(b-M)/(A-M))*Math.PI),I=x%2;f.rotation.set(y?.04*Math.sin(R*2):I?.75*T:-.12*T,y?0:Math.sin((b-M)*2)*.8*(I?.35:1),0),f.position.y=1.46-(I?.3*T:0),f.position.z=.84+(I?.1*T:0),_.rotation.set(-.35-.25*y,0,Math.sin(E*(y?5:11))*(y?.14:.42))}),e}function K_(){let i=document.getElementById("game");if(!i||i.dataset.g3||(i.dataset.g3=1,!window.WebGL2RenderingContext))return;performance.mark("g3a"),i.classList.add("carga");let t=document.createElement("div");t.id="g3-caja",t.innerHTML='<canvas id="g3-c" aria-label="Granja autosuficiente en 3D vista desde un dron"></canvas><div id="g3-carteles"></div><button id="g3-luna"><svg class="so" viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#ffb21c" d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 3h3v3H3zM18 3h3v3h-3zM3 18h3v3H3zM18 18h3v3h-3z"/><path fill="#ffd84a" d="M9 6h6v1h2v2h1v6h-1v2h-2v1H9v-1H7v-2H6V9h1V7h2z"/><path fill="#fff3b0" d="M9 8h3v1H10v2H8V9h1z"/></svg><svg class="lu" viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#f3edcf" d="M9 2h5v1h-2v2h-1v3h-1v4h1v3h2v2h3v1h4v1h-1v1h-2v1h-2v1H9v-1H6v-1H5v-2H4v-2H3V9h1V7h1V5h1V4h3z"/><path fill="#cfc6a0" d="M6 9h2v2H6zM8 15h2v2H8z"/><path fill="#fff" d="M18 4h1v2h2v1h-2v2h-1V7h-2V6h2z"/></svg></button><div id="g3-osd"></div><div id="g3-ayu"><span class="te">Pilota el dron: <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> o pulsa en la granja \xB7 Rueda: zoom</span><span class="ta">Toca la granja para mandar el dron \xB7 Dos dedos: zoom</span></div><div id="g3-pie"><div id="g3-pts"></div><button id="g3-pau">\u275A\u275A Pausa</button><button id="g3-gen">Vista general</button><button id="g3-auto" hidden>\u21BB Vuelo autom\xE1tico</button></div>',i.appendChild(t);let e=document.getElementById("hudDown");e&&t.querySelector("#g3-pie").appendChild(e);try{j_(i)}catch(n){console.warn("Portada 3D no disponible:",n.message),e&&i.appendChild(e),t.remove(),i.classList.remove("carga")}}function j_(i){let t="https://plansurvival.com/",e=["","#3fa7d6","#8fb8e8","#d99a3a","#e0663a","#f2c230","#4fd0c0","#4fbf6b","#e0453a","#c98a5a","#a98be0","#ff7d6b"],n=[[1,1,"Agua y Comida","R\xEDo, estanque, pesca y pozo",-37,1.2,27,"agua-comida/","\u{1F4A7}"],[1,0,"Frutales","20 \xE1rboles, fruta todo el a\xF1o",-33,5,-24,"agua-comida/#agricultura-emergencia","\u{1F34E}"],[1,0,"Animales","Vacas, ovejas y caballo",-41,8,-2,"agua-comida/#animales-granja","\u{1F404}"],[1,0,"Gallinero","9 gallinas, huevos a diario",-27,4,7,"agua-comida/#animales-granja","\u{1F414}"],[1,0,"Huerto","12 bancales elevados",-9,1.6,26,"agua-comida/#agricultura-emergencia","\u{1F955}"],[1,0,"Invernadero","Verdura tambi\xE9n en invierno",9.3,6,25.5,"agua-comida/#agricultura-emergencia","\u{1F345}"],[1,0,"Silo y pajar","Reservas para meses",-24,9,-3.5,"agua-comida/#conservacion-alimentos","\u{1F33E}"],[2,1,"Climatolog\xEDa","Estaci\xF3n del tiempo, fr\xEDo y calor",-10.6,7.5,2,"climatologia/","\u{1F326}\uFE0F"],[3,1,"Herramientas","Taller manual y el\xE9ctrico",25,7.6,-1,"herramientas/","\u{1F527}"],[4,1,"Transporte","Pickup, todoterreno y motos",41,5,-2,"transporte/","\u{1F699}"],[5,1,"Energ\xEDa y Fuego","15 paneles, e\xF3lica y bater\xEDas",27.5,3.4,-25,"energia-fuego/","\u26A1"],[5,0,"Aerogenerador","Luz cuando no hay sol",45.6,15,-33.2,"energia-fuego/#electricidad-baterias","\u{1F300}"],[5,0,"Fuego","Hoguera, le\xF1a y cocina",8.6,3,2.4,"energia-fuego/#fuego","\u{1F525}"],[6,1,"Tecnolog\xEDa","Taller con drones, robots e IA",39.2,6.2,-28,"tecnologia/","\u{1F916}"],[6,0,"Robot","Recorre la finca \xB7 Ir a Tecnolog\xEDa",0,4.2,14,"tecnologia/","\u{1F9BE}"],[6,0,"Antenas","Radio, walkies y red de malla",13.2,14,-33,"tecnologia/#radio-walkies","\u{1F4E1}"],[1,0,"Colmenas","Miel y polinizaci\xF3n",-25,3,-13,"agua-comida/#extras","\u{1F41D}"],[2,0,"Refugio","B\xFAnker con reservas",-12.5,3,-15.5,"climatologia/#refugio","\u{1F6AA}"],[7,0,"Ejercicio","Barra, pesas y esterilla",21.6,3.2,23.7,"salud/#musculacion-mantenimiento","\u{1F4AA}"],[7,1,"Salud","Botiqu\xEDn, plantas e higiene",25,7,30,"salud/","\u{1FA79}"],[7,0,"Plantas medicinales","Con dosis y peligros",25.5,1.4,20,"salud/#naturaleza","\u{1F33F}"],[8,1,"Defensa","Muralla, valla con pinchos y perro",0,5.4,38,"defensa/","\u{1F6E1}\uFE0F"],[9,1,"Construcci\xF3n","Finca, gremios y obra",-4,11.5,-25,"construccion/","\u{1F3E0}"],[10,1,"Otros","Documentos, dinero y mochila",42,4,31,"otros/","\u{1F392}"],[10,0,"Ocio","Cine, m\xFAsica, libros y juegos",-41.6,3.6,33.2,"otros/#ocio","\u{1F3D6}\uFE0F"],[8,0,"Pastor alem\xE1n","Perro guardi\xE1n de la finca",0,2.6,0,"defensa/#defensa-domestica","\u{1F415}"],[8,0,"Drones de vigilancia","Tipos, precios y normas de vuelo",0,18,0,"defensa/#drones-defensa","\u{1F6A8}"],[8,0,"Defensa dom\xE9stica","Muros, vallas, alarmas y c\xE1maras",0,4.4,-38,"defensa/#defensa-domestica","\u{1F9F1}"],[7,0,"Naturaleza","Plantas \xFAtiles y peligros del campo",-58,2,21,"salud/#naturaleza","\u{1F332}"],[11,1,"Sobre m\xED","Qui\xE9n est\xE1 detr\xE1s de esta web",2.2,3.9,-13.1,"contacto/","\u{1F9E2}"]],s=[[-70,17],[-60,22],[-51,24.5],[-44,30],[-37,27],[-26,10],[-33,-2],[-36,-14],[-31,-25],[-20,-29],[-10,-20],[-4,-24],[10,-31],[22,-26],[40,-28],[43,-18],[41,-4],[28,-1],[15,4],[4,2],[-8,2],[-12,16],[-9,26],[3,33],[9,25],[22,20],[26,29],[40,30],[30,36],[14,37],[6,50],[-14,55]],r=[[0,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[6,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[7,"#6d6f9c","#8d88ac",110,290,"#ffb08a",2,70,30,20,"#8f9fd0","#54503a",1.6,1.12,.7],[8.3,"#f3c3a0","#eebfa0",120,310,"#ffc894",4.6,64,42,34,"#c0cef0","#7f7850",1.7,1,.15],[10,"#86c6f0","#afd6ef",150,330,"#fff0d2",4.8,42,62,42,"#cfe2ff","#7c8248",2,1,0],[14,"#7cc0ee","#a9d3ee",150,330,"#fff6e4",5,-10,74,42,"#cfe2ff","#7c8248",2.05,1,0],[17,"#8fc4ea","#b9d5e8",145,325,"#ffeccb",4.9,-48,58,42,"#cbdcf8","#7f8048",1.95,1,0],[18.8,"#f0b98a","#e6ad86",120,310,"#ffc689",5.5,-64,42,42,"#c3d0f4","#857850",1.7,1,.4],[20,"#a0688a","#a27392",110,290,"#ff8f5c",2.8,-74,24,38,"#8f8fcc","#5a4a3c",1.55,1.1,.9],[20.8,"#34386e","#3a4078",120,300,"#a4a8f0",1.9,-60,34,20,"#7a82cc","#4a4c38",2.3,1.36,1],[21.5,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1],[24,"#16234f","#1c2c60",130,320,"#a9c0ff",1.9,46,60,-30,"#6a82d2","#40503a",2.1,1.38,1]],a={sol:["Despejado",0,0,0,0],nubes:["Nubes",.6,0,0,0],lluvia:["Lluvia",.8,1,0,.25],tormenta:["Tormenta",1,1.35,0,.3],niebla:["Niebla",.7,0,0,1],nieve:["Nieve",.7,0,1,.35]},o=17.7,l=o,c=null,u="sol",p,f,_=[],v,m,d=0,h=9,g=[0,0,0,0],S=()=>{let O=new Date;return O.getHours()+O.getMinutes()/60+O.getSeconds()/3600},M=()=>l??S();function A(){let O=new Date().getMonth()+1,$=O>=11||O<=3,K=[["sol",38],["nubes",18],["lluvia",16],["tormenta",8],["niebla",$?8:4],["nieve",$?16:0]].filter(St=>St[0]!==u||St[0]==="sol"),It=Math.random()*K.reduce((St,Bt)=>St+Bt[1],0);for(let[St,Bt]of K)if(It-=Bt,It<=0)return St;return"sol"}let E=new ie,x=new ie,b=new ie;function L(O,$){let K=M()%24,It=1;for(;r[It][0]<K;)It++;let St=r[It-1],Bt=r[It],ue=(K-St[0])/(Bt[0]-St[0]),ge=Re=>St[Re]+(Bt[Re]-St[Re])*ue,nt=(Re,cn)=>Re.copy(E.set(St[cn])).lerp(x.set(Bt[cn]),ue),Lt=a[u];for(let Re=0;Re<4;Re++)g[Re]+=(Lt[Re+1]-g[Re])*($?1:1-Math.exp(-O*.55));let[gt,Jt,Ae,qt]=g,fe=ge(14);b.set("#9aa6b2").multiplyScalar(1-.8*fe),nt(Ot.background,1).lerp(b,gt*.75),nt(Ot.fog.color,2).lerp(b,Math.max(gt*.7,qt*.9)),Ot.fog.cerca=ge(3)*(1-qt*.86),Ot.fog.lejos=ge(4)*(1-qt*.58),nt(p.color,5),p.intensity=ge(6)*(1-gt*.72),p.position.set(ge(7),ge(8),ge(9)),nt(f.color,10).lerp(b,gt*.35),nt(f.groundColor,11),f.intensity=ge(12)*(1+gt*.12)+d*4.5,Tt.toneMappingExposure=ge(13),$&&(Tt.shadowMap.needsUpdate=!0);let Ke=Math.max(fe,gt*.45);if(W.forEach((Re,cn)=>{Re.visible=Ke>.05,Re.material.opacity=Ke*(cn?.9:.56)*(1-.35*bi.nieve.value)}),_.forEach(Re=>{Re.visible=fe>.22,Re.intensity=Ke*(K>=20||K<7?115:70)*(Re.fu?1.6:1)}),oe){let Re=fe>.6;oe.visible=Re,H.visible=Re}bi.moja.value+=((Jt>.2?1:0)-bi.moja.value)*($?1:1-Math.exp(-O*.12)),bi.nieve.value+=((Ae>.2?1:0)-bi.nieve.value)*($?.85:1-Math.exp(-O*.06)),u==="tormenta"&&!P&&(h-=O,h<0&&(d=.55,h=9+Math.random()*12)),d*=Math.exp(-O*3.2),d<.01&&(d=0);for(let[Re,cn]of[[v,Jt],[m,Ae]])Re.visible=cn>.02,Re.visible&&T(Re,cn,O)}let y=0,P=matchMedia("(prefers-reduced-motion:reduce)").matches;function R(){let O=me?700:1700,$=new Float32Array(O*6);v=new wr(new Fe().setAttribute("position",new dn($,3)),new Us({color:"#cfe3f5",transparent:!0,opacity:.5,fog:!1,depthWrite:!1})),v.g=Array.from({length:O},()=>[Math.random(),Math.random(),Math.random(),.8+Math.random()*.5]);let K=me?700:1800,It=new Float32Array(K*3);m=new $i(new Fe().setAttribute("position",new dn(It,3)),new Ii({color:"#fff",size:.42,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),m.g=Array.from({length:K},()=>[Math.random(),Math.random(),Math.random(),.7+Math.random()*.6]),v.frustumCulled=m.frustumCulled=!1,Ot.add(v,m)}function T(O,$,K){let It=O===v,St=O.geometry.attributes.position,Bt=St.array,ue=74+Q*.55,ge=30+Q*.2,nt=Math.min(O.g.length,O.g.length*$);for(let Lt=0;Lt<O.g.length;Lt++){let gt=O.g[Lt];gt[1]-=K*(It?46:3.4)*gt[3]/ge,gt[1]<0&&(gt[1]+=1,gt[0]=Math.random(),gt[2]=Math.random());let Jt=ut.x+(gt[0]-.5)*ue+(It?0:Math.sin(J*1.1+Lt)*1.1),Ae=Lt<nt?gt[1]*ge:-50,qt=ut.z+(gt[2]-.5)*ue;if(It){let fe=Lt*6;Bt[fe]=Jt,Bt[fe+1]=Ae,Bt[fe+2]=qt,Bt[fe+3]=Jt+.28,Bt[fe+4]=Ae+1.7,Bt[fe+5]=qt}else Bt[Lt*3]=Jt,Bt[Lt*3+1]=Ae,Bt[Lt*3+2]=qt}St.needsUpdate=!0}let I,N=[],H,F,q,W,Q=47,st=()=>w.find(O=>O.rob),ut=new U,Gt=1440,et=800,vt=0,Dt=16,Yt,Et,$t=new ts(-1,1,1,-1,0,1),Ne=new Ns;function Qt(){Et=new zn({uniforms:{c:{value:null},z:{value:null},r:{value:new dt},n:{value:1},f:{value:700},fn:{value:100},ff:{value:300},ao:{value:1.5}},defines:me?{}:{FINO:1},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D c,z;uniform vec2 r;uniform float n,f,fn,ff;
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
vec2 w=u-.5;q*=1.-dot(w,w)*.3;q+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(q,1.);}`}),Ne.add(new ee(new Bn(2,2),Et))}let ye=i.querySelector(".hud"),he=O=>document.querySelector(O),at=he("#g3-c"),pt=he("#g3-caja"),yt=he("#g3-carteles"),Tt,mt=new on(38,1,1,700),Ot,Wt,oe,pe,Ce=[],G="a",Ee=1,se=1,me=!1,Mt=new Jn(s.map(([O,$])=>new U(O,0,$)),!1,"centripetal"),Ie=54,te=9,ne=3.2,D=Ie+te+ne,w=n.map(([O,$,K,It,St,Bt,ue,ge,nt])=>{let Lt=document.createElement("a");Lt.className="ct"+($?" pr":"");{let[Jt,Ae]=ge.split("/"),qt=(Ae||"").replace("#","");Lt.href=typeof url=="function"?url(Jt,qt||void 0):"./"+ge,Lt.dataset.go=Jt+(qt?"/"+qt:"")}Lt.style.setProperty("--k",e[O]),Lt.innerHTML=`<b class="ic">${nt}</b><span><strong><i>${O}</i>${K}</strong><small>${It}</small></span>`;let gt=document.createElement("u");return gt.style.setProperty("--k",e[O]),yt.append(gt,Lt),{e:Lt,l:gt,a:O,m:$,u:ge,rob:K==="Robot",n8:K==="Pastor alem\xE1n"?1:K==="Drones de vigilancia"?2:0,din:K==="Defensa dom\xE9stica"?1:K==="Naturaleza"?2:0,p:new U(St,Bt,ue),on:0,ult:-99,w:0,h:0}});function X(O){let $=new ze,K=$e({color:O?"#d81f1f":"#e8ecef",roughness:.35,emissive:O?"#ff1010":"#000",emissiveIntensity:O?.55:0}),It=$e({color:"#2a3036",roughness:.5}),St=new qe({color:"#dfe8ec",transparent:!0,opacity:.35,depthWrite:!1});O||(Ce=[]);let Bt=(Lt,gt,Jt,Ae,qt)=>{let fe=new ee(Lt,gt);return fe.position.set(Jt,Ae,qt),$.add(fe),fe};Bt(new Ge(.62,20,14),K,0,0,0).scale.set(1.5,.48,.85),Bt(new Ge(.4,16,10),It,.1,.17,0).scale.set(1.5,.5,.8),Bt(new Ge(.24,14,10),It,.7,-.3,0),Bt(new sn(.11,.11,.16,12),$e({color:"#f2b632"}),.9,-.32,0).rotation.z=1.57;for(let Lt of[-1,1])for(let gt of[-1,1]){let Jt=Bt(new _n(.09,1.35,4,10),K,Lt*.95,.08,gt*.72);Jt.rotation.z=Math.PI/2,Jt.rotation.order="YXZ",Jt.rotation.y=-Lt*gt*.65,Bt(new sn(.16,.19,.36,14),It,Lt*1.5,.16,gt*1.15);let Ae=new ee(new sn(.85,.85,.03,24),St);Ae.position.set(Lt*1.5,.4,gt*1.15),$.add(Ae);let qt=Bt(new Ge(.8,12,6),It,Lt*1.5,.42,gt*1.15);qt.scale.set(1,.03,.1),Ce.push(qt)}for(let Lt of[-1,1]){let gt=Bt(new Ye(.55,.05,6,16,Math.PI),It,0,-.2,Lt*.4);gt.rotation.z=Math.PI}let nt=new ee(new Ge(.11),new qe({color:"#ff2020"}));return nt.position.set(-.88,.05,0),$.add(nt),$.scale.setScalar(.6),$}function ft(){Tt=new vl({canvas:at,antialias:!1,powerPreference:"high-performance"}),Tt.shadowMap.enabled=!0,Tt.shadowMap.type=es,Tt.shadowMap.autoUpdate=!1,Tt.toneMapping=Yr,Qt(),Ot=new Ns,Ot.background=new ie,Ot.fog=new Sr("#fff",100,300);let O=wf(0,me);Ot.add(O.root),Wt=O.anim,q=O.andador,I=O.can,W=O.halo,p=new Xr("#fff",1),p.castShadow=!0,p.shadow.mapSize.set(me?1536:3072,me?1536:3072),p.shadow.radius=3,Object.assign(p.shadow.camera,{left:-68,right:68,top:62,bottom:-62,near:1,far:220}),p.shadow.bias=-6e-4,p.shadow.normalBias=.06,f=new Gr("#fff","#777",1),Ot.add(p,f),O.luz.slice(0,me?7:15).forEach(([$,K,It,St])=>{let Bt=new Wr(St?"#ff7a2a":"#ffb765",0,24,1.7);Bt.position.set($,K,It),Bt.fu=St,_.push(Bt),Ot.add(Bt)}),pe=X(),Ot.add(pe,Oe),[[27,20,18,.19,0,2,5],[57,45,17,-.13,2.1,0,0],[36,29,21,-.16,4.2,0,0]].forEach(([$,K,It,St,Bt,ue,ge],nt)=>{let Lt=X(1);Lt.scale.setScalar(1.55),Ot.add(Lt);let gt=Cf(Ot,"#ff1a1a","#ffd9d0"),Jt=new ee(new An(1.3,16),new qe({color:"#000",transparent:!0,opacity:.22,depthWrite:!1}));Jt.rotation.x=-Math.PI/2,Ot.add(Jt),N.push(Lt);let Ae=new U;Wt.push(qt=>{let fe=qt*St+Bt,Ke=St>0?1:-1,Re=ue+Math.cos(fe)*$+Math.sin(fe*2.3)*2,cn=ge+Math.sin(fe)*K,ar=It+Math.sin(qt*1.3+nt*2)*.5,Dn=-Math.sin(fe)*$*Ke,us=Math.cos(fe)*K*Ke,fs=Math.hypot(Dn,us);Lt.position.set(Re,ar,cn),Lt.rotation.set(0,Math.atan2(-us,Dn),-.09),Jt.position.set(Re+2,.34,cn-2),Jt.visible=Math.abs(Re)<50&&Math.abs(cn)<38;let ds=(qt+nt*3)%9,Al=ds<3?Math.min(1,ds/.3,(3-ds)/.3):0,or=Math.sin(ds*2.1+nt)*8,hh=6;Ae.set(Re,ar-.4,cn),gt(Ae,Re+Dn/fs*hh-us/fs*or,cn+us/fs*hh+Dn/fs*or,Al)})}),oe=new Vr("#dfeaff",420,60,.5,.55,1.6),oe.target=new tn,Ot.add(oe,oe.target),H=new ee(new ln(6.6,13,28,1,!0),new qe({color:"#bcd2ff",transparent:!0,opacity:.07,depthWrite:!1,side:2,fog:!1})),H.scale.setScalar(1.9),H.position.y=-12.6,H.renderOrder=5,pe.add(H);{let $=new ee(new An(1,18),new qe({color:"#000",transparent:!0,opacity:.28,depthWrite:!1}));$.rotation.x=-Math.PI/2,Ot.add($),F=$}R(),u=P?"sol":A(),xt(),L(0,1)}let rt=0;function xt(){Ee=pt.clientWidth,se=pt.clientHeight,rt=ye.offsetTop+ye.offsetHeight,me=Ee<620;let O=Ee>se?Math.min(Gt,Ee*devicePixelRatio):Math.min(Ee*devicePixelRatio,et),$=Math.round(O*se/Ee);Tt.setPixelRatio(1),Tt.setSize(O|0,$,!1),Yt&&Yt.dispose(),Yt=new gn(O|0,$,{type:In,samples:vt?0:2,depthTexture:new Zn(O|0,$)}),Et.uniforms.c.value=Yt.texture,Et.uniforms.z.value=Yt.depthTexture,Et.uniforms.r.value.set(O|0,$),mt.aspect=Ee/se,mt.updateProjectionMatrix(),w.forEach(K=>{K.w=K.e.offsetWidth,K.h=K.e.offsetHeight})}let bt=-.52,tt=new U,it=new U,ct=new U,_t=new U,B=O=>O<0?0:O>1?1:O*O*(3-2*O),J=0,Z=null,ht=0,wt=0,Rt=0,Zt=new Set,lt=[88,70],xe=new Tn(new U(0,1,0),0),Xt=new qr,Pt=new dt,ve=new U,Oe=new ee(new Ye(1.5,.17,6,24),new qe({color:"#ffd23f"}));Oe.rotation.x=-Math.PI/2;function vn(){Z||(Z={p:_t.clone(),d:null}),wt=0,jt(!1),he("#g3-auto").hidden=!1}function Hi(){if(!Z)return;let O=9e9,$=0;for(let K=0;K<=400;K++){Mt.getPointAt(K/400,ct);let It=Math.hypot(ct.x-Z.p.x,ct.z-Z.p.z);It<O&&(O=It,$=K/400)}We=Math.max(2.3,1+$*(Ie-1)),ve.copy(Z.p),Z=null,he("#g3-auto").hidden=!0}let ls=O=>Math.hypot(O.x+41.3,O.z-33.6)<4.2,ca=(O,$)=>{let K=Ae=>(ct.set(q.position.x,Ae,q.position.z).project(mt),[(ct.x*.5+.5)*$.width,(-ct.y*.5+.5)*$.height]),[It,St]=K(.2),[Bt,ue]=K(3.5),ge=O.clientX-$.left,nt=O.clientY-$.top,Lt=Bt-It,gt=ue-St,Jt=Math.max(0,Math.min(1,((ge-It)*Lt+(nt-St)*gt)/(Lt*Lt+gt*gt||1)));return Math.hypot(It+Lt*Jt-ge,St+gt*Jt-nt)<Math.max(O.pointerType==="touch"?24:16,Math.hypot(Lt,gt)*.3)};at.addEventListener("mousemove",O=>{at.style.cursor=(()=>{let $=pt.getBoundingClientRect();return ca(O,$)?!0:(Pt.set((O.clientX-$.left)/$.width*2-1,1-(O.clientY-$.top)/$.height*2),Xt.setFromCamera(Pt,mt),!!Xt.ray.intersectPlane(xe,ct)&&ls(ct))})()?"pointer":""});function er(O){let $=pt.getBoundingClientRect();if(O.type==="click"&&ca(O,$)){st().e.click();return}if(Pt.set((O.clientX-$.left)/$.width*2-1,1-(O.clientY-$.top)/$.height*2),Xt.setFromCamera(Pt,mt),!!Xt.ray.intersectPlane(xe,ct)){if(O.type==="click"&&ls(ct)){w.find(K=>K.u==="otros/#ocio").e.click();return}vn(),Z.d=new U(Math.max(-lt[0],Math.min(lt[0],ct.x)),0,Math.max(-lt[1],Math.min(lt[1],ct.z)))}}let jn=1,Sn=1,di=0,ha=.3,nr=1.7,Gi=O=>{jn=Math.max(ha,Math.min(nr,jn*O))};pt.addEventListener("wheel",O=>{O.ctrlKey||O.deltaY>0&&jn>=nr||(O.preventDefault(),Gi(Math.exp(Math.max(-120,Math.min(120,O.deltaY*(O.deltaMode?30:1)))*.0016)))},{passive:!1});let ir=O=>Math.hypot(O.touches[0].clientX-O.touches[1].clientX,O.touches[0].clientY-O.touches[1].clientY);pt.addEventListener("touchstart",O=>{O.touches.length===2&&(di=ir(O))},{passive:!0}),pt.addEventListener("touchmove",O=>{if(O.touches.length===2&&di){O.preventDefault();let $=ir(O);Gi(di/$),di=$}},{passive:!1}),pt.addEventListener("touchend",()=>di=0),at.addEventListener("click",er);let cs=!1;at.addEventListener("pointerdown",O=>cs=O.pointerType==="mouse"),addEventListener("pointerup",()=>cs=!1),at.addEventListener("pointermove",O=>cs&&O.buttons&&er(O));let ki=O=>/^(INPUT|TEXTAREA|SELECT)$/.test(O.target.tagName)||O.ctrlKey||O.metaKey||O.altKey;addEventListener("keydown",O=>{let $=O.code;if(ki(O)||!/^Key[WASD]$/.test($))return;let K=pt.getBoundingClientRect();K.bottom<120||K.top>innerHeight-120||(Zt.add($),vn(),Z.d=null,O.preventDefault())}),addEventListener("keyup",O=>Zt.delete(O.code)),addEventListener("blur",()=>Zt.clear());function wl(O){if(ht+=((Z?1:0)-ht)*(1-Math.exp(-O*3.2)),!Z&&ht<.002&&(ht=0),!Z)return;let $=Math.sin(bt),K=Math.cos(bt),It=(Zt.has("KeyW")?1:0)-(Zt.has("KeyS")?1:0),St=(Zt.has("KeyD")?1:0)-(Zt.has("KeyA")?1:0),Bt=-$*It+K*St,ue=-K*It-$*St,ge=0,nt=Math.hypot(Bt,ue);if(nt)Bt/=nt,ue/=nt,ge=21;else if(Z.d){Bt=Z.d.x-Z.p.x,ue=Z.d.z-Z.p.z;let gt=Math.hypot(Bt,ue);gt<.25?(Z.d=null,ge=0):(Bt/=gt,ue/=gt,ge=Math.min(26,gt*2.2+1.5))}if(Z.v=(Z.v||0)+(ge-(Z.v||0))*(1-Math.exp(-O*6)),ge){Z.x=Bt,Z.z=ue,wt=0;let gt=Math.atan2(-ue,Bt);Rt+=Math.atan2(Math.sin(gt-Rt),Math.cos(gt-Rt))*(1-Math.exp(-O*7))}else wt+=O;let Lt=Z.v*O;Z.d&&(Lt=Math.min(Lt,Math.hypot(Z.d.x-Z.p.x,Z.d.z-Z.p.z))),Z.p.x=Math.max(-lt[0],Math.min(lt[0],Z.p.x+(Z.x||0)*Lt)),Z.p.z=Math.max(-lt[1],Math.min(lt[1],Z.p.z+(Z.z||0)*Lt)),wt>25&&Hi()}let We=0,Vi=0,sr=!1,ch=null;function hs(){let O;We<Ie?O=We<2.2?1-B(We/2.2):0:O=B((We-Ie)/ne);let $=Math.min(1,Math.max(0,(We-1)/(Ie-1)));Mt.getPointAt($,tt),ht&&(O*=1-ht,tt.lerp(Z?Z.p:ve,ht)),_t.copy(tt);let K=bt+(1-O)*(1-ht)*Math.sin($*9)*.1,It=Ee/se,St=It<.8?1.75:It<1.25?1.25:1,Bt=78*(It<.8?1.1:1),ue=(innerWidth>900?153:146)*St,ge=Math.min(230,(Bt+(ue-Bt)*O)*Sn),nt=.8+.1*O;tt.multiplyScalar(1-O),tt.z+=O*(me?2:5),tt.x+=O*0,tt.y=3;let Lt=K*(1-O)+bt*O*(It<.8?.35:1);mt.position.set(tt.x+Math.sin(Lt)*Math.cos(nt)*ge,tt.y+Math.sin(nt)*ge,tt.z+Math.cos(Lt)*Math.cos(nt)*ge),mt.lookAt(tt),mt.setViewOffset(Ee,se,0,-se*(me?.02:innerWidth>900?.045-.035*O:.045),Ee,se),Mt.getPointAt(Math.min(1,$+.012),it),pe.position.set(_t.x,15+Math.sin(J*2)*.3,_t.z),!Z&&ht<.1&&(Rt=Math.atan2(-(it.z-_t.z),it.x-_t.x)||0),pe.rotation.y=Rt,F.position.set(_t.x+1.5,.32,_t.z-1.5),F.visible=O<.9,Oe.visible=!!(Z&&Z.d),Oe.visible&&(Oe.position.set(Z.d.x,.5,Z.d.z),Oe.scale.setScalar(1+.15*Math.sin(J*7))),pe.rotation.z=-.1,Ce.forEach((gt,Jt)=>gt.rotation.y=J*31*(Jt%2?1:-1)),pe.visible=O<.9,oe&&(oe.intensity=pe.visible?420*(1-.7*bi.nieve.value):0);{let gt=Math.max(0,ge-52)*1.05;Et.uniforms.fn.value=Ot.fog.cerca+gt,Et.uniforms.ff.value=Ot.fog.lejos+gt,Ot.fog.near=Ot.fog.cerca+gt,Ot.fog.far=Ot.fog.lejos+gt,Q=ge,ut.copy(tt)}return oe&&(oe.position.set(_t.x,16,_t.z),oe.target.position.set(_t.x+.01,0,_t.z)),O}let rr=null;function C(){for(let O of w)if(O.din){let $=!1;if(O.din===1){let K=Math.max(-50,Math.min(50,_t.x)),It=Math.max(-38,Math.min(38,_t.z)),St=50-Math.abs(K),Bt=38-Math.abs(It),ue=St<Bt?Math.sign(K||1)*50:K,ge=St<Bt?It:Math.sign(It||1)*38;$=Math.hypot(_t.x-ue,_t.z-ge)<4.2,$&&O.p.set(ue,3.9,ge)}else{let K=1e9,It=null;for(let St of lh){let Bt=(St.x-_t.x)**2+(St.z-_t.z)**2;Bt<K&&(K=Bt,It=St)}K<11?($=!0,O.p.set(It.x,.6,It.z)):(Math.abs(_t.x)>57||Math.abs(_t.z)>45)&&($=!0,O.p.set(_t.x,2.2,_t.z))}O.toca=$}}function z(O){C();let $=O>.55&&(Ee<1300||innerWidth>900);$!==rr&&(rr=$,pt.classList.toggle("vg",$),w.forEach(nt=>{nt.w=nt.e.offsetWidth,nt.h=nt.e.offsetHeight,nt.op=null}));let K=[];if(O<.55){ct.copy(pe.position).project(mt);let nt=me?30:42,Lt=me?22:30;K.push({x:(ct.x*.5+.5)*Ee-nt/2,y:(-ct.y*.5+.5)*se-Lt/2,w:nt,h:Lt})}let It=[{x:0,y:0,w:Ee,h:rt+(me?14:18)},{x:0,y:se-(me?128:innerWidth>900?34:62),w:Ee,h:80}],St=w.map(nt=>{let Lt=Math.hypot(nt.p.x-_t.x,nt.p.z-_t.z);ct.copy(nt.p).project(mt),nt.x=(ct.x*.5+.5)*Ee,nt.y=(-ct.y*.5+.5)*se;let gt=nt.x>6&&nt.x<Ee-6&&nt.y>It[0].h&&nt.y<se-(innerWidth>900?12:50),Jt;return O>.55?Jt=nt.m&&We>=Ie+nt.a*.16+1.3||nt.m&&We<2:((nt.din?nt.toca:Lt<(nt.m?15:13))&&(nt.ult=J),Jt=gt&&(nt.rob||J-nt.ult<(Z?1.4:3.1)&&J>=nt.ult)),nt.d=Lt,nt.ok=Jt,nt}).filter(nt=>nt.ok).sort((nt,Lt)=>O>.55?nt.y-Lt.y:(Lt.toca||0)-(nt.toca||0)||(Lt.rob||0)-(nt.rob||0)||Lt.m-nt.m||nt.d-Lt.d),Bt=nt=>K.some(Lt=>nt.x<Lt.x+Lt.w+5&&nt.x+nt.w+5>Lt.x&&nt.y<Lt.y+Lt.h+5&&nt.y+nt.h+5>Lt.y)||nt.y<It[0].h||nt.y+nt.h>It[1].y,ue=O>.55?20:me?3:5,ge=0;w.forEach(nt=>nt.vis=0);for(let nt of St){if(ge>=ue)break;let Lt=(O>.55,1),gt=nt.w*Lt,Jt=nt.h*Lt,Ae=null,qt=O>.55?26:46,fe=[[0,-qt],[0,-qt-34],[-.42,-qt],[.42,-qt],[-.42,-qt-40],[.42,-qt-40],[0,-qt-78],[-.5,qt+Jt-10],[.5,qt+Jt-10],[0,qt+Jt],[.62,8],[-.62,8],[.62,40],[-.62,40],[0,qt+Jt+40],[-.75,-qt-20],[.75,-qt-20],[-.6,-qt-90],[.6,-qt-90],[0,-qt-130]];nt.op!=null&&fe[nt.op]&&fe.unshift(fe[nt.op]);for(let Dn=0;Dn<fe.length;Dn++){let[us,fs]=fe[Dn],ds=Math.max(8,Math.min(Ee-gt-8,nt.x-gt/2+us*gt)),Al=nt.y+fs-Jt,or={x:ds,y:Al,w:gt,h:Jt};if(!Bt(or)){Ae=or,(Dn||nt.op==null)&&(nt.op=nt.op!=null?Dn?Dn-1:nt.op:Dn);break}}if(!Ae){nt.op=null;continue}K.push(Ae),ge++,nt.vis=1,nt.rx=nt.rx==null||!nt.on?Ae.x:nt.rx+(Ae.x-nt.rx)*.25,nt.ry=nt.ry==null||!nt.on?Ae.y:nt.ry+(Ae.y-nt.ry)*.25,nt.e.style.transform=`translate(${nt.rx.toFixed(1)}px,${nt.ry.toFixed(1)}px)`;let Ke=nt.rx+gt/2,Re=nt.ry+(nt.ry+Jt/2<nt.y?Jt:0),cn=nt.x-Ke,ar=nt.y-Re;nt.l.style.transform=`translate(${Ke}px,${Re}px) rotate(${Math.atan2(ar,cn)}rad)`,nt.l.style.width=Math.hypot(cn,ar)+"px"}w.forEach(nt=>{nt.vis!==nt.on&&(nt.on=nt.vis,nt.e.classList.toggle("on",!!nt.vis),nt.l.classList.toggle("on",!!nt.vis),nt.vis||(nt.op=null))})}let j=()=>{let O=M();return String(Math.floor(O)%24).padStart(2,0)+":"+String(Math.floor(O%1*60)).padStart(2,0)};function V(){Wt.forEach(K=>K(J));{st().p.set(q.position.x,3.9,q.position.z);for(let It of w)if(It.n8===1)It.p.set(I.position.x,2.6,I.position.z);else if(It.n8===2){let St=1e9;for(let Bt of N){let ue=(Bt.position.x-_t.x)**2+(Bt.position.z-_t.z)**2;ue<St&&(St=ue,It.p.copy(Bt.position))}}}let O=hs();Tt.setRenderTarget(Yt),Tt.render(Ot,mt),Tt.setRenderTarget(null),Tt.render(Ne,$t),z(O);let $=(O>.55?"":(Z?"\u25CF MANUAL":"\u25CF REC")+"  ALT "+(60+Math.sin(J)*2).toFixed(0)+" m  ")+(Me(M())?"Noche":"D\xEDa")+"  "+a[u][0];$!==Y&&(he("#g3-osd").textContent=Y=$)}let Y="",At=0,Vt=!0,Ct=0;new IntersectionObserver(O=>{Vt=O[O.length-1].isIntersecting}).observe(pt);function Nt(O){if(!Vt||!pt.isConnected||!Ee){Vi=O,pt.isConnected&&!Ee&&xt(),setTimeout(()=>requestAnimationFrame(Nt),250);return}Dt+=(Math.min(200,O-Vi)-Dt)*.05,J>1.6&&vt<2&&Dt>28&&!window.__manual&&(vt++,Gt=vt>1?760:1120,et=vt>1?430:600,Dt=20,xt());let $=Math.min(.05,(O-Vi)/1e3);Vi=O,Sn+=(jn-Sn)*(1-Math.exp(-$*9)),document.hidden||L($),!sr&&!document.hidden&&(J+=$,wl($),Z||(We+=$),We>D+1.5&&(We=0,c||(u=A()),w.forEach(K=>K.ult=-99))),window.__manual||V(),At||(At=1,i.classList.add("listo"),performance.mark("g3b")),requestAnimationFrame(Nt)}function Kt(O){Hi();let $=w.find(St=>St.a===O&&St.m),K=9e9,It=0;for(let St=0;St<=400;St++){Mt.getPointAt(St/400,ct);let Bt=Math.hypot(ct.x-$.p.x,ct.z-$.p.z);Bt<K&&(K=Bt,It=St/400)}We=Math.max(2.3,1+It*(Ie-1)-.6),w.forEach(St=>St.ult=-99),jt(!1)}let jt=O=>{sr=O,he("#g3-pau").textContent=O?"\u25B6 Seguir":"\u275A\u275A Pausa"};for(let O=1;O<=11;O++){let $=document.createElement("button");$.textContent=O,$.title=w.find(K=>K.a===O&&K.m).e.querySelector("strong").textContent.replace(/^\d+/,""),$.setAttribute("aria-label","Volar a "+$.title),$.style.setProperty("--k",e[O]),$.onclick=()=>Kt(O),he("#g3-pts").append($)}he("#g3-pau").onclick=()=>jt(!sr),he("#g3-auto").onclick=Hi,he("#g3-gen").onclick=()=>{Hi(),We=Ie+ne+.1,jn=1,jt(!1)};let Me=O=>O>=20||O<7.5,kt=he("#g3-luna"),Se=null,Be=()=>{let O=Me(M());O!==Se&&(Se=O,kt.classList.toggle("n",O),kt.title=O?"Es de noche: pulsa para ver la granja de d\xEDa":"Es de d\xEDa: pulsa para ver la granja de noche",kt.setAttribute("aria-label",kt.title))};kt.onclick=()=>{l=!Me(M())?22:o,L(0,1),Be()},Be(),setInterval(Be,2e4),me=innerWidth<620,ft(),addEventListener("resize",xt),document.fonts?.ready.then(xt),matchMedia("(prefers-reduced-motion:reduce)").matches&&(We=Ie+ne+3,jt(!0)),window.__ir=O=>{window.__manual=1,w.forEach($=>{$.ult=-99,$.on=0,$.rx=null,$.op=null,$.e.classList.remove("on"),$.l.classList.remove("on")}),ht=0,Z=null;for(let $=Math.max(0,O-3);$<O;$+=.1)We=J=$,hs(),mt.updateMatrixWorld(),z(hs());We=J=O,V()},window.__v=(O,$)=>{window.__manual=1,Z={p:new U(O,0,$),d:null},ht=1,We=J=20,w.forEach(K=>{K.ult=-99}),V(),V()},window.__r=O=>{window.__manual=1,We=J=O,Wt.forEach($=>$(J)),Z={p:new U(q.position.x,0,q.position.z),d:null},ht=1,V(),V()},window.__z=O=>{jn=Sn=O},window.__zz=()=>[jn,Sn],window.__c=(O,$)=>{l=O,u=c=$,L(0,1);for(let K=0;K<30;K++)L(.05)},window.__i=()=>{let O=[];return Ot.traverse($=>$.geometry&&O.push(($.geometry.index||$.geometry.attributes.position).count/3)),Math.round(O.reduce(($,K)=>$+K)/1e3)+" mil tri\xE1ngulos"},window.__p=()=>[Z&&[Z.p.x,Z.p.z],ht,J,We],window.__todo=()=>{let O=new Set;window.__manual=1;for(let $=2.3;$<Ie;$+=.1){We=J=$;let K=hs();mt.updateMatrixWorld(),z(K),w.forEach(It=>It.vis&&O.add(It))}return w.filter($=>!O.has($)).map($=>$.e.textContent)};let Ue=()=>{Tt.setRenderTarget(Yt);let O=Tt.compileAsync(Ot,mt);return Tt.setRenderTarget(null),Promise.race([Promise.all([O,Tt.compileAsync(Ne,$t)]),new Promise($=>setTimeout($,5e3))])};Ue().catch(()=>0).then(()=>requestAnimationFrame(Nt)),kt.addEventListener("pointerenter",()=>{if(Me(M()))return;let O=l;l=22,L(0,1),Ue().catch(()=>0),l=O,L(0,1)},{once:!0}),window.__perro=(O=20)=>{window.__manual=1,We=J=O,Wt.forEach($=>$(J)),Z={p:new U(I.position.x+3,0,I.position.z),d:null},ht=1,V(),V()},window.__rojo=(O=20,$=0)=>{window.__manual=1,We=J=O,Wt.forEach(K=>K(J)),Z={p:new U(N[$].position.x+5,0,N[$].position.z+2),d:null},ht=1,V(),V()}}var Pf=()=>requestAnimationFrame(()=>setTimeout(K_,0));document.readyState!=="loading"?Pf():document.addEventListener("DOMContentLoaded",Pf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
