var yh=0,rl=1,vh=2;var ar=1,Sh=2,ps=3,Cn=0,zt=1,on=2,In=0,ms=1,al=2,ol=3,ll=4,Mh=5;var wi=100,bh=101,Th=102,Ah=103,Eh=104,wh=200,Rh=201,Ch=202,Ih=203,cl=204,hl=205,Ph=206,Lh=207,Nh=208,Uh=209,Dh=210,Fh=211,Oh=212,Bh=213,zh=214,Zr=0,Kr=1,$r=2,$i=3,jr=4,Qr=5,ea=6,ta=7,ul=0,Vh=1,kh=2,_n=0,dl=1,fl=2,pl=3,ml=4,gl=5,_l=6,xl=7,Yo="attached",Gh="detached",yl=300,hi=301,Ri=302,va=303,Sa=304,or=306,ri=1e3,an=1001,ji=1002,pt=1003,Ma=1004;var Ci=1005;var mt=1006,gs=1007;var xn=1008;var qt=1009,vl=1010,Sl=1011,_s=1012,ba=1013,yn=1014,tn=1015,vn=1016,Ta=1017,Aa=1018,xs=1020,Ml=35902,bl=35899,Tl=1021,Al=1022,nn=1023,An=1026,ui=1027,Ea=1028,wa=1029,di=1030,Ra=1031;var Ca=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ia=35840,Pa=35841,La=35842,Na=35843,Ua=36196,Da=37492,Fa=37496,Oa=37488,Ba=37489,dr=37490,za=37491,Va=37808,ka=37809,Ga=37810,Ha=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,Ja=37816,Za=37817,Ka=37818,$a=37819,ja=37820,Qa=37821,eo=36492,to=36494,no=36495,io=36283,so=36284,fr=36285,ro=36286;var vi=2300,Si=2301,qr=2302,Jo=2303,Zo=2400,Ko=2401,$o=2402,Hh=2500;var El=0,pr=1,ys=2,Wh=3200;var ao=0,Xh=1,Jn="",dt="srgb",Bt="srgb-linear",Ds="linear",$e="srgb";var Yr=7680;var qh=519,Yh=512,Jh=513,Zh=514,oo=515,Kh=516,$h=517,lo=518,jh=519,wl=35044;var Rl="300 es",mn=2e3,Qi=2001;function ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=es("canvas");return i.style.display="block",i}var Fc={},ts=null;function Fs(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function eu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=eu(i);let e="THREE."+i.shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=eu(i);let e="THREE."+i.shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yi(...i){let e=i.join(" ");e in Fc||(Fc[e]=!0,Me(...i))}function tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nu={[Zr]:Kr,[$r]:ea,[jr]:ta,[$i]:Qr,[Kr]:Zr,[ea]:$r,[ta]:jr,[Qr]:$i},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Ns=Math.PI/180,Mi=180/Math.PI;function gn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function nd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function id(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function sd(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function rd(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ld(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cd(i,e){return i+Math.random()*(e-i)}function hd(i){return i*(.5-Math.random())}function ud(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dd(i){return i*Ns}function fd(i){return i*Mi}function pd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function md(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _d(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qe(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Il={DEG2RAD:Ns,RAD2DEG:Mi,generateUUID:gn,clamp:He,euclideanModulo:Cl,mapLinear:nd,inverseLerp:id,lerp:Us,damp:sd,pingpong:rd,smoothstep:ad,smootherstep:od,randInt:ld,randFloat:cd,randFloatSpread:hd,seededRandom:ud,degToRad:dd,radToDeg:fd,isPowerOfTwo:pd,ceilPowerOfTwo:md,floorPowerOfTwo:gd,setQuaternionFromProperEuler:_d,normalize:Qe,denormalize:pn},Be=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(d!==v||c!==u||l!==f||h!==_){let m=c*u+l*f+h*_+d*v;m<0&&(u=-u,f=-f,_=-_,v=-v,m=-m);let p=1-o;if(m<.9995){let A=Math.acos(m),R=Math.sin(A);p=Math.sin(p*A)/R,o=Math.sin(o*A)/R,c=c*p+u*o,l=l*p+f*o,h=h*p+_*o,d=d*p+v*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+_*o,d=d*p+v*o;let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*d+c*f-l*u,e[t+1]=c*_+h*u+l*d-o*f,e[t+2]=l*_+h*f+o*u-c*d,e[t+3]=h*_-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"YZX":this._x=u*h*d+l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d-u*f*_;break;case"XZY":this._x=u*h*d-l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d+u*f*_;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new F,Bc=new $t,Pe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],v=s[0],m=s[3],p=s[6],A=s[1],R=s[4],S=s[7],M=s[2],b=s[5],w=s[8];return r[0]=a*v+o*A+c*M,r[3]=a*m+o*R+c*b,r[6]=a*p+o*S+c*w,r[1]=l*v+h*A+d*M,r[4]=l*m+h*R+d*b,r[7]=l*p+h*S+d*w,r[2]=u*v+f*A+_*M,r[5]=u*m+f*R+_*b,r[8]=u*p+f*S+_*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,_=t*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},To=new Pe,zc=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let i={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bt]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:zc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:zc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),i}var Oe=xd();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=es("canvas")),Fi.width=e.width,Fi.height=e.height;let s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var vd=0,Eo=new F,bt=class i extends En{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=mt,a=xn,o=nn,c=qt,l=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=gn(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Me(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Me(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=yl;bt.DEFAULT_ANISOTROPY=1;var et=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],_=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(f+1)/2,M=(p+1)/2,b=(h+u)/4,w=(d+v)/4,x=(_+m)/4;return R>S&&R>M?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=w/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=x/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=x/r),this.set(n,s,r,t),this}let A=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(d-v)/A,this.z=(u-h)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends En{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new bt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,_,v,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,_,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,_=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+_*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=_+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,_=l*h,v=l*d;t[0]=u+v*o,t[4]=_*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,_=l*h,v=l*d;t[0]=u-v*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,_=o*h,v=o*d;t[0]=c*h,t[4]=_*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=_*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+_,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,Md)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),jn.crossVectors(n,Jt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),jn.crossVectors(n,Jt)),jn.normalize(),Sr.crossVectors(Jt,jn),s[0]=jn.x,s[4]=Sr.x,s[8]=Jt.x,s[1]=jn.y,s[5]=Sr.y,s[9]=Jt.y,s[2]=jn.z,s[6]=Sr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],v=n[6],m=n[10],p=n[14],A=n[3],R=n[7],S=n[11],M=n[15],b=s[0],w=s[4],x=s[8],E=s[12],L=s[1],U=s[5],V=s[9],H=s[13],N=s[2],k=s[6],Z=s[10],J=s[14],ne=s[3],X=s[7],Q=s[11],te=s[15];return r[0]=a*b+o*L+c*N+l*ne,r[4]=a*w+o*U+c*k+l*X,r[8]=a*x+o*V+c*Z+l*Q,r[12]=a*E+o*H+c*J+l*te,r[1]=h*b+d*L+u*N+f*ne,r[5]=h*w+d*U+u*k+f*X,r[9]=h*x+d*V+u*Z+f*Q,r[13]=h*E+d*H+u*J+f*te,r[2]=_*b+v*L+m*N+p*ne,r[6]=_*w+v*U+m*k+p*X,r[10]=_*x+v*V+m*Z+p*Q,r[14]=_*E+v*H+m*J+p*te,r[3]=A*b+R*L+S*N+M*ne,r[7]=A*w+R*U+S*k+M*X,r[11]=A*x+R*V+S*Z+M*Q,r[15]=A*E+R*H+S*J+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],_=e[3],v=e[7],m=e[11],p=e[15],A=c*f-l*u,R=o*f-l*d,S=o*u-c*d,M=a*f-l*h,b=a*u-c*h,w=a*d-o*h;return t*(v*A-m*R+p*S)-n*(_*A-m*M+p*b)+s*(_*R-v*M+p*w)-r*(_*S-v*b+m*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],_=e[12],v=e[13],m=e[14],p=e[15],A=t*o-n*a,R=t*c-s*a,S=t*l-r*a,M=n*c-s*o,b=n*l-r*o,w=s*l-r*c,x=h*v-d*_,E=h*m-u*_,L=h*p-f*_,U=d*m-u*v,V=d*p-f*v,H=u*p-f*m,N=A*H-R*V+S*U+M*L-b*E+w*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*H-c*V+l*U)*k,e[1]=(s*V-n*H-r*U)*k,e[2]=(v*w-m*b+p*M)*k,e[3]=(u*b-d*w-f*M)*k,e[4]=(c*L-a*H-l*E)*k,e[5]=(t*H-s*L+r*E)*k,e[6]=(m*S-_*w-p*R)*k,e[7]=(h*w-u*S+f*R)*k,e[8]=(a*V-o*L+l*x)*k,e[9]=(n*L-t*V-r*x)*k,e[10]=(_*b-v*S+p*A)*k,e[11]=(d*S-h*b-f*A)*k,e[12]=(o*E-a*U-c*x)*k,e[13]=(t*U-n*E+s*x)*k,e[14]=(v*R-_*M-m*A)*k,e[15]=(h*M-d*R+u*A)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,_=r*d,v=a*h,m=a*d,p=o*d,A=c*l,R=c*h,S=c*d,M=n.x,b=n.y,w=n.z;return s[0]=(1-(v+p))*M,s[1]=(f+S)*M,s[2]=(_-R)*M,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(u+p))*b,s[6]=(m+A)*b,s[7]=0,s[8]=(_+R)*w,s[9]=(m-A)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),c=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let l=1/a,h=1/o,d=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=mn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),_,v;if(c)_=r/(a-r),v=a*r/(a-r);else if(o===mn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Qi)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),_,v;if(c)_=1/(a-r),v=a/(a-r);else if(o===mn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Qi)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oi=new F,hn=new Ue,Sd=new F(0,0,0),Md=new F(1,1,1),jn=new F,Sr=new F,Jt=new F,kc=new Ue,Gc=new $t,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Hc=new F,Bi=new $t,Un=new Ue,Mr=new F,As=new F,Td=new F,Ad=new $t,Wc=new F(1,0,0),Xc=new F(0,1,0),qc=new F(0,0,1),Yc={type:"added"},Ed={type:"removed"},zi={type:"childadded",child:null},wo={type:"childremoved",child:null},ht=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new kn,n=new $t,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Pe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mr.copy(e):Mr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(As,Mr,this.up):Un.lookAt(Mr,As,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Un),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),zi.child=e,this.dispatchEvent(zi),zi.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ht.DEFAULT_UP=new F(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&u>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},br={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Oe.workingColorSpace){if(e=Cl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Me("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Me("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Me("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Oe.workingToColorSpace(Lt.copy(this),e),Math.round(He(Lt.r*255,0,255))*65536+Math.round(He(Lt.g*255,0,255))*256+Math.round(He(Lt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Oe.workingColorSpace){return Oe.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=dt){Oe.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,s=Lt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(br);let n=Us(Qn.h,br.h,t),s=Us(Qn.s,br.s,t),r=Us(Qn.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lt=new Ce;Ce.NAMES=iu;var zs=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new F,Dn=new F,Co=new F,Fn=new F,Vi=new F,ki=new F,Jc=new F,Io=new F,Po=new F,Lo=new F,No=new et,Uo=new et,Do=new et,si=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Dn.subVectors(n,t),Co.subVectors(e,t);let a=un.dot(un),o=un.dot(Dn),c=un.dot(Co),l=Dn.dot(Dn),h=Dn.dot(Co),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,_=(a*h-o*c)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),Do.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Dn.subVectors(e,t),un.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),un.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),ki.subVectors(r,n),Io.subVectors(e,n);let c=Vi.dot(Io),l=ki.dot(Io);if(c<=0&&l<=0)return t.copy(n);Po.subVectors(e,s);let h=Vi.dot(Po),d=ki.dot(Po);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Vi,a);Lo.subVectors(e,r);let f=Vi.dot(Lo),_=ki.dot(Lo);if(_>=0&&f<=_)return t.copy(r);let v=f*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(ki,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Jc.subVectors(r,s),o=(d-h)/(d-h+(f-_)),t.copy(s).addScaledVector(Jc,o);let p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(Vi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Ar.subVectors(this.max,Es),Gi.subVectors(e.a,Es),Hi.subVectors(e.b,Es),Wi.subVectors(e.c,Es),ei.subVectors(Hi,Gi),ti.subVectors(Wi,Hi),mi.subVectors(Gi,Wi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-mi.y,mi.x,0];return!Fo(t,Gi,Hi,Wi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,Gi,Hi,Wi,Ar))?!1:(Er.crossVectors(ei,ti),t=[Er.x,Er.y,Er.z],Fo(t,Gi,Hi,Wi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new F,new F,new F,new F,new F,new F,new F,new F],dn=new F,Tr=new jt,Gi=new F,Hi=new F,Wi=new F,ei=new F,ti=new F,mi=new F,Es=new F,Ar=new F,Er=new F,gi=new F;function Fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var yt=new F,wr=new Be,Rd=0,Mt=class extends En{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Vs=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cd=new jt,ws=new F,Oo=new F,Gt=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Oo)),this.expandByPoint(ws.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Id=0,rn=new Ue,Bo=new ht,Xi=new F,Zt=new jt,Rs=new jt,wt=new F,Nt=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?ks:Vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Zt.min,Rs.min),Zt.expandByPoint(wt),wt.addVectors(Zt.max,Rs.max),Zt.expandByPoint(wt)):(Zt.expandByPoint(Rs.min),Zt.expandByPoint(Rs.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wt.fromBufferAttribute(o,l),c&&(Xi.fromBufferAttribute(e,l),wt.add(Xi)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new F,c[x]=new F;let l=new F,h=new F,d=new F,u=new Be,f=new Be,_=new Be,v=new F,m=new F;function p(x,E,L){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),h.sub(l),d.sub(l),f.sub(u),_.sub(u);let U=1/(f.x*_.y-_.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(U),o[x].add(v),o[E].add(v),o[L].add(v),c[x].add(m),c[E].add(m),c[L].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let x=0,E=A.length;x<E;++x){let L=A[x],U=L.start,V=L.count;for(let H=U,N=U+V;H<N;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let R=new F,S=new F,M=new F,b=new F;function w(x){M.fromBufferAttribute(s,x),b.copy(M);let E=o[x];R.copy(E),R.sub(M.multiplyScalar(M.dot(E))).normalize(),S.crossVectors(b,E);let U=S.dot(c[x])<0?-1:1;a.setXYZW(x,R.x,R.y,R.z,U)}for(let x=0,E=A.length;x<E;++x){let L=A[x],U=L.start,V=L.count;for(let H=U,N=U+V;H<N;H+=3)w(e.getX(H+0)),w(e.getX(H+1)),w(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)u[_++]=l[f++]}return new Mt(u,h,d)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Ft=new F,rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zo=new F,Pd=new F,Ld=new Pe,fn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zo.subVectors(n,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ld.getNormalMatrix(e),s=this.coplanarPoint(zo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nd=0,Ht=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=ms,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Me(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Me(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bn=new F,Vo=new F,Rr=new F,Cr=new F,bi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(Vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),c=-Cr.dot(Rr),l=Cr.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*c-o,u=a*o-c,_=r*h,d>=0)if(u>=-_)if(u<=_){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vo).addScaledVector(Rr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,_=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,A=n.y-a.y,R=n.z-a.z,S=Math.abs(c),M=Math.abs(l),b=Math.abs(h),w,x,E,L,U,V,H,N,k,Z,J,ne;if(S>=M&&S>=b?(E=c,V=d,k=_,ne=p,c>=0?(w=l,x=h,L=u,U=f,H=v,N=m,Z=A,J=R):(w=h,x=l,L=f,U=u,H=m,N=v,Z=R,J=A)):M>=b?(E=l,V=u,k=v,ne=A,l>=0?(w=h,x=c,L=f,U=d,H=m,N=_,Z=R,J=p):(w=c,x=h,L=d,U=f,H=_,N=m,Z=p,J=R)):(E=h,V=f,k=m,ne=R,h>=0?(w=c,x=l,L=d,U=u,H=_,N=v,Z=p,J=A):(w=l,x=c,L=u,U=d,H=v,N=_,Z=A,J=p)),E===0)return null;let X=w/E,Q=x/E,te=1/E,we=L-X*V,Ae=U-Q*V,st=H-X*k,Xe=N-Q*k,Je=Z-X*ne,q=J-Q*ne,j=Je*Xe-q*st,_e=we*q-Ae*Je,Le=st*Ae-Xe*we;if(s){if(j<0||_e<0||Le<0)return null}else if((j<0||_e<0||Le<0)&&(j>0||_e>0||Le>0))return null;let me=j+_e+Le;if(me===0)return null;let ze=te*(j*V+_e*k+Le*ne);return(me>0?ze<0:ze>0)?null:this.at(ze/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zc=new Ue,_i=new bi,Ir=new Gt,Kc=new F,Pr=new F,Lr=new F,Nr=new F,ko=new F,Ur=new F,$c=new F,Dr=new F,Rt=class extends ht{constructor(e=new Nt,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ko.fromBufferAttribute(d,e),a?Ur.addScaledVector(ko,h):Ur.addScaledVector(ko.sub(t),h))}t.add(Ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Ir.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Ir,Kc)===null||_i.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&(Zc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],p=a[m.materialIndex],A=Math.max(m.start,f.start),R=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,M=R;S<M;S+=3){let b=o.getX(S),w=o.getX(S+1),x=o.getX(S+2);s=Fr(this,p,e,n,l,h,d,b,w,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let A=o.getX(m),R=o.getX(m+1),S=o.getX(m+2);s=Fr(this,a,e,n,l,h,d,A,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],p=a[m.materialIndex],A=Math.max(m.start,f.start),R=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=A,M=R;S<M;S+=3){let b=S,w=S+1,x=S+2;s=Fr(this,p,e,n,l,h,d,b,w,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let A=m,R=m+1,S=m+2;s=Fr(this,a,e,n,l,h,d,A,R,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Cn,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dr);return l<t.near||l>t.far?null:{distance:l,point:Dr.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Pr),i.getVertexPosition(c,Lr),i.getVertexPosition(l,Nr);let h=Ud(i,e,t,n,Pr,Lr,Nr,$c);if(h){let d=new F;si.getBarycoord($c,Pr,Lr,Nr,d),s&&(h.uv=si.getInterpolatedAttribute(s,o,c,l,d,new Be)),r&&(h.uv1=si.getInterpolatedAttribute(r,o,c,l,d,new Be)),a&&(h.normal=si.getInterpolatedAttribute(a,o,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new F,materialIndex:0};si.getNormal(Pr,Lr,Nr,u.normal),h.face=u,h.barycoord=d}return h}var Cs=new et,jc=new et,Qc=new et,Dd=new et,eh=new Ue,Or=new F,Go=new Gt,th=new Ue,Ho=new bi,Gs=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yo,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Or),this.boundingBox.expandByPoint(Or)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Or),this.boundingSphere.expandByPoint(Or)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(s),e.ray.intersectsSphere(Go)!==!1&&(th.copy(s).invert(),Ho.copy(e.ray).applyMatrix4(th),!(this.boundingBox!==null&&Ho.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ho)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Me("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jc.fromBufferAttribute(s.attributes.skinIndex,e),Qc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Cs.copy(t),t.set(0,0,0,0)):(Cs.set(...t,1),t.set(0,0,0)),Cs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qc.getComponent(r);if(a!==0){let o=jc.getComponent(r);eh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dd.copy(Cs).applyMatrix4(eh),a)}}return t.isVector4&&(t.w=Cs.w),t.applyMatrix4(this.bindMatrixInverse)}},as=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},os=class extends bt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=pt,h=pt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nh=new Ue,Fd=new Ue,Hs=class i{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Me("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fd;nh.multiplyMatrices(o,t[r]),nh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,nn,tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Me("Skeleton: No bone found with UUID:",r),a=new as),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Gn=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new Ue,ih=new Ue,Br=[],sh=new jt,Od=new Ue,Is=new Rt,Ps=new Gt,Ws=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Od)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),sh.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Ps.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),ih.multiplyMatrices(n,qi),Is.matrixWorld=ih,Is.raycast(e,Br);for(let a=0,o=Br.length;a<o;a++){let c=Br[a];c.instanceId=r,c.object=this,t.push(c)}Br.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Ea,tn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xi=new Gt,Bd=new Be(.5,.5),zr=new F,ls=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],v=r[9],m=r[10],p=r[11],A=r[12],R=r[13],S=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,p-_,M-A).normalize(),s[1].setComponents(l+a,f+h,p+_,M+A).normalize(),s[2].setComponents(l+o,f+d,p+v,M+R).normalize(),s[3].setComponents(l-o,f-d,p-v,M-R).normalize(),n)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(l-c,f-u,p-m,M-S).normalize();else if(s[4].setComponents(l-c,f-u,p-m,M-S).normalize(),t===mn)s[5].setComponents(l+c,f+u,p+m,M+S).normalize();else if(t===Qi)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Bd.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ra=new F,aa=new F,rh=new Ue,Ls=new bi,Vr=new Gt,Wo=new F,ah=new F,Ti=class extends ht{constructor(e=new Nt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ra.fromBufferAttribute(t,s-1),aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ra.distanceTo(aa);e.setAttribute("lineDistance",new Ot(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;rh.copy(s).invert(),Ls.copy(e.ray).applyMatrix4(rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=f,m=_-1;v<m;v+=l){let p=h.getX(v),A=h.getX(v+1),R=kr(this,e,Ls,c,p,A,v);R&&t.push(R)}if(this.isLineLoop){let v=h.getX(_-1),m=h.getX(f),p=kr(this,e,Ls,c,v,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let v=f,m=_-1;v<m;v+=l){let p=kr(this,e,Ls,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=kr(this,e,Ls,c,_-1,f,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kr(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ra.fromBufferAttribute(o,s),aa.fromBufferAttribute(o,r),t.distanceSqToSegment(ra,aa,Wo,ah)>n)return;Wo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wo);if(!(l<e.near||l>e.far))return{distance:l,point:ah.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var oh=new F,lh=new F,Xs=class extends Ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)oh.fromBufferAttribute(t,s),lh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+oh.distanceTo(lh);e.setAttribute("lineDistance",new Ot(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qs=class extends Ti{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends Ht{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ch=new Ue,jo=new bi,Gr=new Gt,Hr=new F,Ys=class extends ht{constructor(e=new Nt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;ch.copy(s).invert(),jo.copy(e.ray).applyMatrix4(ch);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=u,v=f;_<v;_++){let m=l.getX(_);Hr.fromBufferAttribute(d,m),hh(Hr,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=u,v=f;_<v;_++)Hr.fromBufferAttribute(d,_),hh(Hr,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(i,e,t,n,s,r,a){let o=jo.distanceSqToPoint(i);if(o<t){let c=new F;jo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Js=class extends bt{constructor(e=[],t=hi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zs=class extends bt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends bt{constructor(e,t,n=yn,s,r,a,o=pt,c=pt,l,h=An,d=1){if(h!==An&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends ai{constructor(e,t=yn,n=hi,s,r,a=pt,o=pt,c,l=An){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ks=class extends bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},us=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2));function _(v,m,p,A,R,S,M,b,w,x,E){let L=S/w,U=M/x,V=S/2,H=M/2,N=b/2,k=w+1,Z=x+1,J=0,ne=0,X=new F;for(let Q=0;Q<Z;Q++){let te=Q*U-H;for(let we=0;we<k;we++){let Ae=we*L-V;X[v]=Ae*A,X[m]=te*R,X[p]=N,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=b>0?1:-1,h.push(X.x,X.y,X.z),d.push(we/w),d.push(1-Q/x),J+=1}}for(let Q=0;Q<x;Q++)for(let te=0;te<w;te++){let we=u+te+k*Q,Ae=u+te+k*(Q+1),st=u+(te+1)+k*(Q+1),Xe=u+(te+1)+k*Q;c.push(we,Ae,Xe),c.push(Ae,st,Xe),ne+=6}o.addGroup(f,ne,E),f+=ne,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $s=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],_=[],v=[],m=[];for(let p=0;p<h;p++){let A=p*u-a;for(let R=0;R<l;R++){let S=R*d-r;_.push(S,-A,0),v.push(0,0,1),m.push(R/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<o;A++){let R=A+l*p,S=A+l*(p+1),M=A+1+l*(p+1),b=A+1+l*p;f.push(R,S,b),f.push(S,M,b)}this.setIndex(f),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uh(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}var su={clone:Ii,merge:Ut},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},la=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wt=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ha=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ii(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gd(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function dh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Hd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var wn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ua=class extends wn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:r=e,o=2*t-n;break;case $o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ko:a=e,c=2*n-t;break;case $o:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),v=_*_,m=v*_,p=-u*m+2*u*v-u*_,A=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*_+1,R=(-1-f)*m+(1.5+f)*v+.5*_,S=f*m-f*v;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+A*a[l+M]+R*a[c+M]+S*a[d+M];return r}},da=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},fa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pa=class extends wn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-t)/(s-t),v=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*_;return r}let u=o*2,f=e-1;for(let _=0;_!==o;++_){let v=a[l+_],m=a[c+_],p=f*u+_*2,A=d[p],R=d[p+1],S=e*u+_*2,M=h[S],b=h[S+1],w=Xd(n,t,A,M,s);r[_]=ru(w,v,R,b,m)}return r}};function ru(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ru(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Wd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Xt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ii(t,this.TimeBufferType),this.values=ii(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ii(e.times,Array),values:ii(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jr(e.settings)&&(n.settings={inTangents:ii(e.settings.inTangents,Array),outTangents:ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vi:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break;case Jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jr(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ie("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ie("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&td(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let v=t[d+_];if(v!==t[u+_]||v!==t[f+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xt.prototype.ValueTypeName="";Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=Si;var Hn=class extends Xt{constructor(e,t,n){super(e,t,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=vi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};js.prototype.ValueTypeName="color";var Wn=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};Wn.prototype.ValueTypeName="number";var ma=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)$t.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xn=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Xt{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=vi;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Xt{constructor(e,t,n,s){super(e,t,n,s)}};oi.prototype.ValueTypeName="vector";var Qs=class{constructor(e="",t=-1,n=[],s=Hh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Yd(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Gd(c);c=dh(c,1,h),l=dh(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Wn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function qd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wn;case"vector":case"vector2":case"vector3":case"vector4":return oi;case"color":return js;case"quaternion":return Xn;case"bool":case"boolean":return Hn;case"string":return qn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Yd(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qd(i.type);if(i.times===void 0){let n=[],s=[];Hd(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Jr(i.settings)&&(t.settings={inTangents:ii(i.settings.inTangents,Float32Array),outTangents:ii(i.settings.outTangents,Float32Array)}),t}var Tn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ph(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ph(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ph(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],_=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},au=new ga,Rn=class{constructor(e){this.manager=e!==void 0?e:au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn={},Qo=class extends Error{constructor(e,t){super(e),this.response=t}},ds=class extends Rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Tn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:s});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Me("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,_=f!==0,v=0,m=new ReadableStream({start(p){A();function A(){d.read().then(({done:R,value:S})=>{if(R)p.close();else{v+=S.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:f});for(let b=0,w=h.length;b<w;b++){let x=h[b];x.onProgress&&x.onProgress(M)}p.enqueue(S),A()}},R=>{p.error(R)})}}});return new Response(m)}else throw new Qo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(_=>f.decode(_))}}}).then(l=>{Tn.add(`file:${e}`,l);let h=zn[e];delete zn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete zn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yi=new WeakMap,_a=class extends Rn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Tn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Yi.get(a);d===void 0&&(d=[],Yi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=es("img");function c(){h(),t&&t(this);let d=Yi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Tn.remove(`image:${e}`);let u=Yi.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var er=class extends Rn{constructor(e){super(e)}load(e,t,n,s){let r=new bt,a=new _a(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ei=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends Ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xo=new Ue,mh=new F,gh=new F,fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wr=new F,Xr=new $t,bn=new F,nr=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,Xr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wr,Xr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ni=new F,_h=new Be,xh=new Be,vt=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mi*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,_h,xh),t.subVectors(xh,_h)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},el=class extends fs{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Mi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ir=class extends Ei{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new el}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tl=class extends fs{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends Ei{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},li=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nl=class extends fs{constructor(){super(new li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends Ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qo=new WeakMap,rr=class extends Rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Me("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Me("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Tn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{qo.has(a)===!0?(s&&s(qo.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Tn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qo.set(c,l),Tn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Tn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ji=-90,Zi=1,xa=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vt(Ji,Zi,e,t);s.layers=this.layers,this.add(s);let r=new vt(Ji,Zi,e,t);r.layers=this.layers,this.add(r);let a=new vt(Ji,Zi,e,t);a.layers=this.layers,this.add(a);let o=new vt(Ji,Zi,e,t);o.layers=this.layers,this.add(o);let c=new vt(Ji,Zi,e,t);c.layers=this.layers,this.add(c);let l=new vt(Ji,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ya=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ll="\\[\\]\\.:\\/",Jd=new RegExp("["+Ll+"]","g"),Nl="[^"+Ll+"]",Zd="[^"+Ll.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Nl),$d=/(WCOD+)?/.source.replace("WCOD",Zd),jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),ef=new RegExp("^"+Kd+$d+jd+Qd+"$"),tf=["material","materials","bones","map"],il=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=il;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c0=new Float32Array(1);var sl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ul(i,e,t,n){let s=nf(n);switch(t){case Tl:return i*e;case Ea:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case di:return i*e*2/s.components*s.byteLength;case Ra:return i*e*2/s.components*s.byteLength;case Al:return i*e*3/s.components*s.byteLength;case nn:return i*e*4/s.components*s.byteLength;case Ca:return i*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Da:case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case dr:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fr:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nf(i){switch(i){case qt:case vl:return{byteLength:1,components:1};case _s:case Sl:case vn:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case yn:case ba:case tn:return{byteLength:4,components:1};case Ml:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ru(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){let _=d[u],v=d[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){let v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,If=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,jf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Im=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:yf,bumpmap_pars_fragment:vf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Ef,color_pars_vertex:wf,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:If,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:Nf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Df,colorspace_fragment:Ff,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Vf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:jf,envmap_vertex:Gf,fog_vertex:Hf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Jf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Kf,lights_pars_begin:$f,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,lightprobes_pars_fragment:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:xp,morphinstance_vertex:yp,morphcolor_vertex:vp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:bp,normal_fragment_begin:Tp,normal_fragment_maps:Ap,normal_pars_fragment:Ep,normal_pars_vertex:wp,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Np,opaque_fragment:Up,packing:Dp,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Jp,skinnormal_vertex:Zp,specularmap_fragment:Kp,specularmap_pars_fragment:$p,tonemapping_fragment:jp,tonemapping_pars_fragment:Qp,transmission_fragment:em,transmission_pars_fragment:tm,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:dm,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:_m,linedashed_vert:xm,linedashed_frag:ym,meshbasic_vert:vm,meshbasic_frag:Sm,meshlambert_vert:Mm,meshlambert_frag:bm,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Em,meshnormal_frag:wm,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Im,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Nm,points_vert:Um,points_frag:Dm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},he={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Ln={basic:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ut([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ut([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ut([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ut([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ut([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ut([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ut([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ut([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Ut([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Ut([he.lights,he.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Ln.physical={uniforms:Ut([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var co={r:0,b:0,g:0},Vm=new Ue,Cu=new Pe;Cu.set(-1,0,0,0,1,0,0,0,1);function km(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(A){let R=A.isScene===!0?A.background:null;if(R&&R.isTexture){let S=A.backgroundBlurriness>0;R=e.get(R,S)}return R}function _(A){let R=!1,S=f(A);S===null?m(a,o):S&&S.isColor&&(m(S,1),R=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,R){let S=f(R);S&&(S.isCubeTexture||S.mapping===or)?(l===void 0&&(l=new Rt(new us(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ii(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(R.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cu),l.material.toneMapped=Oe.getTransfer(S.colorSpace)!==$e,(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Rt(new $s(2,2),new en({name:"BackgroundMaterial",uniforms:Ii(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(S.colorSpace)!==$e,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,R){A.getRGB(co,Pl(i)),t.buffers.color.setClear(co.r,co.g,co.b,R,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,m(a,o)},render:_,addToRenderList:v,dispose:p}}function Gm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,V,H,N,k){let Z=!1,J=d(U,N,H,V);r!==J&&(r=J,l(r.object)),Z=f(U,N,H,k),Z&&_(U,N,H,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(U,V,H,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,V,H,N){let k=N.wireframe===!0,Z=n[V.id];Z===void 0&&(Z={},n[V.id]=Z);let J=U.isInstancedMesh===!0?U.id:0,ne=Z[J];ne===void 0&&(ne={},Z[J]=ne);let X=ne[H.id];X===void 0&&(X={},ne[H.id]=X);let Q=X[k];return Q===void 0&&(Q=u(c()),X[k]=Q),Q}function u(U){let V=[],H=[],N=[];for(let k=0;k<t;k++)V[k]=0,H[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:H,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,V,H,N){let k=r.attributes,Z=V.attributes,J=0,ne=H.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=k[X],we=Z[X];if(we===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(we=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(we=U.instanceColor)),te===void 0||te.attribute!==we||we&&te.data!==we.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function _(U,V,H,N){let k={},Z=V.attributes,J=0,ne=H.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=Z[X];te===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));let we={};we.attribute=te,te&&te.data&&(we.data=te.data),k[X]=we,J++}r.attributes=k,r.attributesNum=J,r.index=N}function v(){let U=r.newAttributes;for(let V=0,H=U.length;V<H;V++)U[V]=0}function m(U){p(U,0)}function p(U,V){let H=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;H[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),k[U]!==V&&(i.vertexAttribDivisor(U,V),k[U]=V)}function A(){let U=r.newAttributes,V=r.enabledAttributes;for(let H=0,N=V.length;H<N;H++)V[H]!==U[H]&&(i.disableVertexAttribArray(H),V[H]=0)}function R(U,V,H,N,k,Z,J){J===!0?i.vertexAttribIPointer(U,V,H,k,Z):i.vertexAttribPointer(U,V,H,N,k,Z)}function S(U,V,H,N){v();let k=N.attributes,Z=H.getAttributes(),J=V.defaultAttributeValues;for(let ne in Z){let X=Z[ne];if(X.location>=0){let Q=k[ne];if(Q===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let te=Q.normalized,we=Q.itemSize,Ae=e.get(Q);if(Ae===void 0)continue;let st=Ae.buffer,Xe=Ae.type,Je=Ae.bytesPerElement,q=Xe===i.INT||Xe===i.UNSIGNED_INT||Q.gpuType===ba;if(Q.isInterleavedBufferAttribute){let j=Q.data,_e=j.stride,Le=Q.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<X.locationSize;me++)p(X.location+me,j.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<X.locationSize;me++)m(X.location+me);i.bindBuffer(i.ARRAY_BUFFER,st);for(let me=0;me<X.locationSize;me++)R(X.location+me,we/X.locationSize,Xe,te,_e*Je,(Le+we/X.locationSize*me)*Je,q)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,Q.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<X.locationSize;j++)m(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,st);for(let j=0;j<X.locationSize;j++)R(X.location+j,we/X.locationSize,Xe,te,we*Je,we/X.locationSize*j*Je,q)}}else if(J!==void 0){let te=J[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}A()}function M(){E();for(let U in n){let V=n[U];for(let H in V){let N=V[H];for(let k in N){let Z=N[k];for(let J in Z)h(Z[J].object),delete Z[J];delete N[k]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let H in V){let N=V[H];for(let k in N){let Z=N[k];for(let J in Z)h(Z[J].object),delete Z[J];delete N[k]}}delete n[U.id]}function w(U){for(let V in n){let H=n[V];for(let N in H){let k=H[N];if(k[U.id]===void 0)continue;let Z=k[U.id];for(let J in Z)h(Z[J].object),delete Z[J];delete k[U.id]}}}function x(U){for(let V in n){let H=n[V],N=U.isInstancedMesh===!0?U.id:0,k=H[N];if(k!==void 0){for(let Z in k){let J=k[Z];for(let ne in J)h(J[ne].object),delete J[ne];delete k[Z]}delete H[N],Object.keys(H).length===0&&delete n[V]}}}function E(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:L,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function Hm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==nn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==qt&&w!==tn&&!x&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Me("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Xm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,o=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let A=r?0:n,R=A*4,S=p.clippingState||null;c.value=S,S=h(_,u,R,f);for(let M=0;M!==R;++M)S[M]=t[M];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,_){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,_!==!0||m===null){let p=f+v*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,S=f;R!==v;++R,S+=4)a.copy(d[R]).applyMatrix4(A,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Ss=4,qm=6,Ym=20,Jm=256,mr=new li,ou=new Ce,Dl=null,Fl=0,Ol=0,Bl=!1,Zm=new F,Pi=new F,uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zm}=r;Dl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Fl,Ol),this._renderer.xr.enabled=Bl,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hi||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:vn,format:nn,colorSpace:Bt,depthBuffer:!1},s=lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Km(r)),this._blurMaterial=jm(r,e,t),this._ggxMaterial=$m(r,e,t)}return s}_compileMaterial(e){let t=new Rt(new Nt,e);this._renderer.compile(t,mr)}_sceneToCubeUV(e,t,n,s,r){let c=new vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ou),d.toneMapping=_n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Rt(new us,new Qt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,p=!0):(m.color.copy(ou),p=!0);for(let R=0;R<6;R++){let S=R%3;S===0?(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[R],r.y,r.z)):S===1?(c.up.set(0,0,l[R]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[R],r.z)):(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[R]));let M=this._cubeSize;vs(s,S*M,R>2?M:0,M,M),d.setRenderTarget(s),p&&d.render(v,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hi||e.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;vs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,mr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:_}=this,v=this._sizeLods[n],m=3*v*(n>_-Ss?n-_+Ss:0),p=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=_-t,vs(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(o,mr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,vs(e,m,p,3*v,2*v),s.setRenderTarget(e),s.render(o,mr)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Ss?s-this._lodMax+Ss:0),u=4*(this._cubeSize-h);vs(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(c,mr)}};function Km(i){let e=[],t=[],n=i,s=i-Ss+1+qm;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,_=new Float32Array(f*u*d),v=new Float32Array(f*u*d);for(let p=0;p<d;p++){let A=p%3*2/3-1,R=p>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(S,f*u*p);for(let M=0;M<u;M++){let b=h[M*2]*2-1,w=h[M*2+1]*2-1;p===0?Pi.set(1,w,b):p===1?Pi.set(-b,1,-w):p===2?Pi.set(-b,w,1):p===3?Pi.set(-1,w,-b):p===4?Pi.set(-b,-1,w):Pi.set(b,w,-1),Pi.toArray(v,(p*u+M)*f)}}let m=new Nt;m.setAttribute("position",new Mt(_,f)),m.setAttribute("outputDirection",new Mt(v,f)),t.push(new Rt(m,null)),n>Ss&&n--}return{lodMeshes:t,sizeLods:e}}function lu(i,e,t){let n=new kt(i,e,t);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function $m(i,e,t){return new en({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function jm(i,e,t){return new en({name:"SphericalGaussianBlur",defines:{SAMPLES:Ym,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function cu(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function hu(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function mo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var fo=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:In});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=mt),new xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===va||f===Sa)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new fo(_.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,_=f===va||f===Sa,v=f===hi||f===Ri;if(_||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new uo(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return _&&A&&A.height>0||v&&A&&c(A)?(n===null&&(n=new uo(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===va?u.mapping=hi:f===Sa&&(u.mapping=Ri),u}function c(u){let f=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&f++;return f===_}function l(u){let f=u.target;f.removeEventListener("dispose",l);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function eg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,_=d.attributes.position,v=0;if(_===void 0)return;if(f!==null){let A=f.array;v=f.version;for(let R=0,S=A.length;R<S;R+=3){let M=A[R+0],b=A[R+1],w=A[R+2];u.push(M,b,b,w,w,M)}}else{let A=_.array;v=_.version;for(let R=0,S=A.length/3-1;R<S;R+=3){let M=R+0,b=R+1,w=R+2;u.push(M,b,b,w,w,M)}}let m=new(_.count>=65535?ks:Vs)(u,1);m.version=v;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function ng(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){let n=new WeakMap,s=new et;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],R=0;f===!0&&(R=1),_===!0&&(R=2),v===!0&&(R=3);let S=o.attributes.position.count*R,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*d),w=new Os(b,S,M,d);w.type=tn,w.needsUpdate=!0;let x=R*4;for(let L=0;L<d;L++){let U=m[L],V=p[L],H=A[L],N=S*M*4*L;for(let k=0;k<U.count;k++){let Z=k*x;f===!0&&(s.fromBufferAttribute(U,k),b[N+Z+0]=s.x,b[N+Z+1]=s.y,b[N+Z+2]=s.z,b[N+Z+3]=0),_===!0&&(s.fromBufferAttribute(V,k),b[N+Z+4]=s.x,b[N+Z+5]=s.y,b[N+Z+6]=s.z,b[N+Z+7]=0),v===!0&&(s.fromBufferAttribute(H,k),b[N+Z+8]=s.x,b[N+Z+9]=s.y,b[N+Z+10]=s.z,b[N+Z+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Be(S,M)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ag={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function og(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Nt;l.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let h=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(l,h),u=new li(-1,1,1,-1,0,1),f=null,_=null,v=!1,m,p=null,A=[],R=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),c!==null&&c.setSize(S,M);for(let b=0;b<A.length;b++){let w=A[b];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){A=S,R=A.length>0&&A[0].isRenderPass===!0;let M=a.width,b=a.height;A.length>0&&o===null&&(o=new kt(M,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new kt(M,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<A.length;w++){let x=A[w];x.setSize&&x.setSize(M,b)}},this.begin=function(S,M){if(v||S.toneMapping===_n&&A.length===0)return!1;if(p=M,M!==null){let b=M.width,w=M.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return R===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=_n,!0},this.hasRenderPass=function(){return R},this.end=function(S,M){S.toneMapping=m,v=!0;let b=a,w=o;for(let x=0;x<A.length;x++){let E=A[x];E.enabled!==!1&&(E.render(S,w,b,M),E.needsSwap!==!1&&(b=w,w=w===o?c:o))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,h.defines={},Oe.getTransfer(f)===$e&&(h.defines.SRGB_TRANSFER="");let x=ag[_];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(p),S.render(d,u),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Iu=new bt,kl=new ai(1,1),Pu=new Os,Lu=new sa,Nu=new Js,uu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uu[s];if(r===void 0&&(r=new Float32Array(s),uu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function go(i,e){let t=du[e];t===void 0&&(t=new Int32Array(e),du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;mu.set(n),i.uniformMatrix2fv(this.addr,!1,mu),At(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;pu.set(n),i.uniformMatrix3fv(this.addr,!1,pu),At(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),At(t,n)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kl.compareFunction=t.isReversedDepthBuffer()?lo:oo,r=kl):r=Iu,t.setTexture2D(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nu,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pu,s)}function wg(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return vg;case 36295:return Sg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Eg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Pg(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ng(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dg(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function kg(i,e){i.uniform3uiv(this.addr,e)}function Gg(i,e){i.uniform4uiv(this.addr,e)}function Hg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl:a=Iu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Nu,r[a])}function qg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Ig;case 35666:return Pg;case 35674:return Lg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Dg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return Vg;case 36295:return kg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function gu(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),a=zl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gu(t,l===void 0?new Gl(o,i,e):new Hl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Wl(o),gu(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Jg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zg=37297,Kg=0;function $g(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var xu=new Pe;function jg(i){Oe._getMatrix(xu,Oe.workingColorSpace,i);let e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(Oe.getTransfer(i)){case Ds:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(e),o)}else return r}function Qg(i,e){let t=jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var e_={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[_l]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function t_(i,e){let t=e_[e];return t===void 0?(Me("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new F;function n_(){Oe.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function s_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(a_,l_)}var o_=new Map;function l_(i,e){let t=Fe[e];if(t===void 0){let n=o_.get(e);if(n!==void 0)t=Fe[n],Me('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Xl(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(c_,h_)}function h_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var u_={[ar]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function d_(i){return u_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[hi]:"ENVMAP_TYPE_CUBE",[Ri]:"ENVMAP_TYPE_CUBE",[or]:"ENVMAP_TYPE_CUBE_UV"};function p_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":f_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var m_={[Ri]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[ul]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function y_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=d_(t),l=p_(t),h=g_(t),d=x_(t),u=y_(t),f=i_(t),_=s_(r),v=s.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?Fe.tonemapping_pars_fragment:"",t.toneMapping!==_n?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Qg("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=Xl(a),a=vu(a,t),a=Su(a,t),o=Xl(o),o=vu(o,t),o=Su(o,t),a=Mu(a),o=Mu(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=A+m+a,S=A+p+o,M=_u(s,s.VERTEX_SHADER,R),b=_u(s,s.FRAGMENT_SHADER,S);s.attachShader(v,M),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(U){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(b)||"",k=V.trim(),Z=H.trim(),J=N.trim(),ne=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,b);else{let Q=yu(s,M,"vertex"),te=yu(s,b,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+Q+`
`+te)}else k!==""?Me("WebGLProgram: Program Info Log:",k):(Z===""||J==="")&&(X=!1);X&&(U.diagnostics={runnable:ne,programLog:k,vertexShader:{log:Z,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(b),x=new Ms(s,v),E=r_(s,v)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,Zg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}var S_=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function M_(i){return i===di||i===dr||i===fr}function b_(i,e,t,n,s,r){let a=new Bs,o=new ql,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,E,L,U,V,H){let N=U.fog,k=V.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ne=e.get(x.envMap||Z,J),X=ne&&ne.mapping===or?ne.image.height:null,Q=f[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,we=te!==void 0?te.length:0,Ae=0;k.morphAttributes.position!==void 0&&(Ae=1),k.morphAttributes.normal!==void 0&&(Ae=2),k.morphAttributes.color!==void 0&&(Ae=3);let st,Xe,Je,q;if(Q){let at=Ln[Q];st=at.vertexShader,Xe=at.fragmentShader}else{st=x.vertexShader,Xe=x.fragmentShader;let at=o.getVertexShaderStage(x),Ze=o.getFragmentShaderStage(x);o.update(x,at,Ze),Je=at.id,q=Ze.id}let j=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Le=V.isInstancedMesh===!0,me=V.isBatchedMesh===!0,ze=!!x.map,St=!!x.matcap,ke=!!ne,Ye=!!x.aoMap,rt=!!x.lightMap,We=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,Et=!!x.displacementMap,Vt=!!x.emissiveMap,ut=!!x.metalnessMap,_t=!!x.roughnessMap,P=x.anisotropy>0,Ct=x.clearcoat>0,je=x.dispersion>0,T=x.retroreflectivity>0,g=x.iridescence>0,D=x.sheen>0,z=x.transmission>0,W=P&&!!x.anisotropyMap,ie=Ct&&!!x.clearcoatMap,se=Ct&&!!x.clearcoatNormalMap,Y=Ct&&!!x.clearcoatRoughnessMap,$=g&&!!x.iridescenceMap,re=g&&!!x.iridescenceThicknessMap,be=D&&!!x.sheenColorMap,ce=D&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Te=!!x.specularColorMap,Re=!!x.specularIntensityMap,Ne=z&&!!x.transmissionMap,I=z&&!!x.thicknessMap,oe=!!x.gradientMap,K=!!x.alphaMap,le=x.alphaTest>0,fe=!!x.alphaHash,ee=!!x.extensions,Ee=_n;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ve={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:Xe,defines:x.defines,customVertexShaderID:Je,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:me,batchingColor:me&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:St,envMap:ke,envMapMode:ke&&ne.mapping,envMapCubeUVHeight:X,aoMap:Ye,lightMap:rt,bumpMap:We,normalMap:ct,displacementMap:Et,emissiveMap:Vt,normalMapObjectSpace:ct&&x.normalMapType===Xh,normalMapTangentSpace:ct&&x.normalMapType===ao,packedNormalMap:ct&&x.normalMapType===ao&&M_(x.normalMap.format),metalnessMap:ut,roughnessMap:_t,anisotropy:P,anisotropyMap:W,clearcoat:Ct,clearcoatMap:ie,clearcoatNormalMap:se,clearcoatRoughnessMap:Y,dispersion:je,retroreflection:T,iridescence:g,iridescenceMap:$,iridescenceThicknessMap:re,sheen:D,sheenColorMap:be,sheenRoughnessMap:ce,specularMap:ae,specularColorMap:Te,specularIntensityMap:Re,transmission:z,transmissionMap:Ne,thicknessMap:I,gradientMap:oe,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:le,alphaHash:fe,combine:x.combine,mapUv:ze&&_(x.map.channel),aoMapUv:Ye&&_(x.aoMap.channel),lightMapUv:rt&&_(x.lightMap.channel),bumpMapUv:We&&_(x.bumpMap.channel),normalMapUv:ct&&_(x.normalMap.channel),displacementMapUv:Et&&_(x.displacementMap.channel),emissiveMapUv:Vt&&_(x.emissiveMap.channel),metalnessMapUv:ut&&_(x.metalnessMap.channel),roughnessMapUv:_t&&_(x.roughnessMap.channel),anisotropyMapUv:W&&_(x.anisotropyMap.channel),clearcoatMapUv:ie&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(x.sheenRoughnessMap.channel),specularMapUv:ae&&_(x.specularMap.channel),specularColorMapUv:Te&&_(x.specularColorMap.channel),specularIntensityMapUv:Re&&_(x.specularIntensityMap.channel),transmissionMapUv:Ne&&_(x.transmissionMap.channel),thicknessMapUv:I&&_(x.thicknessMap.channel),alphaMapUv:K&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||P),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(ze||K),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&Oe.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function m(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(E,x),A(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function A(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function R(x){let E=f[x.type],L;if(E){let U=Ln[E];L=su.clone(U.uniforms)}else L=x.uniforms;return L}function S(x,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new v_(i,E,x,s),l.push(L),h.set(E,L)),L}function M(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:R,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:w}}function T_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function A_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Au(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,v,m,p){let A=i[e];return A===void 0?(A={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[e]=A):(A.id=u.id,A.object=u,A.geometry=f,A.material=_,A.materialVariant=a(u),A.groupOrder=v,A.renderOrder=u.renderOrder,A.z=m,A.group=p),e++,A}function c(u,f,_,v,m,p,A){A.reversedDepth===!0&&(m=-m);let R=o(u,f,_,v,m,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function l(u,f,_,v,m,p){let A=o(u,f,_,v,m,p);_.transmission>0?n.unshift(A):_.transparent===!0?s.unshift(A):t.unshift(A)}function h(u,f){t.length>1&&t.sort(u||A_),n.length>1&&n.sort(f||Tu),s.length>1&&s.sort(f||Tu)}function d(){for(let u=e,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function E_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function w_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function R_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C_=0;function I_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P_(i){let e=new w_,t=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Ue,a=new Ue;function o(l){let h=0,d=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,_=0,v=0,m=0,p=0,A=0,R=0,S=0,M=0,b=0,w=0,x=0,E=0,L=0;l.sort(I_);for(let V=0,H=l.length;V<H;V++){let N=l[V],k=N.color,Z=N.intensity,J=N.distance,ne=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===di?ne=N.shadow.map.texture:ne=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*Z,d+=k.g*Z,u+=k.b*Z;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],Z);L++}else if(N.isSunLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=ne;let we=Q.getViewportCount();for(let Ae=0;Ae<we;Ae++)n.sunShadowMatrix[v+Ae]=Q.getMatrix(Ae),n.sunShadowCascade[v+Ae]=Q._cascadeData[Ae];v+=we,_++}n.sun[f]=X,f++}else if(N.isDirectionalLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Q=N.shadow,te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=X,m++}else if(N.isSpotLight){let X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(k).multiplyScalar(Z),X.distance=J,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[A]=X;let Q=N.shadow;if(N.map&&(n.spotLightMap[x]=N.map,x++,Q.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[A]=Q.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[A]=te,n.spotShadowMap[A]=ne,w++}A++}else if(N.isRectAreaLight){let X=e.get(N);X.color.copy(k).multiplyScalar(Z),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[R]=X,R++}else if(N.isPointLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let Q=N.shadow,te=t.get(N);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=N.shadow.matrix,b++}n.point[p]=X,p++}else if(N.isHemisphereLight){let X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(Z),X.groundColor.copy(N.groundColor).multiplyScalar(Z),n.hemi[S]=X,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==A||U.rectAreaLength!==R||U.hemiLength!==S||U.numSunShadows!==_||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==w||U.numSpotMaps!==x||U.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=A,n.rectArea.length=R,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=A,U.rectAreaLength=R,U.hemiLength=S,U.numSunShadows=_,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=w,U.numSpotMaps=x,U.numLightProbes=L,n.version=C_++)}function c(l,h){let d=0,u=0,f=0,_=0,v=0,m=0,p=h.matrixWorldInverse;for(let A=0,R=l.length;A<R;A++){let S=l[A];if(S.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(S.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Eu(i){let e=new P_(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function L_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Eu(i),e.set(s,[o])):r>=a.length?(o=new Eu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],F_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],wu=new Ue,gr=new F,Vl=new F;function O_(i,e,t){let n=new ls,s=new Be,r=new Be,a=new et,o=new ca,c=new ha,l={},h=t.maxTextureSize,d={[Cn]:zt,[zt]:Cn,[on]:on},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Nt;_.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let p=this.type;this.render=function(b,w,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Sh&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let E=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(In),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=p!==this.type;H&&w.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=b.length;N<k;N++){let Z=b[N],J=Z.shadow;if(J===void 0){Me("WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ne=J.getFrameExtents();s.multiply(ne),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,J.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=X,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===ps){if(Z.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new kt(s.x,s.y,{format:di,type:vn,minFilter:mt,magFilter:mt,generateMipmaps:!1}),J.map.texture.name=Z.name+".shadowMap",J.map.depthTexture=new ai(s.x,s.y,tn),J.map.depthTexture.name=Z.name+".shadowMapDepth",J.map.depthTexture.format=An,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=pt,J.map.depthTexture.magFilter=pt}else Z.isPointLight?(J.map=new fo(s.x),J.map.depthTexture=new oa(s.x,yn)):(J.map=new kt(s.x,s.y),J.map.depthTexture=new ai(s.x,s.y,yn)),J.map.depthTexture.name=Z.name+".shadowMap",J.map.depthTexture.format=An,this.type===ar?(J.map.depthTexture.compareFunction=X?lo:oo,J.map.depthTexture.minFilter=mt,J.map.depthTexture.magFilter=mt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=pt,J.map.depthTexture.magFilter=pt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let Q=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Z.isPointLight!==!0&&J.updateMatrices(Z,x);for(let te=0;te<Q;te++){let we=J.getCamera(te);if(Z.isPointLight){let Ae=J.camera,st=J.matrix,Xe=Z.distance||Ae.far;Xe!==Ae.far&&(Ae.far=Xe,Ae.updateProjectionMatrix()),gr.setFromMatrixPosition(Z.matrixWorld),Ae.position.copy(gr),Vl.copy(Ae.position),Vl.add(D_[te]),Ae.up.copy(F_[te]),Ae.lookAt(Vl),Ae.updateMatrixWorld(),st.makeTranslation(-gr.x,-gr.y,-gr.z),wu.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),J._frustum.setFromProjectionMatrix(wu,Ae.coordinateSystem,Ae.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,te),i.clear();else{te===0&&(i.setRenderTarget(J.map),i.clear());let Ae=J.getViewport(te);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),V.viewport(a)}n=J.getFrustum(te),S(w,x,we,Z,this.type)}J.isPointLightShadow!==!0&&this.type===ps&&A(J,x),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,L,U)};function A(b,w){let x=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new kt(s.x,s.y,{format:di,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,x,u,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,x,f,v,null)}function R(b,w,x,E){let L=null,U=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)L=U;else if(L=x.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let V=L.uuid,H=w.uuid,N=l[V];N===void 0&&(N={},l[V]=N);let k=N[H];k===void 0&&(k=L.clone(),N[H]=k,w.addEventListener("dispose",M)),L=k}if(L.visible=w.visible,L.wireframe=w.wireframe,E===ps?L.side=w.shadowSide!==null?w.shadowSide:w.side:L.side=w.shadowSide!==null?w.shadowSide:d[w.side],L.alphaMap=w.alphaMap,L.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,L.map=w.map,L.clipShadows=w.clipShadows,L.clippingPlanes=w.clippingPlanes,L.clipIntersection=w.clipIntersection,L.displacementMap=w.displacementMap,L.displacementScale=w.displacementScale,L.displacementBias=w.displacementBias,L.wireframeLinewidth=w.wireframeLinewidth,L.linewidth=w.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=i.properties.get(L);V.light=x}return L}function S(b,w,x,E,L){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ps)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let H=e.update(b),N=b.material;if(Array.isArray(N)){let k=H.groups;for(let Z=0,J=k.length;Z<J;Z++){let ne=k[Z],X=N[ne.materialIndex];if(X&&X.visible){let Q=R(b,X,E,L);b.onBeforeShadow(i,b,w,x,H,Q,ne),i.renderBufferDirect(x,null,H,Q,b,ne),b.onAfterShadow(i,b,w,x,H,Q,ne)}}}else if(N.visible){let k=R(b,N,E,L);b.onBeforeShadow(i,b,w,x,H,k,null),i.renderBufferDirect(x,null,H,k,b,null),b.onAfterShadow(i,b,w,x,H,k,null)}}let V=b.children;for(let H=0,N=V.length;H<N;H++)S(V[H],w,x,E,L)}function M(b){b.target.removeEventListener("dispose",M);for(let x in l){let E=l[x],L=b.target.uuid;L in E&&(E[L].dispose(),delete E[L])}}}function B_(i,e){function t(){let I=!1,oe=new et,K=null,le=new et(0,0,0,0);return{setMask:function(fe){K!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ee,Ee,ve,at){at===!0&&(fe*=ve,ee*=ve,Ee*=ve),oe.set(fe,ee,Ee,ve),le.equals(oe)===!1&&(i.clearColor(fe,ee,Ee,ve),le.copy(oe))},reset:function(){I=!1,K=null,le.set(-1,0,0,0)}}}function n(){let I=!1,oe=!1,K=null,le=null,fe=null;return{setReversed:function(ee){if(oe!==ee){let Ee=e.get("EXT_clip_control");ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let ve=fe;fe=null,this.setClear(ve)}},getReversed:function(){return oe},setTest:function(ee){ee?j(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ee){K!==ee&&!I&&(i.depthMask(ee),K=ee)},setFunc:function(ee){if(oe&&(ee=nu[ee]),le!==ee){switch(ee){case Zr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ee}},setLocked:function(ee){I=ee},setClear:function(ee){fe!==ee&&(fe=ee,oe&&(ee=1-ee),i.clearDepth(ee))},reset:function(){I=!1,K=null,le=null,fe=null,oe=!1}}}function s(){let I=!1,oe=null,K=null,le=null,fe=null,ee=null,Ee=null,ve=null,at=null;return{setTest:function(Ze){I||(Ze?j(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ze){oe!==Ze&&!I&&(i.stencilMask(Ze),oe=Ze)},setFunc:function(Ze,cn,Sn){(K!==Ze||le!==cn||fe!==Sn)&&(i.stencilFunc(Ze,cn,Sn),K=Ze,le=cn,fe=Sn)},setOp:function(Ze,cn,Sn){(ee!==Ze||Ee!==cn||ve!==Sn)&&(i.stencilOp(Ze,cn,Sn),ee=Ze,Ee=cn,ve=Sn)},setLocked:function(Ze){I=Ze},setClear:function(Ze){at!==Ze&&(i.clearStencil(Ze),at=Ze)},reset:function(){I=!1,oe=null,K=null,le=null,fe=null,ee=null,Ee=null,ve=null,at=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],v=null,m=!1,p=null,A=null,R=null,S=null,M=null,b=null,w=null,x=new Ce(0,0,0),E=0,L=!1,U=null,V=null,H=null,N=null,k=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=ne>=2);let Q=null,te={},we=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),st=new et().fromArray(we),Xe=new et().fromArray(Ae);function Je(I,oe,K,le){let fe=new Uint8Array(4),ee=i.createTexture();i.bindTexture(I,ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<K;Ee++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(oe+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ee}let q={};q[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc($i),We(!1),ct(rl),j(i.CULL_FACE),Ye(In);function j(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function _e(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Le(I,oe){return u[I]!==oe?(i.bindFramebuffer(I,oe),u[I]=oe,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function me(I,oe){let K=_,le=!1;if(I){K=f.get(oe),K===void 0&&(K=[],f.set(oe,K));let fe=I.textures;if(K.length!==fe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Ee=fe.length;ee<Ee;ee++)K[ee]=i.COLOR_ATTACHMENT0+ee;K.length=fe.length,le=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,le=!0);le&&i.drawBuffers(K)}function ze(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let St={[wi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};St[Ah]=i.MIN,St[Eh]=i.MAX;let ke={[wh]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(I,oe,K,le,fe,ee,Ee,ve,at,Ze){if(I===In){m===!0&&(_e(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),I!==Mh){if(I!==p||Ze!==L){if((A!==wi||M!==wi)&&(i.blendEquation(i.FUNC_ADD),A=wi,M=wi),Ze)switch(I){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",I);break}else switch(I){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",I);break}R=null,S=null,b=null,w=null,x.set(0,0,0),E=0,p=I,L=Ze}return}fe=fe||oe,ee=ee||K,Ee=Ee||le,(oe!==A||fe!==M)&&(i.blendEquationSeparate(St[oe],St[fe]),A=oe,M=fe),(K!==R||le!==S||ee!==b||Ee!==w)&&(i.blendFuncSeparate(ke[K],ke[le],ke[ee],ke[Ee]),R=K,S=le,b=ee,w=Ee),(ve.equals(x)===!1||at!==E)&&(i.blendColor(ve.r,ve.g,ve.b,at),x.copy(ve),E=at),p=I,L=!1}function rt(I,oe){I.side===on?_e(i.CULL_FACE):j(i.CULL_FACE);let K=I.side===zt;oe&&(K=!K),We(K),I.blending===ms&&I.transparent===!1?Ye(In):Ye(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function ct(I){I!==yh?(j(i.CULL_FACE),I!==V&&(I===rl?i.cullFace(i.BACK):I===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),V=I}function Et(I){I!==H&&(J&&i.lineWidth(I),H=I)}function Vt(I,oe,K){I?(j(i.POLYGON_OFFSET_FILL),(N!==oe||k!==K)&&(N=oe,k=K,a.getReversed()&&(oe=-oe),i.polygonOffset(oe,K))):_e(i.POLYGON_OFFSET_FILL)}function ut(I){I?j(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function _t(I){I===void 0&&(I=i.TEXTURE0+Z-1),Q!==I&&(i.activeTexture(I),Q=I)}function P(I,oe,K){K===void 0&&(Q===null?K=i.TEXTURE0+Z-1:K=Q);let le=te[K];le===void 0&&(le={type:void 0,texture:void 0},te[K]=le),(le.type!==I||le.texture!==oe)&&(Q!==K&&(i.activeTexture(K),Q=K),i.bindTexture(I,oe||q[I]),le.type=I,le.texture=oe)}function Ct(){let I=te[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(I){Ie("WebGLState:",I)}}function T(){try{i.compressedTexImage3D(...arguments)}catch(I){Ie("WebGLState:",I)}}function g(){try{i.texSubImage2D(...arguments)}catch(I){Ie("WebGLState:",I)}}function D(){try{i.texSubImage3D(...arguments)}catch(I){Ie("WebGLState:",I)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ie("WebGLState:",I)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ie("WebGLState:",I)}}function ie(){try{i.texStorage2D(...arguments)}catch(I){Ie("WebGLState:",I)}}function se(){try{i.texStorage3D(...arguments)}catch(I){Ie("WebGLState:",I)}}function Y(){try{i.texImage2D(...arguments)}catch(I){Ie("WebGLState:",I)}}function $(){try{i.texImage3D(...arguments)}catch(I){Ie("WebGLState:",I)}}function re(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function be(I,oe){d[I]!==oe&&(i.pixelStorei(I,oe),d[I]=oe)}function ce(I){st.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),st.copy(I))}function ae(I){Xe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Xe.copy(I))}function Te(I,oe){let K=l.get(oe);K===void 0&&(K=new WeakMap,l.set(oe,K));let le=K.get(I);le===void 0&&(le=i.getUniformBlockIndex(oe,I.name),K.set(I,le))}function Re(I,oe){let le=l.get(oe).get(I);c.get(oe)!==le&&(i.uniformBlockBinding(oe,le,I.__bindingPointIndex),c.set(oe,le))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,te={},u={},f=new WeakMap,_=[],v=null,m=!1,p=null,A=null,R=null,S=null,M=null,b=null,w=null,x=new Ce(0,0,0),E=0,L=!1,U=null,V=null,H=null,N=null,k=null,st.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:_e,bindFramebuffer:Le,drawBuffers:me,useProgram:ze,setBlending:Ye,setMaterial:rt,setFlipSided:We,setCullFace:ct,setLineWidth:Et,setPolygonOffset:Vt,setScissorTest:ut,activeTexture:_t,bindTexture:P,unbindTexture:Ct,compressedTexImage2D:je,compressedTexImage3D:T,texImage2D:Y,texImage3D:$,pixelStorei:be,getParameter:re,updateUBOMapping:Te,uniformBlockBinding:Re,texStorage2D:ie,texStorage3D:se,texSubImage2D:g,texSubImage3D:D,compressedTexSubImage2D:z,compressedTexSubImage3D:W,scissor:ce,viewport:ae,reset:Ne}}function z_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,d=new Set,u,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,g){return _?new OffscreenCanvas(T,g):es("canvas")}function m(T,g,D){let z=1,W=je(T);if((W.width>D||W.height>D)&&(z=D/Math.max(W.width,W.height)),z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ie=Math.floor(z*W.width),se=Math.floor(z*W.height);u===void 0&&(u=v(ie,se));let Y=g?v(ie,se):u;return Y.width=ie,Y.height=se,Y.getContext("2d").drawImage(T,0,0,ie,se),Me("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+ie+"x"+se+")."),Y}else return"data"in T&&Me("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T;return T}function p(T){return T.generateMipmaps}function A(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,g,D,z,W,ie=!1){if(T!==null){if(i[T]!==void 0)return i[T];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se;z&&(se=e.get("EXT_texture_norm16"),se||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=g;if(g===i.RED&&(D===i.FLOAT&&(Y=i.R32F),D===i.HALF_FLOAT&&(Y=i.R16F),D===i.UNSIGNED_BYTE&&(Y=i.R8),D===i.UNSIGNED_SHORT&&se&&(Y=se.R16_EXT),D===i.SHORT&&se&&(Y=se.R16_SNORM_EXT)),g===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.R8UI),D===i.UNSIGNED_SHORT&&(Y=i.R16UI),D===i.UNSIGNED_INT&&(Y=i.R32UI),D===i.BYTE&&(Y=i.R8I),D===i.SHORT&&(Y=i.R16I),D===i.INT&&(Y=i.R32I)),g===i.RG&&(D===i.FLOAT&&(Y=i.RG32F),D===i.HALF_FLOAT&&(Y=i.RG16F),D===i.UNSIGNED_BYTE&&(Y=i.RG8),D===i.UNSIGNED_SHORT&&se&&(Y=se.RG16_EXT),D===i.SHORT&&se&&(Y=se.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RG8UI),D===i.UNSIGNED_SHORT&&(Y=i.RG16UI),D===i.UNSIGNED_INT&&(Y=i.RG32UI),D===i.BYTE&&(Y=i.RG8I),D===i.SHORT&&(Y=i.RG16I),D===i.INT&&(Y=i.RG32I)),g===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),D===i.UNSIGNED_INT&&(Y=i.RGB32UI),D===i.BYTE&&(Y=i.RGB8I),D===i.SHORT&&(Y=i.RGB16I),D===i.INT&&(Y=i.RGB32I)),g===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),D===i.UNSIGNED_INT&&(Y=i.RGBA32UI),D===i.BYTE&&(Y=i.RGBA8I),D===i.SHORT&&(Y=i.RGBA16I),D===i.INT&&(Y=i.RGBA32I)),g===i.RGB&&(D===i.UNSIGNED_SHORT&&se&&(Y=se.RGB16_EXT),D===i.SHORT&&se&&(Y=se.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),g===i.RGBA){let $=ie?Ds:Oe.getTransfer(W);D===i.FLOAT&&(Y=i.RGBA32F),D===i.HALF_FLOAT&&(Y=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Y=$===$e?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&se&&(Y=se.RGBA16_EXT),D===i.SHORT&&se&&(Y=se.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(T,g){let D;return T?g===null||g===yn||g===xs?D=i.DEPTH24_STENCIL8:g===tn?D=i.DEPTH32F_STENCIL8:g===_s&&(D=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===yn||g===xs?D=i.DEPTH_COMPONENT24:g===tn?D=i.DEPTH_COMPONENT32F:g===_s&&(D=i.DEPTH_COMPONENT16),D}function b(T,g){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==pt&&T.minFilter!==mt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function w(T){let g=T.target;g.removeEventListener("dispose",w),E(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&d.delete(g)}function x(T){let g=T.target;g.removeEventListener("dispose",x),U(g)}function E(T){let g=n.get(T);if(g.__webglInit===void 0)return;let D=T.source,z=f.get(D);if(z){let W=z[g.__cacheKey];W.usedTimes--,W.usedTimes===0&&L(T),Object.keys(z).length===0&&f.delete(D)}n.remove(T)}function L(T){let g=n.get(T);i.deleteTexture(g.__webglTexture);let D=T.source,z=f.get(D);delete z[g.__cacheKey],a.memory.textures--}function U(T){let g=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(g.__webglFramebuffer[z]))for(let W=0;W<g.__webglFramebuffer[z].length;W++)i.deleteFramebuffer(g.__webglFramebuffer[z][W]);else i.deleteFramebuffer(g.__webglFramebuffer[z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[z])}else{if(Array.isArray(g.__webglFramebuffer))for(let z=0;z<g.__webglFramebuffer.length;z++)i.deleteFramebuffer(g.__webglFramebuffer[z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let z=0;z<g.__webglColorRenderbuffer.length;z++)g.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let D=T.textures;for(let z=0,W=D.length;z<W;z++){let ie=n.get(D[z]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(D[z])}n.remove(T)}let V=0;function H(){V=0}function N(){return V}function k(T){V=T}function Z(){let T=V;return T>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function J(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function ne(T,g){let D=n.get(T);if(T.isVideoTexture&&P(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){let z=T.image;if(z===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(D,T,g);return}}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+g)}function X(T,g){let D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){_e(D,T,g);return}else T.isExternalTexture&&(D.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+g)}function Q(T,g){let D=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){_e(D,T,g);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+g)}function te(T,g){let D=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&D.__version!==T.version){Le(D,T,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+g)}let we={[ri]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[ji]:i.MIRRORED_REPEAT},Ae={[pt]:i.NEAREST,[Ma]:i.NEAREST_MIPMAP_NEAREST,[Ci]:i.NEAREST_MIPMAP_LINEAR,[mt]:i.LINEAR,[gs]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},st={[Yh]:i.NEVER,[jh]:i.ALWAYS,[Jh]:i.LESS,[oo]:i.LEQUAL,[Zh]:i.EQUAL,[lo]:i.GEQUAL,[Kh]:i.GREATER,[$h]:i.NOTEQUAL};function Xe(T,g){if(g.type===tn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===mt||g.magFilter===gs||g.magFilter===Ci||g.magFilter===xn||g.minFilter===mt||g.minFilter===gs||g.minFilter===Ci||g.minFilter===xn)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,we[g.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[g.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[g.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ae[g.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ae[g.minFilter]),g.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,st[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===pt||g.minFilter!==Ci&&g.minFilter!==xn||g.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Je(T,g){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",w));let z=g.source,W=f.get(z);W===void 0&&(W={},f.set(z,W));let ie=J(g);if(ie!==T.__cacheKey){W[ie]===void 0&&(W[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),W[ie].usedTimes++;let se=W[T.__cacheKey];se!==void 0&&(W[T.__cacheKey].usedTimes--,se.usedTimes===0&&L(g)),T.__cacheKey=ie,T.__webglTexture=W[ie].texture}return D}function q(T,g,D){return Math.floor(Math.floor(T/D)/g)}function j(T,g,D,z){let ie=T.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,D,z,g.data);else{ie.sort((be,ce)=>be.start-ce.start);let se=0;for(let be=1;be<ie.length;be++){let ce=ie[se],ae=ie[be],Te=ce.start+ce.count,Re=q(ae.start,g.width,4),Ne=q(ce.start,g.width,4);ae.start<=Te+1&&Re===Ne&&q(ae.start+ae.count-1,g.width,4)===Re?ce.count=Math.max(ce.count,ae.start+ae.count-ce.start):(++se,ie[se]=ae)}ie.length=se+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let be=0,ce=ie.length;be<ce;be++){let ae=ie[be],Te=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Ne=Te%g.width,I=Math.floor(Te/g.width),oe=Re,K=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Ne,I,oe,K,D,z,g.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function _e(T,g,D){let z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(z=i.TEXTURE_3D);let W=Je(T,g),ie=g.source;t.bindTexture(z,T.__webglTexture,i.TEXTURE0+D);let se=n.get(ie);if(ie.version!==se.__version||W===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let K=Oe.getPrimaries(Oe.workingColorSpace),le=g.colorSpace===Jn?null:Oe.getPrimaries(g.colorSpace),fe=g.colorSpace===Jn||K===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let $=m(g.image,!1,s.maxTextureSize);$=Ct(g,$);let re=r.convert(g.format,g.colorSpace),be=r.convert(g.type),ce=S(g.internalFormat,re,be,g.normalized,g.colorSpace,g.isVideoTexture);Xe(z,g);let ae,Te=g.mipmaps,Re=g.isVideoTexture!==!0,Ne=se.__version===void 0||W===!0,I=ie.dataReady,oe=b(g,$);if(g.isDepthTexture)ce=M(g.format===ui,g.type),Ne&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ce,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ce,$.width,$.height,0,re,be,null));else if(g.isDataTexture)if(Te.length>0){Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,oe,ce,Te[0].width,Te[0].height);for(let K=0,le=Te.length;K<le;K++)ae=Te[K],Re?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ae.width,ae.height,re,be,ae.data):t.texImage2D(i.TEXTURE_2D,K,ce,ae.width,ae.height,0,re,be,ae.data);g.generateMipmaps=!1}else Re?(Ne&&t.texStorage2D(i.TEXTURE_2D,oe,ce,$.width,$.height),I&&j(g,$,re,be)):t.texImage2D(i.TEXTURE_2D,0,ce,$.width,$.height,0,re,be,$.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Re&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ce,Te[0].width,Te[0].height,$.depth);for(let K=0,le=Te.length;K<le;K++)if(ae=Te[K],g.format!==nn)if(re!==null)if(Re){if(I)if(g.layerUpdates.size>0){let fe=Ul(ae.width,ae.height,g.format,g.type);for(let ee of g.layerUpdates){let Ee=ae.data.subarray(ee*fe/ae.data.BYTES_PER_ELEMENT,(ee+1)*fe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ee,ae.width,ae.height,1,re,Ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ae.width,ae.height,$.depth,re,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,ce,ae.width,ae.height,$.depth,0,ae.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ae.width,ae.height,$.depth,re,be,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,ce,ae.width,ae.height,$.depth,0,re,be,ae.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Re&&Ne&&t.texStorage2D(i.TEXTURE_2D,oe,ce,Te[0].width,Te[0].height);for(let K=0,le=Te.length;K<le;K++)ae=Te[K],g.format!==nn?re!==null?Re?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,ae.width,ae.height,re,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,K,ce,ae.width,ae.height,0,ae.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ae.width,ae.height,re,be,ae.data):t.texImage2D(i.TEXTURE_2D,K,ce,ae.width,ae.height,0,re,be,ae.data)}else if(g.isDataArrayTexture)if(Re){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ce,$.width,$.height,$.depth),I)if(g.layerUpdates.size>0){let K=Ul($.width,$.height,g.format,g.type);for(let le of g.layerUpdates){let fe=$.data.subarray(le*K/$.data.BYTES_PER_ELEMENT,(le+1)*K/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,$.width,$.height,1,re,be,fe)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,be,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,$.width,$.height,$.depth,0,re,be,$.data);else if(g.isData3DTexture)Re?(Ne&&t.texStorage3D(i.TEXTURE_3D,oe,ce,$.width,$.height,$.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,be,$.data)):t.texImage3D(i.TEXTURE_3D,0,ce,$.width,$.height,$.depth,0,re,be,$.data);else if(g.isFramebufferTexture){if(Ne)if(Re)t.texStorage2D(i.TEXTURE_2D,oe,ce,$.width,$.height);else{let K=$.width,le=$.height;for(let fe=0;fe<oe;fe++)t.texImage2D(i.TEXTURE_2D,fe,ce,K,le,0,re,be,null),K>>=1,le>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let K=i.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),$.parentNode!==K){K.appendChild($),d.add(g),K.onpaint=le=>{let fe=le.changedElements;for(let ee of d)fe.includes(ee.image)&&(ee.needsUpdate=!0)},K.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let fe=i.RGBA,ee=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,fe,ee,Ee,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Re&&Ne){let K=je(Te[0]);t.texStorage2D(i.TEXTURE_2D,oe,ce,K.width,K.height)}for(let K=0,le=Te.length;K<le;K++)ae=Te[K],Re?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,re,be,ae):t.texImage2D(i.TEXTURE_2D,K,ce,re,be,ae);g.generateMipmaps=!1}else if(Re){if(Ne){let K=je($);t.texStorage2D(i.TEXTURE_2D,oe,ce,K.width,K.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,be,$)}else t.texImage2D(i.TEXTURE_2D,0,ce,re,be,$);p(g)&&A(z),se.__version=ie.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function Le(T,g,D){if(g.image.length!==6)return;let z=Je(T,g),W=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+D);let ie=n.get(W);if(W.version!==ie.__version||z===!0){t.activeTexture(i.TEXTURE0+D);let se=Oe.getPrimaries(Oe.workingColorSpace),Y=g.colorSpace===Jn?null:Oe.getPrimaries(g.colorSpace),$=g.colorSpace===Jn||se===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let re=g.isCompressedTexture||g.image[0].isCompressedTexture,be=g.image[0]&&g.image[0].isDataTexture,ce=[];for(let ee=0;ee<6;ee++)!re&&!be?ce[ee]=m(g.image[ee],!0,s.maxCubemapSize):ce[ee]=be?g.image[ee].image:g.image[ee],ce[ee]=Ct(g,ce[ee]);let ae=ce[0],Te=r.convert(g.format,g.colorSpace),Re=r.convert(g.type),Ne=S(g.internalFormat,Te,Re,g.normalized,g.colorSpace),I=g.isVideoTexture!==!0,oe=ie.__version===void 0||z===!0,K=W.dataReady,le=b(g,ae);Xe(i.TEXTURE_CUBE_MAP,g);let fe;if(re){I&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ne,ae.width,ae.height);for(let ee=0;ee<6;ee++){fe=ce[ee].mipmaps;for(let Ee=0;Ee<fe.length;Ee++){let ve=fe[Ee];g.format!==nn?Te!==null?I?K&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,ve.width,ve.height,Te,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ne,ve.width,ve.height,0,ve.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,0,0,ve.width,ve.height,Te,Re,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee,Ne,ve.width,ve.height,0,Te,Re,ve.data)}}}else{if(fe=g.mipmaps,I&&oe){fe.length>0&&le++;let ee=je(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ne,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(be){I?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ce[ee].width,ce[ee].height,Te,Re,ce[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ne,ce[ee].width,ce[ee].height,0,Te,Re,ce[ee].data);for(let Ee=0;Ee<fe.length;Ee++){let at=fe[Ee].image[ee].image;I?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,at.width,at.height,Te,Re,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ne,at.width,at.height,0,Te,Re,at.data)}}else{I?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Te,Re,ce[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Ne,Te,Re,ce[ee]);for(let Ee=0;Ee<fe.length;Ee++){let ve=fe[Ee];I?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,0,0,Te,Re,ve.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ee+1,Ne,Te,Re,ve.image[ee])}}}p(g)&&A(i.TEXTURE_CUBE_MAP),ie.__version=W.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function me(T,g,D,z,W,ie){let se=r.convert(D.format,D.colorSpace),Y=r.convert(D.type),$=S(D.internalFormat,se,Y,D.normalized,D.colorSpace),re=n.get(g),be=n.get(D);if(be.__renderTarget=g,!re.__hasExternalTextures){let ce=Math.max(1,g.width>>ie),ae=Math.max(1,g.height>>ie);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,ie,$,ce,ae,g.depth,0,se,Y,null):t.texImage2D(W,ie,$,ce,ae,0,se,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,W,be.__webglTexture,0,ut(g)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,W,be.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(T,g,D){if(i.bindRenderbuffer(i.RENDERBUFFER,T),g.depthBuffer){let z=g.depthTexture,W=z&&z.isDepthTexture?z.type:null,ie=M(g.stencilBuffer,W),se=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(g),ie,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(g),ie,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ie,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,T)}else{let z=g.textures;for(let W=0;W<z.length;W++){let ie=z[W],se=r.convert(ie.format,ie.colorSpace),Y=r.convert(ie.type),$=S(ie.internalFormat,se,Y,ie.normalized,ie.colorSpace);_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(g),$,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(g),$,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,$,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,g,D){let z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(g.depthTexture);if(W.__renderTarget=g,(!W.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),z){if(W.__webglInit===void 0&&(W.__webglInit=!0,g.depthTexture.addEventListener("dispose",w)),W.__webglTexture===void 0){W.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,g.depthTexture);let re=r.convert(g.depthTexture.format),be=r.convert(g.depthTexture.type),ce;g.depthTexture.format===An?ce=i.DEPTH_COMPONENT24:g.depthTexture.format===ui&&(ce=i.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ce,g.width,g.height,0,re,be,null)}}else ne(g.depthTexture,0);let ie=W.__webglTexture,se=ut(g),Y=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,$=g.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===An)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Y,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,$,Y,ie,0);else if(g.depthTexture.format===ui)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Y,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,$,Y,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(T){let g=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),z){let W=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,z.removeEventListener("dispose",W)};z.addEventListener("dispose",W),g.__depthDisposeCallback=W}g.__boundDepthTexture=z}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(D)for(let z=0;z<6;z++)St(g.__webglFramebuffer[z],T,z);else{let z=T.texture.mipmaps;z&&z.length>0?St(g.__webglFramebuffer[0],T,0):St(g.__webglFramebuffer,T,0)}else if(D){g.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[z]),g.__webglDepthbuffer[z]===void 0)g.__webglDepthbuffer[z]=i.createRenderbuffer(),ze(g.__webglDepthbuffer[z],T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ie)}}else{let z=T.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),ze(g.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(T,g,D){let z=n.get(T);g!==void 0&&me(z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ke(T)}function rt(T){let g=T.texture,D=n.get(T),z=n.get(g);T.addEventListener("dispose",x);let W=T.textures,ie=T.isWebGLCubeRenderTarget===!0,se=W.length>1;if(se||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=g.version,a.memory.textures++),ie){D.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer[Y]=[];for(let $=0;$<g.mipmaps.length;$++)D.__webglFramebuffer[Y][$]=i.createFramebuffer()}else D.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer=[];for(let Y=0;Y<g.mipmaps.length;Y++)D.__webglFramebuffer[Y]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(se)for(let Y=0,$=W.length;Y<$;Y++){let re=n.get(W[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&_t(T)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Y=0;Y<W.length;Y++){let $=W[Y];D.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Y]);let re=r.convert($.format,$.colorSpace),be=r.convert($.type),ce=S($.internalFormat,re,be,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),ae=ut(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,D.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,g);for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)me(D.__webglFramebuffer[Y][$],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else me(D.__webglFramebuffer[Y],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);p(g)&&A(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let Y=0,$=W.length;Y<$;Y++){let re=W[Y],be=n.get(re),ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,be.__webglTexture),Xe(ce,re),me(D.__webglFramebuffer,T,re,i.COLOR_ATTACHMENT0+Y,ce,0),p(re)&&A(ce)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,z.__webglTexture),Xe(Y,g),g.mipmaps&&g.mipmaps.length>0)for(let $=0;$<g.mipmaps.length;$++)me(D.__webglFramebuffer[$],T,g,i.COLOR_ATTACHMENT0,Y,$);else me(D.__webglFramebuffer,T,g,i.COLOR_ATTACHMENT0,Y,0);p(g)&&A(Y),t.unbindTexture()}T.depthBuffer&&ke(T)}function We(T){let g=T.textures;for(let D=0,z=g.length;D<z;D++){let W=g[D];if(p(W)){let ie=R(T),se=n.get(W).__webglTexture;t.bindTexture(ie,se),A(ie),t.unbindTexture()}}}let ct=[],Et=[];function Vt(T){if(T.samples>0){if(_t(T)===!1){let g=T.textures,D=T.width,z=T.height,W=i.COLOR_BUFFER_BIT,ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(T),Y=g.length>1;if(Y)for(let re=0;re<g.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let $=T.texture.mipmaps;$&&$.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<g.length;re++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let be=n.get(g[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,D,z,0,0,D,z,W,i.NEAREST),c===!0&&(ct.length=0,Et.length=0,ct.push(i.COLOR_ATTACHMENT0+re),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(ct.push(ie),Et.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<g.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);let be=n.get(g[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let g=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ut(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let g=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function P(T){let g=a.render.frame;h.get(T)!==g&&(h.set(T,g),T.update())}function Ct(T,g){let D=T.colorSpace,z=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||D!==Bt&&D!==Jn&&(Oe.getTransfer(D)===$e?(z!==nn||W!==qt)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",D)),g}function je(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=H,this.getTextureUnits=N,this.setTextureUnits=k,this.setTexture2D=ne,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=Ye,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=me,this.useMultisampledRTT=_t,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function V_(i,e){function t(n,s=Jn){let r,a=Oe.getTransfer(s);if(n===qt)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===Sl)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===nn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===di)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Pa||n===La||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Da||n===Fa||n===Oa||n===Ba||n===dr||n===za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Da)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return r.COMPRESSED_R11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===ka||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Ja||n===Za||n===Ka||n===$a||n===ja||n===Qa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eo)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===fr||n===ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ks(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends En{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,_=null,v=typeof XRWebGLBinding<"u",m=new Jl,p={},A=t.getContextAttributes(),R=null,S=null,M=[],b=[],w=new Be,x=null,E=null,L=new vt;L.viewport=new et;let U=new vt;U.viewport=new et;let V=[L,U],H=new ya,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=M[q];return j===void 0&&(j=new is,M[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=M[q];return j===void 0&&(j=new is,M[q]=j),j.getGripSpace()},this.getHand=function(q){let j=M[q];return j===void 0&&(j=new is,M[q]=j),j.getHandSpace()};function Z(q){let j=b.indexOf(q.inputSource);if(j===-1)return;let _e=M[j];_e!==void 0&&(_e.update(q.inputSource,q.frame,l||a),_e.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ne);for(let q=0;q<M.length;q++){let j=b[q];j!==null&&(b[q]=null,M[q].disconnect(j))}N=null,k=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(R),f=null,u=null,d=null,s=null,S=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ne),A.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,me=null;A.depth&&(me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=A.stencil?ui:An,Le=A.stencil?xs:yn);let ze={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new kt(u.textureWidth,u.textureHeight,{format:nn,type:qt,depthTexture:new ai(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new kt(f.framebufferWidth,f.framebufferHeight,{format:nn,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(q){for(let j=0;j<q.removed.length;j++){let _e=q.removed[j],Le=b.indexOf(_e);Le>=0&&(b[Le]=null,M[Le].disconnect(_e))}for(let j=0;j<q.added.length;j++){let _e=q.added[j],Le=b.indexOf(_e);if(Le===-1){for(let ze=0;ze<M.length;ze++)if(ze>=b.length){b.push(_e),Le=ze;break}else if(b[ze]===null){b[ze]=_e,Le=ze;break}if(Le===-1)break}let me=M[Le];me&&me.connect(_e)}}let X=new F,Q=new F;function te(q,j,_e){X.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(_e.matrixWorld);let Le=X.distanceTo(Q),me=j.projectionMatrix.elements,ze=_e.projectionMatrix.elements,St=me[14]/(me[10]-1),ke=me[14]/(me[10]+1),Ye=(me[9]+1)/me[5],rt=(me[9]-1)/me[5],We=(me[8]-1)/me[0],ct=(ze[8]+1)/ze[0],Et=St*We,Vt=St*ct,ut=Le/(-We+ct),_t=ut*-We;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),me[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let P=St+ut,Ct=ke+ut,je=Et-_t,T=Vt+(Le-_t),g=Ye*ke/Ct*P,D=rt*ke/Ct*P;q.projectionMatrix.makePerspective(je,T,g,D,P,Ct),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function we(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,_e=q.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),H.near=U.near=L.near=j,H.far=U.far=L.far=_e,(N!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,k=H.far),H.layers.mask=q.layers.mask|6,L.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let Le=q.parent,me=H.cameras;we(H,Le);for(let ze=0;ze<me.length;ze++)we(me[ze],Le);me.length===2?te(H,L,U):H.projectionMatrix.copy(L.projectionMatrix),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),Ae(q,H,Le)};function Ae(q,j,_e){_e===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(_e.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let st=null;function Xe(q,j){if(h=j.getViewerPose(l||a),_=j,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;_e.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let ke=0;ke<_e.length;ke++){let Ye=_e[ke],rt=null;if(f!==null)rt=f.getViewport(Ye);else{let ct=d.getViewSubImage(u,Ye);rt=ct.viewport,ke===0&&(e.setRenderTargetTextures(S,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(S))}let We=V[ke];We===void 0&&(We=new vt,We.layers.enable(ke),We.viewport=new et,V[ke]=We),We.matrix.fromArray(Ye.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ye.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(rt.x,rt.y,rt.width,rt.height),ke===0&&(H.matrix.copy(We.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(We)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ke=d.getDepthInformation(_e[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<_e.length;ke++){let Ye=_e[ke].camera;if(Ye){let rt=p[Ye];rt||(rt=new Ks,p[Ye]=rt);let We=d.getCameraImage(Ye);rt.sourceTexture=We}}}}for(let _e=0;_e<M.length;_e++){let Le=b[_e],me=M[_e];Le!==null&&me!==void 0&&me.update(Le,j,l||a)}st&&st(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let Je=new Ru;Je.setAnimationLoop(Xe),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}},H_=new Ue,Uu=new Pe;Uu.set(-1,0,0,0,1,0,0,0,1);function W_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,R,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,A,R):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),R=A.envMap,S=A.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=R*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let b=M.program;n.uniformBlockBinding(S,b)}function l(S,M){let b=s[S.id];b===void 0&&(m(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",A));let w=M.program;n.updateUBOMapping(S,w);let x=e.render.frame;r[S.id]!==x&&(u(S),r[S.id]=x)}function h(S){let M=d();S.__bindingPointIndex=M;let b=i.createBuffer(),w=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let M=s[S.id],b=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,E=b.length;x<E;x++){let L=b[x];if(Array.isArray(L))for(let U=0,V=L.length;U<V;U++)f(L[U],x,U,w);else f(L,x,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,b,w){if(v(S,M,b,w)===!0){let x=S.__offset,E=S.value;if(Array.isArray(E)){let L=0;for(let U=0;U<E.length;U++){let V=E[U],H=p(V);_(V,S.__data,L),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(L+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(E,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function _(S,M,b){typeof S=="number"||typeof S=="boolean"?M[0]=S:S.isMatrix3?(M[0]=S.elements[0],M[1]=S.elements[1],M[2]=S.elements[2],M[3]=0,M[4]=S.elements[3],M[5]=S.elements[4],M[6]=S.elements[5],M[7]=0,M[8]=S.elements[6],M[9]=S.elements[7],M[10]=S.elements[8],M[11]=0):ArrayBuffer.isView(S)?M.set(new S.constructor(S.buffer,S.byteOffset,M.length)):S.toArray(M,b)}function v(S,M,b,w){let x=S.value,E=M+"_"+b;if(w[E]===void 0)return typeof x=="number"||typeof x=="boolean"?w[E]=x:ArrayBuffer.isView(x)?w[E]=x.slice():w[E]=x.clone(),!0;{let L=w[E];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return w[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function m(S){let M=S.uniforms,b=0,w=16;for(let E=0,L=M.length;E<L;E++){let U=Array.isArray(M[E])?M[E]:[M[E]];for(let V=0,H=U.length;V<H;V++){let N=U[V],k=Array.isArray(N.value)?N.value:[N.value];for(let Z=0,J=k.length;Z<J;Z++){let ne=k[Z],X=p(ne),Q=b%w,te=Q%X.boundary,we=Q+te;b+=te,we!==0&&w-we<X.storage&&(b+=w-we),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=X.storage}}}let x=b%w;return x>0&&(b+=w-x),S.__size=b,S.__cache={},this}function p(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",S),M}function A(S){let M=S.target;M.removeEventListener("dispose",A);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function R(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:R}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function Y_(){return Pn===null&&(Pn=new os(q_,16,16,di,vn),Pn.name="DFG_LUT",Pn.minFilter=mt,Pn.magFilter=mt,Pn.wrapS=an,Pn.wrapT=an,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var po=class{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=qt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=f,m=new Set([Ca,Ra,wa]),p=new Set([qt,yn,_s,xs,Ta,Aa]),A=new Uint32Array(4),R=new Int32Array(4),S=new F,M=null,b=null,w=[],x=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,V=null,H=null,N=null,k=null;this._outputColorSpace=dt;let Z=0,J=0,ne=null,X=-1,Q=null,te=new et,we=new et,Ae=null,st=new Ce(0),Xe=0,Je=t.width,q=t.height,j=1,_e=null,Le=null,me=new et(0,0,Je,q),ze=new et(0,0,Je,q),St=!1,ke=new ls,Ye=!1,rt=!1,We=new Ue,ct=new F,Et=new et,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function _t(){return ne===null?j:1}let P=n;function Ct(y,C){return t.getContext(y,C)}let je,T,g,D,z,W,ie,se,Y,$,re,be,ce,ae,Te,Re,Ne,I,oe,K,le,fe,ee;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",cn,!1),P===null){let C="webgl2";if(P=Ct(C,y),P===null)throw Ct(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(y){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Ie("WebGLRenderer: "+y.message),y}function Ee(){je=new eg(P),je.init(),le=new V_(P,je),T=new Wm(P,je,e,le),g=new B_(P,je),T.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),H=P.createFramebuffer(),N=P.createFramebuffer(),k=P.createFramebuffer(),D=new ig(P),z=new T_,W=new z_(P,je,g,z,T,le,D),ie=new Qm(L),se=new rf(P),fe=new Gm(P,se),Y=new tg(P,se,D,fe),$=new rg(P,Y,se,fe,D),I=new sg(P,T,W),Te=new Xm(z),re=new b_(L,ie,je,T,fe,Te),be=new W_(L,z),ce=new E_,ae=new L_(je),Ne=new km(L,ie,g,$,_,c),Re=new O_(L,$,T),ee=new X_(P,D,T,g),oe=new Hm(P,je,D),K=new ng(P,je,D),D.programs=re.programs,L.capabilities=T,L.extensions=je,L.properties=z,L.renderLists=ce,L.shadowMap=Re,L.state=g,L.info=D}v!==qt&&(E=new og(v,t.width,t.height,o,s,r));let ve=new Zl(L,P);this.xr=ve,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y!==void 0&&(j=y,this.setSize(Je,q,!1))},this.getSize=function(y){return y.set(Je,q)},this.setSize=function(y,C,G=!0){if(ve.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=y,q=C,t.width=Math.floor(y*j),t.height=Math.floor(C*j),G===!0&&(t.style.width=y+"px",t.style.height=C+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,y,C)},this.getDrawingBufferSize=function(y){return y.set(Je*j,q*j).floor()},this.setDrawingBufferSize=function(y,C,G){Je=y,q=C,j=G,t.width=Math.floor(y*G),t.height=Math.floor(C*G),this.setViewport(0,0,y,C)},this.setEffects=function(y){if(v===qt){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let C=0;C<y.length;C++)if(y[C].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(me)},this.setViewport=function(y,C,G,O){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,C,G,O),g.viewport(te.copy(me).multiplyScalar(j).round())},this.getScissor=function(y){return y.copy(ze)},this.setScissor=function(y,C,G,O){y.isVector4?ze.set(y.x,y.y,y.z,y.w):ze.set(y,C,G,O),g.scissor(we.copy(ze).multiplyScalar(j).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(y){g.setScissorTest(St=y)},this.setOpaqueSort=function(y){_e=y},this.setTransparentSort=function(y){Le=y},this.getClearColor=function(y){return y.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(y=!0,C=!0,G=!0){let O=0;if(y){let B=!1;if(ne!==null){let de=ne.texture.format;B=m.has(de)}if(B){let de=ne.texture.type,ge=p.has(de),ue=Ne.getClearColor(),xe=Ne.getClearAlpha(),Se=ue.r,De=ue.g,Ge=ue.b;ge?(A[0]=Se,A[1]=De,A[2]=Ge,A[3]=xe,P.clearBufferuiv(P.COLOR,0,A)):(R[0]=Se,R[1]=De,R[2]=Ge,R[3]=xe,P.clearBufferiv(P.COLOR,0,R))}else O|=P.COLOR_BUFFER_BIT}C&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),Ne.dispose(),ce.dispose(),ae.dispose(),z.dispose(),ie.dispose(),$.dispose(),fe.dispose(),ee.dispose(),re.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",wc),ve.removeEventListener("sessionend",Rc),pi.stop()};function at(y){y.preventDefault(),Fs("WebGLRenderer: Context Lost."),U=!0}function Ze(){Fs("WebGLRenderer: Context Restored."),U=!1;let y=D.autoReset,C=Re.enabled,G=Re.autoUpdate,O=Re.needsUpdate,B=Re.type;Ee(),D.autoReset=y,Re.enabled=C,Re.autoUpdate=G,Re.needsUpdate=O,Re.type=B}function cn(y){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Sn(y){let C=y.target;C.removeEventListener("dispose",Sn),Yu(C)}function Yu(y){Ju(y),z.remove(y)}function Ju(y){let C=z.get(y).programs;C!==void 0&&(C.forEach(function(G){re.releaseProgram(G)}),y.isShaderMaterial&&re.releaseShaderCache(y))}this.renderBufferDirect=function(y,C,G,O,B,de){C===null&&(C=Vt);let ge=B.isMesh&&B.matrixWorld.determinantAffine()<0,ue=$u(y,C,G,O,B);g.setMaterial(O,ge);let xe=G.index,Se=1;if(O.wireframe===!0){if(xe=Y.getWireframeAttribute(G),xe===void 0)return;Se=2}let De=G.drawRange,Ge=G.attributes.position,ye=De.start*Se,Ke=(De.start+De.count)*Se;de!==null&&(ye=Math.max(ye,de.start*Se),Ke=Math.min(Ke,(de.start+de.count)*Se)),xe!==null?(ye=Math.max(ye,0),Ke=Math.min(Ke,xe.count)):Ge!=null&&(ye=Math.max(ye,0),Ke=Math.min(Ke,Ge.count));let xt=Ke-ye;if(xt<0||xt===1/0)return;fe.setup(B,O,ue,G,xe);let lt,nt=oe;if(xe!==null&&(lt=se.get(xe),nt=K,nt.setIndex(lt)),B.isMesh)O.wireframe===!0?(g.setLineWidth(O.wireframeLinewidth*_t()),nt.setMode(P.LINES)):nt.setMode(P.TRIANGLES);else if(B.isLine){let It=O.linewidth;It===void 0&&(It=1),g.setLineWidth(It*_t()),B.isLineSegments?nt.setMode(P.LINES):B.isLineLoop?nt.setMode(P.LINE_LOOP):nt.setMode(P.LINE_STRIP)}else B.isPoints?nt.setMode(P.POINTS):B.isSprite&&nt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(je.get("WEBGL_multi_draw"))nt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let It=B._multiDrawStarts,pe=B._multiDrawCounts,Dt=B._multiDrawCount,qe=xe?se.get(xe).bytesPerElement:1,sn=z.get(O).currentProgram.getUniforms();for(let Mn=0;Mn<Dt;Mn++)sn.setValue(P,"_gl_DrawID",Mn),nt.render(It[Mn]/qe,pe[Mn])}else if(B.isInstancedMesh)nt.renderInstances(ye,xt,B.count);else if(G.isInstancedBufferGeometry){let It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,pe=Math.min(G.instanceCount,It);nt.renderInstances(ye,xt,pe)}else nt.render(ye,xt)};function Ec(y,C,G,O){V!==null&&y.isNodeMaterial&&V.setObject(O,y),Ye===!0&&Te.setState(y,G,!1),y.transparent===!0&&y.side===on&&y.forceSinglePass===!1?(y.side=zt,y.needsUpdate=!0,vr(y,C,O),y.side=Cn,y.needsUpdate=!0,vr(y,C,O),y.side=on):vr(y,C,O)}this.compile=function(y,C,G=null){G===null&&(G=y),V!==null&&V.renderStart(y,C,G),b=ae.get(G),b.init(C),x.push(b),G.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),y!==G&&y.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(b.pushLight(B),B.castShadow&&b.pushShadow(B))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),rt=this.localClippingEnabled,Ye=Te.init(this.clippingPlanes,rt),Ye===!0&&Te.setGlobalState(this.clippingPlanes,C),V!==null&&Re.render(b.state.shadowsArray,G,C);let O=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let de=B.material;if(de)if(Array.isArray(de))for(let ge=0;ge<de.length;ge++){let ue=de[ge];Ec(ue,G,C,B),O.add(ue)}else Ec(de,G,C,B),O.add(de)}),b=x.pop(),V!==null&&V.renderEnd(),O},this.compileAsync=function(y,C,G=null){let O=this.compile(y,C,G);return new Promise(B=>{function de(){if(O.forEach(function(ge){let xe=z.get(ge).currentProgram;(xe===void 0||xe.isReady())&&O.delete(ge)}),O.size===0){B(y);return}setTimeout(de,10)}je.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let So=null;function Zu(y){So&&So(y)}function wc(){pi.stop()}function Rc(){pi.start()}let pi=new Ru;pi.setAnimationLoop(Zu),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(y){So=y,ve.setAnimationLoop(y),y===null?pi.stop():pi.start()},ve.addEventListener("sessionstart",wc),ve.addEventListener("sessionend",Rc),this.render=function(y,C){if(C!==void 0&&C.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(y,C);let G=ve.enabled===!0&&ve.isPresenting===!0,O=E!==null&&(ne===null||G)&&E.begin(L,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(C),C=ve.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,C,ne),b=ae.get(y,x.length),b.init(C),b.state.textureUnits=W.getTextureUnits(),x.push(b),We.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ke.setFromProjectionMatrix(We,mn,C.reversedDepth),rt=this.localClippingEnabled,Ye=Te.init(this.clippingPlanes,rt),M=ce.get(y,w.length),M.init(),w.push(M),ve.enabled===!0&&ve.isPresenting===!0){let ge=L.xr.getDepthSensingMesh();ge!==null&&Mo(ge,C,-1/0,L.sortObjects)}Mo(y,C,0,L.sortObjects),M.finish(),V!==null&&V.updateLights(b.state.lightsArray),L.sortObjects===!0&&M.sort(_e,Le),ut=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ut&&Ne.addToRenderList(M,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ye===!0&&Te.beginShadows();let B=b.state.shadowsArray;if(Re.render(B,y,C),Ye===!0&&Te.endShadows(),(O&&E.hasRenderPass())===!1){let ge=M.opaque,ue=M.transmissive;if(b.setupLights(),C.isArrayCamera){let xe=C.cameras;if(ue.length>0)for(let Se=0,De=xe.length;Se<De;Se++){let Ge=xe[Se];Ic(ge,ue,y,Ge)}ut&&Ne.render(y);for(let Se=0,De=xe.length;Se<De;Se++){let Ge=xe[Se];Cc(M,y,Ge,Ge.viewport)}}else ue.length>0&&Ic(ge,ue,y,C),ut&&Ne.render(y),Cc(M,y,C)}ne!==null&&J===0&&(W.updateMultisampleRenderTarget(ne),W.updateRenderTargetMipmap(ne)),O&&E.end(L),y.isScene===!0&&y.onAfterRender(L,y,C),fe.resetDefaultState(),X=-1,Q=null,x.pop(),x.length>0?(b=x[x.length-1],W.setTextureUnits(b.state.textureUnits),Ye===!0&&Te.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,V!==null&&V.renderEnd()};function Mo(y,C,G,O){if(y.visible===!1)return;if(y.layers.test(C.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(C);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(ke)){O&&Et.setFromMatrixPosition(y.matrixWorld).applyMatrix4(We);let ge=$.update(y),ue=y.material;ue.visible&&M.push(y,ge,ue,G,Et.z,null,C)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(ke))){let ge=$.update(y),ue=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Et.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Et.copy(ge.boundingSphere.center)),Et.applyMatrix4(y.matrixWorld).applyMatrix4(We)),Array.isArray(ue)){let xe=ge.groups;for(let Se=0,De=xe.length;Se<De;Se++){let Ge=xe[Se],ye=ue[Ge.materialIndex];ye&&ye.visible&&M.push(y,ge,ye,G,Et.z,Ge,C)}}else ue.visible&&M.push(y,ge,ue,G,Et.z,null,C)}}let de=y.children;for(let ge=0,ue=de.length;ge<ue;ge++)Mo(de[ge],C,G,O)}function Cc(y,C,G,O){let{opaque:B,transmissive:de,transparent:ge}=y;b.setupLightsView(G),Ye===!0&&Te.setGlobalState(L.clippingPlanes,G),O&&g.viewport(te.copy(O)),B.length>0&&yr(B,C,G),de.length>0&&yr(de,C,G),ge.length>0&&yr(ge,C,G),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Ic(y,C,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){let ye=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new kt(1,1,{generateMipmaps:!0,type:ye?vn:qt,minFilter:xn,samples:Math.max(4,T.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let de=b.state.transmissionRenderTarget[O.id],ge=O.viewport||te;de.setSize(ge.z*L.transmissionResolutionScale,ge.w*L.transmissionResolutionScale);let ue=L.getRenderTarget(),xe=L.getActiveCubeFace(),Se=L.getActiveMipmapLevel();L.setRenderTarget(de),L.getClearColor(st),Xe=L.getClearAlpha(),Xe<1&&L.setClearColor(16777215,.5),L.clear(),ut&&Ne.render(G);let De=L.toneMapping;L.toneMapping=_n;let Ge=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),Ye===!0&&Te.setGlobalState(L.clippingPlanes,O),yr(y,G,O),W.updateMultisampleRenderTarget(de),W.updateRenderTargetMipmap(de),je.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ke=0,xt=C.length;Ke<xt;Ke++){let lt=C[Ke],{object:nt,geometry:It,material:pe,group:Dt}=lt;if(pe.side===on&&nt.layers.test(O.layers)){let qe=pe.side;pe.side=zt,pe.needsUpdate=!0,Pc(nt,G,O,It,pe,Dt),pe.side=qe,pe.needsUpdate=!0,ye=!0}}ye===!0&&(W.updateMultisampleRenderTarget(de),W.updateRenderTargetMipmap(de))}L.setRenderTarget(ue,xe,Se),L.setClearColor(st,Xe),Ge!==void 0&&(O.viewport=Ge),L.toneMapping=De}function yr(y,C,G){let O=C.isScene===!0?C.overrideMaterial:null;for(let B=0,de=y.length;B<de;B++){let ge=y[B],{object:ue,geometry:xe,group:Se}=ge,De=ge.material;De.allowOverride===!0&&O!==null&&(De=O),ue.layers.test(G.layers)&&Pc(ue,C,G,xe,De,Se)}}function Pc(y,C,G,O,B,de){V!==null&&B.isNodeMaterial&&V.setObject(y,B),y.onBeforeRender(L,C,G,O,B,de),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(L,C,G,O,y,de),B.transparent===!0&&B.side===on&&B.forceSinglePass===!1?(B.side=zt,B.needsUpdate=!0,L.renderBufferDirect(G,C,O,B,y,de),B.side=Cn,B.needsUpdate=!0,L.renderBufferDirect(G,C,O,B,y,de),B.side=on):L.renderBufferDirect(G,C,O,B,y,de),y.onAfterRender(L,C,G,O,B,de)}function vr(y,C,G){C.isScene!==!0&&(C=Vt);let O=z.get(y),B=b.state.lights,de=b.state.shadowsArray,ge=B.state.version,ue=re.getParameters(y,B.state,de,C,G,b.state.lightProbeGridArray),xe=re.getProgramCacheKey(ue),Se=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,O.fog=C.fog;let De=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=ie.get(y.envMap||O.environment,De),O.envMapRotation=O.environment!==null&&y.envMap===null?C.environmentRotation:y.envMapRotation,Se===void 0&&(y.addEventListener("dispose",Sn),Se=new Map,O.programs=Se);let Ge=Se.get(xe);if(Ge!==void 0){if(O.currentProgram===Ge&&O.lightsStateVersion===ge)return Nc(y,ue),Ge}else ue.uniforms=re.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,G,ue),y.onBeforeCompile(ue,L),Ge=re.acquireProgram(ue,xe),Se.set(xe,Ge),O.uniforms=ue.uniforms;let ye=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ye.clippingPlanes=Te.uniform),Nc(y,ue),O.needsLights=Qu(y),O.lightsStateVersion=ge,O.needsLights&&(ye.ambientLightColor.value=B.state.ambient,ye.lightProbe.value=B.state.probe,ye.sunLights.value=B.state.sun,ye.sunLightShadows.value=B.state.sunShadow,ye.directionalLights.value=B.state.directional,ye.directionalLightShadows.value=B.state.directionalShadow,ye.spotLights.value=B.state.spot,ye.spotLightShadows.value=B.state.spotShadow,ye.rectAreaLights.value=B.state.rectArea,ye.ltc_1.value=B.state.rectAreaLTC1,ye.ltc_2.value=B.state.rectAreaLTC2,ye.pointLights.value=B.state.point,ye.pointLightShadows.value=B.state.pointShadow,ye.hemisphereLights.value=B.state.hemi,ye.sunShadowMatrix.value=B.state.sunShadowMatrix,ye.sunShadowCascade.value=B.state.sunShadowCascade,ye.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ye.spotLightMatrix.value=B.state.spotLightMatrix,ye.spotLightMap.value=B.state.spotLightMap,ye.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=b.state.lightProbeGridArray.length>0,O.currentProgram=Ge,O.uniformsList=null,Ge}function Lc(y){if(y.uniformsList===null){let C=y.currentProgram.getUniforms();y.uniformsList=Ms.seqWithValue(C.seq,y.uniforms)}return y.uniformsList}function Nc(y,C){let G=z.get(y);G.outputColorSpace=C.outputColorSpace,G.batching=C.batching,G.batchingColor=C.batchingColor,G.instancing=C.instancing,G.instancingColor=C.instancingColor,G.instancingMorph=C.instancingMorph,G.skinning=C.skinning,G.morphTargets=C.morphTargets,G.morphNormals=C.morphNormals,G.morphColors=C.morphColors,G.morphTargetsCount=C.morphTargetsCount,G.numClippingPlanes=C.numClippingPlanes,G.numIntersection=C.numClipIntersection,G.vertexAlphas=C.vertexAlphas,G.vertexTangents=C.vertexTangents,G.toneMapping=C.toneMapping}function Ku(y,C){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(C.matrixWorld);for(let G=0,O=y.length;G<O;G++){let B=y[G];if(B.texture!==null&&B.boundingBox.containsPoint(S))return B}return null}function $u(y,C,G,O,B){C.isScene!==!0&&(C=Vt),W.resetTextureUnits();let de=C.fog,ge=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?C.environment:null,ue=ne===null?L.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Oe.workingColorSpace,xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Se=ie.get(O.envMap||ge,xe),De=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ge=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ye=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color,lt=_n;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(lt=L.toneMapping);let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,It=nt!==void 0?nt.length:0,pe=z.get(O),Dt=b.state.lights;if(Ye===!0&&(rt===!0||y!==Q)){let ot=y===Q&&O.id===X;Te.setState(O,y,ot)}let qe=!1;O.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Dt.state.version||pe.outputColorSpace!==ue||B.isBatchedMesh&&pe.batching===!1||!B.isBatchedMesh&&pe.batching===!0||B.isBatchedMesh&&pe.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&pe.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&pe.instancing===!1||!B.isInstancedMesh&&pe.instancing===!0||B.isSkinnedMesh&&pe.skinning===!1||!B.isSkinnedMesh&&pe.skinning===!0||B.isInstancedMesh&&pe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&pe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&pe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&pe.instancingMorph===!1&&B.morphTexture!==null||pe.envMap!==Se||O.fog===!0&&pe.fog!==de||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Te.numPlanes||pe.numIntersection!==Te.numIntersection)||pe.vertexAlphas!==De||pe.vertexTangents!==Ge||pe.morphTargets!==ye||pe.morphNormals!==Ke||pe.morphColors!==xt||pe.toneMapping!==lt||pe.morphTargetsCount!==It||!!pe.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(qe=!0):(qe=!0,pe.__version=O.version);let sn=pe.currentProgram;qe===!0&&(sn=vr(O,C,B),V&&O.isNodeMaterial&&V.onUpdateProgram(O,sn,pe));let Mn=!1,Zn=!1,Ui=!1,tt=sn.getUniforms(),ft=pe.uniforms;if(g.useProgram(sn.program)&&(Mn=!0,Zn=!0,Ui=!0),O.id!==X&&(X=O.id,Zn=!0),pe.needsLights){let ot=Ku(b.state.lightProbeGridArray,B);pe.lightProbeGrid!==ot&&(pe.lightProbeGrid=ot,Zn=!0)}if(Mn||Q!==y){g.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),tt.setValue(P,"projectionMatrix",y.projectionMatrix),tt.setValue(P,"viewMatrix",y.matrixWorldInverse);let $n=tt.map.cameraPosition;$n!==void 0&&$n.setValue(P,ct.setFromMatrixPosition(y.matrixWorld)),T.logarithmicDepthBuffer&&tt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&tt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Zn=!0,Ui=!0)}if(pe.needsLights&&(Dt.state.sunShadowMap.length>0&&tt.setValue(P,"sunShadowMap",Dt.state.sunShadowMap,W),Dt.state.directionalShadowMap.length>0&&tt.setValue(P,"directionalShadowMap",Dt.state.directionalShadowMap,W),Dt.state.spotShadowMap.length>0&&tt.setValue(P,"spotShadowMap",Dt.state.spotShadowMap,W),Dt.state.pointShadowMap.length>0&&tt.setValue(P,"pointShadowMap",Dt.state.pointShadowMap,W)),B.isSkinnedMesh){tt.setOptional(P,B,"bindMatrix"),tt.setOptional(P,B,"bindMatrixInverse");let ot=B.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),tt.setValue(P,"boneTexture",ot.boneTexture,W))}B.isBatchedMesh&&(tt.setOptional(P,B,"batchingTexture"),tt.setValue(P,"batchingTexture",B._matricesTexture,W),tt.setOptional(P,B,"batchingIdTexture"),tt.setValue(P,"batchingIdTexture",B._indirectTexture,W),tt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&tt.setValue(P,"batchingColorTexture",B._colorsTexture,W));let Kn=G.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&I.update(B,G,sn),(Zn||pe.receiveShadow!==B.receiveShadow)&&(pe.receiveShadow=B.receiveShadow,tt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&C.environment!==null&&(ft.envMapIntensity.value=C.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Y_()),Zn){if(tt.setValue(P,"toneMappingExposure",L.toneMappingExposure),pe.needsLights&&ju(ft,Ui),de&&O.fog===!0&&be.refreshFogUniforms(ft,de),be.refreshMaterialUniforms(ft,O,j,q,b.state.transmissionRenderTarget[y.id]),pe.needsLights&&pe.lightProbeGrid){let ot=pe.lightProbeGrid;ft.probesSH.value=ot.texture,ft.probesMin.value.copy(ot.boundingBox.min),ft.probesMax.value.copy(ot.boundingBox.max),ft.probesResolution.value.copy(ot.resolution)}Ms.upload(P,Lc(pe),ft,W)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ms.upload(P,Lc(pe),ft,W),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&tt.setValue(P,"center",B.center),tt.setValue(P,"modelViewMatrix",B.modelViewMatrix),tt.setValue(P,"normalMatrix",B.normalMatrix),tt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let ot=O.uniformsGroups;for(let $n=0,Di=ot.length;$n<Di;$n++){let Dc=ot[$n];ee.update(Dc,sn),ee.bind(Dc,sn)}}return sn}function ju(y,C){y.ambientLightColor.needsUpdate=C,y.lightProbe.needsUpdate=C,y.sunLights.needsUpdate=C,y.sunLightShadows.needsUpdate=C,y.directionalLights.needsUpdate=C,y.directionalLightShadows.needsUpdate=C,y.pointLights.needsUpdate=C,y.pointLightShadows.needsUpdate=C,y.spotLights.needsUpdate=C,y.spotLightShadows.needsUpdate=C,y.rectAreaLights.needsUpdate=C,y.hemisphereLights.needsUpdate=C}function Qu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,C,G){let O=z.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),z.get(y.texture).__webglTexture=C,z.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,C){let G=z.get(y);G.__webglFramebuffer=C,G.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(y,C=0,G=0){ne=y,Z=C,J=G;let O=null,B=!1,de=!1;if(y){let ue=z.get(y);if(ue.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(P.FRAMEBUFFER,ue.__webglFramebuffer),te.copy(y.viewport),we.copy(y.scissor),Ae=y.scissorTest,g.viewport(te),g.scissor(we),g.setScissorTest(Ae),X=-1;return}else if(ue.__webglFramebuffer===void 0)W.setupRenderTarget(y);else if(ue.__hasExternalTextures)W.rebindTextures(y,z.get(y.texture).__webglTexture,z.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let De=y.depthTexture;if(ue.__boundDepthTexture!==De){if(De!==null&&z.has(De)&&(y.width!==De.image.width||y.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(y)}}let xe=y.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let Se=z.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Se[C])?O=Se[C][G]:O=Se[C],B=!0):y.samples>0&&W.useMultisampledRTT(y)===!1?O=z.get(y).__webglMultisampledFramebuffer:Array.isArray(Se)?O=Se[G]:O=Se,te.copy(y.viewport),we.copy(y.scissor),Ae=y.scissorTest}else te.copy(me).multiplyScalar(j).floor(),we.copy(ze).multiplyScalar(j).floor(),Ae=St;if(G!==0&&(O=H),g.bindFramebuffer(P.FRAMEBUFFER,O)&&g.drawBuffers(y,O),g.viewport(te),g.scissor(we),g.setScissorTest(Ae),B){let ue=z.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+C,ue.__webglTexture,G)}else if(de){let ue=C;for(let xe=0;xe<y.textures.length;xe++){let Se=z.get(y.textures[xe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+xe,Se.__webglTexture,G,ue)}}else if(y!==null&&G!==0){let ue=z.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,G)}X=-1};function Uc(y){let C=z.get(y);return(C.__readFormat!==y.format||C.__readType!==y.type)&&(C.__readFormat=y.format,C.__readType=y.type,C.__formatReadable=T.textureFormatReadable(y.format),C.__typeReadable=T.textureTypeReadable(y.type)),C}this.readRenderTargetPixels=function(y,C,G,O,B,de,ge,ue=0){if(!(y&&y.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){g.bindFramebuffer(P.FRAMEBUFFER,xe);try{let Se=y.textures[ue],De=Se.format,Ge=Se.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue);let ye=Uc(Se);if(ye.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=y.width-O&&G>=0&&G<=y.height-B&&P.readPixels(C,G,O,B,le.convert(De),le.convert(Ge),de)}finally{let Se=ne!==null?z.get(ne).__webglFramebuffer:null;g.bindFramebuffer(P.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(y,C,G,O,B,de,ge,ue=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=z.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe)if(C>=0&&C<=y.width-O&&G>=0&&G<=y.height-B){g.bindFramebuffer(P.FRAMEBUFFER,xe);let Se=y.textures[ue],De=Se.format,Ge=Se.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue);let ye=Uc(Se);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,de.byteLength,P.STREAM_READ),P.readPixels(C,G,O,B,le.convert(De),le.convert(Ge),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let xt=ne!==null?z.get(ne).__webglFramebuffer:null;g.bindFramebuffer(P.FRAMEBUFFER,xt);let lt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tu(P,lt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,de),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ke),P.deleteSync(lt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,C=null,G=0){let O=Math.pow(2,-G),B=Math.floor(y.image.width*O),de=Math.floor(y.image.height*O),ge=C!==null?C.x:0,ue=C!==null?C.y:0;W.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,ge,ue,B,de),g.unbindTexture()},this.copyTextureToTexture=function(y,C,G=null,O=null,B=0,de=0){let ge,ue,xe,Se,De,Ge,ye,Ke,xt,lt=y.isCompressedTexture?y.mipmaps[de]:y.image;if(G!==null)ge=G.max.x-G.min.x,ue=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,Se=G.min.x,De=G.min.y,Ge=G.isBox3?G.min.z:0;else{let ft=Math.pow(2,-B);ge=Math.floor(lt.width*ft),ue=Math.floor(lt.height*ft),y.isDataArrayTexture?xe=lt.depth:y.isData3DTexture?xe=Math.floor(lt.depth*ft):xe=1,Se=0,De=0,Ge=0}O!==null?(ye=O.x,Ke=O.y,xt=O.z):(ye=0,Ke=0,xt=0);let nt=le.convert(C.format),It=le.convert(C.type),pe;C.isData3DTexture?(W.setTexture3D(C,0),pe=P.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(W.setTexture2DArray(C,0),pe=P.TEXTURE_2D_ARRAY):(W.setTexture2D(C,0),pe=P.TEXTURE_2D),g.activeTexture(P.TEXTURE0),g.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,C.flipY),g.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),g.pixelStorei(P.UNPACK_ALIGNMENT,C.unpackAlignment);let Dt=g.getParameter(P.UNPACK_ROW_LENGTH),qe=g.getParameter(P.UNPACK_IMAGE_HEIGHT),sn=g.getParameter(P.UNPACK_SKIP_PIXELS),Mn=g.getParameter(P.UNPACK_SKIP_ROWS),Zn=g.getParameter(P.UNPACK_SKIP_IMAGES);g.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),g.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),g.pixelStorei(P.UNPACK_SKIP_PIXELS,Se),g.pixelStorei(P.UNPACK_SKIP_ROWS,De),g.pixelStorei(P.UNPACK_SKIP_IMAGES,Ge);let Ui=y.isDataArrayTexture||y.isData3DTexture,tt=C.isDataArrayTexture||C.isData3DTexture;if(y.isDepthTexture){let ft=z.get(y),Kn=z.get(C),ot=z.get(ft.__renderTarget),$n=z.get(Kn.__renderTarget);g.bindFramebuffer(P.READ_FRAMEBUFFER,ot.__webglFramebuffer),g.bindFramebuffer(P.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Di=0;Di<xe;Di++)Ui&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,z.get(y).__webglTexture,B,Ge+Di),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,z.get(C).__webglTexture,de,xt+Di)),P.blitFramebuffer(Se,De,ge,ue,ye,Ke,ge,ue,P.DEPTH_BUFFER_BIT,P.NEAREST);g.bindFramebuffer(P.READ_FRAMEBUFFER,null),g.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||z.has(y)){let ft=z.get(y),Kn=z.get(C);g.bindFramebuffer(P.READ_FRAMEBUFFER,N),g.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let ot=0;ot<xe;ot++)Ui?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.__webglTexture,B,Ge+ot):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,B),tt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kn.__webglTexture,de,xt+ot):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kn.__webglTexture,de),B!==0?P.blitFramebuffer(Se,De,ge,ue,ye,Ke,ge,ue,P.COLOR_BUFFER_BIT,P.NEAREST):tt?P.copyTexSubImage3D(pe,de,ye,Ke,xt+ot,Se,De,ge,ue):P.copyTexSubImage2D(pe,de,ye,Ke,Se,De,ge,ue);g.bindFramebuffer(P.READ_FRAMEBUFFER,null),g.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tt?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(pe,de,ye,Ke,xt,ge,ue,xe,nt,It,lt.data):C.isCompressedArrayTexture?P.compressedTexSubImage3D(pe,de,ye,Ke,xt,ge,ue,xe,nt,lt.data):P.texSubImage3D(pe,de,ye,Ke,xt,ge,ue,xe,nt,It,lt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,de,ye,Ke,ge,ue,nt,It,lt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,de,ye,Ke,lt.width,lt.height,nt,lt.data):P.texSubImage2D(P.TEXTURE_2D,de,ye,Ke,ge,ue,nt,It,lt);g.pixelStorei(P.UNPACK_ROW_LENGTH,Dt),g.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe),g.pixelStorei(P.UNPACK_SKIP_PIXELS,sn),g.pixelStorei(P.UNPACK_SKIP_ROWS,Mn),g.pixelStorei(P.UNPACK_SKIP_IMAGES,Zn),de===0&&C.generateMipmaps&&P.generateMipmap(pe),g.unbindTexture()},this.initRenderTarget=function(y){z.get(y).__webglFramebuffer===void 0&&W.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?W.setTextureCube(y,0):y.isData3DTexture?W.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?W.setTexture2DArray(y,0):W.setTexture2D(y,0),g.unbindTexture()},this.resetState=function(){Z=0,J=0,ne=null,g.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Oe._getUnpackColorSpace()}};function Kl(i,e){if(e===El)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ys||e===pr){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ys)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Du(i){let e=new Map,t=new Map,n=i.clone();return Fu(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fu(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Fu(i.children[n],e.children[n],t)}var _o=class extends Rn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ic(t)}),this.register(function(t){return new sc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new nc(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new ec(t)}),this.register(function(t){return new xo(t,Ve.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xo(t,Ve.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gc(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Yn.extractUrlBase(e);a=Yn.resolveURL(l,this.path)}else a=Yn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ds(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ku){try{a[Ve.KHR_BINARY_GLTF]=new _c(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:a[d]=new tc;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[d]=new xc(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[d]=new yc;break;case Ve.KHR_MESH_QUANTIZATION:a[d]=new vc;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function J_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ec=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Bt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ci(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new sr(h),l.distance=d;break;case"spot":l=new ir(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Nn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},tc=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}},nc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ic=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(s)}},sc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},rc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ac=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},oc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Bt),Promise.all(s)}},cc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Bt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dt)),Promise.all(s)}},uc=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},dc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},fc=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},pc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},mc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xo=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},gc=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let _ of d){let v=new Ue,m=new F,p=new $t,A=new F(1,1,1),R=new Ws(_.geometry,_.material,u);for(let M=0;M<u;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&A.fromBufferAttribute(c.SCALE,M),R.setMatrixAt(M,v.compose(m,p,A));let S=null;for(let M in c)if(M==="_COLOR_0"){let b=c[M];R.instanceColor=new Gn(b.array,b.itemSize,b.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(S===null){let w=R.geometry;S=new Nt,S.name=w.name;for(let x in w.attributes)S.setAttribute(x,w.attributes[x]);for(let x in w.morphAttributes)S.morphAttributes[x]=w.morphAttributes[x];w.index!==null&&S.setIndex(w.index),S.morphTargetsRelative=w.morphTargetsRelative;for(let x of w.groups)S.addGroup(x.start,x.count,x.materialIndex);w.boundingBox!==null&&(S.boundingBox=w.boundingBox.clone()),w.boundingSphere!==null&&(S.boundingSphere=w.boundingSphere.clone()),S.drawRange.start=w.drawRange.start,S.drawRange.count=w.drawRange.count,S.userData=Object.assign({},w.userData),R.geometry=S}let b=c[M];S.setAttribute(M,new Gn(b.array,b.itemSize,b.normalized))}ht.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),f.push(R)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ku="glTF",xr=12,Ou={JSON:1313821514,BIN:5130562},_c=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ku)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xr,r=new DataView(e,xr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Ou.JSON){let l=new Uint8Array(e,xr+a,o);this.content=n.decode(l)}else if(c===Ou.BIN){let l=xr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Mc[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Mc[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Ts[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let _ in f.attributes){let v=f.attributes[_],m=c[_];m!==void 0&&(v.normalized=m)}d(f)},o,l,Bt,u)})})}},yc=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vc=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},yo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,_=e*l,v=_-l,m=-2*f+3*u,p=f-u,A=1-m,R=p-u+d;for(let S=0;S!==o;S++){let M=a[v+S+o],b=a[v+S+c]*h,w=a[_+S+o],x=a[_+S]*h;r[S]=A*M+R*b+m*w+p*x}return r}},Z_=new $t,Sc=class extends yo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z_.fromArray(r).normalize().toArray(r),r}},ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bu={9728:pt,9729:mt,9984:Ma,9985:gs,9986:Ci,9987:xn},zu={33071:an,33648:ji,10497:ri},$l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K_={CUBICSPLINE:void 0,LINEAR:Si,STEP:vi},jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),i.DefaultMaterial}function Li(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Q_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e0(i){let e,t=i.extensions&&i.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ql(t.attributes):e=i.indices+":"+Ql(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ql(i.targets[n]);return e}function Ql(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t0(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var n0=new Ue,Tc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new er(this.options.manager):this.textureLoader=new rr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ds(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Li(r,o,s),Nn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yn.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$l[s.type],o=Ts[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Mt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$l[s.type],l=Ts[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,v,m;if(f&&f!==d){let p=Math.floor(u/f),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,R=t.cache.get(A);R||(v=new l(o,p*f,s.count*f/h),R=new ss(v,f/h),t.cache.add(A,R)),m=new rs(R,c,u%f/h,_)}else o===null?v=new l(s.count*c):v=new l(o,u,s.count*c),m=new Mt(v,c,_);if(s.sparse!==void 0){let p=$l.SCALAR,A=Ts[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,M=new A(a[1],R,s.sparse.count*p),b=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,x=M.length;w<x;w++){let E=M[w];if(m.setX(E,b[w*c]),c>=2&&m.setY(E,b[w*c+1]),c>=3&&m.setZ(E,b[w*c+2]),c>=4&&m.setW(E,b[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Bu[u.magFilter]||mt,h.minFilter=Bu[u.minFilter]||xn,h.wrapS=zu[u.wrapS]||ri,h.wrapT=zu[u.wrapT]||ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pt&&h.minFilter!==mt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let _=u;t.isImageBitmapLoader===!0&&(_=function(v){let m=new bt(v);m.needsUpdate=!0,u(m)}),t.load(Yn.resolveURL(d,r.path),_,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),Nn(d,a),d.userData.mimeType=a.mimeType||t0(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new hs,Ht.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new cs,Ht.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ai}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){let d=s[Ve.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Bt),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,dt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=on);let h=r.alphaMode||jl.OPAQUE;if(h===jl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Qt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qt){let d=r.emissiveFactor;o.emissive=new Ce().setRGB(d[0],d[1],d[2],Bt)}return r.emissiveTexture!==void 0&&a!==Qt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Nn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Li(s,d,r),d})}createUniqueName(e){let t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Vu(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=e0(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Vu(new Nt,l,t),l.mode===ln.TRIANGLE_STRIP?u=u.then(f=>Kl(f,pr)):l.mode===ln.TRIANGLE_FAN&&(u=u.then(f=>Kl(f,ys))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?$_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,_=h.length;f<_;f++){let v=h[f],m=a[f],p,A=l[f];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0){let R=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");R&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=R&&S?new Gs(v,A):new Rt(v,A),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ln.LINES)p=new Xs(v,A);else if(m.mode===ln.LINE_STRIP)p=new Ti(v,A);else if(m.mode===ln.LINE_LOOP)p=new qs(v,A);else if(m.mode===ln.POINTS)p=new Ys(v,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Q_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Nn(p,r),m.extensions&&Li(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,_=d.length;f<_;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Li(s,d[0],r),d[0];let u=new Kt;r.extensions&&Li(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,_=d.length;f<_;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(Il.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new li(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new Ue;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hs(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],_=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,A=s.parameters!==void 0?s.parameters[_.output]:_.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",A)),l.push(_),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],_=d[2],v=d[3],m=d[4],p=[];for(let R=0,S=u.length;R<S;R++){let M=u[R],b=f[R],w=_[R],x=v[R],E=m[R];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let L=n._createAnimationTracks(M,b,w,x,E);if(L)for(let U=0;U<L.length;U++)p.push(L[U])}let A=new Qs(r,void 0,p);return Nn(A,s),A})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,n0)});for(let f=0,_=d.length;f<_;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,_=d[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],_.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new as:l.length>1?h=new Kt:l.length===1?h=l[0]:h=new ht,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Nn(h,r),r.extensions&&Li(n,h,r),r.matrix!==void 0){let d=new Ue;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Kt;n.name&&(r.name=s.createUniqueName(n.name)),Nn(r,n),n.extensions&&Li(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Du(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof Ht||u instanceof bt)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}fi[r.path]===fi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(fi[r.path]){case fi.weights:h=Wn;break;case fi.rotation:h=Xn;break;case fi.translation:case fi.scale:h=oi;break;default:n.itemSize===1?h=Wn:h=oi;break}let d=s.interpolation!==void 0?K_[s.interpolation]:Si,u=this._getArrayFromAccessor(n);for(let f=0,_=c.length;f<_;f++){let v=new h(c[f]+"."+fi[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xn?Sc:yo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i0(i,e,t){let n=e.attributes,s=new jt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=bc(Ts[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,_=u.max;if(f!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),u.normalized){let v=bc(Ts[u.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Gt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Vu(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Mc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Oe.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Oe.workingColorSpace}" not supported.`),Nn(i,e),i0(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?j_(i,e.targets,t):i})}var Gu=Uint8Array.fromBase64("Z2xURgIAAAC0aAEA5AYAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2MS42LjE2IiwidmVyc2lvbiI6IjIuMCJ9LCJzY2VuZSI6MCwic2NlbmVzIjpbeyJuYW1lIjoiU2NlbmUiLCJub2RlcyI6WzBdfV0sIm5vZGVzIjpbeyJtZXNoIjowLCJuYW1lIjoiVGVsZXZpc2lvbl8wMSJ9XSwibWF0ZXJpYWxzIjpbeyJkb3VibGVTaWRlZCI6dHJ1ZSwibmFtZSI6IlRlbGV2aXNpb25fMDEiLCJub3JtYWxUZXh0dXJlIjp7ImluZGV4IjowfSwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yVGV4dHVyZSI6eyJpbmRleCI6MX0sIm1ldGFsbGljUm91Z2huZXNzVGV4dHVyZSI6eyJpbmRleCI6Mn19fV0sIm1lc2hlcyI6W3sibmFtZSI6IkN1YmUuMDIxIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MCwiTk9STUFMIjoxLCJURVhDT09SRF8wIjoyLCJDT0xPUl8wIjozfSwiaW5kaWNlcyI6NCwibWF0ZXJpYWwiOjB9XX1dLCJ0ZXh0dXJlcyI6W3sic2FtcGxlciI6MCwic291cmNlIjowfSx7InNhbXBsZXIiOjAsInNvdXJjZSI6MX0seyJzYW1wbGVyIjowLCJzb3VyY2UiOjJ9XSwiaW1hZ2VzIjpbeyJtaW1lVHlwZSI6ImltYWdlL3dlYnAiLCJuYW1lIjoiVGVsZXZpc2lvbl8wMV9ub3JfZ2wiLCJ1cmkiOiJ0ZXh0dXJlcy9UZWxldmlzaW9uXzAxX25vcl9nbF8xay53ZWJwIn0seyJtaW1lVHlwZSI6ImltYWdlL3dlYnAiLCJuYW1lIjoiVGVsZXZpc2lvbl8wMV9kaWZmIiwidXJpIjoidGV4dHVyZXMvVGVsZXZpc2lvbl8wMV9kaWZmXzFrLndlYnAifSx7Im1pbWVUeXBlIjoiaW1hZ2Uvd2VicCIsIm5hbWUiOiJUZWxldmlzaW9uXzAxX21ldGFsbGljLVRlbGV2aXNpb25fMDFfcm91Z2huZXNzIiwidXJpIjoidGV4dHVyZXMvVGVsZXZpc2lvbl8wMV9hcm1fMWsud2VicCJ9XSwiYWNjZXNzb3JzIjpbeyJidWZmZXJWaWV3IjowLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTk3NiwibWF4IjpbMC4yOTk5OTk5ODIxMTg2MDY1NywwLjQ1NjgzMzQyMjE4Mzk5MDUsMC4yMTI0NDQxNTY0MDgzMDk5NF0sIm1pbiI6Wy0wLjI5OTk5OTk4MjExODYwNjU3LC0xLjU1MDY3MzkxNDYwNzYxNDNlLTA1LC0wLjI1ODM2NjUyNTE3MzE4NzI2XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxOTc2LCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjE5NzYsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MTk3Niwibm9ybWFsaXplZCI6dHJ1ZSwidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjQsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo1NzU0LCJ0eXBlIjoiU0NBTEFSIn1dLCJidWZmZXJWaWV3cyI6W3siYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyMzcxMiwiYnl0ZU9mZnNldCI6MH0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjIzNzEyLCJieXRlT2Zmc2V0IjoyMzcxMn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE1ODA4LCJieXRlT2Zmc2V0Ijo0NzQyNH0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE1ODA4LCJieXRlT2Zmc2V0Ijo2MzIzMn0seyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjExNTA4LCJieXRlT2Zmc2V0Ijo3OTA0MH1dLCJzYW1wbGVycyI6W3sibWFnRmlsdGVyIjo5NzI5LCJtaW5GaWx0ZXIiOjk5ODd9XSwiYnVmZmVycyI6W3siYnl0ZUxlbmd0aCI6OTA1NDh9XX0gICC0YQEAQklOAA2lkr7/OWE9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12sQvq2rg75529M+12sQvggfhb5529M+85IRvggfhb5529M+85IRvqc9hr5529M+0r8Tvqc9hr5529M+0r8Tvqc9hr5529M+0r8Tvqc9hr5529M+0r8Tvufbhr5529M+rZ0Wvufbhr5529M+rZ0WvrI3hb5529M+vOAevrI3hb5529M+vOAevsXIg75529M+PB0gvsXIg75529M+PB0gviJOhr5529M+f6McviJOhr5529M+f6McviJOhr5529M+f6McviJOhr5529M+f6McvrDhhr5529M+ybwZvrDhhr5529M+ybwZvntOf75529M+09QcvntOf75529M+09QcvntOf75529M+09QcvntOf75529M+09QcvvsRfr5529M++fYZvvsRfr5529M++fYZvtzFgL5529M+sgEfvtzFgL5529M+sgEfvjc5gr5529M+zyggvjc5gr5529M+zyggvjKtgL5529M+6bMRvjKtgL5529M+6bMRvh8cgr5529M+ancQvh8cgr5529M+ancQvoUtf75529M+J/ETvoUtf75529M+J/ETvoUtf75529M+J/ETvoUtf75529M+J/ETvmgGfr5529M+3dcWvmgGfr5529M+3dcWvq2rg76eDtg+12sQvq2rg76eDtg+12sQvggfhb6eDtg+85IRvggfhb6eDtg+85IRvqc9hr6eDtg+0r8Tvqc9hr6eDtg+0r8Tvqc9hr6eDtg+0r8TvrI3hb6eDtg+vOAevrI3hb6eDtg+vOAevsXIg76eDtg+PB0gvsXIg76eDtg+PB0gviJOhr6eDtg+f6McviJOhr6eDtg+f6McviJOhr6eDtg+f6McvtzFgL6eDtg+sgEfvtzFgL6eDtg+sgEfvntOf76eDtg+09QcvntOf76eDtg+09QcvntOf76eDtg+09Qcvjc5gr6eDtg+zyggvjc5gr6eDtg+zyggvjKtgL6eDtg+6bMRvjKtgL6eDtg+6bMRvh8cgr6eDtg+ancQvh8cgr6eDtg+ancQvoUtf76eDtg+J/ETvoUtf76eDtg+J/ETvoUtf76eDtg+J/ETvu0qWj55T9Q++bgTvu0qWj55T9Q++bgTvu0qWj55T9Q++bgTvu0qWj55T9Q+rdscvu0qWj55T9Q+rdscvu0qWj55T9Q+rdscvlBDYz55T9Q++bgTvlBDYz55T9Q++bgTvh98Zz7ha9Y++bgTvh98Zz7ha9Y++bgTvh98Zz7ha9Y++bgTvrhfZT7gl9Q++bgTvrhfZT7gl9Q++bgTvlLrZj6tXdU++bgTvlLrZj6tXdU++bgTvh98Zz7ha9Y+rdscvh98Zz7ha9Y+rdscvh98Zz7ha9Y+rdscvlBDYz55T9Q+rdscvlBDYz55T9Q+rdscvlLrZj6tXdU+rdscvlLrZj6tXdU+rdscvrhfZT7gl9Q+rdscvrhfZT7gl9Q+rdscvippXz4S+No++bgTvippXz4S+No++bgTvu0qWj70WNg++bgTvu0qWj70WNg++bgTvg+0Wz6BM9o++bgTvg+0Wz6BM9o++bgTvu0qWj70WNg+rdscvu0qWj70WNg+rdscvippXz4S+No+rdscvippXz4S+No+rdscvg+0Wz6BM9o+rdscvg+0Wz6BM9o+rdscvh98Zz70WNg++bgTvh98Zz70WNg++bgTvuI9Yj4S+No++bgTvuI9Yj4S+No++bgTvv3yZT6BM9o++bgTvv3yZT6BM9o++bgTvuI9Yj4S+No+rdscvuI9Yj4S+No+rdscvh98Zz70WNg+rdscvh98Zz70WNg+rdscvv3yZT6BM9o+rdscvv3yZT6BM9o+rdscvvtMXj4SvMM+R30Mvgb1VD4SvMM+ixsWvhj6WT4SvMM+qloOvieyVj4SvMM+TLsRvnwGVT6HkdA+x8MVvnwGVT6HkdA+x8MVvsCkXj6HkdA+0msMvsCkXj6HkdA+0msMvt7jVj6HkdA+5HARvt7jVj6HkdA+5HARvoBEWj6HkdA+8igOvoBEWj6HkdA+8igOvnwGVT4SvMM+3dAavsCkXj4SvMM+0igkvt7jVj4SvMM+wCMfvoBEWj4SvMM+sWsivvtMXj6HkdA+XBckvvtMXj6HkdA+XBckvgb1VD6HkdA+GHkavgb1VD6HkdA+GHkavhj6WT6HkdA++jkivhj6WT6HkdA++jkivieyVj6HkdA+WNkevieyVj6HkdA+WNkevpCgbD4SvMM+x8MVvkwCYz4SvMM+0msMvi7Daj4SvMM+5HARvi7Daj4SvMM+5HARvoxiZz4SvMM+8igOvhFaYz6HkdA+R30MvhFaYz6HkdA+R30MvgaybD6HkdA+ixsWvgaybD6HkdA+ixsWvvSsZz6HkdA+qloOvvSsZz6HkdA+qloOvuX0aj6HkdA+TLsRvuX0aj6HkdA+TLsRvuX0aj6HkdA+TLsRvhFaYz4SvMM+XBckvgaybD4SvMM+GHkavvSsZz4SvMM++jkivuX0aj4SvMM+WNkevpCgbD6HkdA+3dAavpCgbD6HkdA+3dAavkwCYz6HkdA+0igkvkwCYz6HkdA+0igkvi7Daj6HkdA+wCMfvi7Daj6HkdA+wCMfvoxiZz6HkdA+sWsivoxiZz6HkdA+sWsivhBhXz5529M+12sQvhBhXz5529M+12sQvlp6XD5529M+85IRvlp6XD5529M+85IRvh09Wj5529M+0r8Tvh09Wj5529M+0r8Tvh09Wj5529M+0r8Tvh09Wj5529M+0r8Tvp0AWT5529M+rZ0Wvp0AWT5529M+rZ0WvgZJXD5529M+vOAevgZJXD5529M+vOAevuAmXz5529M+PB0gvuAmXz5529M+PB0gviccWj5529M+f6McviccWj5529M+f6McviccWj5529M+f6McviccWj5529M+f6Mcvgr1WD5529M+ybwZvgr1WD5529M+ybwZvu9pZz5529M+09Qcvu9pZz5529M+09Qcvu9pZz5529M+09Qcvu9pZz5529M+09Qcvm+maD5529M++fYZvm+maD5529M++fYZvrIsZT5529M+sgEfvrIsZT5529M+sgEfvvxFYj5529M+zyggvvxFYj5529M+zyggvgZeZT5529M+6bMRvgZeZT5529M+6bMRviyAYj5529M+ancQviyAYj5529M+ancQvuWKZz5529M+J/ETvuWKZz5529M+J/ETvuWKZz5529M+J/ETvuWKZz5529M+J/ETvgKyaD5529M+3dcWvgKyaD5529M+3dcWvhBhXz6eDtg+12sQvhBhXz6eDtg+12sQvlp6XD6eDtg+85IRvlp6XD6eDtg+85IRvh09Wj6eDtg+0r8Tvh09Wj6eDtg+0r8Tvh09Wj6eDtg+0r8TvgZJXD6eDtg+vOAevgZJXD6eDtg+vOAevuAmXz6eDtg+PB0gvuAmXz6eDtg+PB0gviccWj6eDtg+f6McviccWj6eDtg+f6McviccWj6eDtg+f6McvrIsZT6eDtg+sgEfvrIsZT6eDtg+sgEfvu9pZz6eDtg+09Qcvu9pZz6eDtg+09Qcvu9pZz6eDtg+09QcvvxFYj6eDtg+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+fBSPnTzUT9p/VI+4m1LP4kSUz4z0UQ/aSdTPlQjPj+g8HU+FVFsP6WydT4UnGU/lWF1PhD0Xj8pRHU+029YP51EdT7u8lE/6WJ1PpxuSz/VtHU+cMZEP5HzdT4wET4/Bl2MPqxMbD+eNYw+1J5lP2YcjD6DB18/0ACMPvR1WD8qAYw+K+1RP28djD6CW0s/STeMPgTERD9HX4w+5xU+P1THnT50RGw/qLadPkGrZT8yqZ0+4BJfP4KQnT5Oe1g/ApGdPlroUT+tqp0+qVBLPwO5nT4JuEQ/b8qdPocePj//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////VgAUAPQAVgD0AAIBCQADAEkBCQBJAU4BPAATAFUABwEFAQMBNAD8ADAAMAD8ABYADgAHAGkBDgBpAVgB8wAvACIA/QBdAMoASgFMAUgBPgD1ABUAPwAQAPoAAgAIADgAAgA4ADcAGwABADYAGwA2ADIACgAeACwACgAsADkASAEAAEYBKgAnADcAKgA3ADgABQAMADwABQA8AEEADQApADoADQA6AD0AJgAGAEAAJgBAADUATQBKAEgATQBIAFAABAAkAGIBBABiAWgBKwAPAFkBKwBZAV0BJQAoAFwBJQBcAWMBagFkAUIAagFCAEUAZQFeAUMAZQFDAEIAXwFXAUQAXwFEAEMApgCpAIEBpgCBAXoBRAB4AW8BRABvAUMARQBCAHIBRQByAXYBeAFEAEUAeAFFAHYBowCkAEoAowBKAE0ANAA/APoABAHyAFgA/QALAV0AQQBTABEAbQA8AFUAQQBpAFMAbgBzAHUAbgB1AHkAhQCAAHIAhQByAG8AEgBUAA0BEgANAfsAQQA8AG0AQQBtAGkAaQB1AHMAaQBzAFMAVQBuAHkAVQB5AG0AigCIAHgAigB4AHQAiwB2AGoAhgBrAHcAWQBgAIUAWQCFAG8AYQBcAHIAYQByAIAABQFaAHAAWwAKAXEAVwADAXAAZgB9AGsAZgBrAIYAfwB7AGgAfwBoAGwAZQCLAGoAZQBqAHwAgwBeAGYAgwBmAIYAYwCCAIsAYwCLAGUAgQCEAIcAgQCHAIkAYgBkAGcAYgBnAF8AZAB6AH4AZAB+AGcAIwAuAI4AwQAhASMBlACVAJsAlACbAJoA3QAxAKEAIwEfAcYAIwHGAMEALgDbAJYALgCTAI4AmwCYAJkAmwCZAJoAjACSAJoAjACaAJkAlwCRAJgAlwCYAJsAjwCNAJkAjwCZAJgAHAEWASUBHAElAS8BnQCQAJYAtgC6AI4A4ADdAKEAsABYAPIAsADyALQArgC0APIArgDyACEA5QDgAKEALgCWAJMAHwExAMYAwADKALAAwACwAKoAwQAdASEB/QDMAL0A/QC9ABgA/QDKAMwAygBdAGIAywDJANYAywDWANgAsQC1ANIAsQDSAM4AuwC3AM8AuwDPANMAwwDXANUAwwDVAMcAyAC/AMUAyADFANQAzQDZAMQAzQDEAL4AsgDQALgAsgC4AKwAswCtALkAswC5ANEA3AAfAO0ALQAfANwA3gDvABoA3gAaADMAlgDbAJ0AUQGHAQsAkAC2AI4A2wDlAJ0A4QDkAOoA4QDqAOYA4wDaAOwA4wDsAOkA3wDiAOgA3wDoAPEA6wDuAPAA6wDwAOcAHwAaAO8AHwDvAO0APgA7APUA8wD3ADsAAAH8ADQACwH9AAEBCwEBAQ8BDwEBAf8ADwH/ABEBEQH/APsAEQH7AA0B8gAEAQgB8gAIAfYA9gAIAQYB9gAGAfgA+AAGAQIB+AACAfQA8wA7AC8ABwEJAQUBcAADAQUBcQAKAQwBCgEOARABEAEMAQoBUgBxAAwBNAD6AP4ANAD+AAAB+QD1ADsA9wD5ADsAkACrALYAEwEoASwBEwEsARgBGAEsASoBGAEqARoBGgEqASYBGgEmARUBLQEeASIBLQEiATIBMgEiASABMgEgATQBNAEgARsBNAEbATABugCvACMAnQDlAKEApQCnAHsBpQB7AUsAMQAfAaEAGQEUAasAFwEZAasAEgEXAasAEgGrAJAAnQASAZAAMQAXAMIAFwC8AMIAFAEdAcEAMQDCAMYAwQCrABQBnACgAEEBnABBATYBJAEpAScBPwE4ATwBPwE8AUMBQwE8AToBQwE6AUUBRQE6ATYBRQE2AUEBEwE5ASgBJwE4AT8BJwE/AS4BHgFAAZ8AEwE9ATkBngA3ARMBLQE+AR4BHgFEAUABQgFEAR4BPgFCAR4BOwE9ARMBNwE7ARMBRwFQAVQBRwFUAUsBSwFUAVIBSwFSAU0BTQFSAU4BTQFOAUkBjAEcAB0AjAEdAIgBawFWAVoBawFaAW0BbQFaAVgBbQFYAWkBZAFqAWwBZAFsAWYBZgFsAWgBZgFoAWIBXgFlAWcBXgFnAWABYAFnAWMBYAFjAVwBVwFfAWEBVwFhAVsBWwFhAV0BWwFdAVkBVgFrAUUAVgFFAEQAIwCOALoAqACiAEwAqABMAIABcwFuAU8AcwFPAEcAbwFyAUIAbwFCAEMASwB7AX8BSwB/AUkAegGBAYQBegGEAX4BgAFMAE4AgAFOAIIBdAFxAUYAdAFGAHwBcAF5AYUBcAGFAVEAdwF1AX0BdwF9AYMBWACwAF8AsADKAGIAXwCwAGIAjQGJAYYBjQGGAY8BUAFHAY8BUAGPAYYBAAAZAI4BGQCLAY4BjgFGAQAARgFKAUgBigEgAIcBIAALAIcBCwBPAVEBTwFTAVEBUwFVAVEBKQErAScBJwEuATEBLgEzATUBMQEuATUBMQEkAScBqQGuAZYBqQGWAZABtwG7AbABtwGwAagBwAG8Ad4BwAHeAdwBkQGUAaIBkQGiAZwBnQGgAb0BnQG9AbYBkAGWAZoBkAGaAZIBkgGaAZgBkgGYAZMBkwGYAZQBkwGUAZEBoAGdAZ8BoAGfAaQBpAGfAZ4BpAGeAaYBpgGeAZwBpgGcAaIBuwG3AbkBuwG5Ab8BvwG5AbgBvwG4AcEBwQG4AbYBwQG2Ab0BrgGpAawBrgGsAbIBsgGsAaoBsgGqAbQBtQGrAagBtQGoAbABzgHMAfEBzgHxAfMBmQGbAcUBmQHFAcYBugG+AdkBugHZAdsBpQGnAdEBpQHRAc0BowGVAcoBowHKAdQBswGvAekBswHpAeYBrQGxAeABrQHgAeIBlwGtAeIBlwHiAcMBlQGZAcYBlQHGAcoBrwG6AdsBrwHbAekBvgHAAdwBvgHcAdkBmwGXAcMBmwHDAcUBpwGjAdQBpwHUAdEBvAGhAc8BvAHPAd4BoQGlAc0BoQHNAc8BsQGzAeYBsQHmAeABwgHjAQICwgECAuoB5QHoAdUB9gH6AfgB+AH9AfQB9AHyAfYB+AH0AfYB/wEEAvAB8AHtAesB6wEBAv8B8AHrAf8B4QHnAQUC4QEFAgACxAHCAeoBxAHqAewB2AHdAfkB2AH5AfwBzAHQAfUBzAH1AfEBxwHEAewBxwHsAe4B3QHfAf4B3QH+AfkB0wHXAfsB0wH7AfcB3wHOAfMB3wHzAf4B4wHhAQAC4wEAAgIC5AHIAe8B5AHvAQMC6AHaAdYB1gHSAegB0gHVAegB1QHLAckByQHlAdUBMQImAh4CMQIeAi0CBgIgAiQCBgIkAgkCFgIzAisCFgIrAhACGAILAiUCJQIpAicCJwIwAjQCNAIyAhUCFQIaAhwCHAIYAiUCJQInAjQCNAIVAhwCJQI0AhwCDQIZAh0CDQIdAhICEgIdAhsCEgIbAhQCFAIbAhcCFAIXAg8CCgIZAg0CCgINAgcCHgImAigCHgIoAiICIgIoAiQCIgIkAiACMQItAi8CMQIvAjUCNQIvAisCNQIrAjMCCAIMAhECEQITAg4CDgIqAi4CLgIsAh8CHwIjAiECIQIIAhECEQIOAi4CLgIfAiECEQIuAiECTwJUAjwCTwI8AjYCXQJhAlYCXQJWAk4CZgJiAoQCZgKEAoICNwI6AkgCNwJIAkICQwJGAmMCQwJjAlwCNgI8AkACNgJAAjgCOAJAAj4COAI+AjkCOQI+AjoCOQI6AjcCRgJDAkUCRgJFAkoCSgJFAkQCSgJEAkwCTAJEAkICTAJCAkgCYQJdAl8CYQJfAmUCZQJfAl4CZQJeAmcCZwJeAlwCZwJcAmMCVAJPAlICVAJSAlgCWAJSAlECWAJRAlsCWgJQAk4CWgJOAlYCdAJyApcCdAKXApkCPwJBAmsCPwJrAmwCYAJkAn8CYAJ/AoECSwJNAncCSwJ3AnMCSQI7AnACSQJwAnoCWQJVAo8CWQKPAowCUwJXAoYCUwKGAogCPQJTAogCPQKIAmkCOwI/AmwCOwJsAnACVQJgAoECVQKBAo8CZAJmAoICZAKCAn8CQQI9AmkCQQJpAmsCTQJJAnoCTQJ6AncCYgJHAnUCYgJ1AoQCRwJLAnMCRwJzAnUCVwJZAowCVwKMAoYCaAKJAqgCaAKoApACiwKOAnsCnAKgAp4CngKjApoCmgKYApwCngKaApwCpQKqApYClgKTApECkQKnAqUClgKRAqUChwKNAqsChwKrAqYCagJoApACagKQApICfgKDAp8CfgKfAqICcgJ2ApsCcgKbApcCbQJqApICbQKSApQCgwKFAqQCgwKkAp8CeQJ9AqECeQKhAp0ChQJ0ApkChQKZAqQCiQKHAqYCiQKmAqgCigJuApUCigKVAqkCjgKAAnwCfAJ4Ao4CeAJ7Ao4CewJxAm8CbwKLAnsCrAKvArQCrAK0ArICvQK/ArsCvQK7ArgCtwK5ArACtwKwAq4CswK8ArYCswK2Aq0CvgK1ArECvgKxAroCyALFAsECyALBAsQCzwLOAswCzwLMAtICxwLJAtACxwLQAtMCwwLAAsoCwwLKAs0CwgLGAtECwgLRAssC4wIDA+oC4wLqAgkD+QLpAusC8wLVAvgC8wL4AtwCAgP0AtoCAgPaAuwC1ALlAgcD1AIHA/oCBwPlAugCBwPoAgwDDAPoAucCDAPnAg4DDgPnAuYCDgPmAhADEAPmAuQCEAPkAgoDAgPsAvICAgPyAgQDBAPyAvACBAPwAgUDBQPwAu4CBQPuAgYDBgPuAuoCBgPqAgMD2gL0AvcC2gL3At4C3gL3AvYC3gL2AuAC4AL2AvUC4AL1AuIC4gL1AvMC4gLzAtwC1AL6AgAD1AIAA9YC1gIAA/4C1gL+AtcC1wL+AvwC1wL8AtgC2AL8AvgC2AL4AtUC+wIIAwsDCAMNAxEDDQMPAxEDEQMLAwgDCwPpAvsC6QLtAu8C7wLxAusC6wLZAvkC2QLdAtsC+QLZAtsC3QLfAuEC4QLbAt0C+QL9Av8C/wIBA/kCAQP7AvkC6QLvAusC+wLpAvkCIQNJAycDIQMnA0EDNgMqAygDMQMZAzcDMQM3AxMDQAMpAxcDQAMXAzIDEgM5A0YDEgNGAyMDRgNLAyYDRgMmAyMDSwNNAyUDSwMlAyYDTQNPAyQDTQMkAyUDTwNIAyIDTwMiAyQDQANCAy8DQAMvAykDQgNDAy0DQgMtAy8DQwNEAysDQwMrAy0DRANBAycDRAMnAysDFwMbAzUDFwM1AzIDGwMdAzQDGwM0AzUDHQMfAzMDHQMzAzQDHwMZAzEDHwMxAzMDEgMUAz8DEgM/AzkDFAMVAz0DFAM9Az8DFQMWAzsDFQM7Az0DFgMTAzcDFgM3AzsDOANHA0UDRQNOA0oDSgNOA0wDTgNFA0cDRwM4AygDKAMuAywDLgMqAzADKgM2AxgDGAMaAxwDNgMaAxgDHAMgAx4DIAMcAxoDNgM8AzoDPAM2Az4DPgM2AzgDKAMqAy4DOAM2AygDYAOGA2YDYANmA38DdQNnA2UDbwNYA3QDbwN0A1EDfgNoA1YDfgNWA3ADUAN2A4MDUAODA2EDgwOIA2QDgwNkA2EDiAOKA2MDiANjA2QDigOMA2IDigNiA2MDjAOFA18DjANfA2IDfgOAA24DfgNuA2gDgAOBA2wDgANsA24DgQOCA2oDgQNqA2wDggN/A2YDggNmA2oDVgNaA3MDVgNzA3ADWgNcA3IDWgNyA3MDXANeA3EDXANxA3IDXgNYA28DXgNvA3EDUANSA3wDUAN8A3YDUgNTA3oDUgN6A3wDUwNUA3gDUwN4A3oDVANRA3QDVAN0A3gDdwOHA4QDhAONA4kDiQONA4sDjQOEA4cDhwN3A2UDZQNrA2kDawNnA20DZwN1A1UDVQNXA1kDdQNXA1UDWQNdA1sDXQNZA1cDdQN7A3kDewN1A30DfQN1A3cDZQNnA2sDdwN1A2UDngO9A6MDngOjA8UDsgOkA6YDrQOPA7MDrQOzA5UDvAOuA5MDvAOTA6UDjgOfA8IDjgPCA7UDwgOfA6IDwgOiA8cDxwOiA6EDxwOhA8kDyQOhA6ADyQOgA8sDywOgA50DywOdA8QDvAOlA6sDvAOrA74DvgOrA6kDvgOpA78DvwOpA6cDvwOnA8ADwAOnA6MDwAOjA70DkwOuA7EDkwOxA5cDlwOxA7ADlwOwA5kDmQOwA68DmQOvA5sDmwOvA60DmwOtA5UDjgO1A7sDjgO7A5ADkAO7A7kDkAO5A5EDkQO5A7cDkQO3A5IDkgO3A7MDkgOzA48DtAPBA8MDwQPGA8oDxgPIA8oDygPDA8EDwwOkA7QDpAOoA6oDqgOsA6YDpgOUA7IDlAOYA5YDsgOUA5YDmAOaA5wDnAOWA5gDsgO2A7gDuAO6A7IDugO0A7IDpAOqA6YDtAOkA7ID8wPQA88DzwPQA9MDzwPTA9ID0gPTA9YD0gPWA9UD1QPWA9kD1QPZA9gD2APZA9wD2APcA9sD2wPcA98D2wPfA94D3gPfA+ID3gPiA+ED4QPiA+UD4QPlA+QD5APlA+gD5APoA+cD5wPoA+sD5wPrA+oD6gPrA+4D6gPuA+0D9QPxA/AD8gP2A/QD8gP0A84D0QP0A/YD9gPvA+wD7APpA+YD5gPjA+AD4APdA9oD2gPXA9QD1APRA/YD9gPsA+YD5gPgA9oD2gPUA/YD9gPmA9oDzwPMA/MDzAPNA/MD8APtA/UD7QPuA/UDHgT7A/oD+gP7A/4D+gP+A/0D/QP+AwEE/QMBBAAEAAQBBAQEAAQEBAMEAwQEBAcEAwQHBAYEBgQHBAoEBgQKBAkECQQKBA0ECQQNBAwEDAQNBBAEDAQQBA8EDwQQBBMEDwQTBBIEEgQTBBYEEgQWBBUEFQQWBBkEFQQZBBgEIAQcBBsEHQQhBB8EHQQfBPgD/AMfBCEEIQQaBBcEFwQUBBEEEQQOBAsECwQIBAUEBQQCBP8D/wP8AyEEIQQXBBEEEQQLBAUEBQT/AyEEIQQRBAUE+gP3Ax4E9wP5Ax4EGwQYBCAEGAQZBCAESQQmBCUEJQQmBCkEJQQpBCgEKAQpBCwEKAQsBCsEKwQsBC8EKwQvBC4ELgQvBDIELgQyBDEEMQQyBDUEMQQ1BDQENAQ1BDgENAQ4BDcENwQ4BDsENwQ7BDoEOgQ7BD4EOgQ+BD0EPQQ+BEEEPQRBBEAEQARBBEQEQAREBEMESwRHBEYESARMBEoESARKBCQEJwRKBEwETARFBEIEQgQ/BDwEPAQ5BDYENgQzBDAEMAQtBCoEKgQnBEwETARCBDwEPAQ2BDAEMAQqBEwETAQ8BDAEJQQiBEkEIgQjBEkERgRDBEsEQwREBEsEdQRSBFAEUARSBFUEUARVBFMEUwRVBFgEUwRYBFYEVgRYBFsEVgRbBFkEWQRbBF4EWQReBFwEXAReBGEEXARhBF8EXwRhBGQEXwRkBGIEYgRkBGcEYgRnBGUEZQRnBGoEZQRqBGgEaARqBG0EaARtBGsEawRtBHAEawRwBG4EdwRzBHEEcgR2BHQEcgR0BE4EUQR0BHYEdgRvBGwEbARpBGYEZgRjBGAEYARdBFoEWgRXBFQEVARRBHYEdgRsBGYEZgRgBFoEWgRUBHYEdgRmBFoEUARNBHUETQRPBHUEcQRuBHcEbgRwBHcEeASwBK4EeASuBHoEegSuBLIEegSyBHwEfASyBLQEfAS0BH4EfgS0BLYEfgS2BIAEgAS2BLgEgAS4BIIEggS4BLoEggS6BIQEhAS6BLwEhAS8BIYEhgS8BL8EhgS/BIkEiAS+BMEEiATBBIsEiwTBBMMEiwTDBI0EjQTDBMUEjQTFBI8EjwTFBMcEjwTHBJEEkQTHBMkEkQTJBJMEkwTJBMsEkwTLBJUElQTLBM0ElQTNBJcElwTNBM8ElwTPBJkEmQTPBNEEmQTRBJsEmwTRBNMEmwTTBJ0EnQTTBNUEnQTVBJ8EnwTVBNcEnwTXBKEEoQTXBNkEoQTZBKMEowTZBNsEowTbBKUEpQTbBN0EpQTdBKcEpwTdBN8EpwTfBKkEnASaBAwFnAQMBQ0FqQTfBOEEqQThBKsEqwThBLAEqwSwBHgEeQR7BK0EeQStBK8EewR9BLEEewSxBK0EfQR/BLMEfQSzBLEEfwSBBLUEfwS1BLMEgQSDBLcEgQS3BLUEgwSFBLkEgwS5BLcEhQSHBLsEhQS7BLkEhwSKBL0EhwS9BLsEigSMBMAEigTABL0EjASOBMIEjATCBMAEjgSQBMQEjgTEBMIEkASSBMYEkATGBMQEkgSUBMgEkgTIBMYElASWBMoElATKBMgElgSYBMwElgTMBMoEmASaBM4EmATOBMwEmgScBNAEmgTQBM4EnASeBNIEnATSBNAEngSgBNQEngTUBNIEoASiBNYEoATWBNQEogSkBNgEogTYBNYEpASmBNoEpATaBNgEpgSoBNwEpgTcBNoEqASqBN4EqATeBNwEqgSsBOAEqgTgBN4ErAR5BK8ErASvBOAEjgSMBAUFjgQFBQYFrASqBBQFrAQUBRUFfwR9BP4EfwT+BP8EngScBA0FngQNBQ4FkASOBAYFkAQGBQcFeQSsBBUFeQQVBf0EgQR/BP8EgQT/BAAFoASeBA4FoAQOBQ8FkgSQBAcFkgQHBQgFgwSBBAAFgwQABQEFogSgBA8FogQPBRAFlASSBAgFlAQIBQkFhQSDBAEFhQQBBQIFpASiBBAFpAQQBREFlgSUBAkFlgQJBQoFhwSFBAIFhwQCBQMFpgSkBBEFpgQRBRIFmASWBAoFmAQKBQsFigSHBAMFigQDBQQFqASmBBIFqAQSBRMFewR5BP0EewT9BPwEmgSYBAsFmgQLBQwFjASKBAQFjAQEBQUFqgSoBBMFqgQTBRQFfQR7BPwEfQT8BP4E4wTiBPwE4wT8BP0E4gTkBP4E4gT+BPwE5ATlBP8E5AT/BP4E5QTmBAAF5QQABf8E5gTnBAEF5gQBBQAF5wToBAIF5wQCBQEF6ATpBAMF6AQDBQIF6QTqBAQF6QQEBQMF6gTrBAUF6gQFBQQF6wTsBAYF6wQGBQUF7ATtBAcF7AQHBQYF7QTuBAgF7QQIBQcF7gTvBAkF7gQJBQgF7wTwBAoF7wQKBQkF8ATxBAsF8AQLBQoF8QTyBAwF8QQMBQsF8gTzBA0F8gQNBQwF8wT0BA4F8wQOBQ0F9AT1BA8F9AQPBQ4F9QT2BBAF9QQQBQ8F9gT3BBEF9gQRBRAF9wT4BBIF9wQSBREF+AT5BBMF+AQTBRIF+QT6BBQF+QQUBRMF+gT7BBUF+gQVBRQF+wTjBP0E+wT9BBUFUgVKBUYFYwVABSwFLAVpBW0FbQVvBWsFawVhBWUFZQVnBWMFYwUsBW0FbQVrBWUFbQVlBWMFLAU9BTQFMwU1BSYFMwUmBScFVgUtBSoFVgUqBRYFOQU7BSMFOQUjBSQFLQUvBSkFLQUpBSoFLwUxBSgFLwUoBSkFNwU5BSQFNwUkBSUFQQVFBR4FQQUeBR8FPAU/BSEFPAUhBSIFUQVUBRcFUQUXBRgFNQU3BSUFNQUlBSYFOwU8BSIFOwUiBSMFRQVHBR0FRQUdBR4FSQVLBRsFSQUbBRwFSwVNBRoFSwUaBRsFTQVPBRkFTQUZBRoFTwVRBRgFTwUYBRkFMQUzBScFMQUnBSgFVAVWBRYFVAUWBRcFRwVJBRwFRwUcBR0FPwVCBSAFPwUgBSEFcgVVBUMFQwVYBVwFXAVeBVoFWgVwBXQFdAV2BXIFcgVDBVwFXAVaBXQFXAV0BXIFRAU+BWIFRAViBVkFKwVXBXMFKwVzBWgFWQViBWYFWQVmBV0FXQVmBWQFXQVkBV8FXwVkBWAFXwVgBVsFaAVzBXcFaAV3BWwFbAV3BXUFbAV1BW4FbgV1BXEFbgVxBWoFagVxBVsFagVbBWAFMAUuBSwFLAVABT0FPQU6BTgFOAU2BT0FNgU0BT0FNAUyBTAFMAUsBTQFRgVDBVUFVQVTBUYFUwVSBUYFUgVQBU4FTgVMBUoFSgVIBUYFUgVOBUoFeAWvBa0FeAWtBXoFegWtBbEFegWxBXwFfAWxBbMFfAWzBX4FfgWzBbUFfgW1BYAFgAW1BbcFgAW3BYIFggW3BbkFggW5BYQFhAW5BbsFhAW7BYYFhgW7Bb4FhgW+BYkFiAW9BcAFiAXABYsFiwXABcIFiwXCBY0FjQXCBcQFjQXEBY8FjwXEBcYFjwXGBZEFkQXGBcgFkQXIBZMFkwXIBcoFkwXKBZUFlQXKBcwFlQXMBZcFlwXMBc4FlwXOBZkFmQXOBdAFmQXQBZsFmwXQBdIFmwXSBZ0FnQXSBdQFnQXUBZ8FnwXUBdYFnwXWBaEFoQXWBdgFoQXYBaMFowXYBdoFowXaBaUFpQXaBdwFpQXcBacFpwXcBd4FpwXeBakFnAWaBQwGnAUMBg0GqQXeBeAFqQXgBasFqwXgBa8FqwWvBXgFeQV7Ba4FeQWuBbAFewV9BbIFewWyBa4FfQV/BbQFfQW0BbIFfwWBBbYFfwW2BbQFgQWDBbgFgQW4BbYFgwWFBboFgwW6BbgFhQWHBbwFhQW8BboFhwWKBb8FhwW/BbwFigWMBcEFigXBBb8FjAWOBcMFjAXDBcEFjgWQBcUFjgXFBcMFkAWSBccFkAXHBcUFkgWUBckFkgXJBccFlAWWBcsFlAXLBckFlgWYBc0FlgXNBcsFmAWaBc8FmAXPBc0FmgWcBdEFmgXRBc8FnAWeBdMFnAXTBdEFngWgBdUFngXVBdMFoAWiBdcFoAXXBdUFogWkBdkFogXZBdcFpAWmBdsFpAXbBdkFpgWoBd0FpgXdBdsFqAWqBd8FqAXfBd0FqgWsBeEFqgXhBd8FrAV5BbAFrAWwBeEFjgWMBQUGjgUFBgYGrAWqBRQGrAUUBhUGfwV9Bf4FfwX+Bf8FngWcBQ0GngUNBg4GkAWOBQYGkAUGBgcGeQWsBRUGeQUVBv0FgQV/Bf8FgQX/BQAGoAWeBQ4GoAUOBg8GkgWQBQcGkgUHBggGgwWBBQAGgwUABgEGogWgBQ8GogUPBhAGlAWSBQgGlAUIBgkGhQWDBQEGhQUBBgIGpAWiBRAGpAUQBhEGlgWUBQkGlgUJBgoGhwWFBQIGhwUCBgMGpgWkBREGpgURBhIGmAWWBQoGmAUKBgsGigWHBQMGigUDBgQGqAWmBRIGqAUSBhMGewV5Bf0FewX9BfwFmgWYBQsGmgULBgwGjAWKBQQGjAUEBgUGqgWoBRMGqgUTBhQGfQV7BfwFfQX8Bf4F4wXiBfwF4wX8Bf0F4gXkBf4F4gX+BfwF5AXlBf8F5AX/Bf4F5QXmBQAG5QUABv8F5gXnBQEG5gUBBgAG5wXoBQIG5wUCBgEG6AXpBQMG6AUDBgIG6QXqBQQG6QUEBgMG6gXrBQUG6gUFBgQG6wXsBQYG6wUGBgUG7AXtBQcG7AUHBgYG7QXuBQgG7QUIBgcG7gXvBQkG7gUJBggG7wXwBQoG7wUKBgkG8AXxBQsG8AULBgoG8QXyBQwG8QUMBgsG8gXzBQ0G8gUNBgwG8wX0BQ4G8wUOBg0G9AX1BQ8G9AUPBg4G9QX2BRAG9QUQBg8G9gX3BREG9gURBhAG9wX4BRIG9wUSBhEG+AX5BRMG+AUTBhIG+QX6BRQG+QUUBhMG+gX7BRUG+gUVBhQG+wXjBf0F+wX9BRUGUgZKBkYGYwZABiwGLAZpBm0GbQZvBmsGawZhBmUGZQZnBmMGYwYsBm0GbQZrBmUGbQZlBmMGLAY9BjQGMwY1BiYGMwYmBicGVgYtBioGVgYqBhYGOQY7BiMGOQYjBiQGLQYvBikGLQYpBioGLwYxBigGLwYoBikGNwY5BiQGNwYkBiUGQQZFBh4GQQYeBh8GPAY/BiEGPAYhBiIGUQZUBhcGUQYXBhgGNQY3BiUGNQYlBiYGOwY8BiIGOwYiBiMGRQZHBh0GRQYdBh4GSQZLBhsGSQYbBhwGSwZNBhoGSwYaBhsGTQZPBhkGTQYZBhoGTwZRBhgGTwYYBhkGMQYzBicGMQYnBigGVAZWBhYGVAYWBhcGRwZJBhwGRwYcBh0GPwZCBiAGPwYgBiEGcgZVBkMGQwZYBlwGXAZeBloGWgZwBnQGdAZ2BnIGcgZDBlwGXAZaBnQGXAZ0BnIGRAY+BmIGRAZiBlkGKwZXBnMGKwZzBmgGWQZiBmYGWQZmBl0GXQZmBmQGXQZkBl8GXwZkBmAGXwZgBlsGaAZzBncGaAZ3BmwGbAZ3BnUGbAZ1Bm4GbgZ1BnEGbgZxBmoGagZxBlsGagZbBmAGRgZDBlUGVQZTBkYGUwZSBkYGUgZQBk4GTgZMBkoGSgZIBkYGUgZOBkoGMAYuBiwGLAZABj0GPQY6BjgGOAY2Bj0GNgY0Bj0GNAYyBjAGMAYsBjQGeAZ6Bn0GeAZ9BnsGewZ9BoAGewaABn4GfgaABoMGfgaDBoEGgQaDBoYGgQaGBoQGhAaGBosGhAaLBogGhwaMBo4GhwaOBo0GjQaOBpEGjQaRBpAGkAaRBpQGkAaUBpMGkwaUBpcGkwaXBpYGlgaXBpoGlgaaBpkGiQaFBqcGiQanBqkGmQaaBp0GmQadBpwGnAadBnoGnAZ6BngGrQasBsUGrQbFBsYGhQaCBqUGhQalBqcGeQaeBrgGeQa4BqEGfAZ5BqEGfAahBp8GggZ/BqMGggajBqUGngabBrYGnga2BrgGfwZ8Bp8GfwafBqMGmwaYBrQGmwa0BrYGmAaVBrIGmAayBrQGlQaSBrAGlQawBrIGkgaPBq4GkgauBrAGjwaKBqoGjwaqBq4GvQa5BrsGuwbRBs8GzwbNBssGywbJBscGxwbDBsEGwQa/Br0GvQa7Bs8GzwbLBscGxwbBBr0GzwbHBr0GpgakBr4Gpga+BsAGtQazBswGtQbMBs4GrwatBsYGrwbGBsgGqAamBsAGqAbABsIGtwa1Bs4GtwbOBtAGoAaiBrwGoAa8BroGsQavBsgGsQbIBsoGqwaoBsIGqwbCBsQGoga3BtAGogbQBrwGpAagBroGpAa6Br4GswaxBsoGswbKBswG6AbSBtQG6AbUBuoG6gbUBtYG6gbWBu0G7gbXBtkG7gbZBvAG8AbZBtsG8AbbBvIG8gbbBt0G8gbdBvQG9AbdBt8G9AbfBvYG9gbfBuEG9gbhBvgG+AbhBuMG+AbjBvoG2AbVBtMG0wbmBuQG5AbiBuAG4AbeBtwG3AbaBtgG2AbTBuQG5AbgBtwG5AbcBtgG+gbjBuUG+gblBvwG/AblBtIG/AbSBugG8QbzBhUH8QYVBxEH6QbrBgcH6QYHBwEH+Qb7BiUH+QYlByEH8wb1BhkH8wYZBxUH7AbvBg0H7AYNBwgH+wbnBicH+wYnByUH9Qb3Bh0H9QYdBxkH7wbxBhEH7wYRBw0H5wbpBgEH5wYBBycH9wb5BiEH9wYhBx0HGAccBzoHGAc6BzgHIwcmBygHIwcoB/0GHwciByYHHwcmByMHGwceByIHGwciBx8HFwcaBx4HFwceBxsHEwcWBxoHEwcaBxcHDwcSBxYHDwcWBxMHCwcOBxIHCwcSBw8HBAcKBw4HBAcOBwsH/wYCBwkH/wYJBwMH/QYoBwIH/QYCB/8GNwc5B08HNwdPB00HAAcGBzAHAAcwBywHIAckBz4HIAc+BzwHDAcQBzQHDAc0BzIHFAcYBzgHFAc4BzYH/gYABywH/gYsByoHHAcgBzwHHAc8BzoHBQcMBzIHBQcyBy8HJAf+BioHJAcqBz4HEAcUBzYHEAc2BzQHUgc/B0EHQQdDB0YHRgdIB0oHSgdMB04HTgdQB1IHUgdBB0YHRgdKB04HRgdOB1IHMQczB0kHMQdJB0cHKQcrB0IHKQdCB0AHOQc7B1EHOQdRB08HMwc1B0sHMwdLB0kHKwcuB0UHKwdFB0IHOwc9B1MHOwdTB1EHNQc3B00HNQdNB0sHLQcxB0cHLQdHB0QHPQcpB0AHPQdAB1MHtwdgB1UHtwdVB18Hdwd/B1gHdwdYB1QHfweHB1kHfwdZB1gHhwePB1oHhwdaB1kHjweXB1sHjwdbB1oHlwefB1wHlwdcB1sHnwenB10HnwddB1wHpwevB14HpwdeB10Hrwe3B18HrwdfB14HVwdvB3gHVwd4B3AHcAd4B3kHcAd5B3EHcQd5B3oHcQd6B3IHcgd6B3sHcgd7B3MHcwd7B3wHcwd8B3QHdAd8B30HdAd9B3UHdQd9B34HdQd+B3YHdgd+B38Hdgd/B3cHbwduB4AHbweAB3gHeAeAB4EHeAeBB3kHeQeBB4IHeQeCB3oHegeCB4MHegeDB3sHeweDB4QHeweEB3wHfAeEB4UHfAeFB30HfQeFB4YHfQeGB34HfgeGB4cHfgeHB38HbgdtB4gHbgeIB4AHgAeIB4kHgAeJB4EHgQeJB4oHgQeKB4IHggeKB4sHggeLB4MHgweLB4wHgweMB4QHhAeMB40HhAeNB4UHhQeNB44HhQeOB4YHhgeOB48HhgePB4cHbQdsB5AHbQeQB4gHiAeQB5EHiAeRB4kHiQeRB5IHiQeSB4oHigeSB5MHigeTB4sHiweTB5QHiweUB4wHjAeUB5UHjAeVB40HjQeVB5YHjQeWB44HjgeWB5cHjgeXB48HbAdrB5gHbAeYB5AHkAeYB5kHkAeZB5EHkQeZB5oHkQeaB5IHkgeaB5sHkgebB5MHkwebB5wHkwecB5QHlAecB50HlAedB5UHlQedB54HlQeeB5YHlgeeB58HlgefB5cHawdqB6AHawegB5gHmAegB6EHmAehB5kHmQehB6IHmQeiB5oHmgeiB6MHmgejB5sHmwejB6QHmwekB5wHnAekB6UHnAelB50HnQelB6YHnQemB54HngemB6cHngenB58HagdpB6gHageoB6AHoAeoB6kHoAepB6EHoQepB6oHoQeqB6IHogeqB6sHogerB6MHowerB6wHowesB6QHpAesB60HpAetB6UHpQetB64HpQeuB6YHpgeuB68HpgevB6cHaQdoB7AHaQewB6gHqAewB7EHqAexB6kHqQexB7IHqQeyB6oHqgeyB7MHqgezB6sHqwezB7QHqwe0B6wHrAe0B7UHrAe1B60HrQe1B7YHrQe2B64Hrge2B7cHrge3B68HaAdWB2cHaAdnB7AHsAdnB2YHsAdmB7EHsQdmB2UHsQdlB7IHsgdlB2QHsgdkB7MHswdkB2MHswdjB7QHtAdjB2IHtAdiB7UHtQdiB2EHtQdhB7YHtgdhB2AHtgdgB7cH");var Yt={x0:-.257,x1:.126,y0:.114,y1:.404,u0:.03,u1:.35,v0:.71,v1:.955},Ni=document.querySelector(".mk-screen"),vo=Ni?.querySelector("img");Ni&&vo&&r0().catch(()=>{vo.src="/img/title3d.gif"});async function r0(){let i=new po({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.outputColorSpace=dt;let e=document.createElement("canvas");e.width=640,e.height=480;let t=e.getContext("2d"),n=new Zs(e);n.colorSpace=dt;let[s]=await Promise.all([new _o().parseAsync(Gu.slice().buffer,"/tv/"),vo.decode()]);t.drawImage(vo,0,0,640,480);let r=null;o0().then(M=>{r=M});let a=s.scene.getObjectByProperty("isMesh",!0),o=new Qt({map:n,toneMapped:!1}),c={value:0};o.onBeforeCompile=M=>{M.uniforms.uTime=c,M.fragmentShader=`uniform float uTime;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      float y = 1.0 - vMapUv.y;
      float line = step(0.6, fract(y * 96.0 - uTime * 0.6));
      float d = fract(y - uTime * 0.18);
      float band = smoothstep(0.0, 0.12, d) * (1.0 - smoothstep(0.12, 0.2, d));
      diffuseColor.rgb *= (1.0 - 0.25 * line * (1.0 - 0.6 * band)) * (1.0 + 0.18 * band);`)},a0(a,o);let l=new zs;l.add(new tr(16774374,3874122,1.6));let h=new ci(16777215,2.2);h.position.set(-1,1.5,2),l.add(h);let d=new ci(15485081,2.5);d.position.set(1.5,.5,-1),l.add(d);let u=new Kt;u.add(s.scene),s.scene.position.set(0,-.23,0),l.add(u);let f=new vt(28,4/3,.1,10);f.position.set(0,.02,1.5),Ni.classList.add("tv"),Ni.prepend(i.domElement);let _=0,v=0,m=!1;Ni.addEventListener("pointermove",M=>{let b=Ni.getBoundingClientRect();_=(M.clientX-b.left)/b.width-.5,v=(M.clientY-b.top)/b.height-.5,m=!0}),Ni.addEventListener("pointerleave",()=>{m=!1});let p=0,A=0,R=0,S=0;i.setAnimationLoop(M=>{let b=i.domElement.clientWidth,w=Math.round(b*3/4);(b!==p||w!==A)&&(p=b,A=w,i.setSize(p,A,!1)),r?.(t,M)&&(n.needsUpdate=!0),c.value=M/1e3;let x=m?_*.6:-.28+Math.sin(M/2400)*.12,E=m?v*.3:.06+Math.sin(M/3100)*.04;S+=(x-S)*.06,R+=(E-R)*.06,u.rotation.set(R,S,0),i.render(l,f)})}function a0(i,e){let t=i.geometry,n=t.attributes.position,s=t.attributes.uv,r=t.index.array,a=l=>{let h=n.getX(l),d=n.getY(l),u=s.getX(l),f=s.getY(l);return h>=Yt.x0-.001&&h<=Yt.x1+.001&&d>=Yt.y0-.001&&d<=Yt.y1+.001&&u>=Yt.u0&&u<=Yt.u1&&f>=Yt.v0&&f<=Yt.v1},o=[],c=[];for(let l=0;l<r.length;l+=3){let h=[r[l],r[l+1],r[l+2]];(h.every(a)?c:o).push(...h)}for(let l of new Set(c))s.setXY(l,(n.getX(l)-Yt.x0)/(Yt.x1-Yt.x0),(n.getY(l)-Yt.y0)/(Yt.y1-Yt.y0));t.setIndex([...o,...c]),t.clearGroups(),t.addGroup(0,o.length,0),t.addGroup(o.length,c.length,1),i.material=[i.material,e]}async function o0(){let i=document.createElement("video");if(!i.canPlayType?.('video/mp4; codecs="avc1.640028"'))return qu();i.muted=i.loop=i.playsInline=!0,i.src="/tv/screen/title.mp4";try{await i.play()}catch{return qu()}let e=-1;return t=>i.currentTime===e||i.readyState<2?!1:(e=i.currentTime,t.drawImage(i,0,0,640,480),!0)}var Ac=78,l0=60,Hu=Ac/2,Wu=480,Xu=360;async function qu(){let i=[],e=async a=>{let o=new Image;o.src=`/tv/screen/${a}.webp`,await o.decode(),i[a]=o},t=Math.ceil(Hu/12),n=Math.ceil(Ac/12);await Promise.all(Array.from({length:t},(a,o)=>e(o))),Promise.all(Array.from({length:n-t},(a,o)=>e(t+o))).catch(()=>{});let s=a=>(a%2?Hu:0)+(a>>1),r=-1;return(a,o)=>{let c=Math.floor(o/l0)%Ac;if(i[Math.floor(s(c)/12)]||c--,c===r)return!1;r=c;let l=s(c),h=l%12;return a.drawImage(i[Math.floor(l/12)],h%3*Wu,Math.floor(h/3)*Xu,Wu,Xu,0,0,640,480),!0}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
