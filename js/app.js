var Cf=0,Fh=1,Rf=2;var _s=1,If=2,lr=3,es=0,Ze=1,Un=2,vs=0,cr=1,Oh=2,kh=3,Bh=4,Pf=5;var As=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,Of=201,kf=202,Bf=203,zh=204,Hh=205,zf=206,Hf=207,Vf=208,Gf=209,Wf=210,Xf=211,qf=212,jf=213,Yf=214,Ea=0,Ca=1,Ra=2,tr=3,Ia=4,Pa=5,La=6,Da=7,nl=0,$f=1,Zf=2,pi=0,ao=1,Vh=2,Gh=3,Wh=4,Xh=5,qh=6,jh=7;var Yh=300,Ni=301,ns=302,lo=303,co=304,er=1e3,ri=1001,Na=1002,Ee=1003,il=1004;var $h=1005;var dn=1006,Jf=1007;var Ms=1008;var _n=1009,Zh=1010,Jh=1011,hr=1012,sl=1013,Kn=1014,Tn=1015,Qn=1016,rl=1017,ol=1018,bs=1020,Kh=35902,Qh=35899,tu=1021,eu=1022,ti=1023,ai=1026,mi=1027,al=1028,ll=1029,is=1030,cl=1031;var hl=1033,ho=33776,uo=33777,fo=33778,po=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,yl=37488,_l=37489,mo=37490,vl=37491,Al=37808,Ml=37809,bl=37810,wl=37811,Sl=37812,Tl=37813,El=37814,Cl=37815,Rl=37816,Il=37817,Pl=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,kl=36283,Bl=36284,go=36285,zl=36286;var Or=2300,Ua=2301,Sa=2302,Ch=2303,Rh=2400,Ih=2401,Ph=2402;var Kf=3200;var xo=0,Qf=1,Ui="",un="srgb",kr="srgb-linear",Br="linear",fe="srgb";var Ta=7680;var tp=519,ep=512,np=513,ip=514,nu=515,sp=516,rp=517,iu=518,su=519,op=35044;var ru="300 es",Dn=2e3,nr=2001;function dg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fg.Float16Array=Float16Array);function pg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=zr("canvas");return n.style.display="block",n}var Qd={},ir=null;function ou(...n){let t="THREE."+n.shift();ir?ir("log",t,...n):console.log(t,...n)}function lp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=lp(n);let t="THREE."+n.shift();if(ir)ir("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=lp(n);let t="THREE."+n.shift();if(ir)ir("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function oi(...n){let t=n.join(" ");t in Qd||(Qd[t]=!0,Vt(...n))}function cp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var hp={[Ea]:Ea,[Ra]:La,[Ia]:Ia,[tr]:Pa,[Ca]:Ca,[La]:Ra,[Da]:Da,[Pa]:tr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,Fa=180/Math.PI;function yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function mg(n,t){return(n%t+t)%t}function rh(n,t,e){return(1-e)*n+e*t}function Hl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(d!==y||l!==h||c!==f||u!==x){let p=l*h+c*f+u*x+d*y;p<0&&(h=-h,f=-f,x=-x,y=-y,p=-p);let g=1-a;if(p<.9995){let b=Math.acos(p),v=Math.sin(b);g=Math.sin(g*b)/v,a=Math.sin(a*b)/v,l=l*g+h*a,c=c*g+f*a,u=u*g+x*a,d=d*g+y*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+x*a,d=d*g+y*a;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+u*d+l*f-c*h,t[e+1]=l*x+u*h+c*d-a*f,t[e+2]=c*x+u*f+a*h-l*d,t[e+3]=u*x-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d+h*f*x;break;case"YZX":this._x=h*u*d+c*f*x,this._y=c*f*d+h*u*x,this._z=c*u*x-h*f*d,this._w=c*u*d-h*f*x;break;case"XZY":this._x=h*u*d-c*f*x,this._y=c*f*d-h*u*x,this._z=c*u*x+h*f*d,this._w=c*u*d+h*f*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new Z,tf=new ci,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],x=i[8],y=s[0],p=s[3],g=s[6],b=s[1],v=s[4],w=s[7],S=s[2],M=s[5],m=s[8];return r[0]=o*y+a*b+l*S,r[3]=o*p+a*v+l*M,r[6]=o*g+a*w+l*m,r[1]=c*y+u*b+d*S,r[4]=c*p+u*v+d*M,r[7]=c*g+u*w+d*m,r[2]=h*y+f*b+x*S,r[5]=h*p+f*v+x*M,r[8]=h*g+f*w+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,x=e*d+i*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Wt,ef=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:t,whitePoint:i,transfer:Br,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var se=yg();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=zr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lh(s[o].image)):r.push(lh(s[o]))}else r=lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var vg=0,ch=new Z,$e=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=dn,o=Ms,a=ti,l=_n,c=n.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=yo(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Yh;$e.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],x=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,w=(f+1)/2,S=(g+1)/2,M=(u+h)/4,m=(d+y)/4,_=(x+p)/4;return v>w&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=m/i):w>S?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=_/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=m/r,s=_/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-x)*(p-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(d-y)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hr=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,d,h,f,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,d,h,f,x,y,p)}set(t,e,i,s,r,o,a,l,c,u,d,h,f,x,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=x,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,x=a*u,y=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=x+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,x=c*u,y=c*d;e[0]=h+y*a,e[4]=x*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-x,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,x=c*u,y=c*d;e[0]=h-y*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*u,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,x=a*u,y=a*d;e[0]=l*u,e[4]=x*c-f,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=f*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=y-h*d,e[8]=x*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+x,e[10]=h-y*d}else if(t.order==="XZY"){let h=o*l,f=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=o*u,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ag,t,Mg)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Wi.crossVectors(i,Mn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Wi.crossVectors(i,Mn)),Wi.normalize(),Qo.crossVectors(Mn,Wi),s[0]=Wi.x,s[4]=Qo.x,s[8]=Mn.x,s[1]=Wi.y,s[5]=Qo.y,s[9]=Mn.y,s[2]=Wi.z,s[6]=Qo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],x=i[2],y=i[6],p=i[10],g=i[14],b=i[3],v=i[7],w=i[11],S=i[15],M=s[0],m=s[4],_=s[8],R=s[12],T=s[1],P=s[5],D=s[9],I=s[13],k=s[2],z=s[6],F=s[10],N=s[14],V=s[3],U=s[7],G=s[11],K=s[15];return r[0]=o*M+a*T+l*k+c*V,r[4]=o*m+a*P+l*z+c*U,r[8]=o*_+a*D+l*F+c*G,r[12]=o*R+a*I+l*N+c*K,r[1]=u*M+d*T+h*k+f*V,r[5]=u*m+d*P+h*z+f*U,r[9]=u*_+d*D+h*F+f*G,r[13]=u*R+d*I+h*N+f*K,r[2]=x*M+y*T+p*k+g*V,r[6]=x*m+y*P+p*z+g*U,r[10]=x*_+y*D+p*F+g*G,r[14]=x*R+y*I+p*N+g*K,r[3]=b*M+v*T+w*k+S*V,r[7]=b*m+v*P+w*z+S*U,r[11]=b*_+v*D+w*F+S*G,r[15]=b*R+v*I+w*N+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],x=t[3],y=t[7],p=t[11],g=t[15],b=l*f-c*h,v=a*f-c*d,w=a*h-l*d,S=o*f-c*u,M=o*h-l*u,m=o*d-a*u;return e*(y*b-p*v+g*w)-i*(x*b-p*S+g*M)+s*(x*v-y*S+g*m)-r*(x*w-y*M+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],x=t[12],y=t[13],p=t[14],g=t[15],b=e*a-i*o,v=e*l-s*o,w=e*c-r*o,S=i*l-s*a,M=i*c-r*a,m=s*c-r*l,_=u*y-d*x,R=u*p-h*x,T=u*g-f*x,P=d*p-h*y,D=d*g-f*y,I=h*g-f*p,k=b*I-v*D+w*P+S*T-M*R+m*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return t[0]=(a*I-l*D+c*P)*z,t[1]=(s*D-i*I-r*P)*z,t[2]=(y*m-p*M+g*S)*z,t[3]=(h*M-d*m-f*S)*z,t[4]=(l*T-o*I-c*R)*z,t[5]=(e*I-s*T+r*R)*z,t[6]=(p*w-x*m-g*v)*z,t[7]=(u*m-h*w+f*v)*z,t[8]=(o*D-a*T+c*_)*z,t[9]=(i*T-e*D-r*_)*z,t[10]=(x*M-y*w+g*b)*z,t[11]=(d*w-u*M-f*b)*z,t[12]=(a*R-o*P-l*_)*z,t[13]=(e*P-i*R+s*_)*z,t[14]=(y*v-x*S-p*b)*z,t[15]=(u*S-d*v+h*b)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,x=r*d,y=o*u,p=o*d,g=a*d,b=l*c,v=l*u,w=l*d,S=i.x,M=i.y,m=i.z;return s[0]=(1-(y+g))*S,s[1]=(f+w)*S,s[2]=(x-v)*S,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(h+g))*M,s[6]=(p+b)*M,s[7]=0,s[8]=(x+v)*m,s[9]=(p-b)*m,s[10]=(1-(h+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,u=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Dn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===Dn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===nr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Dn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===Dn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===nr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new Z,jn=new xe,Ag=new Z(0,0,0),Mg=new Z(1,1,1),Wi=new Z,Qo=new Z,Mn=new Z,sf=new xe,rf=new ci,hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bg=0,of=new Z,Hs=new ci,Si=new xe,ta=new Z,Pr=new Z,wg=new Z,Sg=new ci,af=new Z(1,0,0),lf=new Z(0,1,0),cf=new Z(0,0,1),hf={type:"added"},Tg={type:"removed"},Vs={type:"childadded",child:null},hh={type:"childremoved",child:null},uh=!0,dh=!0,fn=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Z,e=new hi,i=new ci,s=new Z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Wt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ta.copy(t):ta.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Pr,ta,this.up):Si.lookAt(ta,Pr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Si),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};fn.DEFAULT_UP=new Z(0,1,0);var Ii=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&h>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function fh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=mg(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fh(o,r,t+1/3),this.g=fh(o,r,t),this.b=fh(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let i=up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return se.workingToColorSpace(en.copy(this),t),Math.round(re(en.r*255,0,255))*65536+Math.round(re(en.g*255,0,255))*256+Math.round(re(en.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=un){se.workingToColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ds),Yn.s===0&&(Yn.h=ds.h),ds.s===0&&(ds.h=Yn.h);let i=rh(Yn.h,ds.h,e),s=rh(Yn.s,ds.s,e),r=rh(Yn.l,ds.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new te;te.NAMES=up;var xs=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new Z,Ti=new Z,ph=new Z,Ei=new Z,Gs=new Z,Ws=new Z,uf=new Z,mh=new Z,gh=new Z,xh=new Z,yh=new _e,_h=new _e,vh=new _e,Gr=class n{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Ti.subVectors(i,e),ph.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ti),l=$n.dot(ph),c=Ti.dot(Ti),u=Ti.dot(ph),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yh.setScalar(0),_h.setScalar(0),vh.setScalar(0),yh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yh,r.x),o.addScaledVector(_h,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Ti.subVectors(t,e),$n.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),$n.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,i),Ws.subVectors(r,i),mh.subVectors(t,i);let l=Gs.dot(mh),c=Ws.dot(mh);if(l<=0&&c<=0)return e.copy(i);gh.subVectors(t,s);let u=Gs.dot(gh),d=Ws.dot(gh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(Gs,o);xh.subVectors(t,r);let f=Gs.dot(xh),x=Ws.dot(xh);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Ws,a);let p=u*x-f*d;if(p<=0&&d-u>=0&&f-x>=0)return uf.subVectors(r,s),a=(d-u)/(d-u+(f-x)),e.copy(s).addScaledVector(uf,a);let g=1/(p+y+h);return o=y*g,a=h*g,e.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),na.subVectors(this.max,Lr),Xs.subVectors(t.a,Lr),qs.subVectors(t.b,Lr),js.subVectors(t.c,Lr),!Ah(Cg,Xs,qs,js,na)))return!1;Xi.subVectors(qs,Xs),qi.subVectors(js,qs),fs.subVectors(Xs,js);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-fs.y,fs.x,0];return Ah(e,Xs,qs,js,na)?(ia.crossVectors(Xi,qi),e=[ia.x,ia.y,ia.z],Ah(e,Xs,qs,js,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Zn=new Z,ea=new ui,Xs=new Z,qs=new Z,js=new Z,Xi=new Z,qi=new Z,fs=new Z,Lr=new Z,na=new Z,ia=new Z,ps=new Z,Cg=[1,0,0,0,1,0,0,0,1];function Ah(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Oe=new Z,sa=new Kt,Rg=0,sn=class extends li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=op,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xg(t,this.array)}};var Wr=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Nn=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ig=new ui,Dr=new Z,Mh=new Z,Yi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ig.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Mh)),this.expandByPoint(Dr.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pg=0,Ln=new xe,bh=new fn,Ys=new Z,bn=new ui,Nr=new ui,ii=new Z,ra=new Z,oa=new Z,di=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dg(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,bn.min),oa.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors(bn.min,Nr.min),oa.addVectors(bn.max,Nr.max),bn.expandByPoint(ra),bn.expandByPoint(oa)):(bn.expandByPoint(Nr.min),bn.expandByPoint(Nr.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ii.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),ii.add(Ys)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new Z,l[R]=new Z;let u=new Z,d=new Z,h=new Z,f=new Kt,x=new Kt,y=new Kt,p=new Z,g=new Z;function b(R,T,P){c[R]=c[T]=c[P]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,T),y.fromBufferAttribute(r,P),d.sub(u),h.sub(u),x.sub(f),y.sub(f);let D=1/(x.x*y.y-y.x*x.y);isFinite(D)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(D),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(D),a[R].add(p),a[T].add(p),a[P].add(p),l[R].add(g),l[T].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){let P=v[R],D=P.start,I=P.count;for(let k=D,z=Math.min(t.count,D+I);k<z;k+=3)b(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new Z,S=new Z,M=new Z,m=new Z;function _(R){M.fromBufferAttribute(s,R),m.copy(M);let T=a[R];w.copy(T),w.sub(M.multiplyScalar(M.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),S.crossVectors(m,T);let D=S.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,D)}for(let R=0,T=i.count;R<T;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(t)for(let h=0,f=t.count;h<f;h+=3){let x=t.getX(h+0),y=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,x=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let g=0;g<u;g++)h[x++]=c[f++]}return new sn(h,u,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new Z,Lg=new Z,Dg=new Wt,Jn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wh.subVectors(i,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dg.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ng=0,Li=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=cr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Hh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new Z,Sh=new Z,aa=new Z,la=new Z,za=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sh.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),la.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),u=Math.abs(1-o*o),d,h,f,x;if(u>0)if(d=o*l-a,h=o*a-l,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sh).addScaledVector(aa,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,x=e.x-o.x,y=e.y-o.y,p=e.z-o.z,g=i.x-o.x,b=i.y-o.y,v=i.z-o.z,w=Math.abs(l),S=Math.abs(c),M=Math.abs(u),m,_,R,T,P,D,I,k,z,F,N,V;if(w>=S&&w>=M?(R=l,D=d,z=x,V=g,l>=0?(m=c,_=u,T=h,P=f,I=y,k=p,F=b,N=v):(m=u,_=c,T=f,P=h,I=p,k=y,F=v,N=b)):S>=M?(R=c,D=h,z=y,V=b,c>=0?(m=u,_=l,T=f,P=d,I=p,k=x,F=v,N=g):(m=l,_=u,T=d,P=f,I=x,k=p,F=g,N=v)):(R=u,D=f,z=p,V=v,u>=0?(m=l,_=c,T=d,P=h,I=x,k=y,F=g,N=b):(m=c,_=l,T=h,P=d,I=y,k=x,F=b,N=g)),R===0)return null;let U=m/R,G=_/R,K=1/R,it=T-U*D,Tt=P-G*D,Y=I-U*z,at=k-G*z,yt=F-U*V,q=N-G*V,J=yt*at-q*Y,ut=it*q-Tt*yt,Ct=Y*Tt-at*it;if(s){if(J<0||ut<0||Ct<0)return null}else if((J<0||ut<0||Ct<0)&&(J>0||ut>0||Ct>0))return null;let lt=J+ut+Ct;if(lt===0)return null;let Mt=K*(J*D+ut*z+Ct*V);return(lt>0?Mt<0:Mt>0)?null:this.at(Mt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},or=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new xe,ms=new za,ca=new Yi,ff=new Z,ha=new Z,ua=new Z,da=new Z,pf=new Z,mf=new Z,gf=new Z,fa=new Kt,pa=new Kt,ma=new Kt,Th=new _e,ga=new _e,xf=new Z,xa=new Z,Ce=class extends fn{constructor(t=new di,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Th.fromBufferAttribute(o[c],e),a?ga.addScaledVector(Th,d):ga.addScaledVector(Th.sub(i),d))}i.add(ga)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(ca.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ca,ff)===null||ms.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(df.copy(r).invert(),ms.copy(t.ray).applyMatrix4(df),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let p=h[x],g=o[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){let M=a.getX(w),m=a.getX(w+1),_=a.getX(w+2);s=ya(this,g,t,i,c,u,d,M,m,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=x,g=y;p<g;p+=3){let b=a.getX(p),v=a.getX(p+1),w=a.getX(p+2);s=ya(this,o,t,i,c,u,d,b,v,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let p=h[x],g=o[p.materialIndex],b=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=b,S=v;w<S;w+=3){let M=w,m=w+1,_=w+2;s=ya(this,g,t,i,c,u,d,M,m,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=x,g=y;p<g;p+=3){let b=p,v=p+1,w=p+2;s=ya(this,o,t,i,c,u,d,b,v,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ug(n,t,e,i,s,r,o,a){let l;if(t.side===Ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:n}}function ya(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,ha),n.getVertexAttribute("position",l,ua),n.getVertexAttribute("position",c,da);let u=Ug(n,t,e,i,ha,ua,da,xf);if(u){let d=new Z;Gr.getBarycoord(xf,ha,ua,da,d),s&&(n.getVertexAttribute("uv",a,fa),n.getVertexAttribute("uv",l,pa),n.getVertexAttribute("uv",c,ma),u.uv=new Kt().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),r&&(n.getVertexAttribute("uv1",a,fa),n.getVertexAttribute("uv1",l,pa),n.getVertexAttribute("uv1",c,ma),u.uv1=new Kt().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),o&&(n.getVertexAttribute("normal",a,pf),n.getVertexAttribute("normal",l,mf),n.getVertexAttribute("normal",c,gf),u.normal=new Z().addScaledVector(pf,d.x).addScaledVector(mf,d.y).addScaledVector(gf,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Z,materialIndex:0};Gr.getNormal(ha,ua,da,h.normal),u.face=h,u.barycoord=d}return u}var qr=class extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ee,u=Ee,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new xe,yf=new xe,_a=[],_f=new ui,Fg=new xe,Ur=new Ce,Fr=new Yi,Yr=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),_f.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Fr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),yf.multiplyMatrices(i,$s),Ur.matrixWorld=yf,Ur.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,al,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Yi,Og=new Kt(.5,.5),va=new Z,$i=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],y=r[9],p=r[10],g=r[11],b=r[12],v=r[13],w=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,g-x,S-b).normalize(),s[1].setComponents(c+o,f+u,g+x,S+b).normalize(),s[2].setComponents(c+a,f+d,g+y,S+v).normalize(),s[3].setComponents(c-a,f-d,g-y,S-v).normalize(),i)s[4].setComponents(l,h,p,w).normalize(),s[5].setComponents(c-l,f-h,g-p,S-w).normalize();else if(s[4].setComponents(c-l,f-h,g-p,S-w).normalize(),e===Dn)s[5].setComponents(c+l,f+h,g+p,S+w).normalize();else if(e===nr)s[5].setComponents(l,h,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Og.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new xe,Ha=class n{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $r=class extends $e{constructor(t=[],e=Ni,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends $e{constructor(t,e,i=Kn,s,r,o,a=Ee,l=Ee,c,u=ai,d=1){if(u!==ai&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Di{constructor(t,e=Kn,i=Ni,s,r,o=Ee,a=Ee,l,c=ai){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class n extends di{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nn(c,3)),this.setAttribute("normal",new Nn(u,3)),this.setAttribute("uv",new Nn(d,2));function x(y,p,g,b,v,w,S,M,m,_,R){let T=w/m,P=S/_,D=w/2,I=S/2,k=M/2,z=m+1,F=_+1,N=0,V=0,U=new Z;for(let G=0;G<F;G++){let K=G*P-I;for(let it=0;it<z;it++){let Tt=it*T-D;U[y]=Tt*b,U[p]=K*v,U[g]=k,c.push(U.x,U.y,U.z),U[y]=0,U[p]=0,U[g]=M>0?1:-1,u.push(U.x,U.y,U.z),d.push(it/m),d.push(1-G/_),N+=1}}for(let G=0;G<_;G++)for(let K=0;K<m;K++){let it=h+K+z*G,Tt=h+K+z*(G+1),Y=h+(K+1)+z*(G+1),at=h+(K+1)+z*G;l.push(it,Tt,at),l.push(Tt,Y,at),V+=6}a.addGroup(f,V,R),f+=V,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class n extends di{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],x=[],y=[],p=[];for(let g=0;g<u;g++){let b=g*h-o;for(let v=0;v<c;v++){let w=v*d-r;x.push(w,-b,0),y.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let v=b+c*g,w=b+c*(g+1),S=b+1+c*(g+1),M=b+1+c*g;f.push(v,w,M),f.push(w,S,M)}this.setIndex(f),this.setAttribute("position",new Nn(x,3)),this.setAttribute("normal",new Nn(y,3)),this.setAttribute("uv",new Nn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Af(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Af(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function rn(n){let t={};for(let e=0;e<n.length;e++){let i=ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var dp={clone:ws,merge:rn},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qr=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Aa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ki=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ki{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-i;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*i-e;break;case Ph:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),y=x*x,p=y*x,g=-h*p+2*h*y-h*x,b=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*x+1,v=(-1-f)*p+(1.5+f)*y+.5*x,w=f*p-f*y;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+b*o[c+S]+v*o[l+S]+w*o[d+S];return r}},qa=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},ja=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends Ki{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-e)/(s-e),y=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*x;return r}let h=a*2,f=t-1;for(let x=0;x!==a;++x){let y=o[c+x],p=o[l+x],g=f*h+x*2,b=d[g],v=d[g+1],w=t*h+x*2,S=u[w],M=u[w+1],m=Vg(i,e,b,S,s);r[x]=fp(m,y,v,M,p)}return r}};function fp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Hg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=fp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Hg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Aa(t.settings)&&(i.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case Ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Aa(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Aa(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&pg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let x=0;x!==i;++x){let y=e[d+x];if(y!==e[h+x]||y!==e[f+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ua;var Qi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Or;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};$a.prototype.ValueTypeName="color";var Za=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends Ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},to=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Sn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Or;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Ka.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Qa,tl=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Eh=new xe,wf=new Z,Sf=new Z,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ma=new Z,ba=new ci,si=new Z,io=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,ba,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ma,ba,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new Z,Tf=new Kt,Ef=new Kt,nn=class extends io{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Ef),e.subVectors(Ef,Tf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lh=class extends no{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends eo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ro=class extends io{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends no{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,ar=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new nn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new nn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new nn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new nn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new nn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},el=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",Gg=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Wg="[^"+cu.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",hu),qg=/(WCOD+)?/.source.replace("WCOD",Wg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),$g=new RegExp("^"+Xg+qg+jg+Yg+"$"),Zg=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Nh=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(i)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Nh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var Uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function uu(n,t,e,i){let s=Jg(i);switch(e){case tu:return n*t;case al:return n*t/s.components*s.byteLength;case ll:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case hl:return n*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:case pl:return Math.max(n,16)*Math.max(t,8)/4;case ul:case fl:return Math.max(n,8)*Math.max(t,8)/2;case ml:case gl:case yl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case mo:case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kl:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case go:case zl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(n){switch(n){case _n:case Zh:return{byteLength:1,components:1};case hr:case Jh:case Qn:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Kn:case sl:case Tn:return{byteLength:4,components:1};case Kh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qg(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let x=1;x<h.length;x++){let y=h[f],p=h[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,h[f]=p)}h.length=f+1;for(let x=0,y=h.length;x<y;x++){let p=h[x];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bx=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xx=`#ifdef USE_ANISOTROPY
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Jx=`uniform sampler2D dfgLUT;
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
}`,Kx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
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
#endif`,gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,T_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,R_=`#include <common>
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:tx,alphahash_pars_fragment:ex,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:hx,beginnormal_vertex:ux,bsdfs:dx,iridescence_fragment:fx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:yx,color_fragment:_x,color_pars_fragment:vx,color_pars_vertex:Ax,color_vertex:Mx,common:bx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Tx,emissivemap_fragment:Ex,emissivemap_pars_fragment:Cx,colorspace_fragment:Rx,colorspace_pars_fragment:Ix,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Xx,envmap_vertex:Ux,fog_vertex:Fx,fog_pars_vertex:Ox,fog_fragment:kx,fog_pars_fragment:Bx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:qx,lights_toon_pars_fragment:jx,lights_phong_fragment:Yx,lights_phong_pars_fragment:$x,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Kx,lights_fragment_maps:Qx,lights_fragment_end:ty,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ny,logdepthbuf_pars_fragment:iy,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:ry,map_fragment:oy,map_pars_fragment:ay,map_particle_fragment:ly,map_particle_pars_fragment:cy,metalnessmap_fragment:hy,metalnessmap_pars_fragment:uy,morphinstance_vertex:dy,morphcolor_vertex:fy,morphnormal_vertex:py,morphtarget_pars_vertex:my,morphtarget_vertex:gy,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:_y,normal_pars_vertex:vy,normal_vertex:Ay,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:Ty,opaque_fragment:Ey,packing:Cy,premultiplied_alpha_fragment:Ry,project_vertex:Iy,dithering_fragment:Py,dithering_pars_fragment:Ly,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Fy,shadowmap_vertex:Oy,shadowmask_pars_fragment:ky,skinbase_vertex:By,skinning_pars_vertex:zy,skinning_vertex:Hy,skinnormal_vertex:Vy,specularmap_fragment:Gy,specularmap_pars_fragment:Wy,tonemapping_fragment:Xy,tonemapping_pars_fragment:qy,transmission_fragment:jy,transmission_pars_fragment:Yy,uv_pars_fragment:$y,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:Ky,background_vert:Qy,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:o_,distance_vert:a_,distance_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:d_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:y_,meshnormal_vert:__,meshnormal_frag:v_,meshphong_vert:A_,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:w_,meshtoon_vert:S_,meshtoon_frag:T_,points_vert:E_,points_frag:C_,shadow_vert:R_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},Ao=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:vs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=dn),new ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Ce(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ni||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(n,t,e){return new Ao(n,{minFilter:Ms,generateMipmaps:t,type:Qn,colorSpace:kr,depthBuffer:e})}function fr(n,t,e){return new fi({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:Ze,blending:vs,depthTest:!1,depthWrite:!1})}function mp(n){return fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(n){return fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D_=256,xp=256,N_=512,pu=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hl(6/r),16),D_),a=Math.min(2*o,xp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Xl(o,!1,!1),i.texture.minFilter=dn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hl(s),xp),N_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function U_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},xi={basic:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:rn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:rn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:rn([wt.points,wt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:rn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:rn([wt.common,wt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:rn([wt.sprite,wt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:rn([wt.common,wt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:rn([wt.lights,wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};xi.physical={uniforms:rn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Vl={r:0,b:0,g:0},F_=new xe,Op=new Wt;Op.set(-1,0,0,0,1,0,0,0,1);function O_(n,t,e,i,s,r){let o=new te(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,x=null;function y(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Ni||m===ns||m===lo||m===co)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(S):M=t.get(M)}return M}function p(S){let M=S.background,m=f.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(S,m));let _=S.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==_){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new pu(n)),m.renderTarget=x.fromTexture(M,_,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=_}return m.renderTarget.texture}function g(S){let M=!1,m=y(S);m===null?v(o,a):m&&m.isColor&&(v(m,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(S,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new Ce(new Zi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ws(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=se.getTransfer(m.colorSpace)!==fe,(u!==m||d!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ce(new ys(2,2),new fi({name:"BackgroundMaterial",uniforms:ws(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=se.getTransfer(m.colorSpace)!==fe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function v(S,M){S.getRGB(Vl,lu(n)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,v(o,a)},render:g,addToRenderList:b,dispose:w}}function k_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(P,D,I,k,z){let F=!1,N=d(P,k,I,D);r!==N&&(r=N,c(r.object)),F=f(P,k,I,z),F&&x(P,k,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(P,D,I,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,D,I,k){let z=k.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let N=P.isInstancedMesh===!0?P.id:0,V=F[N];V===void 0&&(V={},F[N]=V);let U=V[I.id];U===void 0&&(U={},V[I.id]=U);let G=U[z];return G===void 0&&(G=h(l()),U[z]=G),G}function h(P){let D=[],I=[],k=[];for(let z=0;z<e;z++)D[z]=0,I[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:k,object:P,attributes:{},index:null}}function f(P,D,I,k){let z=r.attributes,F=D.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let K=z[U],it=F[U];if(it===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),K===void 0||K.attribute!==it||it&&K.data!==it.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function x(P,D,I,k){let z={},F=D.attributes,N=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let K=F[U];K===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let it={};it.attribute=K,K&&K.data&&(it.data=K.data),z[U]=it,N++}r.attributes=z,r.attributesNum=N,r.index=k}function y(){let P=r.newAttributes;for(let D=0,I=P.length;D<I;D++)P[D]=0}function p(P){g(P,0)}function g(P,D){let I=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,k[P]===0&&(n.enableVertexAttribArray(P),k[P]=1),z[P]!==D&&(n.vertexAttribDivisor(P,D),z[P]=D)}function b(){let P=r.newAttributes,D=r.enabledAttributes;for(let I=0,k=D.length;I<k;I++)D[I]!==P[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function v(P,D,I,k,z,F,N){N===!0?n.vertexAttribIPointer(P,D,I,z,F):n.vertexAttribPointer(P,D,I,k,z,F)}function w(P,D,I,k){y();let z=k.attributes,F=I.getAttributes(),N=D.defaultAttributeValues;for(let V in F){let U=F[V];if(U.location>=0){let G=z[V];if(G===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let K=G.normalized,it=G.itemSize,Tt=t.get(G);if(Tt===void 0)continue;let Y=Tt.buffer,at=Tt.type,yt=Tt.bytesPerElement,q=at===n.INT||at===n.UNSIGNED_INT||G.gpuType===sl;if(G.isInterleavedBufferAttribute){let J=G.data,ut=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ct=G.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let lt=0;lt<U.locationSize;lt++)g(U.location+lt,J.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<U.locationSize;lt++)p(U.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let lt=0;lt<U.locationSize;lt++)v(U.location+lt,it/U.locationSize,at,K,ut*yt,(Ct+it/U.locationSize*lt)*yt,q)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)g(U.location+J,G.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<U.locationSize;J++)p(U.location+J);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let J=0;J<U.locationSize;J++)v(U.location+J,it/U.locationSize,at,K,it*yt,it/U.locationSize*J*yt,q)}}else if(N!==void 0){let K=N[V];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(U.location,K);break;case 3:n.vertexAttrib3fv(U.location,K);break;case 4:n.vertexAttrib4fv(U.location,K);break;default:n.vertexAttrib1fv(U.location,K)}}}}b()}function S(){R();for(let P in i){let D=i[P];for(let I in D){let k=D[I];for(let z in k){let F=k[z];for(let N in F)u(F[N].object),delete F[N];delete k[z]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let I in D){let k=D[I];for(let z in k){let F=k[z];for(let N in F)u(F[N].object),delete F[N];delete k[z]}}delete i[P.id]}function m(P){for(let D in i){let I=i[D];for(let k in I){let z=I[k];if(z[P.id]===void 0)continue;let F=z[P.id];for(let N in F)u(F[N].object),delete F[N];delete z[P.id]}}}function _(P){for(let D in i){let I=i[D],k=P.isInstancedMesh===!0?P.id:0,z=I[k];if(z!==void 0){for(let F in z){let N=z[F];for(let V in N)u(N[V].object),delete N[V];delete z[F]}delete I[k],Object.keys(I).length===0&&delete i[D]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function B_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ti&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let _=m===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==_n&&m!==Tn&&!_&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:w,maxSamples:S,samples:M}}function H_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Jn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let b=r?0:i,v=b*4,w=g.clippingState||null;l.value=w,w=u(x,h,v,f);for(let S=0;S!==v;++S)w[S]=e[S];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,x){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let g=f+y*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,w=f;v!==y;++v,w+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var yp=256,V_=3,G_=20,kp=256,Bp=16,W_=3,X_=new Z,q_=new te,dr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=X_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(q_));let p=new ar(i,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yp,Hl(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===ns?this._setSize(t.image.length===0?yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),i=Math.log2(t)-V_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=Y_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-W_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(kp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function j_(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kp}u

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
	`)}function Y_(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function $_(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G_}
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
	`)}function Z_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===lo||f===co)if(t.has(h)){let x=t.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Ao(x.height);return y.fromEquirectangularTexture(n,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===lo||f===co,y=f===Ni||f===ns;if(x||y){let p=e.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new dr(n)),p=x?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let b=h.image;return x&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new dr(n)),p=x?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===lo?h.mapping=Ni:f===co&&(h.mapping=ns),h}function l(h){let f=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&f++;return f===x}function c(h){let f=h.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function J_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&oi("WebGLRenderer: "+i+" extension not supported."),s}}}function K_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(x){let y=x.attributes;for(let p in y)t.update(y[p],n.ARRAY_BUFFER)}function d(x){let y=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,v=p.count>=65535?Xr:Wr,w=new v(Math.ceil(b/3)*6,1),S=w.array;if(y!==null){let m=y.array;g=y.version;for(let _=0,R=0;_<b;_+=3){let T=m[_+0],P=m[_+1],D=m[_+2];S[R++]=T,S[R++]=P,S[R++]=P,S[R++]=D,S[R++]=D,S[R++]=T}}else{g=p.version;for(let m=0,_=0;m<b;m+=3){let R=m+0,T=m+1,P=m+2;S[_++]=R,S[_++]=T,S[_++]=T,S[_++]=P,S[_++]=P,S[_++]=R}}w.version=g;let M=r.get(x);M&&t.remove(M),r.set(x,w)}function h(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Q_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=h[p];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ev(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let R=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let w=a.attributes.position.count*v,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*S*4*d),m=new Hr(M,w,S,d);m.type=Tn,m.needsUpdate=!0;let _=v*4;for(let T=0;T<d;T++){let P=p[T],D=g[T],I=b[T],k=w*S*4*T;for(let z=0;z<P.count;z++){let F=z*_;f===!0&&(s.fromBufferAttribute(P,z),M[k+F+0]=s.x,M[k+F+1]=s.y,M[k+F+2]=s.z,M[k+F+3]=0),x===!0&&(s.fromBufferAttribute(D,z),M[k+F+4]=s.x,M[k+F+5]=s.y,M[k+F+6]=s.z,M[k+F+7]=0),y===!0&&(s.fromBufferAttribute(I,z),M[k+F+8]=s.x,M[k+F+9]=s.y,M[k+F+10]=s.z,M[k+F+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:m,size:new Kt(w,S)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function nv(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var iv={[ao]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function sv(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new di;u.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nn([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ce(u,d),f=new ro(-1,1,1,-1,0,1),x=null,y=null,p=!1,g,b=null,v=[],w=!1,S=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let _=0;_<v.length;_++){let R=v[_];R.setSize&&R.setSize(M,m)}},this.setEffects=function(M){v=M,w=v.length>0&&v[0].isRenderPass===!0;let m=o.width,_=o.height;v.length>0&&a===null&&(a=new wn(m,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(m,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&v.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Di(m,_),r===!0&&(c.format=mi,c.type=bs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<v.length;T++){let P=v[T];P.setSize&&P.setSize(m,_),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===pi&&v.length===0)return!1;if(b=m,m!==null){let _=m.width,R=m.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return w===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=pi,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,p=!0;let m=performance.now(),_=(m-S)/1e3;S=m;let R=o,T=a;for(let P=0;P<v.length;P++){let D=v[P];D.enabled!==!1&&(D.render(M,T,R,_),D.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(x!==M.outputColorSpace||y!==M.toneMapping){x=M.outputColorSpace,y=M.toneMapping,d.defines={},se.getTransfer(x)===fe&&(d.defines.SRGB_TRANSFER="");let P=iv[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(b),M.render(h,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var zp=new $e,Hp=new Di(1,1),Vp=new Jr(1),Gp=new Hr,Wp=new Ba,Xp=new $r,_p=[],vp=[],Ap=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;bp.set(i),n.uniformMatrix2fv(this.addr,!1,bp),Xe(e,i)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),Xe(e,i)}}function uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),Xe(e,i)}}function dv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Yl(n){return n.version===0&&(n.compareFunction=su,n.needsUpdate=!0),n}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yl(Hp):r=zp,e.setTexture2D(t||r,s)}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wp,s)}function Mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yl(Vp):r=Xp,e.setTextureCube(t||r,s)}function bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gp,s)}function wv(n){switch(n){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}function Sv(n,t){n.uniform1fv(this.addr,t)}function Tv(n,t){let e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ev(n,t){let e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){let e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function Rv(n,t){let e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Iv(n,t){let e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pv(n,t){let e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lv(n,t){n.uniform1iv(this.addr,t)}function Dv(n,t){n.uniform2iv(this.addr,t)}function Nv(n,t){n.uniform3iv(this.addr,t)}function Uv(n,t){n.uniform4iv(this.addr,t)}function Fv(n,t){n.uniform1uiv(this.addr,t)}function Ov(n,t){n.uniform2uiv(this.addr,t)}function kv(n,t){n.uniform3uiv(this.addr,t)}function Bv(n,t){n.uniform4uiv(this.addr,t)}function zv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yl(Hp):o=zp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Hv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wp,r[o])}function Vv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Yl(Vp):o=Xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Gv(n,t,e){let i=this.cache,s=t.length,r=jl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function Wv(n){switch(n){case 5126:return Sv;case 35664:return Tv;case 35665:return Ev;case 35666:return Cv;case 35674:return Rv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return kv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function wp(n,t){n.seq.push(t),n.map[t.id]=t}function Xv(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wp(e,c===void 0?new mu(a,n,t):new gu(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new xu(a),wp(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var qv=37297,jv=0;function Yv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Tp=new Wt;function $v(n){se._getMatrix(Tp,se.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Br:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ep(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yv(n.getShaderSource(t),a)}else return r}function Zv(n,t){let e=$v(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[ao]:"Linear",[Vh]:"Reinhard",[Gh]:"Cineon",[Wh]:"ACESFilmic",[qh]:"AgX",[jh]:"Neutral",[Xh]:"Custom"};function Kv(n,t){let e=Jv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new Z;function Qv(){se.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function eA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vo(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iA=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(iA,sA)}function sA(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yu(e)}var rA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(rA,oA)}function oA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var aA={[_s]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function lA(n){return aA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cA={[ns]:"ENVMAP_MODE_REFRACTION"};function hA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uA={[nl]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function dA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uA[n.combine]||"ENVMAP_BLENDING_NONE"}function fA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lA(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hA(e),d=dA(e),h=tA(e),f=eA(r),x=s.createProgram(),y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(y=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?$t.tonemapping_pars_fragment:"",e.toneMapping!==pi?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Zv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=yu(o),o=Cp(o,e),o=Rp(o,e),a=yu(a),a=Cp(a,e),a=Rp(a,e),o=Ip(o),a=Ip(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=g+y+o,v=g+p+a,w=Sp(s,s.VERTEX_SHADER,b),S=Sp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(S)||"",k=P.trim(),z=D.trim(),F=I.trim(),N=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,S);else{let U=Ep(s,w,"vertex"),G=Ep(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+U+`
`+G)}else k!==""?Vt("WebGLProgram: Program Info Log:",k):(z===""||F==="")&&(V=!1);V&&(T.diagnostics={runnable:N,programLog:k,vertexShader:{log:z,prefix:y},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(S),m=new ur(s,x),_=nA(s,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,qv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var pA=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vu(t),e.set(t,i)),i}},vu=class{constructor(t){this.id=pA++,this.code=t,this.usedTimes=0}};function mA(n){return n===is||n===mo||n===go}function gA(n,t,e,i,s,r){let o=new Vr,a=new _u,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,_,R,T,P,D){let I=T.fog,k=P.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||z,F),V=h[m.type],U=i.precision;m.precision!==null&&(U=i.getMaxPrecision(m.precision),U!==m.precision&&Vt("WebGLProgram.getParameters:",m.precision,"not supported, using",U,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,K=G!==void 0?G.length:0,it=0;k.morphAttributes.position!==void 0&&(it=1),k.morphAttributes.normal!==void 0&&(it=2),k.morphAttributes.color!==void 0&&(it=3);let Tt,Y,at,yt;if(V){let At=xi[V];Tt=At.vertexShader,Y=At.fragmentShader}else{Tt=m.vertexShader,Y=m.fragmentShader;let At=a.getVertexShaderStage(m),Yt=a.getFragmentShaderStage(m);a.update(m,At,Yt),at=At.id,yt=Yt.id}let q=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ut=P.isInstancedMesh===!0,Ct=P.isBatchedMesh===!0,lt=!!m.map,Mt=!!m.matcap,bt=!!N,Ot=bt&&N.isPMREMTexture===!0,ce=!!m.aoMap,ne=!!m.lightMap,He=!!m.bumpMap&&m.wireframe===!1,he=!!m.normalMap,Wn=!!m.displacementMap,Ye=!!m.emissiveMap,An=!!m.metalnessMap,Rn=!!m.roughnessMap,In=m.anisotropy>0,H=m.clearcoat>0,Pn=m.diffuseRoughness>0,we=m.dispersion>0,Se=m.retroreflectivity>0,pt=m.iridescence>0,Ve=m.sheen>0,kt=m.transmission>0,Xt=In&&!!m.anisotropyMap,L=H&&!!m.clearcoatMap,E=H&&!!m.clearcoatNormalMap,W=H&&!!m.clearcoatRoughnessMap,st=Pn&&!!m.diffuseRoughnessMap,nt=pt&&!!m.iridescenceMap,dt=pt&&!!m.iridescenceThicknessMap,mt=Ve&&!!m.sheenColorMap,tt=Ve&&!!m.sheenRoughnessMap,et=!!m.specularMap,ft=!!m.specularColorMap,Rt=!!m.specularIntensityMap,O=kt&&!!m.transmissionMap,Q=kt&&!!m.thicknessMap,rt=!!m.gradientMap,ct=!!m.alphaMap,_t=m.alphaTest>0,vt=!!m.alphaHash,Bt=!!m.extensions,ot=pi;m.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ot=n.toneMapping);let jt=Ot?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Nt={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:Tt,fragmentShader:Y,defines:m.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:U,batching:Ct,batchingColor:Ct&&P._colorsTexture!==null,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:lt,matcap:Mt,envMap:bt,envMapMode:bt&&N.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?jt.length-1:null,envMapSize:Ot?jt[0].width:null,aoMap:ce,lightMap:ne,bumpMap:He,normalMap:he,displacementMap:Wn,emissiveMap:Ye,normalMapObjectSpace:he&&m.normalMapType===Qf,normalMapTangentSpace:he&&m.normalMapType===xo,packedNormalMap:he&&m.normalMapType===xo&&mA(m.normalMap.format),metalnessMap:An,roughnessMap:Rn,anisotropy:In,anisotropyMap:Xt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Pn,diffuseRoughnessMap:st,dispersion:we,retroreflection:Se,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:Ve,sheenColorMap:mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:ft,specularIntensityMap:Rt,transmission:kt,transmissionMap:O,thicknessMap:Q,gradientMap:rt,opaque:m.transparent===!1&&m.blending===cr&&m.alphaToCoverage===!1,alphaMap:ct,alphaTest:_t,alphaHash:vt,combine:m.combine,mapUv:lt&&f(m.map.channel),aoMapUv:ce&&f(m.aoMap.channel),lightMapUv:ne&&f(m.lightMap.channel),bumpMapUv:He&&f(m.bumpMap.channel),normalMapUv:he&&f(m.normalMap.channel),displacementMapUv:Wn&&f(m.displacementMap.channel),emissiveMapUv:Ye&&f(m.emissiveMap.channel),metalnessMapUv:An&&f(m.metalnessMap.channel),roughnessMapUv:Rn&&f(m.roughnessMap.channel),anisotropyMapUv:Xt&&f(m.anisotropyMap.channel),clearcoatMapUv:L&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(m.sheenRoughnessMap.channel),specularMapUv:et&&f(m.specularMap.channel),specularColorMapUv:ft&&f(m.specularColorMap.channel),specularIntensityMapUv:Rt&&f(m.specularIntensityMap.channel),transmissionMapUv:O&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:ct&&f(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||In),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(lt||ct),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&he===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:it,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:lt&&m.map.isVideoTexture===!0&&se.getTransfer(m.map.colorSpace)===fe,decodeVideoTextureEmissive:Ye&&m.emissiveMap.isVideoTexture===!0&&se.getTransfer(m.emissiveMap.colorSpace)===fe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Un,flipSided:m.side===Ze,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Bt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&m.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function y(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)_.push(R),_.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(_,m),g(_,m)),_.push(m.customProgramCacheKey),_.join()}function p(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function g(m,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let _=h[m.type],R;if(_){let T=xi[_];R=dp.clone(T.uniforms)}else R=m.uniforms;return R}function v(m,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new fA(n,_,m,s),c.push(R),u.set(_,R)),R}function w(m){if(--m.usedTimes===0){let _=c.indexOf(m);c[_]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function S(m){a.remove(m)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:M}}function xA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,x,y,p,g){let b=n[t];return b===void 0?(b={id:h.id,object:h,geometry:f,material:x,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:g},n[t]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=x,b.materialVariant=o(h),b.groupOrder=y,b.renderOrder=h.renderOrder,b.z=p,b.group=g),t++,b}function l(h,f,x,y,p,g,b){b.reversedDepth===!0&&(p=-p);let v=a(h,f,x,y,p,g);x.transmission>0?i.push(v):x.transparent===!0?s.push(v):e.push(v)}function c(h,f,x,y,p,g){let b=a(h,f,x,y,p,g);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function u(h,f){e.length>1&&e.sort(h||yA),i.length>1&&i.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function d(){for(let h=t,f=n.length;h<f;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function _A(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Dp,n.set(i,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function vA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new te};break;case"SpotLight":e={position:new Z,direction:new Z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function AA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var MA=0;function bA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wA(n){let t=new vA,e=AA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new xe,o=new xe;function a(c){let u=0,d=0,h=0,f=0,x=0,y=0,p=0,g=0,b=0,v=0,w=0,S=0,M=0,m=0,_=0,R=0;c.sort(bA);for(let P=0,D=c.length;P<D;P++){let I=c[P],k=I.color,z=I.intensity,F=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===is?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*z,d+=k.g*z,h+=k.b*z;else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,G=e.get(I);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[x]=G,i.sunShadowMap[x]=N;let K=U.getViewportCount();for(let it=0;it<K;it++)i.sunShadowMatrix[y+it]=U.getMatrix(it),i.sunShadowCascade[y+it]=U._cascadeData[it];y+=K,x++}i.sun[f]=V,f++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,G=e.get(I);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=I.shadow.matrix,S++}i.directional[p]=V,p++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(k).multiplyScalar(z),V.distance=F,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[b]=V;let U=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,U.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[b]=U.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.spotShadow[b]=G,i.spotShadowMap[b]=N,m++}b++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(k).multiplyScalar(z),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=V,v++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let U=I.shadow,G=e.get(I);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=V,g++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(z),V.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[w]=V,w++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let T=i.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==b||T.rectAreaLength!==v||T.hemiLength!==w||T.numSunShadows!==x||T.numDirectionalShadows!==S||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=p,T.pointLength=g,T.spotLength=b,T.rectAreaLength=v,T.hemiLength=w,T.numSunShadows=x,T.numDirectionalShadows=S,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=_,i.version=MA++)}function l(c,u){let d=0,h=0,f=0,x=0,y=0,p=0,g=u.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let w=c[b];if(w.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(w.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Np(n){let t=new wA(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function SA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Np(n),t.set(s,[a])):r>=o.length?(a=new Np(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var TA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EA=`uniform sampler2D shadow_pass;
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
}`,CA=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],RA=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Up=new xe,_o=new Z,fu=new Z;function IA(n,t,e){let i=new $i,s=new Kt,r=new Kt,o=new _e,a=new Ga,l=new Wa,c={},u=e.maxTextureSize,d={[es]:Ze,[Ze]:es,[Un]:Un},h=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:TA,fragmentShader:EA}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new di;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let g=this.type;this.render=function(M,m,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===If&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=M.length;k<z;k++){let F=M[k],N=F.shadow;if(N===void 0){Vt("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=U,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===lr){if(F.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new wn(s.x,s.y,{format:is,type:Qn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new Di(s.x,s.y,Tn),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=ai,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ee,N.map.depthTexture.magFilter=Ee}else F.isPointLight?(N.map=new Ao(s.x),N.map.depthTexture=new Jr(s.x,Kn)):(N.map=new wn(s.x,s.y),N.map.depthTexture=new Di(s.x,s.y,Kn)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=ai,this.type===_s?(N.map.depthTexture.compareFunction=U?iu:nu,N.map.depthTexture.minFilter=dn,N.map.depthTexture.magFilter=dn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ee,N.map.depthTexture.magFilter=Ee);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let G=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,_);let K=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let it=0;it<G;it++){let Tt=N.getCamera(it);if(F.isPointLight){let Y=N.camera,at=N.matrix,yt=F.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),_o.setFromMatrixPosition(F.matrixWorld),Y.position.copy(_o),fu.copy(Y.position),fu.add(CA[it]),Y.up.copy(RA[it]),Y.lookAt(fu),Y.updateMatrixWorld(),at.makeTranslation(-_o.x,-_o.y,-_o.z),Up.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Up,Y.coordinateSystem,Y.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,it),n.clear();else{it===0&&(n.setRenderTarget(N.map),n.clear());let Y=N.getViewport(it);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}i=N.getFrustum(it),w(m,_,Tt,F,K,this.type)}N.isPointLightShadow!==!0&&this.type===lr&&b(N,_),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(R,T,P)};function b(M,m){let _=t.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:is,type:Qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,_,h,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,_,f,y,null)}function v(M,m,_,R){let T=null,P=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)T=P;else if(T=_.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=T.uuid,I=m.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let z=k[I];z===void 0&&(z=T.clone(),k[I]=z,m.addEventListener("dispose",S)),T=z}if(T.visible=m.visible,T.wireframe=m.wireframe,R===lr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:d[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=_}return T}function w(M,m,_,R,T,P){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===lr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let k=t.update(M),z=M.material;if(Array.isArray(z)){let F=k.groups;for(let N=0,V=F.length;N<V;N++){let U=F[N],G=z[U.materialIndex];if(G&&G.visible){let K=v(M,G,R,P);M.onBeforeShadow(n,M,m,_,k,K,U),n.renderBufferDirect(_,null,k,K,M,U),M.onAfterShadow(n,M,m,_,k,K,U)}}}else if(z.visible){let F=v(M,z,R,P);M.onBeforeShadow(n,M,m,_,k,F,null),n.renderBufferDirect(_,null,k,F,M,null),M.onAfterShadow(n,M,m,_,k,F,null)}}let I=M.children;for(let k=0,z=I.length;k<z;k++)w(I[k],m,_,R,T,P)}function S(M){M.target.removeEventListener("dispose",S);for(let _ in c){let R=c[_],T=M.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function PA(n,t){function e(){let O=!1,Q=new _e,rt=null,ct=new _e(0,0,0,0);return{setMask:function(_t){rt!==_t&&!O&&(n.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){O=_t},setClear:function(_t,vt,Bt,ot,jt){jt===!0&&(_t*=ot,vt*=ot,Bt*=ot),Q.set(_t,vt,Bt,ot),ct.equals(Q)===!1&&(n.clearColor(_t,vt,Bt,ot),ct.copy(Q))},reset:function(){O=!1,rt=null,ct.set(-1,0,0,0)}}}function i(){let O=!1,Q=!1,rt=null,ct=null,_t=null;return{setReversed:function(vt){if(Q!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Q=vt;let ot=_t;_t=null,this.setClear(ot)}},getReversed:function(){return Q},setTest:function(vt){vt?J(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!O&&(n.depthMask(vt),rt=vt)},setFunc:function(vt){if(Q&&(vt=hp[vt]),ct!==vt){switch(vt){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=vt}},setLocked:function(vt){O=vt},setClear:function(vt){_t!==vt&&(_t=vt,Q&&(vt=1-vt),n.clearDepth(vt))},reset:function(){O=!1,rt=null,ct=null,_t=null,Q=!1}}}function s(){let O=!1,Q=null,rt=null,ct=null,_t=null,vt=null,Bt=null,ot=null,jt=null;return{setTest:function(Nt){O||(Nt?J(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(Nt){Q!==Nt&&!O&&(n.stencilMask(Nt),Q=Nt)},setFunc:function(Nt,At,Yt){(rt!==Nt||ct!==At||_t!==Yt)&&(n.stencilFunc(Nt,At,Yt),rt=Nt,ct=At,_t=Yt)},setOp:function(Nt,At,Yt){(vt!==Nt||Bt!==At||ot!==Yt)&&(n.stencilOp(Nt,At,Yt),vt=Nt,Bt=At,ot=Yt)},setLocked:function(Nt){O=Nt},setClear:function(Nt){jt!==Nt&&(n.clearStencil(Nt),jt=Nt)},reset:function(){O=!1,Q=null,rt=null,ct=null,_t=null,vt=null,Bt=null,ot=null,jt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,x=[],y=null,p=!1,g=null,b=null,v=null,w=null,S=null,M=null,m=null,_=new te(0,0,0),R=0,T=!1,P=null,D=null,I=null,k=null,z=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=V>=2);let G=null,K={},it=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Y=new _e().fromArray(it),at=new _e().fromArray(Tt);function yt(O,Q,rt,ct){let _t=new Uint8Array(4),vt=n.createTexture();n.bindTexture(O,vt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<rt;Bt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(Q+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return vt}let q={};q[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(tr),he(!1),Wn(Fh),J(n.CULL_FACE),ne(vs);function J(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ut(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ct(O,Q){return O===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[O]===Q?!1:(n.bindFramebuffer(O,Q),h[O]=Q,!0)}function lt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),h[O]||null}function Mt(O,Q){let rt=x,ct=!1;if(O){rt=f.get(Q),rt===void 0&&(rt=[],f.set(Q,rt));let _t=O.textures;if(rt.length!==_t.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Bt=_t.length;vt<Bt;vt++)rt[vt]=n.COLOR_ATTACHMENT0+vt;rt.length=_t.length,ct=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ct=!0);ct&&n.drawBuffers(rt)}function bt(O){return y!==O?(n.useProgram(O),y=O,!0):!1}let Ot={[As]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};Ot[Nf]=n.MIN,Ot[Uf]=n.MAX;let ce={[Ff]:n.ZERO,[Of]:n.ONE,[kf]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Bf]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[jf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(O,Q,rt,ct,_t,vt,Bt,ot,jt,Nt){if(O===vs){p===!0&&(ut(n.BLEND),p=!1);return}if(p===!1&&(J(n.BLEND),p=!0),O!==Pf){if(O!==g||Nt!==T){if((b!==As||S!==As)&&(n.blendEquation(n.FUNC_ADD),b=As,S=As),Nt)switch(O){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",O);break}else switch(O){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kh:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",O);break}v=null,w=null,M=null,m=null,_.set(0,0,0),R=0,g=O,T=Nt}return}_t=_t||Q,vt=vt||rt,Bt=Bt||ct,(Q!==b||_t!==S)&&(n.blendEquationSeparate(Ot[Q],Ot[_t]),b=Q,S=_t),(rt!==v||ct!==w||vt!==M||Bt!==m)&&(n.blendFuncSeparate(ce[rt],ce[ct],ce[vt],ce[Bt]),v=rt,w=ct,M=vt,m=Bt),(ot.equals(_)===!1||jt!==R)&&(n.blendColor(ot.r,ot.g,ot.b,jt),_.copy(ot),R=jt),g=O,T=!1}function He(O,Q){O.side===Un?ut(n.CULL_FACE):J(n.CULL_FACE);let rt=O.side===Ze;Q&&(rt=!rt),he(rt),O.blending===cr&&O.transparent===!1?ne(vs):ne(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ct=O.stencilWrite;a.setTest(ct),ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),An(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function Wn(O){O!==Cf?(J(n.CULL_FACE),O!==D&&(O===Fh?n.cullFace(n.BACK):O===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),D=O}function Ye(O){O!==I&&(N&&n.lineWidth(O),I=O)}function An(O,Q,rt){O?(J(n.POLYGON_OFFSET_FILL),(k!==Q||z!==rt)&&(k=Q,z=rt,o.getReversed()&&(Q=-Q,rt=-rt),n.polygonOffset(Q,rt))):ut(n.POLYGON_OFFSET_FILL)}function Rn(O){O?J(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function In(O){O===void 0&&(O=n.TEXTURE0+F-1),G!==O&&(n.activeTexture(O),G=O)}function H(O,Q,rt){rt===void 0&&(G===null?rt=n.TEXTURE0+F-1:rt=G);let ct=K[rt];ct===void 0&&(ct={type:void 0,texture:void 0},K[rt]=ct),(ct.type!==O||ct.texture!==Q)&&(G!==rt&&(n.activeTexture(rt),G=rt),n.bindTexture(O,Q||q[O]),ct.type=O,ct.texture=Q)}function Pn(){let O=K[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function pt(){try{n.texSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function E(){try{n.texStorage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function W(){try{n.texImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function st(){try{n.texImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function nt(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function dt(O,Q){d[O]!==Q&&(n.pixelStorei(O,Q),d[O]=Q)}function mt(O){Y.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function tt(O){at.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),at.copy(O))}function et(O,Q){let rt=c.get(Q);rt===void 0&&(rt=new WeakMap,c.set(Q,rt));let ct=rt.get(O);ct===void 0&&(ct=n.getUniformBlockIndex(Q,O.name),n.uniformBlockBinding(Q,ct,ct),rt.set(O,ct))}function ft(O,Q,rt){let _t=c.get(Q).get(O);l[_t]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,rt),l[_t]=rt)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},G=null,K={},h={},l={},f=new WeakMap,x=[],y=null,p=!1,g=null,b=null,v=null,w=null,S=null,M=null,m=null,_=new te(0,0,0),R=0,T=!1,P=null,D=null,I=null,k=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ut,bindFramebuffer:Ct,getBoundFramebuffer:lt,drawBuffers:Mt,useProgram:bt,setBlending:ne,setMaterial:He,setFlipSided:he,setCullFace:Wn,setLineWidth:Ye,setPolygonOffset:An,setScissorTest:Rn,activeTexture:In,bindTexture:H,unbindTexture:Pn,compressedTexImage2D:we,compressedTexImage3D:Se,texImage2D:W,texImage3D:st,pixelStorei:dt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:ft,texStorage2D:L,texStorage3D:E,texSubImage2D:pt,texSubImage3D:Ve,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:mt,viewport:tt,reset:Rt}}function LA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,u=new WeakMap,d=new Set,h,f=new WeakMap,x=new Set,y=new FinalizationRegistry(L=>x.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return p?new OffscreenCanvas(L,E):zr("canvas")}function b(L,E,W){let st=1,nt=Xt(L);if((nt.width>W||nt.height>W)&&(st=W/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let dt=Math.floor(st*nt.width),mt=Math.floor(st*nt.height);h===void 0&&(h=g(dt,mt));let tt=E?g(dt,mt):h;return tt.width=dt,tt.height=mt,tt.getContext("2d").drawImage(L,0,0,dt,mt),Vt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+mt+")."),tt}else return"data"in L&&Vt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function v(L){return L.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,E,W,st,nt,dt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===n.RED&&(W===n.FLOAT&&(tt=n.R32F),W===n.HALF_FLOAT&&(tt=n.R16F),W===n.UNSIGNED_BYTE&&(tt=n.R8),W===n.UNSIGNED_SHORT&&mt&&(tt=mt.R16_EXT),W===n.SHORT&&mt&&(tt=mt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.R8UI),W===n.UNSIGNED_SHORT&&(tt=n.R16UI),W===n.UNSIGNED_INT&&(tt=n.R32UI),W===n.BYTE&&(tt=n.R8I),W===n.SHORT&&(tt=n.R16I),W===n.INT&&(tt=n.R32I)),E===n.RG&&(W===n.FLOAT&&(tt=n.RG32F),W===n.HALF_FLOAT&&(tt=n.RG16F),W===n.UNSIGNED_BYTE&&(tt=n.RG8),W===n.UNSIGNED_SHORT&&mt&&(tt=mt.RG16_EXT),W===n.SHORT&&mt&&(tt=mt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RG8UI),W===n.UNSIGNED_SHORT&&(tt=n.RG16UI),W===n.UNSIGNED_INT&&(tt=n.RG32UI),W===n.BYTE&&(tt=n.RG8I),W===n.SHORT&&(tt=n.RG16I),W===n.INT&&(tt=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),W===n.UNSIGNED_INT&&(tt=n.RGB32UI),W===n.BYTE&&(tt=n.RGB8I),W===n.SHORT&&(tt=n.RGB16I),W===n.INT&&(tt=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),W===n.UNSIGNED_INT&&(tt=n.RGBA32UI),W===n.BYTE&&(tt=n.RGBA8I),W===n.SHORT&&(tt=n.RGBA16I),W===n.INT&&(tt=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&mt&&(tt=mt.RGB16_EXT),W===n.SHORT&&mt&&(tt=mt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),E===n.RGBA){let et=dt?Br:se.getTransfer(nt);W===n.FLOAT&&(tt=n.RGBA32F),W===n.HALF_FLOAT&&(tt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(tt=et===fe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&mt&&(tt=mt.RGBA16_EXT),W===n.SHORT&&mt&&(tt=mt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function m(L,E){let W;return L?E===null||E===Kn||E===bs?W=n.DEPTH24_STENCIL8:E===Tn?W=n.DEPTH32F_STENCIL8:E===hr&&(W=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kn||E===bs?W=n.DEPTH_COMPONENT24:E===Tn?W=n.DEPTH_COMPONENT32F:E===hr&&(W=n.DEPTH_COMPONENT16),W}function _(L,E){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ee&&L.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){let E=new WeakRef(L);i.get(L).__ref=E,x.add(E),y.register(L,E,E)}function T(L){let E=i.get(L).__ref;E!==void 0&&(x.delete(E),y.unregister(E))}function P(L){I(L.target)}function D(L){k(L.target)}function I(L){L.removeEventListener("dispose",P),T(L),F(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function k(L){L.removeEventListener("dispose",D),T(L),V(L)}function z(){for(let L of x){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):I(E))}x.clear(),d.clear()}function F(L){let E=i.get(L);if(E.__webglInit===void 0)return;let W=L.source,st=f.get(W);if(st){let nt=st[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&N(L),Object.keys(st).length===0&&f.delete(W)}i.remove(L)}function N(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let W=L.source,st=f.get(W);delete st[E.__cacheKey],o.memory.textures--}function V(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&I(W),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let dt=0;dt<E.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(E.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[nt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=L.textures;for(let nt=0,dt=st.length;nt<dt;nt++){let mt=i.get(st[nt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(st[nt])}i.remove(L)}let U=0;function G(){U=0}function K(){return U}function it(L){U=L}function Tt(){let L=U;return L>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function Y(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function at(L,E){let W=i.get(L);if(L.isVideoTexture&&Ve(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let st=L.image;if(st===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(W,L,E);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function yt(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ne(W,L,E);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function q(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ne(W,L,E);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function J(L,E){let W=i.get(L);if(L.version>0&&W.__version!==L.version){He(W,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let ut={[er]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},Ct={[Ee]:n.NEAREST,[il]:n.NEAREST_MIPMAP_NEAREST,[$h]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Jf]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},lt={[ep]:n.NEVER,[su]:n.ALWAYS,[np]:n.LESS,[nu]:n.LEQUAL,[ip]:n.EQUAL,[iu]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function Mt(L,E){let W=E.magFilter,st=E.minFilter;if(E.type===Tn&&E.format!==ai&&E.format!==mi&&t.has("OES_texture_float_linear")===!1&&((W!==Ee||st!==Ee&&st!==il)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ee,st=st!==Ee&&st!==dn&&E.mipmaps.length>0?il:Ee),n.texParameteri(L,n.TEXTURE_WRAP_S,ut[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ut[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ut[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ct[W]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ct[st]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ee||E.minFilter!==$h&&E.minFilter!==Ms||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function bt(L,E){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",P),R(E));let st=E.source,nt=f.get(st);nt===void 0&&(nt={},f.set(st,nt));let dt=Y(E);if(dt!==L.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[dt].usedTimes++;let mt=nt[L.__cacheKey];mt!==void 0&&(nt[L.__cacheKey].usedTimes--,mt.usedTimes===0&&N(E)),L.__cacheKey=dt,L.__webglTexture=nt[dt].texture}return W}function Ot(L,E,W){return Math.floor(Math.floor(L/W)/E)}function ce(L,E,W,st){let dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,st,E.data);else{dt.sort((Rt,O)=>Rt.start-O.start);let mt=0;for(let Rt=1;Rt<dt.length;Rt++){let O=dt[mt],Q=dt[Rt],rt=O.start+O.count,ct=Ot(Q.start,E.width,4),_t=Ot(O.start,E.width,4);Q.start<=rt+1&&ct===_t&&Ot(Q.start+Q.count-1,E.width,4)===ct?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++mt,dt[mt]=Q)}dt.length=mt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Rt=0,O=dt.length;Rt<O;Rt++){let Q=dt[Rt],rt=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),_t=rt%E.width,vt=Math.floor(rt/E.width),Bt=ct,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,_t,vt,Bt,ot,W,st,E.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function ne(L,E,W){let st=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=n.TEXTURE_3D);let nt=bt(L,E),dt=E.source;e.bindTexture(st,L.__webglTexture,n.TEXTURE0+W);let mt=i.get(dt);if(dt.version!==mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=se.getPrimaries(se.workingColorSpace),jt=E.colorSpace===Ui?null:se.getPrimaries(E.colorSpace),Nt=E.colorSpace===Ui||ot===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let et=b(E.image,!1,s.maxTextureSize);et=kt(E,et);let ft=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),O=M(E.internalFormat,ft,Rt,E.normalized,E.colorSpace,E.isVideoTexture);Mt(st,E);let Q,rt=E.mipmaps,ct=E.isVideoTexture!==!0,_t=mt.__version===void 0||nt===!0,vt=dt.dataReady,Bt=_(E,et);if(E.isDepthTexture)O=m(E.format===mi,E.type),_t&&(ct?e.texStorage2D(n.TEXTURE_2D,1,O,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,O,et.width,et.height,0,ft,Rt,null));else if(E.isDataTexture)if(rt.length>0){ct&&_t&&e.texStorage2D(n.TEXTURE_2D,Bt,O,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)Q=rt[ot],ct?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,Rt,Q.data):e.texImage2D(n.TEXTURE_2D,ot,O,Q.width,Q.height,0,ft,Rt,Q.data);E.generateMipmaps=!1}else ct?(_t&&e.texStorage2D(n.TEXTURE_2D,Bt,O,et.width,et.height),vt&&ce(E,et,ft,Rt)):e.texImage2D(n.TEXTURE_2D,0,O,et.width,et.height,0,ft,Rt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,O,rt[0].width,rt[0].height,et.depth);for(let ot=0,jt=rt.length;ot<jt;ot++)if(Q=rt[ot],E.format!==ti)if(ft!==null)if(ct){if(vt)if(E.layerUpdates.size>0){let Nt=uu(Q.width,Q.height,E.format,E.type);for(let At of E.layerUpdates){let Yt=Q.data.subarray(At*Nt/Q.data.BYTES_PER_ELEMENT,(At+1)*Nt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,At,Q.width,Q.height,1,ft,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,ft,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,O,Q.width,Q.height,et.depth,0,Q.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,ft,Rt,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,O,Q.width,Q.height,et.depth,0,ft,Rt,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ct&&_t&&e.texStorage2D(n.TEXTURE_2D,Bt,O,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)Q=rt[ot],E.format!==ti?ft!==null?ct?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,O,Q.width,Q.height,0,Q.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Q.width,Q.height,ft,Rt,Q.data):e.texImage2D(n.TEXTURE_2D,ot,O,Q.width,Q.height,0,ft,Rt,Q.data)}else if(E.isDataArrayTexture)if(ct){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,O,et.width,et.height,et.depth),vt)if(E.layerUpdates.size>0){let ot=uu(et.width,et.height,E.format,E.type);for(let jt of E.layerUpdates){let Nt=et.data.subarray(jt*ot/et.data.BYTES_PER_ELEMENT,(jt+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,et.width,et.height,1,ft,Rt,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,Rt,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,et.width,et.height,et.depth,0,ft,Rt,et.data);else if(E.isData3DTexture)ct?(_t&&e.texStorage3D(n.TEXTURE_3D,Bt,O,et.width,et.height,et.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,Rt,et.data)):e.texImage3D(n.TEXTURE_3D,0,O,et.width,et.height,et.depth,0,ft,Rt,et.data);else if(E.isFramebufferTexture){if(_t)if(ct)e.texStorage2D(n.TEXTURE_2D,Bt,O,et.width,et.height);else{let ot=et.width,jt=et.height;for(let Nt=0;Nt<Bt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,O,ot,jt,0,ft,Rt,null),ot>>=1,jt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ot){ot.appendChild(et),d.add(E),ot.onpaint=Yt=>{let Fe=Yt.changedElements;for(let Xn of d)Fe.includes(Xn.image)&&(Xn.needsUpdate=!0)},ot.requestPaint();return}let jt;try{jt=ot.getElementImageDefaultSize(et)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;ot.requestPaint();return}let Nt=Math.ceil(jt.width),At=Math.ceil(jt.height);if(Nt===0||At===0)return;(_t||L.__width!==Nt||L.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,At,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Nt,L.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,et,{width:Nt,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&_t){let ot=Xt(rt[0]);e.texStorage2D(n.TEXTURE_2D,Bt,O,ot.width,ot.height)}for(let ot=0,jt=rt.length;ot<jt;ot++)Q=rt[ot],ct?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,ft,Rt,Q):e.texImage2D(n.TEXTURE_2D,ot,O,ft,Rt,Q);E.generateMipmaps=!1}else if(ct){if(_t){let ot=Xt(et);e.texStorage2D(n.TEXTURE_2D,Bt,O,ot.width,ot.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Rt,et)}else e.texImage2D(n.TEXTURE_2D,0,O,ft,Rt,et);v(E)&&E.mipmapsAutoUpdate===!0&&w(st),mt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function He(L,E,W){if(E.image.length!==6)return;let st=bt(L,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);let dt=i.get(nt);if(nt.version!==dt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let mt=se.getPrimaries(se.workingColorSpace),tt=E.colorSpace===Ui?null:se.getPrimaries(E.colorSpace),et=E.colorSpace===Ui||mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,Rt=E.image[0]&&E.image[0].isDataTexture,O=[];for(let At=0;At<6;At++)!ft&&!Rt?O[At]=b(E.image[At],!0,s.maxCubemapSize):O[At]=Rt?E.image[At].image:E.image[At],O[At]=kt(E,O[At]);let Q=O[0],rt=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),_t=M(E.internalFormat,rt,ct,E.normalized,E.colorSpace),vt=E.isVideoTexture!==!0,Bt=dt.__version===void 0||st===!0,ot=nt.dataReady,jt=_(E,Q);Mt(n.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(_t=m(E.format===mi,E.type),Bt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,Q.width,Q.height,0,rt,ct,null)}else if(ft){vt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,_t,Q.width,Q.height);for(let At=0;At<6;At++){Nt=O[At].mipmaps;for(let Yt=0;Yt<Nt.length;Yt++){let Fe=Nt[Yt];E.format!==ti?rt!==null?vt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,Fe.width,Fe.height,rt,Fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,_t,Fe.width,Fe.height,0,Fe.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,Fe.width,Fe.height,rt,ct,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,_t,Fe.width,Fe.height,0,rt,ct,Fe.data)}}}else{if(Nt=E.mipmaps,vt&&Bt){Nt.length>0&&jt++;let At=Xt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,_t,At.width,At.height)}for(let At=0;At<6;At++)if(Rt){vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,O[At].width,O[At].height,rt,ct,O[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,O[At].width,O[At].height,0,rt,ct,O[At].data);for(let Yt=0;Yt<Nt.length;Yt++){let Xn=Nt[Yt].image[At].image;vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,Xn.width,Xn.height,rt,ct,Xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,_t,Xn.width,Xn.height,0,rt,ct,Xn.data)}}else{vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,rt,ct,O[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,rt,ct,O[At]);for(let Yt=0;Yt<Nt.length;Yt++){let Fe=Nt[Yt];vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,rt,ct,Fe.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,_t,rt,ct,Fe.image[At])}}}v(E)&&E.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),dt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function he(L,E,W,st,nt,dt){let mt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=M(W.internalFormat,mt,tt,W.normalized,W.colorSpace),ft=i.get(E),Rt=i.get(W);if(Rt.__renderTarget=E,!ft.__hasExternalTextures){let O=Math.max(1,E.width>>dt),Q=Math.max(1,E.height>>dt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,et,O,Q,E.depth,0,mt,tt,null):e.texImage2D(nt,dt,et,O,Q,0,mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,nt,Rt.__webglTexture,0,Se(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,nt,Rt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wn(L,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let st=E.depthTexture,nt=st&&st.isDepthTexture?st.type:null,dt=m(E.stencilBuffer,nt),mt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),dt,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,dt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,L)}else{let st=E.textures;for(let nt=0;nt<st.length;nt++){let dt=st[nt],mt=r.convert(dt.format,dt.colorSpace),tt=r.convert(dt.type),et=M(dt.internalFormat,mt,tt,dt.normalized,dt.colorSpace);pt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(E),et,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(E),et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,et,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(L,E,W){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(E.depthTexture);nt.__renderTarget=E;let dt=st?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),st?J(E.depthTexture,0):at(E.depthTexture,0);let mt=nt.__webglTexture,tt=Se(E),et=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ft=E.depthTexture.format===mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,et,mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,ft,et,mt,0);else if(E.depthTexture.format===mi)pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,et,mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,ft,et,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(L){let E=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=st}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Ye(E.__webglFramebuffer[st],L,st);else L.texture.mipmaps.length>0?Ye(E.__webglFramebuffer[0],L,0):Ye(E.__webglFramebuffer,L,0);else if(W){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=n.createRenderbuffer(),Wn(E.__webglDepthbuffer[st],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Wn(E.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rn(L,E,W){let st=i.get(L);E!==void 0&&he(st.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&An(L)}function In(L){let E=L.texture,W=i.get(L),st=i.get(E);L.addEventListener("dispose",D),R(L);let nt=L.textures,dt=L.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=E.version,o.memory.textures++),dt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=n.createFramebuffer()}else W.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[tt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(mt)for(let tt=0,et=nt.length;tt<et;tt++){let ft=i.get(nt[tt]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];W.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let ft=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),O=M(et.internalFormat,ft,Rt,et.normalized,et.colorSpace,L.isXRRenderTarget===!0),Q=Se(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Wn(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)he(W.__webglFramebuffer[tt][et],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else he(W.__webglFramebuffer[tt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(E)?w(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let tt=0,et=nt.length;tt<et;tt++){let ft=nt[tt],Rt=i.get(ft),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Rt.__webglTexture),Mt(O,ft),he(W.__webglFramebuffer,L,ft,n.COLOR_ATTACHMENT0+tt,O,0),v(ft)&&w(O)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,st.__webglTexture),Mt(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)he(W.__webglFramebuffer[et],L,E,n.COLOR_ATTACHMENT0,tt,et);else he(W.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,tt,0);v(E)?w(tt):E.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&An(L)}function H(L){let E=L.textures;for(let W=0,st=E.length;W<st;W++){let nt=E[W];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let dt=S(L),mt=i.get(nt).__webglTexture;e.bindTexture(dt,mt),w(dt),e.unbindTexture()}}}let Pn=[];function we(L){if(L.samples>0){if(pt(L)===!1){let E=L.textures,W=L.width,st=L.height,nt=n.COLOR_BUFFER_BIT,dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(L),tt=E.length>1;if(tt)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Rt=i.get(E[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,W,st,0,0,W,st,nt,n.NEAREST),l===!0&&(Pn.length=0,Pn.push(n.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Pn.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Rt=i.get(E[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Se(L){return Math.min(s.maxSamples,L.samples)}function pt(L){let E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ve(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function kt(L,E){let W=L.colorSpace,st=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==kr&&W!==Ui&&(se.getTransfer(W)===fe?(st!==ti||nt!==_n)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",W)),E}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=yt,this.setTexture3D=q,this.setTextureCube=J,this.rebindTextures=Rn,this.setupRenderTarget=In,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=he,this.useMultisampledRTT=pt,this.dispose=z}function DA(n,t){function e(i,s=Ui){let r,o=se.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===ti)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===mi)return n.DEPTH_STENCIL;if(i===al)return n.RED;if(i===ll)return n.RED_INTEGER;if(i===is)return n.RG;if(i===cl)return n.RG_INTEGER;if(i===hl)return n.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ul||i===dl||i===fl||i===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===xl||i===yl||i===_l||i===mo||i===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yl)return r.COMPRESSED_R11_EAC;if(i===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return r.COMPRESSED_RG11_EAC;if(i===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Al||i===Ml||i===bl||i===wl||i===Sl||i===Tl||i===El||i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ul)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Bl||i===go||i===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var NA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UA=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:NA,fragmentShader:UA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,x=null,y=typeof XRWebGLBinding<"u",p=new Au,g={},b=e.getContextAttributes(),v=null,w=null,S=[],M=[],m=new Kt,_=null,R=null,T=new nn;T.viewport=new _e;let P=new nn;P.viewport=new _e;let D=[T,P],I=new el,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=S[Y];return at===void 0&&(at=new rr,S[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=S[Y];return at===void 0&&(at=new rr,S[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=S[Y];return at===void 0&&(at=new rr,S[Y]=at),at.getHandSpace()};function F(Y){let at=M.indexOf(Y.inputSource);if(at===-1)return;let yt=S[at];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||o),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<S.length;Y++){let at=M[Y];at!==null&&(M[Y]=null,S[Y].disconnect(at))}k=null,z=null,p.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(v),f=null,h=null,d=null,s=null,w=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(m.width,m.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,q=null,J=null;b.depth&&(J=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=b.stencil?mi:ai,q=b.stencil?bs:Kn);let ut={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ut),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new wn(h.textureWidth,h.textureHeight,{format:ti,type:_n,depthTexture:new Di(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new wn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(Y){for(let at=0;at<Y.removed.length;at++){let yt=Y.removed[at],q=M.indexOf(yt);q>=0&&(M[q]=null,S[q].disconnect(yt))}for(let at=0;at<Y.added.length;at++){let yt=Y.added[at],q=M.indexOf(yt);if(q===-1){for(let ut=0;ut<S.length;ut++)if(ut>=M.length){M.push(yt),q=ut;break}else if(M[ut]===null){M[ut]=yt,q=ut;break}if(q===-1)break}let J=S[q];J&&J.connect(yt)}}function U(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,yt=Y.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),I.near=P.near=T.near=at,I.far=P.far=T.far=yt,(k!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,z=I.far),I.layers.mask=Y.layers.mask|6,T.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let q=Y.parent,J=I.cameras;U(I,q);for(let ut=0;ut<J.length;ut++)U(J[ut],q);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),G(Y,I,q)};function G(Y,at,yt){yt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Fa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let K=null;function it(Y,at){if(u=at.getViewerPose(c||o),x=at,u!==null){let yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let q=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,q=!0);for(let lt=0;lt<yt.length;lt++){let Mt=yt[lt],bt=null;if(f!==null)bt=f.getViewport(Mt);else{let ce=d.getViewSubImage(h,Mt);bt=ce.viewport,lt===0&&(t.setRenderTargetTextures(w,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(w))}let Ot=D[lt];Ot===void 0&&(Ot=new nn,Ot.layers.enable(lt),Ot.viewport=new _e,D[lt]=Ot),Ot.matrix.fromArray(Mt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Mt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(bt.x,bt.y,bt.width,bt.height),lt===0&&(I.matrix.copy(Ot.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),q===!0&&I.cameras.push(Ot)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let lt=d.getDepthInformation(yt[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,s.renderState)}if(J&&J.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let lt=0;lt<yt.length;lt++){let Mt=yt[lt].camera;if(Mt){let bt=g[Mt];bt||(bt=new Kr,g[Mt]=bt);let Ot=d.getCameraImage(Mt);bt.sourceTexture=Ot}}}}for(let yt=0;yt<S.length;yt++){let q=M[yt],J=S[yt];q!==null&&J!==void 0&&J.update(q,at,c||o)}K&&K(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),x=null}let Tt=new Fp;Tt.setAnimationLoop(it),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},FA=new xe,qp=new Wt;qp.set(-1,0,0,0,1,0,0,0,1);function OA(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,lu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,v,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,b,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=t.get(g),v=b.envMap,w=b.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(FA.makeRotationFromEuler(w)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let b=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kA(n,t,e,i){let s={},r={};function o(b,v){let w=v.program;i.uniformBlockBinding(b,w,s[b.id])}function a(b,v){let w=s[b.id];w===void 0&&(x(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",p));let S=v.program;i.updateUBOMapping(b,S);let M=t.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let v=n.createBuffer(),w=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],w=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,m=w.length;M<m;M++){let _=w[M];if(Array.isArray(_))for(let R=0,T=_.length;R<T;R++)u(_[R],M,R,S);else u(_,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,v,w,S){if(h(b,v,w,S)===!0){let M=b.__offset,m=b.value;if(Array.isArray(m)){let _=0;for(let R=0;R<m.length;R++){let T=m[R],P=y(T,!0);d(T,b.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function d(b,v,w){typeof b=="number"||typeof b=="boolean"?v[w]=b:b.isMatrix3?(v[w]=b.elements[0],v[w+1]=b.elements[1],v[w+2]=b.elements[2],v[w+3]=0,v[w+4]=b.elements[3],v[w+5]=b.elements[4],v[w+6]=b.elements[5],v[w+7]=0,v[w+8]=b.elements[6],v[w+9]=b.elements[7],v[w+10]=b.elements[8],v[w+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-w),w):b.toArray(v,w)}function h(b,v,w,S){let M=b.value,m=v+"_"+w;if(Array.isArray(M)){S[m]===void 0&&(S[m]=[]);let _=S[m],R=!1;for(let T=0;T<M.length;T++)f(M[T],_,T)===!0&&(R=!0);return R}return f(M,S,m)}function f(b,v,w){if(v[w]===void 0)return typeof b=="number"||typeof b=="boolean"?v[w]=b:ArrayBuffer.isView(b)?v[w]=b.slice():v[w]=b.clone(),!0;{let S=v[w];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return v[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function x(b){let v=b.uniforms,w=0,S=16;for(let m=0,_=v.length;m<_;m++){let R=Array.isArray(v[m])?v[m]:[v[m]];for(let T=0,P=R.length;T<P;T++){let D=R[T],I=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(v[m])||Array.isArray(D.value),z=w;for(let N=0,V=I.length;N<V;N++){let U=I[N],G=y(U,k),K=w%S,it=K%G.boundary,Tt=K+it;w+=it,Tt!==0&&S-Tt<G.storage&&(w+=S-Tt),N===0&&(z=w),w+=G.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((w-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let M=w%S;return M>0&&(w+=S-M),b.__size=w,b.__cache={},this}function y(b,v){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(b){let v=b.target;v.removeEventListener("dispose",p),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var BA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function zA(){return gi===null&&(gi=new qr(BA,16,16,is,Qn),gi.name="DFG_LUT",gi.minFilter=dn,gi.magFilter=dn,gi.wrapS=ri,gi.wrapT=ri,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var ql=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=f,p=new Set([hl,cl,ll]),g=new Set([_n,Kn,hr,bs,rl,ol]),b=new Uint32Array(4),v=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,m=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,D=null,I=null,k=null,z=null;this._outputColorSpace=un;let F=0,N=0,V=null,U=-1,G=null,K=new _e,it=new _e,Tt=null,Y=new te(0),at=0,yt=e.width,q=e.height,J=1,ut=null,Ct=null,lt=new _e(0,0,yt,q),Mt=new _e(0,0,yt,q),bt=!1,Ot=new $i,ce=new Ha,ne=!1,He=!1,he=new xe,Wn=new Z,Ye=new _e,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function In(){return V===null?J:1}let H=i;function Pn(C,B){return e.getContext(C,B)}let we,Se,pt,Ve,kt,Xt,L,E,W,st,nt,dt,mt,tt,et,ft,Rt,O,Q,rt,ct,_t,vt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",At,!1),H===null){let B="webgl2";if(H=Pn(B,C),H===null)throw Pn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(C){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),zt("WebGLRenderer: "+C.message),C}function Bt(){we=new J_(H),we.init(),ct=new DA(H,we),Se=new z_(H,we,t,ct),pt=new PA(H,we),Se.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),I=H.createFramebuffer(),k=H.createFramebuffer(),z=H.createFramebuffer(),Ve=new tv(H),kt=new xA,Xt=new LA(H,we,pt,kt,Se,ct,Ve),L=new Z_(T),E=new Qg(H),_t=new k_(H,E),W=new K_(H,E,Ve,_t),st=new nv(H,W,E,_t,Ve),O=new ev(H,Se,Xt),et=new H_(kt),nt=new gA(T,L,we,Se,_t,et),dt=new OA(T,kt),mt=new _A,tt=new SA(we),Rt=new O_(T,L,pt,st,x,l),ft=new IA(T,st,Se),vt=new kA(H,Ve,Se,pt),Q=new B_(H,we,Ve),rt=new Q_(H,we,Ve),Ve.programs=nt.programs,T.capabilities=Se,T.extensions=we,T.properties=kt,T.renderLists=mt,T.shadowMap=ft,T.state=pt,T.info=Ve}y!==_n&&(R=new sv(y,e.width,e.height,a,s,r));let ot=new Mu(T,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=we.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=we.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C===void 0||C===J||(J=C,this.setSize(yt,q,!1))},this.getSize=function(C){return C.set(yt,q)},this.setSize=function(C,B,$=!0){if(ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=C,q=B,e.width=Math.floor(C*J),e.height=Math.floor(B*J),$===!0&&(e.style.width=C+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(yt*J,q*J).floor()},this.setDrawingBufferSize=function(C,B,$){yt=C,q=B,J=$,e.width=Math.floor(C*$),e.height=Math.floor(B*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(y===_n){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,B,$,X){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,B,$,X),pt.viewport(K.copy(lt).multiplyScalar(In()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,B,$,X){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,B,$,X),pt.scissor(it.copy(Mt).multiplyScalar(In()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(C){pt.setScissorTest(bt=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){Ct=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,$=!0){let X=0;if(C){let j=!1;if(V!==null){let gt=V.texture.format;j=p.has(gt)}if(j){let gt=V.texture.type,It=g.has(gt),xt=Rt.getClearColor(),St=Rt.getClearAlpha(),Ut=xt.r,Ht=xt.g,ie=xt.b;It?(b[0]=Ut,b[1]=Ht,b[2]=ie,b[3]=St,H.clearBufferuiv(H.COLOR,0,b)):(v[0]=Ut,v[1]=Ht,v[2]=ie,v[3]=St,H.clearBufferiv(H.COLOR,0,v))}else X|=H.COLOR_BUFFER_BIT}B&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),R!==null&&R.dispose(),Rt.dispose(),mt.dispose(),tt.dispose(),Xt.dispose(),kt.dispose(),L.dispose(),st.dispose(),W.dispose(),_t.dispose(),vt.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Gd),ot.removeEventListener("sessionend",Wd),cs.stop()};function jt(C){C.preventDefault(),ou("WebGLRenderer: Context Lost."),P=!0}function Nt(){ou("WebGLRenderer: Context Restored."),P=!1;let C=Ve.autoReset,B=ft.enabled,$=ft.autoUpdate,X=ft.needsUpdate,j=ft.type;Bt(),Ve.autoReset=C,ft.enabled=B,ft.autoUpdate=$,ft.needsUpdate=X,ft.type=j}function At(C){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Yt(C){let B=C.target;B.removeEventListener("dispose",Yt),Fe(B)}function Fe(C){Xn(C),kt.remove(C)}function Xn(C){let B=kt.get(C).programs;B!==void 0&&(B.forEach(function($){nt.releaseProgram($)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,$,X,j,gt){B===null&&(B=An);let It=j.isMesh&&j.matrixWorld.determinantAffine()<0,xt=cg(C,B,$,X,j);pt.setMaterial(X,It);let St=$.index,Ut=1;if(X.wireframe===!0){if(St=W.getWireframeAttribute($),St===void 0)return;Ut=2}let Ht=$.drawRange,ie=$.attributes.position,Dt=Ht.start*Ut,Qt=(Ht.start+Ht.count)*Ut;gt!==null&&(Dt=Math.max(Dt,gt.start*Ut),Qt=Math.min(Qt,(gt.start+gt.count)*Ut)),St!==null?(Dt=Math.max(Dt,0),Qt=Math.min(Qt,St.count)):ie!=null&&(Dt=Math.max(Dt,0),Qt=Math.min(Qt,ie.count));let Re=Qt-Dt;if(Re<0||Re===1/0)return;_t.setup(j,X,xt,$,St);let ye,ge=Q;if(St!==null&&(ye=E.get(St),ge=rt,ge.setIndex(ye)),j.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*In()),ge.setMode(H.LINES)):ge.setMode(H.TRIANGLES);else if(j.isLine){let Ke=X.linewidth;Ke===void 0&&(Ke=1),pt.setLineWidth(Ke*In()),j.isLineSegments?ge.setMode(H.LINES):j.isLineLoop?ge.setMode(H.LINE_LOOP):ge.setMode(H.LINE_STRIP)}else j.isPoints?ge.setMode(H.POINTS):j.isSprite&&ge.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(we.get("WEBGL_multi_draw"))ge.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ke=j._multiDrawStarts,Pt=j._multiDrawCounts,hn=j._multiDrawCount,ue=St?E.get(St).bytesPerElement:1,hs=kt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<hn;Qe++)hs.setValue(H,"_gl_DrawID",Qe),ge.render(Ke[Qe]/ue,Pt[Qe])}else if(j.isInstancedMesh)ge.renderInstances(Dt,Re,j.count);else if($.isInstancedBufferGeometry){let Ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,Ke);ge.renderInstances(Dt,Re,Pt)}else ge.render(Dt,Re)};function Vd(C,B,$,X){D!==null&&C.isNodeMaterial&&D.setObject(X,C),ne===!0&&et.setState(C,$,!1),C.transparent===!0&&C.side===Un&&C.forceSinglePass===!1?(C.side=Ze,C.needsUpdate=!0,Ir(C,B,X),C.side=es,C.needsUpdate=!0,Ir(C,B,X),C.side=Un):Ir(C,B,X)}this.compile=function(C,B,$=null){$===null&&($=C),D!==null&&D.renderStart(C,B,$),M=tt.get($),M.init(B),_.push(M),$.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),C!==$&&C.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),He=this.localClippingEnabled,ne=et.init(this.clippingPlanes,He),ne===!0&&et.setGlobalState(this.clippingPlanes,B),D!==null&&ft.render(M.state.shadowsArray,$,B);let X=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let gt=j.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){let xt=gt[It];Vd(xt,$,B,j),X.add(xt)}else Vd(gt,$,B,j),X.add(gt)}),M=_.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(C,B,$=null){let X=this.compile(C,B,$);return new Promise(j=>{function gt(){if(X.forEach(function(It){let St=kt.get(It).currentProgram;(St===void 0||St.isReady())&&X.delete(It)}),X.size===0){j(C);return}setTimeout(gt,10)}we.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let nh=null;function ag(C){nh&&nh(C)}function Gd(){cs.stop()}function Wd(){cs.start()}let cs=new Fp;cs.setAnimationLoop(ag),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(C){nh=C,ot.setAnimationLoop(C),C===null?cs.stop():cs.start()},ot.addEventListener("sessionstart",Gd),ot.addEventListener("sessionend",Wd),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(C,B);let $=ot.enabled===!0&&ot.isPresenting===!0,X=R!==null&&(V===null||$)&&R.begin(T,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,B,V),M=tt.get(C,_.length),M.init(B),M.state.textureUnits=Xt.getTextureUnits(),_.push(M),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ce.setFromArrayCamera(B):Ot.setFromProjectionMatrix(he,Dn,B.reversedDepth),He=this.localClippingEnabled,ne=et.init(this.clippingPlanes,He),S=mt.get(C,m.length),S.init(),m.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&ih(It,B,-1/0,T.sortObjects)}ih(C,B,0,T.sortObjects),S.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&S.sort(ut,Ct),Rn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Rn&&Rt.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),ne===!0&&et.beginShadows();let j=M.state.shadowsArray;if(ft.render(j,C,B),ne===!0&&et.endShadows(),(X&&R.hasRenderPass())===!1){let It=S.opaque,xt=S.transmissive;if(M.setupLights(),B.isArrayCamera){let St=B.cameras;if(xt.length>0)for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){let ie=St[Ut];qd(It,xt,C,ie)}Rn&&Rt.render(C);for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){let ie=St[Ut];Xd(S,C,ie,ie.viewport)}}else xt.length>0&&qd(It,xt,C,B),Rn&&Rt.render(C),Xd(S,C,B)}V!==null&&N===0&&(Xt.updateMultisampleRenderTarget(V),Xt.updateRenderTargetMipmap(V)),X&&R.end(T),C.isScene===!0&&C.onAfterRender(T,C,B),_t.resetDefaultState(),U=-1,G=null,_.pop(),_.length>0?(M=_[_.length-1],Xt.setTextureUnits(M.state.textureUnits),ne===!0&&et.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,D!==null&&D.renderEnd()};function ih(C,B,$,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let It=B.isArrayCamera?ce:Ot;if(!C.frustumCulled||C.intersectsFrustum(It)){X&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(he);let xt=st.update(C),St=C.material;St.visible&&S.push(C,xt,St,$,Ye.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let It=B.isArrayCamera?ce:Ot;if(!C.frustumCulled||C.intersectsFrustum(It)){let xt=st.update(C),St=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ye.copy(xt.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(he)),Array.isArray(St)){let Ut=xt.groups;for(let Ht=0,ie=Ut.length;Ht<ie;Ht++){let Dt=Ut[Ht],Qt=St[Dt.materialIndex];Qt&&Qt.visible&&S.push(C,xt,Qt,$,Ye.z,Dt,B)}}else St.visible&&S.push(C,xt,St,$,Ye.z,null,B)}}}let gt=C.children;for(let It=0,xt=gt.length;It<xt;It++)ih(gt[It],B,$,X)}function Xd(C,B,$,X){let{opaque:j,transmissive:gt,transparent:It}=C;M.setupLightsView($),ne===!0&&et.setGlobalState(T.clippingPlanes,$),X&&pt.viewport(K.copy(X)),j.length>0&&Jo(j,B,$),gt.length>0&&Jo(gt,B,$),It.length>0&&Jo(It,B,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function qd(C,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Dt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new wn(1,1,{generateMipmaps:!0,type:Dt?Qn:_n,minFilter:Ms,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let gt=M.state.transmissionRenderTarget[X.id],It=X.viewport||K;gt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),St=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(gt),T.getClearColor(Y),at=T.getClearAlpha(),at<1&&T.setClearColor(16777215,.5),T.clear(),Rn&&Rt.render($);let Ht=T.toneMapping;T.toneMapping=pi;let ie=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),ne===!0&&et.setGlobalState(T.clippingPlanes,X),Jo(C,$,X),Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Qt=0,Re=B.length;Qt<Re;Qt++){let ye=B[Qt],{object:ge,geometry:Ke,material:Pt,group:hn}=ye;if(Pt.side===Un&&ge.layers.test(X.layers)){let ue=Pt.side;Pt.side=Ze,Pt.needsUpdate=!0,jd(ge,$,X,Ke,Pt,hn),Pt.side=ue,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt))}T.setRenderTarget(xt,St,Ut),T.setClearColor(Y,at),ie!==void 0&&(X.viewport=ie),T.toneMapping=Ht}function Jo(C,B,$){let X=B.isScene===!0?B.overrideMaterial:null;for(let j=0,gt=C.length;j<gt;j++){let It=C[j],{object:xt,geometry:St,group:Ut}=It,Ht=It.material;Ht.allowOverride===!0&&X!==null&&(Ht=X),xt.layers.test($.layers)&&jd(xt,B,$,St,Ht,Ut)}}function jd(C,B,$,X,j,gt){D!==null&&j.isNodeMaterial&&D.setObject(C,j),C.onBeforeRender(T,B,$,X,j,gt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(T,B,$,X,C,gt),j.transparent===!0&&j.side===Un&&j.forceSinglePass===!1?(j.side=Ze,j.needsUpdate=!0,T.renderBufferDirect($,B,X,j,C,gt),j.side=es,j.needsUpdate=!0,T.renderBufferDirect($,B,X,j,C,gt),j.side=Un):T.renderBufferDirect($,B,X,j,C,gt),C.onAfterRender(T,B,$,X,j,gt)}function Yd(C){let B=0;for(let $ of C)$.texture!==null&&B++;return B}function Ir(C,B,$){B.isScene!==!0&&(B=An);let X=kt.get(C),j=M.state.lights,gt=M.state.shadowsArray,It=j.state.version,xt=nt.getParameters(C,j.state,gt,B,$,M.state.lightProbeGridArray),St=nt.getProgramCacheKey(xt),Ut=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=L.get(C.envMap||X.environment,Ht),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",Yt),Ut=new Map,X.programs=Ut,X.programVariants=new Map);let ie=Ut.get(St);if(ie!==void 0){if(X.currentProgram===ie&&X.lightsStateVersion===It)return Zd(C,xt),ie}else xt.uniforms=nt.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,$,xt),C.onBeforeCompile(xt,T),ie=nt.acquireProgram(xt,St),Ut.set(St,ie),X.uniforms=xt.uniforms;let Dt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=et.uniform),Zd(C,xt),X.needsLights=ug(C),X.lightsStateVersion=It,X.needsLights&&(Dt.ambientLightColor.value=j.state.ambient,Dt.sunLights.value=j.state.sun,Dt.sunLightShadows.value=j.state.sunShadow,Dt.directionalLights.value=j.state.directional,Dt.directionalLightShadows.value=j.state.directionalShadow,Dt.spotLights.value=j.state.spot,Dt.spotLightShadows.value=j.state.spotShadow,Dt.rectAreaLights.value=j.state.rectArea,Dt.ltc_1.value=j.state.rectAreaLTC1,Dt.ltc_2.value=j.state.rectAreaLTC2,Dt.pointLights.value=j.state.point,Dt.pointLightShadows.value=j.state.pointShadow,Dt.hemisphereLights.value=j.state.hemi,Dt.sunShadowMatrix.value=j.state.sunShadowMatrix,Dt.sunShadowCascade.value=j.state.sunShadowCascade,Dt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Dt.spotLightMatrix.value=j.state.spotLightMatrix,Dt.spotLightMap.value=j.state.spotLightMap,Dt.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=Yd(M.state.lightProbeGridArray),X.currentProgram=ie,X.uniformsList=null,ie}function lg(C,B,$,X,j){let gt=kt.get(C),It=gt.currentProgram.id+","+X+","+j,xt=gt.programVariants.get(It);return xt===void 0?(xt=Ir(C,B,$),gt.programVariants.set(It,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=j),xt}function $d(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=ur.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Zd(C,B){let $=kt.get(C);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function cg(C,B,$,X,j){B.isScene!==!0&&(B=An),Xt.resetTextureUnits();let gt=B.fog,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,xt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:se.workingColorSpace,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ut=L.get(X.envMap||It,St),Ht=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ie=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,ye=pi;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ye=T.toneMapping);let ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ke=ge!==void 0?ge.length:0,Pt=kt.get(X),hn=M.state.lights;if(ne===!0&&(He===!0||C!==G)){let Ae=C===G&&X.id===U;et.setState(X,C,Ae)}let ue=!1,hs=!1;X.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==hn.state.version||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==Ut||X.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==et.numPlanes||Pt.numIntersection!==et.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==ie||Pt.morphTargets!==Dt||Pt.morphNormals!==Qt||Pt.morphColors!==Re||Pt.morphTargetsCount!==Ke||Pt.numLightProbeGrids!==Yd(M.state.lightProbeGridArray)?ue=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==ye)&&(hs=!0):(ue=!0,Pt.__version=X.version);let Qe=Pt.currentProgram;(ue===!0||hs===!0)&&(Qe=hs===!0?lg(X,B,j,xt,ye):Ir(X,B,j),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Qe,Pt));let Ko=!1,Gi=!1,us=!1,oe=Qe.getUniforms(),je=Pt.uniforms;if(pt.useProgram(Qe.program)&&(Ko=!0,Gi=!0,us=!0),X.id!==U&&(U=X.id,Gi=!0),Ko||G!==C){pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),oe.setValue(H,"projectionMatrix",C.projectionMatrix),oe.setValue(H,"viewMatrix",C.matrixWorldInverse);let Ge=oe.map.cameraPosition;Ge!==void 0&&Ge.setValue(H,Wn.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Gi=!0,us=!0)}if(Pt.needsLights&&(hn.state.sunShadowMap.length>0&&oe.setValue(H,"sunShadowMap",hn.state.sunShadowMap,Xt),hn.state.directionalShadowMap.length>0&&oe.setValue(H,"directionalShadowMap",hn.state.directionalShadowMap,Xt),hn.state.spotShadowMap.length>0&&oe.setValue(H,"spotShadowMap",hn.state.spotShadowMap,Xt),hn.state.pointShadowMap.length>0&&oe.setValue(H,"pointShadowMap",hn.state.pointShadowMap,Xt)),j.isSkinnedMesh){oe.setOptional(H,j,"bindMatrix"),oe.setOptional(H,j,"bindMatrixInverse");let Ae=j.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),oe.setValue(H,"boneTexture",Ae.boneTexture,Xt))}j.isBatchedMesh&&(oe.setOptional(H,j,"batchingTexture"),oe.setValue(H,"batchingTexture",j._matricesTexture,Xt),oe.setOptional(H,j,"batchingIdTexture"),oe.setValue(H,"batchingIdTexture",j._indirectTexture,Xt),oe.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&oe.setValue(H,"batchingColorTexture",j._colorsTexture,Xt));let qn=$.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&O.update(j,$,Qe),(Gi||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,oe.setValue(H,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(je.envMapIntensity.value=B.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=zA()),Gi){if(oe.setValue(H,"toneMappingExposure",T.toneMappingExposure),Pt.needsLights&&hg(je,us),gt&&X.fog===!0&&dt.refreshFogUniforms(je,gt),dt.refreshMaterialUniforms(je,X,J,q,M.state.transmissionRenderTarget[C.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ae=w,Ge=0;for(let ni of M.state.lightProbeGridArray)ni.texture!==null&&(Ae.textures[Ge]=ni.texture,Ae.min[Ge]=ni.boundingBox.min,Ae.max[Ge]=ni.boundingBox.max,Ae.resolution[Ge]=ni.resolution,Ae.intensity[Ge]=ni.intensity,Ge++);for(let ni in Ae)Ae[ni].length=Ge;je.probesSH.value=Ae.textures,je.probesMin.value=Ae.min,je.probesMax.value=Ae.max,je.probesResolution.value=Ae.resolution,je.probesIntensity.value=Ae.intensity}ur.upload(H,$d(Pt),je,Xt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ur.upload(H,$d(Pt),je,Xt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(H,"center",j.center),oe.setValue(H,"modelViewMatrix",j.modelViewMatrix),oe.setValue(H,"normalMatrix",j.normalMatrix),oe.setValue(H,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let Ae=X.uniformsGroups;for(let Ge=0,ni=Ae.length;Ge<ni;Ge++){let Kd=Ae[Ge];vt.update(Kd,Qe),vt.bind(Kd,Qe)}}return Qe}function hg(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function ug(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,B,$){let X=kt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=B,kt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let $=kt.get(C);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,$=0){V=C,F=B,N=$;let X=null,j=!1,gt=!1;if(C){let xt=kt.get(C);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(H.FRAMEBUFFER,xt.__webglFramebuffer),K.copy(C.viewport),it.copy(C.scissor),Tt=C.scissorTest,pt.viewport(K),pt.scissor(it),pt.setScissorTest(Tt),U=-1;return}else if(xt.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(xt.__hasExternalTextures)Xt.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ht=C.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&kt.has(Ht)&&(C.width!==Ht.image.width||C.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}let St=C.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Ut=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?X=Ut[B][$]:X=Ut[B],j=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?X=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ut)?X=Ut[$]:X=Ut,K.copy(C.viewport),it.copy(C.scissor),Tt=C.scissorTest}else K.copy(lt).multiplyScalar(J).round(),it.copy(Mt).multiplyScalar(J).round(),Tt=bt;if($!==0&&(X=I),pt.bindFramebuffer(H.FRAMEBUFFER,X)&&pt.drawBuffers(C,X),pt.viewport(K),pt.scissor(it),pt.setScissorTest(Tt),j){let xt=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,$)}else if(gt){let xt=B;for(let St=0;St<C.textures.length;St++){let Ut=kt.get(C.textures[St]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+St,Ut.__webglTexture,$,xt)}}else if(C!==null&&$!==0){let xt=kt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,$)}U=-1};function Jd(C){let B=kt.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=Se.textureFormatReadable(C.format),B.__typeReadable=Se.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,$,X,j,gt,It,xt=0){if(!(C&&C.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St){let Ut=pt.getBoundFramebuffer(H.READ_FRAMEBUFFER);pt.bindFramebuffer(H.READ_FRAMEBUFFER,St);try{let Ht=C.textures[xt],ie=Ht.format,Dt=Ht.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);let Qt=Jd(Ht);if(Qt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&$>=0&&$<=C.height-j&&H.readPixels(B,$,X,j,ct.convert(ie),ct.convert(Dt),gt)}finally{pt.bindFramebuffer(H.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,B,$,X,j,gt,It,xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St)if(B>=0&&B<=C.width-X&&$>=0&&$<=C.height-j){let Ut=pt.getBoundFramebuffer(H.READ_FRAMEBUFFER);pt.bindFramebuffer(H.READ_FRAMEBUFFER,St);let Ht=C.textures[xt],ie=Ht.format,Dt=Ht.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+xt);let Qt=Jd(Ht);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.bufferData(H.PIXEL_PACK_BUFFER,gt.byteLength,H.STREAM_READ),H.readPixels(B,$,X,j,ct.convert(ie),ct.convert(Dt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);let ye=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await cp(H,ye,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,gt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Re),H.deleteSync(ye),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,$=0){let X=Math.pow(2,-$),j=Math.floor(C.image.width*X),gt=Math.floor(C.image.height*X),It=B!==null?B.x:0,xt=B!==null?B.y:0;Xt.setTexture2D(C,0),pt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,It,xt,j,gt),pt.unbindTexture()},this.copyTextureToTexture=function(C,B,$=null,X=null,j=0,gt=0){let It,xt,St,Ut,Ht,ie,Dt,Qt,Re,ye=C.isCompressedTexture?C.mipmaps[gt]:C.image;if($!==null)It=$.max.x-$.min.x,xt=$.max.y-$.min.y,St=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,Ht=$.min.y,ie=$.isBox3?$.min.z:0;else{let oe=Math.pow(2,-j);It=Math.floor(C.width*oe),xt=Math.floor(C.height*oe),C.isDataArrayTexture?St=ye.depth:C.isData3DTexture?St=Math.floor(ye.depth*oe):St=1,Ut=0,Ht=0,ie=0}X!==null?(Dt=X.x,Qt=X.y,Re=X.z):(Dt=0,Qt=0,Re=0);let ge=ct.convert(B.format),Ke=ct.convert(B.type),Pt;B.isData3DTexture?(Xt.setTexture3D(B,0),Pt=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xt.setTexture2DArray(B,0),Pt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(B,0),Pt=H.TEXTURE_2D),pt.activeTexture(H.TEXTURE0),pt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),pt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pt.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let hn=pt.getParameter(H.UNPACK_ROW_LENGTH),ue=pt.getParameter(H.UNPACK_IMAGE_HEIGHT),hs=pt.getParameter(H.UNPACK_SKIP_PIXELS),Qe=pt.getParameter(H.UNPACK_SKIP_ROWS),Ko=pt.getParameter(H.UNPACK_SKIP_IMAGES);pt.pixelStorei(H.UNPACK_ROW_LENGTH,ye.width),pt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ye.height),pt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ut),pt.pixelStorei(H.UNPACK_SKIP_ROWS,Ht),pt.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);let Gi=C.isDataArrayTexture||C.isData3DTexture,us=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let oe=kt.get(C),je=kt.get(B),qn=kt.get(oe.__renderTarget),Ae=kt.get(je.__renderTarget);pt.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ge=0;Ge<St;Ge++)Gi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,j,ie+Ge),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,gt,Re+Ge)),H.blitFramebuffer(Ut,Ht,Ut+It,Ht+xt,Dt,Qt,Dt+It,Qt+xt,H.DEPTH_BUFFER_BIT,H.NEAREST);pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||kt.has(C)){let oe=kt.get(C),je=kt.get(B);pt.bindFramebuffer(H.READ_FRAMEBUFFER,k),pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let qn=0;qn<St;qn++)Gi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,oe.__webglTexture,j,ie+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,oe.__webglTexture,j),us?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,gt,Re+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,je.__webglTexture,gt),j!==0?H.blitFramebuffer(Ut,Ht,Ut+It,Ht+xt,Dt,Qt,Dt+It,Qt+xt,H.COLOR_BUFFER_BIT,H.NEAREST):us?H.copyTexSubImage3D(Pt,gt,Dt,Qt,Re+qn,Ut,Ht,It,xt):H.copyTexSubImage2D(Pt,gt,Dt,Qt,Ut,Ht,It,xt);pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else us?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Pt,gt,Dt,Qt,Re,It,xt,St,ge,Ke,ye.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,gt,Dt,Qt,Re,ye.width,ye.height,St,ge,ye.data):H.texSubImage3D(Pt,gt,Dt,Qt,Re,It,xt,St,ge,Ke,ye):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,gt,Dt,Qt,It,xt,ge,Ke,ye.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,gt,Dt,Qt,ye.width,ye.height,ge,ye.data):H.texSubImage2D(H.TEXTURE_2D,gt,Dt,Qt,It,xt,ge,Ke,ye);pt.pixelStorei(H.UNPACK_ROW_LENGTH,hn),pt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue),pt.pixelStorei(H.UNPACK_SKIP_PIXELS,hs),pt.pixelStorei(H.UNPACK_SKIP_ROWS,Qe),pt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ko),gt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){F=0,N=0,V=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var $l=class extends xs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Zi;t.deleteAttribute("uv");let e=new Ji({side:Ze}),i=new Ji,s=new so(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yr(t,i,6),a=new fn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ce(t,mr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ce(t,mr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ce(t,mr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Ce(t,mr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new Ce(t,mr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new Ce(t,mr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function mr(n){return new Qr({color:0,emissive:16777215,emissiveIntensity:n})}var bu=(n,t,e)=>Math.min(e,Math.max(t,n)),Zl=class{constructor(t){this.host=t;let e=this.renderer=new ql({antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.shadowMap.enabled=!0,e.shadowMap.type=_s,e.toneMapping=ao,e.toneMappingExposure=.84,t.append(e.domElement);let i=this.scene=new xs;i.environment=new dr(e).fromScene(new $l,.04).texture,i.environmentIntensity=.42;for(let[l,c,u,d]of[[-2.4,3.2,2.8,2.1],[3,1.6,2,.45],[1.5,2.5,-3,1.5]]){let h=new oo(16777215,d);h.position.set(l,c,u),h.target.position.set(0,1,0),d>2&&(h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-4e-4,h.shadow.normalBias=.012,h.shadow.radius=3,Object.assign(h.shadow.camera,{left:-1.2,right:1.2,top:1.3,bottom:-1.3,near:1,far:8})),i.add(h,h.target)}this.camera=new nn(28,1,.1,30),this.table=new Ii,i.add(this.table);let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(20,18,30,.42)"),o.addColorStop(1,"rgba(20,18,30,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);let a=new Ce(new ys(1.05,.8),new or({map:new Zr(s),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,-.024,.03),i.add(a),this.parts=new Map,this.H=1.75,this.angle=this.target=-.35,this.zoom=1,this.lift=0,this.pointers=new Map,this.listen(),new ResizeObserver(()=>this.resize()).observe(t),this.resize()}listen(){let t=this.renderer.domElement,e=this.pointers,i=()=>{let[s,r]=[...e.values()];return Math.hypot(s.x-r.x,s.y-r.y)};t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),this.spin(!1),e.set(s.pointerId,{x:s.clientX,y:s.clientY}),e.size===2&&(this.pinch=i()/this.zoom)}),t.addEventListener("pointermove",s=>{let r=e.get(s.pointerId);if(!r)return;let o=s.clientX-r.x,a=s.clientY-r.y;r.x=s.clientX,r.y=s.clientY,e.size===1?(this.target+=o*.011,this.lift=bu(this.lift+a*.004,-1.15,1.15)):e.size===2&&(this.zoom=bu(i()/this.pinch,1,4)),this.draw()});for(let s of["pointerup","pointercancel"])t.addEventListener(s,r=>e.delete(r.pointerId));t.addEventListener("wheel",s=>{s.preventDefault(),this.zoom=bu(this.zoom*Math.exp(-s.deltaY*.0012),1,4),this.draw()},{passive:!1}),t.addEventListener("dblclick",()=>this.look())}resize(){let{clientWidth:t,clientHeight:e}=this.host;if(!t||!e)return this.spin(!1);this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.draw()}look(t){let[e,i,s]={shoes:[3.1,-1.12,-.75],bottom:[1.6,-.85,-.3],top:[1.75,.75,-.3],outer:[1.75,.75,-.3],dress:[1.2,.5,-.3],jewelry:[2.6,.95,-.2],head:[3.6,1.12,-.35],hat:[3.2,1.15,-.45],socks:[3.1,-1.12,-.75]}[t]??[1,0,-.35];this.zoom=e,this.lift=i,this.target+=Math.atan2(Math.sin(s-this.target),Math.cos(s-this.target)),this.draw()}face(t){this.spin(!1),this.zoom=1,this.lift=0,this.target+=Math.atan2(Math.sin(t-this.target),Math.cos(t-this.target)),this.draw()}spin(t){t!==!!this.isSpinning&&(this.isSpinning=t,this.onSpin?.(t),this.draw())}draw(){this.frame||(this.frame=requestAnimationFrame(()=>this.tick()))}tick(){this.frame=0,this.isSpinning&&(this.target+=.016);let t=this.target-this.angle;this.angle+=t*.22,this.render(),(this.isSpinning&&this.host.clientWidth||Math.abs(t)>.002)&&this.draw()}render(){this.table.rotation.y=this.angle;let t=this.H*.47+this.lift*this.H*.5*(1-1/this.zoom),e=Math.tan(14*Math.PI/180),i=Math.max(this.H*.585/e,.56/(e*this.camera.aspect));this.camera.position.set(0,t+.14/this.zoom,i/this.zoom),this.camera.lookAt(0,t,0),this.renderer.render(this.scene,this.camera)}snap(t,e){let i=this.renderer,{angle:s,zoom:r,lift:o}=this,a=i.getPixelRatio(),l=document.createElement("canvas"),c=l.getContext("2d");l.width=t,l.height=e;let u=c.createRadialGradient(t/2,e*.3,0,t/2,e*.3,e*.8);return u.addColorStop(0,"#dedad4"),u.addColorStop(1,"#c9c4bd"),c.fillStyle=u,c.fillRect(0,0,t,e),i.setPixelRatio(1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),Object.assign(this,{angle:-.35,zoom:1,lift:0}),this.render(),c.drawImage(i.domElement,0,0,t,e),Object.assign(this,{angle:s,zoom:r,lift:o}),i.setPixelRatio(a),this.resize(),l}show(t,e){this.H=e;for(let i of this.parts.values())i.removeFromParent(),i.geometry.dispose();this.parts.clear();for(let[i,{mesh:s,material:r}]of Object.entries(t)){if(!s.indices.length)continue;let o=new di;if(o.setAttribute("position",new sn(s.positions,3)),o.setAttribute("normal",new sn(s.normals,3)),o.setAttribute("uv",new sn(s.uvs,2)),o.setIndex(new sn(s.indices,1)),r.userData.isFaceted){let l=o.toNonIndexed();l.computeVertexNormals(),o.dispose(),o=l}let a=new Ce(o,r);a.castShadow=a.receiveShadow=!0,this.table.add(a),this.parts.set(i,a)}this.draw()}};function gr(n,{isData:t=!1,repeats:e=!1}={}){let i=new $e(n);return i.needsUpdate=!0,i.anisotropy=4,t||(i.colorSpace=un),e&&(i.wrapS=i.wrapT=er),i}function on({color:n="#ffffff",map:t,bump:e,roughness:i=.9,isMetal:s=!1,isFaceted:r=!1}){let o=new Ji({color:n,map:t??null,normalMap:e??null,roughness:i,metalness:s?1:0,side:Un,envMapIntensity:1});return s&&(o.envMapIntensity=2.6),o.userData.isFaceted=r,o}var Ie={tshirt:["T-shirt","top",1,.6],cropTop:["Crop top","top",.8,.6],tank:["Tank top","top",.4,0],polo:["Polo","top",2,.6],shirt:["Button-up shirt","top",2.5,1.2],sweater:["Sweater","top",2,2.2],hoodie:["Hoodie","top",.7,2.2],jacket:["Jacket","outer",1.5,2.2],blazer:["Blazer","outer",3,1.5],coat:["Coat","outer",2.5,3],dress:["Dress","dress",2.2,.6],jeans:["Jeans","bottom",1.3,1.5],trousers:["Pants, open leg","bottom",2.6,1.2],joggers:["Joggers, cuffed","bottom",.3,1.2],leggings:["Leggings","bottom",.4,1.2],shorts:["Shorts","bottom",.7,0],skirt:["Skirt","bottom",2,.6],shoes:["Shoes","shoes",1,1.2],cap:["Cap","hat",.7,1],beanie:["Beanie","hat",.8,2.2],socks:["Socks","socks",1.5,1],underwear:["Underwear","underwear",1.5,1]},qe={sneakers:["Sneakers","Sneakers",1,1.2],boots:["Boots","Boots",1.8,2.2],dressShoes:["Dress shoes","Dress shoes",3,1.2],heels:["Heels","Heels",2.6,.6],sandals:["Sandals or slides","Slides",.8,0]},Mo={"graphic tee":["tshirt",.9],"plain t-shirt":["tshirt",1.1],"sports jersey":["tshirt",.5,"sport"],"athletic training shirt":["tshirt",.3,"sport"],"athletic tank top":["tank",.4,"sport"],"silk camisole":["tank",1.8],"sports bra top":["cropTop",.3,"sport"],"cropped t-shirt":["cropTop",1],"corset top":["cropTop",1.9],"dress shirt":["shirt",2.6],"silk blouse":["shirt",2.6],"plaid flannel shirt":["shirt",1.4],"denim shirt":["shirt",1.5],"short sleeve camp collar shirt":["shirt",1.5],"knit sweater":["sweater",2],"crewneck sweatshirt":["sweater",.9],"turtleneck sweater":["sweater",2.3],cardigan:["sweater",2],"denim jacket":["jacket",1.2],"leather jacket":["jacket",1.7],"puffer jacket":["jacket",1.1],"track jacket":["jacket",.5,"sport"],"zip-up hoodie jacket":["jacket",.6,"sport"],windbreaker:["jacket",.7,"sport"],"bomber jacket":["jacket",1.4],"varsity jacket":["jacket",1],"fleece jacket":["jacket",.9],"puffer vest":["jacket",1.1],"wool overcoat":["coat",2.7],"trench coat":["coat",2.6],parka:["coat",1.3],"evening dress":["dress",2.9],"casual summer dress":["dress",1.6],"t-shirt dress":["dress",1.2],"ripped jeans":["jeans",.9],"blue jeans":["jeans",1.3],"black jeans":["jeans",1.6],"tailored dress pants":["trousers",2.6],chinos:["trousers",2.2],"cargo pants":["trousers",.9],"wide leg trousers":["trousers",2.4],"leather pants":["trousers",1.8],"basketball shorts":["shorts",.3,"sport"],"denim shorts":["shorts",.8],"chino shorts":["shorts",1.2],"pencil skirt":["skirt",2.6],"denim skirt":["skirt",1.3],"pleated mini skirt":["skirt",1.6],"long satin skirt":["skirt",2.3],"running shoe":["sneakers",.4,"sport"],"basketball shoe":["sneakers",.8],"plain leather sneaker":["sneakers",1.5],"canvas sneaker":["sneakers",1.1],"chunky sneaker":["sneakers",.9],"work boot":["boots",1.2],"chelsea boot":["boots",2.2],"combat boot":["boots",1.3],"fur snow boot":["boots",.8],"knee high leather boot":["boots",2.1],loafer:["dressShoes",2.4],"oxford dress shoe":["dressShoes",3.1],"stiletto heel":["heels",2.8],"block heel sandal":["heels",2.2],"rubber slide sandal":["sandals",.3],"leather sandal":["sandals",1.2]},yi={chainRope:["Rope chain","neck"],chainCuban:["Cuban chain","neck"],chainThin:["Thin chain","neck"],chainTennis:["Diamond chain","neck"],chainPendant:["Chain with pendant","neck"],braceletCuban:["Cuban bracelet","wrist"],braceletBangle:["Bangles","wrist"],braceletTennis:["Diamond bracelet","wrist"],watch:["Watch","watch"],earDiamond:["Diamond studs","ears"],earBall:["Ball studs","ears"],earHoop:["Hoops","ears"],sunglasses:["Sunglasses","eyes"],bag:["Bag","bag"],belt:["Belt","waist"],scarf:["Scarf","scarf"],other:["Something else","other"]},Kl={top:"Tops",bottom:"Bottoms",dress:"Dresses",outer:"Jackets",shoes:"Shoes",hat:"Hats",jewelry:"Jewelry and bags",socks:"Socks",underwear:"Underwear"},Cu={skinny:["Skinny","Tight"],slim:["Slim","Fitted"],regular:["Regular","Regular"],relaxed:["Loose","Loose"],baggy:["Baggy","Oversized"]},bo={solid:"Plain",striped:"Striped",checked:"Checked",graphic:"Print",patterned:"Patterned"},Ql={"#e6b554":"Gold","#cccfd4":"Silver","#e09e8a":"Rose gold","#1f1f21":"Black"},[Zp,Tu,Jp,Kp]=Object.keys(Ql),VA=[["black",[27,27,29]],["white",[242,239,233]],["grey",[128,130,134]],["navy",[38,50,78]],["blue",[80,118,165]],["brown",[107,74,51]],["tan",[201,153,90]],["beige",[217,199,163]],["olive",[91,98,64]],["burgundy",[115,42,55]],["red",[200,50,47]],["pink",[230,167,173]],["yellow",[226,185,59]],["green",[47,107,79]],["purple",[92,63,134]],["orange",[220,110,50]]],Jl=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Je(n){let t=Jl(n),{h:e,s:i,l:s}=ke(n),r=o=>i<.1&&!["black","white","grey","beige"].includes(o)?!1:o==="grey"?i<.14:o==="black"?s<.15||i<.14&&s<.24:o==="navy"?i>=.14&&e>195&&e<270:!0;return VA.filter(([o])=>r(o)).map(([o,a])=>[Math.hypot(...a.map((l,c)=>l-t[c])),o]).sort((o,a)=>o[0]-a[0])[0][1]}function ke(n){let[t,e,i]=Jl(n).map(c=>c/255),s=Math.max(t,e,i),r=Math.min(t,e,i),o=s-r,a=(s+r)/2;return o<1e-4?{h:0,s:0,l:a}:{h:((s===t?(e-i)/o:s===e?(i-t)/o+2:(t-e)/o+4)*60+360)%360,s:Math.min(o/(1-Math.abs(2*a-1)),1),l:a}}function tc(n,t){let e=Jl(n).map(l=>l/255),i=Jl(t).map(l=>l/255),s=(e[0]+i[0])/2,[r,o,a]=e.map((l,c)=>(l-i[c])**2);return Math.sqrt((2+s)*r+4*o+(3-s)*a)/3}var GA=n=>" "+n.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(" ")+" ",En=(n,t)=>{let e=GA(n);return t.find(([,i])=>i.some(s=>e.includes(` ${s} `)))?.[0]},Qp=[["dressShoes",["dress shoes","dress shoe","loafers","loafer","oxfords","moccasins"]],["shirt",["dress shirt","button up","button down","flannel","blouse"]],["cropTop",["crop top","cropped top","cropped tee"]],["tank",["tank top","tank","camisole"]],["leggings",["leggings","legging","tights"]],["joggers",["joggers","jogger","jogging pants","jogging bottoms","sweatpants","sweatpant","sweat pants","sweat pant","sweats","track pants","track pant","fleece pants","fleece pant"]],["shorts",["shorts","jorts"]],["skirt",["skirt","miniskirt"]],["hoodie",["hoodie","hoody","hooded sweatshirt"]],["blazer",["blazer","sport coat","suit jacket"]],["jacket",["jacket","windbreaker","bomber","puffer","vest"]],["coat",["coat","overcoat","parka","trench"]],["jeans",["jeans","jean","denim"]],["trousers",["trousers","trouser","pants","pant","chinos","slacks","cargos","khakis"]],["sneakers",["sneakers","sneaker","trainers","running shoes","jordans"]],["boots",["boots","boot"]],["sandals",["sandals","sandal","slides","slippers","slipper","flip flops","flip flop"]],["heels",["heels","heel","stilettos","pumps"]],["dress",["dress","gown","sundress"]],["sweater",["sweater","sweatshirt","crewneck","cardigan","pullover","jumper"]],["polo",["polo"]],["tshirt",["t shirt","tshirt","tee","t shirts","jersey"]],["shirt",["shirt"]],["beanie",["beanie"]],["cap",["cap","hat","snapback"]],["socks",["socks","sock"]],["underwear",["underwear","boxers","briefs","bra"]],["watch",["watch","wristwatch"]],["sunglasses",["sunglasses"]],["bag",["bag","purse","handbag","backpack","tote"]],["bracelet",["bracelet","bracelets","bangle","bangles"]],["earrings",["earrings","earring","studs","hoops"]],["necklace",["necklace","chain","chains","pendant","choker","cuban link"]],["belt",["belt","belts"]],["scarf",["scarf","scarves","bandana","shawl"]],["other",["gloves","necktie","tie"]],["blazer",["suit"]],["boots",["timberland","timberlands","timbs","uggs","ugg"]],["sneakers",["shoes","shoe","jordan","air force","air max","dunk","dunks","yeezy","converse","vans","high tops","high top"]]],jp=[["skinny",["skinny","skin tight","bodycon","compression","muscle fit"]],["baggy",["baggy","oversized","oversize","wide leg","wide fit","boxy"]],["relaxed",["relaxed","loose"]],["slim",["slim","fitted"]],["regular",["regular","straight","classic fit","standard fit"]],["slim",["tapered"]]],WA=["wide leg","straight leg","open hem","open bottom","open leg","straight","flared","flare","bootcut","baggy leg"],XA=["cuffed","tapered","tech fleece"],Yp=[["checked",["plaid","flannel","tartan","checked","checkered","gingham","buffalo","lumberjack"]],["striped",["striped","stripes","stripe","pinstripe"]],["graphic",["graphic","logo","printed","print"]],["patterned",["floral","camo","paisley","leopard","patterned","tie dye"]]],qA=[[Jp,["rose gold","pink gold"]],[Tu,["white gold","silver","platinum","steel","stainless","chrome"]],[Zp,["gold","golden"]],[Kp,["black"]]],wu={necklace:[["chainPendant",["pendant","cross","charm","medallion","locket","jesus piece"]],["chainCuban",["cuban","curb","miami","franco","figaro"]],["chainRope",["rope","twisted"]],["chainTennis",["tennis","diamond","diamonds","iced","iced out","cz","moissanite"]],["chainThin",["thin","box","snake","herringbone","dainty","choker"]]],bracelet:[["braceletCuban",["cuban","curb","link","chain","rope","figaro"]],["braceletTennis",["tennis","diamond","diamonds","iced","iced out","cz","moissanite"]],["braceletBangle",["bangle","bangles","cuff"]]],earrings:[["earHoop",["hoop","hoops","huggie","huggies"]],["earDiamond",["diamond","diamonds","cz","moissanite","crystal"]],["earBall",["ball","pearl","pearls","studs"]]]},Eu={necklace:"chainRope",bracelet:"braceletCuban",earrings:"earDiamond",sneakers:"reebok",boots:"timb6",dressShoes:"wingtip",heels:"pump",sandals:"slide"},jA=[["aj4",["jordan 4","jordan 4s","jordan iv"]],["aj5",["jordan 5","jordan 5s","jordan v"]],["aj1",["jordan 1","jordan 1s","jordan","jordans","dunk high"]],["stormbuck",["chukka","chukkas"]],["colton",["desert boot","desert boots"]],["bow",["bailey bow"]],["mini",["ugg mini","mini ugg","classic mini","classic short","ultra mini"]],["bailey",["bailey"]],["jena",["combat","combat boot","combat boots"]],["nellie",["nellie"]],["timb6",["timberland","timberlands","timbs","6 inch"]],["ugg",["ugg","uggs"]],["riding",["riding","knee high"]],["bootie",["ankle boot","ankle boots","bootie","booties"]],["superstar",["superstar","superstars"]],["samba",["samba","sambas","gazelle"]],["topten",["high top","high tops","chuck","chucks","chuck taylor","chuck taylors"]],["striper",["air force","air force 1","mcqueen","stan smith","vans","dunk","dunks"]],["boost",["running","boost","yeezy","air max"]],["tassel",["tassel"]],["boat",["boat shoe","boat shoes","top sider","sperry"]],["flats",["ballet flat","ballet flats","ballerina","flats"]],["flipflop",["flip flop","flip flops"]],["clog",["clog","clogs","crocs","croc"]],["block",["block heel"]],["loafer",["loafer","loafers","moccasins"]],["wingtip",["wingtip","wingtips","brogue","brogues"]],["oxford",["oxford","oxfords","derby"]]],Ru=n=>Eu[n];function Fn(n,t=1){let e=En(n,Qp),i={},s=(r,o)=>{o&&(i[r]=o)};if(!e)return s("fit",En(n,jp)),s("pattern",En(n,Yp)),i;if(qe[e])return{kind:"shoes",type:e,shoe:En(n,jA)??Eu[e]};if(!Ie[e])return i.jewel=wu[e]?En(n,wu[e])??Eu[e]:e,(wu[e]||e==="watch")&&s("color",En(n,qA)),i;if(i.kind=e,s("fit",En(n,jp)),s("pattern",En(n,Yp)),e==="joggers"||e==="trousers"){let r=En(n,[["trousers",WA],["joggers",XA]]);r&&(i.kind=r)}return["top","outer","dress"].includes(Ie[e][1])&&e!=="cropTop"&&(En(n,[[1,["cropped","crop"]]])&&(i.length=t<.95?t:.65),En(n,[[1,["longline"]]])&&(i.length=Math.max(t,1.2))),i}var tm=n=>En(n,[[!0,[...Qp.find(([t])=>t==="joggers")[1],"fleece","sweat","jogging","lounge"]],[!1,["chinos","chino","slacks","dress pants","suit pants","khakis","trousers","trouser"]]]),em=n=>!!En(n,[[1,["plaid","flannel","tartan","buffalo","lumberjack"]]]);function nm(n){let{h:t,s:e,l:i}=ke(n);return i<.16?Kp:e<.18?Tu:t>=20&&t<=75||t<20&&e>.65?Zp:t<20||t>340?Jp:Tu}var YA=["MADE","FABRIQU","HECHO","COTTON","POLY","ELAST","WOOL","NYLON","VISCOSE","RAYON","LINEN","WASH","DRY","IRON","BLEACH","TUMBLE","WARM","COLD","SIZE","STYLE","MACHINE","ONLY","EXCLUSIVE","SHELL","LINING","SLIM","REGULAR","RELAXED","FIT"];function Su(n){let t=n.match(/^(?:SIZE[\s:]*)?(XXS|XS|S|M|L|XL|XXL|XXXL|[2-6]XL)$/);return t?t[1]:(t=n.match(/\bW\s?(\d{2})\s?[/X]?\s?L\s?(\d{2})\b/)??n.match(/\b([2-5]\d)\s?X\s?([23]\d)\b/),t?`W${t[1]} L${t[2]}`:(t=n.match(/\b(US|UK|EU|EUR)\s?(\d{1,2}(?:\.5)?)\b/),t?`${t[1]} ${t[2]}`:""))}var $A=["Levi's","Nike","Jordan","Adidas","Puma","Reebok","New Balance","Champion","Carhartt","Dickies","Wrangler","G-Star RAW","Calvin Klein","Tommy Hilfiger","Ralph Lauren","Polo Ralph Lauren","Gap","Old Navy","H&M","Zara","Uniqlo","Hollister","Abercrombie & Fitch","American Eagle","Forever 21","Shein","Fashion Nova","The North Face","Under Armour","Lululemon","Fruit of the Loom","Hanes","Gildan","Columbia","Patagonia","Guess","Lacoste","Timberland","UGG","Converse","Vans","True Religion","Essentials","Supreme","Stussy","Express","Banana Republic","J.Crew","Michael Kors","Coach","Gucci","Prada","Victoria's Secret","PINK","Skims","Gymshark"],$p=n=>n.toLowerCase().replace(/[^a-z0-9]/g,"");function ZA(n){let t=(e,i)=>{if(e===i)return!0;if(Math.min(e.length,i.length)<4||Math.abs(e.length-i.length)>1)return!1;let s=0;for(;s<e.length&&e[s]===i[s];)s++;let r=0;for(;r<Math.min(e.length,i.length)-s&&e.at(-1-r)===i.at(-1-r);)r++;return Math.max(e.length,i.length)-s-r<=1};return $A.find(e=>t($p(e),$p(n)))}function im(n,t){let e=n.split(/\n/).map(c=>c.trim()).filter(Boolean),i=e.map(c=>c.toUpperCase()),s="",r="";i.forEach((c,u)=>{s||=Su(c)||(c==="SIZE"?Su(i[u+1]??""):"");let d=c.match(/\b(?:STYLE|ART|ARTICLE|MODEL|ITEM)\b[\s.:#]*(?:NO|NUMBER)?[\s.:#]*([A-Z0-9][A-Z0-9-]{3,})/);!r&&d&&/\d/.test(d[1])&&(r=d[1])});for(let c of i)!r&&!/\b(RN|CA|WPL)\b/.test(c)&&(r=c.match(/\b(?:[A-Z]{1,4}\d{3,}(?:-[A-Z0-9]{2,})?|\d{3,6}-\d{3,4})\b/)?.[0]??"");let o=e.map((c,u)=>u).filter(c=>l(e[c],c)).sort((c,u)=>(t?.[u]??0)-(t?.[c]??0)),a=e.map(ZA).find(Boolean)??e[o[0]]??"";function l(c,u){return i[u].replace(/[^A-Z]/g,"").length>=2&&!/\d/.test(c)&&c.length<=24&&!Su(i[u])&&!YA.some(d=>i[u].includes(d))}return{brand:a,size:s,style:r}}var sm=Uint8Array.from(atob("AAdgAAAf8AAAf/wAAf//AAH//4AD//+AA///wAP//8AD///AA///wAP//8AH///AB///wAf//8AH///AB///4Af//+AH///gB///4Af//+AH///gB///4Af//+AH///gB///4Af//+AH///gB///4Af//+AD///AAf//AAD//gAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAf/4AAH/+AAB//gAAf/4AAH/+AAB//gAAf/4AAH/+AAB//gAAf/4AAP/+AAD//gAA//4AAP5+AAD+fwAA/n8AAP5/AAD+fwAA/n8AAP5/AAD+fwAA/n8AAP5/AAD+fwAA/n8AAHw+AAAAAAAAAAAAAAfgAAAP+AAAP/4AAP//AAP//8AH///gB///8A////AP///4D///+B////gf///4H////B////w////8P////D////w////+f////n////5////+f////n////9///////////////97///fAAAAHAAAAAAAAAAAAB/4AAAf+AAAH/gAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA+/AAAPvwAAD/8AAA+fAAAPnwAAD58AAA+fAAAPnwAAD58AAA+fAAAPnwAAD58AAA+eAAAAwAAAAfAAAAP4AAAH/AAAB/4AAA/+AAAP/gAAD/wAAA/+AAAf/4AAf//AAP//4AD//+AB///wAf//8AH///AB///4A///+AP///gD///8B////Af///wH///8B////gf///4P///+D////g////4P///+B////gf//+4CAAAMAA//AAAP/wAAH/+AAB//gAAf/4AAP/+AAD//gAA//4AAP/+AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAf7/AAH+/wAB/v8AAf7/AAH+fwAB/n8AAf5/gAH+f4AB/n+AAfx/gAH8f4AB/H+AAfx/gAH8P4AA/D8AAB/wAAAf+AAAf/wAAf/+AAP//4AH///AB///wA///8AP///gD///4A///+AP///gH///8B////Af///wH///8B////A////4P///+D////g////4P///+D////w////8f////H////x////8f////H////5////+ff+HPhgAADgABCAAAB/4AAA//AAB//+AA///wAf//+AH///gD///8B////gf///4P////D////x////+/////3////4////8D///8Af//+AB//+AAf//gAH//4AB//+AAf//gAH//4AB//+AAf//gAH//4AB//+AAf//gAH//4AB//+AAf//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8P/gf///4H///+B////gf///4H///+B////w////8P////D////w////8f////n////5////+f////n///////////////x/+f/gABnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gAAAf+AAA//4AAf//AAP//4AD///AA///wAP//8AH///AB///wAf//8AH///AB///wAf//+AH///gB///4Af//+AH///gB///4Af//+AP///gD///4A///+AP///gD///4A///+AP///gD///4A///+AHgAHgBwAB4AcAAeAAAAAAAB54AAB//gAB//+AA///wAf//+AH///wD///8A////AP///4H///+B////gf///4H////D////w////8P////D////5////+f////n////5////+f////v////////////////v//9/7///f8///z/P//88B///AAAAAAAAAIAAABCAAAAQgAAAMYAAADnAAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAA/wAAAP8AAAD/AAAAAAAAAAAAAAB+AAAB/4AAB//gAB//+AA///wA////Af///4P////H////7/////f////j////w////8H///+Af//+AH///gA///wAP//8AD///AA///wAP//+AH///gB///4Af//+AH///gB///4Af//+AH///gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//gAP//8AD///AA///wAf//+AH///gD///8A////AP///wH///+B////gf///4P////D////w////8f////n////5////+/////v////9/////D///+AD//4AAB3AAAAAAAAAAAAAAAAAAAAAAAAA/+AAAP/wAAD/8AAA//AAAP/wAAH/8AAB//AAAf/4AAH/+AAB//gAAf/4AAH/+AAB//gAAf/4AAH/+AAB+/gAAfv4AAH7+AAB+fgAAfn4AAH5+AAB+fgAAfn4AAH5+AAB+fgAAfn4AAH5+AAB+fgAAfn4AAH5+AAB+fgAAfH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEMAAAP/wAAP//AAP//8AP///wH////H//////////f////j////4////8H///+AH//4AB//+AAf//gAH//4AB//+AAAf4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAB/4AAAf/AAAH/wAAB/8AAA//AAAP/wAAD/8AAB//gAAf/8AAH//AAB//wAAf/4AAH/+AAD//gAA//8AAP//AAD//wAA//8AAf//AAH//4AB//+AA///gAP//8AD///AA///wAf//8AH///gB///4Af//+AD///gAAP/AAAMMAAAf/4AAf//AAP//4AD///AA///wAf//+AH///gB///4Af//+AP///gD///4A////AP///wD///8A////AP///wD///8B////Af///wH///8B////gf///4H///+B////gf///4H///+B////gf///4HwAB8B8AAPAeAADwAAAAAAAAAAAD//+AB///wAf//8AH///AD///4A///+AP///gD///8A////Af///wH///+B////gf///4P///+D////w////8P////D////x////+f////n////5////+f//////+/////v////5//j/8f8AA/HgAAAAAAAAAAAAA//4AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP//AAD//wAA//8AAP9/AAD+fwAA/n8AAP5/AAAP8AAAH/AAAB/4AAAf+AAAH/gAAB/4AAAf+AAAH/gAAB/4AAAf+AAAH/gAAB/4AAAf+AAAH/AAAB/wAAAe8AAAHvAAAB7wAAAe8AAAHvAAAB7wAAAe8AAAHvAAAB7wAAAe8AAAHvAAAB7wAAAe8AAADvAAAA7wAAAO4AAADGAAAAQgAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAfgAAAD4AAAB+AAAAfgAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAPgAAADwAAAA8AAAAPAAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAfgAAAH4AAAB+AAAAfgAAAH4AAAAAAgD///8A////AP///wD///+B////gf///4H///+D////w////8P////D////w////8f////n////5////+f////n////5////+f////n////5//////////////////3////5////+P////D////w//w/4H/gB+B8AABAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAP8AAAP/wAAP/+AAD//wAB//+AAf//gAP//8AD///AB///4Af//+AP///wD///8B////gf///4P////D////x9//++ff//nvj//x9wAAAOIAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAfwAAAP+AAAD/wAAA/8AAAf/AAAH/wAAB/8AAA//gAAf/8AAP//gAH//8AB///AA///4AP//+AD///wB///8Af///AH///4B///+A////gH///8B////AP///wD///8Af///gD///4A///+AH///gAAAD4AAAA+AAAADAB//+AA///wAP//8AH///gB///4Af//+AP///wD///8A////AP///wD///+B////gf///4H///+B////gf///4H///+B////gf///4H///+B////gf///4H///+B////gf///4H///+B//f/gf/n/4H/5/+B/+f/gf/n/4B/w/4AA/+AAAP/wAAH/8AAB//AAAf/4AAP/+AAD//gAA//4AAP/+AAD//gAA//8AAP//AAD+/wAA/v8AAP5/AAD+fwAA/H8AAPw/AAD8PwAA/D8AAPw/AAD4PwAA+B8AAPgfAAH4HwAB+B8AAfgfAAH4HwAB+A+AAfAPgAHwD4AA8AwAAAAAAAAH4AAAH/gAAP//AAP//+AH///wD///+B////wf///8P////D////5////+f////n////////////////////////////////////9/////f////n////4////8P////B////wf///4B///8Af///AD///AAB/wAAAAAAAABGAAAA5gAAAO8AAAHnAAAB54AAAcOAAAH/gAAD/4AAAf+AAAH/gAAB/4AAAf+AAAH/gAAB/4AAAf+AAAH/gAAB/4AAAf+AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAA//AAAP/wAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8PgAD///AB///4A////Af///4P////P////7/////f////h////wP///4B///8AP//8AD///AA///wAP//8AD///AA///wAP//8AD///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"),n=>n.charCodeAt(0)),rm=Array.from({length:sm.length/128},(n,t)=>Uint8Array.from({length:1024},(e,i)=>sm[t*128+(i>>3)]>>7-(i&7)&1));var Iu=["jeans","trousers","joggers","leggings","shorts"],Pu=["tshirt","cropTop","tank","polo","shirt","sweater","hoodie","jacket","blazer","coat"],ht=1024,So={tshirt:1.17,polo:1.2,tank:1.35,cropTop:.78,shirt:1.2,sweater:1.04,hoodie:1.2,jacket:1.07,blazer:1.25,coat:1.73},pn=(n,t,e)=>Math.min(e,Math.max(t,n)),an=n=>n.length?[...n].sort((t,e)=>t-e)[n.length>>1]:void 0;function ee(n,t){let e=document.createElement("canvas");return e.width=Math.max(1,Math.round(n)),e.height=Math.max(1,Math.round(t)),e}var Et=n=>n.getContext("2d",{willReadFrequently:!0});function de(n,t){let e=Math.min(1,t/Math.max(n.width,n.height)),i=ee(n.width*e,n.height*e),s=Et(i);return s.imageSmoothingQuality="high",s.drawImage(n,0,0,i.width,i.height),i}var On=n=>new Promise((t,e)=>n.toBlob(i=>i?t(i):e(new Error("The picture could not be saved")),"image/webp",.9));async function Pe(n,t=1024){try{return await om(n,t)}catch{return await new Promise(e=>setTimeout(e,300)),om(new Blob([await n.arrayBuffer()],{type:n.type}),t)}}async function om(n,t){let e=URL.createObjectURL(n),i=new Image;try{return i.src=e,await i.decode(),de(i,t)}finally{URL.revokeObjectURL(e)}}var Ss=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),lm=n=>"#"+n.map(t=>pn(Math.round(t),0,255).toString(16).padStart(2,"0")).join(""),Be=class n{constructor(t,e,i){this.w=t,this.h=e,this.on=i}static of(t){let e=Et(t).getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let s=0;s<i.length;s++)i[s]=e[s*4+3]>127?1:0;return new n(t.width,t.height,i)}runs(t){let e=[],i=-1;for(let s=0;s<=this.w;s++){let r=s<this.w&&this.on[t*this.w+s];r&&i<0&&(i=s),!r&&i>=0&&(e.push([i,s]),i=-1)}return e}wide(t,e){return this.runs(t).filter(i=>i[1]-i[0]>=this.w*e)}get legs(){let t=this.parting;return t>.12?t:void 0}get parting(){let{h:t}=this,e=a=>this.wide(a,.08).length>=2,i=[];for(let a=Math.floor(t*.7);a<t*.9;a++)e(a)&&i.push(a);if(i.length*2<t*.2||!i.length)return;let s=i[0],r=s,o=0;for(;s>0&&o<=Math.max(t*.04,1);)s--,e(s)?(r=s,o=0):o++;return r/t}get fit(){let{h:t,legs:e}=this;if(!e||e>.48)return;let i=0;for(let o=Math.floor(t*.1);o<t*.22;o++)for(let a of this.runs(o))i=Math.max(i,a[1]-a[0]);let s=[];for(let o=Math.floor(t*.6);o<t*.72;o++){let a=this.wide(o,.08);a.length===2&&s.push((a[0][1]-a[0][0]+a[1][1]-a[1][0])/2)}if(!i||s.length*2<=t*.12)return;let r=an(s)/i;return r<.3?"skinny":r<.345?"slim":r<.425?"regular":r<.465?"relaxed":"baggy"}get mirror(){let t=0,e=0;for(let i=0;i<this.h;i++)for(let s=0;s<this.w;s++){let r=this.on[i*this.w+s],o=this.on[i*this.w+this.w-1-s];r&&o&&t++,(r||o)&&e++}return t/Math.max(e,1)}get hem(){let t=[];for(let e=Math.floor(this.w*.45);e<=Math.min(this.w*.55,this.w-1);e++)for(let i=this.h-1;i>=0;i--)if(this.on[i*this.w+e]){t.push(i);break}return t.length?an(t)+1:this.h}get trunk(){return this.trunkFor()}trunkFor(t){let e=this.hem,i=e>this.h*.4?e:this.h,s=[],r=[];for(let h=Math.floor(i*.55);h<Math.max(i*.9,i*.55+1);h++){let f=this.runs(h),x=f.findIndex((p,g)=>g&&p[0]>this.w*.42&&f[g-1][1]<this.w*.58&&p[0]-f[g-1][1]<this.w*.08),y=x>0?[f[x-1][0],f[x][1]]:f.sort((p,g)=>g[1]-g[0]-p[1]+p[0])[0];y&&(s.push(y[0]),r.push(y[1]))}let o=an(s)??0,a=an(r)??this.w,l=[];if(i<this.h*.97&&!["hoodie","sweater","jacket"].includes(t))for(let h=Math.floor(i*1.02);h<Math.min(i*1.06,this.h);h++){let f=this.wide(h,.05);f.length===2&&l.push([f[0][1],f[1][0]])}let c=an(l.map(h=>h[0])),u=an(l.map(h=>h[1])),d=(u-c)*.12;return l.length>2&&u-c+2*d<(a-o)*.9&&u-c>this.w*.3&&c-d>o&&u+d<a?{left:c-d,right:u+d,hem:i}:{left:o,right:a,hem:i}}get isCuffed(){let t=(r,o)=>{let a=[];for(let l=Math.floor(this.h*r);l<this.h*o;l++){let c=this.wide(l,.06);c.length===2&&a.push((c[0][1]-c[0][0]+c[1][1]-c[1][0])/2)}return a.length*2<this.h*(o-r)?0:an(a)},e=t(.6,.72),i=t(.89,.95),s=t(.94,.96)/Math.max(t(.8,.86),t(.86,.91),1);return e>0&&i>0&&i/e<.8||s>0&&s<.895?!0:s>0&&s<.93?void 0:!1}box(t,e){let i=(s,r,o,a)=>{let l=a?r:o,c=new Uint8Array(s.length),u=new Int32Array(l+1);for(let d=0;d<(a?o:r);d++){let h=f=>a?d*r+f:f*r+d;for(let f=0;f<l;f++)u[f+1]=u[f]+s[h(f)];for(let f=0;f<l;f++){let x=u[Math.min(f+t+1,l)]-u[Math.max(f-t,0)];c[h(f)]=(e?x===2*t+1:x>0)?1:0}}return c};return new n(this.w,this.h,i(i(this.on,this.w,this.h,!0),this.w,this.h,!1))}get isTwo(){let t=0,e=0;for(let i=Math.floor(this.h*.68);i<this.h*.9;i++)e++,this.wide(i,.05).length===2&&t++;return t>e*.6}get area(){let t=0;for(let e of this.on)t+=e;return t}get thick(){let t=Math.max(Math.floor(Math.sqrt(this.area)*.2),2),e=this.box(t,!0).box(t,!1);return new n(this.w,this.h,e.on.map((i,s)=>i&this.on[s]))}get roughness(){let t=this.w+6,e=this.h+6,i=new Uint8Array(t*e);for(let l=0;l<this.h;l++)i.set(this.on.subarray(l*this.w,(l+1)*this.w),(l+3)*t+3);let s=new n(t,e,i),r=s.box(1,!0).box(1,!1).on,o=s.box(1,!1).box(1,!0).on,a=0;for(let l=0;l<i.length;l++)(i[l]?!r[l]:o[l])&&a++;return a/Math.max(s.area,1)}get upright(){let t=Math.max(this.w,this.h),e=(t-this.w)/2,i=(t-this.h)/2,s=t/32,r=Uint8Array.from({length:1024},(a,l)=>{let c=Math.floor((l%32+.5)*s-e),u=Math.floor((Math.floor(l/32)+.5)*s-i);return c>=0&&u>=0&&c<this.w&&u<this.h&&this.on[u*this.w+c]?1:0}),o=0;for(let a of rm){let l=0,c=0,u=0,d=0;for(let h=0;h<r.length;h++){let f=r[h^31];l+=r[h]&a[h],c+=r[h]|a[h],u+=f&a[h],d+=f|a[h]}o=Math.max(o,l/c,u/d)}return o}pieces(){let t=new Uint8Array(this.on.length),e=[],{w:i,h:s}=this;for(let r=0;r<t.length;r++){if(!this.on[r]||t[r])continue;let o=[r];t[r]=1;let a=i,l=0,c=s,u=0;for(let d=0;d<o.length;d++){let h=o[d],f=h%i,x=(h-f)/i;a=Math.min(a,f),l=Math.max(l,f+1),c=Math.min(c,x),u=Math.max(u,x+1);for(let[y,p]of[[f>0,h-1],[f<i-1,h+1],[x>0,h-i],[x<s-1,h+i]])y&&this.on[p]&&!t[p]&&(t[p]=1,o.push(p))}e.push({x:a,y:c,w:l-a,h:u-c,dots:o})}return e.sort((r,o)=>o.dots.length-r.dots.length)}};function kn(n){let t=Be.of(n),e=t.w,i=0,s=t.h,r=0;for(let a=0;a<t.h;a++)for(let l=0;l<t.w;l++)t.on[a*t.w+l]&&(e=Math.min(e,l),i=Math.max(i,l+1),s=Math.min(s,a),r=Math.max(r,a+1));if(i-e<12||r-s<12)return;let o=ee(i-e,r-s);return Et(o).drawImage(n,-e,-s),o.at={x:e/t.w,y:s/t.h,w:o.width/t.w,h:o.height/t.h},o}function Ts(n,t=90){let e=t*Math.PI/180,i=Math.abs(Math.sin(e)),s=Math.abs(Math.cos(e)),r=ee(n.width*s+n.height*i,n.width*i+n.height*s),o=Et(r);return o.imageSmoothingQuality="high",o.translate(r.width/2,r.height/2),o.rotate(e),o.drawImage(n,-n.width/2,-n.height/2),r}function Lu(n){let t=de(n,110),e=new Map,i=a=>{if(!e.has(a)){let l=kn(Ts(t,a));e.set(a,l?Be.of(l).upright:0)}return e.get(a)},s=a=>a.reduce((l,c)=>i(c)>i(l)?c:l,0),r=s(Array.from({length:24},(a,l)=>l*15-180)),o=s(Array.from({length:9},(a,l)=>r-12+l*3));return Math.abs(o)>5&&i(o)>i(0)+.06?o:0}function cm(n){let t=Be.of(de(n,400)),e=t.parting;if(e===void 0)return;let i=Math.round(e*t.h),s=t.h-i,r=[];for(let o=0;o<8;o++){let a=[];for(let l=Math.floor(i+s*(o+.2)/8.4);l<i+s*(o+1.2)/8.4&&l<t.h;l++){let c=t.wide(l,.06);c.length===2&&a.push((c[0][1]-c[0][0]+c[1][1]-c[1][0])/2)}r.push(a.length?an(a)/s:r.at(-1))}return r[0]&&r.every(o=>o>.06&&o<.4)?r.map((o,a)=>Math.round(an(r.slice(Math.max(a-1,0),a+2))*1e3)/1e3):void 0}function _i(n,t,e){let i=de(n,200),s=Be.of(i),r=Et(i).getImageData(0,0,i.width,i.height).data,o=[[],[],[]],a=[];for(let S=0;S<s.on.length;S++)if(r[S*4+3]>200){for(let M=0;M<3;M++)o[M].push(r[S*4+M]);a.push((r[S*4]+r[S*4+1]+r[S*4+2])/765)}let l=o.map(S=>an(S)??128),c=lm(l.map(S=>S*(e?1:hm(n)))),u=s.isTwo&&s.h>s.w*.9?s.legs??.4:void 0,d=a.reduce((S,M)=>S+M,0)/(a.length||1),h=Math.sqrt(a.reduce((S,M)=>S+(M-d)**2,0)/(a.length||1)),f=0;for(let S=0;S<o[0].length;S++){let M=[0,1,2].map(_=>o[_][S]-l[_]),m=(M[0]+M[1]+M[2])/3;Math.max(...M.map(_=>Math.abs(_-m)))>26&&f++}let x=f<o[0].length*.06&&(!!u||h<.17&&h<.3*d),y=s.trunk,p="tshirt",g=1;if(u)p=u>.56||u>.48&&s.h<s.w*1.12?"shorts":l[2]>l[0]+12?"jeans":s.isCuffed&&s.mirror>.86?"joggers":"trousers";else{let S=0;for(let _=Math.floor(y.hem*.65);_<y.hem*.85;_++)s.wide(_,.05).length>=3&&S++;S>y.hem*.1&&(p="sweater");let M=y.hem/Math.max(y.right-y.left,1)/So[p],m=(M-.3)/.7;g=Math.abs(m-1)<.15?1:pn(m,.65,1.2)}if(t&&t!==p&&(p=t,g=1,!u&&So[p])){let S=(y.hem/Math.max(y.right-y.left,1)/So[p]-.3)/.7;Math.abs(S-1)>=.15&&(g=pn(S,.65,1.2))}let b=s.trunkFor(p),v=(b.right-b.left)/s.w,w=[];return Math.max(n.width,n.height)<380&&w.push("It is too small or too far away."),s.mirror<.8&&w.push("It is folded, crooked or partly hidden."),Be.of(de(n,96)).roughness>.012&&w.push("Its edge is ragged. Fix the cut-out, or lay it on a plain floor."),{kind:p,color:c,length:Math.round(g*20)/20,fit:s.fit??"regular",isSolid:x,isCuffed:u&&!(s.isCuffed&&s.mirror<=.8)?s.isCuffed:void 0,reasons:w,core:pn(v,.4,.97)}}function ec(n){let t=de(n,64),e=Et(t).getImageData(0,0,t.width,t.height).data,i=new Map,s=0;for(let o=0;o<e.length;o+=4)if(e[o+3]>200){let a=(e[o]>>5)*64+(e[o+1]>>5)*8+(e[o+2]>>5),l=i.get(a)??[0,0,0,0];for(let c=0;c<3;c++)l[c]+=e[o+c];l[3]++,i.set(a,l),s++}let r=[];for(let o of[...i.values()].sort((a,l)=>l[3]-a[3])){let a=lm([0,1,2].map(c=>o[c]/o[3])),l=r.find(c=>tc(c.hex,a)<.2);l?l.n+=o[3]:r.push({hex:a,n:o[3]})}return r.sort((o,a)=>a.n-o.n).filter(o=>o.n>s/7).slice(0,3).map(o=>o.hex)}function nc(n){let t=de(n,96),e=Et(t).getImageData(0,0,t.width,t.height).data,i=new Float32Array(125);for(let r=0;r<e.length;r+=4){if(e[r+3]<200)continue;let o=[e[r]/63.75,e[r+1]/63.75,e[r+2]/63.75],a=o.map(l=>Math.min(Math.floor(l),3));for(let l=0;l<8;l++){let c=1,u=0;for(let d=0;d<3;d++){let h=l>>d&1,f=o[d]-a[d];c*=h?f:1-f,u=u*5+a[d]+h}i[u]+=c}}let s=i.reduce((r,o)=>r+o,0)||1;return Array.from(i,r=>Math.sqrt(r/s))}function hm(n){let t=de(n,64),e=Et(t).getImageData(0,0,t.width,t.height).data,i=[],s=0;for(let o=0;o<e.length;o+=4)e[o+3]>200&&(i.push((e[o]+e[o+1]+e[o+2])/765),s+=Math.max(e[o],e[o+1],e[o+2])-Math.min(e[o],e[o+1],e[o+2]));i.sort((o,a)=>o-a);let r=i[Math.floor(i.length*.95)]??1;return r>.7&&i[i.length>>1]>.52&&s/i.length<28?pn(.95/r,1,1.35):1}var JA={down:[0,.2,.33,.5,.65,.8,1],outer:[.93,.99,.99,.89,.79,.75,.71],inner:[0,0,.02,.03,.04,.06,.09],crotch:.3},KA={down:[0,.2,.35,.5,.65,1],outer:[.81,.9,.94,.98,1,.97],inner:[0,0,0,.01,.02,.03],crotch:.58};function wo(n,t,e){if(n<=t[0])return e[0];for(let i=1;i<t.length;i++)if(n<=t[i]){let s=t[i]-t[i-1];return s<=0?e[i]:e[i-1]+(e[i]-e[i-1])*(n-t[i-1])/s}return e[e.length-1]}function QA(n,t){let e=[[],[],[],[]];for(let r=0;r<n.h;r++){let o=n.runs(r).filter(h=>h[1]-h[0]>n.w*.04);if(!o.length){[0,n.w/2,n.w/2,n.w-1].forEach((h,f)=>e[f].push(e[f].at(-1)??h));continue}let a=o[0][0],l=o.at(-1)[1],c=(a+l)/2,u=c,d=0;if(r>=t*n.h)for(let h=1;h<o.length;h++)o[h][0]-o[h-1][1]>d&&(d=o[h][0]-o[h-1][1],c=o[h-1][1],u=o[h][0]);[a,c,u,l].forEach((h,f)=>e[f].push(h))}let i=Math.max(Math.floor(n.h/50),1),s=Math.max(Math.floor(n.h/80),1);return e.map(r=>{let o=r.map((a,l)=>an(r.slice(Math.max(l-i,0),l+i+1)));return o.map((a,l)=>{let c=o.slice(Math.max(l-s,0),l+s+1);return c.reduce((u,d)=>u+d,0)/c.length})})}function Du(n,t,e=""){if(!["tshirt","cropTop","tank","polo","shirt","sweater"].includes(t))return;let i={none:{tshirt:"tank",cropTop:"tank"},short:{shirt:"polo",sweater:"tshirt",tank:"tshirt"},long:{tshirt:"sweater",cropTop:"sweater",polo:"shirt"}},s=/long.?sleeve|\bl\/s\b/i.test(e)?"long":/short.?sleeve|\bs\/s\b/i.test(e)?"short":/sleeveless/i.test(e)?"none":"";if(s)return i[s][t];let r=Be.of(de(n,200)),{left:o,right:a,hem:l}=r.trunk,c=a-o;if(r.mirror<.8||r.h<r.w*.6)return;let u=0,d=0,h=1/0;for(let x=0;x<r.h;x++){let y=r.runs(x);y.length&&(x>l*.12&&x<l*.5&&(u=Math.max(u,y.at(-1)[1]-y[0][0])),x>l*.15&&x<l*.35&&(h=Math.min(h,y.at(-1)[1]-y[0][0])),y[0][0]<o-c*.06&&y.at(-1)[1]>a+c*.06&&(d=x/l))}let f=u>c*1.08?d<.62?"short":d>.75?"long":"":h<c*.97?"none":"";return i[f]?.[t]}function um(n,t,e,i){let s=Uint8Array.from({length:t*e},(r,o)=>n[o*4+3]<250?1:0);for(let r=0;r<s.length;r++){let o=r%t;[-i,0,i].some(a=>[-i,0,i].some(l=>o+a>=0&&o+a<t&&s[r+a+l*t]))&&(n[r*4+3]=0)}}function dm(n){let t=Et(n);t.globalCompositeOperation="destination-over";let e=n;for(let i=n.width/2;i>=2;i/=2){let s=ee(i,i);Et(s).drawImage(e,0,0,i,i),e=s;for(let r=0;r<3;r++)t.drawImage(s,0,0,n.width,n.height)}t.globalCompositeOperation="source-over"}function fm(n,t=900){let e=ee(t,t),i=Et(e),s=de(n,t);i.drawImage(s,0,0);let r=i.getImageData(0,0,t,t);um(r.data,t,t,5);for(let l=3;l<r.data.length;l+=4)r.data[l]=r.data[l]<250?0:255;let o=new Int16Array(t).fill(-1),a=new Int16Array(t).fill(-1);for(let l=0;l<t;l++)for(let c=0;c<t;c++)r.data[(l*t+c)*4+3]&&(o[c]<0&&(o[c]=l),a[c]=l);return i.putImageData(r,0,0),dm(e),{data:i.getImageData(0,0,t,t).data,S:t,k:s.width/n.width,tops:o,ends:a}}function pm(n,t){let e=de(n,1024),i=e.width,s=e.height,r=Et(e).getImageData(0,0,i,s).data,o=Be.of(e),a=ee(ht,ht),l=Et(a),c=l.createImageData(ht,ht),u=t.isClean?1:hm(e);um(r,i,s,2);let d=(h,f,x)=>{for(let y=0;y<ht;y++){let p=(f*i+pn(Math.floor(x((y+.5)/ht*2-1)),0,i-1))*4;if(r[p+3]<=200)continue;let g=(h*ht+y)*4;for(let b=0;b<3;b++)c.data[g+b]=r[p+b]*u;c.data[g+3]=255}};if(Iu.includes(t.kind)){let h=t.kind==="shorts"?KA:JA,f=h.crotch,x=o.parting??f,y=QA(o,x),p=i*.025;for(let g=0;g<ht;g++){let b=(g+.5)/ht,v=b<f?b/f*x:x+(b-f)/(1-f)*(1-x),w=Math.min(Math.floor(v*s),s-1),S=wo(b,h.down,h.outer)*.96,M=wo(b,h.down,h.inner)*.96,[m,_,R,T]=y.map(D=>D[w]),P=R>_+1?p:0;d(g,w,D=>D<0?wo(D,[-S,-M],[m+p,_-P]):wo(D,[M,S],[R+P,T-p]))}}else if(Pu.includes(t.kind)){let{left:h,right:f,hem:x}=o.trunkFor(t.kind),y=t.kind==="tank"?.96:t.core,p=So[t.kind]*(.3+.7*t.length),g=pn(x/Math.max(f-h,1)/p,.75,1.4);for(let b=0;b<ht;b++){let v=Math.floor(b*x/ht),w=Math.floor(b*s/ht),S=M=>{let m=M/y;return(h+f)/2+m*(g-(g-1)*m*m)*(f-h)/2};d(b,v,M=>Math.abs(M)<y?S(M):-1);for(let M=0;M<ht;M++){let m=(M+.5)/ht*2-1,_=(b*ht+M)*4;if(Math.abs(m)<y)continue;let R=(w*i+pn(Math.floor(wo(m,[-1,-y,y,1],[0,h,f,i-1])),0,i-1))*4;c.data[_+3]=r[R+3]>200?255:0;for(let T=0;T<3;T++)c.data[_+T]=r[R+T]*u}}}else for(let h=0;h<ht;h++)d(h,Math.floor(h*s/ht),f=>(f+1)/2*i);return l.putImageData(c,0,0),dm(a),a}function tM(n,t,[e,i,s],r){let o=new Uint8ClampedArray(n),a=(l,c,u)=>{let d=u-c,h=((l-c)%(2*d)+2*d)%(2*d);return c+(h<d?h:2*d-h)};for(let l=0;l<t;l++)for(let c=0;c<t;c++){let u=(c+.5)/t*2-1;if(Math.abs(u)>=r)continue;let d=a((u-e*r)/s,-r,r),h=a(((l+.5)/t-.45-i)/s+.45,0,1),f=(Math.min(Math.floor(h*t),t-1)*t+Math.min(Math.floor((d+1)/2*t),t-1))*4,x=(l*t+c)*4;for(let y=0;y<4;y++)o[x+y]=n[f+y]}return o}function eM(n,t,e){let i=[0,1,2].map(a=>{let l=[];for(let c=8;c<t*.92;c+=7)for(let u=-.85;u<.85;u+=.05)l.push(n[(c*t+Math.floor((u*e+1)/2*t))*4+a]);return an(l)}),s=[],r=0;for(let a=Math.floor(t*.1);a<t*.92;a+=2)for(let l=0;l<t;l+=2){let c=((l+.5)/t*2-1)/e;if(Math.abs(c)>.88)continue;r++;let u=(a*t+l)*4;Math.max(...i.map((d,h)=>Math.abs(n[u+h]-d)))>50&&s.push(c)}if(s.length<r*.008||s.length>r*.6)return 0;s.sort((a,l)=>a-l);let o=(s[Math.floor(s.length*.03)]+s[Math.floor(s.length*.97)])/2;return Math.abs(o)<.4?o:0}var mm=n=>Pu.includes(n.kind)&&n.kind!=="tank"?n.core:1,gm=async n=>{let t=await Pe(n.back);return{front:pm(t,{...n,core:_i(t).core}),share:mm({...n,core:_i(t).core})}},xm=(n,t,e,i)=>(i?e.backPrintAt:e.printAt)??(i&&!_m(e)&&!Iu.includes(e.kind)?[-eM(Et(n).getImageData(0,0,ht,ht).data,ht,t),0,1]:[0,0,1]);async function Nu(n,t){if(!t)return n.printAt??[0,0,1];let{front:e,share:i}=await gm(n);return xm(e,i,n,!0)}function am(n,t,e){if(Math.abs(e[0])<.01&&!e[1]&&e[2]===1)return n;let i=Et(n),s=i.getImageData(0,0,ht,ht);return s.data.set(tM(s.data,ht,e,t)),i.putImageData(s,0,0),n}function nM(n){let t=de(n,120),e=0,i=-1/0;for(let c=-40;c<=40;c+=4){let u=Be.of(Ts(t,c)).thick,[d]=u.pieces();if(!d)continue;let h=d.dots.length/(d.w*d.h)-.004*Math.abs(c);h>i&&(i=h,e=c)}let s=e?Ts(n,e):n,r=de(s,200),[o]=Be.of(r).thick.pieces();if(!o)return;let a=s.width/r.width,l=ee(o.w*a,o.h*a);return Et(l).drawImage(s,-o.x*a,-o.y*a),l}function iM(n,t){let e=nM(n);if(!e)return;let i=ee(256,e.height*256/e.width),s=Et(i);s.imageSmoothingQuality="high",s.drawImage(e,0,0,i.width,i.height);let{width:r,height:o}=i,a=s.getImageData(0,0,r,o).data,l=new Be(r,o,new Uint8Array(r*o)),c=new Float32Array(r*o);for(let I=0;I<c.length;I++)l.on[I]=a[I*4+3]>230?1:0,c[I]=(a[I*4]+a[I*4+1]+a[I*4+2])/765;let u=l.box(3,!0).on,d=[];for(let I=0;I<u.length;I++)u[I]&&d.push(I);if(d.length<1e3)return;let h=[0,1,2].map(I=>an(d.map(k=>a[k*4+I]))/255),f=(h[0]+h[1]+h[2])/3,x=(I,k,z)=>{let F=r+1,N=new Float64Array(F*(o+1)),V=new Int32Array(F*(o+1)),U=new Float32Array(r*o),G=new Float32Array(r*o);for(let q=0;q<o;q++)for(let J=0,ut=0,Ct=0;J<r;J++){let lt=q*r+J;l.on[lt]&&(ut+=c[lt],Ct++),N[(q+1)*F+J+1]=N[q*F+J+1]+ut,V[(q+1)*F+J+1]=V[q*F+J+1]+Ct}let K=0;for(let q of d){let J=q%r,ut=(q-J)/r,Ct=Math.max(ut-I,0)*F,lt=Math.min(ut+I+1,o)*F,Mt=Math.max(J-I,0),bt=Math.min(J+I+1,r);G[q]=(N[lt+bt]-N[Ct+bt]-N[lt+Mt]+N[Ct+Mt])/(V[lt+bt]-V[Ct+bt]-V[lt+Mt]+V[Ct+Mt]),U[q]=c[q]-G[q],K+=U[q]**2}K=Math.max(K/d.length,1e-9);let it=(q,J)=>{let ut=Array.from({length:z+2},(Mt,bt)=>{let Ot=0,ce=0;for(let ne of d){let He=ne%r+q*bt,he=Math.floor(ne/r)+J*bt;He<r&&he<o&&u[he*r+He]&&(Ot+=U[ne]*U[he*r+He],ce++)}return ce>300?Ot/ce/K:0}),Ct={strength:0,lag:0},lt=ut[0];for(let Mt=1;Mt<=z;Mt++)Mt>=k&&ut[Mt]>=ut[Mt-1]&&ut[Mt]>=ut[Mt+1]&&ut[Mt]-lt>Ct.strength&&(Ct={strength:ut[Mt]-lt,lag:Mt}),lt=Math.min(lt,ut[Mt]);return Ct},Tt=d.map(q=>U[q]).sort((q,J)=>q-J),Y=Tt[Tt.length>>2],at=Tt[Tt.length*3>>2],yt=q=>{let J=[0,0,0],ut=0;for(let Mt of d)if(q(U[Mt])){ut++;for(let bt=0;bt<3;bt++)J[bt]+=a[Mt*4+bt]/255-G[Mt]}let Ct=J.map(Mt=>Mt/(ut||1)),lt=(Ct[0]+Ct[1]+Ct[2])/3;return Ct.map(Mt=>pn(Mt+f+.3*lt,0,1)*255)};return{across:it(1,0),down:it(0,1),dark:yt(q=>q<=Y),light:yt(q=>q>=at)}},y=x(4,3,13),p=x(16,9,60),g=t.pattern==="striped",b=I=>Math.max(I.across.strength,I.down.strength),v=g?b(y)>b(p)?y:p:em(t.name??"")||Math.min(p.across.strength,p.down.strength)>Math.min(y.across.strength,y.down.strength)?p:y,w=v.across.strength>v.down.strength,S=Math.max((w?v.across:v.down).lag,4);v===y&&!g&&Math.min(y.across.strength,y.down.strength)<=.12&&(S=10);let M=I=>Array.from({length:ht},(k,z)=>pn(.5+Math.sin(I((z+.5)/ht)/S*2*Math.PI)*Math.max(S/6,1),0,1)),m=(So[t.kind]??1.2)*(.3+.7*t.length),_=M(I=>(I*2-1)/pn(t.core,.1,.97)*128),R=M(I=>I*256*m),T=ee(ht,ht),P=Et(T),D=P.createImageData(ht,ht);for(let I=0,k=0;I<ht;I++)for(let z=0;z<ht;z++,k+=4){let F=g?w?_[z]:R[I]:(_[z]+R[I])/2;for(let N=0;N<3;N++)D.data[k+N]=v.dark[N]+(v.light[N]-v.dark[N])*F;D.data[k+3]=255}return P.putImageData(D,0,0),T}function ym(n,t,e){let i=n.getContext("2d"),{kind:s}=t,r=t.core,o=S=>(1+S*r)/2*ht,a=S=>(1+S)/2*ht,l=S=>S*ht,[c,u,d]=Ss(t.color),h=c+u+d<150,f=S=>h?`rgba(255,255,255,${S*.42})`:`rgba(0,0,0,${S})`,x=S=>`rgba(255,255,255,${h?S*.4:S})`;i.lineCap="round",i.lineJoin="round";let y=(S,M=3.2,m=.34,_=f(m))=>{i.setLineDash([]),i.strokeStyle=_,i.lineWidth=M,i.beginPath(),S.forEach((R,T)=>T?i.lineTo(...R):i.moveTo(...R)),i.stroke()},p=(S,M=.2)=>{i.setLineDash([5,5]),i.strokeStyle=f(M),i.lineWidth=1.5,i.beginPath(),S.forEach((m,_)=>_?i.lineTo(...m):i.moveTo(...m)),i.stroke(),i.setLineDash([])},g=(S,M,m,_)=>{i.fillStyle=_,i.beginPath(),i.arc(S,M,m,0,7),i.fill()},b=(S,M,m,_)=>{i.fillStyle=x(.06),i.fillRect(S,M,m-S,_-M),y([[S,M],[m,M],[m,_],[S,_],[S,M]],3)},v=s==="shirt",w=[-1,1];if((v||s==="polo")&&!e){let S=v?1:.34,M=.052;for(let m of w)y([[o(m*M),l(.07)],[o(m*M),l(S)]],m<0?2.6:3.4,m<0?.22:.36),p([[o(m*M)-m*7,l(.07)],[o(m*M)-m*7,l(S)]]);v||y([[o(-M),l(S)],[o(M),l(S)]]);for(let m=.13;m<S-.03;m+=v?.128:.09){g(o(0),l(m)+2,10.5,"rgba(0,0,0,.3)"),g(o(0),l(m),9,"#e9e6df");for(let _ of w)for(let R of w)g(o(0)+_*2.6,l(m)+R*2.6,1.3,"rgba(0,0,0,.5)")}if(v){let m=[[.25,.265],[.25,.371],[.375,.385],[.5,.371],[.5,.265],[.25,.265]].map(([_,R])=>[o(_),l(R)]);y(m,2.6),y([[o(.25),l(.281)],[o(.5),l(.281)]],2.4)}}if(v&&e&&(y([[o(-1),l(.17)],[o(1),l(.17)]]),p([[o(-1),l(.177)],[o(1),l(.177)]])),["jacket","coat","blazer"].includes(s)&&!e){y([[o(0),l(.05)],[o(0),l(1)]],5,.45);for(let S of w)y([[o(S*.45),l(.62)],[o(S*.72),l(.76)]],4,.35);if(s!=="jacket")for(let S of[.42,.55,.68])g(o(-.07),l(S)+2,10,"rgba(0,0,0,.3)"),g(o(-.07),l(S),8.5,h?"#4a4a4c":"#3a332c")}if(s==="hoodie"&&!e){y([[o(-.42),l(.97)],[o(-.42),l(.78)],[o(-.24),l(.62)],[o(.24),l(.62)],[o(.42),l(.78)],[o(.42),l(.97)]],3.4);for(let S of w)y([[o(S*.09),l(.1)],[o(S*.1),l(.32)]],6,0,x(.75))}if(["hoodie","sweater"].includes(s)&&y([[o(-1),l(.93)],[o(1),l(.93)]],3,.25),["shirt","polo","tshirt","cropTop"].includes(s)&&p([[o(-1),l(.975)],[o(1),l(.975)]]),["jeans","trousers","shorts","joggers"].includes(s)){let S=s==="joggers",M=s==="shorts"?.6:.3;if(y([[a(-1),l(.052)],[a(1),l(.052)]],3.4),S)for(let m=-.98;m<1;m+=.045)y([[a(m),l(.006)],[a(m),l(.046)]],2,.16);else{p([[a(-1),l(.044)],[a(1),l(.044)]]);for(let m of[-.8,-.36,.36,.8])b(a(m)-7,l(.002),a(m)+7,l(.06))}if(e){for(let m of w){let[_,R]=[a(m*.26),a(m*.7)].sort((D,I)=>D-I),T=l(.105),P=l(.105+M*.52);y([[_,T],[_+4,P-14],[(_+R)/2,P],[R-4,P-14],[R,T],[_,T]],3)}y([[a(-.9),l(.1)],[a(0),l(.125)],[a(.9),l(.1)]],2.6,.24)}else{if(S)for(let m of w)y([[a(m*.03),l(.03)],[a(m*.05),l(.1)],[a(m*.06),l(.17)]],5,0,x(.8));else y([[a(0),l(.052)],[a(0),l(M*.92)]],3.2),p([[a(.11),l(.055)],[a(.11),l(M*.55)],[a(.085),l(M*.68)],[a(.02),l(M*.78)]],.28),g(a(.015),l(.028)+1.5,11,"rgba(0,0,0,.35)"),g(a(.015),l(.028),9.5,s==="jeans"?"#c9b08a":"#8d8a84");for(let m of w)y((s==="jeans"?[[.56,0],[.64,.22],[.76,.36],[.95,.42]]:[[.6,0],[.88,.55]]).map(([_,R])=>[a(m*_),l(.055+M*R)]),3.8,.4)}if(t.isCargo)for(let m of w){let[_,R]=[a(m*.5),a(m*.97)].sort((I,k)=>I-k),[T,P]=s==="shorts"?[l(.52),l(.82)]:[l(.4),l(.575)],D=T+(P-T)*.3;b(_,T,R,P),b(_-5,T-4,R+5,D);for(let I of[_+(R-_)*.16,R-(R-_)*.16])g(I,D-16,5,f(.4))}S||p([[a(-1),l(.976)],[a(1),l(.976)]])}}function sM(n,t,e,i,s){let r=s.map(([l,c])=>{let u=0,d=0;for(let h=c;h<c+i;h+=2)for(let f=l;f<l+i;f+=2)u+=n[h*e+f],d+=t[h*e+f];return{at:[l,c],far:u,fine:d}}),o=Math.min(...r.map(l=>l.far)),a=r.filter(l=>l.far<=o+i*i/4*.02).sort((l,c)=>l.fine-c.fine);return a[a.length>>1].at}function rM(n,t){let e=ee(ht,ht),i=Et(e),s=192,r=Et(n).getImageData(0,0,ht,ht).data,o=Et(ee(ht,ht)),a=n;for(let R=ht/2;R>=64;R/=2){let T=ee(R,R);Et(T).drawImage(a,0,0,R,R),a=T}o.imageSmoothingQuality="high",o.drawImage(a,0,0,ht,ht);let l=o.getImageData(0,0,ht,ht).data,c=Ss(t.color),u=new Uint8Array(ht*ht),d=new Float32Array(ht*ht);for(let R=0;R<u.length;R++){let T=0,P=0;for(let D=0;D<3;D++)T=Math.max(T,Math.abs(r[R*4+D]-c[D])),P+=Math.abs(r[R*4+D]-l[R*4+D]);u[R]=T>45?1:0,d[R]=P}let h=Iu.includes(t.kind),f=[];for(let R of h?[-.62,-.5,.31,.43]:[-.45,-.3,-.19,0,.15].map(T=>T*t.core/.6))for(let T=.12;T<.72;T+=.06)f.push([pn(Math.round((1+R)/2*ht),0,ht-s),Math.round(T*ht)]);let[x,y]=sM(u,d,ht,s,f),p=i.createImageData(ht,ht),g=h||!Pu.includes(t.kind)||t.kind==="tank"?1:t.core,b=R=>{let T=[[],[],[]];for(let D=40;D<ht*.8;D+=6)for(let I=g+.04;I<.97;I+=.02){let k=(D*ht+Math.floor((1+R*I)/2*ht))*4;for(let z=0;z<3;z++)T[z].push(r[k+z])}let P=T.map(an);return P[0]!==void 0&&Math.max(...P.map((D,I)=>Math.abs(D-c[I])))>60?P:c},v=g<.93?b(-1):c,w=g<.93?b(1):c,S=[];for(let R=0;R<s;R+=3)for(let T=0;T<s;T+=3)S.push(d[(y+R)*ht+x+T]/3);let M=pn(an(S)*1.6,1,28),m=(R,T)=>{let P=0,D=0;for(let I=0;I<3;I++)P+=Math.abs(l[R+I]-T[I]),D+=Math.abs(l[R+I]-c[I]);return P<D?T:c},_=R=>{let T=R%(2*s);return T<s?T:2*s-1-T};for(let R=0;R<ht;R++)for(let T=0;T<ht;T++){let P=(R*ht+T)*4,D=((y+_(R))*ht+x+_(T))*4,I=(T+.5)/ht*2-1,k=I<-g?v:I>g?w:I<-g*.5&&v!==c?m(P,v):I>g*.5&&w!==c?m(P,w):c;for(let z=0;z<3;z++)p.data[P+z]=k[z]+pn(r[D+z]-l[D+z],-M,M);p.data[P+3]=255}return i.putImageData(p,0,0),t.kind==="jeans"&&ym(e,t,!0),e}var _m=n=>!n.isFrontOnly&&n.pattern!=="solid";async function vm(n){let t=ee(ht*2,ht),e=t.getContext("2d");if(e.fillStyle=n.color,e.fillRect(0,0,ht*2,ht),n.photo&&!n.isPlain){let i=await Pe(n.photo),s=n.isRedrawn&&iM(i,n)||am(pm(i,n),mm(n),n.printAt??[0,0,1]);if(e.drawImage(s,0,0),n.back){let r=await gm(n);e.drawImage(am(r.front,r.share,xm(r.front,r.share,n,!0)),ht,0)}else e.drawImage(_m(n)?s:rM(s,n),ht,0);n.isSolid&&!n.isClean&&(e.globalAlpha=.6,e.fillStyle=n.color,e.fillRect(0,0,ht*2,ht),e.globalAlpha=1)}else for(let i of[!1,!0]){let s=ee(ht,ht),r=s.getContext("2d");r.fillStyle=n.color,r.fillRect(0,0,ht,ht),ym(s,n,i),e.drawImage(s,i?ht:0,0)}return t}function Uu(n){let t=de(n,128),e=Et(t).getImageData(0,0,t.width,t.height).data,i=0,s=0;for(let r=0;r<e.length;r+=4)if(e[r+3]>128){i++;let o=Math.max(e[r],e[r+1],e[r+2]),a=Math.min(e[r],e[r+1],e[r+2]);o>60&&(o-a)/o>.4&&s++}return s<i*.15}function Fu(n,t,e,i){let s=ee(n.width,n.height),r=Et(s);if(r.drawImage(n,0,0),!e)return s;let o=r.getImageData(0,0,s.width,s.height),a=Ss(t).map(h=>h/255),l=Ss(e).map(h=>h/255),c=h=>.3*h[0]+.59*h[1]+.11*h[2]+.02,u=c(a),d=a.map(h=>(h+.02)/u);for(let h=0;h<o.data.length;h+=4){let f=[o.data[h]/255,o.data[h+1]/255,o.data[h+2]/255],x=c(f),y=x/u,p=Math.hypot(...f.map((b,v)=>(b+.02)/x-d[v]))*Math.min(1,x*3)*.8+Math.abs(Math.log(y))*.55,g=pn((.75-p)/.3,0,1);if(i){let b=.3*f[0]+.59*f[1]+.11*f[2];for(let v=0;v<3;v++)o.data[h+v]=255*(f[v]=b+(f[v]-b)*.12)}if(g)for(let b=0;b<3;b++)o.data[h+b]=255*(f[b]*(1-g)+Math.min(l[b]*(.35+.65*y),1)*g)}return r.putImageData(o,0,0),s}function Am(n,t,e,i,s,r){let o=ee(ht,ht),a=Et(o),l=Et(ee(ht,ht)),c=Ss(e),u=Ss(i),d=Ss(r);a.drawImage(n,0,0,ht,ht),l.drawImage(t,0,0,ht,ht);let h=a.getImageData(0,0,ht,ht),f=l.getImageData(0,0,ht,ht).data;for(let x=0;x<h.data.length;x+=4){let y=f[x]/255,p=s?0:f[x+1]/255*.85;for(let g=0;g<3;g++){let b=Math.min(h.data[x+g]/127.5*(c[g]+(d[g]-c[g])*y),255);h.data[x+g]=b+(u[g]-b)*p}}return a.putImageData(h,0,0),o}function Mm(n,t=1,e){let[i]=n.pieces();if(!i||!e&&(i.y<2||i.y+i.h>n.h-2))return 0;let s=Array(i.w).fill(1/0),r=Array(i.w).fill(-1),o=i.w/(i.h*t);for(let u of i.dots){let d=u%n.w-i.x,h=Math.floor(u/n.w)-i.y;s[d]=Math.min(s[d],h),r[d]=Math.max(r[d],h)}let a=(u,d)=>i.h-an(s.slice(Math.floor(u*i.w),Math.floor(d*i.w))),l=a(.05,.35),c=a(.65,.95);return o<.95||o>3.6||Math.max(l,c)<Math.min(l,c)*1.12?0:r.filter(u=>(i.h-1-u)*t<i.w*.02).length/i.w}var oM=()=>new Promise((n,t)=>{let e=indexedDB.open("fitted",1);e.onupgradeneeded=()=>e.result.createObjectStore("all"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),Ou;async function Es(n,t){Ou??=oM().catch(s=>{throw Ou=void 0,s});let e=(await Ou).transaction("all",n),i=t(e.objectStore("all"));return new Promise((s,r)=>{e.oncomplete=()=>s(i?.result),e.onerror=e.onabort=()=>r(e.error??new Error("Saving failed"))})}var yr=n=>Es("readonly",t=>t.get(n)),ic=(n,t)=>Es("readwrite",e=>e.put(t,n)),To=["photo","back","source","backSource"];async function sc(n,t=async()=>null){let e={...n};for(let i of To)n[i]&&(e[i]=await n[i].arrayBuffer().then(s=>({type:n[i].type,bytes:s}),async s=>{let r=(await t())?.[i];if(r&&!(r instanceof Blob))return r;throw s}));return n.mine&&(e.mine=await sc(n.mine,async()=>(await t())?.mine)),e}async function wm(n,t=[],e=250){let i={...n};for(let s of To){let r=n[s];if(r){if(!(r instanceof Blob)){i[s]=new Blob([r.bytes],{type:r.type});continue}i[s]=null;for(let o=0;o<3&&!i[s];o++)try{i[s]=new Blob([await r.arrayBuffer()],{type:r.type})}catch(a){console.warn(a),await new Promise(l=>setTimeout(l,e))}i[s]||t.push(s)}}if(n.mine){let s=[];i.mine=await wm(n.mine,s,e),s.includes("photo")&&(i.mine=null),s.length&&t.push("mine")}return t.includes("photo")&&(i.mine?Object.assign(i,i.mine,{mine:null}):i.reasons=["Your phone lost its picture."]),i}var bm=Promise.resolve(),rc=n=>bm=bm.catch(()=>{}).then(n),oc=n=>rc(async()=>{let t=[];for(let e of n)t.push(await sc(e,()=>yr("g:"+e.id)));await Es("readwrite",e=>{for(let i of t)e.put(i,"g:"+i.id)})}),Sm=n=>rc(()=>Es("readwrite",t=>t.delete(n))),ac=()=>rc(async()=>{let n=await Es("readonly",e=>e.getAll(IDBKeyRange.bound("g:","g:\uFFFF"))),t=[];for(let e of n){let i=[],s=await wm(e,i);if(t.push(s),!i.length&&[e,e.mine].some(r=>r&&To.some(o=>r[o]instanceof Blob)))try{let r=await sc(s);await Es("readwrite",o=>o.put(r,"g:"+e.id))}catch(r){console.warn(r)}}return t.sort((e,i)=>e.added-i.added)}),aM=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>e(i.error),i.readAsDataURL(n)}),ku=n=>n?aM(n):null,Bu=async n=>typeof n=="string"&&/^data:image\/(webp|png|jpeg);base64,/.test(n)?(await fetch(n)).blob():null;async function Tm(){let n=await ac();return new Blob([JSON.stringify({fitted:1,state:await yr("state"),outfits:await yr("outfits")??[],garments:await Promise.all(n.map(async t=>({...t,source:null,backSource:null,sight:null,photo:await ku(t.photo),back:await ku(t.back),mine:t.mine?{...t.mine,source:null,sight:null,photo:await ku(t.mine.photo)}:null})))})],{type:"application/json"})}async function Em(n,t,e,i){let s;try{s=JSON.parse(await n.text())}catch{throw new Error("That is not a Fitted backup.")}if(s?.fitted!==1||!Array.isArray(s.garments))throw new Error("That is not a Fitted backup.");let r=await Promise.all(s.garments.map(async c=>t({...c,photo:await Bu(c.photo),back:await Bu(c.back),mine:c.mine&&typeof c.mine=="object"?{...c.mine,photo:await Bu(c.mine.photo)}:null}))),o=i(s.state),a=(Array.isArray(s.outfits)?s.outfits:[]).map(e),l=[];for(let c of r)l.push(await sc(c));await rc(()=>Es("readwrite",c=>{c.clear(),c.put(a,"outfits");for(let u of l)c.put(u,"g:"+u.id);c.put(o,"state")}))}var fc={everyday:{name:"Everyday casual",dressed:1.2,has:["tshirt","jeans","sneakers","boots","hoodie","jacket","cropTop","leggings","skirt","dress"],not:["blazer","dressShoes"]},out:{name:"Going out",dressed:1.8,has:["shirt","jeans","boots","polo","trousers","jacket","dress","skirt","heels","cropTop"],not:["joggers","leggings","hoodie","shorts","tank","sandals"]},street:{name:"Streetwear",dressed:.9,has:["hoodie","jeans","sneakers","boots","tshirt","joggers","jacket","beanie","cap","cropTop"],not:["blazer","dressShoes","heels","sandals","dress"]},work:{name:"Work casual",dressed:1.9,has:["polo","trousers","boots","shirt","sweater","jeans","sneakers","skirt","heels"],not:["tank","cropTop","joggers","leggings","shorts","hoodie","sandals","cap","beanie"]},business:{name:"Business casual",dressed:2.5,has:["shirt","trousers","dressShoes","polo","sweater","blazer","boots","skirt","dress","heels"],not:["tshirt","cropTop","tank","hoodie","jeans","joggers","leggings","shorts","sneakers","sandals","cap","beanie","jacket"]},dressy:{name:"Dressed up",dressed:2.9,has:["shirt","trousers","dressShoes","blazer","coat","dress","heels","skirt"],not:["tshirt","cropTop","tank","hoodie","jeans","joggers","leggings","shorts","sneakers","boots","sandals","cap","beanie","jacket"]},comfy:{name:"Relaxed comfy",dressed:.6,has:["hoodie","joggers","sneakers","sweater","tshirt","shorts","beanie","leggings"],not:["shirt","blazer","trousers","dressShoes","heels"]},gym:{name:"Gym",dressed:.5,has:["tshirt","shorts","sneakers","tank","joggers","leggings","cropTop"],not:["shirt","polo","sweater","jeans","trousers","skirt","dress","blazer","coat","dressShoes","heels","boots","sandals"]}},Lo=["work","business","dressy"],zu=(n,t)=>{let{not:e,dressed:i}=fc[t],s=(n.formal??i)-i;return e.includes(n.kind)||(Lo.includes(t)?s<-1||n.vibe==="sport":s>(i<.7?1.25:1.45)||t==="out"&&(s<-.95||n.vibe==="sport"))},Cs=Object.fromEntries(Object.entries(fc).map(([n,t])=>[n,t.name])),pc={hot:"Hot",mild:"Mild",cold:"Cold"},Im={hot:.4,mild:1.3,cold:2.3},cM=n=>qe[n]?"shoes":Ie[n]?.[1]??"jewelry",Pm=n=>qe[n]??Ie[n]??["","",1.5,1],Ro=n=>n.formal??Pm(n.kind)[2],Io=n=>Pm(n.kind)[3],Lm=n=>(qe[n]??Ie[n])[0].split(",")[0].toLowerCase(),lc=n=>n.fit==="relaxed"||n.fit==="baggy",Cm=n=>n.fit==="skinny"||n.fit==="slim",Eo=(n,t)=>n.reduce((e,i)=>e+t(i),0),Co=(n,t)=>n.length?Eo(n,t)/n.length:0,Dm=n=>qe[n]&&!["sandals","heels"].includes(n);function ei(n){let{h:t,s:e,l:i}=ke(n);return i<.13||i>.9||e<.17||t>=25&&t<=50&&e<.45&&i>.55||t>=205&&t<=245&&i<.42&&e<.75}var hc=["navy brown","burgundy brown","burgundy pink","brown blue"];function Rm(n,t){let e=ke(n.color),i=ke(t.color),s=Math.abs(e.l-i.l),r=ei(n.color),o=ei(t.color),a;if(r&&o)a=s>.25?.88:s<.07?.76:.66;else if(r||o)a=s>.15?.9:.72;else{let d=Math.abs(e.h-i.h),h=Math.min(d,360-d);a=h<25?s>.12?.82:.6:h<55?.62:h<140?.35:h<165?.5:.68,e.s>.7&&i.s>.7&&h>25&&(a-=.15)}let l=[Je(n.color),Je(t.color)];!(r&&o)&&(hc.includes(l.join(" "))||hc.includes(l.reverse().join(" ")))&&(a=Math.max(a,.9));let c=n.pattern??"solid",u=t.pattern??"solid";return c!=="solid"&&u!=="solid"&&(a-=c===u?.35:.22),Math.max(a,0)}var Po=["top","bottom","dress","outer","shoes"],cc=n=>n.tones?.length?n.tones:[n.color],Hu=(n,t)=>{let e=Math.abs(ke(n).h-ke(t).h);return Math.min(e,360-e)};function hM(n,t,e){let i=(...c)=>c.includes(n.kind)||c.includes(t.kind),s=c=>["tank","cropTop"].includes(c.kind)&&c.vibe!=="sport"?Math.max(Ro(c),1.1):Ro(c),r=s(n),o=s(t);if(Math.abs(r-o)>2.05||n.vibe==="sport"&&o>=2.3||t.vibe==="sport"&&r>=2.3||i("shorts")&&i("coat","blazer")||i("sandals")&&i("coat","blazer")||i("jeans")&&[n,t].some(c=>c.sort==="denim jacket"||c.sort==="denim shirt")&&Math.abs(ke(n.color).l-ke(t.color).l)<.18)return!0;let a=c=>(c.pattern??"solid")!=="solid";if(a(n)&&a(t)&&!(n.pattern==="graphic"&&t.pattern==="graphic")&&e!=="street")return!0;let l=c=>cc(c).filter(u=>!ei(u)&&ke(u).s>.25);return l(n).some(c=>l(t).some(u=>{let d=Hu(c,u);return d>55&&d<140&&!hc.includes([Je(c),Je(u)].join(" "))&&!hc.includes([Je(u),Je(c)].join(" "))}))}function uM(n,t){let e=t.filter(c=>["top","outer","dress","bottom"].includes(c.slot)),i=e.filter(c=>c.fit==="baggy").length;if(n==="gym")return 0;if(Lo.includes(n))return-.12*i;let s=t.find(c=>c.slot==="top"),r=t.find(c=>c.slot==="bottom"),o=n==="street"&&e.some(lc)?.05:0;if(!s||!r)return o;let a=lc(r)||r.sort==="wide leg trousers",l=s.kind==="cropTop"||s.kind==="tank"||(s.length??1)<.9||Cm(s);return a&&l?o+=.08:a&&s.fit==="baggy"?o-=n==="street"||n==="comfy"?.02:.14:(Cm(r)||r.kind==="leggings")&&lc(s)&&(o+=.06),o}function dM(n,t){let e=t.filter(c=>Po.includes(c.slot)||c.slot==="hat"),i=[];for(let c of e)for(let u of cc(c).slice(0,2))!ei(u)&&!i.some(d=>Hu(d,u)<28)&&i.push(u);let s=e.filter(c=>(c.pattern??"solid")!=="solid"||ke(c.color).s>.65&&ke(c.color).l>.25&&ke(c.color).l<.8&&!ei(c.color)).length,r=i.length===1?.04:i.length>2?-.16*(i.length-2):0;r-=.1*Math.max(0,s-(n==="street"?2:1));let o=e.find(c=>c.slot==="shoes"),a=o?cc(o).filter(c=>!ei(c)):[],l=e.filter(c=>c!==o&&c.slot!=="bottom").flatMap(cc).filter(c=>!ei(c));return a.some(c=>l.some(u=>Hu(c,u)<25))&&(r+=.07),r}var Vu=n=>n.flatMap((t,e)=>n.slice(e+1).map(i=>[t,i])),uc=n=>`${n.sort??n.kind} ${Je(n.color)}`,dc=(n,t)=>[n,t].sort().join("|");function fM(n,t){let e=new Map(t.map(o=>[o.id,o])),i=new Map,s=new Set,r=(o,a)=>i.set(o,Math.max(-.3,Math.min(.3,(i.get(o)??0)+a)));for(let{ids:o,v:a}of n){let l=o.map(c=>e.get(c)).filter(c=>c&&Po.includes(c.slot));if(!(l.length<2)){a<0&&s.add(Nm(l));for(let[c,u]of Vu(l))r(dc(c.id,u.id),a>0?.08:-.06),r(dc(uc(c),uc(u)),a*.03)}}return{pairs:i,no:s}}var Nm=n=>n.filter(t=>Po.includes(t.slot)).map(t=>t.id).sort().join("|");function pM(n,t){let e=t.some(s=>s.pattern==="graphic"),i=t.filter(s=>!ei(s.color)).length;return n==="street"?e||i===1?.08:0:n==="out"?Co(t,s=>ke(s.color).l)<.35?.08:0:Lo.includes(n)?(n==="dressy"&&t.some(s=>s.kind==="blazer")?.12:0)-(e?.2:0)-.06*Math.max(0,i-1):0}var mM=(n,t)=>n==="hot"?Io(t)>2:n==="cold"&&Io(t)===0;function gM(n,t){let e=Math.max(Math.abs(Io(t)-Im[n])-(n==="mild"?1:0),0);return t.slot==="shoes"?.2*e:t.slot==="hat"?.1*e:t.slot==="top"&&n==="cold"?.08*e:0}function Gu(n,{occasion:t="everyday",weather:e="mild",locked:i=new Set,seed:s=0,most:r=12,isEasy:o=!1,votes:a=[]}={}){let l=fc[t],c=n.filter(F=>F.isClean),u=F=>c.some(N=>N.slot===F&&i.has(N.id)),d=F=>{if(!s)return 0;let N=s>>>0;for(let V of F)for(let U=0;U<V.id.length;U++)N=Math.imul(N^V.id.charCodeAt(U),16777619)>>>0;return(N>>>8)/2**24*.12},h=F=>zu(F,t)&&!i.has(F.id),f=F=>{let N=c.filter(Y=>Y.slot===F),V=N.filter(Y=>i.has(Y.id));if(V.length)return V;let U=N.filter(Y=>!mM(e,Y)),G=U.length?U:N,K=G.filter(Y=>!h(Y)||o&&F!=="hat"&&F!=="outer"&&Ro(Y)>=1&&(Y.pattern??"solid")==="solid");if(K.length)return K;if(F==="hat"||F==="outer"&&e!=="cold")return[];let it=Y=>Math.abs(Ro(Y)-l.dressed),Tt=Math.min(...G.map(it));return G.filter(Y=>it(Y)<Tt+.01)},x=fM(a,n),y=F=>Vu(F.filter(N=>Po.includes(N.slot))).filter(([N,V])=>!(i.has(N.id)&&i.has(V.id))&&hM(N,V,t)).length,p=F=>{let N=F.filter(bt=>bt.slot!=="underwear"&&bt.slot!=="jewelry"),V=N.filter(bt=>bt.slot!=="socks");if(!N.length)return 0;let U=0,G=0,K=1;N.forEach((bt,Ot)=>{for(let ce of N.slice(Ot+1)){let ne=[bt,ce].some(he=>he.slot==="socks"||he.slot==="hat")?.35:1,He=Rm(bt,ce);U+=ne*He,G+=ne,ne===1&&(K=Math.min(K,He))}});let it=Vu(V.filter(bt=>Po.includes(bt.slot))),Tt=it.length?Eo(it,([bt,Ot])=>(x.pairs.get(dc(bt.id,Ot.id))??0)+(x.pairs.get(dc(uc(bt),uc(Ot)))??0))/Math.sqrt(it.length):0,Y=V.map(Ro),at=Math.max(...Y)-Math.min(...Y),yt=N.filter(bt=>["top","outer","dress"].includes(bt.slot)),q=yt.length?Math.max(...yt.map(Io)):1,J=N.find(bt=>bt.slot==="bottom"),ut=Im[e],Ct=Math.abs(q-ut)*.7+Math.abs(Math.min(J?Io(J):q,1.5)-Math.min(ut,1.5))*.5,lt=Eo(N,bt=>bt.slot==="shoes"||bt.daysAgo==null?0:Math.max(0,1-bt.daysAgo/7))/N.length,Mt=Co(V,bt=>zu(bt,t)?-.6:l.has.slice(0,3).includes(bt.kind)?.3:l.has.includes(bt.kind)?.15:0);return(G?(U/G+K)/2:.6)-y(F)+Tt+dM(t,V)+Mt+pM(t,V)+uM(t,V)+.08*Co(V,bt=>bt.isLoved?1:0)-.28*Co(Y,bt=>Math.abs(bt-l.dressed))-.16*Math.max(0,at-1)-.22*Ct-Eo(V,bt=>gM(e,bt))-.3*lt+d(F)},g=(F,N)=>{let V,U=-1/0;for(let G of F){let K=p([...N,G]);K>U&&(U=K,V=G)}return V},b=u("dress")?[]:f("top").flatMap(F=>f("bottom").map(N=>[F,N]));!u("top")&&!u("bottom")&&b.push(...f("dress").map(F=>[F])),!o&&b.some(F=>!F.some(h))&&(b=b.filter(F=>!F.some(h)));let v=new Map,w=(F,N)=>v.set(F.id,(v.get(F.id)??0)+N);b=b.map(F=>[F,p(F)]).sort((F,N)=>N[1]-F[1]).filter(([F])=>Math.max(...F.map(N=>v.get(N.id)??0))>=4?!1:(F.forEach(N=>w(N,1)),!0)).slice(0,80);let S=f("shoes"),M=f("outer"),m=f("hat"),_=f("socks"),R=f("underwear").sort((F,N)=>(N.daysAgo??1e9)-(F.daysAgo??1e9))[0],T=b.map(([F])=>{let N=[...F],V=it=>it&&N.push(it);V(g(S,N));let U=g(M,N);U&&(u("outer")||e==="cold"||e==="mild"&&p([...N,U])>p(N))&&V(U);let G=g(m,N);G&&(u("hat")||p([...N,G])>p(N)+.02)&&V(G);let K=N.find(it=>it.slot==="shoes");return(!K||Dm(K.kind))&&V(g(_,N)),V(R),N.push(...P(N)),{look:N,score:p(N),isOff:y(N)>0}}).filter(F=>!x.no.has(Nm(F.look)));function P(F){let N=c.filter(it=>it.slot==="jewelry"),V=N.filter(it=>i.has(it.id)),U={gym:0,comfy:1,everyday:3,street:3,work:3}[t]??5,G=it=>Co(F,Tt=>Rm(it,Tt))+d([it]),K=["watch","necklace","bag","earrings","bracelet",...e==="hot"?["sunglasses"]:[]].filter(it=>!V.some(Tt=>Tt.kind===it)).map(it=>N.filter(Tt=>Tt.kind===it).sort((Tt,Y)=>G(Y)-G(Tt))[0]).filter(Boolean);return[...V,...K.slice(0,Math.max(U-V.length,0))]}let D=T.some(F=>!F.isOff)?T.filter(F=>!F.isOff):T,I=Math.max(...D.map(F=>F.score))-(o?.8:.35);T.splice(0,T.length,...D.filter(F=>F.score>=I)),v.clear();let k=[],z=F=>F.score-Eo(F.look,N=>["top","bottom","dress"].includes(N.slot)?.09*(v.get(N.id)??0):0);for(;k.length<r&&T.length;){let F=T.reduce((V,U,G)=>z(U)>z(T[V])?G:V,0),[N]=T.splice(F,1);N.look.forEach(V=>w(V,1)),k.push({ids:N.look.map(V=>V.id),why:Wu(N.look)})}if(!o&&k.length&&k.length<4&&Lo.includes(t)){let F=U=>U.ids.filter(G=>h(c.find(K=>K.id===G))).length,N=F(k[0]),V=new Set(k.map(U=>String([...U.ids].sort())));k.push(...Gu(n,{occasion:t,weather:e,locked:i,seed:s,most:r,isEasy:!0,votes:a}).filter(U=>F(U)<=N+1&&!V.has(String([...U.ids].sort()))).slice(0,4))}return k}function Um(n){let t=(e,i)=>n.filter(s=>s.slot===e&&s.isClean===i).length;if(!t("dress",!0)){for(let[e,i]of[["top","tops"],["bottom","bottoms"]])if(!t(e,!0)){let s=t(e,!1);return s?`No clean ${i}. ${s} ${s===1?"is":"are"} in the laundry.`:`Add some ${i} to your closet and I can style you.`}}}var Fm=(n,t)=>n.filter(e=>zu(e,t));function Om(n,t){let e=new Set(n.map(r=>r.kind)),{has:i}=fc[t],s=i.includes("dress")&&e.has("dress");return["top","bottom","shoes"].flatMap(r=>{let o=i.filter(a=>cM(a)===r);return o.some(a=>e.has(a))||s&&r!=="shoes"?[]:[Lm(o[0])]})}var ss=n=>n[0].toUpperCase()+n.slice(1);function Wu(n){let t=n.find(h=>h.slot==="top"||h.slot==="dress");if(!t)return"";let e=n.find(h=>h.slot==="bottom")??n.find(h=>h.slot==="shoes"),i=Je(t.color);if(!e)return`${ss(i)} does the talking here.`;let s=ke(t.color),r=ke(e.color),o=Je(e.color),a=ei(t.color),l=ei(e.color),c=Math.abs(s.h-r.h),u=Math.min(c,360-c),d=t.pattern??"solid";return d!=="solid"&&(e.pattern??"solid")==="solid"?`The ${d==="graphic"?"print":`${d} ${Lm(t.kind)}`} leads, so ${o} stays quiet under it.`:a&&l?Math.abs(s.l-r.l)>.25?`${ss(i)} against ${o}: sharp contrast, zero effort.`:`${i===o?`All ${i}`:ss(`${i} and ${o}`)}, close together. Calm and easy.`:u<25&&Math.min(s.s,r.s)>.17?`${ss(i)} with ${o}: two shades of one color, so it looks planned.`:a?`${ss(i)} up top lets the ${o} stand out.`:l?`${ss(o)} grounds the ${i}, so the color pops.`:u<55?`${ss(i)} and ${o} sit next to each other, so it reads as one look.`:`${ss(i)} and ${o} are near opposites. Bold, on purpose.`}function km(n,t){let e=(...l)=>n.some(c=>l.includes(c.kind)),i=l=>n.some(c=>c.slot===l&&lc(c)),s=n.filter(l=>!["underwear","socks","jewelry"].includes(l.slot)),r=s.filter(l=>!ei(l.color)),o=s.every(l=>ke(l.color).l<.35);return[[e("hoodie")&&e("jacket","coat"),"Leave the jacket open and pull the hood out over the collar."],[e("blazer"),"Fasten only the top button of the blazer, and undo it when you sit."],...{street:[[i("bottom")&&i("top"),"Loose top and bottom: tuck in just the front so your shape doesn't get lost."],[i("bottom")&&!i("top"),"Loose pants want a shorter or closer top, so leave this one untucked and simple."],[e("jeans")&&!i("bottom")&&!i("top"),"With closer jeans, an oversized top gives the streetwear shape."],[e("joggers"),"Let the joggers bunch a little at the ankle so the sneakers show."],[e("beanie"),"Wear the beanie high, just above the ears."]],out:[[e("shirt"),"Open the top two buttons and roll the sleeves to mid-forearm."],[o&&!e("watch","necklace"),"All dark is sharp at night. Add a watch or a chain to catch the light."],[e("boots")&&e("jeans"),"Let the jeans rest on top of the boots, not tucked in."]],comfy:[[e("joggers")&&e("hoodie","sweater"),"Top and bottom in close colors make sweats look like a set."],[e("hoodie","sweater"),"Push the sleeves up a little so it looks relaxed, not sloppy."]],everyday:[[e("tshirt")&&e("jacket"),"Wear the jacket open and let the tee be the base."],[e("tshirt")&&e("jeans"),"Tuck in just the front of the tee, or cuff the jeans once."]],gym:[[!0,"Keep it light and plain, and pack a fresh tee for after."]]}[t]??[[i("top")&&!e("blazer"),"This top is cut loose. Tuck it in and smooth the sides back so it looks sharp."],[e("shirt")&&e("trousers"),"Tuck the shirt in fully and match your belt to your shoes."],[e("jeans"),"Choose jeans with no rips or fading, and tuck the top in."],[e("sneakers"),"Sneakers only pass here if they are plain and spotless."],[e("polo"),"Button the polo up to the last one and tuck it in."],[e("sweater"),"Put a collared shirt under the sweater to smarten it up."]],[n.some(l=>l.pattern==="graphic")&&!Lo.includes(t),"The print is the loud piece. Keep everything else quiet."],[r.length===1,r.length===1&&`The ${Je(r[0].color)} is your one pop of color. Keep accessories plain.`],[e("shorts")&&e("sneakers"),"Short socks with shorts look cleaner, unless you want the socks to show."],[!0,"Clean shoes and no wrinkles do more than any extra piece."]].filter(([l])=>l).map(([,l])=>l).slice(0,2)}var Bm=n=>{let t=n.find(e=>e.slot==="shoes");return(!t||Dm(t.kind))&&!n.some(e=>e.slot==="socks")};var mc=[["www.dtlr.com"],["www.shoepalace.com"],["kith.com"],["www.culturekings.com"],["feature.com"],["undefeated.com"],["sneakerpolitics.com"],["www.socialstatuspgh.com"],["cncpts.com"],["bdgastore.com"],["us.princesspolly.com","her"],["www.stevemadden.com","her"],["edikted.com","her"],["www.whitefoxboutique.com","her"],["www.petalandpup.com","her"],["www.jaxxon.com","jewel"],["www.hatclub.com","hat"],["www.stussy.com"],["fearofgod.com"],["representclo.com"],["www.aimeleondore.com"],["www.endclothing.com"],["extrabutterny.com"],["packershoes.com"],["www.a-ma-maniere.com"],["www.lapstoneandhammer.com"],["www.oneness287.com"],["www.sneakersnstuff.com"],["nrml.ca"],["us.bape.com"],["us.carhartt-wip.com"],["hufworldwide.com"],["thehundreds.com"],["www.ripndipclothing.com"],["www.primitiveskate.com"],["obeyclothing.com"],["www.bbcicecream.com"],["www.antisocialsocialclub.com"],["www.corteiz.com"],["www.kingspider.com"],["www.ericemanuel.com"],["rh-ude.com"],["gallerydept.com"],["denimtears.com"],["godspeednewyork.com"],["wearebraindead.com"],["www.awakenyclothing.com"],["www.noahny.com"],["www.jjjjound.com"],["www.madhappy.com"],["www.pangaia.com"],["www.reigningchamp.com"],["www.johnelliott.com"],["www.amiri.com"],["www.taylorstitch.com"],["www.toddsnyder.com"],["www.thursdayboots.com"],["www.streetx.com"],["goodfair.com"],["www.rokit.co.uk"],["www.fashionnova.com"],["www.dickies.com"],["losangelesapparel.net"],["mnml.la"],["www.jordancraig.com"],["purple-brand.com"],["ksubi.com"],["jadedldn.com"],["trueclassictees.com"],["www.asrv.com"],["www.bonobos.com"],["skims.com","her"],["www.meshki.us","her"],["us.ohpolly.com","her"],["us.tigermist.com","her"],["us.motelrocks.com","her"],["us.peppermayo.com","her"],["www.windsorstore.com","her"],["us.brandymelville.com","her"],["www.goodamerican.com","her"],["www.aloyoga.com","her"],["www.selfieleslie.com","her"],["www.vicicollection.com","her"],["www.dollskill.com","her"],["www.beginningboutique.com","her"],["www.ardene.com","her"],["www.dolcevita.com","her"],["www.nakedwolfe.com","her"],["www.gld.com","jewel"],["mejuri.com","jewel"],["www.italist.com"],["www.stadiumgoods.com"],["eraldo.com"],["www.julian-fashion.com"],["www.gebnegozionline.com"],["bluefly.com"],["www.fashionphile.com"],["www.luxedh.com"],["www.zoofashions.com"],["www.antonia.it"],["www.thewebster.com"],["solestage.com"],["www.labelsfashion.com"],["www.d2-store.com"],["shopnicekicks.com"],["www.unionlosangeles.com"],["www.solesupremacy.com"],["nohble.com"],["www.maxfieldla.com"],["www.hardlyeverwornit.com"]],Xu=17,xM=["kith.com","feature.com","undefeated.com","sneakerpolitics.com","bdgastore.com","cncpts.com","www.socialstatuspgh.com","skims.com","www.dolcevita.com","www.nakedwolfe.com",...mc.slice(Xu,Xu+43).map(n=>n[0]),...mc.slice(-20).map(n=>n[0])],zm=/\b(kids?|toddlers?|infants?|baby|grade[- ]school|pre[- ]?school|little|big kids|boys|girls|gs|ps|td|crib)\b/i,yM="query($q:String!){search(query:$q,types:PRODUCT,first:20,unavailableProducts:SHOW){nodes{...on Product{title vendor handle images(first:12){nodes{url}}}}}}",Vm=n=>n.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean),_M=n=>{try{let t=new URL(n);return t.protocol==="https:"&&t.host==="cdn.shopify.com"?t.href.split("?")[0]:null}catch{return null}},Hm=/^(shoe|sneaker|trainer)s?$/;function vM(n,t){let e=new Set(Vm(n)),i=[...e].some(r=>Hm.test(r));return t.filter(r=>e.has(r)||i&&Hm.test(r)||e.has(r+"s")||e.has(r.replace(/s$/,""))).length/Math.max(t.length,1)-Math.min(e.size,20)*.002}function AM(n,t,e){let i=` ${n.join(" ")} `,s=/ (chains?|necklace|bracelet|earrings?|pendant|ring) /.test(i)?"jewel":/ (cap|hat|beanie|snapback|fitted) /.test(i)?"hat":t?"her":null;return(e?mc.slice(0,Xu):mc).filter(([,r])=>!r||r===s).map(r=>r[0])}async function MM(n,t){let e=await fetch(`https://${n}/api/2026-10/graphql.json`,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",headers:{"content-type":"application/json"},body:JSON.stringify({query:yM,variables:{q:t}}),signal:AbortSignal.timeout(6e3)}),i=e.ok&&(await e.json()).data?.search?.nodes;if(!i)throw new Error(`${n} answered ${e.status}`);return i.map(s=>({title:String(s.title??"").slice(0,140),brand:String(s.vendor??"").slice(0,60),shop:n,page:`https://${n}/products/${s.handle}`,pictures:[...new Set((s.images?.nodes??[]).map(r=>_M(r.url)).filter(Boolean))]}))}async function qu(n,t,e){let i=n.trim().slice(0,100),s=Vm(i),r=zm.test(i);if(!s.length)return[];let o=await Promise.allSettled(AM(s,t,e).map(x=>MM(x,i))),a=o.filter(x=>x.status==="rejected");if(a.length&&console.warn("no answer:",a.map(x=>x.reason?.message).join("; ")),a.length===o.length)throw new Error("No store answered. Check your connection and try again.");let l=new Set,c=Fn(i).kind,u=x=>{let y=Fn(x).kind;return c&&y&&y!==c},d=o.flatMap(x=>x.value??[]).filter(x=>x.pictures[0]&&(r||!zm.test(x.title))&&!l.has(x.pictures[0])&&l.add(x.pictures[0])).map(x=>({...x,picture:x.pictures[0],score:vM(`${x.brand} ${x.title}`,s)+(xM.includes(x.shop)?.1:0)-(u(x.title)?.2:0)})).sort((x,y)=>y.score-x.score),h=new Map,f=Math.max(.2,(d[0]?.score??0)*.4);return d.filter(x=>x.score>f).map(x=>{let y=h.get(x.shop)??0;return h.set(x.shop,y+1),{...x,score:x.score-y*.01}}).sort((x,y)=>y.score-x.score)}function Xm({names:n,size:t,data:e}){let i=Uint8Array.from(atob(e),o=>o.charCodeAt(0)),s=new Int8Array(i.buffer),r={};return n.forEach(([o,a],l)=>{let c=Float32Array.from(s.subarray(l*t,(l+1)*t)),u=Math.hypot(...c);(r[o]??=[]).push([a,c.map(d=>d/u)])}),r}var vn=(n,t)=>{let e=0;for(let i=0;i<n.length;i++)e+=n[i]*t[i];return e};function _r(n,t,e){let i=new Map;for(let[a,l]of t)(!e||e.includes(a))&&i.set(a,Math.max(i.get(a)??-1,vn(n,l)));let s=Math.max(...i.values()),r=[...i].map(([a,l])=>[a,Math.exp((l-s)*100)]),o=r.reduce((a,l)=>a+l[1],0);return r.map(([a,l])=>[a,l/o]).sort((a,l)=>l[1]-a[1])}var ju=["sneakers","boots","dressShoes","heels","sandals"],Gm=["belt","scarf","bag","watch","sunglasses","necklace","bracelet","earrings"],Wm={necklace:["chainRope","chainCuban","chainThin","chainTennis","chainPendant"],bracelet:["braceletCuban","braceletBangle","braceletTennis"],earrings:["earDiamond","earBall","earHoop"]};function Rs(n,t,e={},i={}){let s=i.kind==="shoes"?ju:i.jewel?Gm:void 0,r=_r(n,t.kinds,s),o=r.filter(([f])=>f!=="nothing"&&f!=="person"),[a,l]=o[0],c=Object.fromEntries(r),u={sure:l,...(c.nothing??0)>.6&&{isNothing:!0},...bM(n,t)&&{isWorn:!0}};if(ju.includes(a)){let f=_r(n,t.shoes),x=c.boots>.12&&["timb6","nellie","stormbuck"].includes(f[0][0])?"boots":a;return{...u,kind:"shoes",type:x,scans:f.map(y=>y[0])}}if(Gm.includes(a))return{...u,jewel:Wm[a]?_r(n,t.jewels,Wm[a])[0][0]:a};let d=a;d==="joggers"&&e.isCuffed===!1&&(d="trousers"),a==="trousers"&&c.jeans>Math.max(.2*c.trousers,c.joggers)&&(d="jeans"),d==="trousers"&&e.isCuffed&&c.joggers>.3&&(d="joggers");let h=$u(n,t,d);return{...u,kind:d,pattern:e.isSolid&&h==="graphic"?"solid":h}}function Yu(n,t){if(n.kind!=="trousers")return!1;if(typeof n.isSweats=="boolean")return n.isSweats;let e=tm(`${n.name??""} ${n.style??""}`);if(e!==void 0||!t||!n.sight)return!!e;let i=Object.fromEntries(_r(n.sight,t.kinds,["joggers","trousers"]));return i.joggers>i.trousers}function qm(n,t,e){let i=` ${n.name??""} ${n.style??""} `.toLowerCase(),s=Object.keys(Mo).filter(l=>Mo[l][0]===t),r=s.find(l=>i.includes(l));if(r||!e?.sorts||!n.sight||!s.length)return r;let[[o,a]]=_r(n.sight,e.sorts,s.map(l=>`${t} ${l}`));return a>.4?o.slice(t.length+1):void 0}function $u(n,t,e){let i=t.patterns.map(([o,a])=>[o,vn(n,a)]),s=i.find(([o])=>o==="solid")[1],r=Ie[e]?.[1]==="bottom";return i.filter(([o,a])=>o!=="solid"&&a>(o!=="graphic"?.018:r?.045:.02)&&a-s>.035).sort((o,a)=>a[1]-o[1])[0]?.[0]??"solid"}var bM=(n,t)=>{let e=Object.fromEntries(t.worn);return!ju.includes(_r(n,t.kinds)[0][0])&&vn(n,e.yes)-vn(n,e.no)>-.028},jm=(n,t)=>{let e=Object.fromEntries(t.sides.map(([i])=>[i,-1]));for(let[i,s]of t.sides)e[i]=Math.max(e[i],vn(n,s));return e.back-e.front};var Do=.45,wM=.9,SM=.45,Ym=(n,t)=>n?.length&&n.length===t?.length?Math.sqrt(n.reduce((e,i,s)=>e+(i-t[s])**2,0)):null,Is=(n,t)=>.6*(Ym(n.print,t.print)??.6)+1.6*tc(n.color,t.color)+(n.isPants!==void 0&&t.isPants!==void 0&&n.isPants!==t.isPants?.25:0)+(n.sight&&t.sight?1.2*Math.max(0,.82-vn(n.sight,t.sight)):0),$m=(n,t)=>Is(n,t)<Do&&(Ym(n.print,t.print)??0)<SM,gc=(n,t)=>t.filter(e=>$m(n,e)).sort((e,i)=>Is(n,e)-Is(n,i))[0];function Zm(n,t,e=[],i=[]){let s=new Set(n.filter(l=>i.some(c=>$m(l,c))).map(l=>l.id)),r=new Map,o=new Set,a=n.flatMap(l=>t.map(c=>({f:l,p:c,cost:Is(l,c)}))).filter(l=>l.cost<wM).sort((l,c)=>s.has(l.f.id)-s.has(c.f.id)||l.cost-c.cost);for(let l of a){if(r.has(l.f.id)||o.has(l.p.id))continue;let c=l.cost<Do?null:"weak",u=gc(l.f,e);u&&Is(l.f,u)<l.cost-.1&&(c={clean:u.id}),s.has(l.f.id)&&(c="seen"),!(c&&c!=="weak"&&l.cost>=Do)&&(r.set(l.f.id,{piece:l.p.id,doubt:c}),o.add(l.p.id))}return r}var TM=["jeans","trousers","joggers"],DT=[...TM,"shorts","skirt","leggings"];var Zu={shoulders:"Shoulders",chest:"Chest",waist:"Waist",belly:"Belly",hips:"Hips",arms:"Arms",legs:"Legs"};var Ju={eyeL:["Left eye",-.5,0],eyeR:["Right eye",.5,0],browL:["Left eyebrow",-.5,-.32],browR:["Right eyebrow",.5,-.32],noseL:["Left side of the nose",-.245,.66],noseR:["Right side of the nose",.245,.66],lipTop:["Top of the lips",0,.98],lipLow:["Bottom of the lips",0,1.268],faceL:["Left side of the face",-1.174,.2],faceR:["Right side of the face",1.174,.2],jawL:["Left side of the jaw",-1.06,1.12],jawR:["Right side of the jaw",1.06,1.12],chin:["Chin",0,1.8]};function Km([n,t],[e,i]){let s=e-n,r=i-t,o=(n+e)/2,a=(t+i)/2;return Object.fromEntries(Object.entries(Ju).map(([l,[,c,u]])=>[l,[o+s*c-r*u,a+r*c+s*u]]))}var Jm=n=>Math.min(Math.max(n,-1),1),EM={nose:.49,lips:.288,face:2.348,jaw:.903,brow:.32},Qm={nose:.506,lips:.311,face:2.432,jaw:.877,brow:.299},CM={browL:[52],browR:[282],noseL:[64],noseR:[294],lipTop:[0],lipLow:[17],faceL:[234],faceR:[454],jawL:[58],jawR:[288],chin:[152],eyeL:[33,133],eyeR:[263,362]},Ku=n=>Object.fromEntries(Object.entries(CM).map(([t,e])=>[t,[0,1].map(i=>e.reduce((s,r)=>s+n[r][i],0)/e.length)]));function t0(n,t=EM){let e=n.eyeR[0]-n.eyeL[0],i=n.eyeR[1]-n.eyeL[1],s=Math.hypot(e,i);if(s<4)return[0,0,0,0,0,0,0];let r=(n.eyeL[0]+n.eyeR[0])/2,o=(n.eyeL[1]+n.eyeR[1])/2,a=d=>{let h=(n[d][0]-r)/s,f=(n[d][1]-o)/s;return[(h*e+f*i)/s,(f*e-h*i)/s]},l=(d,h)=>Math.abs(a(h)[0]-a(d)[0]),c=(d,h,f)=>Jm((d/h-1)/f),u=l("faceL","faceR");return[c(l("noseL","noseR"),t.nose,.28),c(a("lipLow")[1]-a("lipTop")[1],t.lips,.35),c(u,t.face,.09),c(l("jawL","jawR")/u,t.jaw,.1),0,Jm((-(a("browL")[1]+a("browR")[1])/2-t.brow)/.08),0].map(d=>Math.round(d*100)/100)}function e0(n,t){let e=[],i=(o,a,l,c)=>{let u=Array.from({length:o.h},(p,g)=>o.runs(g)),d=u.findIndex(p=>p.length),h=u.findLastIndex(p=>p.length),f=(h-d)*o.ky;if(d<0||f<o.h*o.ky*.4)return;let x=u[Math.round(h-.86*(h-d))]?.toSorted((p,g)=>g[1]-g[0]-p[1]+p[0])[0];if(!x)return;let y=(x[0]+x[1])/2;for(let p of a){let g=c(u[Math.round(h-p*(h-d))]??[],y);g>0&&e.push({share:p,width:g*o.kx/f,kind:l})}},s=(o,a)=>{let l=o.find(c=>c[0]<=a&&c[1]>=a);return l?l[1]-l[0]:0};i(n,[.8],"shoulders",o=>o.length?o.at(-1)[1]-o[0][0]:0),i(n,[.7,.67,.64,.61,.58,.55,.52,.49],"trunk",s),i(n,[.39,.33,.21],"leg",o=>{let a=o.filter(l=>l[1]-l[0]>2);return a.length===2?(a[0][1]-a[0][0]+a[1][1]-a[1][0])/2:0}),t&&i(t,[.72,.68,.64,.6,.56,.52],"depth",s);let r=e.filter(o=>o.kind!=="trunk"||o.width>.1&&o.width<.32);return r.filter(o=>o.kind==="trunk").length>=5?r:void 0}var RM=Int8Array.from(atob("7hkYwRjhHe23/esDHPD19cv/AuS68gfn/9fs7+wX+ekCMAIZCPQFXQBO5AsC5wAK+QIhDP4I59gY/gACAC+sBi//Jh0C5OAE3vsQ9igVEOwF2uJH5B7uIQf8DjkfBfr1BBUgDiVh7sgZvu3XB/sZ7zga/wId6yQB8NoJ5NP97AOw1A8B/wsQAg333iIG/u/l2+Ms7OTv/gwH/+n1DfDf2vT60fIAAz3sFKr06O3z/gYRxuEUKqMzAfXrIwfXwAQfmbs79QPOAeYo4wLX/Nr6x/gVBwz26wH38jgV3A4a2vYmFuTgxg337AoN2hc+7gfZDu7yyRfwyALo7jMQ0voj0L7uByHsE/4Q0gnWDh0CHfwTAhPAM/sJGvj9/w/7IATe+PQY5uv4PfT0CjQLBwPcFtnA3vQfHO7G0fQc89b92Q7uODvYtP4F+Rc9EeoMBtbVFeD60vkUKvjM9fz3BMPIzOv41BL8CdsF1ATcHAwkMef+9QHT8zn4/r1Q7hXI2PMA7+YU4vwR9QsAKfhO+/TzHyjxBvVhB/TwGAYsOwz9/DwkDfIM8wwJ+Rf6C8B/4uIm6zMz4QnY+vbZ41O3FxkZDkvRYDrAD5kZQsAhGtblBdk0ERwM/cH6DPHr/M4R/xr67fjoICXlCAvHAuP9FNMyG+8Z9vMTChE4CQTwJPz1xfq8zxcyD+YdWeAf3hkcCRcO1fw/CyLjAwrvHfUa6vXf4wfr6s8mQBMA9ADIFdobOCP5zgwVJ/kVCyPmIvkb4fPJ+uzh+xkaDgIR9vUK8/vlVwrsHNbM/CDEHRKt/QMEMif8MS4G4vf6Fb3z3f/qMPzh+wEyIPL7Bhkx0hAEFRHg8wUwHLUMDh0HGB3RyeIbH9HM5NYLJPkELeM2497hDxQU9h75CyQZFgcB2xIGKdHj9BbWQ8QC394pIxfO0sn3+ucx2u0r0AEI9xb3J+My4PryxgwSEBra6vybxbQT5PffHyjiE/owFCT8H9gcBgAS5+T3G+YZ/REKBR3h19we/Tv9"),n=>n.charCodeAt(0)),Qu=n=>-.5528+.118327*RM.reduce((t,e,i)=>t+e*n[i],0);function IM(n,t,e){let i=new Uint8Array(t*e);for(let s=1;s<e-1;s++)for(let r=1;r<t-1;r++){let o=s*t+r,a=0;for(let l=0;l<3;l++)a=Math.max(a,Math.abs(n[(o+1)*4+l]-n[(o-1)*4+l]),Math.abs(n[(o+t)*4+l]-n[(o-t)*4+l]));i[o]=Math.min(63,a>>1)}return i}function PM(n,t,e,i,s=()=>!0){let r=Array.from({length:64},()=>[]),o=e*i;for(let a=0;a<o;a++)n[a]&&r[0].push(a);for(let a=0;a<64;){if(!r[a].length){a++;continue}let l=r[a];r[a]=[];let c=a;for(let u of l){let d=u%e;for(let h of[d?u-1:-1,d<e-1?u+1:-1,u-e,u+e])if(h>=0&&h<o&&!n[h]&&s(h)){n[h]=n[u];let f=Math.max(a,t[h]);r[f].push(h),c=Math.min(c,f)}}a=c}return n}function n0(n,t,e,i,s,r){let o=new Int32Array(t*e).fill(1e6),a=5,l=7;for(let f=0;f<o.length;f++)i[f]&&(o[f]=0);let c=(f,x,y)=>{for(let[p,g,b]of y){let v=x+p,w=f+p+g*t;v>=0&&v<t&&w>=0&&w<o.length&&o[w]+b<o[f]&&(o[f]=o[w]+b)}};for(let f=0;f<o.length;f++)c(f,f%t,[[-1,0,a],[0,-1,a],[-1,-1,l],[1,-1,l]]);for(let f=o.length-1;f>=0;f--)c(f,f%t,[[1,0,a],[0,1,a],[1,1,l],[-1,1,l]]);let u=PM(Uint8Array.from(o,(f,x)=>f===0||s[x]?1:f>r*a?2:0),IM(n,t,e),t,e),d=3,h=new Uint8ClampedArray(t*e);for(let f=0;f<e;f++)for(let x=0;x<t;x++){let y=f*t+x;if(s[y]||o[y]>(r+d)*a)continue;let p=0,g=0;for(let b=Math.max(0,f-d);b<=Math.min(e-1,f+d);b++)for(let v=Math.max(0,x-d);v<=Math.min(t-1,x+d);v++)g++,u[b*t+v]===1&&p++;(i[y]||p>g/2)&&(h[y]=255)}return h}function xc(n,t,e){let i=[];for(let u=0;u<e;u++)i.push(u*t,u*t+t-1);let s=[0,1,2].map(u=>i.map(d=>n[d*4+u]).sort((d,h)=>d-h)[i.length>>1]),r=(u,d)=>Math.max(Math.abs(n[u*4]-n[d*4]),Math.abs(n[u*4+1]-n[d*4+1]),Math.abs(n[u*4+2]-n[d*4+2])),o=u=>Math.max(...s.map((d,h)=>Math.abs(n[u*4+h]-d))),a=i.filter(u=>o(u)<40);if(a.length<i.length*.7)return;let l=new Uint8Array(t*e),c=a.filter(u=>!l[u]&&(l[u]=1));for(;c.length;){let u=c.pop(),d=u%t;for(let h of[d>0?u-1:-1,d<t-1?u+1:-1,u-t,u+t])h>=0&&h<l.length&&!l[h]&&r(u,h)<9&&o(h)<60&&(l[h]=1,c.push(h))}return l}function i0(n,t,e){let i=[];for(let d=0;d<t;d++)i.push(d,(e-1)*t+d);for(let d=0;d<e;d++)i.push(d*t,d*t+t-1);let s=[0,1,2].map(d=>i.map(h=>n[h*4+d]).sort((h,f)=>h-f)[i.length>>1]),r=d=>Math.max(...s.map((h,f)=>Math.abs(n[d*4+f]-h)))<5,o=i.filter(r);if(Math.min(...s)<250||o.length<i.length*.9)return;let a=new Uint8Array(t*e),l=o.filter(d=>!a[d]&&(a[d]=1));for(;l.length;){let d=l.pop(),h=d%t;for(let f of[h>0?d-1:-1,h<t-1?d+1:-1,d-t,d+t])f>=0&&f<a.length&&!a[f]&&r(f)&&(a[f]=1,l.push(f))}let c=Uint8Array.from(a,d=>1-d),u=yc(c.map((d,h)=>d&&Math.max(...s.map((f,x)=>Math.abs(n[h*4+x]-f)))>=10?1:0),t,Math.max(1,Math.round(t/230)));for(let d=0;d<t;d++)for(let h=(e-1)*t+d;h>=0&&!u[h];h-=t)c[h]=0;return c}function yc(n,t,e,i=!0){let s=Uint8Array.from(n),r=o=>{for(let a of[1,t]){let l=s.slice();for(let c=0;c<s.length;c++)if(l[c]!==o)for(let u=-e;u<=e;u++){let d=c+u*a;if(d>=0&&d<s.length&&(a===t||Math.floor(d/t)===Math.floor(c/t))&&l[d]===o){s[c]=o;break}}}};return r(0),i&&r(1),s}var s0=(n,t,e)=>[0,1,2].map(i=>Array.from({length:e*2},(s,r)=>n[((r>>1)*t+(r&1)*(t-1))*4+i]).sort((s,r)=>s-r)[e]);function r0(n,t,e){let i=xc(n,t,e);if(!i)return!1;let s=0,r=0;for(let o=0;o<e;o++)s+=i[o*t]+i[o*t+t-1];for(let o of i)r+=o;return s>e*1.7&&r<t*e*.9}function mn(n,t,e,i,s){let r=(o,a)=>{let l=a?t:e,c=new Uint8Array(o.length),u=new Int32Array(l+1);for(let d=0;d<(a?e:t);d++){let h=f=>a?d*t+f:f*t+d;for(let f=0;f<l;f++)u[f+1]=u[f]+(o[h(f)]?1:0);for(let f=0;f<l;f++){let x=Math.max(f-i,0),y=Math.min(f+i+1,l),p=u[y]-u[x];c[h(f)]=(s?p===y-x:p>0)?1:0}}return c};return r(r(n,!0),!1)}function No(n,t,e){let i=new Uint8Array(n.length),s=[];for(let r=0;r<n.length;r++)n[r]&&t[r]&&(i[r]=1,s.push(r));for(;s.length;){let r=s.pop(),o=r%e;for(let a of[o>0?r-1:-1,o<e-1?r+1:-1,r-e,r+e])a>=0&&a<i.length&&t[a]&&!i[a]&&(i[a]=1,s.push(a))}return i}function o0(n,t,e,{mask:i,wall:s,not:r,isPants:o}){let a=t*e,l=m=>n[m*4]>>4<<8|n[m*4+1]>>4<<4|n[m*4+2]>>4,c=mn(i,t,e,4,!0),u=m=>s?.[m]&&(o||!c[m])||r?.[m],d=Math.round(Math.max(t,e)*.03),h=Uint8Array.from(i,(m,_)=>m&&!u(_)?1:0),f=mn(mn(h,t,e,d,!1),t,e,d,!0),x=new Uint8Array(a),y=Math.floor(h.indexOf(1)/t),p=t,g=0;for(let m=0;m<a;m++)h[m]&&(p=Math.min(p,m%t),g=Math.max(g,m%t));o&&Math.floor(h.lastIndexOf(1)/t)-y<(g-p)*1.3&&(y=0);for(let m=0;m<a;m++)x[m]=!u(m)&&(f[m]||h[m]||o&&s&&m>=(y&&y+(e-y)*.15)*t)?1:0;for(let m=0;m<4;m++){let _=new Float32Array(4096),R=new Float32Array(4096),T=1,P=1;for(let U=0;U<a;U++)h[U]&&(_[l(U)]++,T++);let D=U=>{let G=new Float32Array(4096);for(let K=0;K<16;K++)for(let it=0;it<16;it++)for(let Tt=0;Tt<16;Tt++){let Y=U[K<<8|it<<4|Tt];if(Y)for(let at=-1;at<2;at++)for(let yt=-1;yt<2;yt++)for(let q=-1;q<2;q++)K+at>=0&&K+at<16&&it+yt>=0&&it+yt<16&&Tt+q>=0&&Tt+q<16&&(G[K+at<<8|it+yt<<4|Tt+q]+=Y/(1+Math.abs(at)+Math.abs(yt)+Math.abs(q)))}return G},I=D(_);for(let U=0;U<a;U++)!h[U]&&!s?.[U]&&!(o&&x[U]&&I[l(U)]>T*.01)&&(R[l(U)]++,P++);let k=D(R),z=new Float32Array(a);for(let U=0;U<a;U++)z[U]=x[U]?Math.max(-3,Math.min(3,Math.log((I[l(U)]/T+1e-5)/(k[l(U)]/P+1e-5))))+(i[U]?2.2:f[U]?.6:-.6):-4;let F=2,N=new Float32Array((t+1)*(e+1));for(let U=0;U<e;U++)for(let G=0,K=0;G<t;G++)K+=z[U*t+G],N[(U+1)*(t+1)+G+1]=N[U*(t+1)+G+1]+K;let V=new Uint8Array(a);for(let U=0;U<e;U++)for(let G=0;G<t;G++){let K=Math.max(G-F,0),it=Math.max(U-F,0),Tt=Math.min(G+F+1,t),Y=Math.min(U+F+1,e),at=U*t+G;V[at]=x[at]&&N[Y*(t+1)+Tt]-N[it*(t+1)+Tt]-N[Y*(t+1)+K]+N[it*(t+1)+K]>0?1:0}h=No(h,V,t)}let b=No(mn(h,t,e,2,!0),h,t),v=mn(mn(b,t,e,2,!1),t,e,2,!0),w=new Uint8Array(a),S=new Uint8Array(a);for(let m=0;m<a;m++){w[m]=v[m]?0:1;let _=m%t;S[m]=_===0||_===t-1||m<t||m>=a-t?1:0}let M=No(S,w,t);for(let m=0;m<a;m++)!M[m]&&!s?.[m]?v[m]=1:o&&s?.[m]&&(v[m]=0);return s?mn(v,t,e,1,!0):v}function vi(n,t,e,i){let s=new Float32Array(n.length),r=new Float32Array(n.length);for(let o=0;o<e;o++)for(let a=0,l=0,c=0,u=o*t;a<t+i;a++)a<t&&(l+=n[u+a],c++),a>2*i&&(l-=n[u+a-2*i-1],c--),a>=i&&(s[u+a-i]=l/c);for(let o=0;o<t;o++)for(let a=0,l=0,c=0;a<e+i;a++)a<e&&(l+=s[a*t+o],c++),a>2*i&&(l-=s[(a-2*i-1)*t+o],c--),a>=i&&(r[(a-i)*t+o]=l/c);return r}var a0=(n,t,e)=>Math.min(1,Math.max(0,(n-t)/e+.5));function td(n,t,e,i=.005){let s=Math.max(1,Math.round(Math.max(t,e)*i)),r=vi(vi(n,t,e,s),t,e,s);return n.map((o,a)=>Math.min(o,a0(r[a],.5,.25)))}function l0(n,t,e,i,s){let r=e*i,o=Math.max(2,Math.round(Math.max(e,i)*.008)),a=[0,1,2].map(v=>Float32Array.from({length:r},(w,S)=>n[S*4+v]/255)),l=t;if(s){let v=_=>[0,1,2].map(R=>{let T=[];for(let P=0;P<r;P+=7)_(P)&&T.push(a[R][P]);return T.sort((P,D)=>P-D)[T.length>>1]??0}),w=v(_=>t[_]>.9),S=v(_=>s[_]&&t[_]<.1),M=Math.max(...w.map((_,R)=>Math.abs(_-S[R]))),m=(_,R,T)=>a.every((P,D)=>P[_]-S[D]>-R&&P[_]-S[D]<T);if(M>.4){Math.max(...S)<.97&&(l=t.map((R,T)=>s[T]&&m(T,.012,.012)?0:R));let _=vi(l,e,i,o);l=l.map((R,T)=>s[T]&&(R<.95||_[T]<.99)&&m(T,.12,.03)?0:R)}if(M>.15){let _=Math.round(Math.max(e,i)*.015),R=mn(mn(l.map(D=>D>.5?1:0),e,i,_,!1),e,i,_,!0),T=new Uint8Array(r);for(let D=0;D<r;D++){let I=D%e;T[D]=I===0||I===e-1||D<e||D>=r-e?1:0}let P=No(T,R.map(D=>1-D),e);l=l.map((D,I)=>!P[I]&&(s[I]?a.every((k,z)=>k[I]-S[z]>.03):a.some((k,z)=>Math.abs(k[I]-S[z])>.12))?1:D)}}let c=a.map(v=>vi(v,e,i,o)),u=vi(l,e,i,o),d=(v,w)=>vi(v.map((S,M)=>S*w[M]),e,i,o),h=a.map(v=>d(v,l)),f=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]].map(([v,w])=>d(a[v],a[w])),x=[0,1,2].map(()=>new Float32Array(r)),y=new Float32Array(r),p=4e-4;for(let v=0;v<r;v++){if(u[v]<.001||u[v]>.999){y[v]=u[v];continue}let[w,S,M]=c.map(Y=>Y[v]),m=u[v],_=f[0][v]-w*w+p,R=f[1][v]-w*S,T=f[2][v]-w*M,P=f[3][v]-S*S+p,D=f[4][v]-S*M,I=f[5][v]-M*M+p,k=h[0][v]-w*m,z=h[1][v]-S*m,F=h[2][v]-M*m,N=P*I-D*D,V=D*T-R*I,U=R*D-P*T,G=1/(_*N+R*V+T*U),K=(N*k+V*z+U*F)*G,it=(V*k+(_*I-T*T)*z+(R*T-_*D)*F)*G,Tt=(U*k+(R*T-_*D)*z+(_*P-R*R)*F)*G;x[0][v]=K,x[1][v]=it,x[2][v]=Tt,y[v]=m-K*w-it*S-Tt*M}let g=x.map(v=>vi(v,e,i,o)),b=vi(y,e,i,o);return td(Float32Array.from({length:r},(v,w)=>a0(g[0][w]*a[0][w]+g[1][w]*a[1][w]+g[2][w]*a[2][w]+b[w],.5,.4)),e,i)}function ed(n,t,e,i,s){let r=e*i,o=Math.max(2,Math.round(Math.max(e,i)*.006)),a=Uint8Array.from(n,y=>y>.5?1:0),l=mn(mn(a,e,i,o,!1),e,i,o,!0),c=new Uint8Array(r),u=new Uint8Array(r);for(let y=0;y<r;y++){let p=y%e;c[y]=p===0||p===e-1||y<e||y>=r-e?1:0,u[y]=l[y]||a[y]?0:1}let d=Uint8Array.from(n,(y,p)=>s?.[p]||y<.5&&t[p]<.5?1:0),h=mn(mn(d,e,i,2,!0),e,i,2,!1),f=No(c,u,e),x=mn(f.map((y,p)=>y||h[p]&&d[p]?1:0),e,i,2,!1);return n.map((y,p)=>x[p]?y:1)}function c0(n,t,e,i){let s=Float32Array.from(mn(Uint8Array.from(t,l=>l>.98?1:0),e,i,1,!0)),r=Math.max(2,Math.round(Math.max(e,i)*.004)),o=vi(s,e,i,r),a=[0,1,2].map(l=>vi(s.map((c,u)=>c*n[u*4+l]),e,i,r));for(let l=0;l<t.length;l++)if(t[l]>0&&!s[l]&&o[l]>.02)for(let c=0;c<3;c++)n[l*4+c]=a[c][l]/o[l]}var Fi,sd,h0,Ps=new Map;function rd(n){Fi?.terminate(),Fi=null;for(let[,t]of Ps.values())t(n);Ps.clear()}function _c(n,t,e=[]){clearTimeout(sd),Fi||(Fi=new Worker(new URL("./see.js",import.meta.url),{type:"module"}),Fi.onmessage=({data:s})=>{let r=Ps.get(s.id);Ps.delete(s.id),s.error?r?.[1](new Error(s.error)):r?.[0](s),Ps.size||(sd=setTimeout(()=>rd(),9e4))},Fi.onerror=()=>rd(new Error("Fitted could not load what it needs for that. Check your connection and try again.")));let i=crypto.randomUUID();return new Promise((s,r)=>{Ps.set(i,[s,r]),Fi.postMessage({id:i,op:n,...t},e)})}var od=async(n,t,e)=>{let i=await createImageBitmap(de(t,e));return _c(n,{image:i},[i])},Oi=()=>h0??=fetch("data/ai/words.json").then(n=>{if(!n.ok)throw new Error("Not there");return n.json()}).then(Xm).catch(n=>{throw h0=void 0,n}),ki=async n=>(await od("name",n,512)).sight,ad=async n=>(await od("read",n,1600)).lines,vr=(n,t)=>{try{if(t===void 0)return localStorage.getItem(n)==="1";t?localStorage.setItem(n,"1"):localStorage.removeItem(n)}catch{return!1}},ld=!!vr("fitted-busy");ld&&(vr("fitted-light",!0),vr("fitted-busy",!1));var cd=!!vr("fitted-light"),vc=()=>{Ps.size||(clearTimeout(sd),rd())},nd;async function Ac(n,t){if(nd?.photo!==n||nd.worker!==Fi){if(cd)throw new Error("This phone has too little memory for that. Use a photo of only this piece, on a plain floor.");vc(),vr("fitted-busy",!0);try{await od("photo",n,1024)}finally{vr("fitted-busy",!1)}nd={photo:n,worker:Fi}}return _c("tap",{points:t})}function hd(n,t){let e=de(n,700),i=e.width,s=e.height,r=i0(Et(e).getImageData(0,0,i,s).data,i,s),o=r&&UM(r,i);if(!o)return;let a=Uint8Array.from(r,(g,b)=>{let v=b%i;return t[Math.floor((b-v)/i*320/s)*320+Math.floor(v*320/i)]>128?1:0}),l=Math.max(o.x1-o.x0,o.y1-o.y0),c=g=>g.reduce((b,v)=>b+v,0),u=yc(r,i,Math.max(2,Math.round(l/70))).map((g,b)=>g|a[b]&r[b]),d=Et(e).getImageData(0,0,i,s).data,{of:h,sizes:f}=Fo(Uint8Array.from(u,(g,b)=>g&&Math.min(d[b*4],d[b*4+1],d[b*4+2])>252?1:0),i),x=f.map(()=>0);a.forEach((g,b)=>{h[b]>=0&&(x[h[b]]+=g)});for(let g=0;g<u.length;g++)h[g]>=0&&f[h[g]]>l*l*.004&&x[h[g]]<f[h[g]]*.5&&(u[g]=0);let y=c(u),p=c(a);if(!(c(a.map((g,b)=>g&u[b]))<p*.93||p<y*.3||c(yc(u.map((g,b)=>g&1-a[b]),i,Math.round(l*LM),!1))<y*.01))return{mask:Uint8ClampedArray.from(u,g=>g*255),w:i,h:s}}var LM=.035;function ud({mask:n,w:t,h:e}){let i=document.createElement("canvas");i.width=t,i.height=e;let s=Et(i).createImageData(t,e);for(let r=0;r<n.length;r++)s.data[r*4+3]=n[r];return Et(i).putImageData(s,0,0),i}function Ai(n,t,e=320,i=320){let s=ud({mask:t,w:e,h:i}),r=ee(n.width,n.height),o=Et(r);o.imageSmoothingQuality="high",o.drawImage(s,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height);for(let l=3;l<a.data.length;l+=4)a.data[l]=Math.max(0,Math.min(255,(a.data[l]-110)*6));return o.putImageData(a,0,0),o.globalCompositeOperation="source-in",o.drawImage(n,0,0),r}function Ls(n,t){let e=ee(n.width,n.height),i=Et(e),s=e.width,r=e.height,o=Math.min(1,1e3/Math.max(s,r)),a=Math.round(s*o),l=Math.round(r*o);i.drawImage(t??n,0,0);let c=M=>{let m=Et(Uo(M,a,l)).getImageData(0,0,a,l).data;return Float32Array.from({length:a*l},(_,R)=>m[R*4+3]/255)},u=t&&Et(Uo(t,a,l)).getImageData(0,0,a,l).data,d=t&&xc(u,a,l),h=c(n),f=t?l0(u,h,a,l,d):td(h,a,l,.009);if(t){let M=f.slice();d&&DM(f,u,d,a),f=ed(f,h,a,l,f.map((m,_)=>M[_]>0&&!m?1:0))}let{of:x,sizes:y}=Fo(Uint8Array.from(f,M=>M>.2?1:0),a),p=Math.max(...y);for(let M=0;M<f.length;M++)(x[M]<0||y[x[M]]<p*.01)&&(f[M]=0);let g=Et(Uo(ud({mask:Uint8ClampedArray.from(f,M=>M*255),w:a,h:l}),s,r)).getImageData(0,0,s,r).data,b=i.getImageData(0,0,s,r),v=Float32Array.from({length:s*r},(M,m)=>(t?g[m*4+3]:Math.min(g[m*4+3],b.data[m*4+3]))/255),w=0,S=0;for(let M=0;M<v.length;M++)S+=v[M],t||(w+=b.data[M*4+3]/255);if(t){let M=Et(n).getImageData(0,0,s,r).data;for(let m=3;m<M.length;m+=4)w+=M[m]/255}if(S<w*.8)return n;c0(b.data,v,s,r);for(let M=0;M<v.length;M++)b.data[M*4+3]=v[M]*255;return i.putImageData(b,0,0),e}function u0(n,t,e){let i=Math.min(1,1e3/Math.max(n.width,n.height)),s=Math.round(n.width*i),r=Math.round(n.height*i),o=Uo(n,s,r),a=Et(o),l=a.getImageData(0,0,s,r),c=Float32Array.from({length:s*r},(x,y)=>l.data[y*4+3]/255),u=ed(c,c.map(()=>1),s,r);if(u.reduce((x,y,p)=>x+(y-c[p]>.1?1:0),0)<c.reduce((x,y)=>x+y,0)*.003)return;let d=ee(s,r),h=Et(d);h.imageSmoothingQuality="high",h.drawImage(t,e.x*t.width,e.y*t.height,e.w*t.width,e.h*t.height,0,0,s,r);let f=h.getImageData(0,0,s,r).data;return u.forEach((x,y)=>{if(x-c[y]>.01){for(let p=0;p<3;p++)l.data[y*4+p]=f[y*4+p];l.data[y*4+3]=x*255}}),a.putImageData(l,0,0),o}var Uo=(n,t,e)=>{let i=ee(t,e),s=Et(i);return s.imageSmoothingQuality="high",s.drawImage(n,0,0,t,e),i};function DM(n,t,e,i){let s=v=>[0,1,2].map(w=>{let S=[];for(let M=0;M<n.length;M+=7)v(M)&&S.push(t[M*4+w]);return S.sort((M,m)=>M-m)[S.length>>1]??0}),r=s(v=>n[v]>.5&&!e[v]),o=s(v=>e[v]);if(Math.max(...r.map((v,w)=>Math.abs(v-o[w])))<60)return;let a=n.length/i,{of:l,sizes:c}=Fo(Uint8Array.from(n,(v,w)=>v>.5&&e[w]?1:0),i),u=n.reduce((v,w)=>v+w,0),d=new Int32Array(a).fill(i),h=new Int32Array(a).fill(-1);for(let v=0;v<n.length;v++)if(n[v]>.5&&!e[v]){let w=v%i,S=(v-w)/i;d[S]=Math.min(d[S],w),h[S]=Math.max(h[S],w)}let f=d.reduce((v,w)=>Math.min(v,w)),x=h.reduce((v,w)=>Math.max(v,w)),y=c.map(()=>({x0:i,x1:0,y0:a,y1:0,x:0,held:0}));for(let v=0;v<n.length;v++)if(l[v]>=0){let w=y[l[v]],S=v%i,M=(v-S)/i;w.x0=Math.min(w.x0,S),w.x1=Math.max(w.x1,S),w.y0=Math.min(w.y0,M),w.y1=Math.max(w.y1,M),w.x+=S,d[M]<S&&h[M]>S&&w.held++}let p=[...h.keys()].filter(v=>h[v]>=0),g=p[0]+p.length*.3,b=y.map((v,w)=>c[w]>u*.002&&v.y0>g&&v.held>c[w]*.85&&v.y1-v.y0>(v.x1-v.x0)*.9&&Math.abs((v.x/c[w]-f)/(x-f)-.5)<.15);for(let v=0;v<n.length;v++)b[l[v]]&&(n[v]=0)}function Fo(n,t){let e=new Int32Array(n.length).fill(-1),i=[];for(let s=0;s<n.length;s++)if(n[s]&&e[s]<0){let r=[s],o=i.push(0)-1;for(e[s]=o;r.length;){let a=r.pop(),l=a%t;i[o]++;for(let c of[l>0?a-1:-1,l<t-1?a+1:-1,a-t,a+t])c>=0&&c<n.length&&n[c]&&e[c]<0&&(e[c]=o,r.push(c))}}return{of:e,sizes:i}}function NM(n,t,e){let i=Float32Array.from(n);for(let d=0;d<2;d++)i=i.map((h,f)=>{let x=f%t,y=0,p=0;for(let g=-t;g<=t;g+=t)for(let b=-1;b<=1;b++){let v=f+b+g;x+b>=0&&x+b<t&&v>=0&&v<i.length&&(y+=i[v],p++)}return y/p});let s=Fo(i.map(d=>d>128?1:0),t),r=s.sizes.indexOf(Math.max(...s.sizes)),o=Fo(i.map((d,h)=>s.of[h]===r?0:1),t),a=new Set;for(let d=0;d<i.length;d++)(d<t||d>=i.length-t||d%t===0||d%t===t-1)&&a.add(o.of[d]);let l=d=>o.of[d]>=0&&!a.has(o.of[d])&&o.sizes[o.of[d]]<s.sizes[r]*.04,c=0;return{mask:Uint8ClampedArray.from(i,(d,h)=>{let f=s.of[h]===r?Math.max(d,129):l(h)?255:0;return f&&c++,f&&128+(f-128)*3}),share:c/i.length}}async function d0(n,t,e){let i=await Oi(),s=Object.fromEntries(i.worn),r=[],o=[],a=[],l=[],c=[],u=t==="bottom";await Ac(n,[[.5,.5,1]]);let d=de(n,480),h=d.width,f=d.height,x=Et(d).getImageData(0,0,h,f).data,y=xc(x,h,f),p=Array.from({length:f},(R,T)=>{let P=[],D=-1;for(let I=0;I<=h;I++){let k=I<h&&y&&!y[T*h+I];k&&D<0&&(D=I),!k&&D>=0&&(I-D>h*.05&&P.push([D/h,I/h]),D=-1)}return P}),g=p.map((R,T)=>R.length?T:-1).filter(R=>R>=0),b=y&&g.length?g[0]/f:0,v=y&&g.length?g.at(-1)/f:1,w=R=>b+R*(v-b);for(let R of{bottom:[.35,.5,.65,.78],dress:[.35,.45,.6]}[t]??[.3,.4,.5,.6]){let T=u?w(R):R,P=u?p[Math.min(Math.round(T*f),f-1)]:[],D=P.length?(P[0][0]+P.at(-1)[1])/2:.5;if(u){let I=P.length>1?[P[0],P.at(-1)].map(k=>(k[0]+k[1])/2):P.length?[P[0][0]+(P[0][1]-P[0][0])*.28,P[0][0]+(P[0][1]-P[0][0])*.72]:[.43,.57];l.push([I[0],T],[I[1],T]),a.push([[I[0],T,1],[I[1],T,1]],[[I[0],T,1],[I[1],T,1],[D,b+.04,0]],[[I[0],T,1]],[[I[1],T,1]])}else a.push([[D,T,1]],[[D-.08,T,1]],[[D,T,1],[D,T+.15,t==="dress"?1:0]],[[D,T,1],[D,.12,0]])}if(u&&y)for(let R of[.02,.05])for(let T of p[Math.round(w(R)*f)]??[])c.push([(T[0]+T[1])/2,w(R)]);for(let R of a){let{all:T,w:P,h:D}=await _c("tap",{points:R,isAll:!0});for(let I of T){if(I.edge>.3||I.sure<.6)continue;let k=NM(I.mask,P,D);if(k.share<.04||k.share>.6||r.some(U=>Math.abs(U-k.share)<.012))continue;if(y&&u){let U=0,G=0;for(let K=0;K<k.mask.length;K++)k.mask[K]>128&&(U++,y[Math.floor((K/P|0)*f/D)*h+Math.floor(K%P*h/P)]&&G++);if(G>U*.5)continue}r.push(k.share);let z=U=>U.filter(([G,K])=>k.mask[Math.min(Math.floor(K*D),D-1)*P+Math.min(Math.floor(G*P),P-1)]>128).length/(U.length||1),F=kn(Ai(n,k.mask,P,D)),N=F&&await ki(F),V=F&&Rs(N,i);!F||!V.kind||e(V.kind)!==t||o.push([V.sure+18*(vn(N,s.no)-vn(N,s.yes))+2*Math.min(k.share,.25)+I.sure+(u?4*z(l)-2*z(c):0),{mask:k.mask,w:P,h:D}])}}let S=o.sort((R,T)=>T[0]-R[0])[0]?.[1];if(!S)return;let M=R=>{let T=Et(Uo(ud(R),h,f)).getImageData(0,0,h,f).data;return Uint8Array.from({length:h*f},(P,D)=>T[D*4+3]>128?1:0)},m;if(u&&y){m=new Uint8Array(h*f);let R=p[Math.round(w(.8)*f)].map(D=>(D[0]+D[1])/2),T=R.length>1?Math.round((R[0]+R.at(-1))/2*h):h,P=[[0,T],[T,h]].filter(D=>D[1]>D[0]).flatMap(([D,I])=>{let k=f-1,z=V=>{let U=[];for(let G=D;G<I;G++)V>=0&&!y[V*h+G]&&U.push(G);return U};for(;k>f*.5&&z(k).length<h*.03;)k--;let F=[.02,.045].map(V=>Math.round(k-f*V)),N=R.find(V=>V*h>=D&&V*h<I);return F.flatMap(V=>{let U=z(V);if(!U.length)return[];let G=[U[U.length>>1]/h,V/f,1];return N?[[G],[G,[N,w(.8),0]]]:[[G]]})});for(let D of P){let{all:I,w:k,h:z}=await _c("tap",{points:D,isAll:!0});for(let F of I.filter(N=>N.sure>.6&&N.share<.05)){let N=M({mask:F.mask,w:k,h:z}),V=f;for(let U=0;U<N.length;U++)if(N[U]){V=Math.floor(U/h);break}V/f>w(.8)&&N.forEach((U,G)=>{U&&(m[G]=1)})}}}let _=o0(x,h,f,{mask:M(S),wall:y,not:m,isPants:u});return kn(Ls(Ai(n,Uint8ClampedArray.from(_,R=>R*255),h,f),n))}function UM(n,t){let e=t,i=0,s=1/0,r=0;for(let o=0;o<n.length;o++)if(n[o]){let a=o%t,l=(o-a)/t;e=Math.min(e,a),i=Math.max(i,a+1),s=Math.min(s,l),r=Math.max(r,l+1)}return i>e?{x0:e,x1:i,y0:s,y1:r}:void 0}var id;async function f0(n){return id??=import(new URL("./face.js",import.meta.url).href).then(t=>t.start()).catch(t=>{throw id=void 0,t}),(await id)(n)}var M0={none:"Bald",fade:"Fade",waves:"Waves",curls:"Short curls",afro:"Afro",locs:"Locs",braids:"Braids",straight:"Parted",bob:"Bob",long:"Long",buns:"Buns"},b0=["#f2d3bd","#e0b394","#c99673","#a87350","#8a5a40","#6b4331","#4a3026","#33211b"],w0=["#17110f","#3b2419","#6b4226","#a8713c","#d8b578","#8a8a8d","#8c2f22"],br=["#f2efe9","#1b1b1d","#7d8086","#2b3a55","#5a7ca3","#6b4a33","#c98f4a","#d9c7a3","#5b6240","#7b2f3b","#c8342f","#e6a7ad","#e2b93b","#2f6b4f","#5c3f86"],be=n=>n.jewel?"jewelry":Ie[n.kind][1],FM=n=>{let t=A("p.small","A picture from the side shows the most. One shoe or both, either is fine.");return Rd(n)?.then(e=>{e||(t.textContent="I can\u2019t put this picture on the model, so you see the closest shape in its color. Add one from the side to see your own shoe.")}),t},Bi=n=>Ie[n]?.[1]==="bottom"&&n!=="skirt",Le=n=>n.jewel?yi[n.jewel][1]:be(n),jc=n=>n.kind==="underwear"||n.jewel==="other",Ho=n=>["hat","socks"].includes(be(n))||["belt","scarf"].includes(n.jewel),ls=n=>!n.jewel&&!n.shoe&&!Ho(n)&&!jc(n),Yc=n=>!n.jewel&&(["top","outer","dress"].includes(be(n))||["shorts","skirt"].includes(n.kind)),qt,Lt=[],os=[],Vi=[],Ft=null,Sr="style",Ne=()=>qt.profile,Cr=()=>crypto.randomUUID(),S0=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches,dd=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,OM=/Android/.test(navigator.userAgent),Ec;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ec=n});function A(n,t={},...e){(t===null||typeof t!="object"||t instanceof Node||Array.isArray(t))&&(e.unshift(t),t={});let[i,...s]=n.split("."),r=document.createElement(i);s.length&&(r.className=s.join(" ")),i==="button"&&(r.type="button");for(let[o,a]of Object.entries(t))a===void 0||a===!1||(o.startsWith("on")?r.addEventListener(o.slice(2),a):o==="style"?r.style.cssText=a:o==="value"?r.value=a:r.setAttribute(o,a===!0?"":a));return r.append(...e.flat(3).filter(o=>o!=null&&o!==!1)),r}function T0(n,t="0 0 24 24"){let e=document.createElement("template");return e.innerHTML=`<svg viewBox="${t}" aria-hidden="true">${n}</svg>`,e.content.firstChild}var kM={body:'<circle cx="12" cy="4" r="2.300" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M9.200 7.300h5.600A2.200 2.200 0 0 1 17 9.500v5a.95.95 0 0 1-1.900 0v-4.300h-.5V21a1.150 1.150 0 0 1-2.300 0v-6h-.6v6a1.150 1.150 0 0 1-2.300 0V10.200h-.5v4.300a.95.95 0 0 1-1.900 0v-5a2.200 2.200 0 0 1 2.200-2.200z"/>',laundry:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M6.500 2.500h11A2.500 2.500 0 0 1 20 5v14a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 19V5a2.500 2.500 0 0 1 2.500-2.500zM4 7.200v1.300h16V7.200zM6.500 4.300v1.300h2V4.300zM15 4.300v1.300h3V4.300zM12 9.800a4.700 4.700 0 1 0 0 9.400 4.700 4.700 0 0 0 0-9.400zm0 1.500a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400z"/>',scan:'<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M8 9.500h2l.8-1.300h2.400l.8 1.300h2V16H8z"/><circle cx="12" cy="12.500" r="1.500"/>',down:'<path d="m6 9.500 6 6 6-6"/>',note:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v5.500M12 16.300v.01"/>',hot:'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.700 5.700 7 7M17 17l1.300 1.300M18.300 5.700 17 7M7 17l-1.300 1.300"/>',mild:'<path d="M8 19h9.500a3.700 3.700 0 0 0 .3-7.400A5.500 5.500 0 0 0 7.300 12 3.500 3.500 0 0 0 8 19z" fill="currentColor"/><path d="M5.500 9A3.700 3.700 0 0 1 9 5.500M4 5.500 3 4.500M8.500 3.200V2M2 9H1"/>',cold:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"/>',spin:'<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500c-4.500 4-4.500 13 0 17M3.500 12c4 3.500 13 3.500 17 0"/>',still:'<path d="M8.500 6v12M15.500 6v12"/>',style:'<path d="M12 7.5V6.6a2.1 2.1 0 1 0-2.1-2.1M12 7.500 21 15a1.300 1.300 0 0 1-.8 2.300H3.800A1.300 1.300 0 0 1 3 15z"/>',closet:'<path d="M5 3h14v18H5zM12 3v18M9.500 11v2.500M14.500 11v2.500"/>',me:'<circle cx="12" cy="7.500" r="4" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M12 13c5 0 8 2.700 8 6 0 1-.6 1.500-1.500 1.500h-13C4.600 20.500 4 20 4 19c0-3.300 3-6 8-6z"/>',outfits:'<rect x="3.500" y="3.500" width="7" height="17" rx="2"/><rect x="13.500" y="3.500" width="7" height="17" rx="2"/>',idea:'<path fill="currentColor" stroke="none" d="M14 7.500c.7 4.800 1.700 5.800 6.500 6.500-4.800.7-5.800 1.700-6.500 6.500-.7-4.800-1.700-5.800-6.500-6.500 4.800-.7 5.800-1.700 6.500-6.500zM6 5.500c.4 2.600.9 3.100 3.500 3.500C6.900 9.400 6.400 9.900 6 12.500 5.600 9.900 5.100 9.400 2.500 9 5.100 8.600 5.600 8.100 6 5.500zM11.500 1.500c.3 1.700.6 2 2.300 2.300-1.700.3-2 .6-2.300 2.300-.3-1.700-.6-2-2.300-2.300 1.700-.3 2-.6 2.300-2.300z"/>',find:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',undo:'<path d="M8.500 5 4 9.500 8.500 14M4 9.500h10a5.500 5.500 0 0 1 0 11h-3"/>',off:'<path d="M6 6l12 12M18 6 6 18"/>',wash:'<path d="M4 7h16l-1.500 13h-13zM8 7V4.500h8V7M4.500 12c2.500-1.500 5 1.500 7.500 0s5 1.500 7.500 0"/>',loved:'<path d="M12 20S4 15.200 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15.200 12 20 12 20z"/>',good:'<path d="M7 10.500 11 3.500c1.600 0 2.500 1.100 2.200 2.700L12.600 9.500H18a2 2 0 0 1 2 2.400l-1.300 6.500a2 2 0 0 1-2 1.600H7zM7 10.500H4V20h3"/>',bad:'<path d="M17 13.500 13 20.500c-1.600 0-2.500-1.100-2.200-2.700l.6-3.300H6a2 2 0 0 1-2-2.400l1.300-6.500a2 2 0 0 1 2-1.600H17zM17 13.500h3V4h-3"/>',lock:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8.500 10.500V7.500a3.500 3.500 0 0 1 7 0v3"/>',open:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8.500 10.500V7.500a3.500 3.500 0 0 1 6.500-1.800"/>',swap:'<path d="M7 4 3.500 7.500 7 11M3.500 7.500h14M17 13l3.500 3.500L17 20M20.500 16.500h-14"/>',prev:'<path d="M14.500 5 8 12l6.500 7"/>',next:'<path d="m9.500 5 6.500 7-6.500 7"/>',mix:'<path d="M3 7h3.500c5 0 5.500 10 10.500 10H21M18 14l3 3-3 3M3 17h3.500c1.500 0 2.600-.9 3.500-2.200M13.500 8.500C14.400 7.600 15.500 7 17 7H21M18 4l3 3-3 3"/>',all:'<path d="m3 12.500 4 4 8-9M11 15.500l1.500 1.500 8.500-9.500"/>',arrow:'<path d="M4 12h15M13 6l6 6-6 6"/>',share:'<path d="M12 15V3.500M8 7l4-3.800L16 7M8 10.500H6V21h12V10.500h-2"/>',more:'<circle cx="5.500" cy="12" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="18.500" cy="12" r="1.300"/>',plus:'<path d="M12 5v14M5 12h14"/>',box:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>',tick:'<path d="m5 12.500 4.500 4.500L19 7.500"/>'},pe=n=>T0(kM[n]),BM={tshirt:"M36 14 14 26 22 46 32 41V88H68V41L78 46 86 26 64 14Q50 26 36 14Z",cropTop:"M36 18 14 30 22 50 32 45V68H68V45L78 50 86 30 64 18Q50 30 36 18Z",tank:"M36 12V28Q35 40 27 44V88H73V44Q65 40 64 28V12H57Q56 32 50 32T43 12Z",sweater:"M36 14 18 22 8 74 21 77 32 44V88H68V44L79 77 92 74 82 22 64 14Q50 26 36 14Z",hoodie:"M36 18Q38 6 50 6T64 18L82 26 92 78 79 81 68 48V90H32V48L21 81 8 78 18 26ZM40 20Q50 34 60 20Q50 12 40 20Z",jacket:"M36 12 18 20 8 74 21 77 32 44V90H49V24ZM64 12 82 20 92 74 79 77 68 44V90H51V24Z",dress:"M38 10V24L34 44 18 90H82L66 44 62 24V10H56Q50 24 44 10Z",jeans:"M30 8H70L80 92H57L50 38 43 92H20Z",joggers:"M30 8H70L78 78 72 92H60L50 38 40 92H28L22 78Z",shorts:"M28 26H72L82 74H54L50 50 46 74H18Z",skirt:"M34 22H66L82 80H18Z",cap:"M20 58Q20 26 50 26T80 58L94 64Q92 72 76 68 50 60 20 66Z",beanie:"M20 62Q18 22 50 22T80 62V78H20Z",socks:"M36 12H60V52L82 72Q88 86 74 88H60L36 68Z",underwear:"M18 32H82V46Q80 62 62 72H38Q20 62 18 46Z",other:"M10 42H90V58H10ZM42 36H60V64H42Z"},zM=n=>BM[{polo:"tshirt",shirt:"sweater",blazer:"jacket",coat:"jacket",trousers:"jeans",leggings:"joggers"}[n]??n],yn=n=>Vi.find(t=>t.id===n.shoe),Oo=new Map,fd;async function E0(){let n=Lt.find(t=>t.photo);fd||!n||(fd=n.photo.slice(0,1).arrayBuffer().catch(async()=>{let t=new Map((await ac()).map(e=>[e.id,e]));for(let e of[...Lt,...Ft&&t.has(Ft.id)?[Ft]:[]]){let i=t.get(e.id);if(i)for(let s of[...To,"mine"])e[s]&&i[s]&&(e[s]=i[s])}!Ft&&!Ue.hidden&&ve(Sr),Zt()}).catch(t=>{console.warn(t)}).finally(()=>{fd=null}))}document.addEventListener("visibilitychange",()=>{document.hidden||E0()});function bi(n){if(n.photo)return Oo.get(n.id)?.blob!==n.photo&&(Oo.has(n.id)&&URL.revokeObjectURL(Oo.get(n.id).url),Oo.set(n.id,{blob:n.photo,url:URL.createObjectURL(n.photo)})),A("img",{src:Oo.get(n.id).url,alt:"",onerror:E0});if(n.jewel&&n.jewel!=="other")return A("img",{src:`data/pic/Accessory-${n.jewel}.webp`,alt:""});if(n.shoe){let e=A("img",{src:`data/shoes/${n.shoe}.webp`,alt:""});if(!n.color)return e;let i=A("span.pic");return e.decode().then(()=>i.append(Fu(e,yn(n).main,n.color))).catch(()=>{}),i}let t=T0(`<path d="${zM(n.kind??n.jewel)}" stroke="rgba(0,0,0,.35)" stroke-width="1.5" stroke-linejoin="round"/>`,"0 0 100 100");return t.firstChild.setAttribute("fill",n.color),t}var Nc=n=>n[0].toUpperCase()+n.slice(1),Uc=n=>n.replace(/^[A-Z](?=[a-z])/,t=>t.toLowerCase()),Go=(n,t,e=t+"s")=>`${n} ${n===1?t:e}`,wi=n=>n.type??Object.keys(qe).find(t=>qe[t][1]===yn(n)?.group)??"sneakers";function ae(n){if(n.name)return n.name;if(n.jewel)return n.brand?`${n.brand} ${yi[n.jewel][0].toLowerCase()}`:n.jewel==="other"?"Accessory":yi[n.jewel][0];if(n.shoe)return n.brand?`${n.brand} ${qe[wi(n)][0].toLowerCase()}`:n.photo?`${Nc(Je(n.color))} ${qe[wi(n)][0].toLowerCase()}`:yn(n)?.name??"Shoes";let t=Je(n.color),e=Ie[n.kind][0].split(",")[0].toLowerCase();return`${n.brand?`${n.brand} ${t}`:Nc(t)} ${e==="t-shirt"?"T-shirt":e}`}function ze(n,t=4200){let e=A("div.toast",{role:"status"},n);document.body.append(e),setTimeout(()=>e.remove(),t)}var Jt=n=>{console.error(n),ze(n?.name==="EncodingError"?"A picture did not open. Try again.":n?.name==="QuotaExceededError"?"This phone is out of space, so that was not saved.":n?.message||"Something went wrong.")},cn=()=>ic("state",qt).catch(Jt),as=n=>oc([n]),zi=A("div.stage"),Wo=A("div.busy",{role:"status"},"Getting dressed"),Te,Cc,Ds=0,Bo=new Map,Mc=new Map,Ar=new Map,bc;function HM(){let n=A("div.stand");zi.append(n),Te=new Zl(n),globalThis.fitted={piecesIn:Er,sightOf:ki,stage:Te},zi.append(Wo);let t=A("button",{"aria-label":"Spin around","aria-pressed":"false",onclick:()=>{Te.spin(!Te.isSpinning)}},pe("spin"));Te.onSpin=e=>{t.setAttribute("aria-pressed",String(e)),t.replaceChildren(pe(e?"still":"spin"))},zi.append(A("div.views",...[["Front",0],["Side",-Math.PI/2],["Back",Math.PI]].map(([e,i])=>A("button",{onclick:()=>Te.face(i)},e)),t)),zi.append(Fs,Rc),Cc=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),Cc.onmessage=({data:e})=>{let i=Bo.get(e.id);Bo.delete(e.id),e.error?i?.[1](new Error(e.error)):i?.[0](e)},Cc.onerror=()=>{for(let[,e]of Bo.values())e(new Error("The 3D view could not start. Close Fitted and open it again."));Bo.clear()}}var Fc=n=>new Promise((t,e)=>{Bo.set(n.id,[t,e]),Cc.postMessage(n)}),Oc=async n=>{let t=new Image;return t.src=n,await t.decode(),t},kc=(n,t)=>(Mc.has(n)||Mc.set(n,Oc(`data/pic/${n}.webp`).then(e=>gr(e,t)).catch(e=>{throw Mc.delete(n),e})),Mc.get(n)),Ad=n=>n.mesh?.[0]===n.kind?n.mesh[1]:n.kind,wc=new Map,p0=0,VM=(n,t)=>[...n].sort((e,i)=>Math.abs(Math.log(e.high/t))-Math.abs(Math.log(i.high/t)))[0],GM=["bootie","rayna","cambridge","hiker","jena","bow","legacy","amberlight","dibello","enforcer","crocs","crazy8","tassel","bailey","triplet"],WM=["largo","venetian"];async function XM(n){let t=await Pe(n.photo),e=yn(n),{sight:i}=n;(!i||n.pair===void 0)&&(i=await ki(de(t,512)).catch(w=>{console.warn(w)}),i&&(n.sight=i,n.pair=Qu(i),Lt.includes(n)&&as(n).catch(w=>console.warn(w))));let s=de(t,240),{width:r,height:o}=s,a=new Map(i?(await Oi()).shoes.map(([w,S])=>[w,vn(i,S)]):[]),l=Vi.filter(w=>e.group===w.group||e.group==="Slides"&&WM.includes(w.id)).map(w=>({...w,bonus:((a.get(w.id)??0)-Math.max(0,...a.values()))*.8-((n.pair??0)<0?Math.abs(Math.log2(o/r/w.high))*.15:0)+(w.id==="pump"?.035:0)})).sort((w,S)=>S.bonus-w.bonus).filter((w,S)=>S<2&&(w.group!=="Boots"||w.id==="bootie"||w.id==="rayna")||!GM.includes(w.id)),c=n.isPicked?[e]:[...new Set([...l.slice(0,11),VM(l,o/r)])],u=await Fc({id:`look${++p0}`,photo:{look:{data:Et(s).getImageData(0,0,r,o).data,w:r,h:o,likely:n.pair??0,shoes:c}}});if(u.pose.pitch>46||Math.abs(Math.cos(u.pose.yaw*Math.PI/180))<.5)return;let{data:d,S:h,k:f,tops:x,ends:y}=fm(u.isPair?Ai(t,u.mask,r,o):t),p=t.width*f/r,{map:g}=await Fc({id:`look${++p0}`,photo:{paint:{data:d,S:h,tops:x,ends:y,shoe:u.shoe,pose:u.pose,only:u.only,place:{k:u.place.k*p,x:u.place.x*p,y:u.place.y*p}}}}),b=ee(1024,1024);Et(b).putImageData(new ImageData(g,1024,1024),0,0);let v=e.heel?1:u.pose.tall;return{picture:b,shoe:u.shoe,tall:v,high:u.high*v}}function Rd(n){let t=yn(n);if(!n.photo||n.isPlain||!t)return;let e=`${n.shoe} ${!!n.isPicked}`;return(wc.get(n.id)?.photo!==n.photo||wc.get(n.id).key!==e)&&wc.set(n.id,{photo:n.photo,key:e,side:XM(n).catch(i=>{console.warn(i)})}),wc.get(n.id).side}var qM=(n,t)=>{let e=yn(n),i=t?.high??e.high;return e.group!=="Boots"?0:t&&i<(e.high<.85?1.15:1.05)?Math.min(i,.84):i};async function jM(n){let t=JSON.stringify([n.kind,n.color,n.core,n.length,n.isPlain,n.isFrontOnly,n.isSolid,n.isClean,Ad(n),n.isCargo,n.shoe,n.isPicked,n.pattern,n.isRedrawn,!!n.back,n.printAt,n.backPrintAt,n.name,n.version]),e=Ar.get(n.id);if(e?.key===t)return e.material;let i=n.shoe&&await Rd(n),s=Ho(n)?on({color:n.color,roughness:n.jewel==="belt"?.45:.95}):i?on({map:gr(i.picture),roughness:.62}):n.shoe?on({map:gr(Fu(await Oc(`data/shoes/${n.shoe}.jpg`),yn(n).main,n.color,n.isCalm)),roughness:.62}):on({map:gr(await vm({...n,kind:Ad(n)})),roughness:.92});e&&(e.material.map?.dispose(),e.material.dispose()),Ar.delete(n.id),Ar.set(n.id,{key:t,material:s});for(let[r,o]of Ar){if(Ar.size<=9)break;$c().some(a=>a.id===r)||(o.material.map?.dispose(),o.material.dispose(),Ar.delete(r))}return s}var YM={4:["Coil",.9],5:["Braid",.7],6:["Hair1",.5],7:["Hair2",.5]},$M=n=>"#"+[1,3,5].map(t=>Math.min(255,Math.round(parseInt(n.slice(t,t+2),16)*1.4)).toString(16).padStart(2,"0")).join("");async function ZM(n,t){if(n===8)return on({color:"#c9ccd2",roughness:.3});if(n>=4){let[e,i]=YM[n],s=e.replace(/(\d?)$/,"Bump$1");return on({color:$M(Ne().hairColor),map:await kc(e,{repeats:!0}),bump:await kc(s,{isData:!0,repeats:!0}),roughness:i})}return n===1?on({color:"#e0b04c",roughness:.2,isMetal:!0}):n===2?on({color:"#0d0d10",roughness:.08}):n===3?on({color:"#f2f4fa",roughness:.08,isMetal:!0,isFaceted:!0}):t.jewel==="bag"||t.jewel==="sunglasses"?on({color:t.color,roughness:.4}):on({color:t.color,roughness:.2,isMetal:!0})}function $c(){let n=Object.values(qt.worn).map(i=>Lt.find(s=>s.id===i)).filter(Boolean);if(!Ft)return n;let t=Le(Ft);return[...n.filter(i=>i.id!==Ft.id&&Le(i)!==t&&!(t==="dress"&&["top","bottom"].includes(Le(i)))&&!(["top","bottom"].includes(t)&&Le(i)==="dress")),Ft]}var Md=n=>{let t=[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));return Math.max(...t)-Math.min(...t)},C0=n=>n&&Md(n)>30?n:"var(--wall)",Id=(n,...t)=>A("div.shot",{style:`--c:${C0(n.color??yn(n)?.main)}`},bi(n),...t),R0=n=>({sex:n.sex,cm:n.cm,kg:n.kg,face:n.face,tweaks:n.tweaks,scan:n.scan}),Pd,Bc,Zc=()=>!!Bc&&Bc===qt.worn.outer,Rc=A("button.peek",{hidden:!0,onclick:()=>{Bc=Zc()?null:qt.worn.outer,Zt(),Gt.dataset.at==="style"&&Vn()}}),Zt=()=>Pd=JM();async function JM(){let n=++Ds,t=Ne(),e=Zc(),i=$c().filter(o=>!jc(o)&&!(e&&be(o)==="outer")),s=qt.isTucked;Rc.hidden=!qt.worn.outer||!Lt.some(o=>o.id===qt.worn.outer),Rc.textContent=e?"Show jacket":"Hide jacket",Rc.setAttribute("aria-pressed",String(e));let r=setTimeout(()=>{n===Ds&&Wo.classList.add("on")},250);try{let o=s?["shoes","top","bottom","dress","outer"]:["shoes","bottom","dress","top","outer"],a=i.filter(v=>!v.jewel&&!Ho(v)),l=i.filter(Ho),c=v=>a.some(w=>be(w)===v),u=(v,w)=>({id:"base-"+w,kind:v,fit:"slim",length:1,core:.96,isBase:!0});!c("top")&&!c("dress")&&a.push(u("tank","top")),!c("bottom")&&!c("dress")&&a.push(u("shorts","bottom")),a.sort((v,w)=>o.indexOf(be(v))-o.indexOf(be(w)));let d=[t.hair!=="none"&&{id:"hair",name:t.hair},t.sex==="Men"&&t.beard!=="none"&&{id:"beard",name:t.beard},...i.filter(v=>v.jewel&&!Ho(v)).map(v=>({id:v.id,name:v.jewel}))].filter(Boolean),h=new Map(await Promise.all(a.filter(v=>v.shoe).map(async v=>[v.id,await Rd(v)])));if(n!==Ds)return;let f={id:n,body:R0(t),isTucked:s,extras:d,drawn:l.map(v=>({id:v.id,kind:v.kind??v.jewel})),worn:a.map(v=>{let w=v.shoe&&(Vi.find(S=>S.id===h.get(v.id)?.shoe)??yn(v));return v.shoe?{id:v.id,kind:"shoes",shoeID:w.id,tall:h.get(v.id)?.tall,high:qM(v,h.get(v.id)),open:w.open,heel:w.heel}:{id:v.id,kind:Ad(v),fit:v.fit,length:v.length,core:v.core,hem:v.hem??1,hang:v.isByHand?void 0:v.hang}})},x=await Fc(f);if(n!==Ds)return;let y=a.find(v=>["top","dress"].includes(be(v))).color??"#54565c",p=[t.sex,t.skin,t.hairColor,t.hair==="none",y].join();if(bc?.key!==p){let[v,w]=await Promise.all([Oc(`data/pic/Skin${t.sex}.webp`),Oc(`data/pic/Mask${t.sex}.webp`)]);bc?.map.dispose(),bc={key:p,map:gr(Am(v,w,t.skin,t.hairColor,t.hair==="none",y))}}let g={skin:{mesh:x.meshes.skin,material:on({map:bc.map,bump:await kc("Bump"+t.sex,{isData:!0}),roughness:.72})},eyes:{mesh:x.meshes.eyes,material:on({map:await kc("Eyes"),roughness:.12})},brows:{mesh:x.meshes.brows,material:on({color:t.hairColor,roughness:.8})}};for(let v of[...a,...l])x.meshes[v.id]&&(g[v.id]={mesh:x.meshes[v.id],material:v.isBase?on({color:"#54565c",roughness:.95}):await jM(v)});for(let[v,w]of Object.entries(x.tones))g[v]={mesh:x.meshes[v],material:await ZM(w,i.find(S=>v.startsWith(S.id)))};if(n!==Ds)return;Te.show(g,x.H),Ft?.jewel==="belt"&&!g[Ft.id]&&ze("Your top hangs over the belt. Turn on Tuck in to see it.");let b=i.map(v=>v.color).filter(Boolean).sort((v,w)=>Md(w)-Md(v))[0];zi.style.setProperty("--tint",C0(b))}catch(o){n===Ds&&Jt(o)}finally{clearTimeout(r),n===Ds&&Wo.classList.remove("on")}}var ln=(n,t,e,i)=>A("div.group",{role:"group","aria-label":n},A("div.label",n),A("div.row",Object.entries(t).map(([s,r])=>A("button.chip",{"aria-pressed":String(s===e),onclick:o=>{$o(o),i(s)}},r))));function $o(n){for(let t of n.currentTarget.parentNode.children)t.setAttribute("aria-pressed",String(t===n.currentTarget))}function Ns(n,t,e,i,s){let r=A("input",{type:"color",value:e??"#888888","aria-label":`${n}: any other color`,oninput:o=>{for(let a of o.target.parentNode.children)a.setAttribute("aria-pressed","false");i(o.target.value)}});return A("div.group",{role:"group","aria-label":n},A("div.label",n),A("div.row",t.map((o,a)=>A("button.swatch",{style:`--c:${o}`,"aria-label":s?.[o]??`${n} ${a+1}, ${Je(o)}`,"aria-pressed":String(o===e),onclick:l=>{$o(l),i(o)}})),r))}function Tr(n,t,e,i,s,r,o){let a=A("output",r(s)),l=c=>`--at:${(c-t)/(e-t)*100}%`;return A("label.slider",A("span",n),a,A("input",{type:"range",min:t,max:e,step:i,value:s,style:l(s),oninput:c=>{c.target.style.cssText=l(+c.target.value),a.textContent=r(+c.target.value),o(+c.target.value)}}))}function KM(n,t,e,i){let s=A("output",String(t)),r=o=>()=>{t=Math.min(Math.max(t+o,1),e),s.textContent=t,i(t)};return A("div.toggle",A("span",n),A("span.stepper",A("button",{"aria-label":"One less",onclick:r(-1)},"\u2212"),s,A("button",{"aria-label":"One more",onclick:r(1)},"+")))}var Sc=(n,t,e,i)=>A("label.field",n,A("input",{type:"text",maxlength:60,value:t??"",onchange:s=>e(s.target.value.trim()),...i})),rs=(n,t,e)=>A("label.toggle",A("span",n),A("input",{type:"checkbox",role:"switch",checked:t,onchange:i=>e(i.target.checked)})),I0=(n,t)=>{let e;return(...i)=>{clearTimeout(e),e=setTimeout(()=>n(...i),t)}},Ld=I0(Zt,160),Fs=A("div.board",{hidden:!0}),Gt=A("section.panel"),Ue=A("nav.tabs",{"aria-label":"Fitted"}),pd=(n,t,e,i,s,...r)=>A("label.menu"+n,r,A("select",{"aria-label":t,onchange:o=>s(o.target.value)},e.map(([o,a])=>A("option",{value:o,selected:o===i,disabled:o===null},a))));function le(...n){Fs.hidden=!0,document.getElementById("app").classList.toggle("full",!Ft&&["closet","laundry"].includes(Sr)),Gt.replaceChildren(...n.flat(5).filter(Boolean)),Gt.scrollTop=0,delete Gt.dataset.at;for(let t of Gt.querySelectorAll(".row [aria-pressed=true]"))t.parentNode.scrollLeft=t.offsetLeft-t.parentNode.offsetLeft-(t.parentNode.clientWidth-t.offsetWidth)/2}function QM(){let n=Lt.filter(t=>t.isDirty).length;Ue.replaceChildren(...[["style","Style","body"],["closet","Closet","style"],["laundry","Laundry","laundry"],["me","Me","me"]].map(([t,e,i])=>A("button",{"aria-current":t===(Sr==="outfits"?"style":Sr)?"page":void 0,"aria-label":t==="laundry"&&n?`Laundry, ${n} to wash`:void 0,onclick:()=>ve(t)},pe(i),A("span",e),t==="laundry"&&n>0&&A("b.badge2",n))))}function ve(n){Sr=n;let t=Ft;Ft=null,QM(),Ue.hidden=!1,Te.look(),{style:Vn,outfits:r1,closet:B0,laundry:l1,me:tg}[n](),t&&Zt()}var bd=(n,...t)=>A("header.plain",A("h1",n),...t),me=(n,t,...e)=>A("header",t&&A("button.text",{onclick:t},"Back"),A("h1",n),...e);function zc(){let n=new Set($c().map(t=>t.id));Ue.hidden=!0,le(me("Pick pieces",Xo),n.size>0&&A("div.row.tools",Mr("off","Take it all off",()=>{Jc({},qt.isTucked),zc()})),Object.entries(Kl).filter(([t])=>t!=="underwear").map(([t,e])=>{let i=Lt.filter(s=>be(s)===t&&!jc(s)).sort((s,r)=>!!s.isDirty-!!r.isDirty);return i.length?A("div.group."+t,A("h2",e),A("div.row.pieces",i.map(s=>A("button.piece",{"aria-pressed":String(n.has(s.id)),"aria-label":ae(s)+(s.isDirty?", in the laundry":""),onclick:()=>t1(s)},bi(s),Zo(s))))):null}),A("button.wide",{onclick:xn},pe("plus"),"Add something"),A("div.bar",A("button.main",{onclick:Xo},"Done")))}var Xo=()=>ve("style"),Mr=(n,t,e)=>A("button.chip",{onclick:e},pe(n),t),Zo=n=>(n.isDirty||n.isLoved)&&A("span.marks",n.isDirty&&pe("laundry"),n.isLoved&&pe("loved")),wr=[];function Jc(n,t){return wr.push({worn:qt.worn,isTucked:qt.isTucked}),wr.length>30&&wr.shift(),qt.worn=n,qt.isTucked=t,cn(),Zt()}function P0(){let n=wr.pop();Object.assign(qt,n),cn(),De=[],Vn(),Zt()}function Dd(n,t){let e={...qt.worn},i=Le(n);return t?(e[i]=n.id,i==="dress"&&(delete e.top,delete e.bottom),(i==="top"||i==="bottom")&&delete e.dress,e):(delete e[i],e)}function t1(n){qt.worn[Le(n)]===n.id?(Hn.delete(n.id),D0(n)||Us.add(Le(n))):Us.delete(Le(n)),Jc(Dd(n,qt.worn[Le(n)]!==n.id),qt.isTucked);let t=Gt.scrollTop,e=[...Gt.querySelectorAll(".pieces")].map(i=>i.scrollLeft);zc(),Gt.scrollTop=t,Gt.querySelectorAll(".pieces").forEach((i,s)=>{i.scrollLeft=e[s]??0})}async function L0(){try{await Pd;let n=Te.snap(1080,1620);await ig(await new Promise(t=>n.toBlob(t,"image/jpeg",.92)),"My outfit.jpg")}catch(n){Jt(n)}}var m0={outer:[[3,4,52,50]],top:[[10,4,60,48],[45,8,44,42]],dress:[[16,4,56,80],[46,6,48,76]],bottom:[[28,44,46,53],[36,44,42,53]],hat:[[74,5,22,14],[76,52,21,12]],shoes:[[4,72,32,22]],socks:[[79,82,16,14]]};function e1(n){let t=n.some(r=>be(r)==="outer"),e=n.filter(r=>r.jewel),i=!n.some(r=>["top","dress","outer"].includes(be(r))),s=(r,[o,a,l,c])=>A("div",{style:`left:${o}%;top:${a}%;width:${l}%;height:${c}%`},bi(r));Fs.replaceChildren(...["outer","dress","bottom","top","hat","shoes","socks"].flatMap(r=>{let o=n.find(a=>be(a)===r);return o?[s(o,i&&r==="bottom"?[36,10,58,76]:m0[r][t?1:0]??m0[r][0])]:[]}),...e.map((r,o)=>s(r,e.length<2?[77,66,20,14]:[73+o%2*13,65+Math.floor(o/2)*8,12,7.5])))}var Nd=["bag","sunglasses","belt","scarf","other"],n1={neck:"necklace",wrist:"bracelet",ears:"earrings",eyes:"sunglasses"},Hc,zo=n=>{let t=n.shoe?wi(n):n.jewel?n1[Le(n)]??Le(n):Yu(n,Hc)?"joggers":n.kind,e=n.jewel?void 0:qm(n,t,Hc),[,i,s]=Mo[e]??[],r=n.color??yn(n).main;return{...i1(n),kind:t,sort:e,formal:i,vibe:s,color:r,tones:[r,...n.photo&&!n.isPlain?n.tones??[]:[]]}},i1=n=>({id:n.id,slot:be(n),length:n.length,pattern:n.shoe||n.jewel?void 0:n.pattern,fit:n.fit,isClean:!n.isDirty,isLoved:!!n.isLoved,daysAgo:n.lastWorn?Math.max(0,Math.round((new Date(qo()+"T12:00")-new Date(n.lastWorn+"T12:00"))/864e5)):void 0});var Hn=new Set,Us=new Set,D0=n=>["top","bottom","dress"].includes(Le(n)),De=[],Bn=0,s1=()=>Object.values(qt.worn).filter(n=>Lt.some(t=>t.id===n)),Tc=n=>({ids:n,why:Wu(n.map(t=>zo(Lt.find(e=>e.id===t))))}),md=(n,t)=>String([...n].sort())===String([...t].sort());function Vn(){let n=qt.idea??={occasion:"everyday",weather:"mild",isBoard:!1},t=Gt.dataset.at==="style"?Gt.scrollTop:0,e=Gt.querySelector(".cards")?.scrollLeft??0,i=()=>Math.floor(Math.random()*1e9)+1,s=()=>Jc(Object.fromEntries(De[Bn].ids.map(_=>Lt.find(R=>R.id===_)).filter(Boolean).map(_=>[Le(_),_.id])),qt.isTucked),r=(_,R)=>{for(let P of Hn)Lt.some(D=>D.id===P&&!D.isDirty)||Hn.delete(P);let T=Gu(Lt.filter(P=>!Us.has(Le(P))||Hn.has(P.id)).map(zo),{...n,locked:Hn,seed:_,votes:qt.votes});De=R?[R,...T.filter(P=>!md(P.ids,R.ids))]:T,Bn=0,De.length&&!R&&s()},o=s1();(!De[Bn]||!md(De[Bn].ids,o))&&r(0,o.length?Tc(o):null);let a=()=>{if(Bn+1<De.length)Bn++,s();else{let _=De[Bn]?.ids;r(i()),_&&De.length<2&&De[0]&&md(De[0].ids,_)&&ze(`That is the only fit for ${Cs[n.occasion].toLowerCase()} with what is clean.`)}Vn()},l=(_,R)=>{n[_]=R,_==="weather"&&Us.clear(),cn(),r(0),!De.length&&o.length&&r(0,Tc(o)),Vn()},c=De.length?De[Bn].ids.map(_=>Lt.find(R=>R.id===_)).filter(Boolean):[],u=c.map(zo),d=(_,R)=>{let T=c.flatMap(P=>P!==_?[P.id]:R?[R]:[]);Hn.delete(_.id),R?Hn.add(R):Us.add(Le(_)),r(0,Tc(T)),s(),Vn()},h=_=>{let R=Hn.has(_.id),T=Lt.filter(P=>P.id!==_.id&&!P.isDirty&&Le(P)===Le(_));return A("div.card",Id(_,A("button.see",{"aria-label":`Look closer at ${ae(_)}`,onclick:()=>Te.look(be(_))}),A("button.lock",{"aria-pressed":String(R),"aria-label":`Keep ${ae(_)} in every outfit`,onclick:()=>{R?Hn.delete(_.id):Hn.add(_.id),r(0,De[Bn]),Vn()}},pe(R?"lock":"open")),_.isDirty&&Zo({isDirty:!0}),!D0(_)&&A("button.takeoff",{"aria-label":`Take off ${ae(_)}`,onclick:()=>d(_,"")},"\xD7"),T.length>0&&pd(".swap",`Swap ${ae(_)}`,[[null,"Swap it for"],...T.map(P=>[P.id,ae(P)])],null,P=>d(_,P),pe("swap"))),A("span.name",ae(_)))},f=_=>String(_.filter(R=>{let T=Lt.find(P=>P.id===R);return T&&!T.jewel&&T.kind!=="socks"}).sort()),x=f(c.map(_=>_.id)),y=(qt.votes??[]).find(_=>f(_.ids)===x)?.v,p=_=>{qt.votes=[...(qt.votes??[]).filter(T=>f(T.ids)!==x),...y===_?[]:[{ids:c.map(T=>T.id),v:_}]].slice(-300),cn();let R=_<0&&y!==_;ze(y===_?"Taken back.":R?"Got it. You will not get this one again, and fewer like it.":"Got it. More like this one."),R?(r(0),De.length||r(0,Tc(c.map(T=>T.id)))):r(0,De[Bn]),Vn()},g=(_,R,T)=>A("button",{"aria-pressed":String(y===_),"aria-label":T,onclick:()=>p(_)},pe(R)),b=Fm(u,n.occasion),v=[...Us].filter(_=>Lt.some(R=>Le(R)===_&&!R.isDirty)),w=_=>A("p.note",pe("note"),_),S=Om(Lt.map(zo),n.occasion),M=(_,R,T)=>A("button",{"aria-pressed":String(n.isBoard===_),"aria-label":T,onclick:P=>{$o(P),n.isBoard=_,cn(),Fs.hidden=!_||!c.length}},pe(R));le(A("header",pd(".title","Today's style",Object.entries(Cs),n.occasion,_=>l("occasion",_),A("h1",Cs[n.occasion]),pe("down")),A("div.mode",{role:"group","aria-label":"Show"},M(!0,"style","Clothes"),M(!1,"body","On me"))),A("div.weather",pd(".pill","Weather",Object.entries(pc),n.weather,_=>l("weather",_),pe(n.weather),pc[n.weather],pe("down")),De.length>1&&A("span.soft",`Fit ${Bn+1} of ${De.length}`),c.length>1&&A("div.vote",g(1,"good","I like this outfit"),g(-1,"bad","I do not like this outfit"))),c.length?[A("div.row.cards",c.map(h),A("button.card",{onclick:()=>{zc(),Gt.querySelector(".jewelry")?.scrollIntoView()}},A("div.shot",pe("idea")),A("span.name","Jewelry and bags"))),A("p.why",De[Bn].why),A("h2","How to wear it"),A("ul.tips",km(u,n.occasion).map(_=>A("li",pe("idea"),_))),!c.some(_=>_.shoe)&&w(Lt.some(_=>_.shoe)?"No clean shoes for this one.":"Add your shoes and I will pick those too."),Bm(u)&&Lt.some(_=>_.kind==="socks")&&w("No clean socks left."),b.length>0&&w(`Not usual for ${Cs[n.occasion].toLowerCase()}: ${b.map(_=>ae(Lt.find(R=>R.id===_.id))).join(", ")}.`),v.length>0&&A("button.wide",{onclick:()=>{Us.clear(),r(0),Vn()}},"Put back what I took off"),S.length>0&&w(`Not in your closet yet for the full ${Cs[n.occasion].toLowerCase()} look: ${S.join(", ")}.`)]:[A("p.empty",Um(Lt.map(zo))??"Nothing clean fits that. Let go of a piece you kept, or do the laundry."),A("div.actions",Hn.size>0&&A("button.wide",{onclick:()=>{Hn.clear(),Vn()}},"Keep nothing"),Lt.some(_=>_.isDirty)&&A("button.wide",{onclick:()=>ve("laundry")},pe("laundry"),"Open the laundry"),A("button.wide",{onclick:xn},pe("plus"),"Add clothes"))],u.some(_=>_.slot==="top")&&u.some(_=>_.slot==="bottom")&&rs("Tuck in",qt.isTucked,_=>{qt.isTucked=_,cn(),Zt()}),A("div.row.tools",Mr("style","Pick pieces",zc),c.length>0&&Mr("plus","Save outfit",o1),Mr("outfits","Saved outfits",()=>ve("outfits")),wr.length>0&&Mr("undo","Undo",P0),c.length>0&&Mr("share","Share",L0)),c.length>0&&A("div.bar",A("button.next",{onclick:a},pe("arrow"),"Next fit"),A("button.main",{onclick:()=>Ud(Xo)},"Wear this"))),Gt.dataset.at="style",Gt.scrollTop=t;let m=Gt.querySelector(".cards");m&&(m.scrollLeft=e),e1(c.filter(_=>!(Zc()&&be(_)==="outer"))),Fs.hidden=!n.isBoard||!c.length,N0=a}var N0=()=>{},wd;Fs.addEventListener("pointerdown",n=>{wd=n.clientX});Fs.addEventListener("pointerup",n=>{wd-n.clientX>40?N0():n.clientX-wd>40&&wr.length&&P0()});var g0=n=>ic("outfits",n).then(()=>{os=n}),U0=n=>Object.values(n.worn).map(t=>Lt.find(e=>e.id===t)).filter(Boolean);function r1(){le(me("Saved outfits",Xo),os.length?A("div.grid.outfits",os.map(n=>{let t=U0(n).some(e=>e.isDirty);return A("button.tile",{"aria-label":n.name+(t?", something is in the laundry":""),onclick:()=>{Te.look(),Jc({...n.worn},n.isTucked),F0(n)}},A("img",{src:n.pic,alt:""}),A("span",n.name),Zo({isDirty:t}))})):A("p.empty","No saved outfits yet. Dress yourself under Style, then tap Save outfit."))}async function o1(){let n=Object.fromEntries(Object.entries(qt.worn).filter(([,t])=>Lt.some(e=>e.id===t)));Zc()&&(Bc=null,Zt());try{await Pd,F0({id:Cr(),name:"",worn:n,isTucked:qt.isTucked,pic:Te.snap(300,450).toDataURL("image/jpeg",.85),added:Date.now()},!0)}catch(t){Jt(t)}}function F0(n,t){Ue.hidden=!0;let e=U0(n),i=Object.keys(n.worn).length-e.length,s=e.filter(c=>c.isDirty),r=`Outfit ${os.length+1}`,o=A("input",{type:"text",maxlength:60,value:n.name,placeholder:t?r:n.name}),a=()=>ve(t?"style":"outfits"),l=async c=>{let u=c.currentTarget,d={...n,name:o.value.trim()||n.name||r};u.disabled=!0;try{await g0(t?[d,...os]:os.map(h=>h.id===n.id?d:h)),ze(`${d.name} is saved.`),ve("outfits")}catch(h){u.disabled=!1,Jt(h)}};le(me(t?"Save outfit":n.name,a),s.length>0&&A("div.notice",{role:"note"},A("p",`In the laundry: ${s.map(ae).join(", ")}.`)),i>0&&A("div.notice",{role:"note"},A("p",`${i===1?"One piece is":i+" pieces are"} no longer in your closet.`)),A("label.field","Name",o),A("div.grid",e.map(c=>A("div.tile.still",bi(c),A("span",ae(c)),Zo(c)))),A("div.actions",A("button.main.wide",{onclick:l},t?"Save outfit":"Save the name"),!t&&[A("div.two",A("button",{onclick:()=>Ud(a)},"Wore this today"),A("button",{onclick:L0},"Share")),A("button.wide",{onclick:Xo},"Change it under Style"),A("button.danger.wide",{onclick:async()=>{if(confirm(`Delete ${n.name}? The clothes stay in your closet.`))try{await g0(os.filter(c=>c.id!==n.id)),ve("outfits")}catch(c){Jt(c)}}},"Delete outfit")]))}function qo(n=0){let t=new Date;return t.setDate(t.getDate()+n),[t.getFullYear(),t.getMonth()+1,t.getDate()].map(e=>String(e).padStart(2,"0")).join("-")}var a1=n=>n.wears?`Worn ${n.wears===1?"once":n.wears+" times"}, last ${n.lastWorn===qo()?"today":n.lastWorn===qo(-1)?"yesterday":"on "+new Date(n.lastWorn+"T12:00").toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}`:"Not worn yet";async function O0(n){await oc(n),Lt=Lt.map(t=>n.find(e=>e.id===t.id)??t)}function Ud(n,t=$c(),e=n){Ue.hidden=!0;let i=new Set(t.filter(s=>s.isDirty||["top","dress","socks","underwear"].includes(be(s))||s.kind==="leggings").map(s=>s.id));le(me("Wore this today",n),A("p.small","What goes in the laundry now?"),t.filter(s=>!s.jewel&&!s.shoe).map(s=>rs(ae(s),i.has(s.id),r=>{r?i.add(s.id):i.delete(s.id)})),A("div.actions",A("button.main.wide",{onclick:async s=>{let r=s.currentTarget,o=qo();r.disabled=!0;try{await O0(t.map(a=>({...a,isDirty:i.has(a.id),wears:(a.wears??0)+(a.lastWorn===o?0:1),lastWorn:o}))),ze("Saved."),e()}catch(a){r.disabled=!1,Jt(a)}}},"Save")))}var k0=n=>O0(n.map(t=>({...t,isDirty:!1})));function l1(){let n=()=>ve("laundry"),t=Lt.filter(a=>a.isDirty).sort((a,l)=>(l.lastWorn??"").localeCompare(a.lastWorn??"")),e=new Set;if(!t.length)return le(bd("Laundry"),A("p.empty",pe("laundry"),A("strong","Hamper's empty"),"Everything you own is clean."));let i=A("button.main",{disabled:!0,onclick:async a=>{a.currentTarget.disabled=!0;try{await k0(t.filter(l=>e.has(l.id))),ze(`${Go(e.size,"piece is","pieces are")} clean again.`),n()}catch(l){Jt(l),n()}}}),s=A("button.round",{onclick:()=>{let a=e.size===t.length;for(let l of t)a?e.delete(l.id):e.add(l.id);for(let l of o.children)l.setAttribute("aria-pressed",String(!a));r()}}),r=()=>{i.disabled=!e.size,i.textContent=e.size?`Washed ${e.size}`:"Washed";let a=e.size===t.length;s.replaceChildren(pe(a?"off":"all")),s.setAttribute("aria-label",a?"Select none":"Select all")},o=A("div.grid",t.map(a=>A("button.tile",{"aria-pressed":"false","aria-label":ae(a),onclick:l=>{e.has(a.id)?e.delete(a.id):e.add(a.id),l.currentTarget.setAttribute("aria-pressed",String(e.has(a.id))),r()}},Id(a),A("span",ae(a)))));le(bd("Laundry",s),A("p.sum",`${t.length} to wash`),A("p.soft","Tap what you washed. It goes back in your closet."),o,A("div.bar",A("label.button",pe("scan"),"Scan bed",A("input",{type:"file",accept:"image/*",multiple:!0,onchange:a=>{let l=[...a.target.files];a.target.value="",l.length&&c1(l,n)}})),i)),r()}var gd=new Map;async function Vc(n){let t=n.mine??n;return gd.get(n.id)?.photo!==t.photo&&gd.set(n.id,{photo:t.photo,print:t.photo?nc(await Pe(t.photo)):null}),t.photo&&!t.sight&&(t.sight=await ki(await Pe(t.photo,512)).catch(()=>null),t.sight&&as(n).catch(i=>console.warn(i))),{id:n.id,color:t.color??yn(n)?.main??"#888888",print:gd.get(n.id).print,sight:t.sight,isPants:be(n)==="bottom"?!0:["top","outer","dress"].includes(be(n))?!1:void 0}}async function c1(n,t){let e=Lt.filter(h=>h.isDirty),i=[],s=new Map,r=new Map,o=new Map,a=new Set,l=async h=>{le(me("Clean laundry"),A("div.spinner"),A("p.empty",{role:"status"},"Looking through your laundry"));try{let f=[];for(let g of h)for(let{cut:b}of await Er(g)){let v=de(b,1024),w=_i(v),S=await Sd(v,w);S.isNothing||f.push({id:Cr(),color:w.color,print:nc(v),sight:S.sight,isPants:S.sure>.45&&S.kind?Bi(S.kind):Bi(w.kind),cut:v,src:de(b,200).toDataURL()})}f.length||ze("I couldn't find any clothes in that photo. Leave a gap between the pieces and use more light.");let x=new Set([...s.values()]),y=await Promise.all(e.filter(g=>!x.has(g.id)).map(Vc)),p=await Promise.all(Lt.filter(g=>!g.isDirty&&!g.jewel).map(Vc));for(let[g,b]of Zm(f,y,p,i))s.set(g,b.piece),b.doubt&&r.set(g,b.doubt);for(let g of f)if(!s.has(g.id)){let b=gc(g,p);b&&o.set(g.id,`Looks like your ${Uc(ae(Lt.find(v=>v.id===b.id)))}, already clean`)}i.push(...f)}catch(f){Jt(f)}d()},c=h=>h==="weak"?"Best guess. Is it right?":h==="seen"?"Looks like one from an earlier photo. Is this another one?":`It could also be your ${Uc(ae(Lt.find(f=>f.id===h.clean)))}, which is already clean. Is it this one?`,u=h=>{let f=new Set([...s.values()]),x=y=>{y?s.set(h.id,y):s.delete(h.id),r.delete(h.id),o.delete(h.id),d()};le(me("Which one is it?",d),A("img.big",{src:h.src,alt:"The piece from your photo"}),A("div.grid",e.filter(y=>!f.has(y.id)||s.get(h.id)===y.id).map(y=>A("button.tile",{onclick:()=>x(y.id)},bi(y),A("span",ae(y))))),A("div.actions",A("button.wide",{onclick:()=>x(null)},"None of these"),A("button.wide",{onclick:async()=>{try{let y=await Wc(h.cut,{});s.delete(h.id),r.delete(h.id),Rr([y],d,()=>{a.add(h.id),d()})}catch(y){Jt(y)}}},"Add it as something new")))},d=()=>{Ue.hidden=!0;let h=new Set(i.filter(y=>s.has(y.id)&&!r.has(y.id)).map(y=>s.get(y.id))),f=new Set([...s.values()]),x=e.filter(y=>!f.has(y.id));le(me("Clean laundry",t),!i.length&&A("p.empty","Spread the clothes out on the bed with a gap between them."),i.map(y=>{let p=e.find(b=>b.id===s.get(y.id)),g=r.get(y.id);return A("div.found",A("div.line",A("img",{src:y.src,alt:"From your photo"}),A("span.arrow",pe("next")),p?bi(p):A("span.none","?"),A("span.what",A("strong",a.has(y.id)?"Added to your closet":p?ae(p):"Not in your laundry"),!p&&o.has(y.id)&&A("span.small",o.get(y.id))),!a.has(y.id)&&A("button",{onclick:()=>u(y)},"Change")),p&&g&&A("div.line",A("span.what",c(g)),A("button",{"aria-label":`Yes, it is ${ae(p)}`,onclick:()=>{r.delete(y.id);let b=Gt.scrollTop;d(),Gt.scrollTop=b}},"Yes")))}),r.size>0&&A("p.small","Pieces with a question stay in the laundry until you tap Yes."),i.length>0&&x.length>0&&A("div.group",A("h2","Not seen, still in the laundry"),A("p.small",x.map(ae).join(", "))),A("div.bar",A("label.button","Another photo",A("input",{type:"file",accept:"image/*",multiple:!0,onchange:y=>{let p=[...y.target.files];y.target.value="",p.length&&l(p)}})),A("button.main",{disabled:!h.size,onclick:async y=>{y.currentTarget.disabled=!0;try{await k0(e.filter(p=>h.has(p.id))),ze(`${Go(h.size,"piece is","pieces are")} clean again.`),t()}catch(p){Jt(p),d()}}},h.size?`Put back ${h.size}`:"Put back")))};l(n)}var Cn={words:"",only:"all"};function B0(){let n=Lt.filter(r=>r.isDirty).length,t=Lt.filter(r=>r.reasons?.length).length,e=A("div"),i=Lt.length-n;Cn.only==="weak"&&!t&&(Cn.only="all");let s=()=>{let r=Cn.words.toLowerCase().split(/\s+/).filter(Boolean),o={all:()=>!0,clean:l=>!l.isDirty,dirty:l=>l.isDirty,loved:l=>l.isLoved,weak:l=>l.reasons?.length}[Cn.only],a=Lt.filter(l=>o(l)&&r.every(c=>`${ae(l)} ${l.jewel?yi[l.jewel][0]:l.shoe?qe[wi(l)][0]:Ie[l.kind][0]} ${l.color?Je(l.color):""} ${l.brand??""} ${l.size??""} ${ls(l)?bo[l.pattern]:""}`.toLowerCase().includes(c)));e.replaceChildren(...[...Object.entries(Kl).map(([l,c])=>{let u=a.filter(d=>be(d)===l).reverse();return u.length?A("div.group",A("h2",c,A("span.much",u.length)),A("div.grid",u.map(d=>A("button.tile",{"aria-label":ae(d)+(d.isDirty?", in the laundry":""),onclick:()=>Fd(d)},Id(d,Zo(d)),A("span",ae(d)))))):null}),!a.length&&A("p.empty","Nothing like that in your closet.")].filter(Boolean))};le(bd("Closet",A("button.round",{"aria-label":"Add",onclick:xn},pe("plus"))),Lt.length?[A("p.sum",`${i} of ${Lt.length} clean`),A("progress",{max:Lt.length,value:i,"aria-label":"Clean clothes"}),t>0&&Cn.only!=="weak"&&A("button.notice.wide",{onclick:()=>{Cn.only="weak",B0()}},`${Go(t,"piece needs","pieces need")} a better picture. Tap to see.`),A("label.find",pe("find"),A("input",{type:"search","aria-label":"Search",value:Cn.words,placeholder:"Color, type or name",enterkeyhint:"search",oninput:r=>{Cn.words=r.target.value,s()}})),A("div.hush",ln("Show",{all:"All",clean:"Clean",dirty:"In the hamper",loved:"Favorites",...t>0&&{weak:"Better picture needed"}},Cn.only,r=>{Cn.only=r,s()})),e]:[A("p.empty",pe("style"),A("strong","Nothing in here yet"),"Take a photo of clothes laid flat, several at once is fine, or find the ones you own online."),A("button.main.wide",{onclick:xn},"Add clothes")]),s()}function Fd(n){Ft={...n},Ue.hidden=!0,gn(me(ae(n),()=>ve("closet")),[A("button.main.wide",{onclick:async t=>{t.currentTarget.disabled=!0;try{Ft.count=void 0,await as(Ft),Le(Ft)!==Le(n)&&qt.worn[Le(n)]===n.id&&(delete qt.worn[Le(n)],qt.worn=Dd(Ft,!0),cn()),Lt=Lt.map(e=>e.id===n.id?Ft:e),ve("closet")}catch(e){Jt(e),t.target.disabled=!1}}},"Save"),A("button.wide",{onclick:()=>Ud(()=>Fd(Lt.find(t=>t.id===n.id)),[Lt.find(t=>t.id===n.id)])},"I wore this today"),A("button.danger.wide",{onclick:async()=>{if(confirm(`Delete ${ae(n)}? This can't be undone.`))try{await Sm("g:"+n.id),Lt=Lt.filter(t=>t.id!==n.id);for(let t in qt.worn)qt.worn[t]===n.id&&delete qt.worn[t];await cn(),ve("closet")}catch(t){Jt(t)}}},"Delete")]),Te.look(be(n)),Zt()}function Gc(n,t){if(t.jewel?t.jewel!==n.jewel?(n.jewel=t.jewel,delete n.kind,delete n.shoe,delete n.type,n.color=t.color??(Nd.includes(t.jewel)?n.color??"#6b4a33":nm(n.color??"#e6b554"))):t.color&&(n.color=t.color):t.kind==="shoes"?(n.kind="shoes",delete n.jewel,n.type=t.type??wi(n),n.shoe=t.shoe??Ru(n.type),n.photo||(n.color=null)):t.kind&&(n.color??=yn(n)?.main??br[0],n.kind=t.kind,delete n.jewel,delete n.shoe,delete n.type),ls(n))for(let e of["fit","pattern","length"])t[e]&&(n[e]=t[e]);Yc(n)||(n.length=1)}var Kc=n=>n.style?`${n.brand??""} ${n.style}`.trim():n.name||ae({...n,name:""}),z0=(n,t,e,i)=>A("div.group",{role:"group","aria-label":n},A("div.label",n),A("div.row.pieces",t.map(([s,r,o])=>A("button.piece",{"aria-pressed":String(s===e),"aria-label":r,onclick:a=>{$o(a),i(s)}},o?A("img",{src:o,alt:"",loading:"lazy"}):bi({jewel:s,color:"#6b4a33"}))))),h1=(n,t)=>z0(n.photo?"The closest shape, for the model":"Shape",[...Vi].sort((e,i)=>(i.group===qe[wi(n)][1])-(e.group===qe[wi(n)][1])).map(e=>[e.id,e.name,`data/shoes/${e.id}.webp`]),n.shoe,t);function gn(n,t,e){let i=Ft,s=(l,c,u)=>{i[l]=c,u?Zt():Ld()},r=()=>{let l=Gt.scrollTop;gn(n,t,e),Gt.scrollTop=l},o=l=>{Gc(i,l),r(),Te.look(be(i)),Zt()},a=[n,ls(i)&&d1(i)];if(i.twin&&a.push(A("div.notice",{role:"note"},A("p",i.twin))),i.photo&&a.push(A("img.big",{src:bi(i).src,alt:"Your picture"})),a.push(ln("What is it?",{...Object.fromEntries(Object.entries(Ie).map(([l,c])=>[l,c[0]])),jewel:"Jewelry, bag or other"},i.jewel?"jewel":i.kind,l=>o(l==="jewel"?{jewel:i.jewel??"chainRope"}:l==="shoes"?{kind:l,type:i.type??"sneakers"}:{kind:l}))),i.jewel)a.push(z0(i.photo?"The closest style, for the model":"Style",Object.entries(yi).map(([l,[c]])=>[l,c,l!=="other"&&`data/pic/Accessory-${l}.webp`]),i.jewel,l=>o({jewel:l})),Nd.includes(i.jewel)?Ns("Color",br,i.color,l=>s("color",l)):Ns("Metal",Object.keys(Ql),i.color,l=>s("color",l),Ql));else if(i.shoe)a.push(ln("What kind of shoes?",Object.fromEntries(Object.entries(qe).map(([l,c])=>[l,c[0]])),wi(i),l=>{let c=qe[l][1]!==yn(i).group;i.type=l,c&&(i.shoe=Ru(l),i.isPicked=!1),r(),Zt()}),h1(i,l=>{i.isPicked=!0,s("shoe",l,!0)}),i.photo&&ln("On the model",{photo:"Your picture",plain:"Closest shape, colored"},i.isPlain?"plain":"photo",l=>{s("isPlain",l==="plain",!0),r()}),i.photo&&!i.isPlain?FM(i):A("div.group",A("div.label","Color"),A("div.row",A("button.chip",{"aria-pressed":String(!i.color),onclick:()=>{s("color",null,!0),r()}},"As scanned"))),Ns("Or color them",br,i.color,l=>s("color",l)));else if(!ls(i))a.push(Ns("Color",br,i.color,l=>s("color",l)));else{let l=["checked","striped"].includes(i.pattern);a.push(ln("How does it fit?",{...i.hang&&Bi(i.kind)&&{hang:"Like the picture"},...Object.fromEntries(Object.entries(Cu).map(([c,u])=>[c,u[Bi(i.kind)?0:1]]))},i.hang&&Bi(i.kind)&&!i.isByHand?"hang":i.fit,c=>{i.isByHand=c!=="hang",s("fit",c==="hang"?i.fit:c,!0)})),["jeans","trousers","joggers"].includes(i.kind)&&a.push(Tr("Bottom of the legs",0,1,.1,i.hem??1,c=>c>.95?"As it is":c<.05?"All the way in":`${Math.round((1-c)*100)}% in`,c=>s("hem",c))),Yc(i)&&a.push(Tr("Length",.55,1.3,.05,i.length,c=>c===1?"Usual":c<.75?"Cropped":c<1?"Slightly cropped":"Long",c=>s("length",c))),i.photo?(a.push(ln("Pattern",bo,i.pattern,c=>{i.pattern=c,c==="checked"||c==="striped"?i.isFrontOnly=!1:i.isRedrawn=!1,c==="graphic"&&(i.isFrontOnly=!0),Zt(),r()}),ln("On the model",{photo:"Your picture",...l&&{clean:i.pattern==="checked"?"Clean checks":"Clean stripes"},plain:"Plain color, drawn seams"},i.isPlain?"plain":i.isRedrawn?"clean":"photo",c=>{i.isRedrawn=c==="clean",s("isPlain",c==="plain",!0),r()})),i.isPlain||a.push(!i.back&&!i.isRedrawn&&i.pattern!=="solid"&&rs("The print is only on the front",i.isFrontOnly,c=>s("isFrontOnly",c,!0)),A("button.wide",{onclick:()=>Pc(()=>gn(n,t,e))},"Turn it"),A("div.two",A("button",{onclick:()=>Lc(()=>gn(n,t,e))},"Fix the cut-out"),i.back?A("button",{onclick:()=>{Object.assign(i,{back:null,backSource:null,backAt:null,backPrintAt:void 0}),i.version++,r(),Zt()}},"Remove the back"):A("label.button","Add the back",A("input",{type:"file",accept:"image/*",onchange:async c=>{let u=c.target.files[0];c.target.value="",u&&await x0(u,i,()=>gn(n,t,e))}})),i.back&&A("button",{onclick:()=>Pc(()=>gn(n,t,e),!0)},"Turn the back"),i.back&&A("button",{onclick:()=>Lc(()=>gn(n,t,e),!0)},"Fix the back")),A("div.two",!i.back&&kd(!1,{},c=>x0(c,i,()=>gn(n,t,e)),"Paste the back"),!i.isRedrawn&&A("button",{onclick:()=>y0(()=>gn(n,t,e))},i.back?"Move the front design":"Move the design"),!i.isRedrawn&&i.back&&A("button",{onclick:()=>y0(()=>gn(n,t,e),!0)},"Move the back design")))):a.push(ln("Pattern",bo,i.pattern,c=>{i.pattern=c})),i.kind==="trousers"&&a.push(rs("These are sweatpants",Yu(i,Hc),c=>{i.isSweats=c})),Bi(i.kind)&&(i.isPlain||!i.photo)&&a.push(rs("Cargo pockets",i.isCargo,c=>s("isCargo",c,!0))),(i.isPlain||!i.photo||i.isSolid)&&a.push(Ns("Color",br,i.color,c=>s("color",c)))}i.shoe&&i.photo&&!i.isPlain&&a.push(A("div.two",A("button",{onclick:()=>Pc(()=>gn(n,t,e))},"Turn it"),A("button",{onclick:()=>Lc(()=>gn(n,t,e))},"Fix the cut-out"))),jc(i)&&a.push(A("p.small","This is not shown on the model, but I use it for your outfits.")),e&&i.photo&&i.sight&&!i.isShop&&navigator.onLine?a.push(m1(i)):i.photo&&a.push(A("div.group",A("button.wide",{onclick:()=>Os(Kc(i),!0)},"Find a better picture online"))),i.mine&&a.push(A("button.wide",{onclick:()=>{Object.assign(i,i.mine,{mine:null,tones:void 0,version:i.version+1}),r(),Zt()}},"Go back to my own photo")),Lt.some(l=>l.id===i.id)&&a.push(rs("Favorite",i.isLoved,l=>{i.isLoved=l}),!i.jewel&&!i.shoe&&rs("In the laundry",i.isDirty,l=>{i.isDirty=l}),A("p.small",a1(i))),e&&a.push(KM("How many of these do you have?",i.count??1,40,l=>{i.count=l})),a.push(Sc("Name",i.name,l=>{let c=l&&l!==i.name;i.name=l,c&&o(Fn(l,i.length))},{placeholder:ae({...i,name:""})}),A("details",{open:!!(i.brand||i.size||i.style)},A("summary","Brand, size and tag"),A("label.button","Take a photo of the tag",A("input",{type:"file",accept:"image/*",onchange:l=>{let c=l.target.files[0];l.target.value="",c&&u1(c,i,r)}})),Sc("Brand",i.brand,l=>{i.brand=l}),Sc("Size",i.size,l=>{i.size=l}),Sc("Style number",i.style,l=>{i.style=l}),A("p.small","With a style number, Find it online finds the exact piece.")),A(e?"div.actions.bar":"div.actions",t)),le(a)}async function u1(n,t,e){ze("Reading the tag. The first time takes longer.");try{let i=await ad(await Pe(n,1600)),s=im(i.map(r=>r.text).join(`
`),i.map(r=>r.tall));if(!s.brand&&!s.size&&!s.style)throw new Error("I could not read a brand, size or style number. Hold the phone closer, with more light.");for(let r in s)s[r]&&(t[r]=s[r]);Ft===t&&e(),ze(`Read: ${Object.values(s).filter(Boolean).join(", ")}`)}catch(i){Jt(i)}}function d1(n){if(n.reasons?.length)return A("div.notice",{role:"note"},A("strong",`I don't have a good enough picture of your ${Uc(ae(n))}.`),A("p",n.reasons.join(" ")),A("div.two",Vo("Take another photo",!0),A("button",{onclick:()=>Os(Kc(n),!0)},"Find it online")))}var jo=n=>n?["back","backSource","backAt"]:["photo","source","at"];async function Qc(n,t){let[e,i,s]=jo(t);return{small:await Pe(n[e]),source:n[i]&&n[s]?await Pe(n[i]):null,at:n[s]}}async function Od(n,t,{small:e,source:i,at:s}){let[r,o,a]=jo(t);Object.assign(n,{[r]:await On(e),[o]:i?await On(i):null,[a]:s,version:n.version+1})}async function x0(n,t,e){le(me("One moment"),A("div.spinner"),A("p.empty",{role:"status"},"Cutting it out"));try{let[i]=await Er(n,1);if(!i)throw new Error("I could not find a piece of clothing in that photo.");let s=de(i.cut,1024),r={small:s,source:i.near?de(i.near,1024):null,at:i.cut.at},o=Lu(s);await Od(t,!0,o?zd(r,o):r)}catch(i){Jt(i)}Ft=t,e(),Zt()}function Vo(n,t,e=!1,i=!1,s={}){let r=A("input",{type:"file",accept:"image/*",multiple:e,onchange:async o=>{let a=[...o.target.files];o.target.value="",a.length&&await Bd(a,t?Ft:null,s)}});return A(i?"label.button.main":"label.button",n,r)}var kd=(n,t={},e=s=>Bd([s],n?Ft:null,t),i="Paste picture")=>A("button",{onclick:async()=>{try{let s=await navigator.clipboard.read(),r=s.find(o=>o.types.some(a=>a.startsWith("image/")));if(!r)throw new Error("No picture is copied. Press and hold a picture, tap Copy, then come back. If there is no Copy, take a screenshot and choose it.");await e(await r.getType(r.types.find(o=>o.startsWith("image/"))))}catch(s){Jt(s.name==="NotAllowedError"?new Error("The phone did not allow pasting. Tap Paste when it asks, or choose a saved picture."):s)}}},i);function xn(){Ft=null,Ue.hidden=!0,le(me("Add",()=>ve(Sr)),A("div.choices",A("div.choice",A("strong","Clothes from photos"),A("p","Take a photo, or choose a saved picture or screenshot. I look for the same piece in stores. Your photos stay on this phone."),Vo("Take or choose photos",!1,!0,!0),kd(!1)),A("div.choice",A("strong","Clothes from a store"),A("p","A store picture on a white background looks best."),A("button",{onclick:()=>Os("")},"Find it online")),A("div.choice",A("strong","Shoes"),A("p","Take a photo from the side, and I put it on the closest of 75 real shoes. Or pick one of those."),A("div.two",A("button",{onclick:G0},"Pick shoes"),Vo("Take a photo",!1,!1,!1,{kind:"shoes"}))),A("div.choice",A("strong","Jewelry and bags"),A("p","Chains, bracelets, earrings, watches, bags, belts."),A("div.two",A("button",{onclick:W0},"Pick a piece"),Vo("Take a photo",!1,!1,!1,{jewel:"chainRope"}))),A("div.choice",A("strong","Without a photo"),A("p","Choose the type and color yourself. Good for hats, socks and underwear."),A("button",{onclick:()=>Rr([Mi({kind:"tshirt",color:br[0]})])},"Make a plain piece"))))}var H0=()=>Ne().sex==="Women",th=(n,t)=>`${n}?width=${t}`,Ic=async(n,t)=>{let e=await fetch(th(n,t));if(!e.ok)throw new Error("That picture is gone. Pick another one.");return e.blob()},xd=new Map;async function f1(n){if(n.style||n.name||n.brand)return Kc(n);let t="";return n.photo&&n.pattern==="graphic"&&(t=(await ad(await Pe(n.photo)).catch(()=>[])).filter(e=>e.sure>.85&&/[a-z]{3}/i.test(e.text)).map(e=>e.text).join(" ").split(/\s+/).slice(0,5).join(" ")),`${t} ${n.color?Je(n.color):""} ${n.shoe?qe[wi(n)][0]:n.jewel?yi[n.jewel][0]:n.kind==="trousers"?"pants":Ie[n.kind][0].split(",")[0]}`.trim().toLowerCase()}async function p1(n){let t=await f1(n),e=(await qu(t,H0(),!0)).slice(0,10),i=[];for(let s of e)try{let r=await ki(await Pe(await Ic(s.picture,400),400));i.push({...s,like:vn(r,n.sight)})}catch(r){console.warn(r)}return{words:t,items:i.sort((s,r)=>r.like-s.like).filter(s=>s.like>.7).slice(0,3)}}function m1(n){if(!n.photo||!n.sight||n.isShop||!navigator.onLine)return;xd.has(n.id)||xd.set(n.id,p1(n).catch(e=>(console.warn(e),null)));let t=A("div.group",{role:"status"},A("div.label","Looking for it in stores"));return xd.get(n.id).then(e=>{if(!e?.items.length)return t.replaceChildren(A("button.wide",{onclick:()=>Os(e?.words??Kc(n),!0)},"Find a better picture online"));t.replaceChildren(A("div.label","Is it one of these?"),A("div.row.pieces",e.items.map(i=>A("button.piece",{"aria-label":`${i.brand} ${i.title}`,onclick:()=>V0(i,e.words,!0,ks)},A("img",{src:th(i.picture,300),alt:""})))),A("div.two",A("button",{onclick:()=>Os(e.words,!0)},"Show more")),A("p.small",`Only the words \u201C${e.words}\u201D went online, not your photo.`))}),t}var zn={words:"",items:null,shown:24,top:0};function Os(n,t){let e=Ft,i={isShop:!0,words:n},s=A("input",{type:"search",oninput:h=>{i.words=h.target.value.trim()},onkeydown:h=>{h.key==="Enter"&&(h.preventDefault(),s.blur(),c())},value:n,placeholder:"Such as: Nike Tech joggers black",enterkeyhint:"search"}),r=A("div",{role:"status"}),o=0,a=h=>A("button.tile",{"aria-label":`${h.brand} ${h.title}`,onclick:()=>{zn.top=Gt.scrollTop,V0(h,i.words,t,()=>{Ft=e,Os(s.value.trim(),t)})}},A("img",{src:th(h.picture,500),alt:"",loading:"lazy"}),A("span",h.title),A("small",h.brand)),l=h=>{if(!h.length)return r.replaceChildren(A("p.empty","The stores I ask have nothing like that. Try fewer words, or search Google below."));let f=A("div.grid.finds",h.slice(0,zn.shown).map(a)),x=A("button.wide",{onclick:()=>{let p=zn.shown;zn.shown+=24,f.append(...h.slice(p,zn.shown).map(a)),y(),f.children[p]?.focus({preventScroll:!0})}}),y=()=>{x.hidden=zn.shown>=h.length,x.textContent=`Show more (${h.length-zn.shown} left)`};y(),r.replaceChildren(f,x)},c=async()=>{let h=s.value.trim(),f=++o;if(h){r.replaceChildren(A("div.spinner"),A("p.empty","Asking the stores"));try{let x=await qu(h,H0());f===o&&(zn={words:h,items:x,shown:24,top:0},l(x))}catch(x){f===o&&r.replaceChildren(A("p.empty",x.message))}}},u=()=>{let h=s.value.trim();h&&window.open("https://www.google.com/search?udm=2&q="+encodeURIComponent(h+" product front white background"),"_blank","noopener")},d=()=>{let h=s.value.trim();window.open(h?`https://us.shein.com/pdsearch/${encodeURIComponent(h)}/`:"https://us.shein.com/","_blank","noopener")};le(me("Find it online",()=>{t?(Ft=e,ks()):xn()}),A("label.field","What is it? The brand and the color help.",s),A("button.main.wide",{onclick:c},"Search stores"),r,A("details",A("summary","Not there? Try SHEIN or any picture"),A("ol.steps",A("li","Pick a picture of only the piece, from the front, on white."),A("li","Press and hold it, then tap Copy or save it. Or take a screenshot."),A("li","Come back here and paste or choose it.")),A("div.two",A("button",{onclick:u},"Search Google"),A("button",{onclick:d},"Look on SHEIN"),kd(t,i),Vo("Choose a picture",t,!1,!1,i))),A("p.small","Only the words go online, never your photos.")),n&&zn.words===n&&zn.items?(l(zn.items),Gt.scrollTop=zn.top):n&&c()}var g1=n=>{let t=Et(n).getImageData(0,0,n.width,n.height).data;return{isWhole:r0(t,n.width,n.height),sides:s0(t,n.width,n.height)}},x1=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0)>.55;async function V0(n,t,e,i){let s=Ft;Ue.hidden=!0,le(me("One moment"),A("div.spinner"),A("p.empty",{role:"status"},"Getting the pictures"));let r=n.pictures,o="front",a,l,c=["shoes"].includes(Fn(n.title).kind)||Fn(n.title).jewel,u=new Map,d=r.map(p=>A("button.tile",{onclick:()=>{f=!0,o==="front"?(a=p,l===p&&(l=null)):(l=l===p?null:p,a===p&&(a=null)),x()}},A("img",{src:th(p,500),alt:""}),A("span",""))),h=A("button.main",{onclick:()=>y()},"Use it"),f=!1,x=()=>{d.forEach((p,g)=>{let b=r[g]===a?"Front":r[g]===l?"Back":"";p.lastChild.textContent=b,p.setAttribute("aria-pressed",String(!!b)),p.setAttribute("aria-label",`Picture ${g+1}${b?", "+b:""}`)}),h.disabled=!a};a=r[0];let y=async()=>{h.disabled=!0,h.textContent="Getting it";try{let p,g=!1,b=async S=>{let M=await Ic(S,1200);if(c||!(u.get(S)??await Oi().then(async _=>Rs(await ki(await Pe(M,512)),_)).catch(()=>({}))).isWorn)return M;h.textContent="Taking it off the model";let m=await d0(await Pe(M,1200),Ie[Fn(n.title).kind??s?.kind??"tshirt"][1],_=>Ie[_]?.[1]).catch(_=>{console.warn(_)});return m&&S===a&&(p=cm(m),g=!0),m?On(m):M},v=await b(a),w=l&&!c?await b(l):null;Ft=s,await Bd([v],e?s:null,{isShop:!0,words:n.title,brand:/^(kith|undefeated|politics|feature)$/i.test(n.brand)?"":n.brand,back:w,hang:p,isOff:g})}catch(p){Jt(p)}h.disabled=!1,h.textContent="Use it"};if(le(me("Pick the picture",i),A("p",A("strong",n.title)),A("p.small",c?"Pick one from the side.":"A picture of only the piece works best. If somebody wears it, I take it off them."),!c&&ln("Tap a picture for",{front:"The front",back:"The back"},o,p=>{o=p}),A("div.grid.finds",d),A("div.bar",h)),x(),c){if(Fn(n.title).kind!=="shoes"||r.length<2)return;try{let p=0;for(let g of r.slice(0,8)){let b=await Pe(await Ic(g,400),400),v=await M1(b);if(f||!Gt.contains(d[0]))return;v>p+.1&&(p=v,a=g,x())}}catch(p){console.warn(p)}return}try{let p=await Oi();for(let _ of r.slice(0,7)){let R=await Pe(await Ic(_,400),400),T=ee(R.width/2,R.height/2),P=await ki(R);Et(T).drawImage(R,-R.width/4,-R.height/4),u.set(_,{...Rs(P,p),back:jm(P,p),print:nc(T),...g1(R)})}if(f||!Gt.contains(d[0]))return;let g=[...u].filter(([,_])=>!_.isNothing&&_.kind!=="shoes"&&!_.jewel).filter(([,_],R,T)=>!T.some(([P])=>P===r[0])||x1(_.print,u.get(r[0]).print)),b=u.get(r[0]),v=g.filter(([,_])=>_.isWorn||(b.isWorn?_.isWhole:_.sides.every((R,T)=>Math.abs(R-b.sides[T])<8))),w=v.length?v:g,S=w.filter(([,_])=>!_.isWorn),M=(S.length?S:w).sort((_,R)=>_[1].back-R[1].back);S.length&&!(S.some(([_])=>_===r[0])&&b.back-M[0][1].back<.03)&&(a=M[0][0]);let m=M.find(([_])=>_===a);m&&M.at(-1)[1].back-m[1].back>.02&&(l=M.at(-1)[0]),x()}catch(p){console.warn(p)}}function G0(){let n=[...new Set(Vi.map(t=>t.group))];le(me("Pick shoes",xn),n.map(t=>A("div.group",A("h2",t),A("div.grid",Vi.filter(e=>e.group===t).map(e=>A("button.tile",{onclick:()=>Rr([Mi({kind:"shoes",shoe:e.id,color:null})],G0)},A("img",{src:`data/shoes/${e.id}.webp`,alt:"",loading:"lazy"}),A("span",e.name)))))))}function W0(){le(me("Pick a piece",xn),A("div.grid",Object.entries(yi).map(([n,[t]])=>A("button.tile",{onclick:()=>Rr([Mi({jewel:n,color:n==="sunglasses"?"#1b1b1d":n==="scarf"?"#732a37":Nd.includes(n)?"#6b4a33":"#e6b554"})],W0)},n==="other"?bi({jewel:n,color:"#6b4a33"}):A("img",{src:`data/pic/Accessory-${n}.webp`,alt:"",loading:"lazy"}),A("span",t)))))}var Mi=n=>({id:Cr(),name:"",fit:"regular",length:1,core:.6,photo:null,isPlain:!1,isFrontOnly:!1,isSolid:!1,isCargo:!1,isRedrawn:!1,isClean:!1,isNeat:!0,hang:void 0,mesh:void 0,isByHand:!1,pattern:"solid",brand:"",size:"",style:"",back:null,mine:null,version:0,reasons:[],added:Date.now(),...n}),ks=()=>{};async function X0(n){let t=n.flatMap(({count:e=1,twin:i,...s})=>Array.from({length:e},(r,o)=>({...s,id:o?Cr():s.id,added:Date.now()+o})));await oc(t),Lt.push(...t),navigator.storage?.persist?.()}function Rr(n,t=xn,e,i){if(n.length>1)return q0(n,t,i);let s=()=>{Ft?.photo&&!confirm("Leave without adding it?")||(Ft=null,Zt(),t())};ks=()=>{Ft&&(Ue.hidden=!0,gn(me("Looks right?",s),[A("button.main.wide",{onclick:async r=>{let o=r.currentTarget,a=Ft;o.disabled=!0;try{await X0([a])}catch(l){return o.disabled=!1,Jt(l)}if(Ft=null,ze(`${ae(a)} is in your closet.`),e)return Zt(),e();y1(a),Te.look(),ve("style"),Zt()}},"Add to closet")],!0))},Ft=n[0],ks(),Te.look(be(Ft)),Zt()}function q0(n,t,e){let i=new Set(n.filter(o=>o.twin).map(o=>o.id)),s=()=>{Ft=null,Ue.hidden=!0;let o=n.filter(c=>!i.has(c.id)),a=o.reduce((c,u)=>c+(u.count??1),0),l=o.filter(c=>c.reasons.length).length;le(me(`I found ${n.length}`,()=>{confirm("Leave without adding these?")&&(Zt(),t())}),A("p.small","Tap a piece to see it on the model and change it."),n.map(c=>A("div.found",A("div.line",A("button.piece",{"aria-label":`Check ${ae(c)}`,onclick:()=>r(c)},bi(c)),A("button.what",{onclick:()=>r(c)},A("strong",ae(c)+(c.count>1?` \xD7 ${c.count}`:"")),A("span.small",c.twin??(c.reasons.length?`Needs a better picture. ${c.reasons.join(" ")}`:"Good picture. It will look right on the model."))),A("input.switch",{type:"checkbox",role:"switch",checked:!i.has(c.id),"aria-label":`Add ${ae(c)}`,onchange:u=>{u.target.checked?i.delete(c.id):i.add(c.id);let d=Gt.scrollTop;s(),Gt.scrollTop=d}})))),e&&A("button.wide",{onclick:()=>j0(e,s,n)},"Something missing? Tap it in the photo"),l>0&&A("p.small",`${Go(l,"piece needs","pieces need")} a better picture. You can add ${l===1?"it":"them"} now and fix the picture later.`),A("div.bar",A("button.main",{disabled:!a,onclick:async c=>{c.currentTarget.disabled=!0;try{await X0(o),ze(`${Go(a,"piece is","pieces are")} in your closet.`),Te.look(),Cn.only="all",Cn.words="",ve("closet"),Zt()}catch(u){Jt(u),s()}}},a?`Add ${a} to closet`:"Add to closet")))},r=o=>{Ft=o;let a=()=>{Ft=null,Zt(),s()};ks=()=>{Ue.hidden=!0,gn(me("Looks right?",a),[A("button.main.wide",{onclick:()=>{i.delete(o.id),a()}},"Yes, next")],!0)},ks(),Te.look(be(o)),Zt()};s(),Zt()}function y1(n){qt.worn=Dd(n,!0),cn()}var Gn,ko=new Map;function Yo(n,t=!1){Gn||(Gn=new Worker(new URL("./cut.js",import.meta.url),{type:"module"}),Gn.onmessage=({data:o})=>{let a=ko.get(o.id);ko.delete(o.id),o.error?a?.[1](new Error("The photo could not be cut out. "+o.error)):a?.[0](o.mask)},Gn.onerror=()=>{for(let[,o]of ko.values())o(new Error("The photo could not be cut out. Check your connection the first time."));ko.clear(),Gn=null});let e=ee(320,320),i=Et(e);i.imageSmoothingQuality="high",i.drawImage(n,0,0,320,320);let s=i.getImageData(0,0,320,320).data,r=Cr();return new Promise((o,a)=>{ko.set(r,[o,a]),Gn.postMessage({id:r,pixels:s,isQuick:t},[s.buffer])})}function eh(n,t){let e=ee(t.w,t.h);return Et(e).drawImage(n,-t.x,-t.y),e}function _1(n,t){let e=[],i=A("div.fix",n),s=ee(n.width,n.height),r={cut:null,mode:1,points:e};s.className="over",i.append(s);let o=0;return r.view=i,r.reset=()=>{e.length=0,r.cut=null,Et(s).clearRect(0,0,s.width,s.height),r.changed?.()},i.onclick=async a=>{let l=n.getBoundingClientRect(),c=++o;e.push([(a.clientX-l.left)/l.width,(a.clientY-l.top)/l.height,e.length?r.mode:1]),t.textContent="Looking";try{let u=await Ac(n,e);if(c!==o)return;let d=Ai(n,u.mask,u.w,u.h),h=Et(s);r.cut=kn(d),h.globalCompositeOperation="source-over",h.clearRect(0,0,s.width,s.height),h.fillStyle="rgba(10,10,14,.72)",h.fillRect(0,0,s.width,s.height),h.globalCompositeOperation="destination-out",h.drawImage(d,0,0),t.textContent=r.cut?"Is all of it bright? Tap a part that is missing, or take a part away.":"I found nothing there. Tap the middle of the piece.",r.cut||(e.length=0),r.changed?.()}catch(u){c===o&&(Jt(u),t.textContent="Tap the piece.")}},r}var v1=n=>ln("A tap",{1:"Adds a part",0:"Takes a part away"},"1",t=>{n.mode=+t});async function j0(n,t,e){Ue.hidden=!0;let i;try{i=await Pe(n,1600)}catch(l){return Jt(l)}let s=A("p",{role:"status"},"Tap the piece you want."),r=_1(i,s),o=A("button.main",{disabled:!0,onclick:async()=>{o.disabled=!0,s.textContent="One moment";try{let{x:l,y:c,w:u,h:d}=r.cut.at,h=.1*Math.max(u*i.width,d*i.height),f=Math.max(0,l*i.width-h),x=Math.max(0,c*i.height-h),y={x:f,y:x,w:Math.min(i.width-f,u*i.width+2*h),h:Math.min(i.height-x,d*i.height+2*h)},p=r.cut;p.at={x:(l*i.width-f)/y.w,y:(c*i.height-x)/y.h,w:u*i.width/y.w,h:d*i.height/y.h};let g=await Wc(p,{near:eh(i,y),isOut:!1});if(g.twin)return s.textContent="That looks like the floor or the bed. Tap the middle of a piece.",r.reset();e.push(g),s.textContent=`${ae(g)} is in the list. Tap the next one, or tap Done.`,r.reset(),a.disabled=!1}catch(l){Jt(l),o.disabled=!1}}},"Take this piece"),a=A("button",{disabled:!e.length,onclick:()=>e.length===1?Rr(e):q0(e,xn,n)},"Done");r.changed=()=>{o.disabled=!r.cut},le(me("Tap your clothes",t),s,r.view,v1(r),A("div.bar",a,o))}async function Er(n,t=10){let e=await Pe(n,1600),i=de(e,200),s=Et(i).getImageData(0,0,i.width,i.height).data,r=0;for(let f=3;f<s.length;f+=4)s[f]<40&&r++;if(r>s.length/4*.02){let f=kn(e);return f?[{cut:f,isOut:!1}]:[]}let o=await Yo(e),a=new Be(320,320,Uint8Array.from(o,f=>f>128?1:0)),l=a.pieces(),c=Math.max(l[0]?.dots.length*.18,320*320*.012),u=[],d=l.filter(f=>f.dots.length>c),h=d.length===1&&hd(e,o);if(h){let f=kn(Ls(Ai(e,h.mask,h.w,h.h)));if(f)return[{cut:f,near:e,isOut:!1}]}for(let f of d.slice(0,t)){let x=e.width/320,y=e.height/320,p=.12*Math.max(f.w*x,f.h*y),g=Math.max(0,f.x*x-p),b=Math.max(0,f.y*y-p),v={x:g,y:b,w:Math.min(e.width-g,f.w*x+2*p),h:Math.min(e.height-b,f.h*y+2*p)},w=eh(e,v),S=new Uint8ClampedArray(320*320),M=ee(320,320),m=Et(M).createImageData(320,320);for(let F of f.dots)m.data[F*4+3]=255;Et(M).putImageData(m,0,0);let _=ee(320,320);Et(_).drawImage(M,v.x/x,v.y/y,v.w/x,v.h/y,0,0,320,320);let R=Et(_).getImageData(0,0,320,320).data;for(let F=0;F<S.length;F++)S[F]=R[F*4+3];let T=await Yo(w,Math.min(d.length,t)>3),P=new Be(320,320,Uint8Array.from(T,F=>F>128?1:0)).pieces()[0],D=new Uint8Array(320*320);for(let F of P?.dots??[])D[F]=1;let I=0,k=0;for(let F=0;F<D.length;F++){let N=S[F]>128;N&&D[F]&&I++,(N||D[F])&&k++,!D[F]&&T[F]>128&&(T[F]=0)}I<k*.88&&(T=S);let z=kn(Ls(Ai(w,T),w));z&&u.push({cut:z,near:w,box:v,image:e,isOut:f.x<2||f.y<2||f.x+f.w>318||f.y+f.h>318})}return u}async function Sd(n,t,e){try{let i=await ki(n);return{sight:i,...Rs(i,await Oi(),t,e)}}catch(i){return console.warn(i),{}}}var A1=["topten","drose","aj1","attitude","freestyle","crazy8","ghost","trochilus","tzx","pheehan","zx700","superstar","hiker"];async function M1(n){let t=await Yo(n),e=hd(n,t),i=e?new Be(e.w,e.h,e.mask.map(s=>s>128?1:0)):new Be(320,320,Uint8Array.from(t,s=>s>128?1:0));return Mm(i,e?1:n.height/n.width)}async function Wc(n,{near:t,isOut:e,hint:i={}}){let s=de(n,1024),r=t?de(t,1024):null,{at:o}=n,a=await Sd(s,{},i),l=i.kind==="shoes"||i.jewel||a.sure>.45&&(a.jewel||!["top","bottom","dress","outer"].includes(Ie[a.kind]?.[1])),c=l||i.isShop?0:Lu(s);c&&({small:s,source:r,at:o}=zd({small:s,source:r,at:o},c),Math.abs(c)>45&&(a=await Sd(s,{},i)));let u=_i(s,void 0,i.isShop),d=a.sight?Rs(a.sight,await Oi(),u,i):{},h=d.sure>.45||Ie[d.kind]?.[1]===Ie[u.kind][1];l||(u=_i(s,i.kind??(h?d.kind:void 0),i.isShop));let f=l?[]:u.reasons.filter(b=>!i.isShop||!b.startsWith("It is folded")),x=a.isWorn&&!i.isOff;x&&i.isShop&&f.push("Somebody is wearing it. A picture of only the piece works better."),e&&f.push("Part of it is outside the photo.");let y=h&&d.pattern?d.pattern:u.isSolid||Bi(u.kind)?"solid":"graphic";y!=="solid"&&(u.isSolid=!1);let p=Mi({...u,reasons:f,sight:a.sight,pattern:y,isFrontOnly:["graphic","solid"].includes(y),isClean:!!i.isShop,hang:i.hang,isPlain:!i.isShop&&u.isSolid&&(Bi(u.kind)||f.length>0),photo:await On(s),source:r?await On(r):null,at:o});delete p.isCuffed,p.tones=ec(s),l&&Gc(p,a.kind==="shoes"?{kind:"shoes",type:a.type,shoe:a.scans.find(b=>!(A1.includes(b)&&Uu(s))&&Vi.find(v=>v.id===b)?.group===qe[a.type][1])}:a.jewel?{jewel:a.jewel}:a.kind?{kind:a.kind}:i),p.shoe&&(p.isCalm=Uu(s),p.isPlain=!1),p.shoe&&a.sight&&(p.pair=Qu(a.sight)),a.isNothing&&(p.twin="This may not be something to wear. Add it only if it is."),i.words&&(Gc(p,Fn(i.words,p.length)),p.name=Nc(i.words).slice(0,60),["checked","striped"].includes(p.pattern)&&(p.isFrontOnly=!1)),p.shoe&&yn(p).group==="Boots"&&yn(p).high<.85&&s.height>s.width*1.25&&(p.shoe="riding");let g=!l&&!x&&Du(s,p.kind,i.words);return g&&(p.mesh=[p.kind,g],p.length=Math.min(_i(s,g).length,p.kind==="cropTop"?.7:1.4)),p}function b1(n,...t){let e=t.map(({box:o,cut:a})=>({cut:a,x:o.x+a.at.x*o.w,y:o.y+a.at.y*o.h,w:a.at.w*o.w,h:a.at.h*o.h})),i=Math.min(...e.map(o=>o.x)),s=Math.min(...e.map(o=>o.y)),r=ee(Math.max(...e.map(o=>o.x+o.w))-i,Math.max(...e.map(o=>o.y+o.h))-s);for(let o of e)Et(r).drawImage(o.cut,o.x-i,o.y-s,o.w,o.h);return Object.assign(r,{at:{x:i/n.width,y:s/n.height,w:r.width/n.width,h:r.height/n.height}})}async function Bd(n,t,e={}){let i=Gt.firstChild&&[...Gt.childNodes],s=A("p.empty",{role:"status"},"Cutting it out. The first time takes longer.");le(me("One moment"),A("div.spinner"),s);let r=[];try{for(let[l,c]of n.entries()){n.length>1&&(s.textContent=`Photo ${l+1} of ${n.length}`);let u=await Er(c);Gn?.terminate(),Gn=null,vc();let d=[];for(let{cut:h,near:f,isOut:x,box:y,image:p}of u){let g=t?void 0:e.words;if(d.push(await Wc(h,{near:f,isOut:x,hint:t?{kind:t.kind,jewel:t.jewel,isShop:e.isShop,hang:e.hang,isOff:e.isOff}:{...e,words:g}})),e.isShop||e.jewel||e.kind&&e.kind!=="shoes"||t&&!t.shoe)break;let b=d.at(-1),v=y&&b.shoe&&b.sight?d.findIndex(w=>w!==b&&w.shoe&&w.box&&vn(w.sight,b.sight)>.8):-1;if(b.shoe&&Object.assign(b,{box:y,cut:h}),v>=0){let w=d[v],S=b1(p,w,b);d.pop(),d[v]=await Wc(S,{near:p,isOut:!1,hint:{...e,words:g,kind:"shoes"}}),d[v].pair=9}}for(let h of d)delete h.box,delete h.cut;r.push(...t?d.slice(0,1):d)}if(!r.length){if(t||e.isShop)throw new Error("I could not find a piece of clothing in that photo. Try it on a plain floor, in good light.");return j0(n[0],xn,[])}if(e.brand&&(r[0].brand=e.brand),e.back&&ls(r[0])){let[l]=await Er(e.back,1).catch(c=>(console.warn(c),[]));l&&await Od(r[0],!0,{small:de(l.cut,1024),source:l.near?de(l.near,1024):null,at:l.cut.at})}if(!t){let l=await Promise.all(Lt.filter(c=>!c.jewel&&!c.shoe&&(c.mine??c).photo).map(c=>Vc(c).catch(u=>{console.warn(u)}))).then(c=>c.filter(Boolean));for(let c of r.filter(ls)){let u=await Vc(c),d=gc(u,l.filter(h=>h.isPants===u.isPants));d&&Is(u,d)<Do*.5&&(c.twin=`Looks like your ${Uc(ae(Lt.find(h=>h.id===d.id)))}. Add it only if this is another one.`)}}}catch(l){Jt(l),Gt.replaceChildren(...i);return}finally{Gn?.terminate(),Gn=null,vc()}if(!t)return Rr(r,xn,void 0,n.length===1&&!e.isShop&&!e.kind&&!e.jewel?n[0]:void 0);e.brand&&!t.brand&&(t.brand=e.brand);let o=r[0],a=["photo","sight","source","at","color","core","length","isSolid","isClean","isPlain","hang","mesh","reasons","pair"];if(e.isShop&&t.photo&&(t.mine??=Object.fromEntries(a.map(l=>[l,t[l]]))),e.isShop||(t.mine=null),t.printAt=void 0,e.isShop&&r[0].back)for(let l of jo(!0))t[l]=r[0][l];Object.assign(t,Object.fromEntries(a.map(l=>[l,o[l]])),{length:Yc(t)?o.length:1,version:t.version+1}),e.isShop&&e.words&&!t.name&&!Lt.some(l=>l.id===t.id)&&(Gc(t,Fn(e.words,t.length)),t.name=Nc(e.words).slice(0,60)),Ft=t,Lt.some(l=>l.id===t.id)?w1(t):ks(),Zt()}function w1(n){let t=n;Fd(Lt.find(e=>e.id===n.id)),Object.assign(Ft,t),gn(Gt.firstChild,[...Gt.querySelector(".actions").children])}function zd({small:n,source:t,at:e},i){if(t&&e){let s=ee(t.width,t.height);Et(s).drawImage(n,e.x*s.width,e.y*s.height,e.w*s.width,e.h*s.height),t=Ts(t,i),n=kn(Ts(s,i))}else n=kn(Ts(n,i));return{small:n,source:t,at:n.at}}async function Pc(n,t=!1){let e=Ft,i,s,r=0,o;try{s=await Qc(e,t),i=s.small}catch(y){return Jt(y)}let a=y=>(y+540)%360-180,c=Tr("Turn",-180,180,1,0,y=>`${y}\xB0`,y=>{r=y,i.style.transform=`rotate(${y}deg)`}),u=c.querySelector("input"),d=y=>{u.value=Math.round(a(y)),u.dispatchEvent(new Event("input"))},h=A("div.fix.turn",i),f=y=>{let p=h.getBoundingClientRect();return Math.atan2(y.clientY-p.top-p.height/2,y.clientX-p.left-p.width/2)*180/Math.PI};h.addEventListener("pointerdown",y=>{h.setPointerCapture(y.pointerId),o=r-f(y)}),h.addEventListener("pointermove",y=>{y.buttons&&o!==void 0&&d(o+f(y))});let x=async y=>{y.currentTarget.disabled=!0;try{if(r){let p=zd(s,r);if(await Od(e,t,p),t||(e.reasons=[]),ls(e)&&!t){let g=_i(p.small,e.kind,e.isClean),b=Du(p.small,e.kind,e.name);Object.assign(e,{core:g.core,length:Yc(e)?g.length:1,mesh:b?[e.kind,b]:void 0}),b&&(e.length=Math.min(_i(p.small,b).length,e.kind==="cropTop"?.7:1.4))}}Ft=e,n(),Zt()}catch(p){Jt(p)}};le(me(t?"Turn the back":"Turn it",n),A("p.small","Drag it or slide until the top points up."),h,c,A("div.two",A("button",{onclick:()=>d(r-90)},"Quarter left"),A("button",{onclick:()=>d(r+90)},"Quarter right")),A("div.actions",A("button.main.wide",{onclick:x},"Done")))}async function y0(n,t=!1){let e=Ft,i=t?"backPrintAt":"printAt",s=e[i],r,o,a;try{r=(await Qc(e,t)).small,o=[...await Nu(e,t)]}catch(x){return Jt(x)}Te.look(be(e)),t?Te.face(Math.PI):Te.face(0);let l=["top","outer"].includes(be(e))?e.core:1,c=()=>{r.style.transform=`translate(${o[0]*l*50}%, ${o[1]*100}%) scale(${o[2]})`},u=[[-.8,.8],[-.5,.5],[.5,1.6]],d=[["Left or right",.01,x=>Math.abs(x)<.005?"Middle":`${Math.round(Math.abs(x)*100)} ${x<0?"left":"right"}`],["Up or down",.01,x=>Math.abs(x)<.005?"As it is":`${Math.round(Math.abs(x)*100)} ${x<0?"up":"down"}`],["Size",.05,x=>`${Math.round(x*100)}%`]].map(([x,y,p],g)=>Tr(x,...u[g],y,o[g],p,b=>{o[g]=b,e[i]=[...o],c(),Ld()})),h=x=>x.forEach((y,p)=>{let g=d[p].querySelector("input");g.value=Math.min(Math.max(y,u[p][0]),u[p][1]),g.dispatchEvent(new Event("input"))}),f=A("div.fix.turn",r);f.addEventListener("pointerdown",x=>{f.setPointerCapture(x.pointerId),a=[x.clientX,x.clientY,...o]}),f.addEventListener("pointermove",x=>{x.buttons&&a&&h([a[2]+(x.clientX-a[0])/(r.offsetWidth*l/2),a[3]+(x.clientY-a[1])/r.offsetHeight,o[2]])}),c(),le(me(t?"Move the back design":"Move the design",()=>{e[i]=s,n(),Zt()}),A("p.small","Drag it until the design is where it is on the real one. The model shows it."),f,...d,A("button.wide",{onclick:()=>{e[i]=void 0,Nu(e,t).then(h).catch(Jt)}},t?"Center it for me":"Start over"),A("div.actions",A("button.main.wide",{onclick:()=>{n(),Zt()}},"Done")))}async function Lc(n,t=!1){let e=Ft,i,s,r;try{({small:i,source:s,at:r}=await Qc(e,t))}catch(q){return Jt(q)}let o=i;if(s){let{x:q,y:J,w:ut,h:Ct}=r,lt=s.width,Mt=s.height;o=ee(lt,Mt),Et(o).drawImage(i,q*lt,J*Mt,ut*lt,Ct*Mt)}let a={out:"Swipe over what does not belong. It stops at the edge by itself.",back:"Swipe over what is missing. The faint part is what was cut away.",tap:"Tap the piece, and I cut it out again.",frame:"Draw a box around the piece. I cut it out again and leave out everything outside the box."},l="out",c=.05,u,d,h=!1,f=[],x=0,y=de(s??o,512),p=y.width,g=y.height,b=Et(y).getImageData(0,0,p,g).data,v=[],w=A("p.small",{role:"status"},a.out),S=Et(o),M=ee(o.width,o.height),m=Et(M);M.className="over",o.className="work";let _=s&&ee(s.width,s.height);_&&(_.className="over under",Et(_).drawImage(s,0,0));let R=A("div.table",_,o,M),T=A("div.fix.zoom",R),P=A("button.chip",{disabled:!0,onclick:()=>{let q=v.pop();q&&(x++,f=[],S.clearRect(0,0,o.width,o.height),S.drawImage(q,0,0),P.disabled=!v.length)}},"Undo"),D=()=>{let q=ee(o.width,o.height);Et(q).drawImage(o,0,0),v.push(q),v.length>6&&v.shift(),P.disabled=!1},I=q=>{let J=o.getBoundingClientRect();return[(q.clientX-J.left)/J.width,(q.clientY-J.top)/J.height]},k=q=>{let[J,ut]=I(q),Ct=[J*o.width,ut*o.height];if(l==="frame"){d??=Ct,u=Ct,m.clearRect(0,0,M.width,M.height),m.strokeStyle="#4b6bff",m.lineWidth=Math.max(o.width,o.height)/120/U.k,m.strokeRect(...d,Ct[0]-d[0],Ct[1]-d[1]);return}m.strokeStyle=l==="out"?"#ff453a":"#32d74b",m.lineWidth=2*c*Math.max(o.width,o.height)/U.k,m.lineCap=m.lineJoin="round",m.beginPath(),m.moveTo(...u??Ct),m.lineTo(Ct[0]+.01,Ct[1]),m.stroke(),u=Ct},z=()=>{u=d=null,m.clearRect(0,0,M.width,M.height)},F=async()=>{if(!u||!d)return;let q=s??i,J=[d[0],u[0]].map(lt=>Math.min(q.width,Math.max(0,lt))).sort((lt,Mt)=>lt-Mt),ut=[d[1],u[1]].map(lt=>Math.min(q.height,Math.max(0,lt))).sort((lt,Mt)=>lt-Mt),Ct={x:Math.round(J[0]),y:Math.round(ut[0]),w:Math.round(J[1]-J[0]),h:Math.round(ut[1]-ut[0])};if(z(),!(Ct.w<q.width*.05||Ct.h<q.height*.05)){h=!0,w.textContent="Cutting it out.";try{let lt=eh(q,Ct),Mt=await Yo(lt),bt=new Be(320,320,Uint8Array.from(Mt,ce=>ce>128?1:0)).pieces(),Ot=new Uint8ClampedArray(320*320);for(let ce of bt.filter(ne=>ne.dots.length>bt[0].dots.length*.18))for(let ne of ce.dots)Ot[ne]=Mt[ne];if(!bt.length)throw new Error("I could not find a piece in that box. Try a little more room around it.");if(!w.isConnected)return;D(),S.clearRect(0,0,o.width,o.height),S.drawImage(Ls(Ai(lt,Ot),lt),Ct.x,Ct.y),w.textContent="Something wrong at an edge? Use Take away or Bring back."}catch(lt){Jt(lt),w.textContent=a.frame}finally{h=!1,Gn?.terminate(),Gn=null}}},N=()=>{if(!u)return;let q=Mt=>{let bt=ee(p,g);Et(bt).drawImage(Mt,0,0,p,g);let{data:Ot}=Et(bt).getImageData(0,0,p,g);return Ot.filter((ce,ne)=>ne%4===3).map(ce=>ce>100?1:0)},J=q(M),ut=q(o),Ct=l==="out"?ut.map(Mt=>1-Mt):ut;D(),z();let lt=Ai(s??i,n0(b,p,g,J,Ct,Math.max(3,c/U.k*512*.9)),p,g);S.globalCompositeOperation=l==="out"?"destination-out":"source-over",S.drawImage(lt,0,0,o.width,o.height),S.globalCompositeOperation="source-over"},V=async q=>{f.push([...I(q),1]);let J=++x;w.textContent="Looking. The first tap takes some seconds.";try{let ut=await Ac(s,f);if(J!==x)return;D();let Ct=Ai(s,ut.mask,ut.w,ut.h);S.clearRect(0,0,o.width,o.height),S.drawImage(Ct,0,0),w.textContent="Not all of it? Tap the part that is missing."}catch(ut){f=[],Jt(ut),w.textContent=a.tap}},U={k:1,x:0,y:0},G=new Map,K,it=()=>{let q=T.getBoundingClientRect(),J=[q.width,q.height].map(ut=>ut*(U.k-1)/2);U.x=Math.min(J[0],Math.max(-J[0],U.x)),U.y=Math.min(J[1],Math.max(-J[1],U.y)),R.style.transform=`translate(${U.x}px, ${U.y}px) scale(${U.k})`},Tt=(q,J,ut)=>{let Ct=T.getBoundingClientRect(),lt=J-Ct.left-Ct.width/2,Mt=ut-Ct.top-Ct.height/2;q=Math.min(6,Math.max(1,q)),U.x=lt-(lt-U.x)*q/U.k,U.y=Mt-(Mt-U.y)*q/U.k,U.k=q,it()},Y=()=>{let[q,J]=[...G.values()];return{far:Math.hypot(q[0]-J[0],q[1]-J[1]),x:(q[0]+J[0])/2,y:(q[1]+J[1])/2}};T.addEventListener("pointerdown",q=>{h||(T.setPointerCapture(q.pointerId),G.set(q.pointerId,[q.clientX,q.clientY]),G.size===2?(z(),K=Y()):G.size===1&&l!=="tap"&&k(q))}),T.addEventListener("pointermove",q=>{if(G.has(q.pointerId))if(G.set(q.pointerId,[q.clientX,q.clientY]),G.size===2){let J=Y();U.x+=J.x-K.x,U.y+=J.y-K.y,Tt(U.k*J.far/Math.max(K.far,1),J.x,J.y),K=J}else!K&&l!=="tap"&&k(q)});let at=q=>J=>{G.delete(J.pointerId)&&(K||(q?l==="tap"?V(J):l==="frame"?F():N():z()),G.size||(K=null))};T.addEventListener("pointerup",at(!0)),T.addEventListener("pointercancel",at(!1)),T.addEventListener("wheel",q=>{q.preventDefault(),Tt(U.k*Math.exp(-q.deltaY*.0015),q.clientX,q.clientY)},{passive:!1});let yt=async q=>{let J=kn(q);if(!J)return ze("There is nothing left. Bring some back first.");if(e[jo(t)[0]]=await On(J),e[jo(t)[2]]=J.at,e.version++,!t){let ut=_i(J);Object.assign(e,{tones:ec(J),core:ut.core,color:e.isSolid?ut.color:e.color,reasons:[]}),delete e.pair}Ft=e,Zt()};le(me(t?"Fix the back":"Fix the cut-out",n),ln("Tool",{frame:"Frame it",out:"Take away",...s&&{back:"Bring back"},...s&&!cd&&{tap:"Tap the piece"}},l,q=>{l=q,f=[],w.textContent=a[q]}),w,T,A("div.row",P,A("p.small","Pinch to zoom in.")),ln("Size",{.02:"Small",.05:"Medium",.1:"Large"},"0.05",q=>{c=+q}),A("div.actions",A("button.wide",{onclick:async()=>{try{await yt(o),Pc(()=>Lc(n,t),t)}catch(q){Jt(q)}}},"Turn it"),A("button.main.wide",{onclick:async()=>{try{await yt(o),n()}catch(q){Jt(q)}}},"Done")))}var Hi=(n,t)=>{Ne()[n]=t,cn(),Ld()},Y0=n=>ln("Body",{Women:"Women's",Men:"Men's"},Ne().sex,t=>{t!==Ne().sex&&delete Ne().scan,Hi("sex",t),n()});function _0(n,t,e,i){let r=c=>Math.min(Math.max(c,0),t.length-1),o=()=>{l.setAttribute("aria-valuenow",e),l.setAttribute("aria-valuetext",t[e])},a=I0(()=>{let c=r(Math.round(l.scrollTop/36));c!==e&&(e=c,o(),i(c))},120),l=A("div.wheel",{tabindex:0,role:"spinbutton","aria-label":n,"aria-valuemin":0,"aria-valuemax":t.length-1,onscroll:a,onkeydown:c=>{let u={ArrowUp:-1,ArrowDown:1}[c.key];u&&(c.preventDefault(),l.scrollTop=r(Math.round(l.scrollTop/36)+u)*36)}},t.map((c,u)=>A("div",{onclick:()=>{l.scrollTop=u*36}},c)));return e=r(e),o(),requestAnimationFrame(()=>{l.scrollTop=e*36}),A("div",n,l)}var $0=(n,t)=>Array.from({length:t-n+1},(e,i)=>n+i),yd=$0(55,83),_d=$0(88,397),Z0=()=>A("div.box.wheels",_0("Height",yd.map(n=>`${Math.floor(n/12)}\u2032 ${n%12}\u2033`),Math.round(Ne().cm/2.54)-yd[0],n=>Hi("cm",Math.round(yd[n]*2.54))),_0("Weight",_d.map(n=>`${n} lb`),Math.round(Ne().kg*2.2046)-_d[0],n=>Hi("kg",Math.round(_d[n]/2.2046*10)/10))),J0=()=>Ns("Skin",b0,Ne().skin,n=>Hi("skin",n)),K0=()=>Ns("Hair color",w0,Ne().hairColor,n=>Hi("hairColor",n));function S1(){return[Y0(()=>{vd.replaceWith(vd=Td()),v0.hidden=Ne().sex!=="Men"}),Z0(),J0(),vd=Td(),K0(),v0=Q0()]}var vd,v0;function Td(){let n=Ne();return A("div.group",{role:"group","aria-label":"Hair"},A("div.label","Hair"),A("div.row.pieces",Object.entries(M0).map(([t,e])=>A("button.piece.hair",{"aria-label":e,"aria-pressed":String(t===n.hair),onclick:i=>{$o(i),n.hair=t,cn(),Zt()}},A("img",{src:`data/pic/Hair${n.sex}-${t}.webp`,alt:"",loading:"lazy"}),A("span",e)))))}function Q0(){let n=Ne(),t=ln("Beard",{none:"None",stubble:"Short",beard:"Full"},n.beard,e=>{n.beard=e,cn(),Zt()});return t.hidden=n.sex!=="Men",t}var Ed=["Nose width","Lips","Face width","Jaw","Smile","Brows","Eyes"],Dc="body";function tg(){let n=Ne(),t=()=>{let i=Gt.scrollTop;tg(),Gt.scrollTop=i},e={body:()=>[Z0(),A("div.box",Y0(t),J0()),A("p.capt","Shape"),A("div.box",Object.entries(Zu).map(([i,s])=>Tr(s,.8,1.25,.01,n.tweaks?.[i]??1,r=>r===1?"Usual":`${r>1?"+":"\u2212"}${Math.round(Math.abs(r-1)*100)}%`,r=>Hi("tweaks",{...n.tweaks,[i]:r}))),A("button.wide",{onclick:()=>{Hi("tweaks",{}),t()}},"Back to usual")),A("div.choice",A("strong",n.scan?"Your body is measured":"Measure my body from photos"),A("p",n.scan?"The model has your proportions.":"Two photos, front and side, give the model your proportions. They are not saved and never leave this phone."),A("div.two",A("button",{onclick:()=>Cd()},n.scan?"Measure again":"Measure me"),n.scan&&A("button",{onclick:()=>{delete n.scan,cn(),Zt(),t()}},"Forget it")))],face:()=>[A("div.choice",A("strong","Use a selfie"),A("p","Your face shape and skin color, from one photo. It is not saved and never leaves this phone."),ng&&A("button",{onclick:()=>eg("Your face","user",()=>ve("me"),A0)},"Take a selfie"),A("label.button","Choose a selfie",A("input",{type:"file",accept:"image/*",onchange:i=>{let s=i.target.files[0];i.target.value="",s&&A0(s)}}))),A("p.capt","Features"),A("div.box",Ed.map((i,s)=>Tr(i,-1,1,.05,n.face[s]??0,r=>Math.abs(r)<.03?"Usual":`${r>0?"+":"\u2212"}${Math.round(Math.abs(r)*100)}`,r=>{let o=Ed.map((a,l)=>n.face[l]??0);o[s]=r,Hi("face",o)})),A("button.wide",{onclick:()=>{Hi("face",[]),t()}},"Back to usual"))],hair:()=>[Td(),K0(),Q0()]};le(A("h1.unseen","Me"),A("div.seg",ln("Change your",{body:"Body",face:"Face",hair:"Hair"},Dc,i=>{Dc=i,Te.look(i==="body"?null:"head"),t()})),e[Dc](),A("div.group.help",A("h2","Need help?"),A("button.wide",{onclick:Hd},pe("idea"),"Show me around")),A("div.group",A("h2","Your closet"),A("p","It is saved only on this phone. If you delete the app, it goes too, so keep a backup."),A("div.two",A("button",{onclick:T1},"Save a backup"),P1())),!S0&&A("div.group",A("h2","Put it on your Home Screen"),A("button.wide",{onclick:()=>rg(!0)},"Show me how")),A("p.small","Version: Dec 31, 2026, 7:28 PM"),A("p.small","Shoes: Google Scanned Objects, by Google Research, and Air Jordan 1 by Shane Vince Marcos, Air Jordan 4 and 5 by THE-OFFICIAL-SRUSH651 on Sketchfab. All CC BY 4.0, made smaller and recolored. People and hair: Quaternius, CC0. Cutting out: U2-Net, Silueta from rembg (MIT), and SlimSAM (Apache 2.0). Naming clothes: Marqo FashionSigLIP (Apache 2.0). Reading tags: PaddleOCR (Apache 2.0). Finding a face: MediaPipe, by Google (Apache 2.0). They run on your phone with ONNX Runtime (MIT). 3D: three.js (MIT). Brand names belong to their owners."))}async function eg(n,t,e,i){Ue.hidden=!0;let s=A("video",{playsinline:!0,muted:!0,autoplay:!0}),r=A("div.count10",{role:"timer","aria-live":"assertive"}),o=10,a,l,c=()=>{clearInterval(l),a?.getTracks().forEach(x=>x.stop()),a=null},u=()=>{c(),e()},d=async()=>{if(c(),a=await navigator.mediaDevices.getUserMedia({video:{facingMode:t,width:{ideal:1920},height:{ideal:1440}}}),!Gt.contains(s))return c();s.srcObject=a,s.classList.toggle("mirror",t==="user"),await s.play()},h=async()=>{let x=ee(s.videoWidth,s.videoHeight);Et(x).drawImage(s,0,0),c();let y=await On(x);i(y)},f=A("button.main",{onclick:()=>{if(!a)return;if(!o)return h();let x=o;f.disabled=!0,r.textContent=x,l=setInterval(()=>{if(!Gt.contains(s))return c();--x>0?r.textContent=x:(clearInterval(l),r.textContent="",h().catch(Jt))},1e3)}},"Take it");le(me(n,u),A("div.camera",s,r),ln("Timer",{0:"Off",3:"3 seconds",10:"10 seconds"},"10",x=>{o=+x}),A("div.bar",A("button",{onclick:()=>{t=t==="user"?"environment":"user",d().catch(Jt)}},"Turn the camera"),f));try{await d()}catch(x){console.warn(x),ze(x.name==="NotAllowedError"?"Fitted may not use the camera. Allow it in your settings, or choose a photo.":"I could not open the camera. Choose a photo instead."),u()}}var ng=!!navigator.mediaDevices?.getUserMedia;function Cd(n={}){Ue.hidden=!0;let t=()=>ve("me"),e=(r,o)=>{let a=A("span.small",n[r]?"Ready":"No photo yet");return A("div.found",A("div.line",A("span.what",A("strong",o),a),ng&&A("button",{onclick:()=>eg(o,"environment",()=>Cd(n),l=>Cd({...n,[r]:l}))},"Camera"),A("label.button","Photo",A("input",{type:"file",accept:"image/*",onchange:l=>{let c=l.target.files[0];l.target.value="",c&&(n[r]=c,a.textContent="Ready",s.disabled=!n.front)}}))))},i=async r=>{let o=await Pe(r,1600),a=new Be(320,320,Uint8Array.from(await Yo(o),d=>d>128?1:0)),[l]=a.pieces(),c=new Uint8Array(320*320);for(let d of l?.dots??[])c[d]=1;let u=new Be(320,320,c);return u.kx=o.width/320,u.ky=o.height/320,u},s=A("button.main.wide",{disabled:!n.front,onclick:async r=>{r.currentTarget.disabled=!0,Wo.classList.add("on");try{let o=e0(await i(n.front),n.side&&await i(n.side));if(!o)throw new Error("I could not measure that. Your whole body has to be in the photo, with your arms away from your sides.");let{scan:a}=await Fc({id:Cr(),body:R0(Ne()),outline:o});Ne().scan=a,cn(),ze("The model has your proportions now."),t(),Te.look(),Zt()}catch(o){Jt(o),s.disabled=!1}finally{Wo.classList.remove("on")}}},"Measure");le(me("Measure my body",t),A("ul.steps",A("li","Set your height and weight first."),A("li","Wear something tight, and stand against a plain wall."),A("li","Your whole body, head to feet, with the phone at belly height."),A("li","Hold your arms a little away from your sides. The camera here has a timer, so lean the phone on something.")),e("front","From the front"),e("side","From the side, if you like"),A("div.actions",s))}async function A0(n){Ue.hidden=!0;let t;try{t=await Pe(n,1400)}catch(a){return Jt(a)}let e=[],i=()=>ve("me"),s=A("div.face",t),r=A("p",{role:"status"},"Tap the middle of the eye on the left.");t.onclick=a=>{let l=t.getBoundingClientRect();if(e.push([(a.clientX-l.left)*t.width/l.width,(a.clientY-l.top)*t.height/l.height]),e.length===1){r.textContent="Now the eye on the right.";return}if(e.sort((c,u)=>c[0]-u[0]),Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1])<20){e.length=0,r.textContent="That was too close together. Tap the eye on the left again.";return}o()};let o=a=>{let l=Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]),c=(e[0][0]+e[1][0])/2-1.7*l,u=(e[0][1]+e[1][1])/2-1.5*l,d=eh(t,{x:c,y:u,w:3.4*l,h:3.7*l}),h=d.width,f=d.height,x=a?Object.fromEntries(Object.entries(Ku(a)).map(([g,[b,v]])=>[g,[b-c,v-u]])):Km(...e.map(([g,b])=>[g-c,b-u])),y=A("div.face",d);for(let[g,[b]]of Object.entries(Ju)){let v=()=>{S.style.left=x[g][0]/h*100+"%",S.style.top=x[g][1]/f*100+"%"},w=(M,m)=>{x[g]=[Math.min(Math.max(M,0),h),Math.min(Math.max(m,0),f)],v()},S=A("button.dot",{"aria-label":`${b}. Arrow keys move it.`,onpointerdown:M=>{M.preventDefault(),S.setPointerCapture(M.pointerId),r.textContent=b},onpointermove:M=>{if(S.hasPointerCapture(M.pointerId)){let m=d.getBoundingClientRect();w((M.clientX-m.left)*h/m.width,(M.clientY-m.top)*f/m.height)}},onkeydown:M=>{let m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[M.key];m&&(M.preventDefault(),w(x[g][0]+m[0]*h/150,x[g][1]+m[1]*h/150))}});v(),y.append(S)}let p=!0;le(me("Fit the dots",i),r,y,rs("Use my skin and hair color too",!0,g=>{p=g}),A("div.actions",A("button.main.wide",{onclick:()=>{let g=Ne(),b=t0(x,a?Qm:void 0);if(b[4]=g.face[4]??0,b[6]=g.face[6]??0,g.face=b,p){let v=[(x.eyeL[0]+x.eyeR[0])/2,(x.eyeL[1]+x.eyeR[1])/2],w=x.eyeR[0]-x.eyeL[0],S=x.eyeR[1]-x.eyeL[1],M=(k,z,F=.09)=>{let N=Math.max(2,Math.round(F*l)),V=Et(d).getImageData(Math.round(v[0]+w*k-S*z-N),Math.round(v[1]+S*k+w*z-N),2*N,2*N).data;return[0,1,2].map(U=>Array.from({length:V.length/4},(G,K)=>V[K*4+U]).sort((G,K)=>G-K)[V.length>>3])},m=k=>k[0]+k[1]+k[2],_=k=>"#"+k.map(z=>z.toString(16).padStart(2,"0")).join(""),R=[M(-.6,.6),M(.6,.6)].sort((k,z)=>m(z)-m(k))[0],T=M(0,-1.25),P=m(M(0,1.62,.07))/Math.max(m(R),1),D=ke(_(R)),I=m(R)>90&&D.s>.14&&(D.h<48||D.h>345);I&&(g.skin=_(R)),I&&m(T)<m(R)*.6&&(g.hairColor=_(T)),I&&g.sex==="Men"&&(g.beard=P<.55?"beard":P<.78?"stubble":"none")}cn(),ze("That is your face now. You can still change it with the sliders."),Dc="face",i(),Te.look("head"),Zt()}},"Use this face"))),r.textContent=a?"I found your face. If a dot is off, drag it.":"Drag the dots that are not in the right place."};le(me("One moment",i),A("div.spinner"),A("p.empty",{role:"status"},"Finding your face. The first time takes longer."));try{let a=await f0(t);if(!Gt.querySelector(".spinner"))return;if(a){let l=Ku(a);return e.push(...[l.eyeL,l.eyeR].sort((c,u)=>c[0]-u[0])),o(a)}ze("I could not find a face by myself, so show me the eyes.")}catch(a){console.warn(a)}le(me("Your face",i),A("p.small","Look straight at the camera, in even light, hair out of your face."),r,s)}async function ig(n,t){let e=new File([n],t,{type:n.type});if(navigator.canShare?.({files:[e]}))try{return await navigator.share({files:[e]})}catch(s){if(s.name==="AbortError")return}let i=A("a",{href:URL.createObjectURL(n),download:t});i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function T1(){try{await ig(await Tm(),`Fitted backup ${qo()}.json`)}catch(n){Jt(n)}}var Xc=/^#[0-9a-f]{6}$/i,sg=n=>!n.photo||n.isSolid?"solid":Bi(n.kind)?"patterned":"graphic";function E1(n){let t=n?.profile,e=(s,r,o)=>Array.isArray(s)&&s.length===r&&s.every(a=>Number.isFinite(a)&&Math.abs(a)<=o);if(!t||!["Men","Women"].includes(t.sex)||!(t.cm>=120&&t.cm<=225)||!(t.kg>=30&&t.kg<=250)||!Xc.test(t.skin)||!Xc.test(t.hairColor)||!(t.hair in M0)||!["none","stubble","beard"].includes(t.beard)||typeof n.worn!="object"||!n.worn)throw new Error("That backup is damaged, so nothing was changed.");let i=n.idea;return{knowsApp:qc,profile:{...t,isReady:!0,face:e(t.face,Ed.length,1)?t.face:[],scan:e(t.scan,9,20)?t.scan:void 0,tweaks:Object.fromEntries(Object.keys(Zu).filter(s=>t.tweaks?.[s]>=.8&&t.tweaks[s]<=1.25).map(s=>[s,t.tweaks[s]]))},worn:n.worn,isTucked:!!n.isTucked,idea:i&&i.occasion in Cs&&i.weather in pc?{occasion:i.occasion,weather:i.weather,isBoard:!!i.isBoard}:void 0,votes:Array.isArray(n.votes)?n.votes.filter(s=>Math.abs(s?.v)===1&&Array.isArray(s.ids)&&s.ids.length<20&&s.ids.every(r=>/^[\w-]{1,64}$/.test(r))).slice(-300).map(({ids:s,v:r})=>({ids:s,v:r})):[]}}function C1(n){if(!(typeof n.id=="string"&&/^[\w-]{1,64}$/.test(n.id)&&(n.jewel?n.jewel in yi:n.kind==="shoes"?Vi.some(l=>l.id===n.shoe):n.kind in Ie)&&(n.color===null?!!n.shoe:Xc.test(n.color))&&n.fit in Cu&&n.length>=.5&&n.length<=1.4&&n.core>=.1&&n.core<=1))throw new Error("That backup is damaged, so nothing was changed.");let e=l=>Array.isArray(l)&&l.length===3&&l.every(Number.isFinite)&&Math.abs(l[0])<=1&&Math.abs(l[1])<=1&&l[2]>=.3&&l[2]<=3?l:void 0,i=l=>String(l??"").slice(0,60),s=(l,c,u,d)=>Number.isFinite(l)?Math.min(Math.max(l,c),u):d,r=n.mine?.photo?n.mine:null,o=l=>Array.isArray(l)&&l.length===2&&l.every(c=>Ie[c]?.[1]==="top")?l:void 0,a=l=>Array.isArray(l)&&l.length===8&&l.every(c=>c>.05&&c<.5)?l:void 0;return Mi({...n,tones:void 0,isNeat:!!n.isNeat,isPicked:!!n.isPicked,printAt:e(n.printAt),backPrintAt:e(n.backPrintAt),isSweats:typeof n.isSweats=="boolean"?n.isSweats:void 0,hang:a(n.hang),hem:s(n.hem,0,1,void 0),mesh:o(n.mesh),name:i(n.name),brand:i(n.brand),size:i(n.size),style:i(n.style),pattern:n.pattern in bo?n.pattern:sg(n),type:n.type in qe?n.type:void 0,twin:void 0,count:void 0,mine:r&&{photo:r.photo,source:null,at:null,color:Xc.test(r.color)?r.color:n.color,core:s(r.core,.1,1,.6),length:s(r.length,.5,1.4,1),isSolid:!!r.isSolid,isPlain:!!r.isPlain,hang:a(r.hang),mesh:o(r.mesh),reasons:[]},source:null,backSource:null,added:Number(n.added)||Date.now(),reasons:[],isDirty:!!n.isDirty,isLoved:!!n.isLoved,wears:Math.max(0,Math.floor(Number(n.wears))||0),lastWorn:/^\d{4}-\d\d-\d\d$/.test(n.lastWorn)?n.lastWorn:null})}var R1=[...new Set([...Object.keys(Kl).filter(n=>n!=="jewelry"),...Object.values(yi).map(n=>n[1])])];function I1(n){if(!/^[\w-]{1,64}$/.test(n?.id)||typeof n.worn!="object"||!n.worn||!Object.entries(n.worn).every(([t,e])=>R1.includes(t)&&/^[\w-]{1,64}$/.test(e))||!/^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(n.pic))throw new Error("That backup is damaged, so nothing was changed.");return{id:n.id,name:String(n.name??"").slice(0,60)||"Outfit",worn:n.worn,isTucked:!!n.isTucked,pic:n.pic,added:Number(n.added)||Date.now()}}function P1(){return A("label.button","Open a backup",A("input",{type:"file",accept:".json,application/json",onchange:async n=>{let t=n.target.files[0];if(n.target.value="",!(!t||!confirm("This replaces everything in your closet with the backup. Go on?")))try{await Em(t,C1,I1,E1),location.reload()}catch(e){Jt(e)}}}))}var L1=(...n)=>{let t=A("section.page",...n);return document.querySelector(".page")?.remove(),document.body.append(t),t.querySelector("h1")?.focus?.(),t};function rg(n){let t=/FBAN|FBAV|Instagram|Snapchat|TikTok|musical_ly|Line\//i.test(navigator.userAgent),e=()=>{l.remove(),!n&&!Ne().isReady&&og()},i=(c,...u)=>A("li",A("span.badge",pe(c)),A("span",...u)),s=c=>A("b",c),r,o="Do this first. The app on your Home Screen keeps its own closet.";t?(o="You opened this inside another app. Open it in your browser first.",r=[i("more","Tap the ",s("menu"),", usually three dots in a corner."),i("share","Tap ",s(dd?"Open in Safari":"Open in browser"),". It then shows the next steps.")]):dd?r=[i("more","In Safari, tap ",s("the three dots")," at the bottom. No dots? Go to step 2."),i("share","Tap ",s("Share"),"."),i("box","Scroll down and tap ",s("Add to Home Screen"),". Not there? Tap Edit Actions at the bottom and add it."),i("tick","Keep ",s("Open as Web App")," on and tap ",s("Add"),"."),i("style","Go to your Home Screen and open ",s("Fitted")," from its icon.")]:OM?r=[i("more","In Chrome, tap ",s("the three dots")," at the top."),i("box","Tap ",s("Add to Home screen"),", then ",s("Install"),"."),i("style","Open ",s("Fitted")," from its icon.")]:(o="It works here, but it is made for your phone.",r=[i("share","Send this link to your phone and open it there.")]);let a=!dd&&Ec&&A("button.main.wide",{onclick:async()=>{let c=Ec;Ec=null,await c.prompt(),(await c.userChoice).outcome==="accepted"&&ze("Fitted is on your Home Screen.")}},"Install Fitted"),l=L1(A("img.icon",{src:"icon-192.png",alt:"",width:88,height:88}),A("h1",{tabindex:-1},n?"Put it on your Home Screen":"Welcome to Fitted"),A("p.lead",o),a,A("ol.install",r),A("button.text",{onclick:e},n?"Close":"Use it in the browser for now"))}var qc=2;function Hd(){let n=()=>ve("closet"),t=()=>{Cn.words="",ve("style")},e=w=>()=>Ue.children[w],i=w=>()=>Gt.querySelector(w),s=qt.knowsApp&&qt.knowsApp!==qc,r=()=>{Os("");let w=Gt.querySelector("details");w&&(w.open=!0,w.querySelector(".two").scrollIntoView({block:"center"}))},o=[...s?[[t,()=>zi,"Fitted is updated","Here is a quick new tour, with the new ways to add clothes. Tap Skip to leave it."]]:[],[t,()=>zi,"This is you","Your clothes go on this model. Drag to turn it."],[t,()=>zi.querySelector(".views"),"See every side","Tap Front, Side or Back. A piece with only a front picture gets a plain back in its own color and fabric."],[t,i(".title"),"What are you dressing for?","Tap here to pick a style: everyday, work, going out and more."],[t,i(".weather .pill"),"Hot, mild or cold","Set the weather, and the outfits change with it."],[t,i(".mode"),"Two ways to look","See the clothes laid out, or see them on you."],[()=>{t(),Gt.querySelector(".card")?.scrollIntoView({block:"center"})},i(".card"),"Change one piece","Tap the lock to keep a piece in every outfit. Tap the arrows to swap it for another one you own."],[t,i(".bar"),"Next fit, or wear it","Next fit shows another outfit. Tap thumbs up or down on one, and I learn what you like. Wear this remembers what you wore and what needs a wash."],[n,e(1),"Your closet","Everything you own is in here. Tap a piece to change its fit, length, color or picture."],[n,i('[aria-label="Add"]'),"Add your clothes","Tap the plus to add a piece. Let me show you the ways."],[xn,()=>Gt.querySelectorAll(".choice")[1],"Best: find it online","Type the brand, the name and the color. Pick a picture of only the piece."],[r,i("details .two"),"Not in the stores?","Some brands, like SHEIN, cannot be searched here. Tap Look on SHEIN, press and hold a picture, tap Copy, then come back and tap Paste picture. A screenshot works too."],[xn,()=>Gt.querySelectorAll(".choice")[0],"Use a photo or screenshot","Take a photo or choose a saved one. The app looks for the same piece in stores. Lay clothes flat and apart: up to 10 fit in one photo."],[xn,()=>Gt.querySelectorAll(".choice")[2],"Shoes","Pick yours or the closest pair. For a photo or store picture, use one from the side."],[xn,()=>Gt.querySelectorAll(".choice")[3],"Jewelry and bags","Add chains, earrings, watches, bags and belts here."],[()=>ve("laundry"),e(2),"Laundry","Worn clothes wait here, and outfits skip them until you mark them clean."],[()=>ve("me"),e(3),"Make it look like you","Change your body, face and hair here. Save a backup too, since your closet is only on this phone."],[()=>{ve("me"),Gt.querySelector(".help")?.scrollIntoView({block:"center"})},i(".help"),"Need this again?","Tap Show me around, any time."]],a=document.getElementById("app"),l=A("div.ring"),c=A("h2",{tabindex:-1}),u=A("p"),d=A("span.small"),h=A("button",{onclick:()=>v(-1)},"Back"),f=A("button.main",{onclick:()=>v(1)}),x=A("div.tip",c,u,A("div.two",h,f),A("div.count",d,A("button.text",{onclick:()=>b()},"Skip"))),y=A("div.tour",{role:"dialog","aria-modal":"true","aria-label":"How to use Fitted",onkeydown:w=>{w.key==="Escape"&&b()}},l,x),p=-1,g=()=>{let w=o[p][1]();if(!w)return;let S=w.getBoundingClientRect(),M=innerWidth,m=innerHeight,_=Math.max(S.left-6,4),R=Math.max(S.top-6,4),T=Math.min(S.right+6,M-4),P=Math.min(S.bottom+6,m-4);l.style.cssText=`left:${_}px;top:${R}px;width:${T-_}px;height:${P-R}px`;let D=x.offsetWidth,I=x.offsetHeight,k=Math.min(Math.max((_+T)/2-D/2,12),M-D-12),z=Math.min(Math.max((R+P)/2-I/2,12),m-I-12),[F,N]=m-P>I+24?[k,P+12]:R>I+60?[k,R-I-12]:_>D+24?[_-D-12,z]:M-T>D+24?[T+12,z]:[Math.min(T,M)-D-12,z];x.style.left=`${F}px`,x.style.top=`max(env(safe-area-inset-top) + 8px, ${N}px)`},b=()=>{removeEventListener("resize",g),y.remove(),a.inert=!1,qt.knowsApp=qc,cn(),ve("style"),Gt.querySelector("h1")?.focus()},v=w=>{do{if(p+=w,p>=o.length)return b();o[p][0]()}while(!o[p][1]()?.getBoundingClientRect().width);o[p][1]().scrollIntoView({block:"nearest"}),c.textContent=o[p][2],u.textContent=o[p][3],d.textContent=`${p+1} of ${o.length}`,h.disabled=p===0,f.textContent=p===o.length-1?"Got it":"Next",g(),c.focus()};document.querySelector(".tour")?.remove(),a.inert=!0,document.body.append(y),addEventListener("resize",g),v(1)}function og(){Ue.hidden=!0,le(me("Make it you"),A("p.small","You can change all of this later, under Me."),S1(),A("div.actions",A("button.main.wide",{onclick:async n=>{n.currentTarget.disabled=!0;let t=Ne(),e=t.sex==="Women",i=[Mi({kind:"tshirt",color:"#f2efe9"}),Mi({kind:e?"cropTop":"hoodie",color:e?"#e6a7ad":"#7d8086"}),Mi({kind:"jeans",color:"#2b3a55",fit:e?"regular":"relaxed"}),Mi({kind:"shoes",shoe:e?"superstar":"topten",color:null})];try{for(let[s,r]of i.entries())r.added+=s,await as(r);t.isReady=!0,Lt=i,qt.worn={top:i[0].id,bottom:i[2].id,shoes:i[3].id},await ic("state",qt),ve("style"),Zt(),Hd()}catch(s){Jt(s)}}},"Done"))),Zt()}async function D1(){await Oi().then(n=>{Hc=n,De=[],!Ft&&Gt.dataset.at==="style"&&Vn()}).catch(n=>console.warn(n));for(let n of Lt.filter(t=>t.photo&&!t.tones))try{let t=ec(await Pe(n.photo,256));if(!Lt.includes(n))continue;n.tones=t,Ft?.id!==n.id&&await as(n)}catch(t){console.warn(t)}for(let n of Lt.filter(t=>!t.photo&&t.source))try{let[t]=await Er(n.source,1),e=t&&await On(t.cut);if(!e||Ft||!Lt.includes(n))continue;Object.assign(n,{photo:e,at:null,reasons:[],version:(n.version??0)+1}),await as(n),Zt()}catch(t){console.warn(t)}for(let n of Lt.filter(t=>t.shoe&&t.photo&&t.source&&t.at&&!t.isFilled&&["sneakers","boots","dressShoes"].includes(wi(t))))try{let t=await Qc(n,!1),e=u0(t.small,t.source,t.at),i=e&&await On(e);if(Ft||!Lt.includes(n))return;Object.assign(n,{isFilled:!0},i&&{photo:i,version:(n.version??0)+1}),await as(n),i&&Zt()}catch(t){console.warn(t)}for(let n of Lt.filter(t=>!t.isNeat))try{let t={};if(ls(n)&&n.photo&&(t.photo=await On(Ls(await Pe(n.photo))),n.back&&(t.back=await On(Ls(await Pe(n.back)))),n.sight&&["graphic","patterned"].includes(n.pattern)&&!Fn(n.name??"").pattern&&(t.pattern=$u(n.sight,await Oi(),n.kind))),Ft||!Lt.includes(n))return;Object.assign(n,t,{isNeat:!0,version:(n.version??0)+1}),await as(n)}catch(t){console.warn(t)}!Ft&&Gt.dataset.at==="style"&&Vn()}for(let n of["gesturestart","gesturechange"])addEventListener(n,t=>t.preventDefault(),{passive:!1});addEventListener("touchmove",n=>{n.touches.length>1&&n.preventDefault()},{passive:!1});addEventListener("focusout",()=>setTimeout(()=>{document.activeElement?.matches("input, textarea")||scrollTo(0,0)},60));document.getElementById("app").replaceChildren(zi,A("div.side",Gt,Ue));try{[qt,Lt,os,Vi]=await Promise.all([yr("state"),ac(),yr("outfits").then(n=>n??[]),fetch("data/shoes/index.json").then(n=>n.json())]),Lt=Lt.map(n=>({...Mi({}),isNeat:!1,pattern:sg(n),...n})),qt??={profile:{sex:"Women",cm:168,kg:65,skin:b0[4],hair:"long",hairColor:w0[0],beard:"none",face:[],isReady:!1},worn:{},isTucked:!1},HM(),ld&&ze("Your phone ran out of memory and Fitted had to start again. It now works in a lighter way. Please add it once more.",1e4),Ne().isReady?(ve("style"),Zt(),qt.knowsApp!==qc&&Hd(),D1()):S0?og():(Ue.hidden=!0,rg())}catch(n){Jt(n),le(A("p.empty","Fitted could not start. Close it and open it again. Private browsing can also stop it."))}if("serviceWorker"in navigator&&!new URLSearchParams(location.search).has("nosw")){let n=navigator.serviceWorker,t=!!n.controller;n.addEventListener("controllerchange",()=>{t&&!document.querySelector(".toast.update")&&document.body.append(A("button.toast.update",{onclick:()=>location.reload()},"A new version is here. Tap to update"))}),n.register("sw.js",{updateViaCache:"none"}).then(e=>document.addEventListener("visibilitychange",()=>{document.hidden||e.update().catch(()=>{})})).catch(e=>console.warn(e))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
