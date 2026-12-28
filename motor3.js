(()=>{var th=0,dl=1,eh=2;var er=1,nh=2,Ts=3,Ri=0,ln=1,jn=2,Hi=0,ws=1,pl=2,ml=3,gl=4,Cn=5;var Vi=100,ih=101,sh=102,rh=103,ah=104,oh=200,Je=201,lh=202,ch=203,vl=204,xl=205,hh=206,uh=207,fh=208,dh=209,ph=210,mh=211,gh=212,vh=213,xh=214,ta=0,ea=1,na=2,hs=3,ia=4,sa=5,ra=6,aa=7,_l=0,_h=1,yh=2,Pn=0,yl=1,Ml=2,Sl=3,bl=4,El=5,Tl=6,wl=7;var Al=300,pi=301,Ci=302,nr=303,ir=304,yi=1e3,$n=1001,oa=1002,Be=1003,La=1004;var Rl=1005;var Pe=1006,Mh=1007;var ke=1008;var fn=1009,Cl=1010,Pl=1011,As=1012,Da=1013,Vn=1014,yn=1015,Mn=1016,Na=1017,Ua=1018,Gi=1020,Il=35902,Ll=35899,Dl=1021,Nl=1022,cn=1023,Zn=1026,Qn=1027,Fa=1028,Oa=1029,Pi=1030,Ba=1031;var ka=1033,sr=33776,rr=33777,ar=33778,or=33779,za=35840,Ha=35841,Va=35842,Ga=35843,Wa=36196,qa=37492,Xa=37496,Ya=37488,$a=37489,lr=37490,Za=37491,Ja=37808,Ka=37809,ja=37810,Qa=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,lo=37820,co=37821,ho=36492,uo=36494,fo=36495,po=36283,mo=36284,cr=36285,go=36286;var Hs=2300,la=2301,Kr=2302,sl=2303,rl=2400,al=2401,ol=2402;var Sh=3200;var vo=0,bh=1,He="",en="srgb",Vs="srgb-linear",Gs="linear",Te="srgb";var jr=7680;var Eh=519,Th=512,wh=513,Ah=514,Ul=515,Rh=516,Ch=517,Fl=518,Ol=519,Ph=35044;var Bl="300 es",En=2e3,us=2001;function Ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bu.Float16Array=Float16Array);function ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=fs("canvas");return i.style.display="block",i}var Mc={},ds=null;function kl(...i){let t="THREE."+i.shift();ds?ds("log",t,...i):console.log(t,...i)}function Lh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Lh(i);let t="THREE."+i.shift();if(ds)ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Lh(i);let t="THREE."+i.shift();if(ds)ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){let t=i.join(" ");t in Mc||(Mc[t]=!0,se(...i))}function Dh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nh={[ta]:ta,[na]:ra,[ia]:ia,[hs]:sa,[ea]:ea,[ra]:na,[aa]:aa,[sa]:hs},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var No=Math.PI/180,ca=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ql=class ql{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ql.prototype.isVector2=!0;var ee=ql,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let h=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],a=r[o+0],u=r[o+1],x=r[o+2],_=r[o+3];if(d!==_||h!==a||c!==u||f!==x){let g=h*a+c*u+f*x+d*_;g<0&&(a=-a,u=-u,x=-x,_=-_,g=-g);let p=1-l;if(g<.9995){let E=Math.acos(g),R=Math.sin(E);p=Math.sin(p*E)/R,l=Math.sin(l*E)/R,h=h*p+a*l,c=c*p+u*l,f=f*p+x*l,d=d*p+_*l}else{h=h*p+a*l,c=c*p+u*l,f=f*p+x*l,d=d*p+_*l;let E=1/Math.sqrt(h*h+c*c+f*f+d*d);h*=E,c*=E,f*=E,d*=E}}t[e]=h,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],h=n[s+1],c=n[s+2],f=n[s+3],d=r[o],a=r[o+1],u=r[o+2],x=r[o+3];return t[e]=l*x+f*d+h*u-c*a,t[e+1]=h*x+f*a+c*d-l*u,t[e+2]=c*x+f*u+l*a-h*d,t[e+3]=f*x-l*d-h*a-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,h=Math.sin,c=l(n/2),f=l(s/2),d=l(r/2),a=h(n/2),u=h(s/2),x=h(r/2);switch(o){case"XYZ":this._x=a*f*d+c*u*x,this._y=c*u*d-a*f*x,this._z=c*f*x+a*u*d,this._w=c*f*d-a*u*x;break;case"YXZ":this._x=a*f*d+c*u*x,this._y=c*u*d-a*f*x,this._z=c*f*x-a*u*d,this._w=c*f*d+a*u*x;break;case"ZXY":this._x=a*f*d-c*u*x,this._y=c*u*d+a*f*x,this._z=c*f*x+a*u*d,this._w=c*f*d-a*u*x;break;case"ZYX":this._x=a*f*d-c*u*x,this._y=c*u*d+a*f*x,this._z=c*f*x-a*u*d,this._w=c*f*d+a*u*x;break;case"YZX":this._x=a*f*d+c*u*x,this._y=c*u*d+a*f*x,this._z=c*f*x-a*u*d,this._w=c*f*d-a*u*x;break;case"XZY":this._x=a*f*d-c*u*x,this._y=c*u*d-a*f*x,this._z=c*f*x+a*u*d,this._w=c*f*d+a*u*x;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],h=e[9],c=e[2],f=e[6],d=e[10],a=n+l+d;if(a>0){let u=.5/Math.sqrt(a+1);this._w=.25/u,this._x=(f-h)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>l&&n>d){let u=2*Math.sqrt(1+n-l-d);this._w=(f-h)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(l>d){let u=2*Math.sqrt(1+l-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(h+f)/u}else{let u=2*Math.sqrt(1+d-n-l);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(h+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,h=e._y,c=e._z,f=e._w;return this._x=n*f+o*l+s*c-r*h,this._y=s*f+o*h+r*l-n*c,this._z=r*f+o*c+n*h-s*l,this._w=o*f-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let h=1-e;if(l<.9995){let c=Math.acos(l),f=Math.sin(c);h=Math.sin(h*c)/f,e=Math.sin(e*c)/f,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xl=class Xl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,h=t.w,c=2*(o*s-l*n),f=2*(l*e-r*s),d=2*(r*n-o*e);return this.x=e+h*c+o*d-l*f,this.y=n+h*f+l*c-r*d,this.z=s+h*d+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*o-n*h,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xl.prototype.isVector3=!0;var W=Xl,Fo=new W,Sc=new nn,Yl=class Yl{constructor(t,e,n,s,r,o,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,h,c)}set(t,e,n,s,r,o,l,h,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],h=n[6],c=n[1],f=n[4],d=n[7],a=n[2],u=n[5],x=n[8],_=s[0],g=s[3],p=s[6],E=s[1],R=s[4],T=s[7],A=s[2],S=s[5],m=s[8];return r[0]=o*_+l*E+h*A,r[3]=o*g+l*R+h*S,r[6]=o*p+l*T+h*m,r[1]=c*_+f*E+d*A,r[4]=c*g+f*R+d*S,r[7]=c*p+f*T+d*m,r[2]=a*_+u*E+x*A,r[5]=a*g+u*R+x*S,r[8]=a*p+u*T+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],c=t[7],f=t[8];return e*o*f-e*l*c-n*r*f+n*l*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],c=t[7],f=t[8],d=f*o-l*c,a=l*h-f*r,u=c*r-o*h,x=e*d+n*a+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*c-f*n)*_,t[2]=(l*n-s*o)*_,t[3]=a*_,t[4]=(f*e-s*h)*_,t[5]=(s*r-l*e)*_,t[6]=u*_,t[7]=(n*h-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*l)+o+t,-s*c,s*h,-s*(-c*o+h*l)+l+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yl.prototype.isMatrix3=!0;var ne=Yl,Oo=new ne,bc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gu(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===He?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:bc,fromXYZ:Ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Me=Gu();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=fs("canvas")),$i.width=t.width,$i.height=t.height;let s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wu=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var qu=0,ko=new W,sn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=Pe,o=ke,l=cn,h=fn,c=i.DEFAULT_ANISOTROPY,f=He){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=hr(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Al;sn.DEFAULT_ANISOTROPY=1;var $l=class $l{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],f=h[4],d=h[8],a=h[1],u=h[5],x=h[9],_=h[2],g=h[6],p=h[10];if(Math.abs(f-a)<.01&&Math.abs(d-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+a)<.1&&Math.abs(d+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(u+1)/2,A=(p+1)/2,S=(f+a)/4,m=(d+_)/4,y=(x+g)/4;return R>T&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=m/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=y/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-x)*(g-x)+(d-_)*(d-_)+(a-f)*(a-f));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(d-_)/E,this.z=(a-f)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$l.prototype.isVector4=!0;var fe=$l,ua=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=t,h.height=e,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ia=class Ia{constructor(t,e,n,s,r,o,l,h,c,f,d,a,u,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,h,c,f,d,a,u,x,_,g)}set(t,e,n,s,r,o,l,h,c,f,d,a,u,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=h,p[2]=c,p[6]=f,p[10]=d,p[14]=a,p[3]=u,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let a=o*f,u=o*d,x=l*f,_=l*d;e[0]=h*f,e[4]=-h*d,e[8]=c,e[1]=u+x*c,e[5]=a-_*c,e[9]=-l*h,e[2]=_-a*c,e[6]=x+u*c,e[10]=o*h}else if(t.order==="YXZ"){let a=h*f,u=h*d,x=c*f,_=c*d;e[0]=a+_*l,e[4]=x*l-u,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-l,e[2]=u*l-x,e[6]=_+a*l,e[10]=o*h}else if(t.order==="ZXY"){let a=h*f,u=h*d,x=c*f,_=c*d;e[0]=a-_*l,e[4]=-o*d,e[8]=x+u*l,e[1]=u+x*l,e[5]=o*f,e[9]=_-a*l,e[2]=-o*c,e[6]=l,e[10]=o*h}else if(t.order==="ZYX"){let a=o*f,u=o*d,x=l*f,_=l*d;e[0]=h*f,e[4]=x*c-u,e[8]=a*c+_,e[1]=h*d,e[5]=_*c+a,e[9]=u*c-x,e[2]=-c,e[6]=l*h,e[10]=o*h}else if(t.order==="YZX"){let a=o*h,u=o*c,x=l*h,_=l*c;e[0]=h*f,e[4]=_-a*d,e[8]=x*d+u,e[1]=d,e[5]=o*f,e[9]=-l*f,e[2]=-c*f,e[6]=u*d+x,e[10]=a-_*d}else if(t.order==="XZY"){let a=o*h,u=o*c,x=l*h,_=l*c;e[0]=h*f,e[4]=-d,e[8]=c*f,e[1]=a*d+_,e[5]=o*f,e[9]=u*d-x,e[2]=x*d-u,e[6]=l*f,e[10]=_*d+a}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,Yu)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),br.crossVectors(pn,gi),s[0]=gi.x,s[4]=br.x,s[8]=pn.x,s[1]=gi.y,s[5]=br.y,s[9]=pn.y,s[2]=gi.z,s[6]=br.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],h=n[8],c=n[12],f=n[1],d=n[5],a=n[9],u=n[13],x=n[2],_=n[6],g=n[10],p=n[14],E=n[3],R=n[7],T=n[11],A=n[15],S=s[0],m=s[4],y=s[8],N=s[12],C=s[1],B=s[5],U=s[9],D=s[13],k=s[2],G=s[6],X=s[10],H=s[14],ot=s[3],q=s[7],ht=s[11],bt=s[15];return r[0]=o*S+l*C+h*k+c*ot,r[4]=o*m+l*B+h*G+c*q,r[8]=o*y+l*U+h*X+c*ht,r[12]=o*N+l*D+h*H+c*bt,r[1]=f*S+d*C+a*k+u*ot,r[5]=f*m+d*B+a*G+u*q,r[9]=f*y+d*U+a*X+u*ht,r[13]=f*N+d*D+a*H+u*bt,r[2]=x*S+_*C+g*k+p*ot,r[6]=x*m+_*B+g*G+p*q,r[10]=x*y+_*U+g*X+p*ht,r[14]=x*N+_*D+g*H+p*bt,r[3]=E*S+R*C+T*k+A*ot,r[7]=E*m+R*B+T*G+A*q,r[11]=E*y+R*U+T*X+A*ht,r[15]=E*N+R*D+T*H+A*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],h=t[9],c=t[13],f=t[2],d=t[6],a=t[10],u=t[14],x=t[3],_=t[7],g=t[11],p=t[15],E=h*u-c*a,R=l*u-c*d,T=l*a-h*d,A=o*u-c*f,S=o*a-h*f,m=o*d-l*f;return e*(_*E-g*R+p*T)-n*(x*E-g*A+p*S)+s*(x*R-_*A+p*m)-r*(x*T-_*S+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],h=t[2],c=t[6],f=t[10];return e*(o*f-l*c)-n*(r*f-l*h)+s*(r*c-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],h=t[6],c=t[7],f=t[8],d=t[9],a=t[10],u=t[11],x=t[12],_=t[13],g=t[14],p=t[15],E=e*l-n*o,R=e*h-s*o,T=e*c-r*o,A=n*h-s*l,S=n*c-r*l,m=s*c-r*h,y=f*_-d*x,N=f*g-a*x,C=f*p-u*x,B=d*g-a*_,U=d*p-u*_,D=a*p-u*g,k=E*D-R*U+T*B+A*C-S*N+m*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(l*D-h*U+c*B)*G,t[1]=(s*U-n*D-r*B)*G,t[2]=(_*m-g*S+p*A)*G,t[3]=(a*S-d*m-u*A)*G,t[4]=(h*C-o*D-c*N)*G,t[5]=(e*D-s*C+r*N)*G,t[6]=(g*T-x*m-p*R)*G,t[7]=(f*m-a*T+u*R)*G,t[8]=(o*U-l*C+c*y)*G,t[9]=(n*C-e*U-r*y)*G,t[10]=(x*S-_*T+p*E)*G,t[11]=(d*T-f*S-u*E)*G,t[12]=(l*N-o*B-h*y)*G,t[13]=(e*B-n*N+s*y)*G,t[14]=(_*R-x*A-g*E)*G,t[15]=(f*A-d*R+a*E)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,h=t.z,c=r*o,f=r*l;return this.set(c*o+n,c*l-s*h,c*h+s*l,0,c*l+s*h,f*l+n,f*h-s*o,0,c*h-s*l,f*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,h=e._w,c=r+r,f=o+o,d=l+l,a=r*c,u=r*f,x=r*d,_=o*f,g=o*d,p=l*d,E=h*c,R=h*f,T=h*d,A=n.x,S=n.y,m=n.z;return s[0]=(1-(_+p))*A,s[1]=(u+T)*A,s[2]=(x-R)*A,s[3]=0,s[4]=(u-T)*S,s[5]=(1-(a+p))*S,s[6]=(g+E)*S,s[7]=0,s[8]=(x+R)*m,s[9]=(g-E)*m,s[10]=(1-(a+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zi.set(s[0],s[1],s[2]).length(),l=Zi.set(s[4],s[5],s[6]).length(),h=Zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,f=1/l,d=1/h;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=f,Bn.elements[5]*=f,Bn.elements[6]*=f,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=o,n.y=l,n.z=h,this}makePerspective(t,e,n,s,r,o,l=En,h=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),a=(e+t)/(e-t),u=(n+s)/(n-s),x,_;if(h)x=r/(o-r),_=o*r/(o-r);else if(l===En)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===us)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=a,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=En,h=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),a=-(e+t)/(e-t),u=-(n+s)/(n-s),x,_;if(h)x=1/(o-r),_=o/(o-r);else if(l===En)x=-2/(o-r),_=-(o+r)/(o-r);else if(l===us)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=f,c[4]=0,c[8]=0,c[12]=a,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ia.prototype.isMatrix4=!0;var ae=Ia,Zi=new W,Bn=new ae,Xu=new W(0,0,0),Yu=new W(1,1,1),gi=new W,br=new W,pn=new W,Tc=new ae,wc=new nn,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],h=s[1],c=s[5],f=s[9],d=s[2],a=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(a,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,Ac=new W,Ji=new nn,si=new ae,Er=new W,Us=new W,Zu=new W,Ju=new nn,Rc=new W(1,0,0),Cc=new W(0,1,0),Pc=new W(0,0,1),Ic={type:"added"},Ku={type:"removed"},Ki={type:"childadded",child:null},zo={type:"childremoved",child:null},Ho=!0,Vo=!0,wn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new xn,n=new nn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ne}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ho,this.matrixWorldAutoUpdate=Vo,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Pc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Us,Er,this.up):si.lookAt(Er,Us,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(si),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ku),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let d=h[c];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=o(t.geometries),h=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),a=o(t.skeletons),u=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),a.length>0&&(n.skeletons=a),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let h=[];for(let c in l){let f=l[c];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo=t}};wn.DEFAULT_UP=new W(0,1,0);var vn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ju={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],a=f.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&a>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&a<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=zu(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Go(o,r,t+1/3),this.g=Go(o,r,t),this.b=Go(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Me.workingToColorSpace(tn.copy(this),t),Math.round(ve(tn.r*255,0,255))*65536+Math.round(ve(tn.g*255,0,255))*256+Math.round(ve(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),h,c,f=(l+o)/2;if(l===o)h=0,c=0;else{let d=o-l;switch(c=f<=.5?d/(o+l):d/(2-o-l),o){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=f,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){Me.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ui),kn.s===0&&(kn.h=Ui.h),Ui.s===0&&(Ui.h=kn.h);let n=Uo(kn.h,Ui.h,e),s=Uo(kn.s,Ui.s,e),r=Uo(kn.l,Ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Kt;Kt.NAMES=Uh;var hn=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new W,ri=new W,Wo=new W,ai=new W,ji=new W,Qi=new W,Lc=new W,qo=new W,Xo=new W,Yo=new W,$o=new fe,Zo=new fe,Jo=new fe,qs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ri.subVectors(n,e),Wo.subVectors(t,e);let o=zn.dot(zn),l=zn.dot(ri),h=zn.dot(Wo),c=ri.dot(ri),f=ri.dot(Wo),d=o*c-l*l;if(d===0)return r.set(0,0,0),null;let a=1/d,u=(c*h-l*f)*a,x=(o*f-l*h)*a;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,l,h){return this.getBarycoord(t,e,n,s,ai)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ai.x),h.addScaledVector(o,ai.y),h.addScaledVector(l,ai.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return $o.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),$o.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector(Jo,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ri.subVectors(t,e),zn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),zn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ji.subVectors(s,n),Qi.subVectors(r,n),qo.subVectors(t,n);let h=ji.dot(qo),c=Qi.dot(qo);if(h<=0&&c<=0)return e.copy(n);Xo.subVectors(t,s);let f=ji.dot(Xo),d=Qi.dot(Xo);if(f>=0&&d<=f)return e.copy(s);let a=h*d-f*c;if(a<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),e.copy(n).addScaledVector(ji,o);Yo.subVectors(t,r);let u=ji.dot(Yo),x=Qi.dot(Yo);if(x>=0&&u<=x)return e.copy(r);let _=u*c-h*x;if(_<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(Qi,l);let g=f*x-u*d;if(g<=0&&d-f>=0&&u-x>=0)return Lc.subVectors(r,s),l=(d-f)/(d-f+(u-x)),e.copy(s).addScaledVector(Lc,l);let p=1/(g+_+a);return o=_*p,l=a*p,e.copy(n).addScaledVector(ji,o).addScaledVector(Qi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fs),wr.subVectors(this.max,Fs),ts.subVectors(t.a,Fs),es.subVectors(t.b,Fs),ns.subVectors(t.c,Fs),!Ko(Qu,ts,es,ns,wr)))return!1;vi.subVectors(es,ts),xi.subVectors(ns,es),Fi.subVectors(ts,ns);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return Ko(e,ts,es,ns,wr)?(Ar.crossVectors(vi,xi),e=[Ar.x,Ar.y,Ar.z],Ko(e,ts,es,ns,wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,Tr=new Kn,ts=new W,es=new W,ns=new W,vi=new W,xi=new W,Fi=new W,Fs=new W,wr=new W,Ar=new W,Oi=new W,Qu=[1,0,0,0,1,0,0,0,1];function Ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let l=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),h=t.dot(Oi),c=e.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>l)return!1}return!0}var Ge=new W,Rr=new ee,tf=0,xe=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}};var Xs=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ef=new Kn,Os=new W,jo=new W,hi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(jo)),this.expandByPoint(Os.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nf=0,bn=new ae,Qo=new wn,is=new W,mn=new Kn,Bs=new Kn,Xn=new W,Cr=new W,Pr=new W,we=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Ys:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,mn.min),Pr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Cr),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Bs.setFromBufferAttribute(l),this.morphTargetsRelative?(Cr.addVectors(mn.min,Bs.min),Pr.addVectors(mn.max,Bs.max),mn.expandByPoint(Cr),mn.expandByPoint(Pr)):(mn.expandByPoint(Bs.min),mn.expandByPoint(Bs.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],h=this.morphTargetsRelative;for(let c=0,f=l.count;c<f;c++)Xn.fromBufferAttribute(l,c),h&&(is.fromBufferAttribute(t,c),Xn.add(is)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],h=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new W,h[N]=new W;let f=new W,d=new W,a=new W,u=new ee,x=new ee,_=new ee,g=new W,p=new W;function E(N,C,B){c[N]=c[C]=c[B]=1,f.fromBufferAttribute(n,N),d.fromBufferAttribute(n,C),a.fromBufferAttribute(n,B),u.fromBufferAttribute(r,N),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,B),d.sub(f),a.sub(f),x.sub(u),_.sub(u);let U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(a,-x.y).multiplyScalar(U),p.copy(a).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(U),l[N].add(g),l[C].add(g),l[B].add(g),h[N].add(p),h[C].add(p),h[B].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,C=R.length;N<C;++N){let B=R[N],U=B.start,D=B.count;for(let k=U,G=Math.min(t.count,U+D);k<G;k+=3)E(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new W,A=new W,S=new W,m=new W;function y(N){S.fromBufferAttribute(s,N),m.copy(S);let C=l[N];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),A.crossVectors(m,C);let U=A.dot(h[N])<0?-1:1;o.setXYZW(N,T.x,T.y,T.z,U)}for(let N=0,C=n.count;N<C;++N)c[N]&&y(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let a=0,u=n.count;a<u;a++)n.setXYZ(a,0,0,0);let s=new W,r=new W,o=new W,l=new W,h=new W,c=new W,f=new W,d=new W;if(t)for(let a=0,u=t.count;a<u;a+=3){let x=t.getX(a+0),_=t.getX(a+1),g=t.getX(a+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(f),h.add(f),c.add(f),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let a=0,u=e.count;a<u;a+=3)s.fromBufferAttribute(e,a+0),r.fromBufferAttribute(e,a+1),o.fromBufferAttribute(e,a+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(a+0,f.x,f.y,f.z),n.setXYZ(a+1,f.x,f.y,f.z),n.setXYZ(a+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(l,h){let c=l.array,f=l.itemSize,d=l.normalized,a=new c.constructor(h.length*f),u=0,x=0;for(let _=0,g=h.length;_<g;_++){l.isInterleavedBufferAttribute?u=h[_]*l.data.stride+l.offset:u=h[_]*f;for(let p=0;p<f;p++)a[x++]=c[u++]}return new xe(a,f,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=t(h,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let f=0,d=c.length;f<d;f++){let a=c[f],u=t(a,n);h.push(u)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,h=o.length;l<h;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let d=0,a=c.length;d<a;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let a=0,u=d.length;a<u;a++)f.push(d[a].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tl=new W,sf=new W,rf=new ne,gn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tl.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},af=0,ui=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=ws,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=xl,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let h=r[l];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new W,el=new W,Ir=new W,Lr=new W,vs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){el.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),l=Lr.dot(this.direction),h=-Lr.dot(Ir),c=Lr.lengthSq(),f=Math.abs(1-o*o),d,a,u,x;if(f>0)if(d=o*h-l,a=o*l-h,x=r*f,d>=0)if(a>=-x)if(a<=x){let _=1/f;d*=_,a*=_,u=d*(d+o*a+2*l)+a*(o*d+a+2*h)+c}else a=r,d=Math.max(0,-(o*a+l)),u=-d*d+a*(a+2*h)+c;else a=-r,d=Math.max(0,-(o*a+l)),u=-d*d+a*(a+2*h)+c;else a<=-x?(d=Math.max(0,-(-o*r+l)),a=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+a*(a+2*h)+c):a<=x?(d=0,a=Math.min(Math.max(-r,-h),r),u=a*(a+2*h)+c):(d=Math.max(0,-(o*r+l)),a=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+a*(a+2*h)+c);else a=o>0?-r:r,d=Math.max(0,-(o*a+l)),u=-d*d+a*(a+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(el).addScaledVector(Ir,a),u}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,h=n+o;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,h,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,a=this.origin;return c>=0?(n=(t.min.x-a.x)*c,s=(t.max.x-a.x)*c):(n=(t.max.x-a.x)*c,s=(t.min.x-a.x)*c),f>=0?(r=(t.min.y-a.y)*f,o=(t.max.y-a.y)*f):(r=(t.max.y-a.y)*f,o=(t.min.y-a.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(t.min.z-a.z)*d,h=(t.max.z-a.z)*d):(l=(t.max.z-a.z)*d,h=(t.min.z-a.z)*d),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,h=l.x,c=l.y,f=l.z,d=t.x-o.x,a=t.y-o.y,u=t.z-o.z,x=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,E=n.y-o.y,R=n.z-o.z,T=Math.abs(h),A=Math.abs(c),S=Math.abs(f),m,y,N,C,B,U,D,k,G,X,H,ot;if(T>=A&&T>=S?(N=h,U=d,G=x,ot=p,h>=0?(m=c,y=f,C=a,B=u,D=_,k=g,X=E,H=R):(m=f,y=c,C=u,B=a,D=g,k=_,X=R,H=E)):A>=S?(N=c,U=a,G=_,ot=E,c>=0?(m=f,y=h,C=u,B=d,D=g,k=x,X=R,H=p):(m=h,y=f,C=d,B=u,D=x,k=g,X=p,H=R)):(N=f,U=u,G=g,ot=R,f>=0?(m=h,y=c,C=d,B=a,D=x,k=_,X=p,H=E):(m=c,y=h,C=a,B=d,D=_,k=x,X=E,H=p)),N===0)return null;let q=m/N,ht=y/N,bt=1/N,Ct=C-q*U,zt=B-ht*U,at=D-q*G,St=k-ht*G,Dt=X-q*ot,Ht=H-ht*ot,Tt=Dt*St-Ht*at,Xt=Ct*Ht-zt*Dt,At=at*zt-St*Ct;if(s){if(Tt<0||Xt<0||At<0)return null}else if((Tt<0||Xt<0||At<0)&&(Tt>0||Xt>0||At>0))return null;let _t=Tt+Xt+At;if(_t===0)return null;let Bt=bt*(Tt*U+Xt*G+At*ot);return(_t>0?Bt<0:Bt>0)?null:this.at(Bt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dc=new ae,Bi=new vs,Dr=new hi,Nc=new W,Nr=new W,Ur=new W,Fr=new W,Uc=new W,Fc=new W,Oc=new W,Or=new ee,Br=new ee,kr=new ee,nl=new fe,zr=new fe,Bc=new W,Hr=new W,de=class extends wn{constructor(t=new we,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(o&&h){zr.setScalar(0);for(let c=0,f=o.length;c<f;c++){let d=h[c];d!==0&&(nl.fromBufferAttribute(o[c],e),l?zr.addScaledVector(nl,d):zr.addScaledVector(nl.sub(n),d))}n.add(zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Dr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Dr,Nc)===null||Bi.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,a=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,_=a.length;x<_;x++){let g=a[x],p=o[g.materialIndex],E=Math.max(g.start,u.start),R=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let T=E,A=R;T<A;T+=3){let S=l.getX(T),m=l.getX(T+1),y=l.getX(T+2);s=Vr(this,p,t,n,c,f,d,S,m,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=x,p=_;g<p;g+=3){let E=l.getX(g),R=l.getX(g+1),T=l.getX(g+2);s=Vr(this,o,t,n,c,f,d,E,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,_=a.length;x<_;x++){let g=a[x],p=o[g.materialIndex],E=Math.max(g.start,u.start),R=Math.min(h.count,Math.min(g.start+g.count,u.start+u.count));for(let T=E,A=R;T<A;T+=3){let S=T,m=T+1,y=T+2;s=Vr(this,p,t,n,c,f,d,S,m,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),_=Math.min(h.count,u.start+u.count);for(let g=x,p=_;g<p;g+=3){let E=g,R=g+1,T=g+2;s=Vr(this,o,t,n,c,f,d,E,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function of(i,t,e,n,s,r,o,l){let h;if(t.side===ln?h=n.intersectTriangle(o,r,s,!0,l):h=n.intersectTriangle(s,r,o,t.side===Ri,l),h===null)return null;Hr.copy(l),Hr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,r,o,l,h,c){i.getVertexAttribute("position",l,Nr),i.getVertexAttribute("position",h,Ur),i.getVertexAttribute("position",c,Fr);let f=of(i,t,e,n,Nr,Ur,Fr,Bc);if(f){let d=new W;qs.getBarycoord(Bc,Nr,Ur,Fr,d),s&&(i.getVertexAttribute("uv",l,Or),i.getVertexAttribute("uv",h,Br),i.getVertexAttribute("uv",c,kr),f.uv=new ee().addScaledVector(Or,d.x).addScaledVector(Br,d.y).addScaledVector(kr,d.z)),r&&(i.getVertexAttribute("uv1",l,Or),i.getVertexAttribute("uv1",h,Br),i.getVertexAttribute("uv1",c,kr),f.uv1=new ee().addScaledVector(Or,d.x).addScaledVector(Br,d.y).addScaledVector(kr,d.z)),o&&(i.getVertexAttribute("normal",l,Uc),i.getVertexAttribute("normal",h,Fc),i.getVertexAttribute("normal",c,Oc),f.normal=new W().addScaledVector(Uc,d.x).addScaledVector(Fc,d.y).addScaledVector(Oc,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let a={a:l,b:h,c,normal:new W,materialIndex:0};qs.getNormal(Nr,Ur,Fr,a.normal),f.face=a,f.barycoord=d}return f}var fi=class extends sn{constructor(t=null,e=1,n=1,s,r,o,l,h,c=Be,f=Be,d,a){super(null,o,l,h,c,f,s,r,d,a),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ss=new ae,kc=new ae,Gr=[],zc=new Kn,lf=new ae,ks=new de,zs=new hi,Mi=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),zc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(zc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),zs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),kc.multiplyMatrices(n,ss),ks.matrixWorld=kc,ks.raycast(t,Gr);for(let o=0,l=Gr.length;o<l;o++){let h=Gr[o];h.instanceId=r,h.object=this,e.push(h)}Gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(s*this.count),s,this.count,Fa,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,h=s*t;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ki=new hi,cf=new ee(.5,.5),Wr=new W,Si=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],h=r[2],c=r[3],f=r[4],d=r[5],a=r[6],u=r[7],x=r[8],_=r[9],g=r[10],p=r[11],E=r[12],R=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-o,u-f,p-x,A-E).normalize(),s[1].setComponents(c+o,u+f,p+x,A+E).normalize(),s[2].setComponents(c+l,u+d,p+_,A+R).normalize(),s[3].setComponents(c-l,u-d,p-_,A-R).normalize(),n)s[4].setComponents(h,a,g,T).normalize(),s[5].setComponents(c-h,u-a,p-g,A-T).normalize();else if(s[4].setComponents(c-h,u-a,p-g,A-T).normalize(),e===En)s[5].setComponents(c+h,u+a,p+g,A+T).normalize();else if(e===us)s[5].setComponents(h,a,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=cf.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hc=new ae,da=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Hc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pa=class extends ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vc=new ae,ll=new vs,qr=new hi,Xr=new W,An=class extends wn{constructor(t=new we,e=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Vc.copy(s).invert(),ll.copy(t.ray).applyMatrix4(Vc);let l=r/s.getMaxScaleOnAxis(),h=l*l,c=n.index,d=n.attributes.position;if(c!==null){let a=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let x=a,_=u;x<_;x++){let g=c.getX(x);Xr.fromBufferAttribute(d,g),Gc(Xr,g,h,s,t,e,this)}}else{let a=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=a,_=u;x<_;x++)Xr.fromBufferAttribute(d,x),Gc(Xr,x,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Gc(i,t,e,n,s,r,o){let l=ll.distanceSqToPoint(i);if(l<e){let h=new W;ll.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zs=class extends sn{constructor(t=[],e=pi,n,s,r,o,l,h,c,f){super(t,e,n,s,r,o,l,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends sn{constructor(t,e,n,s,r,o,l,h,c){super(t,e,n,s,r,o,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends sn{constructor(t,e,n=Vn,s,r,o,l=Be,h=Be,c,f=Zn,d=1){if(f!==Zn&&f!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:t,height:e,depth:d};super(a,s,r,o,l,h,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Js=class extends di{constructor(t,e=Vn,n=pi,s,r,o=Be,l=Be,h,c=Zn){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,l,h,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ks=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],f=[],d=[],a=0,u=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function x(_,g,p,E,R,T,A,S,m,y,N){let C=T/m,B=A/y,U=T/2,D=A/2,k=S/2,G=m+1,X=y+1,H=0,ot=0,q=new W;for(let ht=0;ht<X;ht++){let bt=ht*B-D;for(let Ct=0;Ct<G;Ct++){let zt=Ct*C-U;q[_]=zt*E,q[g]=bt*R,q[p]=k,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[p]=S>0?1:-1,f.push(q.x,q.y,q.z),d.push(Ct/m),d.push(1-ht/y),H+=1}}for(let ht=0;ht<y;ht++)for(let bt=0;bt<m;bt++){let Ct=a+bt+G*ht,zt=a+bt+G*(ht+1),at=a+(bt+1)+G*(ht+1),St=a+(bt+1)+G*ht;h.push(Ct,zt,St),h.push(zt,at,St),ot+=6}l.addGroup(u,ot,N),u+=ot,a+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _s=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],a=[],u=[],x=0,_=[],g=n/2,p=0;E(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(u,2));function E(){let T=new W,A=new W,S=0,m=(e-t)/n;for(let y=0;y<=r;y++){let N=[],C=y/r,B=C*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,k=D*h+l,G=Math.sin(k),X=Math.cos(k);A.x=B*G,A.y=-C*n+g,A.z=B*X,d.push(A.x,A.y,A.z),T.set(G,m,X).normalize(),a.push(T.x,T.y,T.z),u.push(D,1-C),N.push(x++)}_.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){let C=_[N][y],B=_[N+1][y],U=_[N+1][y+1],D=_[N][y+1];(t>0||N!==0)&&(f.push(C,B,D),S+=3),(e>0||N!==r-1)&&(f.push(B,U,D),S+=3)}c.addGroup(p,S,0),p+=S}function R(T){let A=x,S=new ee,m=new W,y=0,N=T===!0?t:e,C=T===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*C,0),a.push(0,C,0),u.push(.5,.5),x++;let B=x;for(let U=0;U<=s;U++){let k=U/s*h+l,G=Math.cos(k),X=Math.sin(k);m.x=N*X,m.y=g*C,m.z=N*G,d.push(m.x,m.y,m.z),a.push(0,C,0),S.x=G*.5+.5,S.y=X*.5*C+.5,u.push(S.x,S.y),x++}for(let U=0;U<s;U++){let D=A+U,k=B+U;T===!0?f.push(k,k+1,D):f.push(k+1,k,D),y+=3}c.addGroup(p,y,T===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var We=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),h=Math.floor(s),c=l+1,f=h+1,d=t/l,a=e/h,u=[],x=[],_=[],g=[];for(let p=0;p<f;p++){let E=p*a-o;for(let R=0;R<c;R++){let T=R*d-r;x.push(T,-E,0),_.push(0,0,1),g.push(R/l),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let E=0;E<l;E++){let R=E+c*p,T=E+c*(p+1),A=E+1+c*(p+1),S=E+1+c*p;u.push(R,T,S),u.push(T,A,S)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ys=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+l,Math.PI),c=0,f=[],d=new W,a=new W,u=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){let E=[],R=p/n,T=o+R*l,A=t*Math.cos(T),S=Math.sqrt(t*t-A*A),m=0;p===0&&o===0?m=.5/e:p===n&&h===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let N=y/e,C=s+N*r;d.x=-S*Math.cos(C),d.y=A,d.z=S*Math.sin(C),x.push(d.x,d.y,d.z),a.copy(d).normalize(),_.push(a.x,a.y,a.z),g.push(N+m,1-R),E.push(c++)}f.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let R=f[p][E+1],T=f[p][E],A=f[p+1][E],S=f[p+1][E+1];(p!==0||o>0)&&u.push(R,T,S),(p!==n-1||h<Math.PI)&&u.push(T,A,S)}this.setIndex(u),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wc(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wc(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Fh={clone:Wi,merge:an},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},js=class extends Ei{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ga=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],h=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case al:r=t,l=2*e-n;break;case ol:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case al:o=t,h=2*n-e;break;case ol:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=this._offsetPrev,d=this._offsetNext,a=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,p=-a*g+2*a*_-a*x,E=(1+a)*g+(-1.5-2*a)*_+(-.5+a)*x+1,R=(-1-u)*g+(1.5+u)*_+.5*x,T=u*g-u*_;for(let A=0;A!==l;++A)r[A]=p*o[f+A]+E*o[c+A]+R*o[h+A]+T*o[d+A];return r}},_a=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=(n-e)/(s-e),d=1-f;for(let a=0;a!==l;++a)r[a]=o[c+a]*d+o[h+a]*f;return r}},ya=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ma=class extends Ti{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=t*l,c=h-l,f=this.inTangents,d=this.outTangents;if(!f||!d){let x=(n-e)/(s-e),_=1-x;for(let g=0;g!==l;++g)r[g]=o[c+g]*_+o[h+g]*x;return r}let a=l*2,u=t-1;for(let x=0;x!==l;++x){let _=o[c+x],g=o[h+x],p=u*a+x*2,E=d[p],R=d[p+1],T=t*a+x*2,A=f[T],S=f[T+1],m=pf(n,e,E,A,s);r[x]=Oh(m,_,R,S,g)}return r}};function Oh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function df(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Oh(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let h=df(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yr(t.settings)&&(n.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break;case sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yr(this.settings)&&(qc(this.settings.inTangents,t),qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yr(this.settings)&&(Xc(this.settings.inTangents,t),Xc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){te("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(o!==null&&o>h){te("KeyframeTrack: Out of order keys.",this,l,h,o),t=!1;break}o=h}if(s!==void 0&&ku(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let l=1;l<r;++l){let h=!1,c=t[l],f=t[l+1];if(c!==f&&(l!==1||c!==t[0]))if(s)h=!0;else{let d=l*n,a=d-n,u=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[a+x]||_!==e[u+x]){h=!0;break}}}if(h){if(l!==o){t[o]=t[l];let d=l*n,a=o*n;for(let u=0;u!==n;++u)e[a+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,h=o*n,c=0;c!==n;++c)e[h+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=la;var wi=class extends _n{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Hs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var ba=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="number";var Ea=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,h=(n-e)/(s-e),c=t*l;for(let f=c+l;c!==f;c+=4)nn.slerpFlat(r,0,o,c-l,o,c,h);return r}},Qs=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends _n{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Hs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="vector";var Qr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,l),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,a=c.length;d<a;d+=2){let u=c[d],x=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bh=new wa,Ms=class{constructor(t){this.manager=t!==void 0?t:Bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=new WeakMap,Aa=class extends Ms{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=as.get(o);d===void 0&&(d=[],as.set(o,d)),d.push({onLoad:e,onError:s})}return o}let l=fs("img");function h(){f(),e&&e(this);let d=as.get(this)||[];for(let a=0;a<d.length;a++){let u=d[a];u.onLoad&&u.onLoad(this)}as.delete(this),r.manager.itemEnd(t)}function c(d){f(),s&&s(d),Qr.remove(`image:${t}`);let a=as.get(this)||[];for(let u=0;u<a.length;u++){let x=a[u];x.onError&&x.onError(d)}as.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){l.removeEventListener("load",h,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Qr.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var un=class extends Ms{constructor(t){super(t)}load(t,e,n,s){let r=new sn,o=new Aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ra=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var il=new ae,$c=new W,Zc=new W,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$c.setFromMatrixPosition(t.matrixWorld),e.position.copy($c),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===us||t.reversedDepth?e.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$r=new W,Zr=new nn,Yn=new W,tr=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($r,Zr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Zr,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose($r,Zr,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Zr,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_i=new W,Jc=new ee,Kc=new ee,Fe=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Kc),e.subVectors(Kc,Jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cl=class extends Ca{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Ra{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var os=-90,ls=1,Es=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(os,ls,t,e);s.layers=this.layers,this.add(s);let r=new Fe(os,ls,t,e);r.layers=this.layers,this.add(r);let o=new Fe(os,ls,t,e);o.layers=this.layers,this.add(o);let l=new Fe(os,ls,t,e);l.layers=this.layers,this.add(l);let h=new Fe(os,ls,t,e);h.layers=this.layers,this.add(h);let c=new Fe(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,h]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,h,c,f]=this.children,d=t.getRenderTarget(),a=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,a,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pa=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vl="\\[\\]\\.:\\/",mf=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",gf="[^"+Vl.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",Gl),xf=/(WCOD+)?/.source.replace("WCOD",gf),_f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Mf=new RegExp("^"+vf+xf+_f+yf+"$"),Sf=["material","materials","bones","map"],Jr=["__proto__","constructor","prototype"],hl=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let h=n(l.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jr.includes(n)||Jr.includes(e.objectIndex)||Jr.includes(s)||Jr.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=hl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);var jc=new ae,zi=class{constructor(t,e,n=0,s=1/0){this.ray=new vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(Qc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ul(t[s],this,n,e);return n.sort(Qc),n}};function Qc(i,t){return i.distance-t.distance}function ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)ul(r[o],t,e,!0)}}var Zl=class Zl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Zl.prototype.isMatrix2=!0;var fl=Zl;function Wl(i,t,e,n){let s=bf(n);switch(e){case Dl:return i*t;case Fa:return i*t/s.components*s.byteLength;case Oa:return i*t/s.components*s.byteLength;case Pi:return i*t*2/s.components*s.byteLength;case Ba:return i*t*2/s.components*s.byteLength;case Nl:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case za:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case qa:case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case lr:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ho:case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bf(i){switch(i){case fn:case Cl:return{byteLength:1,components:1};case As:case Pl:case Mn:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case Vn:case Da:case yn:return{byteLength:4,components:1};case Il:case Ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function au(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tf(i){let t=new WeakMap;function e(h,c){let f=h.array,d=h.usage,a=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,d),h.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:a}}function n(h,c,f){let d=c.array,a=c.updateRanges;if(i.bindBuffer(f,h),a.length===0)i.bufferSubData(f,0,d);else{a.sort(s);let u=0;for(let x=1;x<a.length;x++){let _=a[u],g=a[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,a[u]=g)}a.length=u+1;for(let x=0,_=a.length;x<_;x++){let g=a[x];i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(h,c){return h.start-c.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=t.get(h);c&&(i.deleteBuffer(c.buffer),t.delete(h))}function l(h,c){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let d=t.get(h);(!d||d.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=t.get(h);if(f===void 0)t.set(h,e(h,c));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,h,c),f.version=h.version}}return{get:r,remove:o,update:l}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vd=`#ifdef USE_ANISOTROPY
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
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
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
#endif`,bd=`uniform sampler2D dfgLUT;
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
}`,Ed=`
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ld=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ud=`#if defined( USE_POINTS_UV )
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
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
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
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Dp=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:wf,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:kf,bumpmap_pars_fragment:zf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Wf,color_fragment:qf,color_pars_fragment:Xf,color_pars_vertex:Yf,color_vertex:$f,common:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:td,colorspace_fragment:ed,colorspace_pars_fragment:nd,envmap_fragment:id,envmap_common_pars_fragment:sd,envmap_pars_fragment:rd,envmap_pars_vertex:ad,envmap_physical_pars_fragment:vd,envmap_vertex:od,fog_vertex:ld,fog_pars_vertex:cd,fog_fragment:hd,fog_pars_fragment:ud,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:pd,lights_lambert_pars_fragment:md,lights_pars_begin:gd,lights_toon_fragment:xd,lights_toon_pars_fragment:_d,lights_phong_fragment:yd,lights_phong_pars_fragment:Md,lights_physical_fragment:Sd,lights_physical_pars_fragment:bd,lights_fragment_begin:Ed,lights_fragment_maps:Td,lights_fragment_end:wd,lightprobes_pars_fragment:Ad,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:Cd,logdepthbuf_pars_vertex:Pd,logdepthbuf_vertex:Id,map_fragment:Ld,map_pars_fragment:Dd,map_particle_fragment:Nd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:Od,morphinstance_vertex:Bd,morphcolor_vertex:kd,morphnormal_vertex:zd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Vd,normal_fragment_begin:Gd,normal_fragment_maps:Wd,normal_pars_fragment:qd,normal_pars_vertex:Xd,normal_vertex:Yd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Zd,clearcoat_normal_fragment_maps:Jd,clearcoat_pars_fragment:Kd,iridescence_pars_fragment:jd,opaque_fragment:Qd,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:fp,skinning_vertex:dp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:xp,transmission_fragment:_p,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:bp,worldpos_vertex:Ep,background_vert:Tp,background_frag:wp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Ip,depth_frag:Lp,distance_vert:Dp,distance_frag:Np,equirect_vert:Up,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:kp,meshbasic_frag:zp,meshlambert_vert:Hp,meshlambert_frag:Vp,meshmatcap_vert:Gp,meshmatcap_frag:Wp,meshnormal_vert:qp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:$p,meshphysical_vert:Zp,meshphysical_frag:Jp,meshtoon_vert:Kp,meshtoon_frag:jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},dr=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Hi});r.uniforms.tEquirect.value=e;let o=new de(s,r),l=e.minFilter;return e.minFilter===ke&&(e.minFilter=Pe),new Es(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Es(1,10,null),this._boxMesh=new de(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===pi||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function So(i,t,e){return new dr(i,{minFilter:ke,generateMipmaps:t,type:Mn,colorSpace:Vs,depthBuffer:e})}function Ps(i,t,e){return new pe({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:ln,blending:Hi,depthTest:!1,depthWrite:!1})}function kh(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zh(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rm=256,Hh=256,am=512,jl=class{constructor(t){this._cubeMapGenerator=new Mo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xo(6/r),16),rm),l=Math.min(2*o,Hh),h=2/l,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-h*h/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=So(o,!1,!1),n.texture.minFilter=Pe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=om());let a=this._blurMaterial.uniforms;return a.envMap.value=d.texture,a.falloff.value=-.5/(f*f),a.level.value=Math.log2(d.width/l),a.sourceSize.value=l,a.radius.value=o>16?Math.ceil(4*f/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===pi||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xo(s),Hh),am);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=So(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function om(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ei={basic:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:an([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:an([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:an([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:an([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:an([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:an([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:an([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:an([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:an([Ut.common,Ut.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:an([Ut.lights,Ut.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:an([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var _o={r:0,b:0,g:0},lm=new ae,ou=new ne;ou.set(-1,0,0,0,1,0,0,0,1);function cm(i,t,e,n,s,r){let o=new Kt(0),l=s===!0?0:1,h,c,f=null,d=0,a=null,u=new WeakMap,x=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let m=S.mapping;(m===pi||m===Ci||m===nr||m===ir)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=t.get(S)}return S}function g(A){let S=A.background,m=u.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(A,m));let y=A.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==y){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;x===null&&(x=new jl(i)),m.renderTarget=x.fromTexture(S,y,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(A){let S=!1,m=_(A);m===null?R(o,l):m&&m.isColor&&(R(m,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(A,S){let m=_(S);m&&m.isCubeTexture?(c===void 0&&(c=new de(new bi(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Wi(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ou),c.material.toneMapped=Me.getTransfer(m.colorSpace)!==Te,(f!==m||d!==m.version||a!==i.toneMapping)&&(c.material.needsUpdate=!0,f=m,d=m.version,a=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(h===void 0&&(h=new de(new We(2,2),new pe({name:"BackgroundMaterial",uniforms:Wi(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=m,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=Me.getTransfer(m.colorSpace)!==Te,m.matrixAutoUpdate===!0&&m.updateMatrix(),h.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||d!==m.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,f=m,d=m.version,a=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function R(A,S){A.getRGB(_o,Hl(i)),e.buffers.color.setClear(_o.r,_o.g,_o.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),l=S,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,R(o,l)},render:p,addToRenderList:E,dispose:T}}function hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(B,U,D,k,G){let X=!1,H=d(B,k,D,U);r!==H&&(r=H,c(r.object)),X=u(B,k,D,G),X&&x(B,k,D,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,T(B,U,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function h(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function d(B,U,D,k){let G=k.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let H=B.isInstancedMesh===!0?B.id:0,ot=X[H];ot===void 0&&(ot={},X[H]=ot);let q=ot[D.id];q===void 0&&(q={},ot[D.id]=q);let ht=q[G];return ht===void 0&&(ht=a(h()),q[G]=ht),ht}function a(B){let U=[],D=[],k=[];for(let G=0;G<e;G++)U[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:B,attributes:{},index:null}}function u(B,U,D,k){let G=r.attributes,X=U.attributes,H=0,ot=D.getAttributes();for(let q in ot)if(ot[q].location>=0){let bt=G[q],Ct=X[q];if(Ct===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(Ct=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(Ct=B.instanceColor)),bt===void 0||bt.attribute!==Ct||Ct&&bt.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function x(B,U,D,k){let G={},X=U.attributes,H=0,ot=D.getAttributes();for(let q in ot)if(ot[q].location>=0){let bt=X[q];bt===void 0&&(q==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),q==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor));let Ct={};Ct.attribute=bt,bt&&bt.data&&(Ct.data=bt.data),G[q]=Ct,H++}r.attributes=G,r.attributesNum=H,r.index=k}function _(){let B=r.newAttributes;for(let U=0,D=B.length;U<D;U++)B[U]=0}function g(B){p(B,0)}function p(B,U){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),G[B]!==U&&(i.vertexAttribDivisor(B,U),G[B]=U)}function E(){let B=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==B[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function R(B,U,D,k,G,X,H){H===!0?i.vertexAttribIPointer(B,U,D,G,X):i.vertexAttribPointer(B,U,D,k,G,X)}function T(B,U,D,k){_();let G=k.attributes,X=D.getAttributes(),H=U.defaultAttributeValues;for(let ot in X){let q=X[ot];if(q.location>=0){let ht=G[ot];if(ht===void 0&&(ot==="instanceMatrix"&&B.instanceMatrix&&(ht=B.instanceMatrix),ot==="instanceColor"&&B.instanceColor&&(ht=B.instanceColor)),ht!==void 0){let bt=ht.normalized,Ct=ht.itemSize,zt=t.get(ht);if(zt===void 0)continue;let at=zt.buffer,St=zt.type,Dt=zt.bytesPerElement,Ht=St===i.INT||St===i.UNSIGNED_INT||ht.gpuType===Da;if(ht.isInterleavedBufferAttribute){let Tt=ht.data,Xt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,At=ht.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)p(q.location+_t,Tt.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let _t=0;_t<q.locationSize;_t++)g(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,at);for(let _t=0;_t<q.locationSize;_t++)R(q.location+_t,Ct/q.locationSize,St,bt,Xt*Dt,(At+Ct/q.locationSize*_t)*Dt,Ht)}else{if(ht.isInstancedBufferAttribute){for(let Tt=0;Tt<q.locationSize;Tt++)p(q.location+Tt,ht.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Tt=0;Tt<q.locationSize;Tt++)g(q.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Tt=0;Tt<q.locationSize;Tt++)R(q.location+Tt,Ct/q.locationSize,St,bt,Ct*Dt,Ct/q.locationSize*Tt*Dt,Ht)}}else if(H!==void 0){let bt=H[ot];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(q.location,bt);break;case 3:i.vertexAttrib3fv(q.location,bt);break;case 4:i.vertexAttrib4fv(q.location,bt);break;default:i.vertexAttrib1fv(q.location,bt)}}}}E()}function A(){N();for(let B in n){let U=n[B];for(let D in U){let k=U[D];for(let G in k){let X=k[G];for(let H in X)f(X[H].object),delete X[H];delete k[G]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let U=n[B.id];for(let D in U){let k=U[D];for(let G in k){let X=k[G];for(let H in X)f(X[H].object),delete X[H];delete k[G]}}delete n[B.id]}function m(B){for(let U in n){let D=n[U];for(let k in D){let G=D[k];if(G[B.id]===void 0)continue;let X=G[B.id];for(let H in X)f(X[H].object),delete X[H];delete G[B.id]}}}function y(B){for(let U in n){let D=n[U],k=B.isInstancedMesh===!0?B.id:0,G=D[k];if(G!==void 0){for(let X in G){let H=G[X];for(let ot in H)f(H[ot].object),delete H[ot];delete G[X]}delete D[k],Object.keys(D).length===0&&delete n[U]}}}function N(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function um(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),e.update(c,n,f))}function l(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let a=0;for(let u=0;u<f;u++)a+=c[u];e.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==cn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let y=m===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==fn&&m!==yn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=h(c);f!==c&&(se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),a=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:a,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:T,maxSamples:A,samples:S}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gn,l=new ne,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,a){let u=d.length!==0||a||n!==0||s;return s=a,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,a){e=f(d,a,0)},this.setState=function(d,a,u){let x=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?f(null):c();else{let E=r?0:n,R=E*4,T=p.clippingState||null;h.value=T,T=f(x,a,R,u);for(let A=0;A!==R;++A)T[A]=e[A];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,a,u,x){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=h.value,x!==!0||g===null){let p=u+_*4,E=a.matrixWorldInverse;l.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,T=u;R!==_;++R,T+=4)o.copy(d[R]).applyMatrix4(E,l),o.normal.toArray(g,T),g[T+3]=o.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Vh=256,pm=3,mm=20,lu=256,cu=16,gm=3,vm=new W,xm=new Kt,Cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=vm}=r,h=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=h.autoClear,a=h.autoClearColor,u=h.autoClearDepth,x=h.autoClearStencil,_=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(t.background=h.getClearColor(xm));let g=new Es(n,s,f);return g.position.copy(l),g.update(h,t),h.autoClear=d,h.autoClearColor=a,h.autoClearDepth=u,h.autoClearStencil=x,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vh,xo(t))}_fromTexture(t,e){t.mapping===pi||t.mapping===Ci?this._setSize(t.image.length===0?Vh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=So(t,!1,!1),n=Math.log2(t)-pm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=So(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=ym());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cu);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-gm)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(lu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _m(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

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
	`)}function ym(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cu}},`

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
	`)}function Mm(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mm}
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
	`)}function Sm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(a,u=!1){return a==null?null:u?o(a):r(a)}function r(a){if(a&&a.isTexture){let u=a.mapping;if(u===nr||u===ir)if(t.has(a)){let x=t.get(a).texture;return l(x,a.mapping)}else{let x=a.image;if(x&&x.height>0){let _=new dr(x.height);return _.fromEquirectangularTexture(i,a),t.set(a,_),a.addEventListener("dispose",c),l(_.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let u=a.mapping,x=u===nr||u===ir,_=u===pi||u===Ci;if(x||_){let g=e.get(a),p=g!==void 0?g.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new Cs(i)),g=x?n.fromEquirectangular(a,g):n.fromCubemap(a,g),g.texture.pmremVersion=a.pmremVersion,e.set(a,g),g.texture;if(g!==void 0)return g.texture;{let E=a.image;return x&&E&&E.height>0||_&&E&&h(E)?(n===null&&(n=new Cs(i)),g=x?n.fromEquirectangular(a):n.fromCubemap(a),g.texture.pmremVersion=a.pmremVersion,e.set(a,g),a.addEventListener("dispose",f),g.texture):null}}}return a}function l(a,u){return u===nr?a.mapping=pi:u===ir&&(a.mapping=Ci),a}function h(a){let u=0,x=6;for(let _=0;_<x;_++)a[_]!==void 0&&u++;return u===x}function c(a){let u=a.target;u.removeEventListener("dispose",c);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function f(a){let u=a.target;u.removeEventListener("dispose",f);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){h(x.target)}function h(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function f(x){let _=x.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(x){let _=x.index,g=x.attributes.position,p=0;if(g===void 0)return;let E=_!==null?_.count:g.count-1,R=g.count>=65535?Ys:Xs,T=new R(Math.ceil(E/3)*6,1),A=T.array;if(_!==null){let m=_.array;p=_.version;for(let y=0,N=0;y<E;y+=3){let C=m[y+0],B=m[y+1],U=m[y+2];A[N++]=C,A[N++]=B,A[N++]=B,A[N++]=U,A[N++]=U,A[N++]=C}}else{p=g.version;for(let m=0,y=0;m<E;m+=3){let N=m+0,C=m+1,B=m+2;A[y++]=N,A[y++]=C,A[y++]=C,A[y++]=B,A[y++]=B,A[y++]=N}}T.version=p;let S=r.get(x);S&&t.remove(S),r.set(x,T)}function a(x){let _=r.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&d(x)}else d(x);return r.get(x)}function u(){for(let x in s){let _=s[x].deref();_!==void 0&&h(_)}}return{get:c,update:f,getWireframeAttribute:a,dispose:u}}function Tm(i,t,e){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function h(d,a){i.drawElements(n,a,r,d*o),e.update(a,n,1)}function c(d,a,u){u!==0&&(i.drawElementsInstanced(n,a,r,d*o,u),e.update(a,n,u))}function f(d,a,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,d,0,u);let _=0;for(let g=0;g<u;g++)_+=a[g];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=f}function wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,t,e){let n=new WeakMap,s=new fe;function r(o,l,h){let c=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=f!==void 0?f.length:0,a=n.get(l);if(a===void 0||a.count!==d){let N=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",N)};a!==void 0&&a.texture.dispose();let u=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],R=0;u===!0&&(R=1),x===!0&&(R=2),_===!0&&(R=3);let T=l.attributes.position.count*R,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*A*4*d),m=new Ws(S,T,A,d);m.type=yn,m.needsUpdate=!0;let y=R*4;for(let C=0;C<d;C++){let B=g[C],U=p[C],D=E[C],k=T*A*4*C;for(let G=0;G<B.count;G++){let X=G*y;u===!0&&(s.fromBufferAttribute(B,G),S[k+X+0]=s.x,S[k+X+1]=s.y,S[k+X+2]=s.z,S[k+X+3]=0),x===!0&&(s.fromBufferAttribute(U,G),S[k+X+4]=s.x,S[k+X+5]=s.y,S[k+X+6]=s.z,S[k+X+7]=0),_===!0&&(s.fromBufferAttribute(D,G),S[k+X+8]=s.x,S[k+X+9]=s.y,S[k+X+10]=s.z,S[k+X+11]=D.itemSize===4?s.w:1)}}a={count:d,texture:m,size:new ee(T,A)},n.set(l,a),l.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let x=l.morphTargetsRelative?1:1-u;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",a.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function Rm(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,d=c.geometry,a=t.get(c,d);if(r.get(a)!==f&&(t.update(a),r.set(a,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return a}function l(){r=new WeakMap}function h(c){let f=c.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}var Cm={[yl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[wl]:"NEUTRAL_TONE_MAPPING",[El]:"CUSTOM_TONE_MAPPING"};function Pm(i,t,e,n,s,r){let o=new rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,c=null,f=new we;f.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Re([0,2,0,0,2,0],2));let d=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new de(f,d),u=new bs(-1,1,1,-1,0,1),x=null,_=null,g=!1,p,E=null,R=[],T=!1,A=performance.now();this.setSize=function(S,m){o.setSize(S,m),l!==null&&l.setSize(S,m),h!==null&&h.setSize(S,m);for(let y=0;y<R.length;y++){let N=R[y];N.setSize&&N.setSize(S,m)}},this.setEffects=function(S){R=S,T=R.length>0&&R[0].isRenderPass===!0;let m=o.width,y=o.height;R.length>0&&l===null&&(l=new rn(m,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),h=new rn(m,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&R.some(C=>C.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new di(m,y),r===!0&&(c.format=Qn,c.type=Gi)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let C=0;C<R.length;C++){let B=R[C];B.setSize&&B.setSize(m,y),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,m){if(g||S.toneMapping===Pn&&R.length===0)return!1;if(E=m,m!==null){let y=m.width,N=m.height;(o.width!==y||o.height!==N)&&this.setSize(y,N)}return T===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Pn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=p,g=!0;let m=performance.now(),y=(m-A)/1e3;A=m;let N=o,C=l;for(let B=0;B<R.length;B++){let U=R[B];U.enabled!==!1&&(U.render(S,C,N,y),U.needsSwap!==!1&&(N=C,C=C===l?h:l))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,d.defines={},Me.getTransfer(x)===Te&&(d.defines.SRGB_TRANSFER="");let B=Cm[_];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(E),S.render(a,u),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var hu=new sn,uu=new di(1,1),fu=new Js(1),du=new Ws,pu=new fa,mu=new Zs,Gh=[],Wh=[],qh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function Is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),$e(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),$e(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),$e(e,n)}}function Bm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function To(i){return i.version===0&&(i.compareFunction=Ol,i.needsUpdate=!0),i}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=To(uu):r=hu,e.setTexture2D(t||r,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pu,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=To(fu):r=mu,e.setTextureCube(t||r,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||du,s)}function Jm(i){switch(i){case 5126:return Im;case 35664:return Lm;case 35665:return Dm;case 35666:return Nm;case 35674:return Um;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Gm;case 36295:return Wm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Zm}}function Km(i,t){i.uniform1fv(this.addr,t)}function jm(i,t){let e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){let e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function a0(i,t){i.uniform3iv(this.addr,t)}function o0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function c0(i,t){i.uniform2uiv(this.addr,t)}function h0(i,t){i.uniform3uiv(this.addr,t)}function u0(i,t){i.uniform4uiv(this.addr,t)}function f0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=To(uu):o=hu;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function d0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pu,r[o])}function p0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=To(fu):o=mu;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function m0(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||du,r[o])}function g0(i){switch(i){case 5126:return Km;case 35664:return jm;case 35665:return Qm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jm(e.type)}},tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function v0(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&o+2===s){$h(e,c===void 0?new Ql(l,i,t):new tc(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new ec(l),$h(e,d)),e=d}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),h=t.getUniformLocation(e,l.name);v0(l,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x0=37297,_0=0;function y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Jh=new ne;function M0(i){Me._getMatrix(Jh,Me.workingColorSpace,i);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y0(i.getShaderSource(t),l)}else return r}function S0(i,t){let e=M0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b0={[yl]:"Linear",[Ml]:"Reinhard",[Sl]:"Cineon",[bl]:"ACESFilmic",[Tl]:"AgX",[wl]:"Neutral",[El]:"Custom"};function E0(i,t){let e=b0[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new W;function T0(){Me.getLuminanceCoefficients(yo);let i=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function A0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function R0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function fr(i){return i!==""}function jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(C0,P0)}function P0(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nc(e)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(I0,L0)}function L0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var D0={[er]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function N0(i){return D0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[Ci]:"ENVMAP_MODE_REFRACTION"};function F0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[_l]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O0[i.combine]||"ENVMAP_BLENDING_NONE"}function k0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,h=N0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=F0(e),d=B0(e),a=w0(e),u=A0(r),x=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(fr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(fr).join(`
`),g.length>0&&(g+=`
`)):(_=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?he.tonemapping_pars_fragment:"",e.toneMapping!==Pn?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=nc(o),o=jh(o,e),o=Qh(o,e),l=nc(l),l=jh(l,e),l=Qh(l,e),o=tu(o),l=tu(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=p+_+o,R=p+g+l,T=Zh(s,s.VERTEX_SHADER,E),A=Zh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(A)||"",k=B.trim(),G=U.trim(),X=D.trim(),H=!0,ot=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{let q=Kh(s,T,"vertex"),ht=Kh(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+q+`
`+ht)}else k!==""?se("WebGLProgram: Program Info Log:",k):(G===""||X==="")&&(ot=!1);ot&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:X,prefix:g}})}s.deleteShader(T),s.deleteShader(A),m=new Rs(s,x),y=R0(s,x)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,x0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var z0=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sc(t),e.set(t,n)),n}},sc=class{constructor(t){this.id=z0++,this.code=t,this.usedTimes=0}};function H0(i){return i===Pi||i===lr||i===cr}function V0(i,t,e,n,s,r){let o=new ms,l=new ic,h=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return h.add(m),m===0?"uv":`uv${m}`}function x(m,y,N,C,B,U){let D=C.fog,k=B.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||G,X),ot=a[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&se("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let ht=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,bt=ht!==void 0?ht.length:0,Ct=0;k.morphAttributes.position!==void 0&&(Ct=1),k.morphAttributes.normal!==void 0&&(Ct=2),k.morphAttributes.color!==void 0&&(Ct=3);let zt,at,St,Dt;if(ot){let et=ei[ot];zt=et.vertexShader,at=et.fragmentShader}else{zt=m.vertexShader,at=m.fragmentShader;let et=l.getVertexShaderStage(m),Mt=l.getFragmentShaderStage(m);l.update(m,et,Mt),St=et.id,Dt=Mt.id}let Ht=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Xt=B.isInstancedMesh===!0,At=B.isBatchedMesh===!0,_t=!!m.map,Bt=!!m.matcap,Gt=!!H,Vt=Gt&&H.isPMREMTexture===!0,me=!!m.aoMap,$t=!!m.lightMap,wt=!!m.bumpMap&&m.wireframe===!1,Yt=!!m.normalMap,ce=!!m.displacementMap,z=!!m.emissiveMap,ut=!!m.metalnessMap,V=!!m.roughnessMap,ft=m.anisotropy>0,w=m.clearcoat>0,Rt=m.diffuseRoughness>0,Nt=m.dispersion>0,F=m.retroreflectivity>0,P=m.iridescence>0,nt=m.sheen>0,$=m.transmission>0,ct=ft&&!!m.anisotropyMap,b=w&&!!m.clearcoatMap,v=w&&!!m.clearcoatNormalMap,L=w&&!!m.clearcoatRoughnessMap,Y=Rt&&!!m.diffuseRoughnessMap,J=P&&!!m.iridescenceMap,dt=P&&!!m.iridescenceThicknessMap,tt=nt&&!!m.sheenColorMap,Z=nt&&!!m.sheenRoughnessMap,j=!!m.specularMap,vt=!!m.specularColorMap,Pt=!!m.specularIntensityMap,I=$&&!!m.transmissionMap,it=$&&!!m.thicknessMap,pt=!!m.gradientMap,lt=!!m.alphaMap,gt=m.alphaTest>0,yt=!!m.alphaHash,kt=!!m.extensions,mt=Pn;m.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Et=Vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,st={shaderID:ot,shaderType:m.type,shaderName:m.name,vertexShader:zt,fragmentShader:at,defines:m.defines,customVertexShaderID:St,customFragmentShaderID:Dt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:At,batchingColor:At&&B._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&B.instanceColor!==null,instancingMorph:Xt&&B.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:_t,matcap:Bt,envMap:Gt,envMapMode:Gt&&H.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Et.length-1:null,envMapSize:Vt?Et[0].width:null,aoMap:me,lightMap:$t,bumpMap:wt,normalMap:Yt,displacementMap:ce,emissiveMap:z,normalMapObjectSpace:Yt&&m.normalMapType===bh,normalMapTangentSpace:Yt&&m.normalMapType===vo,packedNormalMap:Yt&&m.normalMapType===vo&&H0(m.normalMap.format),metalnessMap:ut,roughnessMap:V,anisotropy:ft,anisotropyMap:ct,clearcoat:w,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:L,diffuseRoughness:Rt,diffuseRoughnessMap:Y,dispersion:Nt,retroreflection:F,iridescence:P,iridescenceMap:J,iridescenceThicknessMap:dt,sheen:nt,sheenColorMap:tt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:vt,specularIntensityMap:Pt,transmission:$,transmissionMap:I,thicknessMap:it,gradientMap:pt,opaque:m.transparent===!1&&m.blending===ws&&m.alphaToCoverage===!1,alphaMap:lt,alphaTest:gt,alphaHash:yt,combine:m.combine,mapUv:_t&&u(m.map.channel),aoMapUv:me&&u(m.aoMap.channel),lightMapUv:$t&&u(m.lightMap.channel),bumpMapUv:wt&&u(m.bumpMap.channel),normalMapUv:Yt&&u(m.normalMap.channel),displacementMapUv:ce&&u(m.displacementMap.channel),emissiveMapUv:z&&u(m.emissiveMap.channel),metalnessMapUv:ut&&u(m.metalnessMap.channel),roughnessMapUv:V&&u(m.roughnessMap.channel),anisotropyMapUv:ct&&u(m.anisotropyMap.channel),clearcoatMapUv:b&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(m.sheenRoughnessMap.channel),specularMapUv:j&&u(m.specularMap.channel),specularColorMapUv:vt&&u(m.specularColorMap.channel),specularIntensityMapUv:Pt&&u(m.specularIntensityMap.channel),transmissionMapUv:I&&u(m.transmissionMap.channel),thicknessMapUv:it&&u(m.thicknessMap.channel),alphaMapUv:lt&&u(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Yt||ft),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(_t||lt),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Yt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ct,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:_t&&m.map.isVideoTexture===!0&&Me.getTransfer(m.map.colorSpace)===Te,decodeVideoTextureEmissive:z&&m.emissiveMap.isVideoTexture===!0&&Me.getTransfer(m.emissiveMap.colorSpace)===Te,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===jn,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&m.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return st.vertexUv1s=h.has(1),st.vertexUv2s=h.has(2),st.vertexUv3s=h.has(3),h.clear(),st}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)y.push(N),y.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(g(y,m),p(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function E(m){let y=a[m.type],N;if(y){let C=ei[y];N=Fh.clone(C.uniforms)}else N=m.uniforms;return N}function R(m,y){let N=f.get(y);return N!==void 0?++N.usedTimes:(N=new k0(i,y,m,s),c.push(N),f.set(y,N)),N}function T(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function A(m){l.remove(m)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:E,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:S}}function G0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,h){i.get(o)[l]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(a){let u=0;return a.isInstancedMesh&&(u+=2),a.isSkinnedMesh&&(u+=1),u}function l(a,u,x,_,g,p){let E=i[t];return E===void 0?(E={id:a.id,object:a,geometry:u,material:x,materialVariant:o(a),groupOrder:_,renderOrder:a.renderOrder,z:g,group:p},i[t]=E):(E.id=a.id,E.object=a,E.geometry=u,E.material=x,E.materialVariant=o(a),E.groupOrder=_,E.renderOrder=a.renderOrder,E.z=g,E.group=p),t++,E}function h(a,u,x,_,g,p,E){E.reversedDepth===!0&&(g=-g);let R=l(a,u,x,_,g,p);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(a,u,x,_,g,p){let E=l(a,u,x,_,g,p);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):e.unshift(E)}function f(a,u){e.length>1&&e.sort(a||W0),n.length>1&&n.sort(u||nu),s.length>1&&s.sort(u||nu)}function d(){for(let a=t,u=i.length;a<u;a++){let x=i[a];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:d,sort:f}}function q0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new iu,i.set(n,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Kt};break;case"SpotLight":e={position:new W,direction:new W,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J0(i){let t=new X0,e=Y0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ae,o=new ae;function l(c){let f=0,d=0,a=0,u=0,x=0,_=0,g=0,p=0,E=0,R=0,T=0,A=0,S=0,m=0,y=0,N=0;c.sort(Z0);for(let B=0,U=c.length;B<U;B++){let D=c[B],k=D.color,G=D.intensity,X=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Pi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=k.r*G,d+=k.g*G,a+=k.b*G;else if(D.isSunLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ht=e.get(D);ht.shadowIntensity=q.intensity,ht.shadowBias=q.bias,ht.shadowNormalBias=q.normalBias,ht.shadowRadius=q.radius,ht.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[x]=ht,n.sunShadowMap[x]=H;let bt=q.getViewportCount();for(let Ct=0;Ct<bt;Ct++)n.sunShadowMatrix[_+Ct]=q.getMatrix(Ct),n.sunShadowCascade[_+Ct]=q._cascadeData[Ct];_+=bt,x++}n.sun[u]=ot,u++}else if(D.isDirectionalLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ht=e.get(D);ht.shadowIntensity=q.intensity,ht.shadowBias=q.bias,ht.shadowNormalBias=q.normalBias,ht.shadowRadius=q.radius,ht.shadowMapSize=q.mapSize,n.directionalShadow[g]=ht,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=D.shadow.matrix,A++}n.directional[g]=ot,g++}else if(D.isSpotLight){let ot=t.get(D);ot.position.setFromMatrixPosition(D.matrixWorld),ot.color.copy(k).multiplyScalar(G),ot.distance=X,ot.coneCos=Math.cos(D.angle),ot.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ot.decay=D.decay,n.spot[E]=ot;let q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[E]=q.matrix,D.castShadow){let ht=e.get(D);ht.shadowIntensity=q.intensity,ht.shadowBias=q.bias,ht.shadowNormalBias=q.normalBias,ht.shadowRadius=q.radius,ht.shadowMapSize=q.mapSize,n.spotShadow[E]=ht,n.spotShadowMap[E]=H,m++}E++}else if(D.isRectAreaLight){let ot=t.get(D);ot.color.copy(k).multiplyScalar(G),ot.halfWidth.set(D.width*.5,0,0),ot.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=ot,R++}else if(D.isPointLight){let ot=t.get(D);if(ot.color.copy(D.color).multiplyScalar(D.intensity),ot.distance=D.distance,ot.decay=D.decay,D.castShadow){let q=D.shadow,ht=e.get(D);ht.shadowIntensity=q.intensity,ht.shadowBias=q.bias,ht.shadowNormalBias=q.normalBias,ht.shadowRadius=q.radius,ht.shadowMapSize=q.mapSize,ht.shadowCameraNear=q.camera.near,ht.shadowCameraFar=q.camera.far,n.pointShadow[p]=ht,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=ot,p++}else if(D.isHemisphereLight){let ot=t.get(D);ot.skyColor.copy(D.color).multiplyScalar(G),ot.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[T]=ot,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=a;let C=n.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==E||C.rectAreaLength!==R||C.hemiLength!==T||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==m||C.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=g,n.spot.length=E,n.rectArea.length=R,n.point.length=p,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,C.sunLength=u,C.directionalLength=g,C.pointLength=p,C.spotLength=E,C.rectAreaLength=R,C.hemiLength=T,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=m,C.numSpotMaps=y,n.version=$0++)}function h(c,f){let d=0,a=0,u=0,x=0,_=0,g=0,p=f.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let T=c[E];if(T.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let A=n.directional[a];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),a++}else if(T.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),x++}else if(T.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(T.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:l,setupView:h,state:n}}function su(i){let t=new J0(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function h(){t.setup(e),s.sort((d,a)=>d.priority-a.priority||d.id-a.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:c,pushLight:o,pushShadow:l}}function K0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new su(i),t.set(s,[l])):r>=o.length?(l=new su(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`,tg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],eg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ru=new ae,ur=new W,Kl=new W;function ng(i,t,e){let n=new Si,s=new ee,r=new ee,o=new fe,l=new ga,h=new va,c={},f=e.maxTextureSize,d={[Ri]:ln,[ln]:Ri,[jn]:jn},a=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),u=a.clone();u.defines.HORIZONTAL_PASS=1;let x=new we;x.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(x,a),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(S,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===nh&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=S.length;k<G;k++){let X=S[k],H=X.shadow;if(H===void 0){se("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ot=H.getFrameExtents();s.multiply(ot),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ts){if(X.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rn(s.x,s.y,{format:Pi,type:Mn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new di(s.x,s.y,yn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Be,H.map.depthTexture.magFilter=Be}else X.isPointLight?(H.map=new dr(s.x),H.map.depthTexture=new Js(s.x,Vn)):(H.map=new rn(s.x,s.y),H.map.depthTexture=new di(s.x,s.y,Vn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Zn,this.type===er?(H.map.depthTexture.compareFunction=q?Fl:Ul,H.map.depthTexture.minFilter=Pe,H.map.depthTexture.magFilter=Pe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Be,H.map.depthTexture.magFilter=Be);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ht=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,y);let bt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let Ct=0;Ct<ht;Ct++){let zt=H.getCamera(Ct);if(X.isPointLight){let at=H.camera,St=H.matrix,Dt=X.distance||at.far;Dt!==at.far&&(at.far=Dt,at.updateProjectionMatrix()),ur.setFromMatrixPosition(X.matrixWorld),at.position.copy(ur),Kl.copy(at.position),Kl.add(tg[Ct]),at.up.copy(eg[Ct]),at.lookAt(Kl),at.updateMatrixWorld(),St.makeTranslation(-ur.x,-ur.y,-ur.z),ru.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ru,at.coordinateSystem,at.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(H.map),i.clear());let at=H.getViewport(Ct);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(o)}n=H.getFrustum(Ct),T(m,y,zt,X,bt,this.type)}H.isPointLightShadow!==!0&&this.type===Ts&&E(H,y),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(N,C,B)};function E(S,m){let y=t.update(_);a.defines.VSM_SAMPLES!==S.blurSamples&&(a.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,a.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:Pi,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),a.uniforms.shadow_pass.value=S.map.depthTexture,a.uniforms.resolution.value.set(S.map.width,S.map.height),a.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,y,a,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,y,u,_,null)}function R(S,m,y,N){let C=null,B=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)C=B;else if(C=y.isPointLight===!0?h:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,D=m.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let G=k[D];G===void 0&&(G=C.clone(),k[D]=G,m.addEventListener("dispose",A)),C=G}if(C.visible=m.visible,C.wireframe=m.wireframe,N===Ts?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=y}return C}function T(S,m,y,N,C,B){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Ts)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let k=t.update(S),G=S.material;if(Array.isArray(G)){let X=k.groups;for(let H=0,ot=X.length;H<ot;H++){let q=X[H],ht=G[q.materialIndex];if(ht&&ht.visible){let bt=R(S,ht,N,B);S.onBeforeShadow(i,S,m,y,k,bt,q),i.renderBufferDirect(y,null,k,bt,S,q),S.onAfterShadow(i,S,m,y,k,bt,q)}}}else if(G.visible){let X=R(S,G,N,B);S.onBeforeShadow(i,S,m,y,k,X,null),i.renderBufferDirect(y,null,k,X,S,null),S.onAfterShadow(i,S,m,y,k,X,null)}}let D=S.children;for(let k=0,G=D.length;k<G;k++)T(D[k],m,y,N,C,B)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let N=c[y],C=S.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function ig(i,t){function e(){let I=!1,it=new fe,pt=null,lt=new fe(0,0,0,0);return{setMask:function(gt){pt!==gt&&!I&&(i.colorMask(gt,gt,gt,gt),pt=gt)},setLocked:function(gt){I=gt},setClear:function(gt,yt,kt,mt,Et){Et===!0&&(gt*=mt,yt*=mt,kt*=mt),it.set(gt,yt,kt,mt),lt.equals(it)===!1&&(i.clearColor(gt,yt,kt,mt),lt.copy(it))},reset:function(){I=!1,pt=null,lt.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,pt=null,lt=null,gt=null;return{setReversed:function(yt){if(it!==yt){let kt=t.get("EXT_clip_control");yt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),it=yt;let mt=gt;gt=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(yt){yt?Tt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(yt){pt!==yt&&!I&&(i.depthMask(yt),pt=yt)},setFunc:function(yt){if(it&&(yt=Nh[yt]),lt!==yt){switch(yt){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){gt!==yt&&(gt=yt,it&&(yt=1-yt),i.clearDepth(yt))},reset:function(){I=!1,pt=null,lt=null,gt=null,it=!1}}}function s(){let I=!1,it=null,pt=null,lt=null,gt=null,yt=null,kt=null,mt=null,Et=null;return{setTest:function(st){I||(st?Tt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(st){it!==st&&!I&&(i.stencilMask(st),it=st)},setFunc:function(st,et,Mt){(pt!==st||lt!==et||gt!==Mt)&&(i.stencilFunc(st,et,Mt),pt=st,lt=et,gt=Mt)},setOp:function(st,et,Mt){(yt!==st||kt!==et||mt!==Mt)&&(i.stencilOp(st,et,Mt),yt=st,kt=et,mt=Mt)},setLocked:function(st){I=st},setClear:function(st){Et!==st&&(i.clearStencil(st),Et=st)},reset:function(){I=!1,it=null,pt=null,lt=null,gt=null,yt=null,kt=null,mt=null,Et=null}}}let r=new e,o=new n,l=new s,h={},c=new WeakMap,f={},d={},a={},u=new WeakMap,x=[],_=null,g=!1,p=null,E=null,R=null,T=null,A=null,S=null,m=null,y=new Kt(0,0,0),N=0,C=!1,B=null,U=null,D=null,k=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=ot>=1):q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=ot>=2);let ht=null,bt={},Ct=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),at=new fe().fromArray(Ct),St=new fe().fromArray(zt);function Dt(I,it,pt,lt){let gt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(I,yt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<pt;kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(it+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return yt}let Ht={};Ht[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(hs),Yt(!1),ce(dl),Tt(i.CULL_FACE),$t(Hi);function Tt(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Xt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function At(I,it){return I===i.FRAMEBUFFER?a[i.DRAW_FRAMEBUFFER]===it&&a[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),a[i.DRAW_FRAMEBUFFER]=it,a[i.READ_FRAMEBUFFER]=it,!0):a[I]===it?!1:(i.bindFramebuffer(I,it),a[I]=it,!0)}function _t(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),a[I]||null}function Bt(I,it){let pt=x,lt=!1;if(I){pt=u.get(it),pt===void 0&&(pt=[],u.set(it,pt));let gt=I.textures;if(pt.length!==gt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,kt=gt.length;yt<kt;yt++)pt[yt]=i.COLOR_ATTACHMENT0+yt;pt.length=gt.length,lt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(pt)}function Gt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Vt={[Vi]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};Vt[rh]=i.MIN,Vt[ah]=i.MAX;let me={[oh]:i.ZERO,[Je]:i.ONE,[lh]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[xh]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(I,it,pt,lt,gt,yt,kt,mt,Et,st){if(I===Hi){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(Tt(i.BLEND),g=!0),I!==Cn){if(I!==p||st!==C){if((E!==Vi||A!==Vi)&&(i.blendEquation(i.FUNC_ADD),E=Vi,A=Vi),st)switch(I){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",I);break}else switch(I){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",I);break}R=null,T=null,S=null,m=null,y.set(0,0,0),N=0,p=I,C=st}return}gt=gt||it,yt=yt||pt,kt=kt||lt,(it!==E||gt!==A)&&(i.blendEquationSeparate(Vt[it],Vt[gt]),E=it,A=gt),(pt!==R||lt!==T||yt!==S||kt!==m)&&(i.blendFuncSeparate(me[pt],me[lt],me[yt],me[kt]),R=pt,T=lt,S=yt,m=kt),(mt.equals(y)===!1||Et!==N)&&(i.blendColor(mt.r,mt.g,mt.b,Et),y.copy(mt),N=Et),p=I,C=!1}function wt(I,it){I.side===jn?Xt(i.CULL_FACE):Tt(i.CULL_FACE);let pt=I.side===ln;it&&(pt=!pt),Yt(pt),I.blending===ws&&I.transparent===!1?$t(Hi):$t(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;l.setTest(lt),lt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function ce(I){I!==th?(Tt(i.CULL_FACE),I!==U&&(I===dl?i.cullFace(i.BACK):I===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),U=I}function z(I){I!==D&&(H&&i.lineWidth(I),D=I)}function ut(I,it,pt){I?(Tt(i.POLYGON_OFFSET_FILL),(k!==it||G!==pt)&&(k=it,G=pt,o.getReversed()&&(it=-it,pt=-pt),i.polygonOffset(it,pt))):Xt(i.POLYGON_OFFSET_FILL)}function V(I){I?Tt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+X-1),ht!==I&&(i.activeTexture(I),ht=I)}function w(I,it,pt){pt===void 0&&(ht===null?pt=i.TEXTURE0+X-1:pt=ht);let lt=bt[pt];lt===void 0&&(lt={type:void 0,texture:void 0},bt[pt]=lt),(lt.type!==I||lt.texture!==it)&&(ht!==pt&&(i.activeTexture(pt),ht=pt),i.bindTexture(I,it||Ht[I]),lt.type=I,lt.texture=it)}function Rt(){let I=bt[ht];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function P(){try{i.texSubImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function nt(){try{i.texSubImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function ct(){try{i.compressedTexSubImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function b(){try{i.texStorage2D(...arguments)}catch(I){te("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){te("WebGLState:",I)}}function L(){try{i.texImage2D(...arguments)}catch(I){te("WebGLState:",I)}}function Y(){try{i.texImage3D(...arguments)}catch(I){te("WebGLState:",I)}}function J(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function dt(I,it){d[I]!==it&&(i.pixelStorei(I,it),d[I]=it)}function tt(I){at.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),at.copy(I))}function Z(I){St.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function j(I,it){let pt=c.get(it);pt===void 0&&(pt=new WeakMap,c.set(it,pt));let lt=pt.get(I);lt===void 0&&(lt=i.getUniformBlockIndex(it,I.name),i.uniformBlockBinding(it,lt,lt),pt.set(I,lt))}function vt(I,it,pt){let gt=c.get(it).get(I);h[gt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,pt),h[gt]=pt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},ht=null,bt={},a={},h={},u=new WeakMap,x=[],_=null,g=!1,p=null,E=null,R=null,T=null,A=null,S=null,m=null,y=new Kt(0,0,0),N=0,C=!1,B=null,U=null,D=null,k=null,G=null,at.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Tt,disable:Xt,bindFramebuffer:At,getBoundFramebuffer:_t,drawBuffers:Bt,useProgram:Gt,setBlending:$t,setMaterial:wt,setFlipSided:Yt,setCullFace:ce,setLineWidth:z,setPolygonOffset:ut,setScissorTest:V,activeTexture:ft,bindTexture:w,unbindTexture:Rt,compressedTexImage2D:Nt,compressedTexImage3D:F,texImage2D:L,texImage3D:Y,pixelStorei:dt,getParameter:J,updateUBOMapping:j,uniformBlockBinding:vt,texStorage2D:b,texStorage3D:v,texSubImage2D:P,texSubImage3D:nt,compressedTexSubImage2D:$,compressedTexSubImage3D:ct,scissor:tt,viewport:Z,reset:Pt}}function sg(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,f=new WeakMap,d=new Set,a,u=new WeakMap,x=new Set,_=new FinalizationRegistry(b=>x.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,v){return g?new OffscreenCanvas(b,v):fs("canvas")}function E(b,v,L){let Y=1,J=ct(b);if((J.width>L||J.height>L)&&(Y=L/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let dt=Math.floor(Y*J.width),tt=Math.floor(Y*J.height);a===void 0&&(a=p(dt,tt));let Z=v?p(dt,tt):a;return Z.width=dt,Z.height=tt,Z.getContext("2d").drawImage(b,0,0,dt,tt),se("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+dt+"x"+tt+")."),Z}else return"data"in b&&se("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function R(b){return b.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function T(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,v,L,Y,J,dt=!1){if(b!==null){if(i[b]!==void 0)return i[b];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let tt;Y&&(tt=t.get("EXT_texture_norm16"),tt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(L===i.FLOAT&&(Z=i.R32F),L===i.HALF_FLOAT&&(Z=i.R16F),L===i.UNSIGNED_BYTE&&(Z=i.R8),L===i.UNSIGNED_SHORT&&tt&&(Z=tt.R16_EXT),L===i.SHORT&&tt&&(Z=tt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.R8UI),L===i.UNSIGNED_SHORT&&(Z=i.R16UI),L===i.UNSIGNED_INT&&(Z=i.R32UI),L===i.BYTE&&(Z=i.R8I),L===i.SHORT&&(Z=i.R16I),L===i.INT&&(Z=i.R32I)),v===i.RG&&(L===i.FLOAT&&(Z=i.RG32F),L===i.HALF_FLOAT&&(Z=i.RG16F),L===i.UNSIGNED_BYTE&&(Z=i.RG8),L===i.UNSIGNED_SHORT&&tt&&(Z=tt.RG16_EXT),L===i.SHORT&&tt&&(Z=tt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RG8UI),L===i.UNSIGNED_SHORT&&(Z=i.RG16UI),L===i.UNSIGNED_INT&&(Z=i.RG32UI),L===i.BYTE&&(Z=i.RG8I),L===i.SHORT&&(Z=i.RG16I),L===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),L===i.UNSIGNED_INT&&(Z=i.RGB32UI),L===i.BYTE&&(Z=i.RGB8I),L===i.SHORT&&(Z=i.RGB16I),L===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),L===i.UNSIGNED_INT&&(Z=i.RGBA32UI),L===i.BYTE&&(Z=i.RGBA8I),L===i.SHORT&&(Z=i.RGBA16I),L===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_SHORT&&tt&&(Z=tt.RGB16_EXT),L===i.SHORT&&tt&&(Z=tt.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let j=dt?Gs:Me.getTransfer(J);L===i.FLOAT&&(Z=i.RGBA32F),L===i.HALF_FLOAT&&(Z=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Z=j===Te?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&tt&&(Z=tt.RGBA16_EXT),L===i.SHORT&&tt&&(Z=tt.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function m(b,v){let L;return b?v===null||v===Vn||v===Gi?L=i.DEPTH24_STENCIL8:v===yn?L=i.DEPTH32F_STENCIL8:v===As&&(L=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===Gi?L=i.DEPTH_COMPONENT24:v===yn?L=i.DEPTH_COMPONENT32F:v===As&&(L=i.DEPTH_COMPONENT16),L}function y(b,v){return R(b)===!0||b.isFramebufferTexture&&b.minFilter!==Be&&b.minFilter!==Pe?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function N(b){let v=new WeakRef(b);n.get(b).__ref=v,x.add(v),_.register(b,v,v)}function C(b){let v=n.get(b).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function B(b){D(b.target)}function U(b){k(b.target)}function D(b){b.removeEventListener("dispose",B),C(b),X(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&d.delete(b)}function k(b){b.removeEventListener("dispose",U),C(b),ot(b)}function G(){for(let b of x){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):D(v))}x.clear(),d.clear()}function X(b){let v=n.get(b);if(v.__webglInit===void 0)return;let L=b.source,Y=u.get(L);if(Y){let J=Y[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(b),Object.keys(Y).length===0&&u.delete(L)}n.remove(b)}function H(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let L=b.source,Y=u.get(L);delete Y[v.__cacheKey],o.memory.textures--}function ot(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let L=b.depthTexture;if(L&&L.renderTarget===b&&D(L),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let dt=0;dt<v.__webglFramebuffer[J].length;dt++)i.deleteFramebuffer(v.__webglFramebuffer[J][dt]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=b.textures;for(let J=0,dt=Y.length;J<dt;J++){let tt=n.get(Y[J]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(Y[J])}n.remove(b)}let q=0;function ht(){q=0}function bt(){return q}function Ct(b){q=b}function zt(){let b=q;return b>=s.maxTextures&&se("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,b}function at(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function St(b,v){let L=n.get(b);if(b.isVideoTexture&&nt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&L.__version!==b.version){let Y=b.image;if(Y===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(L,b,v);return}}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function Dt(b,v){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){$t(L,b,v);return}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function Ht(b,v){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){$t(L,b,v);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function Tt(b,v){let L=n.get(b);if(b.version>0&&L.__version!==b.version){wt(L,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let Xt={[yi]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},At={[Be]:i.NEAREST,[La]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[Mh]:i.LINEAR_MIPMAP_NEAREST,[ke]:i.LINEAR_MIPMAP_LINEAR},_t={[Th]:i.NEVER,[Ol]:i.ALWAYS,[wh]:i.LESS,[Ul]:i.LEQUAL,[Ah]:i.EQUAL,[Fl]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function Bt(b,v){let L=v.magFilter,Y=v.minFilter;if(v.type===yn&&v.format!==Zn&&v.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((L!==Be||Y!==Be&&Y!==La)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Be,Y=Y!==Be&&Y!==Pe&&v.mipmaps.length>0?La:Be),i.texParameteri(b,i.TEXTURE_WRAP_S,Xt[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Xt[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Xt[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,At[L]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,At[Y]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Be||v.minFilter!==Rl&&v.minFilter!==ke||v.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Gt(b,v){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",B),N(v));let Y=v.source,J=u.get(Y);J===void 0&&(J={},u.set(Y,J));let dt=at(v);if(dt!==b.__cacheKey){J[dt]===void 0&&(J[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),J[dt].usedTimes++;let tt=J[b.__cacheKey];tt!==void 0&&(J[b.__cacheKey].usedTimes--,tt.usedTimes===0&&H(v)),b.__cacheKey=dt,b.__webglTexture=J[dt].texture}return L}function Vt(b,v,L){return Math.floor(Math.floor(b/L)/v)}function me(b,v,L,Y){let dt=b.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,Y,v.data);else{dt.sort((Pt,I)=>Pt.start-I.start);let tt=0;for(let Pt=1;Pt<dt.length;Pt++){let I=dt[tt],it=dt[Pt],pt=I.start+I.count,lt=Vt(it.start,v.width,4),gt=Vt(I.start,v.width,4);it.start<=pt+1&&lt===gt&&Vt(it.start+it.count-1,v.width,4)===lt?I.count=Math.max(I.count,it.start+it.count-I.start):(++tt,dt[tt]=it)}dt.length=tt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pt=0,I=dt.length;Pt<I;Pt++){let it=dt[Pt],pt=Math.floor(it.start/4),lt=Math.ceil(it.count/4),gt=pt%v.width,yt=Math.floor(pt/v.width),kt=lt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,gt,yt,kt,mt,L,Y,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function $t(b,v,L){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let J=Gt(b,v),dt=v.source;e.bindTexture(Y,b.__webglTexture,i.TEXTURE0+L);let tt=n.get(dt);if(dt.version!==tt.__version||J===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let mt=Me.getPrimaries(Me.workingColorSpace),Et=v.colorSpace===He?null:Me.getPrimaries(v.colorSpace),st=v.colorSpace===He||mt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let j=E(v.image,!1,s.maxTextureSize);j=$(v,j);let vt=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),I=S(v.internalFormat,vt,Pt,v.normalized,v.colorSpace,v.isVideoTexture);Bt(Y,v);let it,pt=v.mipmaps,lt=v.isVideoTexture!==!0,gt=tt.__version===void 0||J===!0,yt=dt.dataReady,kt=y(v,j);if(v.isDepthTexture)I=m(v.format===Qn,v.type),gt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,vt,Pt,null));else if(v.isDataTexture)if(pt.length>0){lt&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,I,pt[0].width,pt[0].height);for(let mt=0,Et=pt.length;mt<Et;mt++)it=pt[mt],lt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,vt,Pt,it.data):e.texImage2D(i.TEXTURE_2D,mt,I,it.width,it.height,0,vt,Pt,it.data);v.generateMipmaps=!1}else lt?(gt&&e.texStorage2D(i.TEXTURE_2D,kt,I,j.width,j.height),yt&&me(v,j,vt,Pt)):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,vt,Pt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,pt[0].width,pt[0].height,j.depth);for(let mt=0,Et=pt.length;mt<Et;mt++)if(it=pt[mt],v.format!==cn)if(vt!==null)if(lt){if(yt)if(v.layerUpdates.size>0){let st=Wl(it.width,it.height,v.format,v.type);for(let et of v.layerUpdates){let Mt=it.data.subarray(et*st/it.data.BYTES_PER_ELEMENT,(et+1)*st/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,et,it.width,it.height,1,vt,Mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,j.depth,vt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,I,it.width,it.height,j.depth,0,it.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,j.depth,vt,Pt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,I,it.width,it.height,j.depth,0,vt,Pt,it.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,I,pt[0].width,pt[0].height);for(let mt=0,Et=pt.length;mt<Et;mt++)it=pt[mt],v.format!==cn?vt!==null?lt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,vt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,I,it.width,it.height,0,it.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,vt,Pt,it.data):e.texImage2D(i.TEXTURE_2D,mt,I,it.width,it.height,0,vt,Pt,it.data)}else if(v.isDataArrayTexture)if(lt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,I,j.width,j.height,j.depth),yt)if(v.layerUpdates.size>0){let mt=Wl(j.width,j.height,v.format,v.type);for(let Et of v.layerUpdates){let st=j.data.subarray(Et*mt/j.data.BYTES_PER_ELEMENT,(Et+1)*mt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,j.width,j.height,1,vt,Pt,st)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,vt,Pt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,vt,Pt,j.data);else if(v.isData3DTexture)lt?(gt&&e.texStorage3D(i.TEXTURE_3D,kt,I,j.width,j.height,j.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,vt,Pt,j.data)):e.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,vt,Pt,j.data);else if(v.isFramebufferTexture){if(gt)if(lt)e.texStorage2D(i.TEXTURE_2D,kt,I,j.width,j.height);else{let mt=j.width,Et=j.height;for(let st=0;st<kt;st++)e.texImage2D(i.TEXTURE_2D,st,I,mt,Et,0,vt,Pt,null),mt>>=1,Et>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==mt){mt.appendChild(j),d.add(v),mt.onpaint=Mt=>{let xt=Mt.changedElements;for(let Ft of d)xt.includes(Ft.image)&&(Ft.needsUpdate=!0)},mt.requestPaint();return}let Et;try{Et=mt.getElementImageDefaultSize(j)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;mt.requestPaint();return}let st=Math.ceil(Et.width),et=Math.ceil(Et.height);if(st===0||et===0)return;(gt||b.__width!==st||b.__height!==et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,et,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=st,b.__height=et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:st,height:et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&gt){let mt=ct(pt[0]);e.texStorage2D(i.TEXTURE_2D,kt,I,mt.width,mt.height)}for(let mt=0,Et=pt.length;mt<Et;mt++)it=pt[mt],lt?yt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,vt,Pt,it):e.texImage2D(i.TEXTURE_2D,mt,I,vt,Pt,it);v.generateMipmaps=!1}else if(lt){if(gt){let mt=ct(j);e.texStorage2D(i.TEXTURE_2D,kt,I,mt.width,mt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,j)}else e.texImage2D(i.TEXTURE_2D,0,I,vt,Pt,j);R(v)&&v.mipmapsAutoUpdate===!0&&T(Y),tt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function wt(b,v,L){if(v.image.length!==6)return;let Y=Gt(b,v),J=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+L);let dt=n.get(J);if(J.version!==dt.__version||Y===!0){e.activeTexture(i.TEXTURE0+L);let tt=Me.getPrimaries(Me.workingColorSpace),Z=v.colorSpace===He?null:Me.getPrimaries(v.colorSpace),j=v.colorSpace===He||tt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,Pt=v.image[0]&&v.image[0].isDataTexture,I=[];for(let et=0;et<6;et++)!vt&&!Pt?I[et]=E(v.image[et],!0,s.maxCubemapSize):I[et]=Pt?v.image[et].image:v.image[et],I[et]=$(v,I[et]);let it=I[0],pt=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),gt=S(v.internalFormat,pt,lt,v.normalized,v.colorSpace),yt=v.isVideoTexture!==!0,kt=dt.__version===void 0||Y===!0,mt=J.dataReady,Et=y(v,it);Bt(i.TEXTURE_CUBE_MAP,v);let st;if(v.isDepthTexture){if(gt=m(v.format===Qn,v.type),kt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,it.width,it.height);else for(let et=0;et<6;et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,gt,it.width,it.height,0,pt,lt,null)}else if(vt){yt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,gt,it.width,it.height);for(let et=0;et<6;et++){st=I[et].mipmaps;for(let Mt=0;Mt<st.length;Mt++){let xt=st[Mt];v.format!==cn?pt!==null?yt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,pt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,gt,xt.width,xt.height,0,xt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,xt.width,xt.height,pt,lt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,gt,xt.width,xt.height,0,pt,lt,xt.data)}}}else{if(st=v.mipmaps,yt&&kt){st.length>0&&Et++;let et=ct(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,gt,et.width,et.height)}for(let et=0;et<6;et++)if(Pt){yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,I[et].width,I[et].height,pt,lt,I[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,gt,I[et].width,I[et].height,0,pt,lt,I[et].data);for(let Mt=0;Mt<st.length;Mt++){let Ft=st[Mt].image[et].image;yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Ft.width,Ft.height,pt,lt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,gt,Ft.width,Ft.height,0,pt,lt,Ft.data)}}else{yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,pt,lt,I[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,gt,pt,lt,I[et]);for(let Mt=0;Mt<st.length;Mt++){let xt=st[Mt];yt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,pt,lt,xt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,gt,pt,lt,xt.image[et])}}}R(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),dt.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Yt(b,v,L,Y,J,dt){let tt=r.convert(L.format,L.colorSpace),Z=r.convert(L.type),j=S(L.internalFormat,tt,Z,L.normalized,L.colorSpace),vt=n.get(v),Pt=n.get(L);if(Pt.__renderTarget=v,!vt.__hasExternalTextures){let I=Math.max(1,v.width>>dt),it=Math.max(1,v.height>>dt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,dt,j,I,it,v.depth,0,tt,Z,null):e.texImage2D(J,dt,j,I,it,0,tt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),P(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,Pt.__webglTexture,0,F(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,Pt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(b,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let Y=v.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,dt=m(v.stencilBuffer,J),tt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;P(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(v),dt,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(v),dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,dt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,b)}else{let Y=v.textures;for(let J=0;J<Y.length;J++){let dt=Y[J],tt=r.convert(dt.format,dt.colorSpace),Z=r.convert(dt.type),j=S(dt.internalFormat,tt,Z,dt.normalized,dt.colorSpace);P(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(v),j,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(b,v,L){let Y=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(v.depthTexture);J.__renderTarget=v;let dt=Y?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||dt.width!==v.width||dt.height!==v.height)&&(dt.width=v.width,dt.height=v.height,v.depthTexture.needsUpdate=!0),Y?Tt(v.depthTexture,0):St(v.depthTexture,0);let tt=J.__webglTexture,Z=F(v),j=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,vt=v.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Zn)P(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,tt,0);else if(v.depthTexture.format===Qn)P(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,j,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,vt,j,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(b){let v=n.get(b),L=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Y}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(L)for(let Y=0;Y<6;Y++)z(v.__webglFramebuffer[Y],b,Y);else b.texture.mipmaps.length>0?z(v.__webglFramebuffer[0],b,0):z(v.__webglFramebuffer,b,0);else if(L){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),ce(v.__webglDepthbuffer[Y],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,dt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ce(v.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(b,v,L){let Y=n.get(b);v!==void 0&&Yt(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ut(b)}function ft(b){let v=b.texture,L=n.get(b),Y=n.get(v);b.addEventListener("dispose",U),N(b);let J=b.textures,dt=b.isWebGLCubeRenderTarget===!0,tt=J.length>1;if(tt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),dt){L.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){L.__webglFramebuffer[Z]=[];for(let j=0;j<v.mipmaps.length;j++)L.__webglFramebuffer[Z][j]=i.createFramebuffer()}else L.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){L.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)L.__webglFramebuffer[Z]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(tt)for(let Z=0,j=J.length;Z<j;Z++){let vt=n.get(J[Z]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&P(b)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let j=J[Z];L.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Z]);let vt=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),I=S(j.internalFormat,vt,Pt,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),it=F(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,I,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,L.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(L.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Yt(L.__webglFramebuffer[Z][j],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Yt(L.__webglFramebuffer[Z],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);R(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let Z=0,j=J.length;Z<j;Z++){let vt=J[Z],Pt=n.get(vt),I=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Pt.__webglTexture),Bt(I,vt),Yt(L.__webglFramebuffer,b,vt,i.COLOR_ATTACHMENT0+Z,I,0),R(vt)&&T(I)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,Y.__webglTexture),Bt(Z,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)Yt(L.__webglFramebuffer[j],b,v,i.COLOR_ATTACHMENT0,Z,j);else Yt(L.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,Z,0);R(v)?T(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&ut(b)}function w(b){let v=b.textures;for(let L=0,Y=v.length;L<Y;L++){let J=v[L];if(R(J)&&J.mipmapsAutoUpdate===!0){let dt=A(b),tt=n.get(J).__webglTexture;e.bindTexture(dt,tt),T(dt),e.unbindTexture()}}}let Rt=[];function Nt(b){if(b.samples>0){if(P(b)===!1){let v=b.textures,L=b.width,Y=b.height,J=i.COLOR_BUFFER_BIT,dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(b),Z=v.length>1;if(Z)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[vt]);let Pt=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,L,Y,0,0,L,Y,J,i.NEAREST),h===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+vt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Rt.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[vt]);let Pt=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&h){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function F(b){return Math.min(s.maxSamples,b.samples)}function P(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nt(b){let v=o.render.frame;f.get(b)!==v&&(f.set(b,v),b.update())}function $(b,v){let L=b.colorSpace,Y=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==Vs&&L!==He&&(Me.getTransfer(L)===Te?(Y!==cn||J!==fn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",L)),v}function ct(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=ht,this.getTextureUnits=bt,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Dt,this.setTexture3D=Ht,this.setTextureCube=Tt,this.rebindTextures=V,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=P,this.dispose=G}function rg(i,t){function e(n,s=He){let r,o=Me.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Pl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Nl)return i.RGB;if(n===cn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ha||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===qa||n===Xa||n===Ya||n===$a||n===lr||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===qa)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ya)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lr)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===uo||n===fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===po||n===mo||n===cr||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",h=1,c=null,f=null,d=null,a=null,u=null,x=null,_=typeof XRWebGLBinding<"u",g=new rc,p={},E=e.getContextAttributes(),R=null,T=null,A=[],S=[],m=new ee,y=null,N=null,C=new Fe;C.viewport=new fe;let B=new Fe;B.viewport=new fe;let U=[C,B],D=new Pa,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let St=A[at];return St===void 0&&(St=new gs,A[at]=St),St.getTargetRaySpace()},this.getControllerGrip=function(at){let St=A[at];return St===void 0&&(St=new gs,A[at]=St),St.getGripSpace()},this.getHand=function(at){let St=A[at];return St===void 0&&(St=new gs,A[at]=St),St.getHandSpace()};function X(at){let St=S.indexOf(at.inputSource);if(St===-1)return;let Dt=A[St];Dt!==void 0&&(Dt.update(at.inputSource,at.frame,c||o),Dt.dispatchEvent({type:at.type,data:at.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ot);for(let at=0;at<A.length;at++){let St=S[at];St!==null&&(S[at]=null,A[at].disconnect(St))}k=null,G=null,g.reset();for(let at in p)delete p[at];if(t.setRenderTarget(R),u=null,a=null,d=null,s=null,T=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),N!==null){let at=N.camera;at.fov=N.fov,at.zoom=N.zoom,at.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){l=at,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return a!==null?a:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ot),E.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Ht=null,Tt=null;E.depth&&(Tt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=E.stencil?Qn:Zn,Ht=E.stencil?Gi:Vn);let Xt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=this.getBinding(),a=d.createProjectionLayer(Xt),s.updateRenderState({layers:[a]}),t.setPixelRatio(1),t.setSize(a.textureWidth,a.textureHeight,!1),T=new rn(a.textureWidth,a.textureHeight,{format:cn,type:fn,depthTexture:new di(a.textureWidth,a.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let Dt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new rn(u.framebufferWidth,u.framebufferHeight,{format:cn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(l),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(at){for(let St=0;St<at.removed.length;St++){let Dt=at.removed[St],Ht=S.indexOf(Dt);Ht>=0&&(S[Ht]=null,A[Ht].disconnect(Dt))}for(let St=0;St<at.added.length;St++){let Dt=at.added[St],Ht=S.indexOf(Dt);if(Ht===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=S.length){S.push(Dt),Ht=Xt;break}else if(S[Xt]===null){S[Xt]=Dt,Ht=Xt;break}if(Ht===-1)break}let Tt=A[Ht];Tt&&Tt.connect(Dt)}}function q(at,St){St===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(St.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let St=at.near,Dt=at.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),D.near=B.near=C.near=St,D.far=B.far=C.far=Dt,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=at.layers.mask|6,C.layers.mask=D.layers.mask&-5,B.layers.mask=D.layers.mask&-3;let Ht=at.parent,Tt=D.cameras;q(D,Ht);for(let Xt=0;Xt<Tt.length;Xt++)q(Tt[Xt],Ht);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&at.isPerspectiveCamera&&(N={camera:at,fov:at.fov,zoom:at.zoom}),ht(at,D,Ht)};function ht(at,St,Dt){Dt===null?at.matrix.copy(St.matrixWorld):(at.matrix.copy(Dt.matrixWorld),at.matrix.invert(),at.matrix.multiply(St.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(St.projectionMatrix),at.projectionMatrixInverse.copy(St.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=ca*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(a===null&&u===null))return h},this.setFoveation=function(at){h=at,a!==null&&(a.fixedFoveation=at),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(at){return p[at]};let bt=null;function Ct(at,St){if(f=St.getViewerPose(c||o),x=St,f!==null){let Dt=f.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let Ht=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,Ht=!0);for(let _t=0;_t<Dt.length;_t++){let Bt=Dt[_t],Gt=null;if(u!==null)Gt=u.getViewport(Bt);else{let me=d.getViewSubImage(a,Bt);Gt=me.viewport,_t===0&&(t.setRenderTargetTextures(T,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(T))}let Vt=U[_t];Vt===void 0&&(Vt=new Fe,Vt.layers.enable(_t),Vt.viewport=new fe,U[_t]=Vt),Vt.matrix.fromArray(Bt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Bt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),_t===0&&(D.matrix.copy(Vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ht===!0&&D.cameras.push(Vt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let _t=d.getDepthInformation(Dt[0]);_t&&_t.isValid&&_t.texture&&g.init(_t,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let _t=0;_t<Dt.length;_t++){let Bt=Dt[_t].camera;if(Bt){let Gt=p[Bt];Gt||(Gt=new Ks,p[Bt]=Gt);let Vt=d.getCameraImage(Bt);Gt.sourceTexture=Vt}}}}for(let Dt=0;Dt<A.length;Dt++){let Ht=S[Dt],Tt=A[Dt];Ht!==null&&Tt!==void 0&&Tt.update(Ht,St,c||o)}bt&&bt(at,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),x=null}let zt=new au;zt.setAnimationLoop(Ct),this.setAnimationLoop=function(at){bt=at},this.dispose=function(){}}},lg=new ae,gu=new ne;gu.set(-1,0,0,0,1,0,0,0,1);function cg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,R,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),a(g,p),p.isMeshPhysicalMaterial&&u(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?h(g,p,E,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),R=E.envMap,T=E.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,E,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=R*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function a(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,E){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hg(i,t,e,n){let s={},r={};function o(E,R){let T=R.program;n.uniformBlockBinding(E,T,s[E.id])}function l(E,R){let T=s[E.id];T===void 0&&(x(E),T=h(E),s[E.id]=T,E.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(E,A);let S=t.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function h(E){let R=i.createBuffer(),T=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(E){let R=s[E.id],T=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,m=T.length;S<m;S++){let y=T[S];if(Array.isArray(y))for(let N=0,C=y.length;N<C;N++)f(y[N],S,N,A);else f(y,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,R,T,A){if(a(E,R,T,A)===!0){let S=E.__offset,m=E.value;if(Array.isArray(m)){let y=0;for(let N=0;N<m.length;N++){let C=m[N],B=_(C,!0);d(C,E.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,E.__data)}}function d(E,R,T){typeof E=="number"||typeof E=="boolean"?R[T]=E:E.isMatrix3?(R[T]=E.elements[0],R[T+1]=E.elements[1],R[T+2]=E.elements[2],R[T+3]=0,R[T+4]=E.elements[3],R[T+5]=E.elements[4],R[T+6]=E.elements[5],R[T+7]=0,R[T+8]=E.elements[6],R[T+9]=E.elements[7],R[T+10]=E.elements[8],R[T+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-T),T):E.toArray(R,T)}function a(E,R,T,A){let S=E.value,m=R+"_"+T;if(Array.isArray(S)){A[m]===void 0&&(A[m]=[]);let y=A[m],N=!1;for(let C=0;C<S.length;C++)u(S[C],y,C)===!0&&(N=!0);return N}return u(S,A,m)}function u(E,R,T){if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:ArrayBuffer.isView(E)?R[T]=E.slice():R[T]=E.clone(),!0;{let A=R[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(A.equals(E)===!1)return A.copy(E),!0}}return!1}function x(E){let R=E.uniforms,T=0,A=16;for(let m=0,y=R.length;m<y;m++){let N=Array.isArray(R[m])?R[m]:[R[m]];for(let C=0,B=N.length;C<B;C++){let U=N[C],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(R[m])||Array.isArray(U.value),G=T;for(let H=0,ot=D.length;H<ot;H++){let q=D[H],ht=_(q,k),bt=T%A,Ct=bt%ht.boundary,zt=bt+Ct;T+=Ct,zt!==0&&A-zt<ht.storage&&(T+=A-zt),H===0&&(G=T),T+=ht.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((T-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=T%A;return S>0&&(T+=A-S),E.__size=T,E.__cache={},this}function _(E,R){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):se("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(E){let R=E.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:l,dispose:p}}var ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function fg(){return ti===null&&(ti=new fi(ug,16,16,Pi,Mn),ti.name="DFG_LUT",ti.minFilter=Pe,ti.magFilter=Pe,ti.wrapS=$n,ti.wrapT=$n,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var bo=class{constructor(t={}){let{canvas:e=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:a=!1,outputBufferType:u=fn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=u,g=new Set([ka,Ba,Oa]),p=new Set([fn,Vn,As,Gi,Na,Ua]),E=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,m=[],y=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,U=null,D=null,k=null,G=null;this._outputColorSpace=en;let X=0,H=0,ot=null,q=-1,ht=null,bt=new fe,Ct=new fe,zt=null,at=new Kt(0),St=0,Dt=e.width,Ht=e.height,Tt=1,Xt=null,At=null,_t=new fe(0,0,Dt,Ht),Bt=new fe(0,0,Dt,Ht),Gt=!1,Vt=new Si,me=new da,$t=!1,wt=!1,Yt=new ae,ce=new W,z=new fe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function ft(){return ot===null?Tt:1}let w=n;function Rt(M,O){return e.getContext(M,O)}let Nt,F,P,nt,$,ct,b,v,L,Y,J,dt,tt,Z,j,vt,Pt,I,it,pt,lt,gt,yt;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",et,!1),w===null){let O="webgl2";if(w=Rt(O,M),w===null)throw Rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(M){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",et,!1),te("WebGLRenderer: "+M.message),M}function kt(){Nt=new bm(w),Nt.init(),lt=new rg(w,Nt),F=new fm(w,Nt,t,lt),P=new ig(w,Nt),F.reversedDepthBuffer&&a&&P.buffers.depth.setReversed(!0),D=w.createFramebuffer(),k=w.createFramebuffer(),G=w.createFramebuffer(),nt=new wm(w),$=new G0,ct=new sg(w,Nt,P,$,F,lt,nt),b=new Sm(C),v=new Tf(w),gt=new hm(w,v),L=new Em(w,v,nt,gt),Y=new Rm(w,L,v,gt,nt),I=new Am(w,F,ct),j=new dm($),J=new V0(C,b,Nt,F,gt,j),dt=new cg(C,$),tt=new q0,Z=new K0(Nt),Pt=new cm(C,b,P,Y,x,h),vt=new ng(C,Y,F),yt=new hg(w,nt,F,P),it=new um(w,Nt,nt),pt=new Tm(w,Nt,nt),nt.programs=J.programs,C.capabilities=F,C.extensions=Nt,C.properties=$,C.renderLists=tt,C.shadowMap=vt,C.state=P,C.info=nt}_!==fn&&(N=new Pm(_,e.width,e.height,l,s,r));let mt=new ac(C,w);this.xr=mt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let M=Nt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Nt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(M){M===void 0||M===Tt||(Tt=M,this.setSize(Dt,Ht,!1))},this.getSize=function(M){return M.set(Dt,Ht)},this.setSize=function(M,O,rt=!0){if(mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=M,Ht=O,e.width=Math.floor(M*Tt),e.height=Math.floor(O*Tt),rt===!0&&(e.style.width=M+"px",e.style.height=O+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(Dt*Tt,Ht*Tt).floor()},this.setDrawingBufferSize=function(M,O,rt){Dt=M,Ht=O,Tt=rt,e.width=Math.floor(M*rt),e.height=Math.floor(O*rt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(_===fn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(bt)},this.getViewport=function(M){return M.copy(_t)},this.setViewport=function(M,O,rt,K){M.isVector4?_t.set(M.x,M.y,M.z,M.w):_t.set(M,O,rt,K),P.viewport(bt.copy(_t).multiplyScalar(ft()).round())},this.getScissor=function(M){return M.copy(Bt)},this.setScissor=function(M,O,rt,K){M.isVector4?Bt.set(M.x,M.y,M.z,M.w):Bt.set(M,O,rt,K),P.scissor(Ct.copy(Bt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(M){P.setScissorTest(Gt=M)},this.setOpaqueSort=function(M){Xt=M},this.setTransparentSort=function(M){At=M},this.getClearColor=function(M){return M.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,rt=!0){let K=0;if(M){let Q=!1;if(ot!==null){let It=ot.texture.format;Q=g.has(It)}if(Q){let It=ot.texture.type,Wt=p.has(It),Lt=Pt.getClearColor(),Ot=Pt.getClearAlpha(),Jt=Lt.r,ie=Lt.g,ye=Lt.b;Wt?(E[0]=Jt,E[1]=ie,E[2]=ye,E[3]=Ot,w.clearBufferuiv(w.COLOR,0,E)):(R[0]=Jt,R[1]=ie,R[2]=ye,R[3]=Ot,w.clearBufferiv(w.COLOR,0,R))}else K|=w.COLOR_BUFFER_BIT}O&&(K|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&w.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",et,!1),N!==null&&N.dispose(),Pt.dispose(),tt.dispose(),Z.dispose(),ct.dispose(),$.dispose(),b.dispose(),Y.dispose(),L.dispose(),gt.dispose(),yt.dispose(),J.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ue),mt.removeEventListener("sessionend",re),_e.stop()};function Et(M){M.preventDefault(),kl("WebGLRenderer: Context Lost."),B=!0}function st(){kl("WebGLRenderer: Context Restored."),B=!1;let M=nt.autoReset,O=vt.enabled,rt=vt.autoUpdate,K=vt.needsUpdate,Q=vt.type;kt(),nt.autoReset=M,vt.enabled=O,vt.autoUpdate=rt,vt.needsUpdate=K,vt.type=Q}function et(M){te("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Mt(M){let O=M.target;O.removeEventListener("dispose",Mt),xt(O)}function xt(M){Ft(M),$.remove(M)}function Ft(M){let O=$.get(M).programs;O!==void 0&&(O.forEach(function(rt){J.releaseProgram(rt)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,rt,K,Q,It){O===null&&(O=ut);let Wt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Lt=Nu(M,O,rt,K,Q);P.setMaterial(K,Wt);let Ot=rt.index,Jt=1;if(K.wireframe===!0){if(Ot=L.getWireframeAttribute(rt),Ot===void 0)return;Jt=2}let ie=rt.drawRange,ye=rt.attributes.position,Zt=ie.start*Jt,ge=(ie.start+ie.count)*Jt;It!==null&&(Zt=Math.max(Zt,It.start*Jt),ge=Math.min(ge,(It.start+It.count)*Jt)),Ot!==null?(Zt=Math.max(Zt,0),ge=Math.min(ge,Ot.count)):ye!=null&&(Zt=Math.max(Zt,0),ge=Math.min(ge,ye.count));let ze=ge-Zt;if(ze<0||ze===1/0)return;gt.setup(Q,K,Lt,rt,Ot);let Ie,Ce=it;if(Ot!==null&&(Ie=v.get(Ot),Ce=pt,Ce.setIndex(Ie)),Q.isMesh)K.wireframe===!0?(P.setLineWidth(K.wireframeLinewidth*ft()),Ce.setMode(w.LINES)):Ce.setMode(w.TRIANGLES);else if(Q.isLine){let Ke=K.linewidth;Ke===void 0&&(Ke=1),P.setLineWidth(Ke*ft()),Q.isLineSegments?Ce.setMode(w.LINES):Q.isLineLoop?Ce.setMode(w.LINE_LOOP):Ce.setMode(w.LINE_STRIP)}else Q.isPoints?Ce.setMode(w.POINTS):Q.isSprite&&Ce.setMode(w.TRIANGLES);if(Q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ke=Q._multiDrawStarts,qt=Q._multiDrawCounts,on=Q._multiDrawCount,Ee=Ot?v.get(Ot).bytesPerElement:1,Di=$.get(K).currentProgram.getUniforms();for(let je=0;je<on;je++)Di.setValue(w,"_gl_DrawID",je),Ce.render(Ke[je]/Ee,qt[je])}else if(Q.isInstancedMesh)Ce.renderInstances(Zt,ze,Q.count);else if(rt.isInstancedBufferGeometry){let Ke=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,qt=Math.min(rt.instanceCount,Ke);Ce.renderInstances(Zt,ze,qt)}else Ce.render(Zt,ze)};function oe(M,O,rt,K){U!==null&&M.isNodeMaterial&&U.setObject(K,M),$t===!0&&j.setState(M,rt,!1),M.transparent===!0&&M.side===jn&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,ii(M,O,K),M.side=Ri,M.needsUpdate=!0,ii(M,O,K),M.side=jn):ii(M,O,K)}this.compile=function(M,O,rt=null){rt===null&&(rt=M),U!==null&&U.renderStart(M,O,rt),S=Z.get(rt),S.init(O),y.push(S),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),M!==rt&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,$t=j.init(this.clippingPlanes,wt),$t===!0&&j.setGlobalState(this.clippingPlanes,O),U!==null&&vt.render(S.state.shadowsArray,rt,O);let K=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let It=Q.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){let Lt=It[Wt];oe(Lt,rt,O,Q),K.add(Lt)}else oe(It,rt,O,Q),K.add(It)}),S=y.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(M,O,rt=null){let K=this.compile(M,O,rt);return new Promise(Q=>{function It(){if(K.forEach(function(Wt){let Ot=$.get(Wt).currentProgram;(Ot===void 0||Ot.isReady())&&K.delete(Wt)}),K.size===0){Q(M);return}setTimeout(It,10)}Nt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let le=null;function Qt(M){le&&le(M)}function ue(){_e.stop()}function re(){_e.start()}let _e=new au;_e.setAnimationLoop(Qt),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(M){le=M,mt.setAnimationLoop(M),M===null?_e.stop():_e.start()},mt.addEventListener("sessionstart",ue),mt.addEventListener("sessionend",re),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(M,O);let rt=mt.enabled===!0&&mt.isPresenting===!0,K=N!==null&&(ot===null||rt)&&N.begin(C,ot);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,O,ot),S=Z.get(M,y.length),S.init(O),S.state.textureUnits=ct.getTextureUnits(),y.push(S),Yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):Vt.setFromProjectionMatrix(Yt,En,O.reversedDepth),wt=this.localClippingEnabled,$t=j.init(this.clippingPlanes,wt),A=tt.get(M,m.length),A.init(),m.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Wt=C.xr.getDepthSensingMesh();Wt!==null&&Se(Wt,O,-1/0,C.sortObjects)}Se(M,O,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Xt,At),V=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,V&&Pt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),$t===!0&&j.beginShadows();let Q=S.state.shadowsArray;if(vt.render(Q,M,O),$t===!0&&j.endShadows(),(K&&N.hasRenderPass())===!1){let Wt=A.opaque,Lt=A.transmissive;if(S.setupLights(),O.isArrayCamera){let Ot=O.cameras;if(Lt.length>0)for(let Jt=0,ie=Ot.length;Jt<ie;Jt++){let ye=Ot[Jt];De(Wt,Lt,M,ye)}V&&Pt.render(M);for(let Jt=0,ie=Ot.length;Jt<ie;Jt++){let ye=Ot[Jt];Oe(A,M,ye,ye.viewport)}}else Lt.length>0&&De(Wt,Lt,M,O),V&&Pt.render(M),Oe(A,M,O)}ot!==null&&H===0&&(ct.updateMultisampleRenderTarget(ot),ct.updateRenderTargetMipmap(ot)),K&&N.end(C),M.isScene===!0&&M.onAfterRender(C,M,O),gt.resetDefaultState(),q=-1,ht=null,y.pop(),y.length>0?(S=y[y.length-1],ct.setTextureUnits(S.state.textureUnits),$t===!0&&j.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,U!==null&&U.renderEnd()};function Se(M,O,rt,K){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)rt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Wt=O.isArrayCamera?me:Vt;if(!M.frustumCulled||M.intersectsFrustum(Wt)){K&&z.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Yt);let Lt=Y.update(M),Ot=M.material;Ot.visible&&A.push(M,Lt,Ot,rt,z.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Wt=O.isArrayCamera?me:Vt;if(!M.frustumCulled||M.intersectsFrustum(Wt)){let Lt=Y.update(M),Ot=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),z.copy(M.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),z.copy(Lt.boundingSphere.center)),z.applyMatrix4(M.matrixWorld).applyMatrix4(Yt)),Array.isArray(Ot)){let Jt=Lt.groups;for(let ie=0,ye=Jt.length;ie<ye;ie++){let Zt=Jt[ie],ge=Ot[Zt.materialIndex];ge&&ge.visible&&A.push(M,Lt,ge,rt,z.z,Zt,O)}}else Ot.visible&&A.push(M,Lt,Ot,rt,z.z,null,O)}}}let It=M.children;for(let Wt=0,Lt=It.length;Wt<Lt;Wt++)Se(It[Wt],O,rt,K)}function Oe(M,O,rt,K){let{opaque:Q,transmissive:It,transparent:Wt}=M;S.setupLightsView(rt),$t===!0&&j.setGlobalState(C.clippingPlanes,rt),K&&P.viewport(bt.copy(K)),Q.length>0&&Ae(Q,O,rt),It.length>0&&Ae(It,O,rt),Wt.length>0&&Ae(Wt,O,rt),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function De(M,O,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Zt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new rn(1,1,{generateMipmaps:!0,type:Zt?Mn:fn,minFilter:ke,samples:Math.max(4,F.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let It=S.state.transmissionRenderTarget[K.id],Wt=K.viewport||bt;It.setSize(Wt.z*C.transmissionResolutionScale,Wt.w*C.transmissionResolutionScale);let Lt=C.getRenderTarget(),Ot=C.getActiveCubeFace(),Jt=C.getActiveMipmapLevel();C.setRenderTarget(It),C.getClearColor(at),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),V&&Pt.render(rt);let ie=C.toneMapping;C.toneMapping=Pn;let ye=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),$t===!0&&j.setGlobalState(C.clippingPlanes,K),Ae(M,rt,K),ct.updateMultisampleRenderTarget(It),ct.updateRenderTargetMipmap(It),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ge=0,ze=O.length;ge<ze;ge++){let Ie=O[ge],{object:Ce,geometry:Ke,material:qt,group:on}=Ie;if(qt.side===jn&&Ce.layers.test(K.layers)){let Ee=qt.side;qt.side=ln,qt.needsUpdate=!0,dn(Ce,rt,K,Ke,qt,on),qt.side=Ee,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ct.updateMultisampleRenderTarget(It),ct.updateRenderTargetMipmap(It))}C.setRenderTarget(Lt,Ot,Jt),C.setClearColor(at,St),ye!==void 0&&(K.viewport=ye),C.toneMapping=ie}function Ae(M,O,rt){let K=O.isScene===!0?O.overrideMaterial:null;for(let Q=0,It=M.length;Q<It;Q++){let Wt=M[Q],{object:Lt,geometry:Ot,group:Jt}=Wt,ie=Wt.material;ie.allowOverride===!0&&K!==null&&(ie=K),Lt.layers.test(rt.layers)&&dn(Lt,O,rt,Ot,ie,Jt)}}function dn(M,O,rt,K,Q,It){U!==null&&Q.isNodeMaterial&&U.setObject(M,Q),M.onBeforeRender(C,O,rt,K,Q,It),M.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(C,O,rt,K,M,It),Q.transparent===!0&&Q.side===jn&&Q.forceSinglePass===!1?(Q.side=ln,Q.needsUpdate=!0,C.renderBufferDirect(rt,O,K,Q,M,It),Q.side=Ri,Q.needsUpdate=!0,C.renderBufferDirect(rt,O,K,Q,M,It),Q.side=jn):C.renderBufferDirect(rt,O,K,Q,M,It),M.onAfterRender(C,O,rt,K,Q,It)}function Sn(M){let O=0;for(let rt of M)rt.texture!==null&&O++;return O}function ii(M,O,rt){O.isScene!==!0&&(O=ut);let K=$.get(M),Q=S.state.lights,It=S.state.shadowsArray,Wt=Q.state.version,Lt=J.getParameters(M,Q.state,It,O,rt,S.state.lightProbeGridArray),Ot=J.getProgramCacheKey(Lt),Jt=K.programs;K.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;K.envMap=b.get(M.envMap||K.environment,ie),K.envMapRotation=K.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Jt===void 0&&(M.addEventListener("dispose",Mt),Jt=new Map,K.programs=Jt,K.programVariants=new Map);let ye=Jt.get(Ot);if(ye!==void 0){if(K.currentProgram===ye&&K.lightsStateVersion===Wt)return xc(M,Lt),ye}else Lt.uniforms=J.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,rt,Lt),M.onBeforeCompile(Lt,C),ye=J.acquireProgram(Lt,Ot),Jt.set(Ot,ye),K.uniforms=Lt.uniforms;let Zt=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Zt.clippingPlanes=j.uniform),xc(M,Lt),K.needsLights=Fu(M),K.lightsStateVersion=Wt,K.needsLights&&(Zt.ambientLightColor.value=Q.state.ambient,Zt.sunLights.value=Q.state.sun,Zt.sunLightShadows.value=Q.state.sunShadow,Zt.directionalLights.value=Q.state.directional,Zt.directionalLightShadows.value=Q.state.directionalShadow,Zt.spotLights.value=Q.state.spot,Zt.spotLightShadows.value=Q.state.spotShadow,Zt.rectAreaLights.value=Q.state.rectArea,Zt.ltc_1.value=Q.state.rectAreaLTC1,Zt.ltc_2.value=Q.state.rectAreaLTC2,Zt.pointLights.value=Q.state.point,Zt.pointLightShadows.value=Q.state.pointShadow,Zt.hemisphereLights.value=Q.state.hemi,Zt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Zt.sunShadowCascade.value=Q.state.sunShadowCascade,Zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Zt.spotLightMatrix.value=Q.state.spotLightMatrix,Zt.spotLightMap.value=Q.state.spotLightMap,Zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Sn(S.state.lightProbeGridArray),K.currentProgram=ye,K.uniformsList=null,ye}function Du(M,O,rt,K,Q){let It=$.get(M),Wt=It.currentProgram.id+","+K+","+Q,Lt=It.programVariants.get(Wt);return Lt===void 0?(Lt=ii(M,O,rt),It.programVariants.set(Wt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=K,It.toneMapping=Q),Lt}function vc(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=Rs.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function xc(M,O){let rt=$.get(M);rt.outputColorSpace=O.outputColorSpace,rt.batching=O.batching,rt.batchingColor=O.batchingColor,rt.instancing=O.instancing,rt.instancingColor=O.instancingColor,rt.instancingMorph=O.instancingMorph,rt.skinning=O.skinning,rt.morphTargets=O.morphTargets,rt.morphNormals=O.morphNormals,rt.morphColors=O.morphColors,rt.morphTargetsCount=O.morphTargetsCount,rt.numClippingPlanes=O.numClippingPlanes,rt.numIntersection=O.numClipIntersection,rt.vertexAlphas=O.vertexAlphas,rt.vertexTangents=O.vertexTangents,rt.toneMapping=O.toneMapping}function Nu(M,O,rt,K,Q){O.isScene!==!0&&(O=ut),ct.resetTextureUnits();let It=O.fog,Wt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Lt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Me.workingColorSpace,Ot=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Jt=b.get(K.envMap||Wt,Ot),ie=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ye=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Zt=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,ze=!!rt.morphAttributes.color,Ie=Pn;K.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ie=C.toneMapping);let Ce=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ke=Ce!==void 0?Ce.length:0,qt=$.get(K),on=S.state.lights;if($t===!0&&(wt===!0||M!==ht)){let Ne=M===ht&&K.id===q;j.setState(K,M,Ne)}let Ee=!1,Di=!1;K.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==on.state.version||Q.isBatchedMesh&&qt.batching===!1||!Q.isBatchedMesh&&qt.batching===!0||Q.isBatchedMesh&&qt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&qt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&qt.instancing===!1||!Q.isInstancedMesh&&qt.instancing===!0||Q.isSkinnedMesh&&qt.skinning===!1||!Q.isSkinnedMesh&&qt.skinning===!0||Q.isInstancedMesh&&qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&qt.instancingMorph===!1&&Q.morphTexture!==null||qt.envMap!==Jt||K.fog===!0&&qt.fog!==It||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==j.numPlanes||qt.numIntersection!==j.numIntersection)||qt.vertexAlphas!==ie||qt.vertexTangents!==ye||qt.morphTargets!==Zt||qt.morphNormals!==ge||qt.morphColors!==ze||qt.morphTargetsCount!==Ke||qt.numLightProbeGrids!==Sn(S.state.lightProbeGridArray)?Ee=!0:(qt.outputColorSpace!==Lt||qt.toneMapping!==Ie)&&(Di=!0):(Ee=!0,qt.__version=K.version);let je=qt.currentProgram;(Ee===!0||Di===!0)&&(je=Di===!0?Du(K,O,Q,Lt,Ie):ii(K,O,Q),U&&K.isNodeMaterial&&U.onUpdateProgram(K,je,qt));let Sr=!1,mi=!1,Ni=!1,be=je.getUniforms(),Ze=qt.uniforms;if(P.useProgram(je.program)&&(Sr=!0,mi=!0,Ni=!0),K.id!==q&&(q=K.id,mi=!0),Sr||ht!==M){P.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),be.setValue(w,"projectionMatrix",M.projectionMatrix),be.setValue(w,"viewMatrix",M.matrixWorldInverse);let Xe=be.map.cameraPosition;Xe!==void 0&&Xe.setValue(w,ce.setFromMatrixPosition(M.matrixWorld)),F.logarithmicDepthBuffer&&be.setValue(w,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&be.setValue(w,"isOrthographic",M.isOrthographicCamera===!0),ht!==M&&(ht=M,mi=!0,Ni=!0)}if(qt.needsLights&&(on.state.sunShadowMap.length>0&&be.setValue(w,"sunShadowMap",on.state.sunShadowMap,ct),on.state.directionalShadowMap.length>0&&be.setValue(w,"directionalShadowMap",on.state.directionalShadowMap,ct),on.state.spotShadowMap.length>0&&be.setValue(w,"spotShadowMap",on.state.spotShadowMap,ct),on.state.pointShadowMap.length>0&&be.setValue(w,"pointShadowMap",on.state.pointShadowMap,ct)),Q.isSkinnedMesh){be.setOptional(w,Q,"bindMatrix"),be.setOptional(w,Q,"bindMatrixInverse");let Ne=Q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),be.setValue(w,"boneTexture",Ne.boneTexture,ct))}Q.isBatchedMesh&&(be.setOptional(w,Q,"batchingTexture"),be.setValue(w,"batchingTexture",Q._matricesTexture,ct),be.setOptional(w,Q,"batchingIdTexture"),be.setValue(w,"batchingIdTexture",Q._indirectTexture,ct),be.setOptional(w,Q,"batchingColorTexture"),Q._colorsTexture!==null&&be.setValue(w,"batchingColorTexture",Q._colorsTexture,ct));let On=rt.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&I.update(Q,rt,je),(mi||qt.receiveShadow!==Q.receiveShadow)&&(qt.receiveShadow=Q.receiveShadow,be.setValue(w,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(Ze.envMapIntensity.value=O.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=fg()),mi){if(be.setValue(w,"toneMappingExposure",C.toneMappingExposure),qt.needsLights&&Uu(Ze,Ni),It&&K.fog===!0&&dt.refreshFogUniforms(Ze,It),dt.refreshMaterialUniforms(Ze,K,Tt,Ht,S.state.transmissionRenderTarget[M.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ne=T,Xe=0;for(let qn of S.state.lightProbeGridArray)qn.texture!==null&&(Ne.textures[Xe]=qn.texture,Ne.min[Xe]=qn.boundingBox.min,Ne.max[Xe]=qn.boundingBox.max,Ne.resolution[Xe]=qn.resolution,Ne.intensity[Xe]=qn.intensity,Xe++);for(let qn in Ne)Ne[qn].length=Xe;Ze.probesSH.value=Ne.textures,Ze.probesMin.value=Ne.min,Ze.probesMax.value=Ne.max,Ze.probesResolution.value=Ne.resolution,Ze.probesIntensity.value=Ne.intensity}Rs.upload(w,vc(qt),Ze,ct)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Rs.upload(w,vc(qt),Ze,ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&be.setValue(w,"center",Q.center),be.setValue(w,"modelViewMatrix",Q.modelViewMatrix),be.setValue(w,"normalMatrix",Q.normalMatrix),be.setValue(w,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Ne=K.uniformsGroups;for(let Xe=0,qn=Ne.length;Xe<qn;Xe++){let yc=Ne[Xe];yt.update(yc,je),yt.bind(yc,je)}}return je}function Uu(M,O){M.ambientLightColor.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function Fu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(M,O,rt){let K=$.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),$.get(M.texture).__webglTexture=O,$.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let rt=$.get(M);rt.__webglFramebuffer=O,rt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,rt=0){ot=M,X=O,H=rt;let K=null,Q=!1,It=!1;if(M){let Lt=$.get(M);if(Lt.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(w.FRAMEBUFFER,Lt.__webglFramebuffer),bt.copy(M.viewport),Ct.copy(M.scissor),zt=M.scissorTest,P.viewport(bt),P.scissor(Ct),P.setScissorTest(zt),q=-1;return}else if(Lt.__webglFramebuffer===void 0)ct.setupRenderTarget(M);else if(Lt.__hasExternalTextures)ct.rebindTextures(M,$.get(M.texture).__webglTexture,$.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ie=M.depthTexture;if(Lt.__boundDepthTexture!==ie){if(ie!==null&&$.has(ie)&&(M.width!==ie.image.width||M.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(M)}}let Ot=M.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let Jt=$.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?K=Jt[O][rt]:K=Jt[O],Q=!0):M.samples>0&&ct.useMultisampledRTT(M)===!1?K=$.get(M).__webglMultisampledFramebuffer:Array.isArray(Jt)?K=Jt[rt]:K=Jt,bt.copy(M.viewport),Ct.copy(M.scissor),zt=M.scissorTest}else bt.copy(_t).multiplyScalar(Tt).round(),Ct.copy(Bt).multiplyScalar(Tt).round(),zt=Gt;if(rt!==0&&(K=D),P.bindFramebuffer(w.FRAMEBUFFER,K)&&P.drawBuffers(M,K),P.viewport(bt),P.scissor(Ct),P.setScissorTest(zt),Q){let Lt=$.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,rt)}else if(It){let Lt=O;for(let Ot=0;Ot<M.textures.length;Ot++){let Jt=$.get(M.textures[Ot]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ot,Jt.__webglTexture,rt,Lt)}}else if(M!==null&&rt!==0){let Lt=$.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Lt.__webglTexture,rt)}q=-1};function _c(M){let O=$.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=F.textureFormatReadable(M.format),O.__typeReadable=F.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,rt,K,Q,It,Wt,Lt=0){if(!(M&&M.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Jt=P.getBoundFramebuffer(w.READ_FRAMEBUFFER);P.bindFramebuffer(w.READ_FRAMEBUFFER,Ot);try{let ie=M.textures[Lt],ye=ie.format,Zt=ie.type;M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Lt);let ge=_c(ie);if(ge.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-K&&rt>=0&&rt<=M.height-Q&&w.readPixels(O,rt,K,Q,lt.convert(ye),lt.convert(Zt),It)}finally{P.bindFramebuffer(w.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(M,O,rt,K,Q,It,Wt,Lt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ot=Ot[Wt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(O>=0&&O<=M.width-K&&rt>=0&&rt<=M.height-Q){let Jt=P.getBoundFramebuffer(w.READ_FRAMEBUFFER);P.bindFramebuffer(w.READ_FRAMEBUFFER,Ot);let ie=M.textures[Lt],ye=ie.format,Zt=ie.type;M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Lt);let ge=_c(ie);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ze),w.bufferData(w.PIXEL_PACK_BUFFER,It.byteLength,w.STREAM_READ),w.readPixels(O,rt,K,Q,lt.convert(ye),lt.convert(Zt),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(w.READ_FRAMEBUFFER,Jt);let Ie=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Dh(w,Ie,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ze),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,It),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(ze),w.deleteSync(Ie),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,rt=0){let K=Math.pow(2,-rt),Q=Math.floor(M.image.width*K),It=Math.floor(M.image.height*K),Wt=O!==null?O.x:0,Lt=O!==null?O.y:0;ct.setTexture2D(M,0),P.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,rt,0,0,Wt,Lt,Q,It),P.unbindTexture()},this.copyTextureToTexture=function(M,O,rt=null,K=null,Q=0,It=0){let Wt,Lt,Ot,Jt,ie,ye,Zt,ge,ze,Ie=M.isCompressedTexture?M.mipmaps[It]:M.image;if(rt!==null)Wt=rt.max.x-rt.min.x,Lt=rt.max.y-rt.min.y,Ot=rt.isBox3?rt.max.z-rt.min.z:1,Jt=rt.min.x,ie=rt.min.y,ye=rt.isBox3?rt.min.z:0;else{let be=Math.pow(2,-Q);Wt=Math.floor(M.width*be),Lt=Math.floor(M.height*be),M.isDataArrayTexture?Ot=Ie.depth:M.isData3DTexture?Ot=Math.floor(Ie.depth*be):Ot=1,Jt=0,ie=0,ye=0}K!==null?(Zt=K.x,ge=K.y,ze=K.z):(Zt=0,ge=0,ze=0);let Ce=lt.convert(O.format),Ke=lt.convert(O.type),qt;O.isData3DTexture?(ct.setTexture3D(O,0),qt=w.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ct.setTexture2DArray(O,0),qt=w.TEXTURE_2D_ARRAY):(ct.setTexture2D(O,0),qt=w.TEXTURE_2D),P.activeTexture(w.TEXTURE0),P.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(w.UNPACK_ALIGNMENT,O.unpackAlignment);let on=P.getParameter(w.UNPACK_ROW_LENGTH),Ee=P.getParameter(w.UNPACK_IMAGE_HEIGHT),Di=P.getParameter(w.UNPACK_SKIP_PIXELS),je=P.getParameter(w.UNPACK_SKIP_ROWS),Sr=P.getParameter(w.UNPACK_SKIP_IMAGES);P.pixelStorei(w.UNPACK_ROW_LENGTH,Ie.width),P.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ie.height),P.pixelStorei(w.UNPACK_SKIP_PIXELS,Jt),P.pixelStorei(w.UNPACK_SKIP_ROWS,ie),P.pixelStorei(w.UNPACK_SKIP_IMAGES,ye);let mi=M.isDataArrayTexture||M.isData3DTexture,Ni=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let be=$.get(M),Ze=$.get(O),On=$.get(be.__renderTarget),Ne=$.get(Ze.__renderTarget);P.bindFramebuffer(w.READ_FRAMEBUFFER,On.__webglFramebuffer),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Xe=0;Xe<Ot;Xe++)mi&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(M).__webglTexture,Q,ye+Xe),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,$.get(O).__webglTexture,It,ze+Xe)),w.blitFramebuffer(Jt,ie,Jt+Wt,ie+Lt,Zt,ge,Zt+Wt,ge+Lt,w.DEPTH_BUFFER_BIT,w.NEAREST);P.bindFramebuffer(w.READ_FRAMEBUFFER,null),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||$.has(M)){let be=$.get(M),Ze=$.get(O);P.bindFramebuffer(w.READ_FRAMEBUFFER,k),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,G);for(let On=0;On<Ot;On++)mi?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,be.__webglTexture,Q,ye+On):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,be.__webglTexture,Q),Ni?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ze.__webglTexture,It,ze+On):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ze.__webglTexture,It),Q!==0?w.blitFramebuffer(Jt,ie,Jt+Wt,ie+Lt,Zt,ge,Zt+Wt,ge+Lt,w.COLOR_BUFFER_BIT,w.NEAREST):Ni?w.copyTexSubImage3D(qt,It,Zt,ge,ze+On,Jt,ie,Wt,Lt):w.copyTexSubImage2D(qt,It,Zt,ge,Jt,ie,Wt,Lt);P.bindFramebuffer(w.READ_FRAMEBUFFER,null),P.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Ni?M.isDataTexture||M.isData3DTexture?w.texSubImage3D(qt,It,Zt,ge,ze,Wt,Lt,Ot,Ce,Ke,Ie.data):O.isCompressedArrayTexture?w.compressedTexSubImage3D(qt,It,Zt,ge,ze,Ie.width,Ie.height,Ot,Ce,Ie.data):w.texSubImage3D(qt,It,Zt,ge,ze,Wt,Lt,Ot,Ce,Ke,Ie):M.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,It,Zt,ge,Wt,Lt,Ce,Ke,Ie.data):M.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,It,Zt,ge,Ie.width,Ie.height,Ce,Ie.data):w.texSubImage2D(w.TEXTURE_2D,It,Zt,ge,Wt,Lt,Ce,Ke,Ie);P.pixelStorei(w.UNPACK_ROW_LENGTH,on),P.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ee),P.pixelStorei(w.UNPACK_SKIP_PIXELS,Di),P.pixelStorei(w.UNPACK_SKIP_ROWS,je),P.pixelStorei(w.UNPACK_SKIP_IMAGES,Sr),It===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&w.generateMipmap(qt),P.unbindTexture()},this.initRenderTarget=function(M){$.get(M).__webglFramebuffer===void 0&&ct.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ct.setTextureCube(M,0):M.isData3DTexture?ct.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ct.setTexture2DArray(M,0):ct.setTexture2D(M,0),P.unbindTexture()},this.resetState=function(){X=0,H=0,ot=null,P.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var jt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ln=(i,t,e)=>(e=jt((e-i)/(t-i)),e*e*(3-2*e)),Dn=(i,t,e)=>i+(t-i)*e,In=[0,0];{let i=null;typeof addEventListener=="function"&&addEventListener("deviceorientation",t=>{if(t.gamma===null||t.beta===null)return;let e=t.gamma,n=t.beta;(!i||Math.abs(e-i[0])>50||Math.abs(n-i[1])>50)&&(i=[e,n]),i[0]+=(e-i[0])*.012,i[1]+=(n-i[1])*.012;let s=.25;In[0]+=(Math.max(-1,Math.min(1,(e-i[0])/16))-In[0])*s,In[1]+=(Math.max(-1,Math.min(1,(n-i[1])/16))-In[1])*s},{passive:!0})}var Nn=(i,t=1)=>{let e=Math.sin(i*78.233+t*37.719)*43758.5453;return e-Math.floor(e)};var vu=i=>(i=jt(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);var Un=`float h11(float n){return fract(sin(n*127.1)*43758.5453);}float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 glo(float h){h=max(h,0.);return vec3(smoothstep(0.,.45,h)*1.1+h*h*3.2,smoothstep(.22,.95,h)*.62+h*h*h*2.3,smoothstep(.62,1.25,h)*.9+h*h*h*h*1.1)*(.25+h*1.35);}`,dg="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",ni=class{constructor(t,e="full"){this.niva=e;let n=this.r=new bo({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,depth:!1});n.toneMapping=Pn,n.autoClear=!0,n.info.autoReset=!1,this.q=new de(new We(2,2)),this.q.frustumCulled=!1,this.qs=new hn,this.qs.add(this.q),this.qc=new bs(-1,1,1,-1,0,1);let s=(o,l,h={})=>new pe({vertexShader:dg,fragmentShader:o,uniforms:l,depthTest:!1,depthWrite:!1,...h});this.ned=s(`varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float f;void main(){vec3 a=texture2D(t,u).rgb*.5;a+=(texture2D(t,u+p*vec2(-1,-1)).rgb+texture2D(t,u+p*vec2(1,-1)).rgb+texture2D(t,u+p*vec2(-1,1)).rgb+texture2D(t,u+p*vec2(1,1)).rgb)*.125;
   if(f>.5){float l=max(a.r,max(a.g,a.b));a*=smoothstep(.75,2.,l);a*=min(1.,14./max(l,.001));}gl_FragColor=vec4(max(a,0.),1.);}`,{t:{value:null},p:{value:new ee},f:{value:0}}),this.opp=s("varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 a=texture2D(t,u).rgb*4.;a+=2.*(texture2D(t,u+vec2(p.x,0.)).rgb+texture2D(t,u-vec2(p.x,0.)).rgb+texture2D(t,u+vec2(0.,p.y)).rgb+texture2D(t,u-vec2(0.,p.y)).rgb);a+=texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(a/16.*k,1.);}",{t:{value:null},p:{value:new ee},k:{value:1}},{blending:Cn,blendSrc:Je,blendDst:Je,transparent:!0});let r=this.U={t:{value:null},b:{value:null},gl:{value:.16},ek:{value:1},sj:{value:new fe(.5,.5,0,0)},li:{value:new W(.5,.5,0)},as:{value:1.7},ca:{value:0},vi:{value:.55},tid:{value:0},bl:{value:0},sat:{value:1},mork:{value:0}};this.slutt=s(`varying vec2 u;uniform sampler2D t,b;uniform float gl,ek,as,ca,vi,tid,bl,sat,mork;uniform vec4 sj;uniform vec3 li;
   vec3 neu(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 v=u;vec2 d=(v-sj.xy)*vec2(as,1.);float r=length(d);float w=.055+sj.z*.10;float q=(r-sj.z)/w;float k=exp(-q*q)*sj.w;v-=normalize(d+1e-5)/vec2(as,1.)*k*q*.06;
    vec2 e=(u-li.xy)*vec2(as,1.);float re=length(e);v-=e/vec2(as,1.)*li.z*exp(-re*re*18.)*.9;
    vec2 c=(u-.5)*(ca+abs(k)*.006);vec3 a=vec3(texture2D(t,v+c).r,texture2D(t,v).g,texture2D(t,v-c).b);vec3 g=texture2D(b,v).rgb;a=a+g*gl;a*=ek;
    float l=dot(a,vec3(.2126,.7152,.0722));a=max(vec3(0.),mix(vec3(l),a,sat));vec2 z=(u-.5)*vec2(1.,.9);a*=1.-vi*smoothstep(.10,.62,dot(z,z)*1.9);a+=vec3(.75,.95,1.25)*bl;a*=1.-mork;
    a=neu(a);a=mix(a*12.92,1.055*pow(max(a,1e-5),vec3(1./2.4))-.055,step(.0031308,a));a+=(h(u*917.+fract(tid)*61.)-.5)*.014;gl_FragColor=vec4(a,1.);}`,r),this.str(t.clientWidth||1280,t.clientHeight||720)}str(t,e){let n=this.niva==="full",s=Math.min(window.devicePixelRatio||1,n?3:this.niva==="lett"?1:1.6);window.OPPTAK&&(s=window.OPPTAK);let r=(n?21e5:this.niva==="lett"?42e4:95e4)*(this.kutt||1);s=Math.min(s,Math.sqrt(r/(t*e))),this.w=t,this.h=e,this.d=s,this.r.setPixelRatio(s),this.r.setSize(t,e,!1);let o=Math.max(2,Math.round(t*s)),l=Math.max(2,Math.round(e*s));for(let d of[this.rt,...this.m||[]])d?.dispose();let h={type:Mn,format:cn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1,depthBuffer:!1};this.rt=new rn(o,l,{...h,depthBuffer:!0,samples:window.OPPTAK||n?4:this.niva==="lett"?0:2}),this.m=[];let c=o>>1,f=l>>1;for(let d=0;d<(n?7:5)&&c>4&&f>4;d++)this.m.push(new rn(c,f,h)),c>>=1,f>>=1;this.U.as.value=t/e,this.px=l}pass(t,e,n=!0){this.q.material=t,this.r.setRenderTarget(e),this.r.autoClear=n,this.r.render(this.qs,this.qc),this.r.autoClear=!0}tegn(t,e){let n=this.r;n.info.reset(),n.setRenderTarget(this.rt),n.clear(),n.render(t,e);let s=this.rt,r=this.m,o=this.ned.uniforms,l=this.opp.uniforms;r.forEach((h,c)=>{o.t.value=s.texture,o.p.value.set(1/s.width,1/s.height),o.f.value=c?0:1,this.pass(this.ned,h),s=h});for(let h=r.length-1;h>0;h--)l.t.value=r[h].texture,l.p.value.set(1/r[h].width,1/r[h].height),l.k.value=.92,this.pass(this.opp,r[h-1],!1);this.U.t.value=this.rt.texture,this.U.b.value=r[0].texture,this.pass(this.slutt,null)}kast(){for(let t of[this.rt,...this.m])t.dispose();this.r.dispose()}};var wo=[523.25,659.25,783.99,987.77,1174.66,1567.98],pg=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Ao=class{constructor(t){this.c=t;let e=this.m=t.createGain();e.gain.value=.95;let n=t.createDynamicsCompressor();n.threshold.value=-15,n.ratio.value=4,n.attack.value=.003,n.release.value=.18,e.connect(n).connect(t.destination);let s=11,r=this.rn=()=>(s=s*16807%2147483647,s/2147483647),o=t.createConvolver(),l=Math.floor(t.sampleRate*.9),h=t.createBuffer(2,l,t.sampleRate);for(let d=0;d<2;d++){let a=h.getChannelData(d),u=0;for(let x=0;x<l;x++){let _=x/l;u+=(r()*2-1-u)*(.55-.45*_),a[x]=u*Math.pow(1-_,3.6)*Math.min(1,x/300)}}o.buffer=h,this.rg=t.createGain(),this.rg.gain.value=.8,this.rg.connect(o).connect(e);let c=this.nb=t.createBuffer(1,t.sampleRate*2,t.sampleRate),f=c.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=r()*2-1}na(){return this.c.currentTime+.004}ut(t,e,n){let s=this.c.createStereoPanner();if(s.pan.value=n,t.connect(s),s.connect(this.m),e){let r=this.c.createGain();r.gain.value=e,s.connect(r).connect(this.rg)}}env(t,e,n,s,r,o){let l=this.c.createGain();return l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n,t+e),l.gain.exponentialRampToValueAtTime(3e-4,t+e+s),this.ut(l,r,o),l}tone(t,e,n,s,{type:r="sine",a:o=.002,f2:l,vat:h=.25,pan:c=0}={}){let f=this.c.createOscillator();f.type=r,f.frequency.setValueAtTime(e,t),l&&f.frequency.exponentialRampToValueAtTime(l,t+o+n),f.connect(this.env(t,o,s,n,h,c)),f.start(t),f.stop(t+o+n+.03)}stoy(t,e,n,{type:s="bandpass",f:r=2e3,f2:o,q:l=1,a:h=.001,vat:c=.2,pan:f=0}={}){let d=this.c.createBufferSource();d.buffer=this.nb,d.loop=!0;let a=this.c.createBiquadFilter();a.type=s,a.Q.value=l,a.frequency.setValueAtTime(r,t),o&&a.frequency.exponentialRampToValueAtTime(o,t+h+e),d.connect(a).connect(this.env(t,h,n,e,c,f)),d.start(t,this.rn()*1.4),d.stop(t+h+e+.03)}klakk(t=1,e=0,n=this.na()){let s=Math.min(1,.35+.2*Math.sqrt(t)),r=.85+this.rn()*.3;this.stoy(n,.014,.42*s,{f:2300*r,q:1.6,pan:e}),this.stoy(n,.028,.2*s,{f:820*r,q:2.2,pan:e}),this.tone(n,310*r,.022,.1*s,{f2:190,pan:e,vat:.15})}hake(t=0,e=this.na()){this.stoy(e,.01,.34,{f:3600+t*160,q:2.5,pan:.35}),this.tone(e,1450+t*60,.03,.07,{pan:.35}),this.tone(e,2380+t*70,.02,.035,{pan:.35})}spak(t=this.na()){for(let e=0;e<6;e++)this.hake(e,t+e*.022);this.tone(t+.14,105,.16,.5,{f2:52,pan:.25}),this.stoy(t+.14,.05,.34,{f:900,q:.8,pan:.3}),this.tone(t+.14,742,.35,.05,{pan:.3,vat:.5}),this.fjaer(t+.2)}fjaer(t=this.na()){for(let e=0;e<5;e++)this.tone(t+e*.034,560-e*45,.05,.045/(1+e*.5),{type:"triangle",pan:.35,vat:.4});this.stoy(t+.17,.035,.2,{f:1300,q:1,pan:.3})}motor(t,e=this.na()){let n=this.c;if(t&&!this.mg){let s=n.createGain(),r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=420,r.Q.value=1.2,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.085,e+.25);let o=[58,58.7,116.4].map((l,h)=>{let c=n.createOscillator();return c.type=h<2?"sawtooth":"triangle",c.frequency.setValueAtTime(l*.6,e),c.frequency.linearRampToValueAtTime(l,e+.35),c.connect(r),c.start(e),c});r.connect(s),this.ut(s,.25,0),this.mg={g:s,O:o}}else if(!t&&this.mg){let{g:s,O:r}=this.mg;this.mg=null,s.gain.setTargetAtTime(0,e,.09),r.forEach((o,l)=>{o.frequency.setTargetAtTime(24,e,.16),o.stop(e+.8)})}}lys(t=this.na()){this.tone(t,170,.05,.26,{f2:80}),this.stoy(t,.018,.4,{f:1900,q:.9}),this.stoy(t+.07,.012,.14,{f:4200,q:2}),this.stoy(t+.16,.01,.12,{f:4700,q:2}),this.tone(t+.02,100,.5,.035,{type:"sawtooth",a:.05,vat:.1})}vinn(t=this.na()){[[1567.98,.21,2.2],[2349.3,.13,1.5],[3135.9,.09,1.1],[4186,.055,.7],[5587,.026,.35]].forEach(([e,n,s])=>this.tone(t,e,s,n,{vat:.8,a:.001})),this.stoy(t,.012,.3,{f:5200,q:1}),[0,1,2,3,5].forEach((e,n)=>{this.tone(t+.16+n*.075,wo[e],.9,.105,{type:"triangle",vat:.8,pan:(n%3-1)*.35}),this.tone(t+.16+n*.075,wo[e]*2.01,.4,.022,{vat:.9})})}trykker(t=0,e=this.na()){this.stoy(e,.05,.2,{f:1750+t%2*260,q:2.6}),this.tone(e,t%2?212:188,.045,.11,{type:"square",vat:.1}),this.stoy(e+.008,.045,.09,{type:"highpass",f:5200})}kutt(t=this.na()){this.stoy(t,.03,.42,{f:3100,q:.8}),this.tone(t,150,.07,.3,{f2:70}),this.stoy(t+.05,.16,.1,{type:"highpass",f:3e3,f2:6500,a:.02})}popp(t=0,e=-.4,n=this.na()){let s=420+t*37%360;this.tone(n,s,.035,.24,{f2:s*2.2,pan:e}),this.stoy(n,.012,.26,{f:1900,q:1,pan:e})}dett(t=1,e=0,n=this.na()){this.stoy(n,.012,.13*t,{f:1500+this.rn()*900,q:1.8,pan:e}),this.tone(n,260+this.rn()*90,.018,.05*t,{pan:e})}tenn(t=this.na()){this.stoy(t,.012,.24,{f:2300,q:1.4}),this.tone(t,190,.04,.13,{f2:95});for(let e of[.05,.11,.16])this.stoy(t+e,.008,.09,{f:4600,q:2.4});this.tone(t+.03,100,.32,.018,{type:"sawtooth",a:.05,vat:.1})}stempel(t=this.na()){this.tone(t,128,.13,.52,{f2:52,vat:.3}),this.stoy(t,.035,.4,{f:900,q:.8}),this.stoy(t+.006,.09,.1,{type:"highpass",f:3200}),this.fjaer(t+.14)}terning(t=.5,e=0,n=0,s=this.na()){let r=.9+this.rn()*.2,o=.18+.82*Math.min(1,t);e?(this.tone(s,520*r,.045,.26*o,{f2:330*r,pan:n,vat:.35}),this.tone(s,1240*r,.022,.1*o,{pan:n,vat:.3}),this.stoy(s,.014,.34*o,{f:2100*r,q:1.1,pan:n}),this.tone(s,150,.06,.18*o,{f2:80,pan:n})):(this.tone(s,165*r,.075,.5*o,{f2:66,pan:n,vat:.22}),this.stoy(s,.03,.24*o,{type:"lowpass",f:820*r,q:.7,pan:n}),this.stoy(s,.007,.16*o,{f:3100*r,q:1.5,pan:n}),this.tone(s,690*r,.018,.07*o,{pan:n}))}landet(t=3,e=this.na()){let n=[0,392,440,523.25,587.33,659.25,783.99][t];this.tone(e,n,.34,.13,{type:"triangle",vat:.6}),this.tone(e,n*2.01,.16,.04,{vat:.7}),t>=5&&this.tone(e+.09,n*1.5,.4,.09,{type:"triangle",vat:.7})}nedtur(t=this.na()){[392,349.2].forEach((e,n)=>this.tone(t+n*.16,e,.26,.12,{type:"triangle",f2:e*.94,vat:.5}))}slukk(t=this.na()){for(let e=0;e<6;e++)this.stoy(t+.08+e*.13,.01,.2,{f:3800-e*330,q:2}),this.tone(t+.08+e*.13,300-e*28,.05,.1,{f2:120});[196,185,174.6,155.6].forEach((e,n)=>this.tone(t+.18+n*.22,e,n===3?.55:.2,.11,{type:"sawtooth",f2:n===3?e*.8:e*.97,vat:.5}))}seks(t=this.na()){this.tone(t+.02,98,.5,.2,{f2:196,a:.3}),[0,1,2,3].forEach(e=>this.tone(t+.6+e*.07,wo[e],.5,.12,{type:"triangle",vat:.7,pan:(e-1.5)*.25})),this.vinn(t+.88)}buf(t,e,n){if(this.B??(this.B={}),!this.B[t]){let s=this.c.sampleRate,r=this.c.createBuffer(2,Math.floor(s*e),s);n([r.getChannelData(0),r.getChannelData(1)],s),this.B[t]=r}return this.B[t]}spillB(t,e,n,{vat:s=.35,pan:r=0,rate:o=1,loop:l=!1,lp:h}={}){let c=this.c.createBufferSource();c.buffer=t,c.loop=l,c.playbackRate.value=o;let f=this.c.createGain();f.gain.value=n;let d=c;if(h){let a=this.c.createBiquadFilter();a.type="lowpass",a.frequency.value=h,d.connect(a),d=a}return d.connect(f),this.ut(f,s,r),c.start(e),{s:c,g:f}}jubel(t=this.na()){let e=this.rn,n=this.buf("klapp",2.3,([s,r],o)=>{for(let l=0;l<30;l++){let h=e(),c=700+e()*1500,f=.03+e()*.28,d=.105+e()*.1,a=1.1+e()*1,u=.1+.16*e();for(let x=f;x<a;x+=d*(.85+.3*e())){let _=Math.floor(x*o),g=Math.floor(o*.016),p=u*(1-pg(a-.55,a,x))*(.7+.6*e()),E=0,R=0,T=2*Math.PI*c/o,A=.9;for(let S=0;S<g&&_+S<s.length;S++){let m=e()*2-1+2*A*Math.cos(T)*E-A*A*R;R=E,E=m;let y=m*p*.3*Math.exp(-S/g*5.5);s[_+S]+=y*(1-h*.7),r[_+S]+=y*(.3+h*.7)}}}});this.spillB(n,t,.75,{vat:.6}),[[330,0],[415,.05],[494,.02],[392,.09],[587,.04]].forEach(([s,r],o)=>this.stemme(t+.05+r,s*.62,s*.8,.55+.2*e(),.045,[760,1180],(o-2)*.3))}stemme(t,e,n,s,r,o,l=0){let h=this.c.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(e,t),h.frequency.linearRampToValueAtTime(n,t+s*.35),h.frequency.linearRampToValueAtTime(n*.93,t+s);let c=this.c.createOscillator(),f=this.c.createGain();c.frequency.value=5.1+this.rn(),f.gain.value=e*.012,c.connect(f).connect(h.frequency);let d=this.c.createGain();d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(r,t+.09),d.gain.setValueAtTime(r,t+s*.55),d.gain.linearRampToValueAtTime(0,t+s),o.forEach((a,u)=>{let x=this.c.createBiquadFilter();x.type="bandpass",x.frequency.value=a*(.94+.12*this.rn()),x.Q.value=5;let _=this.c.createGain();_.gain.value=u?1.2:3,h.connect(x).connect(_).connect(d)}),this.ut(d,.6,l),h.start(t),c.start(t),h.stop(t+s+.05),c.stop(t+s+.05)}bu(t=this.na()){[98,110,123,104,131,87,147].forEach((e,n)=>this.stemme(t+.02+this.rn()*.14,e*1.12,e*.96,.95+.35*this.rn(),.055,[330,760],(n-3)*.24)),this.stoy(t+.1,.7,.03,{f:420,q:1,a:.15,vat:.5})}teppe(t,e=this.na()){let n=t?1:.55;this.stoy(e,n*.6,t?.13:.19,{type:"bandpass",f:t?420:900,f2:t?1300:380,q:.6,a:n*.35,vat:.45});for(let s=0;s<(t?13:9);s++){let r=e+.03+Math.pow(s/13,.8)*n*.9;this.tone(r,2300+this.rn()*1500,.035,.013,{pan:(s%2?1:-1)*(.2+s*.045),vat:.5})}t||this.tone(e+n*.72,72,.22,.26,{f2:42,vat:.3})}strimmel(t=this.na()){for(let e=0;e<7;e++)this.stoy(t+e*.026,.01,.17-.012*e,{f:2100+e%2*600,q:2});this.stoy(t,.2,.07,{f:1400,f2:3400,q:1.2,a:.03})}leder(t,e=this.na()){this.tone(e,t===1?1318:988,.09,.085,{vat:.3}),this.stoy(e,.012,.12,{f:2600,q:1.5})}sett(t=this.na()){this.stemme(t+.02,150,176,.34,.05,[420,900],-.3),this.stemme(t+.1,205,240,.3,.04,[430,1e3],.3),this.pling(t)}prosjektor(t,e=this.na()){if(t&&!this.pj){let n=this.buf("proj",1,([s,r],o)=>{for(let h=0;h<24;h++){let c=Math.floor(h/24*o);for(let f=0;f<o*.012;f++){let d=(this.rn()*2-1)*Math.exp(-f/(o*.0022))*(h%2?.8:1);s[c+f]+=d,r[c+f]+=d*.8}}let l=0;for(let h=0;h<s.length;h++)l+=(this.rn()*2-1-l)*.03,s[h]+=l*.5,r[h]+=l*.5});this.pj=this.spillB(n,e,0,{loop:!0,lp:1500,vat:.3}),this.pj.g.gain.setTargetAtTime(.022,e,.5)}else if(!t&&this.pj){let n=this.pj;this.pj=null,n.g.gain.setTargetAtTime(0,e,.15),n.s.stop(e+1)}}riv(t=this.na()){for(let e=0;e<16;e++)this.stoy(t+e*.017+this.rn()*.008,.016,.16+.16*this.rn(),{f:2400+this.rn()*3600,q:1.1,pan:-.1+e*.03});this.stoy(t,.32,.16,{type:"highpass",f:2600,f2:6800,a:.03,vat:.35})}fiber(t=this.na()){this.stoy(t,.012,.16,{f:2600+this.rn()*2600,q:1.4})}trykk(t=this.na()){this.tone(t,190,.075,.34,{f2:92}),this.stoy(t,.016,.24,{f:1700,q:1})}slipp(t=this.na()){this.tone(t,260,.05,.13,{f2:330}),this.stoy(t,.01,.12,{f:2900,q:1.2})}pling(t=this.na()){this.tone(t,620,.06,.13,{f2:880,vat:.35}),this.stoy(t,.008,.1,{f:3200,q:1.4})}sus(t=this.na()){this.stoy(t,.17,.2,{f:700,f2:2900,q:.9,a:.06,vat:.3})}dunk(t=this.na()){this.tone(t,112,.13,.34,{f2:48}),this.stoy(t,.03,.12,{f:600,q:.8})}stige(t=this.na()){[0,1,2,3,4].forEach((e,n)=>this.tone(t+n*.07,wo[e],.5,.085,{type:"triangle",vat:.7,pan:(n-2)*.15}))}};var xu={skip:[1.097,.897,.8],skog:[.635,.69,.745],by:[.893,.603,.428],vei:[1.007,.623,.406],rom:[.727,.457,.272],rom2:[1.073,.503,.298],spion:[.736,.34,.166],kupp:[.751,.398,.19],scene:[.7,.21,.196],nisse:[.486,.502,.677],smell:[.682,.36,.437],fyr:[.343,.413,.715]},_u={rom2:.075,by:.035,fyr:.055,skog:-.02,nisse:0};var oc={skip:1,skog:2,by:3,vei:4,rom:5,rom2:6,spion:7,kupp:8,scene:9,nisse:10,smell:11,fyr:12},Ro=Un+`
uniform sampler2D bi,bd;uniform vec4 bg;uniform vec2 bp;uniform float bo;   // bg: effekt, speiling, lastet, fargetone
vec3 hsl(float h,float s,float l){vec3 k=mod(vec3(0.,8.,4.)+h*12.,12.);return l-s*min(l,1.-l)*max(vec3(-1.),min(min(k-3.,9.-k),vec3(1.)));}
vec3 film(vec2 u,float as,float t){float e=bg.x;vec2 p=u-.5;p*=as<1.?vec2(as,1.):vec2(1.,1./as);p*=.945+.012*sin(t*.11);p.x*=bg.y;p.x+=as<1.?bo:0.;vec2 q=p+.5;
 float d=texture2D(bd,q).r;vec2 s=vec2((bp.x+.30*sin(t*.23))*bg.y,bp.y+.18*sin(t*.31+1.));vec2 o=s*.022;q-=o*(d-.35);d=texture2D(bd,q).r;q=p+.5-o*(d-.35);
 if(e<1.5){float y=max(0.,.30-q.y);q+=vec2(sin(q.y*90.-t*1.6+3.*vn(q*9.)),.6*sin(q.x*40.+q.y*70.+t*1.3))*y*.0075;}
 else if(e>2.5&&e<3.5){float y=max(0.,.30-q.y);q.x+=(vn(vec2(q.x*60.,q.y*190.+t*3.))-.5)*y*.02;}
 else if(e>3.5&&e<4.5||e>10.5&&e<11.5){float y=smoothstep(.12,.0,abs(q.y-.36));q.x+=sin(q.y*210.+t*6.)*.0010*y;}
 vec3 c=pow(texture2D(bi,q,-.35).rgb,vec3(2.2));float l=dot(c,vec3(.25,.65,.10));
 if(e<1.5){c+=vec3(1.,.74,.55)*step(.965,vn(vec2(q.x*160.,q.y*300.-t*1.2)))*smoothstep(.32,.22,q.y)*l*1.6;}
 else if(e<2.5){float f=fbm(vec2(q.x*2.2-t*.035,q.y*4.+t*.01));c+=vec3(.20,.30,.42)*smoothstep(.42,.9,f)*smoothstep(.62,.18,q.y)*(1.-d*.8)*.32;c*=1.+.16*sin(t*9.+sin(t*5.))*smoothstep(.16,.0,length(q-vec2(.425,.15)));for(int i=0;i<7;i++){float f=float(i);vec2 g=q-vec2(.22+.095*f+.04*sin(t*.31+f*3.),.16+.035*mod(f*3.,5.)+.03*sin(t*.43+f*5.));c+=vec3(1.,.72,.25)*exp(-dot(g,g)*26000.)*(.35+.65*sin(t*1.7+f*2.4))*1.3;}}
 else if(e<3.5){for(int i=0;i<2;i++){float f=float(i);vec2 r=vec2(q.x*(64.+40.*f)+q.y*(5.+3.*f),q.y*(2.3+1.2*f)+t*(3.2+1.4*f));float k=step(.80,h21(floor(r)+f*17.));vec2 g=fract(r);c+=(vec3(.55,.62,.75)*.10+c*.9)*k*smoothstep(.5,.15,abs(g.x-.5))*g.y*(1.-g.y)*(1.5-.5*f);}vec2 rp=floor(vec2(q.x*26.,q.y*60.));float rt=fract(t*1.2+h21(rp));vec2 rq=(fract(vec2(q.x*26.,q.y*60.))-.5)*vec2(1.,.9);c+=vec3(1.,.85,.7)*l*1.4*smoothstep(.08,.0,abs(length(rq)-rt*.45))*(1.-rt)*step(.6,h21(rp+3.))*step(q.y,.27);}
 else if(e<4.5){float f=fbm(vec2(q.x*3.-t*.16,q.y*9.));c+=vec3(1.,.62,.34)*smoothstep(.5,.85,f)*smoothstep(.16,.0,abs(q.y-.36))*.16;}
 else if(e<5.5){float s=h21(floor(q*170.));c*=1.+.9*step(.05,l)*(1.-smoothstep(.02,.10,d))*sin(t*(1.+s*4.)+s*60.);}
 else if(e<6.5){float f=fbm(vec2(q.x*4.-t*.22,q.y*14.+sin(q.x*5.)));c+=vec3(1.,.50,.30)*smoothstep(.45,.85,f)*smoothstep(.34,.06,q.y)*.13;}
 else if(e<7.5){float f=fbm(vec2(q.x*3.+sin(q.y*6.+t*.2)*.3,q.y*3.5-t*.10));c+=vec3(1.,.72,.45)*smoothstep(.48,.85,f)*smoothstep(.4,1.,q.y)*smoothstep(.36,.0,abs(q.x-.47))*.10;c*=.97+.03*sin(t*13.)*sin(t*7.);}
 else if(e<8.5){float x=.5+.30*sin(t*.55),b=exp(-pow((q.x-x+(q.y-.4)*.35)*7.,2.));c*=.86+.85*b*smoothstep(.65,.45,q.y);float s=h21(floor(q*240.));c+=vec3(1.,.85,.5)*step(.994,s)*pow(max(0.,sin(t*1.6+s*900.)),12.)*l*9.;}
 else if(e<9.5){float b=.92+.10*sin(t*.8);c*=b;c+=vec3(1.,.86,.66)*.05*smoothstep(.20,.0,abs(q.x-.44-.10*(q.y-.6)))*smoothstep(.3,1.,q.y)*(.7+.5*fbm(vec2(q.x*7.+t*.08,q.y*5.-t*.05)));}
 else if(e<10.5){float f=fbm(vec2(q.x*2.-t*.05,q.y*3.));c*=.86+.26*smoothstep(.3,.7,fbm(vec2(t*.09,2.)));c+=vec3(.20,.30,.50)*smoothstep(.45,.85,f)*smoothstep(.45,.12,q.y)*.18*(1.-d);c*=1.+.10*sin(t*11.+sin(t*6.))*step(q.y,.35)*step(c.b,c.r*.6);}
 else if(e<11.5){float f=fbm(q*7.+vec2(0.,-t*.55));float v=smoothstep(.10,.45,c.r-c.b);c*=1.+v*(f-.45)*1.5+.10*sin(t*17.)*sin(t*7.);for(int i=0;i<9;i++){float n=float(i),a=fract(t*(.11+.03*mod(n,4.))+n*.137);vec2 g=q-vec2(.5+(h11(n+1.)-.5)*(.25+.8*a),.45+.55*a*h11(n+7.)+.05*sin(t+n));c+=vec3(1.,.34,.07)*exp(-dot(g,g)*60000.)*(1.-a)*5.;}}
 else{float w=.5+.5*sin(t*.9);float a=atan(q.y-.765,abs(q.x-.558));c*=.94+.10*w;c+=vec3(1.,.86,.62)*(.24*w*w*w)*exp(-length(q-vec2(.558,.765))*7.);c+=vec3(1.,.86,.62)*.10*pow(max(0.,cos(a*7.-sin(t*.9)*2.)),18.)*exp(-length(q-vec2(.558,.765))*3.)*step(d,.6);}
 vec3 to=hsl(bg.w,.55,.5);c=mix(c,c*(.62+.95*to),.30);c=mix(c,(.06+l)*to*1.15,.05);
 vec3 tom=pow(mix(hsl(bg.w,.5,.10),hsl(bg.w,.45,.26),u.y),vec3(2.2));return mix(tom,c*1.36,bg.z);}`;function Co(i,t,e){let n=new Map,s=new un,r=new fi(new Uint8Array([90,90,90,255]),1,1);r.needsUpdate=!0;let o=(l,h)=>new Promise((c,f)=>s.load(l,d=>{d.colorSpace=He,d.generateMipmaps=h,d.minFilter=h?ke:Pe,d.anisotropy=4,c(d)},void 0,f));return{en:r,uni:()=>({bi:{value:r},bd:{value:r},bg:{value:new fe(4,1,0,0)},bp:{value:new ee},bo:{value:0}}),sett(l,h,c,f){if(l.bg.value.set(oc[h]||4,c?-1:1,0,f),l.bo.value=_u[h]||0,l.bi.value=l.bd.value=r,!oc[h])return;let d=n.get(h);d||(d={},d.p=Promise.all([o(i+h+(t?"":"-m")+".webp",!0),o(i+h+"-d.webp",!1)]).then(([x,_])=>{d.c=x,d.d=_}),n.set(h,d));let a=l.id=(l.id||0)+1,u=()=>{l.id===a&&(l.bi.value=d.c,l.bd.value=d.d,l.bg.value.z=1,e&&e())};d.c?u():d.p.then(u).catch(()=>{n.delete(h)})}}}function yu(i,t,e){let n=xu[i]||[.5,.42,.36],s=oc[i],r=1+.05*Math.sin(e*1.7)+.05*Math.sin(e*3.1+1)+(s===11?.16*Math.sin(e*17)*Math.sin(e*7):s===12?.12*Math.sin(e*.9):s===3?.05*Math.sin(e*9):0);return n.map(o=>o*r)}function Mu(i,t){let s=document.createElement("canvas");s.width=1200,s.height=1040;let r=s.getContext("2d"),o=(h,c,f,d,a)=>{r.beginPath(),r.roundRect?r.roundRect(h,c,f,d,a):r.rect(h,c,f,d),r.fill()};function l(h,c,f){let d=h.split(/\s+/),a=[""];for(let u of d){let x=a[a.length-1]?a[a.length-1]+" "+u:u;r.measureText(x).width<=c||!a[a.length-1]?a[a.length-1]=x:a.push(u)}if(f&&a.length>f){a.length=f;let u=a[f-1];for(;u&&r.measureText(u+" \u2026").width>c;)u=u.replace(/\s*\S+$/,"");a[f-1]=u+" \u2026"}return a}return{c:s,tom(){r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1200,1040)},tegn(h,c=330){r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1200,1040);let f=88,d=Math.min(1.6,Math.max(1,404/c));r.textBaseline="alphabetic",r.textAlign="left";let a=r.createLinearGradient(0,60,0,430);a.addColorStop(0,"rgba(6,2,6,.66)"),a.addColorStop(1,"rgba(6,2,6,0)"),r.fillStyle=a,r.fillRect(0,0,1200,430),a=r.createLinearGradient(0,470-80*(d-1),0,1040),a.addColorStop(0,"rgba(6,2,6,0)"),a.addColorStop(.36,"rgba(6,2,6,.72)"),a.addColorStop(1,"rgba(6,2,6,.92)"),r.fillStyle=a,r.fillRect(0,380,1200,660);let u=168,x;for(;u>72&&(r.font=`800 ${u}px ${i}`,x=l(h.t,1200-f*2),!(x.length<=(u>120?1:2)&&x.every(k=>r.measureText(k).width<=1200-f*2)));u-=4);x=x.slice(0,3);let _=132+u*.72;r.shadowColor="rgba(0,0,0,.65)",r.shadowBlur=22,r.shadowOffsetY=6,r.fillStyle="#fff6e6";for(let k of x)r.fillText(k,f-4,_,1200-f*2+8),_+=u;let g=40*Math.min(d,1.35);r.shadowBlur=10,r.font=`800 ${g}px ${t}`,r.fillStyle="#ffe2b4";let p=_-u+26+g;r.fillText(h.under,f,p),r.shadowColor="transparent",r.shadowBlur=0,r.shadowOffsetY=0;let E=41*d,R=33*Math.min(d,1.42),T=36*Math.min(d,1.42),A=(k,G)=>{r.font=`800 ${G}px ${t}`;let X=[[]],H=0;for(let ot of k){let q=r.measureText(ot).width+G*1.2;H+q>1200-f*2&&H&&(X.push([]),H=0),X[X.length-1].push([ot,q]),H+=q+14}return X},S=h.tall.length?A(h.tall,T):[],m=h.merker.length?A(h.merker,R):[],y=3,N,C=()=>N.length*E*1.3+m.length*(R*1.62+12)+S.length*(T*1.62+12)+30;for(;y>=0&&(r.font=`600 ${E}px ${t}`,N=h.d&&y?l(h.d,1200-f*2,y):[],!(C()<982-p-24));y--);let B=978-Math.max(0,N.length-1)*E*1.3;r.font=`600 ${E}px ${t}`,r.fillStyle="#fff4df",N.forEach((k,G)=>r.fillText(k,f,B+G*E*1.3));let U=N.length?B-E-R*.62-14:970,D=(k,G,X,H)=>{for(let ot=k.length-1;ot>=0;ot--){let q=f;r.font=`800 ${G}px ${t}`;for(let[ht,bt]of k[ot])r.fillStyle=X(ht),o(q,U-G*1.18,bt,G*1.62,16),r.fillStyle=H(ht),r.fillText(ht,q+G*.6,U),q+=bt+14;U-=G*1.62+12}};D(m,R,()=>"rgba(255,244,223,.92)",()=>"#5a2430"),U-=2,D(S,T,k=>/^IMDb/.test(k)?"#ffc93c":/^RT/.test(k)?"#d6381f":/^Meta/.test(k)?"#2f8a4a":"#fff4df",k=>/^RT|^Meta/.test(k)?"#ffffff":"#2a0510")}}}var Ds=(i,t,e)=>new W(i,t,e),Su={transparent:!0,depthWrite:!1,blending:Cn,blendSrc:Je,blendDst:Je},bu="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Eu(i){let{host:t,cv:e,base:n,niva:s="full",RM:r=!1,ev:o=()=>{}}=i,l=s==="lett",h=s==="full",c=new ni(e,s),f=new hn,d=new Fe(40,1,.1,40),a={on:!1,raf:0,t:0,sist:0,vaken:0,g:[0,0],mus:[0,0],b:0,l:0,s:0,f:0,mb:1,ml:1,ms:1,mf:0,ap:0,apM:0,apV:0,vind:0,x:0,xV:0,xM:0,rot:0,dra:0,draY:0,film:null,ny:null,kind:4,h:.1,lys:[1,1,1],reak:null,aktiv:-1,zoom:0,zM:0,fest:0,klar3:0,ld:0,rist:0,spol:0},u={klar:!1,ny:!0,start:ht,stop:bt,react:St,setHue(){},setActive:Tt,film:at,dra:Dt,slipp:Ht,leder:Xt,kast:Ct,st:a,M:c,steg:wt,tegn:Yt},x='"Shantell Sans",sans-serif',g=Mu(x,"Figtree,sans-serif"),p=new Rn(g.c);p.colorSpace=He,p.anisotropy=8,p.generateMipmaps=!0,p.minFilter=ke;let E=document.createElement("canvas");E.width=E.height=256;let R=E.getContext("2d"),T=new Rn(E);T.generateMipmaps=!1,T.minFilter=Pe;let A=V=>{R.fillStyle="#000",R.fillRect(0,0,256,256),R.fillStyle="#fff",R.textAlign="center",R.textBaseline="middle",R.font=`800 210px ${x}`,R.fillText(V,128,140),T.needsUpdate=!0},S=new un,m=(V,ft=!0)=>new Promise((w,Rt)=>S.load(n+V,Nt=>{Nt.colorSpace=He,Nt.generateMipmaps=ft,Nt.minFilter=ft?ke:Pe,Nt.anisotropy=4,w(Nt)},void 0,()=>Rt(new Error(V)))),y=h?"":"-m",N=V=>{let ft=atob(V),w=new Uint8Array(ft.length);for(let Rt=0;Rt<ft.length;Rt++)w[Rt]=ft.charCodeAt(Rt);return w.buffer},C=Co(i.bilder||"bilder/",s==="full",()=>q()),B,U,D,k,G,X,H,ot=[];u.lastet=(async()=>{let V=xt=>fetch(n+xt).then(Ft=>{if(!Ft.ok)throw Error(xt);return Ft.json()}),ft,w;[X,ft,...w]=await Promise.all([V("sal.json"),V("form.json"),...["t-base","t-lampe","t-sal","t-film","s-base","s-lampe","s-sal","s-film","maske","folk-film","folk-sal","folk-maske"].map(xt=>m(xt+y+".webp")),m("floyel.webp")]);let[Rt,Nt,F,P,nt,$,ct,b,v,L,Y,J,dt]=w;dt.wrapS=dt.wrapT=yi,await Promise.all([document.fonts?.load('800 40px "Shantell Sans"'),document.fonts?.load("800 40px Figtree"),document.fonts?.load("600 40px Figtree")]).catch(()=>{}),a.film&&g.tegn(a.film,330),p.needsUpdate=!0,A("3");let tt=new ae().set(...X.kam.m.flat()),Z=new ae().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1);H=new Fe(X.kam.vf,X.kam.as_,.1,40),H.matrixAutoUpdate=!1,H.matrix.multiplyMatrices(Z,tt),H.matrixWorld.copy(H.matrix),H.matrixWorldInverse.copy(H.matrix).invert(),H.updateProjectionMatrix();let j=new ae().multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),[vt,Pt,I,it,pt]=X.kam.lerret;u.mal={SW:vt,SH:Pt,SZ:I,SY:it,FY:pt};let lt={kb:{value:0},kl:{value:0},ks:{value:0},kf:{value:new Kt}},gt="uniform sampler2D b,l,s,f;uniform vec4 M;uniform float kb,kl,ks;uniform vec3 kf;vec3 d(vec3 c){return pow(c,vec3(2.4));}vec3 lys(vec2 u,float o){return d(texture2D(b,u,o).rgb)*M.x*kb+d(texture2D(l,u,o).rgb)*M.y*kl+d(texture2D(s,u,o).rgb)*M.z*ks+d(texture2D(f,u,o).rgb)*M.w*kf;}";B=u.U={...lt,b:{value:Rt},l:{value:Nt},s:{value:F},f:{value:P},M:{value:new fe(...X.tom)}};{let[xt,Ft]=X.dybde,oe=new Uint16Array(N(ft.dybde)),le=Math.tan(X.kam.vf*Math.PI/360),Qt=le*X.kam.as_,ue=new Float32Array((xt+1)*(Ft+1)*3),re=new Float32Array((xt+1)*(Ft+1)*2),_e=[],Se=Ds();for(let Ae=0;Ae<=Ft;Ae++)for(let dn=0;dn<=xt;dn++){let Sn=Ae*(xt+1)+dn,ii=oe[Sn]/4096;Se.set((dn/xt*2-1)*Qt*ii,(Ae/Ft*2-1)*le*ii,-ii).applyMatrix4(H.matrixWorld),ue.set([Se.x,Se.y,Se.z],Sn*3),re.set([dn/xt,Ae/Ft],Sn*2),dn<xt&&Ae<Ft&&_e.push(Sn,Sn+1,Sn+xt+2,Sn,Sn+xt+2,Sn+xt+1)}let Oe=new we;Oe.setAttribute("position",new xe(ue,3)),Oe.setAttribute("uv",new xe(re,2)),Oe.setIndex(_e);let De=new de(Oe,new pe({side:2,depthWrite:!1,uniforms:B,vertexShader:bu,fragmentShader:gt+"varying vec2 u;void main(){gl_FragColor=vec4(lys(u,-.3),1.);}"}));De.frustumCulled=!1,De.renderOrder=0,f.add(De)}U=u.FU={t:{value:0},tx:{value:p},m:{value:v},P:{value:j},...C.uni(),x:{value:0},r:{value:0},y:{value:0},k:{value:0},tk:{value:1},ld:{value:0},ln:{value:T},sp:{value:0},g:{value:0}},a.bilde&&C.sett(U,a.bilde,a.film&&a.film.speil,a.h);let yt=new de(new We(vt+.5,Pt+.5),new pe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:U,vertexShader:`varying vec2 u;varying vec4 q;uniform mat4 P;void main(){u=vec2(position.x/${vt.toFixed(3)}+.5,position.y/${Pt.toFixed(3)}+.5);vec4 w=modelMatrix*vec4(position,1.);q=P*w;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:Ro+`varying vec2 u;varying vec4 q;uniform sampler2D tx,m,ln;uniform float t,x,r,y,k,tk,ld,sp,g;
   void main(){float A=texture2D(m,q.xy/q.w*.5+.5,-.5).r;if(A<.02)discard;vec2 v=u;v+=vec2(sin(t*7.)*.0006,sin(t*11.3)*.0009+sp*sin(t*70.)*.012);   // bildet st\xE5r aldri helt stille i framviseren
    vec2 c=v-.5;float a=r;c=mat2(cos(a),sin(a),-sin(a),cos(a))*c;vec2 w=c+.5-vec2(x,y);vec3 o=vec3(.86,.83,.76)*.42*(.9+.1*vn(u*4.+t));vec2 e=step(vec2(0.),w)*step(w,vec2(1.));
    if(e.x*e.y>.5){float T=t;o=film(w,1.155,T);vec4 z=texture2D(tx,vec2(w.x,w.y),-.7);vec3 tc=pow(z.rgb,vec3(2.2));o=mix(o,tc*1.08,z.a*tk);}
    else{float kx=w.x<.5?-w.x:w.x-1.;float st=step(.0,kx)*step(kx,.075);if(w.y>=0.&&w.y<=1.&&kx>0.){vec2 h_=vec2((kx-.0375)/.017,(fract(w.y*13.)-.5)/.34);float hu=1.-smoothstep(.85,1.,max(abs(h_.x),abs(h_.y)));o=mix(o,vec3(.012,.010,.012)+vec3(1.,.95,.82)*.9*hu,st);}}
    if(ld>.001){vec2 p=(u-.5)*vec2(1.155,1.);float d=length(p),an=fract(.25-atan(p.y,p.x)/6.28318);vec3 g_=vec3(.55,.50,.42)*(.75+.25*fbm(u*3.));g_*=mix(1.,.62,step(an,fract(ld)));g_=mix(g_,vec3(.05),smoothstep(.004,.001,abs(d-.33))+smoothstep(.004,.001,abs(d-.29))+smoothstep(.0025,.0008,min(abs(p.x),abs(p.y)))*.7);g_=mix(g_,vec3(.03),texture2D(ln,p*1.55+.5).r*step(max(abs(p.x),abs(p.y)),.32));o=mix(o,g_,step(.001,ld));}
    float gn=h21(floor(u*vec2(560.,485.))+floor(t*24.)*3.7);o*=.93+.14*gn;float tr=floor(t*10.);float r1=h11(tr*1.31+.7),r2=h11(tr*2.17+3.1);float ri=step(.72,r2)*smoothstep(.0016,.0004,abs(u.x-r1))*step(.35,fract(u.y*.6+r2*7.));o+=ri*.09;vec2 fl=u-vec2(h11(tr*3.3),h11(tr*4.7));o*=1.-.75*smoothstep(.006,.003,length(fl*vec2(1.155,1.)*(1.+.6*vn(u*200.))))*step(.45,h11(tr*5.9));
    vec2 z=u-.5;o*=1.08-.55*dot(z,z);o=o*k*1.18+vec3(.010,.009,.011);gl_FragColor=vec4(o,A);}`}));yt.position.set(0,I,-(it-.03)),yt.renderOrder=1,f.add(yt),D=u.TU={...lt,P:{value:j},m:{value:v},fv:{value:dt},ap:{value:0},v:{value:0},t:{value:0},vi:{value:0}};for(let xt of[-1,1]){let Ft=l?160:300,oe=22,le=new We(1,1,Ft,oe),Qt=new de(le,new pe({transparent:!0,side:2,depthTest:!1,depthWrite:!1,uniforms:{...D,sd:{value:xt}},vertexShader:`uniform float ap,v,t,sd,vi;uniform mat4 P;varying vec2 u;varying vec3 n;varying vec4 q;varying float fo;
    const float W=${(vt/2+.1).toFixed(3)},HH=${(Pt+.3).toFixed(3)};
    vec3 pt(vec2 a){float w=W*1.03*(1.-ap*.925);float sam=.052+.070*ap;float ph=a.x*75.4+.7*sin(a.y*2.6+a.x*9.)+1.1*sin(a.x*21.);float ned=1.-a.y;float x=W-a.x*w;x-=v*ned*ned*.16*a.x;x+=.010*sin(ph*.5+ned*3.);float z=sam*sin(ph)*(.55+.45*ned)+.35*sam*sin(ph*2.+1.3)*ned;z+=(.012+.10*vi)*sin(a.x*11.+t*1.5-ned*2.5)*ned+.5*vi*.10*sin(a.x*25.-t*9.+ned*4.)*ned;return vec3(sd*x,${(I-Pt/2-.12).toFixed(3)}+HH*a.y+.02*sin(ph)*(1.-smoothstep(0.,.1,a.y)),${(-(pt+.06)).toFixed(3)}+z);}
    void main(){vec2 a=vec2(uv.x,uv.y);u=a;vec3 p=pt(a),dx=pt(a+vec2(.0016,0.))-p,dy=pt(a+vec2(0.,.01))-p;n=normalize(cross(dx,dy))*sd*-1.;float sam=.052+.070*ap;fo=(p.z+${(pt+.06).toFixed(3)})/(sam*1.35);q=P*vec4(p,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Un+`uniform sampler2D fv,m;uniform float kb,kl,ks,ap;uniform vec3 kf;varying vec2 u;varying vec3 n;varying vec4 q;varying float fo;
    void main(){float A=texture2D(m,q.xy/q.w*.5+.5,-.5).r;if(A<.02)discard;vec3 N=normalize(n);if(N.z<0.)N=-N;vec3 t=pow(texture2D(fv,u*vec2(3.4,3.)).rgb,vec3(2.2));vec3 al=vec3(.30,.0085,.0145)*(.62+1.2*t.r);float ao=mix(.035,1.,pow(smoothstep(-1.1,.85,fo),1.35));
     float ned=1.-u.y;vec3 varm=vec3(1.,.66,.36);float fot=exp(-u.y*3.6)*1.35+.24+.40*exp(-ned*4.);vec3 Lf=normalize(vec3(.15*sign(q.x),-.55,1.));float df=max(0.,dot(N,Lf)*.75+.25);float sid=max(0.,dot(N,normalize(vec3(-.75,.2,.55))))+max(0.,dot(N,normalize(vec3(.75,.2,.55))));
     float gl=pow(1.-abs(N.z),2.2);vec3 c=al*(varm*ks*fot*df*1.75+varm*kl*.55*sid+vec3(.55,.65,1.)*kb*.40*(.3+.7*N.z))*ao;c+=vec3(1.,.20,.17)*gl*ao*(varm*ks*fot*.070+varm*kl*.05+vec3(.4,.5,1.)*kb*.020);
     float kant=smoothstep(.955,.972,u.x)*(1.-smoothstep(.990,.996,u.x));float bunn=smoothstep(.062,.056,u.y)*smoothstep(.012,.018,u.y)*(.55+.45*sin(u.x*900.));float go=max(kant*.9,bunn);vec3 gu=vec3(.80,.47,.15)*(varm*ks*fot*(.35+.8*df)+varm*kl*.35*sid+vec3(.5,.6,1.)*kb*.12)*(.6+.6*t.r)*ao;c=mix(c,gu,go);c+=al*kf*.55*smoothstep(.80,1.,u.x)*ap*gl;gl_FragColor=vec4(c,A);}`}));Qt.frustumCulled=!1,Qt.renderOrder=2,f.add(Qt)}if(G=u.BU={t:{value:0},c:{value:new Kt},k:{value:0},iv:{value:new ae},ip:{value:new ae},cp:{value:Ds(0,0,0)}},!l){let xt=h?9:5,Ft=new de(new We(2,2),new pe({...Su,depthTest:!1,uniforms:G,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Un+`varying vec2 u;uniform float t,k;uniform vec3 c,cp;uniform mat4 iv,ip;void main(){if(k<.004)discard;vec4 r=iv*vec4((ip*vec4(u,1.,1.)).xyz,0.);vec3 d=normalize(r.xyz);const vec3 O=vec3(0.,5.15,3.4);float s=0.,j=h21(gl_FragCoord.xy+fract(t)*17.);for(int i=0;i<${xt};i++){float a=(float(i)+j)/${xt}.;float D=mix(1.2,11.8,a);vec3 p=cp+d*D;float q=(O.z-p.z)/(O.z+${it.toFixed(2)});if(q<=.02||q>=1.)continue;vec2 m=(p.xy-mix(O.xy,vec2(0.,${I.toFixed(2)}),q))/(q*vec2(${(vt/2).toFixed(2)},${(Pt/2).toFixed(2)}));float f=smoothstep(1.,.72,abs(m.x))*smoothstep(1.,.72,abs(m.y));float st=.55+.75*vn(m*vec2(3.2,2.4)+vec2(t*.21,0.));float ro=.45+.95*fbm(p.xy*1.5+vec2(t*.05,p.z*.9-t*.06));s+=f*st*ro/(.16+q*q*2.4);}gl_FragColor=vec4(c*s/${xt}.*k,1.);}`}));Ft.frustumCulled=!1,Ft.renderOrder=6,f.add(Ft)}{let xt=N(ft.stoler),Ft=new Uint32Array(xt,0,2),oe=new Float32Array(xt,8,6),le=new Uint16Array(xt,32,Ft[0]*3),Qt=new Float32Array(Ft[0]*3);for(let Se=0;Se<le.length;Se++)Qt[Se]=oe[Se%3]+le[Se]/65535*oe[3+Se%3];let ue=new we;ue.setAttribute("position",new xe(Qt,3)),ue.setIndex(new xe(new Uint16Array(xt,32+Ft[0]*6,Ft[1]),1));let re=X.kutt,_e=new de(ue,new pe({transparent:!0,uniforms:{...B,b:{value:nt},l:{value:$},s:{value:ct},f:{value:b},M:{value:new fe(...X.stol)},m:{value:v},P:{value:j}},vertexShader:"varying vec4 q;uniform mat4 P;void main(){q=P*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:gt+`uniform sampler2D m;varying vec4 q;void main(){vec2 u=q.xy/q.w*.5+.5;float A=texture2D(m,u,-.5).g;if(A<.12)discard;gl_FragColor=vec4(lys(vec2(u.x,u.y/${re.toFixed(4)}),-.4),A);}`}));_e.frustumCulled=!1,_e.renderOrder=3,f.add(_e)}k={...lt,ff:{value:L},fs:{value:Y},fm:{value:J}};let[kt,mt]=[1.12,.838],Et=new We(mt,kt),st=5,et=()=>(st=st*16807%2147483647)/2147483647,Mt=new Map;X.kam.stoler.forEach(([xt,Ft],oe)=>{let le=X.kam.rad.findIndex(De=>Math.abs(De-Ft)<.01),Qt=-1,ue;if(le===1&&Math.abs(Math.abs(xt)-.31)<.02)Qt=xt<0?0:1,ue=Qt;else{if(le===0&&Math.abs(xt)<.1||et()<(le===0?.3:.27))return;let De=0;do ue=Math.floor(et()*6);while(De++<9&&(Mt.get(le+":"+(Math.round(xt/.62)-1))===ue||Mt.get("f"+ue)===le*10+Math.round(xt)))}Mt.set(le+":"+Math.round(xt/.62),ue);let re={typ:{value:ue},a:{value:0},b:{value:0},m:{value:0},lj:{value:[.8,.92,1.05,1.2][le]},va:{value:.86+.28*et()},hi:{value:0},fl:{value:Qt<0&&et()<.5?1:0}},_e=new pe({transparent:!0,depthWrite:!1,uniforms:{...k,...re},vertexShader:bu,fragmentShader:`varying vec2 u;uniform sampler2D ff,fs,fm;uniform float typ,a,b,m,lj,va,hi,fl,kb,kl,ks;uniform vec3 kf;vec3 d(vec3 c){return pow(c,vec3(2.4));}vec2 at(float p){vec2 q=vec2(fl>.5?1.-u.x:u.x,u.y);return vec2((typ+clamp(q.x,.006,.994))/6.,1.-(p+1.-clamp(q.y,.004,.996))/3.);}
     void main(){vec2 p=at(a),q=at(b);float A=mix(texture2D(fm,p,-.4).r,texture2D(fm,q,-.4).r,m);if(A<.03)discard;vec3 F=mix(d(texture2D(ff,p,-.4).rgb),d(texture2D(ff,q,-.4).rgb),m)*${X.folk[0].toFixed(4)},T=mix(d(texture2D(fs,p,-.4).rgb),d(texture2D(fs,q,-.4).rgb),m)*${X.folk[1].toFixed(4)};vec3 c=F*kf*2.1*lj+T*va*(vec3(1.,.80,.60)*(ks*1.35+kl*.42)+vec3(.62,.74,1.)*kb*.50+kf*.10+vec3(1.,.72,.34)*hi*1.5);gl_FragColor=vec4(c,A);}`}),Se=new de(Et,_e),Oe=-(Ft+.13);Se.position.set(xt+(et()-.5)*.03,1.135,Oe),Se.rotation.x=-.2,Se.renderOrder=4+(-Oe<0?0:(5-Ft)*.1),f.add(Se),ot.push({q:Se,u:re,x:Se.position.x,y0:1.135+(Qt<0?(et()-.6)*.05:-.005),z:Oe,rad:le,par:Qt,ph:et()*6.28,tj:.22+.62*et(),de:et()*.22,po:0,by:0,v:0,mk:.92+.16*et()})}),ot.sort((xt,Ft)=>xt.z-Ft.z).forEach((xt,Ft)=>xt.q.renderOrder=4+Ft*.01);{let xt=N(ft.pop),Ft=new Uint32Array(xt,0,1)[0],oe=4,le=[];for(let ue=0;ue<Ft;ue++){let re=new Uint32Array(xt,oe,2);oe+=8;let _e=new we,Se=new Float32Array(xt,oe,re[0]*3);oe+=re[0]*12;let Oe=new Float32Array(xt,oe,re[0]*3);oe+=re[0]*12;let De=new Uint32Array(xt,oe,re[1]);oe+=re[1]*4,_e.setAttribute("position",new xe(Se,3)),_e.setAttribute("normal",new xe(Oe,3)),_e.setIndex(new xe(De,1)),le.push(_e)}let Qt=h?20:l?6:12;u.pm=new pe({uniforms:{...lt},vertexShader:"varying vec3 n;void main(){mat4 m=modelMatrix*instanceMatrix;n=normalize(mat3(m)*normal);gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);}",fragmentShader:"varying vec3 n;uniform float kb,ks,kl;uniform vec3 kf;void main(){vec3 N=normalize(n);float b=max(0.,-N.z);vec3 a=mix(vec3(.80,.50,.16),vec3(.92,.80,.56),smoothstep(-.6,.5,N.y));gl_FragColor=vec4(a*(kf*(.30+1.5*b*b+.4*max(0.,N.y))+vec3(1.,.75,.5)*(ks*.5+kl*.25)*(.4+.6*max(0.,N.y))+vec3(.5,.6,1.)*kb*.12),1.);}"}),u.pk=le.map(ue=>{let re=new Mi(ue,u.pm,Qt);return re.frustumCulled=!1,re.count=0,re.renderOrder=5,f.add(re),re}),u.P=[],u.pn=Qt*Ft}if(!l){let xt=h?170:70,Ft=new Float32Array(xt*4);for(let Qt=0;Qt<xt*4;Qt++)Ft[Qt]=Nn(Qt,7);let oe=new we;oe.setAttribute("position",new xe(new Float32Array(xt*3),3)),oe.setAttribute("r",new xe(Ft,4));let le=u.stv=new An(oe,new pe({...Su,depthTest:!1,uniforms:{t:G.t,c:G.c,k:G.k,px:{value:900}},vertexShader:`uniform float t,px;attribute vec4 r;varying float a;void main(){float q=mix(.22,.93,r.z);vec2 m=vec2(fract(r.x+t*.006*(r.w-.5))*2.-1.,fract(r.y+t*.009*(r.x-.7))*2.-1.);vec3 p=vec3(mix(vec2(0.,5.15),vec2(0.,${I.toFixed(2)}),q)+m*q*vec2(${(vt/2).toFixed(2)},${(Pt/2).toFixed(2)}),mix(3.4,${(-it).toFixed(2)},q));p.xy+=vec2(sin(t*.4+r.w*40.),cos(t*.3+r.x*30.))*.05;vec4 w=modelViewMatrix*vec4(p,1.);a=(.3+.7*r.w)*(.5+.5*sin(t*(.7+r.x)+r.w*60.))*smoothstep(1.,.85,abs(m.x))*step(.8,-w.z);gl_PointSize=min(px*.012,px*(.0045+.006*r.w*r.w)/-w.z);gl_Position=projectionMatrix*w;}`,fragmentShader:"varying float a;uniform vec3 c;uniform float k;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*a*k*3.*smoothstep(1.,.15,r),1.);}"}));le.frustumCulled=!1,le.renderOrder=7,f.add(le)}return Vt(),u.klar=!0,c.r.compile(f,d),(r||i.utenIntro)&&Object.assign(a,{b:1,l:1,s:1}),q(),a.on&&!a.raf&&(a.raf=requestAnimationFrame(ut)),a.film&&!a.lederVent&&zt(),u})();function q(){a.vaken=performance.now()+(r?1500:3e4),u.klar&&a.on&&!a.raf&&(a.sist=performance.now(),a.raf=requestAnimationFrame(ut))}function ht(){a.on||(a.on=!0,q())}function bt(){a.on=!1,o("prosjektor",!1),a.pr=!1}function Ct(){a.on=!1,cancelAnimationFrame(a.raf),c.kast()}let zt=()=>{a.apM=1,o("teppe",!0)};function at(V){if(q(),!V){a.visNaar=!1,a.film&&(a.film=null),a.apM&&(a.apM=0,o("teppe",!1));return}let ft=!a.film||a.film.t!==V.t;a.film=V,a.bilde=V.bilde,a.h=(V.hue||0)%360/360,U&&C.sett(U,V.bilde,V.speil,a.h),a.t0=Math.random()*40,g.tegn(V,a.kw=u.boks?u.boks.w:330),p.needsUpdate=!0,ft&&(a.rot=0,a.dra=0,a.draY=0,a.inn?(a.x=a.inn,a.xV=0,a.spol=.5,o("strimmel"),a.inn=0):a.x=0,a.xM=0,a.yM=0,a.y=0,a.ut=0,!a.lederVent&&!a.apM&&(a.ap>.03?a.visNaar=!0:zt()))}function St(V){q(),a.reak={k:V,t:0},a.dra=0;let ft=V==="yes"?1.28:V==="no"?-1.28:0;a.ut=1,V==="seen"?(a.yM=1.3,a.inn=1.28,a.vind=.7):(a.xM=ft,a.inn=-ft),V==="yes"?(a.fest=1,At(u.pn?Math.round(u.pn*.6):0),o("jubel")):V==="no"?(a.apM=0,a.rist=.4,o("bu"),o("teppe",!1)):o("sett")}function Dt(V,ft){if(q(),!a.w)return;let w=u.boks?u.boks.w:a.w*.8;a.drar=!0,a.dra=jt(V/90,-1.4,1.4),a.x=V/w,a.xM=a.x,a.xV=0,a.y=-ft/w*.9,a.yM=a.y,a.draY=jt(-ft/100,0,1),a.rot=-V/w*.16;let Rt=Math.abs(a.dra)>=1?Math.sign(a.dra):a.draY>=1&&Math.abs(V)<60?2:0;Rt!==a.te&&(a.te=Rt,Rt&&o("terskel",Rt))}function Ht(){a.drar=!1,a.dra=0,a.draY=0,a.te=0,a.ut||(a.xM=0,a.yM=0),q()}function Tt(V,ft){a.aktiv=V,a.navn=ft,$t(),q()}function Xt(V){if(r||a.lederGaar)return;a.lederGaar=!0,a.lederVent=!0;let ft=()=>{a.ldT=0,a.ldN=0,A("3"),a.apM=1,o("teppe",!0),o("leder",3)};u.lastet.then(()=>{a.film?ft():a.lederVent=!1}).catch(()=>{})}function At(V){if(!V||r||!u.P)return;let ft=ot.filter(w=>w.rad<3&&Math.abs(w.x)<1.9);for(let w=0;w<Math.min(V,u.pn-u.P.length);w++){let Rt=ft[Math.floor(Math.random()*ft.length)];if(!Rt)return;u.P.push({k:u.P.length%u.pk.length,x:Rt.x+(Math.random()-.5)*.3,y:1.35,z:Rt.z-.1,vx:(Math.random()-.5)*1.3,vy:2.5+Math.random()*1.9,vz:-.5+(Math.random()-.5)*1.2,r:[Math.random()*6,Math.random()*6,0],w:[(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*9],s:1.5+Math.random()*.7,t:-Math.random()*.35})}}function _t(V){if(!u.P||!u.P.length)return!1;let ft=u.pk.map(()=>0),w=new ae,Rt=new nn,Nt=new xn;return u.P=u.P.filter(F=>{if(F.t+=V,F.t<0)return!0;F.st||(F.st=1,o("popp",Math.floor(F.t*997)+F.k*77,jt(F.x*.5,-1,1))),F.vy-=5.6*V,F.x+=F.vx*V,F.y+=F.vy*V,F.z+=F.vz*V;for(let nt=0;nt<3;nt++)F.r[nt]+=F.w[nt]*V;if(F.y<.7)return o("dett",.5,jt(F.x*.5,-1,1)),!1;Nt.set(...F.r),Rt.setFromEuler(Nt);let P=F.s*Math.min(1,F.t*12);return w.compose(Ds(F.x,F.y,F.z),Rt,Ds(P,P,P)),u.pk[F.k].setMatrixAt(ft[F.k]++,w),!0}),u.pk.forEach((F,P)=>{F.count=ft[P],F.instanceMatrix.needsUpdate=!0}),!0}let Bt=()=>{let V=a.as||.72,ft=2*Math.atan(6.32/2/12.2/V)*180/Math.PI;return a.tett=jt((470-(a.hh||600))/110,0,1)*jt((V-.8)/.15,0,1),Dn(Math.max(39.2,Math.min(42.5,ft)),Math.max(26.5,Math.min(40,ft)),a.tett)};function Gt(V){let ft=1-Math.exp(-V*4),w=jt(a.mus[0]+In[0],-1,1),Rt=jt(a.mus[1]+In[1],-1,1),Nt=Math.abs(w-a.g[0])+Math.abs(Rt-a.g[1]);a.g[0]+=(w-a.g[0])*ft,a.g[1]+=(Rt-a.g[1])*ft,a.zoom+=((a.apM&&!a.drar?1:0)-a.zoom)*(1-Math.exp(-V*.9));let F=a.rist*a.rist,P=r?0:1;d.position.set(a.g[0]*.13+P*Math.sin(a.t*.27)*.012+Math.sin(a.t*57)*F*.02,2.55-a.g[1]*.05+P*Math.sin(a.t*.21+2)*.008+Math.sin(a.t*71)*F*.03,3.2);let nt=4.6*Math.PI/180,$=Math.min(Bt(),2*Math.atan(.515/(a.as||.72))*180/Math.PI);return d.lookAt(d.position.x*.12,Math.max(2.55-Math.tan(nt)*12.2+a.tett*1.75*jt((40-$)/13,0,1),(a.as||.72)>1.36&&a.tett<.5?5.8-12.2*Math.tan($*Math.PI/360):-9),3.2-12.2),d.fov=$*(1-.018*a.zoom),d.aspect=a.as,d.updateProjectionMatrix(),d.updateMatrixWorld(),Nt>.02||Math.abs((a.apM?1:0)-a.zoom)>.05}function Vt(){let V=t.clientWidth,ft=t.clientHeight;!V||!ft||(a.as=V/ft,c.str(V,ft),a.w=V,a.h=ft,a.hh=ft,X&&me())}function me(){let V=a.g.slice(),ft=a.zoom,w=a.t;a.g=[0,0],a.zoom=.5,Gt(0);let{SW:Rt,SH:Nt,SZ:F,SY:P}=u.mal,nt=(b,v,L)=>{let Y=Ds(b,v,L).project(d);return[(Y.x+1)/2*a.w,(1-Y.y)/2*a.hh]},$=nt(-Rt/2,F+Nt/2,-P),ct=nt(Rt/2,F-Nt/2,-P);u.boks={x:$[0],y:$[1],w:ct[0]-$[0],h:ct[1]-$[1]},a.g=V,a.zoom=ft,a.film&&Math.abs((a.kw||330)-u.boks.w)>12&&(g.tegn(a.film,a.kw=u.boks.w),p.needsUpdate=!0),i.plass&&i.plass(u.boks),$t(nt)}function $t(V){if(!X||!a.w)return;V=V||((w,Rt,Nt)=>{let F=Ds(w,Rt,Nt).project(d);return[(F.x+1)/2*a.w,(1-F.y)/2*a.hh]});let ft=[0,1].map(w=>{let Rt=ot.find(Nt=>Nt.par===w);return Rt?V(Rt.x,Rt.y0+.32,Rt.z):null});i.tagg&&i.tagg(ft,a.aktiv,a.navn)}function wt(V){a.t+=V;let ft=!!a.drar,w=(v,L,Y)=>v+(L-v)*(1-Math.exp(-V*Y));{let v=jt(a.apM-(a.drar&&a.dra<0?-a.dra*.3:0)+(a.drar&&a.dra>0?.06*a.dra:0)+(a.fest>.6?.06:0),0,1.07),L=a.apM?30:120,Y=(v-a.ap)*L-a.apV*(a.apM?8.8:17);a.apV+=Y*V,a.ap=jt(a.ap+a.apV*V,0,1.09),a.ap<=0&&a.apV<0&&(a.apV<-1.2&&(a.rist=Math.max(a.rist,.35),a.vind=Math.max(a.vind,.6)),a.apV=0),(Math.abs(v-a.ap)>.002||Math.abs(a.apV)>.01)&&(ft=!0)}if(a.visNaar&&a.ap<.03&&(a.visNaar=!1,a.film&&zt()),a.vind=w(a.vind,0,1.6),a.rist=Math.max(0,a.rist-V*1.8),a.lederGaar&&a.ldT!==void 0){a.ldT+=V,ft=!0;let v=Math.floor(a.ldT/.46);v!==a.ldN&&v<3&&(a.ldN=v,A(String(3-v)),o("leder",3-v)),U.ld.value=v<3?Math.max(.002,a.ldT/.46%1):0,v>=3&&(a.lederGaar=!1,a.lederVent=!1,a.ldT=void 0,a.spol=.4,o("strimmel"))}if(!a.drar){let v=a.ut?70:120,L=a.ut?9:17;a.xV+=((a.xM-a.x)*v-a.xV*L)*V,a.x+=a.xV*V,a.y=w(a.y||0,a.yM||0,a.ut?9:13),a.rot=w(a.rot,0,10),(Math.abs(a.xM-a.x)>.002||Math.abs((a.yM||0)-a.y)>.002)&&(ft=!0)}a.spol=w(a.spol,0,7);let Rt=Ln(.12,.8,a.ap);a.mb=1,a.ml=Dn(1,.46,Rt),a.ms=Dn(1,.115,Rt)+a.fest*.55+(a.drar&&a.dra>0?.22*a.dra:0),a.b=w(a.b,a.mb,2.5),a.l=w(a.l,a.ml*(a.drar&&a.dra<0?1+a.dra*.45:1),3.2),a.s=w(a.s,a.ms,a.fest>.5?9:3.2),a.fest=Math.max(0,a.fest-V/1.5);let Nt=a.film?1:0,F=U&&U.ld.value>0?1:0;a.f=w(a.f,Nt||F?1:.12,8);let P=F?[.62,.56,.46]:yu(a.bilde,a.h,a.t+(a.t0||0)),nt=Math.max(0,1-Math.abs(a.x)*.95-Math.abs(a.y||0)*.7);for(let v=0;v<3;v++)a.lys[v]=w(a.lys[v],Dn([.5,.48,.42][v],P[v],nt),13);let $=1+(r?0:.025*Math.sin(a.t*47)+.02*Math.sin(a.t*31)),ct=a.reak;ct&&(ct.t+=V,ct.t>1.9&&(a.reak=null),ft=!0);for(let v of ot){let L=0,Y=0,J=0,dt=0,tt=ct?ct.t-v.de:-1;if(a.aktiv>=0&&v.par>=0?v.u.hi.value=w(v.u.hi.value,v.par===a.aktiv?.9:0,6):v.par>=0&&(v.u.hi.value=w(v.u.hi.value,.1,4)),ct&&tt>0&&tt<1.55){let j=1-tt/1.55;ct.k==="yes"?(L=1,Y=Math.abs(Math.sin(tt*7.6+v.ph))*.085*j,J=Math.sin(tt*11+v.ph)*.05*j):ct.k==="no"?(L=2,dt=Math.sin(tt*15+v.ph)*.014*j,J=Math.sin(tt*15+v.ph)*.03*j):(Y=-.018*Math.abs(Math.sin(tt*8)),J=Math.sin(tt*6+v.ph)*.015)}else a.drar&&(a.dra>v.tj?L=1:-a.dra>v.tj&&(L=2),Y=L===1?Math.sin(a.t*9+v.ph)*.012:0,J=-a.dra*.03);r||(Y+=Math.sin(a.t*1.15+v.ph)*.0028,dt+=Math.sin(a.t*.23+v.ph*3)*.006,J+=Math.sin(a.t*.31+v.ph)*.008);let Z=v.u;L!==v.po&&(Z.a.value=Z.m.value>.5?Z.b.value:Z.a.value,Z.b.value=L,Z.m.value=0,v.po=L,v.v+=L===1?.55:-.25),(Z.m.value<1||Z.b.value!==Z.a.value)&&(Z.m.value=Math.min(1,Z.m.value+V*9),Z.m.value>=1&&(Z.a.value=Z.b.value)),v.v+=(-v.by*160-v.v*13)*V,v.by+=v.v*V,v.q.position.set(v.x+dt,v.y0+Y+v.by,v.z),v.q.rotation.z=J,v.q.scale.set(v.mk*(1-v.by*.4),v.mk*(1+v.by*.5),1)}_t(V)&&(ft=!0),Gt(V)&&(ft=!0);let b=Nt&&a.ap>.3;if(b!==a.pr&&(a.pr=b,o("prosjektor",b)),B){B.kb.value=a.b*.62,B.kl.value=a.l,B.ks.value=a.s;let v=a.f*Rt*$;B.kf.value.setRGB(a.lys[0]*v,a.lys[1]*v,a.lys[2]*v),U.t.value=a.t+(a.t0||0),U.bp.value.set(jt(-a.x*1.2-In[0]*1.3,-1.6,1.6),In[1]*1.2),U.x.value=a.x,U.y.value=a.y||0,U.r.value=a.rot,U.k.value=a.f*$,U.tk.value=a.film?1:0,U.sp.value=a.spol,D.ap.value=a.ap,D.v.value=jt(a.apV,-2.5,2.5),D.t.value=a.t,D.vi.value=a.vind,G.t.value=a.t,G.c.value.setRGB(...a.lys),G.k.value=Rt*a.f*.16*$,G.iv.value.copy(d.matrixWorld),G.ip.value.copy(d.projectionMatrixInverse),G.cp.value.copy(d.position),u.stv&&(u.stv.material.uniforms.px.value=c.px*1.35)}return ft}function Yt(){c.U.gl.value=.055,c.U.vi.value=.46,c.U.ek.value=1.06,c.U.tid.value=a.t%100,c.tegn(f,d)}let ce=0,z=0;function ut(V){if(a.raf=0,!a.on||!u.klar)return;if(!a.akt&&V-a.sist<(l?64:39)){a.raf=requestAnimationFrame(ut);return}let ft=V-a.sist,w=Math.min(.05,ft/1e3);a.sist=V;let Rt=Math.max(.001,w);for(;Rt>0;)a.akt=wt(Math.min(.02,Rt)),Rt-=.02;Yt(),a.akt&&ft<200&&(ce+=ft,++z>=45&&(ce/z>30&&(c.kutt||1)>.3&&(c.kutt=(c.kutt||1)*.7,Vt()),ce=z=0)),!(V>a.vaken&&!a.akt)&&(a.raf=requestAnimationFrame(ut))}return addEventListener("pointermove",V=>{if(!a.on||!u.klar||V.pointerType!=="mouse")return;let ft=e.getBoundingClientRect();a.mus=[jt((V.clientX-ft.left-ft.width/2)/innerWidth*1.6,-1,1),jt((V.clientY-ft.top-ft.height/2)/innerHeight*1.3,-1,1)],q()},{passive:!0}),t.addEventListener("pointerdown",q,{passive:!0}),new ResizeObserver(()=>{(t.clientWidth!==a.w||t.clientHeight!==a.hh)&&(Vt(),q())}).observe(t),e.addEventListener("webglcontextlost",V=>{V.preventDefault(),bt(),i.tapt&&i.tapt()}),u}var pr=new W;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;pr.copy(t),pr[n]=0,pr.normalize();let c=.5*o/(o+l),f=1-pr.angleTo(i)/h;return Math.sign(pr[e])===1?f*c:l/(o+l)+c+c*(1-f)}var Po=class i extends bi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let h=new W,c=new W,f=new W(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,a=this.attributes.normal.array,u=this.attributes.uv.array,x=d.length/6,_=new W,g=.5/o;for(let p=0,E=0;p<d.length;p+=3,E+=2)switch(h.fromArray(d,p),c.copy(h),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=f.x*Math.sign(h.x)+c.x*r,d[p+1]=f.y*Math.sign(h.y)+c.y*r,d[p+2]=f.z*Math.sign(h.z)+c.z*r,a[p+0]=c.x,a[p+1]=c.y,a[p+2]=c.z,Math.floor(p/x)){case 0:_.set(1,0,0),u[E+0]=Fn(_,c,"z","y",r,n),u[E+1]=1-Fn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[E+0]=1-Fn(_,c,"z","y",r,n),u[E+1]=1-Fn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[E+0]=1-Fn(_,c,"x","z",r,t),u[E+1]=Fn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[E+0]=1-Fn(_,c,"x","z",r,t),u[E+1]=1-Fn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[E+0]=1-Fn(_,c,"x","y",r,t),u[E+1]=1-Fn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[E+0]=Fn(_,c,"x","y",r,t),u[E+1]=1-Fn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Gn=.004166666666666667,Ns=.8,mr=.2,mg=46,vr=1.5,gg=.42,lc=()=>({p:[0,0,1],v:[0,0,0],w:[0,0,0],q:[0,0,0,1],ro:0,skeiv:0,hvile:!1,k:0}),Tu=(i,t=lc())=>{for(let e=0;e<3;e++)t.p[e]=i.p[e],t.v[e]=i.v[e],t.w[e]=i.w[e];for(let e=0;e<4;e++)t.q[e]=i.q[e];return t.ro=i.ro,t.skeiv=i.skeiv,t.hvile=i.hvile,t.k=i.k,t};function xr(i,t,e,n,s){let[r,o,l,h]=i,c=s*.5,f=r+c*(t*h+e*l-n*o),d=o+c*(e*h+n*r-t*l),a=l+c*(n*h+t*o-e*r),u=h-c*(t*r+e*o+n*l),x=1/Math.hypot(f,d,a,u);i[0]=f*x,i[1]=d*x,i[2]=a*x,i[3]=u*x}function _r(i){let[t,e,n,s]=i,r=2*(t*n-s*e),o=2*(e*n+s*t),l=1-2*(t*t+e*e),h=Math.abs(r),c=Math.abs(o),f=Math.abs(l);return f>=h&&f>=c?[l>0?1:6,f]:h>=c?[r>0?2:5,h]:[o>0?3:4,c]}var gr=Array.from({length:48},()=>({n:[0,0,0],a:[0,0,0],k:0,k1:0,m:0,j:0,jx:0,jy:0,jz:0,gulv:0}));function cc(i,t,e){let{p:n,v:s,w:r,q:o}=i;s[2]-=mg*Gn;let l=1-Gn*.12,h=1-Gn*.45;for(let S=0;S<3;S++)s[S]*=l,r[S]*=h,n[S]+=s[S]*Gn;xr(o,r[0],r[1],r[2],Gn);let[c,f,d,a]=o,u=[1-2*(f*f+d*d),2*(c*f-a*d),2*(c*d+a*f),2*(c*f+a*d),1-2*(c*c+d*d),2*(f*d-a*c),2*(c*d-a*f),2*(f*d+a*c),1-2*(c*c+f*f)],x=0,_=!1,g=0,p=null,E=t.A-t.R,R=t.B-t.R;for(let S=0;S<8;S++){let m=S&1?Ns:-Ns,y=S&2?Ns:-Ns,N=S&4?Ns:-Ns,C=u[0]*m+u[1]*y+u[2]*N,B=u[3]*m+u[4]*y+u[5]*N,U=u[6]*m+u[7]*y+u[8]*N,D=n[0]+C,k=n[1]+B,G=n[2]+U,X=mr-G;if(X>0){let zt=gr[x++];zt.n[0]=0,zt.n[1]=0,zt.n[2]=1,zt.a[0]=C,zt.a[1]=B,zt.a[2]=U-mr,zt.gulv=1,_=!0,X>g&&(g=X,p=zt.n)}let H=Math.abs(D)-E,ot=Math.abs(k)-R,q=Math.max(H,0),ht=Math.max(ot,0),bt=Math.hypot(q,ht),Ct=bt+Math.min(Math.max(H,ot),0)-t.R+mr;if(Ct>0&&x<48){let zt=gr[x++],at=0,St=0;bt>1e-6?(at=q/bt*Math.sign(D),St=ht/bt*Math.sign(k)):H>ot?at=Math.sign(D):St=Math.sign(k),zt.n[0]=-at,zt.n[1]=-St,zt.n[2]=0,zt.a[0]=C+at*mr,zt.a[1]=B+St*mr,zt.a[2]=U,zt.gulv=0,n[0]-=at*Ct*.35,n[1]-=St*Ct*.35}}p&&(n[2]+=Math.max(0,g-.004)*.35);for(let S=0;S<x;S++){let m=gr[S],[y,N,C]=m.n,[B,U,D]=m.a,k=U*C-D*N,G=D*y-B*C,X=B*N-U*y;m.k=1/(1+vr*(k*k+G*G+X*X));let H=(s[0]+r[1]*D-r[2]*U)*y+(s[1]+r[2]*B-r[0]*D)*N+(s[2]+r[0]*U-r[1]*B)*C;m.m=H<-1.6?-H*(m.gulv?.34:.55):0,m.j=0,m.jx=m.jy=m.jz=0,m.k1=H}for(let S=0;S<5;S++)for(let m=0;m<x;m++){let y=gr[m],[N,C,B]=y.n,[U,D,k]=y.a,G=s[0]+r[1]*k-r[2]*D,X=s[1]+r[2]*U-r[0]*k,H=s[2]+r[0]*D-r[1]*U,ot=G*N+X*C+H*B,q=(y.m-ot)*y.k,ht=y.j;y.j=Math.max(0,ht+q),q=y.j-ht,wu(s,r,U,D,k,N*q,C*q,B*q),G=s[0]+r[1]*k-r[2]*D,X=s[1]+r[2]*U-r[0]*k,H=s[2]+r[0]*D-r[1]*U;let bt=G*N+X*C+H*B;G-=bt*N,X-=bt*C,H-=bt*B;let Ct=Math.hypot(G,X,H);if(Ct>1e-6){let zt=D*H-k*X,at=k*G-U*H,St=U*X-D*G,Dt=1/(1+vr*(zt*zt+at*at+St*St)/(Ct*Ct)),Ht=(y.gulv?gg:.16)*y.j,Tt=y.jx-G*Dt,Xt=y.jy-X*Dt,At=y.jz-H*Dt,_t=Math.hypot(Tt,Xt,At);if(_t>Ht){let Bt=Ht/_t;Tt*=Bt,Xt*=Bt,At*=Bt}wu(s,r,U,D,k,Tt-y.jx,Xt-y.jy,At-y.jz),y.jx=Tt,y.jy=Xt,y.jz=At}}if(e){let S=0,m=0;for(let y=0;y<x;y++){let N=gr[y];N.k1<-1.2&&(N.gulv?S=Math.max(S,-N.k1):m=Math.max(m,-N.k1))}(S||m)&&e(S,m)}if(_){let S=1-Gn*2.2;r[0]*=S,r[1]*=S,r[2]*=1-Gn*3.4}let T=Math.hypot(s[0],s[1],s[2])+Math.hypot(r[0],r[1],r[2])*.6,A=_r(o)[1];_&&T<.55?A>.9985?++i.ro>16&&(i.hvile=!0):A<.985&&++i.skeiv>70&&(i.skeiv=0,i.k++,s[0]-=n[0]*.8,s[1]-=n[1]*.8,s[2]+=4.5,r[0]+=3*Math.sin(i.k*7+n[0]*9),r[1]+=3*Math.cos(i.k*5+n[1]*9)):i.ro=0}function wu(i,t,e,n,s,r,o,l){i[0]+=r,i[1]+=o,i[2]+=l,t[0]+=vr*(n*l-s*o),t[1]+=vr*(s*r-e*l),t[2]+=vr*(e*o-n*r)}function hc(i,t,e,n,s=Math.random,r=140){let o=null;for(let l=0;l<r;l++){let h=n(l,s),c=Tu(i);c.v=[...h.v],c.w=[...h.w],c.ro=c.skeiv=c.k=0,c.hvile=!1;let f=Tu(c),d=0;for(;d<620&&!c.hvile;d++)cc(c,t);if(!c.hvile||e&&_r(c.q)[0]!==e)continue;let a=d*Gn;if(a>.75&&a<1.9)return{b:f,t:a,i:l};(!o||a<o.t)&&(o={b:f,t:a,i:l})}return o}var vg={transparent:!0,depthWrite:!1,blending:Cn,blendSrc:Je,blendDst:Je},Au=[[.92,[1,1,1],.5,.9],[.34,[.62,.78,1.25],1/6,.55],[.56,[.82,.9,1.12],2/6,.7],[.78,[1,.98,.96],3/6,.85],[.95,[1,1,1],4/6,.95],[1.06,[1.04,1,.92],5/6,1],[1.18,[1.1,1,.82],1,1.05]],Io={1:[0,0,0,1],6:[1,0,0,0],2:[0,-.70711,0,.70711],5:[0,.70711,0,.70711],3:[.70711,0,0,.70711],4:[-.70711,0,0,.70711]};function Ru(i){let{host:t,cv:e,base:n,niva:s="full",RM:r=!1,ev:o=()=>{}}=i,l=s==="lett",h=s==="full",c=new ni(e,s),f=new hn,d=new Fe(30,1,.5,80),a=lc(),u={on:!1,raf:0,t:0,sist:0,vaken:0,rest:0,akt:!1,grep:null,topp:0,n:0,stem:0,kl:0,kf:[1,1,1],kb:.25,kp:0,rist:0,naer:0,g:[0,0],jag:0,fest:0,feir:0,tele:0,sn:0},x={klar:!1,start:D,stop:k,kast:ot,intro:bt,velg:ht,feire:Bt,kropp:a,st:u,M:c,steg:ut,tegn:V,kastBort:G,ned:Tt,flytt:Xt,slipp:At,skjerm:ft},_,g,p,E=[],R,T,A,S=new un,m=F=>new Promise((P,nt)=>S.load(n+F,$=>{$.colorSpace=He,$.generateMipmaps=!0,$.minFilter=ke,$.anisotropy=4,P($)},void 0,()=>nt(new Error(F)))),y=h?"":"-m",N=new Uint8Array(256*4),C=new fi(N,256,1,cn);C.wrapS=yi,C.magFilter=C.minFilter=Pe,x.lastet=(async()=>{_=await fetch(n+"brett.json").then(lt=>{if(!lt.ok)throw Error("brett");return lt.json()});let[F,P,nt]=await Promise.all(["base","lampe","paerer"].map(lt=>m(lt+y+".webp")));g={A:_.A,B:_.B,R:_.R};let $=new W(..._.kam),ct=new W(..._.mal),b=ct.clone().sub($).normalize(),v=new W().crossVectors(b,new W(0,0,1)).normalize(),L=new W().crossVectors(v,b);E=_.paerer.map(([lt,gt],yt)=>({x:lt,y:gt,a:Math.atan2(gt/_.B,lt/_.A),L:0,m:0,i:yt})),p={t0:{value:F},t1:{value:P},t2:{value:nt},Mx:{value:new W(..._.maks)},K:{value:$},fr:{value:b},hr:{value:v},op:{value:L},T:{value:new ee(..._.T)},lt:{value:C},kb:{value:.3},kl:{value:new W},kp:{value:0},dp:{value:new W},dq:{value:new ne},Lp:{value:new W(..._.lampe)},t:{value:0},rgl:{value:0}};let Y=Un+`uniform sampler2D t0,t1,t2,lt;uniform vec3 Mx,K,fr,hr,op,kl,dp,Lp;uniform vec2 T;uniform mat3 dq;uniform float kb,kp,t;vec3 d(vec3 c){return pow(c,vec3(2.4));}
   vec2 pl(vec3 w){vec3 e=w-K;return vec2(dot(e,hr),dot(e,op))/dot(e,fr)/(2.*T)+.5;}
   float kant(vec2 p){vec2 q=abs(p)-vec2(${(_.A-_.R).toFixed(3)},${(_.B-_.R).toFixed(3)});return length(max(q,0.))+min(max(q.x,q.y),0.)-${_.R.toFixed(3)};}
   vec2 paer(vec2 p){return texture2D(lt,vec2(atan(p.y/${_.B.toFixed(3)},p.x/${_.A.toFixed(3)})/6.2831853+.5,.5)).rg;}
   float sd(vec3 p){vec3 q=abs(dq*(p-dp))-.80;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.20;}`,J="varying vec3 w,n;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",dt=[],tt=[],Z=20,j=lt=>{let gt=_.R+lt,yt=_.A-_.R,kt=_.B-_.R,mt=[];for(let[Et,st,et]of[[yt,kt,0],[-yt,kt,90],[-yt,-kt,180],[yt,-kt,270]])for(let Mt=0;Mt<=Z;Mt++){let xt=(et+90*Mt/Z)*Math.PI/180;mt.push([Et+gt*Math.cos(xt),st+gt*Math.sin(xt)])}return mt},vt=4*(Z+1);_.prof.forEach(([lt,gt])=>j(lt).forEach(([yt,kt])=>dt.push(yt,kt,gt)));for(let lt=0;lt<_.prof.length-1;lt++)for(let gt=0;gt<vt;gt++){let yt=(gt+1)%vt,kt=lt*vt+gt,mt=lt*vt+yt;tt.push(kt,mt,mt+vt,kt,mt+vt,kt+vt)}{let lt=dt.length/3;dt.push(0,0,0);for(let gt=0;gt<vt;gt++)tt.push(lt,gt,(gt+1)%vt)}{let lt=dt.length/3,gt=_.bord;dt.push(-30,-30,gt,30,-30,gt,30,30,gt,-30,30,gt),tt.push(lt,lt+1,lt+2,lt,lt+2,lt+3)}let Pt=new we;Pt.setAttribute("position",new Re(dt,3)),Pt.setIndex(tt),Pt.computeVertexNormals(),f.add(new de(Pt,new pe({uniforms:p,vertexShader:J,side:2,fragmentShader:Y+`varying vec3 w,n;
   float skygge(vec3 p,vec3 l){vec3 e=dp-p;float B=dot(e,l);if(B<-1.8)return 1.;float q=dot(e,e)-B*B;if(q>9.)return 1.;float a=max(.02,B-2.6),r=1.;for(int i=0;i<${l?10:20};i++){float h=sd(p+l*a);r=min(r,h/(.105*max(a,.35)));a+=clamp(h,.045,.5);if(r<-1.||a>B+2.6)break;}r=clamp(r,-1.,1.);return .25*(1.+r)*(1.+r)*(2.-r);}
   void main(){vec2 u=pl(w);vec3 a=d(texture2D(t0,u).rgb)*Mx.x,b=d(texture2D(t1,u).rgb)*Mx.y,c=d(texture2D(t2,u).rgb)*Mx.z;float k=kant(w.xy);vec2 l=paer(w.xy);float s=mix(l.g,l.r,smoothstep(.34,.20,abs(k-.53))*step(1.1,w.z));s=mix(s,.35*l.g+.65*kp,smoothstep(-.2,-2.2,k));
    vec3 e=dp-w;float o=1.;if(dot(e,e)<26.&&w.z<1.25){vec3 v=k<-.3?vec3(0.,0.,1.):normalize(vec3(-w.xy*.4,1.));float q=0.,m=1.;for(int i=1;i<=${l?3:5};i++){float h=.13*float(i)*float(i)*.6+.05;q+=max(0.,h-sd(w+v*h))/h*m;m*=.72;}o=clamp(1.-q*.42,0.,1.);}
    float sk=w.z<1.3?skygge(w+vec3(0.,0.,.01),normalize(Lp-w)):1.;
    vec3 f=a*kb*o+b*kl*sk*mix(1.,o,.35)+c*s*mix(1.,o,.8);f+=b*vec3(.9,.82,.62)*.10*kl*smoothstep(2.6,.8,length(e))*(1.-sk)*(.3+.7*o);gl_FragColor=vec4(f,1.);}`})));let I=new Po(2,2,2,h?7:4,.2);R=new de(I,new pe({uniforms:p,vertexShader:"varying vec3 w,n,l,ln;void main(){l=position;ln=normal;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Y+`varying vec3 w,n,l,ln;uniform float rgl;
   vec3 rom(vec3 p,vec3 r){float s=0.;vec3 o;vec3 L=normalize(Lp-p);vec3 x=normalize(cross(L,vec3(0.,1.,0.))),y=cross(x,L);float z=dot(r,L);vec2 q=abs(vec2(dot(r,x),dot(r,y))/max(z,.01));float bx=z>0.?smoothstep(.17,.13,q.x)*smoothstep(.17,.13,q.y):0.;
    o=mix(vec3(.050,.022,.016),vec3(.115,.070,.045),smoothstep(-.1,.9,r.z))*kb*2.2+kl*vec3(1.,.82,.60)*bx*7.;
    if(r.z<-.02){float a=(p.z)/-r.z;vec3 h=p+r*a;float k=kant(h.xy);vec2 u=pl(h);vec3 f=(d(textureLod(t0,u,2.).rgb)*Mx.x*kb+d(textureLod(t1,u,2.).rgb)*Mx.y*kl+d(textureLod(t2,u,2.).rgb)*Mx.z*kp)*step(k,.0);if(k<0.)o=f*(.35+.65*smoothstep(0.,1.2,a));}
    // p\xE6rene p\xE5 kanten speiler seg
    vec2 e=vec2(${(_.A+.53).toFixed(3)},${(_.B+.53).toFixed(3)}),pp=p.xy/e,rr=r.xy/e;float A=dot(rr,rr),B=dot(pp,rr),D=B*B-A*(dot(pp,pp)-1.);if(D>0.&&A>1e-4){float a=(-B+sqrt(D))/A;vec3 h=p+r*a;float v=atan(h.y/${_.B.toFixed(3)},h.x/${_.A.toFixed(3)});float c=abs(fract(v/6.2831853*${E.length}.+.5)-.5);float z2=(h.z-${_.pz.toFixed(2)});o+=vec3(1.,.50,.20)*13.*paer(h.xy).r*smoothstep(.36,.10,length(vec2(c*.86,z2)))+vec3(.20,.012,.014)*(kb+.5*kl)*smoothstep(.75,.55,abs(z2+.55))*.5;}
    return o;}
   void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),al=abs(l);vec3 ax=al.x>al.y&&al.x>al.z?vec3(1,0,0):al.y>al.z?vec3(0,1,0):vec3(0,0,1);float sg=sign(dot(l,ax));vec2 q=ax.x>.5?l.yz:ax.y>.5?l.zx:l.xy;float nr=ax.x>.5?(sg>0.?2.:5.):ax.y>.5?(sg>0.?3.:4.):(sg>0.?1.:6.);
    float fl=vn(q*3.1+nr*7.)*.6+vn(q*9.+nr*3.)*.4;vec3 alb=mix(vec3(.80,.70,.52),vec3(.86,.785,.625),fl);alb*=mix(.90,1.,smoothstep(.97,.85,max(max(min(al.x,al.y),min(al.y,al.z)),min(al.x,al.z))));float ru=.0,pip=0.,sk=0.;vec2 dv=vec2(0.);
    if(sg*0.+1.>0.){vec2 m=vec2(0.);float r=.172,best=9.;vec2 bd=vec2(0.);
     for(int i=0;i<7;i++){vec2 c;float paa=0.;if(i==0){c=vec2(0.);paa=(nr==1.||nr==3.||nr==5.)?1.:0.;}else if(i<3){c=vec2(.48)*(i==1?1.:-1.);paa=nr>1.5?1.:0.;}else if(i<5){c=vec2(.48,-.48)*(i==3?1.:-1.);paa=nr>3.5?1.:0.;}else{c=vec2(0.,.48)*(i==5?1.:-1.);paa=nr>5.5?1.:0.;}
      if(paa>.5){float rr=nr==1.?.290:r;float a=length(q-c)/rr;if(a<best){best=a;bd=(q-c)/rr;}}}
     float aa=min(fwidth(best),.10)+.004;pip=1.-smoothstep(1.-aa,1.+aa,best);sk=smoothstep(1.16,1.0,best)*(1.-pip);dv=-bd*(pip*.62)+normalize(bd+1e-5)*sk*-.22;
     vec3 pc=nr==1.?vec3(.62,.022,.030):vec3(.060,.010,.018);pc*=mix(.55,1.,smoothstep(1.,.55,best));alb=mix(alb*(1.-.22*sk),pc,pip);}
    vec3 tu=ax.x>.5?vec3(0,1,0):ax.y>.5?vec3(0,0,1):vec3(1,0,0),tv=ax.x>.5?vec3(0,0,1):ax.y>.5?vec3(1,0,0):vec3(0,1,0);vec3 lo=tu*dv.x+tv*dv.y;N=normalize(N+lo*dq);
    vec3 L=normalize(Lp-w);float nl=dot(N,L);float gl=clamp((nl+.14)/1.14,0.,1.);gl*=gl*.6+.4;float ned=clamp(.5-.5*N.z,0.,1.),jord=smoothstep(0.,1.9,w.z);
    vec3 dif=kl*vec3(1.,.82,.60)*gl*1.36;dif+=vec3(1.,.88,.74)*(.5+.5*N.z)*kb*.40;vec3 bun=(vec3(.018,.15,.115)*kb+vec3(.030,.20,.150)*kl*.55);dif+=bun*ned*(.25+.75*jord);dif+=vec3(1.,.50,.22)*kp*(.30+.45*(1.-abs(N.z)))*.40;dif*=mix(.42,1.,clamp(jord+.25*N.z+.15,0.,1.));
    dif+=vec3(1.,.42,.20)*kl*.10*smoothstep(-.35,.05,nl)*smoothstep(.45,.05,nl)*(1.-pip);   // varmt lys gjennom kantene
    vec3 r=reflect(-V,N);float fr=.045+.75*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 sp=rom(w,r);float h=max(dot(N,normalize(L+V)),0.);vec3 o=alb*dif+sp*fr*(1.+pip*.6)+kl*vec3(1.,.85,.65)*pow(h,38.)*.10;o+=alb*pip*rgl*vec3(9.,3.2,1.);o+=vec3(1.,.62,.22)*rgl*.10*(1.-pip);gl_FragColor=vec4(o,1.);}`})),R.matrixAutoUpdate=!1,f.add(R);let it=h?170:80;T=Array.from({length:it},()=>({l:0})),A=new we;for(let[lt,gt]of[["position",3],["c",4],["s",1]])A.setAttribute(lt,new xe(new Float32Array(it*gt),gt));let pt=new An(A,new pe({...vg,uniforms:{px:{value:900}},vertexShader:"uniform float px;attribute vec4 c;attribute float s;varying vec4 k;void main(){k=c;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=min(px*.05,px*s/-m.z);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec4 k;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);float g=smoothstep(1.,.1,r);if(k.a>1.)g=g*.35+smoothstep(.16,.0,abs(p.x*p.y)*3.)*smoothstep(1.,.2,r);gl_FragColor=vec4(k.rgb*g*min(k.a,1.),1.);}"}));return pt.frustumCulled=!1,pt.renderOrder=5,f.add(pt),x.gm=pt,a.q=[...Io[1]],a.p=[-9,9,30],a.hvile=!0,Gt(),x.klar=!0,c.r.compile(f,d),u.vent!==void 0&&bt(u.vent),U(),x})();let B=()=>(u.sn++,Math.random());function U(F=5200){u.vaken=performance.now()+F,x.klar&&u.on&&!u.raf&&(u.sist=performance.now(),u.raf=requestAnimationFrame(Nt))}function D(){u.on||(u.on=!0,U())}function k(){u.on=!1}function G(){u.on=!1,cancelAnimationFrame(u.raf),c.kast()}function X(F){a.hvile=!1,a.ro=a.skeiv=a.k=0,a.v=[...F.v],a.w=[...F.w],u.rull=!0,u.sagt=!1,u.naer=0,U()}let H=(F=1)=>(P,nt)=>{let $=Math.atan2(-a.p[1],-a.p[0])+(nt()-.5)*(Math.hypot(a.p[0],a.p[1])<1?6.28:1.9),ct=3.4+nt()*4.6;return{v:[Math.cos($)*ct,Math.sin($)*ct*.8,(12.2+nt()*3)*F],w:[(nt()-.5)*34,(nt()-.5)*34,(nt()-.5)*18]}};function ot(F,P){if(!x.klar)return 0;if(u.grep=null,r)return F?(q(F),0):(F=1+Math.floor(Math.random()*6),q(F),0);(a.p[2]>6||a.p[2]<.5)&&(a.p=[0,0,1],a.q=[...Io[1]]);let nt=hc(a,g,F||0,H(P),B);return nt?(u.maal=F||0,X(nt.b),o("kast"),nt.t):(q(F||1),0)}function q(F){a.q=[...Io[F]],xr(a.q,0,0,1,.35),a.p=[0,-.1,1],a.v=[0,0,0],a.w=[0,0,0],a.hvile=!0,u.rull=!1,u.topp=F,o("ro",F),U()}function ht(F){return u.n=F,u.stem=F,_r(a.q)[0]===F&&a.hvile&&a.p[2]<3?(u.naer=1,U(),0):ot(F)}function bt(F){if(u.n=0,u.stem=0,u.feir=0,u.fest=0,u.kl=0,u.kp=0,E.forEach(nt=>{nt.L=nt.m=0}),u.t0=u.t,u.naer=0,u.grep=null,!x.klar){u.vent=F||0;return}if(u.vent=void 0,r){q(F||6);return}a.p=[-2.2,1.6,7.2],a.q=[...Io[1+Math.floor(Math.random()*6)]],xr(a.q,1,.6,.3,.8);let P=hc(a,g,F||0,(nt,$)=>({v:[3+$()*4,-1.5-$()*4,-5-$()*4],w:[($()-.5)*26,($()-.5)*26,($()-.5)*14]}),B);a.hvile=!1,u.intro=!0,P&&X(P.b)}let Ct=new zi,zt=new ee,at=new gn(new W(0,0,1),0),St=new W;function Dt(F,P,nt){let $=e.getBoundingClientRect();return zt.set((F-$.left)/$.width*2-1,1-(P-$.top)/$.height*2),Ct.setFromCamera(zt,d),at.constant=-nt,Ct.ray.intersectPlane(at,St)?[St.x,St.y]:null}let Ht=(F,P=1.45)=>[jt(F[0],-g.A+P,g.A-P),jt(F[1],-g.B+P,g.B-P)];function Tt(F,P,nt=performance.now()){if(!x.klar||u.feir)return!1;let $=Dt(F,P,1.4);if(!$)return!1;let ct=Math.hypot($[0]-a.p[0],$[1]-a.p[1])<2.3;return u.grep={x:F,y:P,x0:F,y0:P,t0:nt,m:ct?[a.p[0],a.p[1]]:Ht($),d:ct?[a.p[0]-$[0],a.p[1]-$[1]]:[0,0],flytt:0,spor:[[nt,F,P]],naer:ct},U(),!0}function Xt(F,P,nt=performance.now()){let $=u.grep;if(!$)return;$.flytt=Math.max($.flytt,Math.hypot(F-$.x0,P-$.y0)),$.x=F,$.y=P,$.spor.push([nt,F,P]),$.spor.length>12&&$.spor.shift();let ct=Dt(F,P,1.4);ct&&($.m=Ht([ct[0]+$.d[0],ct[1]+$.d[1]],1.3)),$.flytt>7&&!$.tatt&&($.tatt=!0,a.hvile=!1,u.rull=!0,u.sagt=!1,u.naer=0,u.n=0,o("grep")),U()}function At(F=performance.now()){let P=u.grep;if(!P)return;if(u.grep=null,!P.tatt){F-P.t0<450&&ot(0,.92);return}let nt=P.spor.filter(tt=>F-tt[0]<110),$=nt[0]||P.spor[P.spor.length-1],ct=P.spor[P.spor.length-1],b=Math.max(.016,(F-$[0])/1e3),v=Dt($[1],$[2],1.4),L=Dt(ct[1],ct[2],1.4),Y=v&&L?[(L[0]-v[0])/b,(L[1]-v[1])/b]:[0,0],J=Math.hypot(...Y),dt=17;J>dt&&(Y=Y.map(tt=>tt*dt/J),J=dt),J>3.2?(X({v:[Y[0],Y[1],3.5+J*.42],w:[-Y[1]*1.15+(Math.random()-.5)*7,Y[0]*1.15+(Math.random()-.5)*7,(Math.random()-.5)*12]}),o("kast")):(a.hvile=!1,a.ro=a.skeiv=a.k=0,a.v=[Y[0]*.5,Y[1]*.5,-1],a.w=a.w.map(tt=>tt*.35),u.rull=!0,u.sagt=!1),U()}function _t(F,P){for(let nt of T){if(F<=0)break;if(nt.l>0)continue;F--;let $=Math.random()*6.283,ct=Math.random();if(P==="lo")nt.p=[a.p[0]+Math.cos($)*.9,a.p[1]+Math.sin($)*.9,.08],nt.v=[Math.cos($)*(1+ct*2),Math.sin($)*(1+ct*2),.6+ct*1.4],nt.c=[.03,.1,.085],nt.s=.05+ct*.06,nt.l=nt.L=.5+ct*.4,nt.g=2,nt.st=0;else{nt.p=[a.p[0]+Math.cos($)*.5,a.p[1]+Math.sin($)*.5,1.2];let b=2.2+ct*6;nt.v=[Math.cos($)*b*.8,Math.sin($)*b*.7,8+Math.random()*11],nt.c=[[7,3.4,.8],[6,1,.6],[5,4.2,2.6]][Math.floor(Math.random()*3)],nt.s=.1+Math.random()*.16,nt.l=nt.L=.9+Math.random()*.9,nt.g=17,nt.st=1}}}function Bt(F){return x.klar?(u.feir=F,u.n=F,u.stem=F,u.fT=0,U(9e3),r?350:F>=5?(ot(F,F===6?1.22:1),u.feir=F,u.fest=F===6?1.5:.9,_t(F===6?120:45,"g"),F===6?1650:1300):F===4?(u.fest=.35,_t(14,"g"),850):F===1?(u.dod=1.3,1250):F===2?850:700):300}function Gt(){let F=t.clientWidth,P=t.clientHeight;!F||!P||(u.as=F/P,u.w=F,u.h=P,c.str(F,P))}function Vt(F){let P=1-Math.exp(-F*5),nt=u.nz=(u.nz||0)+((u.naer&&!u.grep&&!u.feir?1:0)-(u.nz||0))*P,$=u.kx=(u.kx||0)+(a.p[0]*.34*nt+a.p[0]*.05-(u.kx||0))*P,ct=u.ky=(u.ky||0)+(a.p[1]*.34*nt-(u.ky||0))*P,b=u.rist*u.rist,v=(60+5.5*nt)*Math.PI/180,L=17-1.9*nt,Y=_.mal[2]+.25*nt;d.position.set($*.9+Math.sin(u.t*81)*b*.1,ct-L*Math.cos(v)+Math.sin(u.t*93)*b*.1,Y+L*Math.sin(v)),d.up.set(0,0,1),d.lookAt($,ct,Y);let J=u.as||1.25,dt=Math.max(.323/J,Math.min(.238,.372/J));d.fov=2*Math.atan(dt)*180/Math.PI,d.aspect=J,d.updateProjectionMatrix(),d.updateMatrixWorld()}let $t={g:0,h:0},wt=0,Yt=new ae,ce=new nn,z=new ne;function ut(F){u.t+=F;let P=(tt,Z,j)=>tt+(Z-tt)*(1-Math.exp(-F*j)),nt=!1;if(u.grep&&u.grep.tatt){let tt=u.grep,Z=Math.max(1.78,a.p[2]),j=jt((tt.m[0]-a.p[0])*17,-34,34),vt=jt((tt.m[1]-a.p[1])*17,-34,34);a.p[0]+=j*F,a.p[1]+=vt*F,a.p[2]=P(a.p[2],1.8,16),a.w[0]=P(a.w[0],-vt*.86,30),a.w[1]=P(a.w[1],j*.86,30),a.w[2]=P(a.w[2],0,6),xr(a.q,a.w[0],a.w[1],a.w[2],F),a.v=[j,vt,0],nt=!0}else if(!a.hvile){for(wt+=F;wt>=Gn&&(wt-=Gn,cc(a,g,(tt,Z)=>{$t.g=Math.max($t.g,tt),$t.h=Math.max($t.h,Z)}),!a.hvile););nt=!0}if(u.tele=Math.max(0,u.tele-F),($t.g||$t.h)&&u.tele<=0){let tt=Math.max($t.g,$t.h);u.tele=.045,tt>1.6&&(o("slag",jt(tt/15),$t.h>$t.g,jt(a.p[0]/g.A,-1,1)*.5),tt>6&&(u.rist=Math.max(u.rist,jt(tt/26,0,.55))),$t.g>5&&!l&&_t(Math.round($t.g*.7),"lo"))}$t.g=$t.h=0;let $=_r(a.q)[0];if($!==u.topp&&a.p[2]<6&&(u.topp=$,o("topp",$,!!u.grep)),a.hvile&&u.rull&&!u.grep){u.rull=!1;let tt=u.intro;u.intro=!1,u.maal=0,u.sagt||(u.sagt=!0,o("ro",$,!!tt)),(!tt||u.n)&&(u.naer=1)}let ct=Au[u.stem]||Au[0],b=Ln(.05,.7,u.t-(u.t0||0));u.dod=Math.max(0,(u.dod||0)-F);let v=ct[0];if(u.feir===1){let tt=1.3-u.dod;v=tt<.55?Math.sin(tt*71)>-.2?.34:.05:.04}u.fest=Math.max(0,u.fest-F),u.fest>0&&(v*=1.12),u.kl=P(u.kl,v*b,u.feir===1?28:7),u.kb=P(u.kb,.3+.7*ct[3]*b,5);for(let tt=0;tt<3;tt++)u.kf[tt]=P(u.kf[tt],ct[1][tt],5);let L=(u.rull||u.grep&&u.grep.tatt)&&!r,Y=E.length,J=0;for(let tt of E){let Z=(1.25-tt.a/6.2832)%1,j;if(u.feir===1)j=Z<u.dod/1.3*(1/6)?1:0;else if(u.fest>0)j=(tt.i+Math.floor(u.t*13))%2?1.5:.55;else if(L&&!u.stem)j=.16+1.1*Math.pow(Math.max(0,Math.cos((Z-u.t*.95)*6.2832*2)),6);else{let vt=u.stem?ct[2]:.5;j=u.stem?Z<=vt-.004?1:.07:.42+.16*Math.sin(u.t*1.6+tt.i*.9),L&&(j*=.75+.35*Math.sin(u.t*16-tt.i*.8))}j*=b,tt.L=P(tt.L,j,j>tt.L?20:8),Math.abs(tt.L-j)>.03&&(nt=!0),J+=tt.L}u.kp=J/Y,u.rgl=P(u.rgl||0,u.fest>0?.55+.45*Math.sin(u.t*20):0,10),(u.fest>0||u.dod>0||u.rgl>.02)&&(nt=!0),u.rist=Math.max(0,u.rist-F*2.6),(Math.abs(u.kl-v*b)>.01||u.rist>0)&&(nt=!0);let dt=0;if(T){for(let tt of T)if(tt.l>0){dt++,tt.l-=F,tt.v[2]-=tt.g*F;for(let Z=0;Z<3;Z++)tt.p[Z]+=tt.v[Z]*F;tt.p[2]<.1&&tt.v[2]<0&&(tt.v[2]*=-.35,tt.v[0]*=.6,tt.v[1]*=.6,tt.p[2]=.1)}}return dt&&(nt=!0),_&&Vt(F),Math.abs((u.naer&&!u.grep?1:0)-(u.nz||0))>.01&&(nt=!0),nt}function V(){if(!x.klar)return;ce.set(...a.q),Yt.makeRotationFromQuaternion(ce),z.setFromMatrix4(Yt),p.dq.value.copy(z).transpose(),Yt.setPosition(...a.p),R.matrix.copy(Yt),R.matrixWorldNeedsUpdate=!0,p.dp.value.set(...a.p),p.kl.value.set(...u.kf).multiplyScalar(u.kl),p.kb.value=u.kb,p.kp.value=u.kp,p.t.value=u.t,p.rgl.value=u.rgl||0;let F=E.length;if(!u.kart){u.kart=[];for(let nt=0;nt<256;nt++){let $=(nt+.5)/256*6.2831853-Math.PI,ct=E.map(Y=>{let J=Math.abs(Y.a-$);return J>Math.PI?6.2831853-J:J}),b=0;ct.forEach((Y,J)=>{Y<ct[b]&&(b=J)});let v=0,L=ct.map(Y=>{let J=Math.exp(-Y*Y*9);return v+=J,J});u.kart.push([b,L.map(Y=>Y/v)])}}for(let nt=0;nt<256;nt++){let[$,ct]=u.kart[nt],b=0;for(let v=0;v<F;v++)b+=ct[v]*E[v].L;N[nt*4]=jt(E[$].L/1.6)*255,N[nt*4+1]=jt(b/1.6)*255,N[nt*4+3]=255}C.needsUpdate=!0;let P=A.attributes;T.forEach((nt,$)=>{if(nt.l>0){let ct=nt.l/nt.L;P.position.setXYZ($,...nt.p),P.c.setXYZW($,nt.c[0],nt.c[1],nt.c[2],nt.st?1.01*Math.min(1,ct*2.2)*(ct>.45,1):ct*ct),P.s.setX($,nt.s*(nt.st?.5+.5*ct:1.6-ct*.6))}else P.position.setXYZ($,0,0,-9),P.c.setXYZW($,0,0,0,0),P.s.setX($,0)});for(let nt in P)P[nt].needsUpdate=!0;x.gm.material.uniforms.px.value=c.px*1.9,c.U.gl.value=.06,c.U.vi.value=.34,c.U.ek.value=i.ek||1,c.U.tid.value=u.t%100,c.tegn(f,d)}function ft(){St.set(...a.p).project(d);let F=e.getBoundingClientRect();return[F.left+(St.x*.5+.5)*F.width,F.top+(.5-St.y*.5)*F.height]}let w=0,Rt=0;function Nt(F){if(u.raf=0,!u.on||!x.klar)return;if(!u.akt&&F-u.sist<(l?90:48)){u.raf=requestAnimationFrame(Nt);return}let P=F-u.sist;u.sist=F;let nt=Math.max(.001,Math.min(.05,P/1e3));for(;nt>0;)u.akt=ut(Math.min(.017,nt)),nt-=.017;V(),u.akt&&P<200&&(w+=P,++Rt>=40&&(w/Rt>27&&(c.kutt||1)>.3&&(c.kutt=(c.kutt||1)*.72,Gt()),w=Rt=0)),!(F>u.vaken&&!u.akt)&&(u.raf=requestAnimationFrame(Nt))}return new ResizeObserver(()=>{(t.clientWidth!==u.w||t.clientHeight!==u.h)&&(Gt(),U())}).observe(t),e.addEventListener("webglcontextlost",F=>{F.preventDefault(),k(),i.tapt&&i.tapt()}),x}var xg={transparent:!0,depthWrite:!1,blending:Cn,blendSrc:Je,blendDst:Je},Ve=704,Le=1035,qi=90,_g={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};function yg(i,t,e,n,s,r){if(!(s>0))return;let o=78;i.save(),i.globalAlpha=jt(2.3-s),i.translate(t,e),i.rotate(.17+(s-1)*.8),i.scale(s,s);let l=(c,f,d=0)=>{i.beginPath(),i.roundRect(-c,-c+d,2*c,2*c,f)};i.shadowColor="rgba(0,0,0,.6)",i.shadowBlur=26*s,i.shadowOffsetY=10+34*(s-1),i.fillStyle="#ffc93c",l(o+9,30,4),i.fill(),i.shadowColor="transparent",i.fillStyle="#b8935f",l(o,24,9),i.fill();let h=i.createLinearGradient(-o,-o,o*.7,o);h.addColorStop(0,"#fffaf0"),h.addColorStop(.55,"#f6e8cc"),h.addColorStop(1,"#dfc79c"),i.fillStyle=h,l(o,24),i.fill(),i.strokeStyle="rgba(255,255,255,.75)",i.lineWidth=3,l(o-4,21),i.stroke();for(let[c,f]of _g[n]){let d=n===1?27:16,a=c*42,u=f*42,x=i.createRadialGradient(a+d*.25,u+d*.35,1,a,u,d);x.addColorStop(0,n===1?"#f2404a":"#7a3040"),x.addColorStop(1,n===1?"#9c0f1a":"#22090f"),i.fillStyle=x,i.beginPath(),i.arc(a,u,d,0,7),i.fill(),i.strokeStyle="rgba(255,255,255,.55)",i.lineWidth=2.5,i.beginPath(),i.arc(a,u,d+1,.3,2.6),i.stroke()}i.restore()}function Mg(i,t){let e=()=>{let s=document.createElement("canvas");return s.width=Ve,s.height=Le+qi,s},n=(s,r,o,l)=>{let h=[""];for(let c of r.split(/\s+/)){let f=h[h.length-1]?h[h.length-1]+" "+c:c;s.measureText(f).width<=o||!h[h.length-1]?h[h.length-1]=f:h.push(c)}return h.length<=l&&h.every(c=>s.measureText(c).width<=o)?h:null};return{lag:e,tegn(s,r,o=1){let l=s.getContext("2d");l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,Ve,Le+qi),l.textBaseline="alphabetic";let h="#f7e8c8",c=30;if(l.fillStyle=h,l.fillRect(0,0,Ve,c),l.fillRect(0,Le-c,Ve,c),l.fillRect(0,0,c,Le),l.fillRect(Ve-c,0,c,Le),l.strokeStyle="rgba(60,18,22,.8)",l.lineWidth=3,l.strokeRect(c+1.5,c+1.5,Ve-2*c-3,Le-2*c-3),r){let a=r.bilde!=="fyr"&&r.bilde!=="smell",u=Ve-2*c-56,x=190,_;for(;x>54;x-=4){l.font=`800 ${x}px ${i}`;let T=x>150?1:x>96?2:x>70?3:4;if(_=n(l,r.t,u,T))break}_=_||[r.t];let g=x*.94,p=_.length*g,E=a?c+34:Le-c-104-p,R=l.createLinearGradient(0,a?c:Le-c,0,a?c+p+150:Le-c-p-260);if(R.addColorStop(0,"rgba(8,3,7,.84)"),R.addColorStop(.55,"rgba(8,3,7,.56)"),R.addColorStop(1,"rgba(8,3,7,0)"),l.fillStyle=R,a?l.fillRect(c+3,c+3,Ve-2*c-6,p+150):l.fillRect(c+3,Le-c-p-260,Ve-2*c-6,p+257),l.textAlign="center",l.fillStyle=h,l.shadowColor="rgba(0,0,0,.55)",l.shadowBlur=14,l.shadowOffsetY=5,l.font=`800 ${x}px ${i}`,_.forEach((T,A)=>l.fillText(T,Ve/2,E+x*.8+A*g,u+20)),l.shadowColor="transparent",l.shadowBlur=0,l.shadowOffsetY=0,l.font=`800 30px ${t}`,l.fillStyle="#ffd98a",l.fillText(r.under,Ve/2,a?E+p+34:Le-c-52,u),a){let T=l.createLinearGradient(0,Le-c,0,Le-c-150);T.addColorStop(0,"rgba(8,3,7,.7)"),T.addColorStop(1,"rgba(8,3,7,0)"),l.fillStyle=T,l.fillRect(c+3,Le-c-150,Ve-2*c-6,147),r.rate&&(l.font=`800 32px ${t}`,l.fillStyle=h,l.fillText(r.rate,Ve/2,Le-c-40))}if(r.r)yg(l,Ve-c-104,a?Le-c-176:c+112,r.r,o,i);else if(r.ny){let T=Ve-c-78,A=a?Le-c-190:c+92;l.save(),l.translate(T,A),l.rotate(.2),l.fillStyle="#e2363a",l.beginPath();for(let S=0;S<=48;S++){let m=S%2?66:58,y=S/48*Math.PI*2;l.lineTo(m*Math.cos(y),m*Math.sin(y))}l.fill(),l.strokeStyle="rgba(255,240,214,.9)",l.lineWidth=3,l.beginPath(),l.arc(0,0,49,0,7),l.stroke(),l.fillStyle="#fff4df",l.font=`800 46px ${i}`,l.fillText("NY",0,16),l.restore()}}else{l.fillStyle="#1c0a10",l.fillRect(c+3,c+3,Ve-2*c-6,Le-2*c-6),l.strokeStyle="rgba(214,160,74,.55)",l.lineWidth=3;for(let a=0;a<14;a++)for(let u=-1;u<6;u++){let x=c+u*128+a%2*64,_=Le-c-a*64+20;for(let g of[62,46,30,14])l.beginPath(),l.arc(x,_,g,Math.PI,0),l.stroke()}l.fillStyle="#1c0a10",l.fillRect(110,Le/2-80,Ve-220,150),l.strokeRect(110,Le/2-80,Ve-220,150),l.textAlign="center",l.fillStyle=h,l.font=`800 58px ${i}`,l.fillText("Kveldo kino",Ve/2,Le/2+14)}let f=(r&&r.skilt||"KVELDO").toUpperCase();l.textAlign="center",l.fillStyle="#000";let d=64;do l.font=`800 ${d}px ${i}`,d-=2;while(l.measureText(f).width>Ve-70&&d>24);l.fillText(f,Ve/2,Le+qi/2+d*.36+1)}}}function Cu(i){let{host:t,cv:e,base:n,niva:s="full",RM:r=!1,ev:o=()=>{}}=i,l=s==="lett",h=s==="full",c=new ni(e,s),f=new hn,d=new Fe(30,1,.1,20),a={on:!1,raf:0,t:0,sist:0,vaken:0,pos:0,x:0,v:0,vv:0,mus:[0,0],g:[0,0],b:0,mb:1,inn:0,st:null,rist:0,midt:-9,hopp:0},u=[],x=[],_={klar:!1,start:D,stop:k,sett:X,pos:H,stempel:ot,terning:ht,kast:G,st:a,M:c,steg:St,tegn:Dt,items:u},g='"Shantell Sans",sans-serif',p="Figtree,sans-serif",E=Mg(g,p),R,T,A=Co(i.bilder||"bilder/",h,()=>U()),S=l?5:7,m={},y=[],N=new un,C=At=>new Promise((_t,Bt)=>N.load(n+At,Gt=>{Gt.colorSpace=He,Gt.generateMipmaps=!0,Gt.minFilter=ke,Gt.anisotropy=8,_t(Gt)},void 0,()=>Bt(new Error(At)))),B=h?"":"-m";_.lastet=(async()=>{R=await fetch(n+"skap.json").then(Et=>{if(!Et.ok)throw Error("skap");return Et.json()});let[At,_t,Bt]=await Promise.all(["naer-base","naer-skap","bred-skap"].map(Et=>C(Et+B+".webp")));await Promise.all(['800 40px "Shantell Sans"',"800 40px Figtree"].map(Et=>document.fonts?.load(Et))).catch(()=>{});let Gt=R.T,Vt=R.BRED,me=R.DIST,$t=R.CAMZ,wt=R.BW;T={nb:{value:At},ns:{value:_t},bs:{value:Bt},M:{value:new W(...R.maks)},kb:{value:0},t:{value:0},sst:{value:null},cx:{value:0}};let Yt=Un+`uniform sampler2D nb,ns,bs;uniform vec3 M;uniform float kb,L,Lv,Lh;varying vec3 l;vec3 d(vec3 c){return pow(c,vec3(2.4));}float skj(vec2 p){float x=abs(p.x);if(x<.476&&p.y>.705&&p.y<2.04)return 1.;if(x<.455&&p.y>1.93&&p.y<2.20)return 1.;return length(p-vec2(0.,2.169))<.212?2.:0.;}
   vec3 lp(){vec3 q=l;if(l.z<.001&&l.y>.001){float k=skj(l.xy);if(k>1.5)q.x=sign(l.x)*(.4875-abs(l.x));else if(k>.5)q.x=sign(l.x)*(.975-abs(l.x));}return q;}   // veggen bak skapet: speil tapetet inn
   vec2 tn(float dx){vec3 l=lp();return vec2(l.x+dx,l.y-${$t})/(${me.toFixed(2)}-l.z);}vec2 uh(vec2 t){return vec2((t.x+${Gt.x})/${(2*Gt.x).toFixed(3)},(t.y+${(-Gt.z0).toFixed(3)})/${(Gt.z1-Gt.z0).toFixed(3)});}vec2 ub(vec2 t){return vec2((t.x+${Vt[0]})/${(2*Vt[0]).toFixed(3)},(t.y+${(-Vt[1]).toFixed(3)})/${(Vt[2]-Vt[1]).toFixed(3)});}
   vec3 spred(float dx){vec2 t=tn(dx);float f=smoothstep(.79,.62,abs(t.x));return f<.004?vec3(0.):d(texture2D(bs,ub(t)).rgb)*M.z*f;}
   vec3 lys(float o){vec2 u=uh(tn(0.));vec3 c=d(texture2D(nb,u,o).rgb)*M.x*kb+d(texture2D(ns,u,o).rgb)*M.y*L;if(Lv>.01)c+=spred(${wt.toFixed(2)})*Lv;if(Lh>.01)c+=spred(${(-wt).toFixed(2)})*Lh;return c;}`,ce="varying vec3 l;varying vec2 u;varying vec3 w;void main(){l=position;u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",z=[],ut=[],V=(Et,st,et,Mt)=>{let xt=z.length/3;z.push(...Et,...st,...et,...Mt),ut.push(xt,xt+1,xt+2,xt,xt+2,xt+3)},ft=wt/2,[w,Rt,Nt,F]=R.boks,[P,nt,$,ct]=R.topp,[b,v,L,Y,J]=R.plakat;V([-ft,0,0],[ft,0,0],[ft,3.2,0],[-ft,3.2,0]);for(let Et=0;Et<4;Et++){let st=Et*.35,et=st+.35;V([-ft,0,et],[ft,0,et],[ft,0,st],[-ft,0,st])}let dt=(Et,st,et,Mt)=>{V([-Et,st,0],[-Et,st,Mt],[-Et,et,Mt],[-Et,et,0]),V([Et,st,Mt],[Et,st,0],[Et,et,0],[Et,et,Mt]),V([-Et,st,0],[Et,st,0],[Et,st,Mt],[-Et,st,Mt]),V([-Et,et,Mt],[Et,et,Mt],[Et,et,0],[-Et,et,0])};dt(w,Rt,Nt,F),V([-w,Rt,F],[w,Rt,F],[w,L,F],[-w,L,F]),V([-w,Y,F],[w,Y,F],[w,Nt,F],[-w,Nt,F]),V([-w,L,F],[b,L,F],[b,Y,F],[-w,Y,F]),V([v,L,F],[w,L,F],[w,Y,F],[v,Y,F]);let tt=z.length/3;V([b,L,J],[b,L,F],[b,Y,F],[b,Y,J]),V([v,L,F],[v,L,J],[v,Y,J],[v,Y,F]),V([b,L,F],[v,L,F],[v,L,J],[b,L,J]),V([b,Y,J],[v,Y,J],[v,Y,F],[b,Y,F]);let Z=z.length/3;dt(P,nt-.045,$,ct),V([-P,nt-.045,ct],[P,nt-.045,ct],[P,$,ct],[-P,$,ct]);{let Et=z.length/3,st=.175;z.push(0,$,st);for(let et=0;et<=24;et++){let Mt=et/24*Math.PI;z.push(.19*Math.cos(Mt),$+.19*Math.sin(Mt),st)}for(let et=1;et<=24;et++)ut.push(Et,Et+et,Et+et+1)}let j=new we;j.setAttribute("position",new Re(z,3)),j.setAttribute("uv",new Re(Float32Array.from({length:z.length/3*2},(Et,st)=>st%2===0&&st/2>=tt&&st/2<Z?1:0),2)),j.setIndex(ut);let vt=new We(v-b,Y-L).translate((b+v)/2,(L+Y)/2,J),[Pt,I,it,pt,lt]=R.skilt,gt=new We(I-Pt,pt-it).translate(0,(it+pt)/2,lt+.002),yt=Yt+Ro.replace(Un,"")+`varying vec2 u;varying vec3 w;uniform sampler2D tx,sst;uniform float tid,cx,stp,str,har;
   void main(){vec2 q=vec2(u.x,(u.y*${Le}.+${qi}.)/${Le+qi}.);vec2 e=smoothstep(vec2(.040,.027),vec2(.042,.0285),u)*smoothstep(vec2(.040,.027),vec2(.042,.0285),1.-u);vec3 a=vec3(.80,.72,.55);if(har>.5&&e.x*e.y>.0){vec3 s=film(u,.68,tid);s=s/(1.+s*.22);a=mix(a,s*.98,e.x*e.y);}
    vec4 z=texture2D(tx,q,-.5);a=mix(a,pow(z.rgb,vec3(2.2)),z.a);float pn=fbm(u*vec2(46.,68.))*.5+vn(u*vec2(420.,620.))*.5;a*=.90+.18*pn;float br=min(abs(u.y-.5),min(abs(u.y-.25),abs(u.y-.75)));a*=1.-.10*smoothstep(.0035,.0,br)+.06*smoothstep(.0,.004,br)*smoothstep(.008,.004,br);   // svake brettemerker
    if(stp>.001){vec2 k=u-vec2(.5,.47);k.y*=1.471;float c=cos(-.21),s=sin(-.21);k=mat2(c,s,-s,c)*k/str;vec2 m=k/vec2(.80,.27)+.5;if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){float i=texture2D(sst,m).r*stp*(.72+.28*smoothstep(.32,.55,fbm(m*vec2(26.,9.))));a=mix(a,vec3(.62,.018,.022),i*.94);}}
    vec3 li=lys(-.6);vec3 o=a*li*1.30;
    // glasset: skr\xE5 gjenskinn som glir n\xE5r du g\xE5r forbi
    float r=(w.x-cx);float f=.04+.55*pow(clamp(abs(r)*.42,0.,1.),2.);float b=smoothstep(.10,.0,abs(fract(u.x*.55+u.y*.38-r*.75+.1)-.5)-.10)*.6+smoothstep(.03,.0,abs(fract(u.x*.55+u.y*.38-r*.75+.1)-.72)-.02)*.35;o+=vec3(.75,.85,1.)*b*(.010+.030*f)*kb+vec3(1.,.72,.42)*exp(-(1.-u.y)*26.)*L*.10;gl_FragColor=vec4(o,1.);}`,kt=Yt+`varying vec2 u;varying vec3 w;uniform sampler2D tx;void main(){float i=texture2D(tx,vec2(u.x,u.y*${qi}./${Le+qi}.),-.5).a;vec3 c=lys(-.6);gl_FragColor=vec4(c*mix(vec3(1.),vec3(.11,.003,.005),i),1.);}`,mt=Yt+"varying vec2 u;varying vec3 w;void main(){vec3 c=lys(-.4);if(u.x>.5)c=vec3(.022,.009,.007)*kb+vec3(1.,.55,.26)*L*(.10+.35*smoothstep(1.2,1.85,l.y));if(l.z>.3)c*=1.-.55*smoothstep(.45,1.1,l.z);gl_FragColor=vec4(c,1.);}";for(let Et=0;Et<S;Et++){let st={...T,L:{value:0},Lv:{value:0},Lh:{value:0}},et=E.lag(),Mt=new Rn(et);Mt.colorSpace=He,Mt.premultiplyAlpha=!1,Mt.generateMipmaps=!0,Mt.minFilter=ke,Mt.anisotropy=8;let xt={...st,tx:{value:Mt},...A.uni(),tid:{value:0},stp:{value:0},str:{value:1},har:{value:0}},Ft=new vn,oe=new de(j,new pe({uniforms:st,vertexShader:ce,fragmentShader:mt,side:2})),le=new de(vt,new pe({uniforms:xt,vertexShader:ce,fragmentShader:yt})),Qt=new de(gt,new pe({uniforms:xt,vertexShader:ce,fragmentShader:kt}));for(let ue of[oe,le,Qt])ue.frustumCulled=!1,Ft.add(ue);f.add(Ft),x.push({gr:Ft,u:st,pu:xt,c:et,tx:Mt,n:null})}if(!l){let Et=h?120:50,st=new Float32Array(Et*4);for(let xt=0;xt<Et*4;xt++)st[xt]=Nn(xt,11);let et=new we;et.setAttribute("position",new xe(new Float32Array(Et*3),3)),et.setAttribute("r",new xe(st,4));let Mt=_.stv=new An(et,new pe({...xg,uniforms:{t:T.t,cx:{value:0},k:{value:0},px:{value:900}},vertexShader:"uniform float t,px,cx,k;attribute vec4 r;varying float a;void main(){float X=mod(r.x*4.-cx+sin(t*.2+r.w*40.)*.08,4.)-2.;vec3 p=vec3(cx+X,mix(.4,2.3,fract(r.y-t*.010*(.4+r.w))),mix(.22,1.1,r.z)+cos(t*.17+r.x*30.)*.05);vec4 m=viewMatrix*vec4(p,1.);a=k*(.12+exp(-X*X*7.)*(.3+p.y*.5))*(.25+.75*r.w*r.w)*(.5+.5*sin(t*(.6+r.x)+r.w*60.));gl_PointSize=min(px*.012,px*(.0024+.0034*r.w*r.w)/-m.z);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.74,.44)*a*smoothstep(1.,.15,r),1.);}"}));Mt.frustumCulled=!1,Mt.renderOrder=5,f.add(Mt)}{let Et=document.createElement("canvas");Et.width=640,Et.height=216;let st=Et.getContext("2d");_.stT=new Rn(Et),_.stT.generateMipmaps=!0,_.stT.minFilter=ke,_.stTegn=et=>{st.fillStyle="#000",st.fillRect(0,0,640,216),st.strokeStyle=st.fillStyle="#fff",st.lineWidth=15,st.strokeRect(18,18,604,180),st.lineWidth=5,st.strokeRect(36,36,568,144),st.textAlign="center";let Mt=136;do st.font=`800 ${Mt}px ${g}`,Mt-=4;while(st.measureText(et).width>520);st.fillText(et,320,108+Mt*.35),_.stT.needsUpdate=!0},_.stTegn("VIL SE"),T.sst.value=_.stT}return Ct(),_.klar=!0,bt(!0),c.r.compile(f,d),(r||i.utenIntro)&&(a.inn=1,a.b=1),U(),a.on&&!a.raf&&(a.raf=requestAnimationFrame(Xt)),_})();function U(){a.vaken=performance.now()+(r?1500:26e3),_.klar&&a.on&&!a.raf&&(a.sist=performance.now(),a.raf=requestAnimationFrame(Xt))}function D(){a.on||(a.on=!0,a.ny=!0,U())}function k(){a.on=!1}function G(){a.on=!1,cancelAnimationFrame(a.raf),c.kast()}function X(At,_t){u.length=0,u.push(...At.map(Bt=>({...Bt,h:(Bt.hue||0)%360/360,t0:Nn(Bt.hue||1,4)*60}))),y=u.map(()=>({L:0,m:0,bl:0,t:0})),x.forEach(Bt=>Bt.n=null),a.st=a.te=null,_t!==void 0&&(a.pos=a.x=_t),a.midt=-9,_.klar&&bt(!0),U()}function H(At){a.pos=At,U()}function ot(At){_.klar&&(_.stTegn(At),a.st={i:Math.round(a.pos),t:0,slo:!1},U())}function q(At){return x[(At%S+S)%S]}function ht(At,_t){let Bt=u[At];if(!Bt||(Bt.r=_t,!_.klar))return;let Gt=q(At);Gt.n===At&&(r||!_t?(E.tegn(Gt.c,Bt),Gt.tx.needsUpdate=!0):(E.tegn(Gt.c,Bt,0),Gt.tx.needsUpdate=!0,a.te={i:At,t:-.75}),U())}function bt(At){let _t=Math.round(a.x),Bt=(S-1)/2;for(let Gt=-Bt;Gt<=Bt;Gt++){let Vt=_t+Gt,me=x[(Vt%S+S)%S];if(me.n===Vt&&!At)continue;me.n=Vt,me.gr.position.x=Vt*R.BW;let $t=u[Vt];if(E.tegn(me.c,$t||null),me.tx.needsUpdate=!0,me.pu.har.value=$t?1:0,$t&&A.sett(me.pu,$t.bilde,$t.speil,$t.h),!At)break}}function Ct(){let At=t.clientWidth,_t=t.clientHeight;!At||!_t||(a.as=At/_t,c.str(At,_t),a.w=At,a.h=_t,zt(),i.plass&&i.plass(_.steg_))}function zt(){let At=a.as,_t=Math.min(2.62,Math.max(1.84,1.16/At)),Bt=2.375;a.vh=_t,a.cy=Bt-_t/2,_.steg_=R?R.BW/(_t*At)*a.w:a.w*.8}function at(At){let _t=1-Math.exp(-At*4),Bt=jt(a.mus[0]+In[0],-1,1),Gt=jt(a.mus[1]+In[1],-1,1),Vt=Math.abs(Bt-a.g[0])+Math.abs(Gt-a.g[1]);a.g[0]+=(Bt-a.g[0])*_t,a.g[1]+=(Gt-a.g[1])*_t;let me=a.x*R.BW,$t=jt(a.v*.16,-1,1),wt=Math.abs($t),Yt=R.DIST-.2*(1-a.zo||0);a.zo=a.zo===void 0?1:a.zo,a.zo+=((wt>.06||a.inn<1?1:0)-a.zo)*(1-Math.exp(-At*2.6));let ce=r?0:1,z=R.DIST-.22*(1-a.zo)+.1*(1-Ln(0,1,a.inn)),ut=a.rist*a.rist;return d.position.set(me+a.g[0]*.1+ce*Math.sin(a.t*.33)*.008+Math.sin(a.t*83)*ut*.01,R.CAMZ+(a.cy-R.CAMZ)*.35-a.g[1]*.04+ce*Math.abs(Math.sin(a.x*Math.PI*2))*.01*wt+Math.sin(a.t*97)*ut*.012,z),d.lookAt(me+$t*.16+a.g[0]*.012,a.cy,.1),d.rotateZ(-$t*.006),d.fov=2*Math.atan(a.vh/2/(R.DIST-.12))*180/Math.PI,d.aspect=a.as,d.updateProjectionMatrix(),d.updateMatrixWorld(),Vt>.02||Math.abs((wt>.06?1:0)-a.zo)>.03}function St(At){a.t+=At;let _t=!1,Bt=(wt,Yt,ce)=>wt+(Yt-wt)*(1-Math.exp(-At*ce));a.ny&&(a.ny=!1,!r&&!i.utenIntro&&(a.inn=0,a.b=.12,y.forEach(wt=>{wt.L=0,wt.m=0}),a.midt=-9)),a.inn<1&&(a.inn=Math.min(1,a.inn+At/1.1),_t=!0),a.b=Bt(a.b,a.mb,2.2);let Gt=a.x;a.x=r?a.pos:Bt(a.x,a.pos,16),a.v=Bt(a.v,(a.x-Gt)/At,12),(Math.abs(a.pos-a.x)>8e-4||Math.abs(a.v)>.01)&&(_t=!0);for(let wt=0;wt<S;wt++)bt(!1);let Vt=jt(Math.round(a.x),0,Math.max(0,u.length-1)),me=Math.abs(a.v)<3.2&&a.inn>.32;if(Vt!==a.midt&&me){let wt=a.midt;a.midt=Vt,y.forEach((ce,z)=>ce.m=z===Vt?1:0);let Yt=y[Vt];Yt&&(Yt.bl=r?0:.34,o("tenn",wt===-9))}y.forEach((wt,Yt)=>{let ce=Math.abs(Yt-a.x);wt.bl>0&&(wt.bl-=At,_t=!0);let z=wt.bl>0?Math.sin(a.t*74+Yt)>.05?1.15:.12:1,ut=wt.m*(1-Ln(.62,1,ce));wt.v=ut*z,wt.L=wt.v>wt.L?Bt(wt.L,wt.v,26):Bt(wt.L,wt.v,wt.bl>0?40:6),Math.abs(wt.L-wt.v)>.02&&(_t=!0),wt.t+=At*(r?0:wt.m?1:0)});let $t=wt=>y[wt]?y[wt].L:0;if(a.rist=Math.max(0,a.rist-At*3.2),a.st){let wt=a.st;wt.t+=At,!wt.slo&&wt.t>.15&&(wt.slo=!0,a.rist=.55,o("stempel")),_t=_t||wt.t<.6}if(a.te){let wt=a.te,Yt=q(wt.i),ce=u[wt.i];if(wt.t+=At,_t=!0,!ce||Yt.n!==wt.i)a.te=null;else if(wt.t>0){let z=jt(wt.t/.17);E.tegn(Yt.c,ce,Dn(2.1,1,z*z)),Yt.tx.needsUpdate=!0,z>=1&&(a.te=null,a.rist=.6,o("terning",ce.r))}}for(let wt of x){let Yt=wt.n;wt.u.L.value=$t(Yt),wt.u.Lv.value=$t(Yt-1),wt.u.Lh.value=$t(Yt+1);let ce=u[Yt];wt.pu.bp.value.set(jt((Yt-a.x)*1.5-a.g[0]*1.3,-1.6,1.6),a.g[1]*1.2),ce&&(wt.pu.tid.value=ce.t0+(y[Yt]?y[Yt].t:0));let z=a.st&&a.st.i===Yt?a.st:null;wt.pu.stp.value=z?Ln(.02,.12,z.t)*(z.slo?1:.55):0,wt.pu.str.value=z?Dn(1.9,1,Ln(0,.15,z.t)):1}if(T.t.value=a.t,T.kb.value=a.b*.62,T.cx.value=d.position.x,_.stv){let wt=_.stv.material.uniforms;wt.cx.value=a.x*R.BW,wt.k.value=.3*$t(Vt),wt.px.value=c.px*1.8}return at(At)&&(_t=!0),_t}function Dt(){c.U.gl.value=.05,c.U.vi.value=.4,c.U.ek.value=1.05,c.U.tid.value=a.t%100,c.tegn(f,d)}let Ht=0,Tt=0;function Xt(At){if(a.raf=0,!a.on||!_.klar)return;if(!a.akt&&At-a.sist<(l?64:39)){a.raf=requestAnimationFrame(Xt);return}let _t=At-a.sist;a.sist=At;let Bt=Math.max(.001,Math.min(.05,_t/1e3));for(;Bt>0;)a.akt=St(Math.min(.02,Bt)),Bt-=.02;Dt(),a.akt&&_t<200&&(Ht+=_t,++Tt>=45&&(Ht/Tt>30&&(c.kutt||1)>.3&&(c.kutt=(c.kutt||1)*.7,Ct()),Ht=Tt=0)),!(At>a.vaken&&!a.akt)&&(a.raf=requestAnimationFrame(Xt))}return addEventListener("pointermove",At=>{if(!a.on||!_.klar||At.pointerType!=="mouse")return;let _t=e.getBoundingClientRect();At.clientY>_t.bottom+80||(a.mus=[jt((At.clientX-_t.left-_t.width/2)/innerWidth*1.8,-1,1),jt((At.clientY-_t.top-_t.height/2)/innerHeight*1.4,-1,1)],U())},{passive:!0}),t.addEventListener("pointerdown",U,{passive:!0}),new ResizeObserver(()=>{(t.clientWidth!==a.w||t.clientHeight!==a.h)&&(Ct(),U())}).observe(t),e.addEventListener("webglcontextlost",At=>{At.preventDefault(),k(),i.tapt&&i.tapt()}),_}var Ii=(i,t,e)=>new W(i,t,e),qe=13,Xi=3,Lo=qe*Xi,uc=.196,Do=.268,fc=.432,dc=.2295,Pu=.15,yr=.296,Wn=.111,Yi=430/560,Mr=" ABCDEFGHIJKLMNOPQRSTUVWXYZ\xC6\xD8\xC5\xC4\xD6\xDC\xC90123456789.,:;!?'-&+/()%\u2605\u2026",Li=8,Iu={transparent:!0,depthWrite:!1,blending:Cn,blendSrc:Je,blendDst:Je},Lu="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function pc(i){i=String(i||"").normalize("NFC").toUpperCase().replace(/[’‘`]/g,"'").replace(/[–—]/g,"-"),i=[...i].map(n=>Mr.includes(n)?n:n.normalize("NFD").replace(/[\u0300-\u036f]/g,"")||" ").map(n=>Mr.includes(n)?n:" ").join("").replace(/\s+/g," ").trim();let t=[],e="";for(let n of i.split(" ")){for(;n.length>qe;)e&&(t.push(e),e=""),t.push(n.slice(0,qe-1)+"-"),n=n.slice(qe-1);e?(e+" "+n).length<=qe?e+=" "+n:(t.push(e),e=n):e=n}for(e&&t.push(e),t.length>Xi&&(t.length=Xi,t[Xi-1]=t[Xi-1].slice(0,qe-1).trimEnd()+"\u2026"),t.length===1&&t.unshift("");t.length<Xi;)t.push("");return t.map(n=>{let s=Math.floor((qe-n.length)/2);return(" ".repeat(s)+n).padEnd(qe)}).join("")}function Sg(i){let t=document.createElement("canvas"),e=128,n=232;t.width=e*Li,t.height=n*Li;let s=t.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t.width,t.height),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="alphabetic",[...Mr].forEach((o,l)=>{let h=l%Li*e,c=Math.floor(l/Li)*n;s.save(),s.beginPath(),s.rect(h+2,c+2,e-4,n-4),s.clip(),s.translate(h+e/2,c+n/2+59),s.font=`800 166px ${i}`;let f=s.measureText(o).width;s.scale(Math.min(.86,104/f),1),s.fillText(o,0,0),s.restore()});let r=new Rn(t);return r.generateMipmaps=!0,r.minFilter=ke,r.anisotropy=8,r}var mc=class{constructor(){let t=[],e=[],n=[];for(let r=0;r<Lo;r++)for(let o=0;o<3;o++){let l=t.length/3;for(let[h,c]of[[-1,0],[1,0],[-1,1],[1,1]])t.push(h,c,0),e.push(r,o);n.push(l,l+1,l+2,l+1,l+3,l+2)}let s=new we;s.setAttribute("position",new Re(t,3)),s.setAttribute("k",new Re(e,2)),s.setIndex(n),this.C=Array.from({length:Lo},()=>new fe(0,0,1,0)),this.U={C:{value:this.C},t:{value:null},ls:{value:1},lb:{value:1}},this.m=new de(s,new pe({side:2,transparent:!0,uniforms:this.U,vertexShader:`uniform vec4 C[${Lo}];attribute vec2 k;varying vec2 g,q,w;varying float s,vk,vp;varying vec3 n;
   void main(){int i=int(k.x+.5);vec4 c=C[i];float kol=mod(k.x,${qe}.),rad=floor(k.x/${qe}.);vec2 o=vec2((kol-${(qe-1)/2}.)*${(2*uc/qe).toFixed(5)},${((Do+fc)/2).toFixed(4)}+(1.-rad)*${((fc-Do)/Xi).toFixed(5)});float H=.0251,gl=.0004,a=0.;vec3 p=vec3(position.x*.0139,0.,0.);float r=gl+position.y*(H-gl);n=vec3(0.,0.,1.);
    if(k.y<.5){p.y=r;s=c.y;g=vec2(position.x,position.y);}else if(k.y<1.5){p.y=-r;s=c.x;g=vec2(position.x,-position.y);}
    else{a=c.z*3.14159;p.y=r*cos(a);p.z=r*sin(a)+.0006;if(a<1.5708){s=c.x;g=vec2(position.x,position.y);n=vec3(0.,-sin(a),cos(a));}else{s=c.y;g=vec2(position.x,-position.y);n=vec3(0.,sin(a),-cos(a));}}
    p.xy+=o;p.z+=.1335;q=vec2(position.x,position.y);w=p.xy;vk=k.y;vp=c.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:Un+`uniform sampler2D t;uniform float ls,lb;varying vec2 g,q,w;varying float s,vk,vp;varying vec3 n;
   void main(){vec2 e=vec2((1.-abs(q.x))*.0139,(1.-q.y)*.0247);vec2 z=max(.0030-e,0.);float d=.0030-length(z);float A=smoothstep(0.,.0007,d);if(vk>1.5&&vp>=.999)discard;if(A<.02)discard;
    float si=floor(s+.5);vec2 uv=vec2((mod(si,${Li}.)+.5+g.x*.455)/${Li}.,1.-(floor(si/${Li}.)+.5-g.y*.455)/${Li}.);float ink=texture2D(t,uv,-.6).r;
    float st=vn(g*vec2(40.,70.)+si*9.),pl=vn(g*vec2(3.,5.)+w*90.);vec3 c=mix(vec3(.0125,.0100,.0098)*(1.+.5*pl),vec3(.93,.80,.57)*(.90+.12*st),ink*smoothstep(.02,.30,ink));
    float df=max(0.,dot(n,normalize(vec3(0.,.62,.78)))),y=(w.y-${Do})/${(fc-Do).toFixed(3)};float ao=smoothstep(0.,.020,w.x+${uc})*smoothstep(0.,.020,${uc}-w.x);
    float sk=1.;if(vk>.5&&vk<1.5)sk=1.-.62*smoothstep(.45,1.,vp)*step(vp,.998)*smoothstep(1.1,.0,q.y);if(vk<.5)sk=1.-.55*(1.-smoothstep(0.,.55,vp));
    vec3 L=vec3(1.,.70,.42)*ls*(1.05+.95*smoothstep(.1,1.,y))*df*1.55+vec3(.62,.72,1.)*lb*.42*(.35+.65*n.z);float sp=pow(max(0.,dot(n,normalize(vec3(0.,.33,.94)))),24.);
    vec3 o=c*L*sk*(.55+.45*ao);o+=vec3(1.,.72,.45)*ls*sp*.030*(1.-ink)*sk*(.5+pl);o+=c*ink*.16*ls;o*=mix(.35,1.,smoothstep(0.,.05,q.y+.012));o+=vec3(.9,.6,.3)*.05*ls*smoothstep(.0011,.0004,e.y)*step(.0011,e.x);gl_FragColor=vec4(o,A);}`})),this.m.frustumCulled=!1,this.m.renderOrder=3,this.f=Array.from({length:Lo},(r,o)=>({cur:0,nxt:0,p:1,d:.08,maal:0,rest:0,vent:0,rull:!1})),this.i=0,this.klar=null}rnd(){return this.i++,1+Math.floor(Nn(this.i,5)*26)}skriv(t,e){let n=pc(t);this.tekst=t,this.f.forEach((s,r)=>{let o=Math.max(0,Mr.indexOf(n[r]));s.maal=o,s.rull=!1;let l=r%qe,h=Math.floor(r/qe);e?(s.cur=s.nxt=o,s.p=1,s.rest=0,s.vent=0):(s.vent=l*.03+h*.07,s.rest=s.cur===o&&o===0?0:s.cur===o?1:2+Math.floor(Nn(r+this.i,3)*3))})}rull(){this.f.forEach((t,e)=>{t.rull=!0,t.vent=e%qe*.012+Math.floor(e/qe)*.03})}land(t){let e=pc(t);return this.tekst=t,new Promise(n=>{this.klar=n,this.f.forEach((s,r)=>{s.maal=Math.max(0,Mr.indexOf(e[r])),s.slutt=r%qe*.048+Math.floor(r/qe)*.13+Nn(r,this.i)*.05,s.lander=!0})})}get opptatt(){return this.f.some(t=>t.p<1||t.rest>0||t.rull)}steg(t){let e=0,n=0,s=0;if(this.f.forEach((r,o)=>{if(r.lander&&(r.slutt-=t,r.slutt<=0&&(r.lander=!1,r.rull=!1,r.rest=2)),r.vent>0)return r.vent-=t,this.sett(o);if(r.p>=1&&(r.rull||r.rest>0)){let l;r.rull?l=Nn(o+this.i,9)<.12?0:this.rnd():(r.rest--,l=r.rest>0?this.rnd():r.maal),l===r.cur&&!r.rull&&r.rest<=0?r.rest=0:(r.nxt=l,r.p=0,r.t=0,r.d=r.rull?.062+Nn(o,2)*.02:r.rest>0?.075:.15,r.siste=!r.rull&&r.rest<=0)}if(r.p<1){r.t+=t;let l=r.t/r.d;l>=1?(r.p=1,r.cur=r.nxt,e++,n+=o%qe/qe*2-1,r.siste&&s++):r.p=Math.min(.997,l*l*(1.12-.12*l))}this.sett(o)}),this.klar&&!this.f.some(r=>r.lander||r.rull||r.rest>0||r.p<1)){let r=this.klar;this.klar=null,r()}return[e,e?n/e*.6:0,s]}sett(t){let e=this.f[t];this.C[t].set(e.cur,e.p<1?e.nxt:e.cur,e.p<1?e.p:1,0)}};function bg(i,t){let e=document.createElement("canvas");e.width=1680,e.height=630;let n=e.getContext("2d"),s=document.createElement("canvas");s.width=s.height=256;{let l=s.getContext("2d"),h=l.createImageData(256,256);for(let c=0;c<h.data.length;c+=4){let f=Math.random();h.data[c]=112,h.data[c+1]=74,h.data[c+2]=34,h.data[c+3]=f*f*46}l.putImageData(h,0,0)}let r="#8f1420",o="#24110f";return{c:e,tegn(l){n.setTransform(3,0,0,3,0,0),n.globalCompositeOperation="source-over",n.clearRect(0,0,560,210),n.save(),n.beginPath(),n.rect(0,0,560,210),n.clip();let d=(T,A,S,m,y="left",N)=>{n.font=m,n.textAlign=y,n.textBaseline="alphabetic",n.fillText(T,A,S,N)};n.fillStyle="#f3e4c6",n.fillRect(0,0,430,210),n.fillStyle="#ecd6ad",n.fillRect(430,0,130,210),n.save(),n.strokeStyle="rgba(143,20,32,.085)",n.lineWidth=1,n.beginPath();for(let T=0;T<9;T++)for(let A=-1;A<16;A++){let S=A*38+T%2*19,m=210-T*19+14;for(let y of[19,14.5,10,5])n.moveTo(S+y,m),n.arc(S,m,y,0,Math.PI,!0)}n.stroke(),n.restore(),n.strokeStyle=r,n.lineWidth=1.6,n.strokeRect(7,7,416,196),n.lineWidth=.6,n.strokeRect(10.5,10.5,409,189),n.fillStyle=r,n.fillRect(10.5,10.5,409,31),n.fillStyle="#f6e2b4",d("KVELDO KINO",20,33,`800 20px ${i}`),d(l.serie?"KVELDENS SERIE":"KVELDENS FILM",411,32,`800 14px ${t}`,"right"),n.fillStyle=o;let a=58;n.font=`800 ${a}px ${i}`;let u=n.measureText(l.t).width,x=390;if(u>x&&u>x*1.45&&l.t.includes(" ")){let T=l.t.split(" "),A=1,S=1e9;for(let m=1;m<T.length;m++){let y=Math.max(n.measureText(T.slice(0,m).join(" ")).width,n.measureText(T.slice(m).join(" ")).width);y<S&&(S=y,A=m)}a=Math.min(37,a*x/S),d(T.slice(0,A).join(" "),20,81,`800 ${a}px ${i}`,"left",x),d(T.slice(A).join(" "),20,81+a*.98,`800 ${a}px ${i}`,"left",x)}else a=Math.min(a,a*x/u),d(l.t,20,86+a*.3,`800 ${Math.max(26,a)}px ${i}`,"left",x);n.strokeStyle=r,n.lineWidth=.8,n.setLineDash([]),n.beginPath(),n.moveTo(18,139),n.lineTo(412,139),n.stroke();let _=[["Start",l.start],["Ferdig ca.",l.slutt],["Pris",l.pris]];l.imdb&&_.push(["IMDb",l.imdb]),_.forEach(([T,A],S)=>{let m=_.length>3?[20,102,190,330][S]:20+S*132;n.fillStyle="#7a3a3c",d(T,m,159,`700 14px ${t}`),n.fillStyle=o,d(String(A??""),m,186,`800 23px ${t}`,"left",_.length>3?[78,84,132,66][S]:124)}),n.fillStyle=r,d("GJELDER",495,38,`800 15px ${t}`,"center"),d("2",495,82,`800 46px ${i}`,"center");let g=[...l.t].reduce((T,A)=>(T*31+A.charCodeAt(0))%99991,7)+7,p=()=>(g=g*16807%2147483647)/2147483647;n.fillStyle=o;let E=454;for(;E<536;){let T=1+Math.floor(p()*4);p()>.33&&n.fillRect(E,98,T,52),E+=T+1.6}n.fillStyle="#7a3a3c",d("Nr "+String(l.nr).padStart(4,"0"),495,172,`800 15px ${t}`,"center"),l.torn&&(n.save(),n.translate(430*.7,210*.52),n.rotate(-.17),n.globalAlpha=.86,n.strokeStyle=n.fillStyle="#a8720c",n.lineWidth=3.4,n.strokeRect(-92,-25,184,50),n.lineWidth=1,n.strokeRect(-87,-20,174,40),d("GOD FILM!",0,10,`800 28px ${i}`,"center"),n.restore()),n.globalCompositeOperation="multiply",n.save(),n.scale(.42,.42),n.fillStyle=n.createPattern(s,"repeat"),n.fillRect(0,0,560/.42,210/.42),n.restore();let R=n.createRadialGradient(560*.45,210*.45,210*.6,560*.45,210*.45,560*.62);R.addColorStop(0,"rgba(255,255,255,0)"),R.addColorStop(1,"rgba(150,98,44,.30)"),n.fillStyle=R,n.fillRect(0,0,560,210),n.globalCompositeOperation="destination-out";for(let T=13;T<202;T+=9.6)n.beginPath(),n.arc(430,T,2.1,0,7),n.fill();for(let T of[0,210])n.beginPath(),n.arc(430,T,9,0,7),n.fill();if(l.torn){n.beginPath(),n.moveTo(434,0);let T=0;for(let A=0;A<=210;A+=3.6,T++)n.lineTo(429+T*37%7*.62,A);n.lineTo(434,210),n.lineTo(560,210),n.lineTo(560,0),n.closePath(),n.fill()}n.restore()}}}var gc=class{constructor(t,e){this.T=bg(t,e);let n=this.tex=new Rn(this.T.c);n.colorSpace=en,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=ke;let s=this.mat=new Ei({map:n,bumpMap:n,bumpScale:.9,roughness:.82,side:2,alphaTest:.45,emissive:16777215,emissiveMap:n,emissiveIntensity:.07,envMapIntensity:1.75});this.g=new vn,this.a=this.del(0,Yi,30),this.b=this.del(Yi,1,12),this.g.add(this.a,this.b),this.sk=new de(new We(1,1),new pe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0},l:{value:0}},vertexShader:Lu,fragmentShader:`varying vec2 u;uniform float a,l;void main(){vec2 p=(u-.5)*vec2(${(yr+.1).toFixed(3)},${(Wn+.09).toFixed(3)});vec2 h=vec2(${(yr/2).toFixed(4)},${(Wn/2).toFixed(4)})*vec2(.97,1.);vec2 q=abs(p-vec2(0.,(1.-l)*${(Wn/2).toFixed(4)}))-h*vec2(1.,max(l,.01));float d=length(max(q,0.))+min(max(q.x,q.y),0.);float b=mix(.010,.034,cl(.5-p.y/${Wn.toFixed(3)}));gl_FragColor=vec4(.02,.004,.004,a*(1.-smoothstep(-b*.55,b,d))*smoothstep(.0,.012,${(Wn/2+.045).toFixed(3)}-p.y-.045+.004));}`.replace("void main","float cl(float x){return clamp(x,0.,1.);}void main")})),this.sk.renderOrder=4,this.p=0,this.maal=0,this.sv=0,this.svv=0,this.rp=0,this.loft=0,this.g.visible=!1,this.torn=!1,this.a.renderOrder=this.b.renderOrder=5}del(t,e,n){let s=new We(1,1,n,20),r=s.attributes.uv;for(let l=0;l<r.count;l++)r.setX(l,t+(e-t)*r.getX(l));let o=new de(s,this.mat);return o.frustumCulled=!1,o.userData={u0:t,u1:e},o}sett(t){this.f=t,this.torn=!!t.torn,this.T.tegn(t),this.tex.needsUpdate=!0,this.b.visible=!this.torn}punkt(t,e,n=Ii()){let s=Math.max(0,this.p-e)*Wn,r=s/Wn,o=(t-.5)*yr,l=.0055+.032*r*r+(1-this.p)*.05*r*r+this.sv*r*r+.003*Math.sin(t*5.2+.6)*r+.0012*Math.sin(t*13+e*4)*r,h=o,c=dc-s,f=Pu+.0105+l;if(t>=Yi-1e-4&&!this.torn&&(this.rp>.001||this.loft>.001)){let d=(Yi-.5)*yr,a=dc-this.p*Wn,u=h-d,x=c-a,_=-this.rp*.34,g=Math.cos(_),p=Math.sin(_),E=u*g-x*p,R=u*p+x*g;h=d+E*Math.cos(this.rp*.55),c=a+R,f+=E*Math.sin(this.rp*.55)+.01*this.loft+.012*this.rp*jt(x/Wn)}return n.set(h,c,f)}steg(t,e){let n=this.maal>this.p;if(n){this.pt=(this.pt||0)+t;let r=11,o=.062,l=Math.min(r,Math.floor(this.pt/o)),h=jt((this.pt/o-l)*1.9),c=Math.min(1,(l+vu(h))/r);l!==this.pq&&l<r&&(this.pq=l,e("trykker",l),this.svv+=.1),this.p=c,c>=1&&(this.p=this.maal=1,this.pt=0,this.pq=-1,this.svv+=.35,e("kutt"))}else this.maal<this.p?this.p=Math.max(0,this.p-t*5):(this.pt=0,this.pq=-1);this.svv+=(-this.sv*190-this.svv*5.5)*t,this.sv+=this.svv*t,this.g.visible=this.p>.012,this.sk.visible=this.g.visible;let s=Math.abs(this.svv)>.0015||Math.abs(this.sv)>2e-4;return n||this.maal<this.p||s}bygg(){if(!this.g.visible)return;let t=Ii();for(let n of[this.a,this.b]){let s=n.geometry.attributes.position,r=n.geometry.attributes.uv;for(let o=0;o<s.count;o++)this.punkt(r.getX(o),r.getY(o),t),s.setXYZ(o,t.x,t.y,t.z);s.needsUpdate=!0,n.geometry.computeVertexNormals(),n.geometry.computeBoundingSphere()}let e=this.sk;e.scale.set(yr+.1,Wn+.09,1),e.position.set(.004,dc-Wn/2-.01,Pu+.004),e.material.uniforms.a.value=.72*Math.min(1,this.p*2),e.material.uniforms.l.value=this.p}};function Eg(i){let{host:t,cv:e,base:n,niva:s="full",RM:r=!1,ev:o=()=>{}}=i,l=s==="lett",h=s==="full",c=new ni(e,s),f=new hn,d=new Fe(30,1,.05,20),a={on:!1,raf:0,t:0,sist:0,maks:0,b:0,s:0,l:0,f:0,mb:0,ms:0,ml:0,mf:0,mus:[0,0],g:[0,0],gy:[0,0],drag:null,ut:"hel",uT:0,cam:null,puls:0,fest:0,spak:0,sv:0,spM:0,spDrag:null,fast:!1,kutt:0,fn:.7,ff:.7,ft:new Kt(.78,.88,1),fm:new Kt(.78,.88,1),stem:new Kt(.8,.88,1),vaken:0,rist:0,traad:0,landet:0,intro:-1},u='"Shantell Sans",sans-serif',x="Figtree,sans-serif",_=new mc;f.add(_.m);let g=new gc(u,x);f.add(g.sk,g.g);let p={klar:!1,start:N,stop:C,dirty(){},spin:D,party:G,ticket:X,hideTicket:H,torn:ot,stubPos:ce,land:k,rull:!0,tekst:B,stemning:U,kast:q,st:a,M:c,sk:_,bi:g,tegn:Dt,steg:St,niva:s},E=new un,R=(z,ut=!0)=>new Promise((V,ft)=>E.load(n+z,w=>{w.colorSpace=He,w.generateMipmaps=ut,w.minFilter=ut?ke:Pe,w.anisotropy=4,V(w)},void 0,()=>ft(new Error(z)))),T=z=>{let ut=atob(z),V=new Uint8Array(ut.length);for(let ft=0;ft<ut.length;ft++)V[ft]=ut.charCodeAt(ft);return V.buffer},A=h?"":"-m";p.lastet=(async()=>{let z=await(await fetch(n+"scene.json")).json(),ut=fetch(n+"form.json").then(st=>{if(!st.ok)throw Error("form");return st.json()}),[V,ft,w,Rt,Nt,F,P,nt,$,ct,b]=await Promise.all([...["r-base","r-skilt","r-lampe","r-film","a-base","a-skilt","a-lampe","a-film","a-maske"].map(st=>R(st+A+".webp")),R("pano.webp",!1),ut]),v=T(b.dybde),L=T(b.automat),Y=T(b.pop);await Promise.all([document.fonts?.load('800 40px "Shantell Sans"'),document.fonts?.load("800 40px Figtree")]).catch(()=>{});let J=z.kam.m,dt=new Fe(z.kam.vf,z.kam.as_,.05,20),tt=new ae().set(...J.flat()),Z=new ae().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1);dt.matrixAutoUpdate=!1,dt.matrix.multiplyMatrices(Z,tt),dt.matrixWorld.copy(dt.matrix),dt.matrixWorldInverse.copy(dt.matrix).invert(),dt.updateProjectionMatrix();let j=new ae().multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),vt=p.U={b:{value:V},s:{value:ft},l:{value:w},f:{value:Rt},M:{value:new fe(...z.rom)},k:{value:new fe},kf:{value:new Kt},ks:{value:new Kt}},Pt="uniform sampler2D b,s,l,f;uniform vec4 M,k;uniform vec3 kf,ks;vec3 d(vec3 c){return pow(c,vec3(2.4));}vec3 lys(vec2 u,float o){return d(texture2D(b,u,o).rgb)*M.x*k.x+d(texture2D(s,u,o).rgb)*M.y*ks+d(texture2D(l,u,o).rgb)*M.z*k.z+d(texture2D(f,u,o).rgb)*M.w*kf;}";{let[st,et]=z.dybde,Mt=new Uint16Array(v),xt=Math.tan(z.kam.vf*Math.PI/360),Ft=xt*z.kam.as_,oe=new Float32Array((st+1)*(et+1)*3),le=new Float32Array((st+1)*(et+1)*2),Qt=[],ue=Ii();for(let Se=0;Se<=et;Se++)for(let Oe=0;Oe<=st;Oe++){let De=Se*(st+1)+Oe,Ae=Mt[De]/8192;ue.set((Oe/st*2-1)*Ft*Ae,(Se/et*2-1)*xt*Ae,-Ae).applyMatrix4(dt.matrixWorld),oe.set([ue.x,ue.y,ue.z],De*3),le.set([Oe/st,Se/et],De*2),Oe<st&&Se<et&&Qt.push(De,De+1,De+st+2,De,De+st+2,De+st+1)}let re=new we;re.setAttribute("position",new xe(oe,3)),re.setAttribute("uv",new xe(le,2)),re.setIndex(Qt);let _e=new de(re,new pe({uniforms:vt,vertexShader:Lu,fragmentShader:Pt+"varying vec2 u;void main(){gl_FragColor=vec4(lys(u,-.3),1.);}",side:2}));_e.frustumCulled=!1,_e.renderOrder=0,f.add(_e)}{let st=new Uint32Array(L,0,2),et=new Float32Array(L,8,6),Mt=new Uint16Array(L,32,st[0]*3),xt=new Float32Array(st[0]*3);for(let _e=0;_e<Mt.length;_e++)xt[_e]=et[_e%3]+Mt[_e]/65535*et[3+_e%3];let Ft=new we;Ft.setAttribute("position",new xe(xt,3)),Ft.setIndex(new xe(new Uint16Array(L,32+st[0]*6,st[1]),1));let[oe,le,Qt,ue]=z.kutt,re=new de(Ft,new pe({transparent:!0,uniforms:{...vt,b:{value:Nt},s:{value:F},l:{value:P},f:{value:nt},a:{value:$},M:{value:new fe(...z.aut)},P:{value:j},r:{value:new fe(oe,Qt,1/(le-oe),1/(ue-Qt))}},vertexShader:"varying vec4 q;uniform mat4 P;void main(){q=P*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Pt+"uniform sampler2D a;uniform vec4 r;varying vec4 q;void main(){vec2 u=((q.xy/q.w*.5+.5)-r.xy)*r.zw;float A=texture2D(a,u,-.5).r;if(A<.06)discard;gl_FragColor=vec4(lys(u,-.5),A);}"}));re.frustumCulled=!1,re.renderOrder=1,f.add(re),p.aut=re}{let st=new hn,et=new de(new ys(8,48,24),new pe({side:1,uniforms:{t:{value:ct},m:{value:z.pano}},vertexShader:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 w;uniform sampler2D t;uniform float m;void main(){vec3 d=normalize(w);gl_FragColor=vec4(pow(texture2D(t,vec2(.5+atan(d.x,-d.z)/6.28318,.5+asin(d.y)/3.14159)).rgb,vec3(2.4))*m,1.);}"}));st.add(et);for(let[xt,Ft,oe,le,Qt,ue]of[[-1.5,1.7,1.9,1.1,[.5,.62,1],4.5],[1.7,1.5,1.2,.8,[.62,.52,1],5],[0,2.3,1.8,1.2,[1,.8,.62],3.6],[.1,1.9,-.75,.5,[.45,.6,1],8],[-.5,1.15,1.3,.5,[1,.86,.7],5.5]]){let re=new de(new We(le,le),new xs({color:new Kt(...Qt.map(_e=>_e*ue)),side:2}));re.position.set(xt,Ft-.36,oe-.37),re.lookAt(0,0,0),st.add(re)}let Mt=new Cs(c.r);f.environment=Mt.fromScene(st,.012,.05,20).texture,Mt.dispose()}let I=p.pl=new Ss(16763030,0,1.6,1.7);I.position.set(0,.462,.255),f.add(I);let it=p.p2=new Ss(12900607,0,4,1.4);it.position.set(.8,.75,-.9),f.add(it);let pt=p.sp=new vn;pt.position.set(.2705,.335,.055);let lt=new Ei({color:14129736,metalness:1,roughness:.24}),gt=new js({color:8129042,roughness:.16,clearcoat:1,clearcoatRoughness:.04,metalness:0}),yt=new vn;yt.rotation.z=-.17,pt.add(yt),p.ar=yt;let kt=(st,et,Mt,xt,Ft)=>{let oe=new de(new _s(st,et,Mt,28),Ft);return oe.position.y=xt,yt.add(oe),oe};kt(.0048,.0066,.142,.071,lt),kt(.0092,.0092,.007,.01,lt),kt(.008,.0066,.01,.14,lt),kt(.0108,.0108,.0035,.1465,lt);let mt=new de(new _s(.0165,.0175,.012,40),lt);mt.rotation.z=Math.PI/2,pt.add(mt);let Et=p.ku=new de(new ys(.0205,48,32),gt);Et.position.y=.1665,yt.add(Et),pt.traverse(st=>{st.renderOrder=2}),f.add(pt);{let st=new Uint32Array(Y,0,1)[0],et=4,Mt=[];for(let le=0;le<st;le++){let Qt=new Uint32Array(Y,et,2);et+=8;let ue=new we,re=new Float32Array(Y,et,Qt[0]*3);et+=Qt[0]*12;let _e=new Float32Array(Y,et,Qt[0]*3);et+=Qt[0]*12;let Se=new Uint32Array(Y,et,Qt[1]);et+=Qt[1]*4,ue.setAttribute("position",new xe(re,3)),ue.setAttribute("normal",new xe(_e,3)),ue.setIndex(new xe(Se,1));let Oe=0;for(let Ae=0;Ae<Qt[0];Ae++)Oe=Math.max(Oe,Math.hypot(re[Ae*3],re[Ae*3+1],re[Ae*3+2]));let De=new Float32Array(Qt[0]*3);for(let Ae=0;Ae<Qt[0];Ae++){let dn=Ln(.42,.92,Math.hypot(re[Ae*3],re[Ae*3+1],re[Ae*3+2])/Oe);De.set([Dn(.8,1,dn),Dn(.58,.96,dn),Dn(.26,.84,dn)],Ae*3)}ue.setAttribute("color",new xe(De,3)),Mt.push(ue)}let xt=new Ei({color:16773330,roughness:.74,vertexColors:!0,envMapIntensity:1.35}),Ft=h?14:l?5:9;p.pk=Mt.map(le=>{let Qt=new Mi(le,xt,Ft);return Qt.frustumCulled=!1,Qt.count=0,Qt.renderOrder=6,f.add(Qt),Qt}),p.pn=Ft*Mt.length;let oe=p.ps=new Mi(new We(.052,.052).rotateX(-Math.PI/2),new pe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;varying float a;void main(){u=uv*2.-1.;vec4 p=instanceMatrix*vec4(position,1.);a=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*modelViewMatrix*p;}",fragmentShader:"varying vec2 u;varying float a;void main(){float r=length(u);gl_FragColor=vec4(.01,.004,.002,.78*a*pow(max(0.,1.-r),1.5));}"}),p.pn);oe.frustumCulled=!1,oe.count=0,oe.renderOrder=5,f.add(oe),p.P=[]}{let st=new we,et=[],Mt=[];for(let Ft=0;Ft<11;Ft++)et.push((Ft-5)*.0425,.4535,.189),Mt.push(Ft);st.setAttribute("position",new Re(et,3)),st.setAttribute("i",new Re(Mt,1));let xt=p.hal=new An(st,new pe({...Iu,depthTest:!1,uniforms:{t:{value:0},k:{value:1},f:{value:0},px:{value:900}},vertexShader:"attribute float i;uniform float t,k,f,px;varying float a;void main(){float w=pow(.5+.5*cos((i-5.)*1.05*sign(i-4.9)-t*9.),6.);a=k*(.10+f*(.15+1.9*w));vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=px*(.060+.05*f*w)/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.7,.95,.42)*a*(exp(-r*r*9.)+.35*exp(-r*3.5))*smoothstep(1.,.6,r),1.);}"}));xt.frustumCulled=!1,xt.renderOrder=8,f.add(xt)}if(!l){let st=h?150:60,et=new Float32Array(st*4);for(let Ft=0;Ft<st*4;Ft++)et[Ft]=Nn(Ft,3);let Mt=new we;Mt.setAttribute("position",new xe(new Float32Array(st*3),3)),Mt.setAttribute("r",new xe(et,4));let xt=p.stv=new An(Mt,new pe({...Iu,uniforms:{t:{value:0},px:{value:900},l:{value:0},c:{value:new Kt}},vertexShader:"uniform float t,px,l;attribute vec4 r;varying float a;void main(){vec3 p=vec3(mix(-.75,.80,r.x),mix(.05,1.02,fract(r.y+t*.006*(r.w-.35))),mix(-.8,.75,r.z));p+=vec3(sin(t*.17+r.w*40.),cos(t*.13+r.x*30.),sin(t*.11+r.y*50.))*.045;vec4 m=modelViewMatrix*vec4(p,1.);float b=exp(-pow((p.x-.42+p.z*.35)*2.6,2.));a=l*(.10+1.1*b)*(.25+.75*r.w*r.w)*(.55+.45*sin(t*(.6+r.x)+r.w*60.));gl_PointSize=min(px*.05,px*(.0022+.0034*r.w*r.w)/-m.z);gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;uniform vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*a*smoothstep(1.,.2,r),1.);}"}));xt.frustumCulled=!1,xt.renderOrder=7,f.add(xt)}return _.U.t.value=Sg(x),at(),p.klar=!0,c.r.compile(f,d),S(),y(),a.on&&!a.raf&&(a.raf=requestAnimationFrame(Xt)),p})();function S(){if(r||i.utenIntro){Object.assign(a,{b:1,s:1,l:1,f:1,mb:1,ms:1,ml:1,mf:1}),_.skriv(a.tk||"Hva skal vi se i kveld?",!0);return}a.intro=0,a.mb=.55}function m(z){let ut=a.intro,V=a.intro+=z,ft=w=>ut<w&&V>=w;ft(.18)&&(a.ml=1,a.l=1.5,o("lys")),ft(.55)&&(a.mb=1,a.mf=1),ft(.62)&&(a.ms=.9,a.s=1.3,a.blaff=.42,o("lys")),ft(.95)&&_.skriv(a.tk||"Hva skal vi se i kveld?"),V>1.2&&(a.ms=1,a.intro=-1)}function y(){a.vaken=performance.now()+(r?1500:32e3),p.klar&&a.on&&!a.raf&&(a.sist=performance.now(),a.raf=requestAnimationFrame(Xt))}function N(){a.on||(a.on=!0,y())}function C(){if(a.on=!1,_.klar){let z=_.klar;_.klar=null,z()}}function B(z){a.tk=z,p.klar&&a.intro<0&&_.skriv(z,r),y()}function U(z){a.stem.set(z||"#c9dcff"),a.stem.lerp(new Kt(.86,.92,1),.45),y()}function D(z){a.fast=z,y(),z?(a.intro=-1,a.mb=.72,a.ml=.45,a.ms=1.12,a.mf=1.25,a.ut="skjerm",a.spDragNaa||(a.spM=1,a.spT=.2,o("spak")),a.spDragNaa=!1,p.P&&p.P.forEach(ut=>ut.ut=1),_.rull(),o("motor",!0)):(a.mb=a.ml=a.ms=a.mf=1,o("motor",!1))}function k(z){if(y(),a.tk=z,!p.klar||!a.on||r)return _.skriv(z,!0),new Promise(V=>setTimeout(V,120));let ut=_.land(z);return Promise.race([ut,new Promise(V=>setTimeout(()=>{_.klar&&_.skriv(z,!0),_.klar=null,V()},2600))])}function G(){y(),a.fest=1,a.puls=1,o("vinn"),ht(p.pn?Math.round(p.pn*.72):0)}function X(z,ut){y(),g.sett(i.data(z)),ut||(a.tk=z.t,p.klar&&a.intro<0&&_.tekst!==z.t&&!a.fast&&_.skriv(z.t,r)),g.maal=1,g.p=ut&&!r?0:1,g.pt=-.1,g.rp=0,a.ut=ut?"billett":"hel",a.uT=ut?4.2:0,p.f=z}function H(){y(),g.maal=0}function ot(){y(),g.f&&(g.f.torn=!0,g.sett(g.f),g.svv+=.55,g.rp=0,g.loft=0)}function q(){a.on=!1,cancelAnimationFrame(a.raf),c.kast()}function ht(z){if(!z||r||!p.P)return;let ut=p.pn-p.P.length;for(let V=0;V<Math.min(z,ut);V++){let ft=Math.random();p.P.push({k:p.P.length%p.pk.length,x:-.292+(Math.random()-.5)*.05,y:.168,z:.245+(Math.random()-.5)*.05,vx:-.04+ft*.78-(Math.random()<.18?.18:0),vy:1.2+Math.random()*1,vz:.04+Math.random()*.34,r:[Math.random()*6,Math.random()*6,Math.random()*6],w:[(Math.random()-.5)*16,(Math.random()-.5)*16,(Math.random()-.5)*16],s:.95+Math.random()*.3,t:-V*.032,ro:0,ut:0})}}function bt(z){if(!p.P||!p.P.length)return!1;let ut=!1,V=.0085;for(let P of p.P){if(P.ut){P.s-=z*3.2,ut=!0;continue}if(P.t+=z,P.t<0){ut=!0;continue}if(P.st||(P.st=1,o("popp",Math.floor(P.t*1e3)+P.k*91,-.45)),!P.ro){ut=!0,P.vy-=5.4*z,P.x+=P.vx*z,P.y+=P.vy*z,P.z+=P.vz*z;for(let nt=0;nt<3;nt++)P.r[nt]+=P.w[nt]*z;if(P.x>-.3&&P.x<.3&&P.z<.19&&P.z>0&&P.y<.6&&(P.z=.19,P.vz=Math.abs(P.vz)*.5+.05),P.z>.64&&(P.z=.64,P.vz*=-.2),P.y<V){let nt=-P.vy;P.y=V,nt>.16?(P.vy=nt*.36,P.vx*=.62,P.vz*=.62,P.w=P.w.map($=>$*.5),nt>.5&&o("dett",jt(nt/2),jt(P.x*2,-1,1))):(P.vy=0,P.vx*=1-z*9,P.vz*=1-z*9,P.w=P.w.map($=>$*(1-z*12)),Math.hypot(P.vx,P.vz)<.012&&(P.ro=1))}}}p.P=p.P.filter(P=>P.s>.05);let ft=[0,0,0],w=new ae,Rt=new nn,Nt=new xn,F=0;for(let P of p.P){if(P.t<0)continue;Nt.set(...P.r),Rt.setFromEuler(Nt);let nt=Math.min(1,P.t*14)*P.s*1.05;w.compose(Ii(P.x,P.y,P.z),Rt,Ii(nt,nt,nt)),p.pk[P.k].setMatrixAt(ft[P.k]++,w);let $=P.y-V,ct=Math.exp(-$*7)*Math.min(1,P.s);w.makeScale(1+$*3,ct,1+$*3),w.setPosition(P.x+$*.12,.0012,P.z+$*.1),p.ps.setMatrixAt(F++,w)}return p.pk.forEach((P,nt)=>{P.count=ft[nt],P.instanceMatrix.needsUpdate=!0}),p.ps.count=F,p.ps.instanceMatrix.needsUpdate=!0,ut}function Ct(){let z=a.as||1;return a.ut==="skjerm"?[0,.352,Math.max(.34,.445/z),.24]:a.ut==="billett"?[0,.282,Math.max(.4,.475/z),.24]:[-.004,.392,Math.min(1.03,Math.max(a.h<430?.94:.895,.735/z)),0]}function zt(z){let ut=Ct();a.cam||(a.cam=ut.map(v=>({v,h:0})));let V=a.ut==="hel"?3.4:5.2,ft=0;a.cam.forEach((v,L)=>{if(r){v.v=ut[L];return}let Y=(ut[L]-v.v)*V*V-2*V*v.h;v.h+=Y*z,v.v+=v.h*z,ft+=Math.abs(v.h)});let w=1-Math.exp(-z*5),Rt=jt(a.mus[0]+a.gy[0],-1.25,1.25),Nt=jt(a.mus[1]+a.gy[1],-1,1);ft+=Math.abs(Rt-a.g[0])+Math.abs(Nt-a.g[1])>.02?.1:0,a.g[0]+=(Rt-a.g[0])*w,a.g[1]+=(Nt-a.g[1])*w;let[F,P,nt,$]=a.cam.map(v=>v.v),ct=2.05-$,b=a.rist*a.rist;return d.position.set(F+a.g[0]*.115+Math.sin(a.t*.31)*(r?0:.006)+Math.sin(a.t*61)*b*.004,.6+(P-.398)*.35-a.g[1]*.055+Math.sin(a.t*.23+1)*(r?0:.004)+Math.sin(a.t*73+1)*b*.005,ct),d.lookAt(F+a.g[0]*.018,P,.05),d.aspect=a.as,d.fov=2*Math.atan(nt/2/(ct-.15))*180/Math.PI,d.updateProjectionMatrix(),d.updateMatrixWorld(),ft}function at(){let z=t.clientWidth,ut=t.clientHeight;!z||!ut||(a.as=z/ut,c.str(z,ut),a.w=z,a.h=ut)}function St(z){a.t+=z,a.intro>=0&&m(z);let ut=a.intro>=0||!!a.drag||!!a.spDrag,V=(ct,b,v)=>ct+(b-ct)*(1-Math.exp(-z*v));if(Math.abs(a.b-a.mb)+Math.abs(a.s-a.ms)+Math.abs(a.l-a.ml)+Math.abs(a.f-a.mf)>.02&&(ut=!0),a.b=V(a.b,a.mb,4),a.s=V(a.s,a.ms,9),a.l=V(a.l,a.ml,5),a.f=V(a.f,a.mf,3),a.kutt-=z,a.kutt<=0){a.kutt=.5+Math.random()*2.6,a.fn=.42+Math.random()*.85;let ct=Math.random();a.fm.copy(a.stem).lerp(new Kt(ct<.4?16767400:ct<.7?11061503:16777215),.45)}a.ff=V(a.ff,a.fn,16),a.ft.lerp(a.fm,1-Math.exp(-z*12)),a.blaff>0&&(a.blaff-=z);let ft=a.blaff>0?Math.sin(a.t*88)>.1?1:.18:1;a.fest=Math.max(0,a.fest-z/2.3),a.puls=Math.max(0,a.puls-z*1.5),a.rist=Math.max(0,a.rist-z*2.4),a.fest>0&&(ut=!0);let[w,Rt,Nt]=_.steg(z);if(w&&o("klakk",w,Rt),Nt>0&&(a.rist=Math.min(.5,a.rist+.02*Nt)),_.opptatt&&(ut=!0),!a.spDrag){a.spT>0&&(a.spT-=z,a.spT<=0&&(a.spM=0));let ct=(a.spM-a.spak)*(a.spM?900:210)-a.sv*(a.spM?46:11);a.sv+=ct*z,a.spak+=a.sv*z,(Math.abs(a.sv)>.02||Math.abs(a.spak-a.spM)>.004)&&(ut=!0)}a.uT>0&&g.p>=1&&!(i.riveAktiv&&i.riveAktiv())&&(a.uT-=z,a.uT<=0&&(a.ut="hel"));let F=i.riveVis?i.riveVis():0,P=i.riveAktiv&&i.riveAktiv()?1:0,nt=g.rp;g.rp=V(g.rp,F,22),g.loft=V(g.loft,P,14);let $=g.steg(z,o)||Math.abs(g.rp-nt)>8e-4||P;if(($||!a.bb)&&(g.bygg(),a.bb=g.g.visible||!$),$&&(ut=!0),bt(z)&&(ut=!0),zt(z)>.012&&(ut=!0),p.U){let ct=r?.85:a.ff*(1+.05*Math.sin(a.t*47))*a.f,b=a.s*ft*(1+.45*a.puls);p.U.k.value.set(a.b*1.3,0,a.l*1.1,0),p.U.ks.value.setRGB(b*.66,b*.7,b*.78),p.U.kf.value.copy(a.ft).multiplyScalar(ct*1.05),_.U.ls.value=b*.8,_.U.lb.value=a.b*1.2,p.pl.intensity=b*.62,p.p2.intensity=ct*1.1,f.environmentIntensity=.35+1.15*a.b,p.ar.rotation.x=-.28+a.spak*1.55;let v=p.hal.material.uniforms;if(v.t.value=a.t,v.k.value=b,v.f.value=a.fest>0?Ln(0,.25,a.fest):0,v.px.value=c.px*1.7,p.stv){let L=p.stv.material.uniforms;L.t.value=a.t,L.px.value=c.px*1.7,L.l.value=.35*ct,L.c.value.copy(a.ft)}}return ut}function Dt(){c.U.gl.value=.046,c.U.vi.value=.36,c.U.ek.value=1,c.U.tid.value=a.t%100,c.U.sat.value=1,c.tegn(f,d)}let Ht=0,Tt=0;function Xt(z){if(a.raf=0,!a.on||!p.klar)return;let ut=z>a.vaken,V=Math.min(.05,(z-a.sist)/1e3);if(!a.akt&&z-a.sist<(l?64:39)){a.raf=requestAnimationFrame(Xt);return}let ft=z-a.sist;a.sist=z,a.akt=St(Math.max(.001,V)),Dt(),a.akt&&ft<200&&(Ht+=ft,++Tt>=45&&(Ht/Tt>30&&(c.kutt||1)>.3&&(c.kutt=(c.kutt||1)*.7,at(),p.kuttet=c.kutt),Ht=Tt=0)),!(ut&&!a.akt)&&(a.raf=requestAnimationFrame(Xt))}let At=new zi,_t=new ee,Bt=z=>{let ut=e.getBoundingClientRect();return _t.set((z.clientX-ut.left)/ut.width*2-1,1-(z.clientY-ut.top)/ut.height*2),ut},Gt=z=>{let ut=e.getBoundingClientRect(),V=z.clone().project(d);return[ut.left+(V.x+1)/2*ut.width,ut.top+(1-V.y)/2*ut.height]};p.skj=Gt,p.spakPos=()=>{let z=Ii();return p.ku.getWorldPosition(z),Gt(z)};function Vt(z){if(!p.klar)return null;let[ut,V]=p.spakPos();if(Math.hypot(z.clientX-ut,z.clientY-V)<34)return"spak";if(Bt(z),g.g.visible&&g.p>.9){At.setFromCamera(_t,d);let Nt=At.intersectObjects(g.torn?[g.a]:[g.a,g.b],!1)[0];if(Nt)return Nt.object===g.b?"stubb":"billett"}let[ft,w]=Gt(Ii(-.292,.09,.245)),Rt=Math.abs(Gt(Ii(-.24,.09,.245))[0]-ft)+6;return Math.abs(z.clientX-ft)<Rt&&Math.abs(z.clientY-w)<Rt*1.7?"popkorn":null}e.style.touchAction="pan-y",e.addEventListener("pointerdown",z=>{y();let ut=Vt(z);if(ut==="stubb"&&i.rive&&i.rive(z,e,Yt)){a.riv=!0;return}if(ut==="spak"&&!a.fast&&i.kanTrekke()){a.spDrag={y:z.clientY,k:0,id:z.pointerId,maks:0};try{e.setPointerCapture(z.pointerId)}catch{}o("hake",0);return}a.drag={x:z.clientX,y:z.clientY,h:ut,m0:a.mus.slice(),fl:!1}});let me=z=>{(a.riv||a.spDrag||i.riveAktiv&&i.riveAktiv())&&z.preventDefault()};e.addEventListener("touchstart",me,{passive:!1}),e.addEventListener("touchmove",me,{passive:!1});let $t=z=>{if(a.spDrag){let ut=a.spDrag,V=jt((z.clientY-ut.y)/(a.h*.22));a.spak=V,a.sv=0;let ft=Math.floor(V*9);ft!==ut.k&&(ut.k=ft,o("hake",ft)),ut.maks=Math.max(ut.maks,V),V>=.94&&!ut.ferdig&&(ut.ferdig=!0,a.spDrag=null,a.spM=0,a.sv=0,a.spDragNaa=!0,o("spakBunn"),i.trekk()),y();return}if(a.drag){let ut=z.clientX-a.drag.x,V=z.clientY-a.drag.y;(Math.abs(ut)>7||Math.abs(V)>7)&&(a.drag.fl=!0),a.mus[0]=jt(a.drag.m0[0]-ut/(a.w*.42),-1.25,1.25),a.mus[1]=jt(a.drag.m0[1]-V/(a.h*.6),-1,1),y();return}if(z.pointerType==="mouse"&&a.on&&p.klar){let ut=e.getBoundingClientRect();if(a.mus[0]=jt((z.clientX-ut.left-ut.width/2)/innerWidth*1.5,-1,1),a.mus[1]=jt((z.clientY-ut.top-ut.height/2)/innerHeight*1.2,-1,1),z.target===e){let V=Vt(z);e.style.cursor=V==="stubb"||V==="spak"?"grab":V?"pointer":"default"}y()}};addEventListener("pointermove",$t,{passive:!0});let wt=z=>{if(a.riv=!1,a.spDrag){let V=a.spDrag;a.spDrag=null,a.spM=0,V.maks<.08?(a.spDragNaa=!1,i.trekk()):o("fjaer");return}if(!a.drag)return;let ut=a.drag;if(a.drag=null,z.pointerType!=="mouse"&&(a.mus[0]=0,a.mus[1]=0),!(ut.fl||z.type==="pointercancel")){if(ut.h==="billett")return i.billett&&i.billett();if(ut.h==="popkorn"){y(),a.fast||(p.P&&p.P.length>=p.pn-3&&p.P.slice(0,6).forEach(V=>V.ut=1),ht(5));return}i.trekk()}};addEventListener("pointerup",wt),addEventListener("pointercancel",wt),r||addEventListener("devicemotion",z=>{let ut=z.accelerationIncludingGravity;if(!ut||ut.x==null||!a.on)return;a.g0??(a.g0=[ut.x,ut.y]),a.g0[0]+=(ut.x-a.g0[0])*.004,a.g0[1]+=(ut.y-a.g0[1])*.004;let V=jt(-(ut.x-a.g0[0])/3.2,-1,1),ft=jt((ut.y-a.g0[1])/4,-1,1);Math.abs(V-a.gy[0])>.12&&y(),a.gy[0]+=(V-a.gy[0])*.14,a.gy[1]+=(ft-a.gy[1])*.14});function Yt(){let z=[[Yi,1],[1,1],[Yi,0],[1,0]].map(([Rt,Nt])=>Gt(g.punkt(Rt,Nt))),ut=(Rt,Nt)=>Math.hypot(Rt[0]-Nt[0],Rt[1]-Nt[1]),V=g.T.c,ft=Math.round(V.width*Yi),w=document.createElement("canvas");return w.width=V.width-ft,w.height=V.height,w.getContext("2d").drawImage(V,ft,0,w.width,w.height,0,0,w.width,w.height),{cx:z.reduce((Rt,Nt)=>Rt+Nt[0],0)/4,cy:z.reduce((Rt,Nt)=>Rt+Nt[1],0)/4,w:Math.max(24,ut(z[0],z[1])),h:Math.max(40,ut(z[0],z[2])),rot:Math.atan2(z[1][1]-z[0][1],z[1][0]-z[0][0])*180/Math.PI,img:w}}p.stubFrom=Yt;function ce(){g.p=g.maal;let z=Yt();return[z.cx,z.cy,z.w,z.h]}return new ResizeObserver(()=>{(t.clientWidth!==a.w||t.clientHeight!==a.h)&&(at(),y())}).observe(t),e.addEventListener("webglcontextlost",z=>{z.preventDefault(),C(),i.tapt&&i.tapt()}),p}window.KveldoMotor={lag:Eg,sal:Eu,vegg:Cu,terning:Ru,Lyd:Ao,linjer:pc};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
