import{t as e}from"./rolldown-runtime.Dh6celcD.mjs";import{I as t,L as n,N as r,R as i,_ as a,b as o,l as s,o as c,s as l,w as u,y as d}from"./react.iNMCLRE-.mjs";import{T as f,U as p,ct as m,o as h}from"./framer.CgWgbPWV.mjs";function g(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _(){if(i===void 0)return`medium`;let e=i.matchMedia?.(`(pointer: coarse)`).matches,t=Math.min(i.innerWidth,i.innerHeight)<600,r=n.hardwareConcurrency||4;return e||t?`low`:r<=4?`medium`:`high`}function v(e,t){if(!e||typeof document>`u`)return t;let n=e.trim(),r=/^var\(\s*--[^,]+,\s*(.+)\)$/.exec(n);r&&(n=r[1]),j||=document.createElement(`canvas`).getContext(`2d`);let i=j;if(!i)return t;i.fillStyle=`#010203`,i.fillStyle=n;let a=String(i.fillStyle);if(a===`#010203`&&n.toLowerCase()!==`#010203`)return t;if(a.startsWith(`#`)){let e=parseInt(a.slice(1,7),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1]}let o=a.match(/[\d.]+/g);if(!o||o.length<3)return t;let s=o.length>3?Number(o[3]):1;return[Number(o[0])/255,Number(o[1])/255,Number(o[2])/255,s]}function y(e,t){let[n,r,i]=v(e,[...t,1]);return[n,r,i]}function b(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Shader compile failed: `+t+`
`+x(n))}return r}function x(e){return e.split(`
`).map((e,t)=>`${t+1}: ${e}`).join(`
`)}function S(e,t,n,r,i){t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n));let a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,r.internalFormat,t,n,0,r.format,r.type,null);let o=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.viewport(0,0,t,n),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),{texture:a,fbo:o,width:t,height:n,texel:[1/t,1/n]}}function C(e,t){t&&(e.deleteTexture(t.texture),e.deleteFramebuffer(t.fbo))}function w(e,t,n=0,r=0){t?(e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.viewport(0,0,t.width,t.height)):(e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,r))}function T(e,t,n,r,a){let o=i===void 0?1:i.devicePixelRatio||1,s=Math.sqrt(r/Math.max(1,e*t));return Math.max(Math.min(a,o),Math.min(o,n,s))}async function E(e,t=!1,n=2048){if(typeof createImageBitmap==`function`&&typeof fetch==`function`){let r=null;try{let n=await fetch(e,{mode:`cors`,credentials:`omit`});if(!n.ok)throw Error(`Image ${n.status}`);let i=await n.blob();r=await createImageBitmap(i,{premultiplyAlpha:`none`,colorSpaceConversion:t?`none`:`default`})}catch{}if(r){let e=n/Math.max(r.width,r.height);if(e>=1)return r;try{let n=await createImageBitmap(r,{resizeWidth:Math.round(r.width*e),resizeHeight:Math.round(r.height*e),resizeQuality:`high`,premultiplyAlpha:`none`,colorSpaceConversion:t?`none`:`default`});return r.close(),n}catch{return r}}}return ee(e)}function ee(e){return new Promise((t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`Image failed: `+e)),r.src=e})}function te(e,t,n=!1,r=0){let i=e.createTexture();if(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,n?e.NONE:e.BROWSER_DEFAULT_WEBGL),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,t),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r>1){let t=e.getExtension(`EXT_texture_filter_anisotropic`);t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}return t instanceof HTMLImageElement||t.close(),i}function ne(e,t,n=!0){let r=!1,a=!1,o=null,s=0,c=0,l=()=>{let e=r&&!a&&!document.hidden;e!==o&&(o=e,t(e))},u=()=>{s=0,c=performance.now();let t=r&&re(e);t!==a&&(a=t,l())},d=()=>{!n||s||!r||(s=i.setTimeout(u,Math.max(0,200-(performance.now()-c))))},f=new IntersectionObserver(e=>{r=e[e.length-1].isIntersecting,r||(a=!1),l(),d()});f.observe(e),i.addEventListener(`scroll`,d,{passive:!0}),i.addEventListener(`resize`,d),document.addEventListener(`visibilitychange`,l);let p=n?i.setInterval(d,1500):0;return()=>{f.disconnect(),i.removeEventListener(`scroll`,d),i.removeEventListener(`resize`,d),document.removeEventListener(`visibilitychange`,l),i.clearTimeout(s),i.clearInterval(p)}}function re(e){if(typeof document.elementsFromPoint!=`function`)return!1;let t=e.getBoundingClientRect(),n=Math.max(0,t.left),r=Math.min(i.innerWidth,t.right),a=Math.max(0,t.top),o=Math.min(i.innerHeight,t.bottom);if(r-n<4||o-a<4)return!1;for(let t of F)for(let i of F)if(!ie(document.elementsFromPoint(n+(r-n)*i,a+(o-a)*t),e))return!1;return!0}function ie(e,t){for(let n of e){if(n===t||t.contains(n))return!1;if(!n.contains(t)&&ae(n))return!0}return!1}function ae(e){let t=getComputedStyle(e);if(t.visibility===`hidden`||oe(t.backgroundColor)<.99)return!1;for(let n=e;n&&n!==document.documentElement;n=n.parentElement){let r=n===e?t:getComputedStyle(n);if(parseFloat(r.opacity)<.99||r.mixBlendMode!==`normal`)return!1}return!0}function oe(e){if(!e||e===`transparent`)return 0;let t=e.slice(e.indexOf(`(`)+1,e.lastIndexOf(`)`)),n=t.indexOf(`/`),r=n>=0?t.slice(n+1):t.split(`,`)[3];if(r===void 0)return 1;let i=parseFloat(r);return isFinite(i)?r.trim().endsWith(`%`)?i/100:i:1}function se(e,t,n){let r=Math.floor((t+e.width/2)/e.width*e.gw),i=Math.floor((n+e.height/2)/e.height*e.gh);return r<0||i<0||r>=e.gw||i>=e.gh?0:e.data[i*e.gw+r]}function ce(e,t=e.fontSize){let n=e.fontFamily||`sans-serif`;return`${e.fontStyle||`normal`} ${e.fontWeight||400} ${t}px ${n}`}function le(e){if(typeof document>`u`||!document.fonts)return null;let t=e=>e.trim().replace(/^["']|["']$/g,``),n=t(e.fontFamily.split(`,`)[0]??``),r=!1,i=!1;return document.fonts.forEach(e=>{t(e.family)===n&&(r=!0,e.status===`loaded`&&(i=!0))}),r?i:null}async function ue(e){if(!(typeof document>`u`||!document.fonts))try{await document.fonts.load(ce(e,64),e.text||`A`)}catch{}}function de(e,t){return t.map(t=>{let n=e.measureText(t||` `);return{text:t,left:n.actualBoundingBoxLeft,right:n.actualBoundingBoxRight,ascent:n.actualBoundingBoxAscent,descent:n.actualBoundingBoxDescent}})}function D(e,t,n){e.font=ce(t,n);let r=e;`letterSpacing`in e&&(r.letterSpacing=`${t.letterSpacing*n}px`),e.textAlign=`left`,e.textBaseline=`alphabetic`}function fe(e,t){let n=document.createElement(`canvas`).getContext(`2d`);D(n,e,100);let r=de(n,(e.text||` `).split(`
`)),i=Math.max(1,...r.map(e=>e.left+e.right));return Math.max(8,t/i*100)}function pe(e,t){if(!e.text.trim())return null;let n=e.fontSize,r=document.createElement(`canvas`).getContext(`2d`);D(r,e,n);let i=de(r,e.text.split(`
`)),a=e.lineHeight*n,o=Math.max(...i.map(e=>e.ascent)),s=Math.max(...i.map(e=>e.descent)),c=Math.max(1,...i.map(e=>e.left+e.right)),l=Math.max(1,(i.length-1)*a+o+s),u=Math.ceil(n*.08+4),d=c+u*2,f=l+u*2,p=4096,m=Math.min(t,p/d,p/f),h=document.createElement(`canvas`);h.width=Math.ceil(d*m),h.height=Math.ceil(f*m);let g=h.getContext(`2d`);return g.scale(m,m),D(g,e,n),g.fillStyle=`#fff`,i.forEach((e,t)=>{let n=e.left+e.right,r=u+(c-n)/2+e.left,i=u+o+t*a;g.fillText(e.text,r,i)}),{canvas:h,width:d,height:f,inkWidth:c,inkHeight:l,...me(h,d,f,u,c,l)}}function me(e,t,n,r,i,a){let o=Math.max(2,Math.min(4,i/300)),s=Math.max(8,Math.round(t/o)),c=Math.max(4,Math.round(n/o)),l=document.createElement(`canvas`);l.width=s,l.height=c;let u=l.getContext(`2d`,{willReadFrequently:!0});u.drawImage(e,0,0,s,c);let d=u.getImageData(0,0,s,c).data,f=(e,t)=>e<0||t<0||e>=s||t>=c?0:d[(t*s+e)*4+3]/255,p=t/2,m=n/2,h=e=>(e+.5)/s*t-p,g=e=>(e+.5)/c*n-m,_=[],v=[],y=[],b=new Uint8Array(s*c);for(let e=0;e<c;e++)for(let t=0;t<s;t++){if(f(t,e)<.5)continue;b[e*s+t]=1;let r=f(t,e-1)<.5,i=f(t,e+1)<.5;(r||i||f(t-1,e)<.5||f(t+1,e)<.5)&&_.push(h(t),g(e)),r&&v.push(h(t),g(e)),i&&y.push(h(t),g(e)+.5*n/c)}let x=new Float32Array(I),S=r,C=Math.floor(r/n*c),w=Math.ceil((r+a)/n*c),T=0;for(let e=0;e<I;e++){let n=S+(e+.5)/I*i,r=Math.min(s-1,Math.floor(n/t*s)),a=0;for(let e=C;e<w;e++)a+=+(f(r,e)>.5);x[e]=a,T=Math.max(T,a)}if(T>0)for(let e=0;e<I;e++)x[e]/=T;return{profile:x,edgePoints:new Float32Array(_),topPoints:new Float32Array(v),downPoints:new Float32Array(y),mask:{data:b,gw:s,gh:c,width:t,height:n}}}async function he(e){let t=e.trim(),n=t;if(!t.startsWith(`<`))try{n=await(await fetch(t)).text()}catch{return ge(t)}let r=new DOMParser().parseFromString(n,`image/svg+xml`).documentElement;if(!r||r.nodeName.toLowerCase()!==`svg`)throw Error(`Not an SVG`);let i=e=>e&&!e.trim().endsWith(`%`)?parseFloat(e):NaN,a=(r.getAttribute(`viewBox`)??``).split(/[\s,]+/).map(Number).filter(e=>isFinite(e)),o=i(r.getAttribute(`width`)),s=i(r.getAttribute(`height`));(!(o>0)||!(s>0))&&(a.length===4&&a[2]>0&&a[3]>0?(o=a[2],s=a[3]):(o=300,s=150)),a.length!==4&&r.setAttribute(`viewBox`,`0 0 ${o} ${s}`),r.setAttribute(`width`,String(o)),r.setAttribute(`height`,String(s)),r.getAttribute(`xmlns`)||r.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`);let c=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(new XMLSerializer().serializeToString(r)),l=new Image;return l.decoding=`async`,l.src=c,await l.decode(),{image:l,aspect:o/s}}async function ge(e){let t=new Image;return t.crossOrigin=`anonymous`,t.decoding=`async`,t.src=e,await t.decode(),{image:t,aspect:t.naturalWidth>0&&t.naturalHeight>0?t.naturalWidth/t.naturalHeight:2}}function _e(e,t,n,r){let i=Math.max(8,t),a=i/e.aspect;a>n&&(a=Math.max(8,n),i=a*e.aspect);let o=4096,s=Math.min(r,o/i,o/a),c=document.createElement(`canvas`);c.width=Math.ceil(i*s),c.height=Math.ceil(a*s),c.getContext(`2d`).drawImage(e.image,0,0,c.width,c.height);let l=Math.max(16,Math.min(320,Math.round(i/2))),u=Math.max(16,Math.round(l*c.height/c.width)),d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`,{willReadFrequently:!0});f.drawImage(c,0,0,l,u);let p=f.getImageData(0,0,l,u).data,m=l,h=u,g=-1,_=-1;for(let e=0;e<u;e++)for(let t=0;t<l;t++)p[(e*l+t)*4+3]<10||(m=Math.min(m,t),h=Math.min(h,e),g=Math.max(g,t),_=Math.max(_,e));if(g<0)return null;let v=i/l,y=Math.max(0,(m-1)*v),b=Math.max(0,(h-1)*v),x=Math.min(i,(g+2)*v)-y,S=Math.min(a,(_+2)*v)-b,C=Math.ceil(Math.max(x,S)*.04+4),w=x+C*2,T=S+C*2,E=document.createElement(`canvas`);return E.width=Math.ceil(w*s),E.height=Math.ceil(T*s),E.getContext(`2d`).drawImage(c,y*s,b*s,x*s,S*s,C*s,C*s,x*s,S*s),{canvas:E,width:w,height:T,inkWidth:x,inkHeight:S,...me(E,w,T,C,x,S)}}function ve(e,t){let n=e.downPoints,r=n.length/2;if(!r)return[];let i=e.mask.width/e.mask.gw*1.6,a=new Int32Array(r);for(let e=0;e<r;e++)a[e]=e;let o=e=>a[e]===e?e:a[e]=o(a[e]),s=new Map,c=(e,t)=>`${Math.floor(e/i)},${Math.floor(t/i)}`;for(let e=0;e<r;e++){let t=c(n[e*2],n[e*2+1]),r=s.get(t);r?r.push(e):s.set(t,[e])}for(let e=0;e<r;e++){let t=Math.floor(n[e*2]/i),r=Math.floor(n[e*2+1]/i);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u of s.get(`${t+c},${r+l}`)??[]){if(u<=e)continue;let t=n[e*2]-n[u*2],r=n[e*2+1]-n[u*2+1];t*t+r*r<=i*i&&(a[o(e)]=o(u))}}let l=new Map;for(let e=0;e<r;e++){let t=o(e),n=l.get(t);n?n.push(e):l.set(t,[e])}let u=[],d=(e,t)=>u.push({lx:n[e*2],ly:n[e*2+1],rate:t*(.4+H()*1.2),fill:0,detachAt:2+H()*3.2,freq:.15+H()*.9,phase:H()*6.283,stream:0,satellite:0});for(let e of l.values()){let r=e[0],i=1/0,a=-1/0;for(let t of e)n[t*2+1]>n[r*2+1]&&(r=t),i=Math.min(i,n[t*2]),a=Math.max(a,n[t*2]);d(r,1);let o=a-i,s=i+(20+H()*30)*t;for(;s<a-15*t&&o>45*t;){let i=e[0];for(let t of e)Math.abs(n[t*2]-s)<Math.abs(n[i*2]-s)&&(i=t);Math.abs(n[i*2]-n[r*2])>10*t&&d(i,.55),s+=(35+H()*55)*t}}return u.sort((e,t)=>t.rate-e.rate),u.slice(0,64)}function ye(e){let t=new TextDecoder().decode(new Uint8Array(e,0,4));if(t!==`FSH1`&&t!==`FSH2`)throw Error(`Not a fish model`);let n=t===`FSH2`,r=new DataView(e),i=r.getUint32(4,!0),a=r.getUint32(8,!0),o=r.getUint32(12,!0),s=r.getUint32(16,!0),c=r.getFloat32(24,!0),l=[r.getFloat32(28,!0),r.getFloat32(32,!0),r.getFloat32(36,!0)],u=e=>e+(4-e%4)%4,d=40,f,p;if(n){let t=[r.getFloat32(40,!0),r.getFloat32(44,!0),r.getFloat32(48,!0)],n=[r.getFloat32(52,!0),r.getFloat32(56,!0),r.getFloat32(60,!0)];d=64;let a=new Uint16Array(e,d,i*3);d=u(d+i*6),f=new Float32Array(i*3);for(let e=0;e<i*3;e++)f[e]=t[e%3]+a[e]/65535*n[e%3];let o=new Int8Array(e,d,i*2);d=u(d+i*2),p=be(o,i)}else f=new Float32Array(e,d,i*3),d+=i*12,p=new Int8Array(e,d,i*4),d+=i*4;let m=new Uint16Array(e,d,i*2);d+=i*4;let h=new Uint8Array(e,d,i*4);d+=i*4;let g=new Uint8Array(e,d,i*4);d+=i*4,d=u(d);let _=i>65535,v=_?new Uint32Array(e,d,a):new Uint16Array(e,d,a);d=u(d+a*(_?4:2));let y=s*o*12,b;if(n){let t=new Uint16Array(e,d,y);b=new Float32Array(y);for(let e=0;e<y;e++)b[e]=xe(t[e]);d=u(d+y*2)}else b=new Float32Array(e,d,y),d+=y*4;let x=[];if(d+8<=e.byteLength&&new TextDecoder().decode(new Uint8Array(e,d,4))===`FINS`){let e=r.getUint32(d+4,!0);d+=8;for(let t=0;t<e;t++){let e=r.getUint32(d,!0);d+=4;let t=[];for(let n=0;n<e;n++,d+=4)t.push(r.getUint32(d,!0));let n=[r.getFloat32(d,!0),r.getFloat32(d+4,!0),r.getFloat32(d+8,!0)];x.push({bones:t,pivot:n,sign:r.getFloat32(d+12,!0)}),d+=16}}return{vertexCount:i,indexCount:a,boneCount:o,frameCount:s,fps:c,dims:l,positions:f,normals:p,uvs:m,joints:h,weights:g,indices:v,matrices:b,fins:x}}function be(e,t){let n=new Int8Array(t*4);for(let r=0;r<t;r++){let t=e[r*2]/127,i=e[r*2+1]/127,a=1-Math.abs(t)-Math.abs(i);if(a<0){let e=t;t=(1-Math.abs(i))*(e>=0?1:-1),i=(1-Math.abs(e))*(i>=0?1:-1)}let o=Math.hypot(t,i,a)||1;n[r*4]=Math.round(t/o*127),n[r*4+1]=Math.round(i/o*127),n[r*4+2]=Math.round(a/o*127)}return n}function xe(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}async function Se(e){let t=await fetch(e);if(!t.ok)throw Error(`Fish model ${t.status}`);return ye(await t.arrayBuffer())}function Ce(e,t,n,r,i){let a=Math.hypot(r[0],r[1],r[2])||1,o=r[0]/a,s=r[1]/a,c=r[2]/a,l=Math.cos(i),u=Math.sin(i),d=1-l,f=d*o*o+l,p=d*o*s-u*c,m=d*o*c+u*s,h=d*o*s+u*c,g=d*s*s+l,_=d*s*c-u*o,v=d*o*c-u*s,y=d*s*c+u*o,b=d*c*c+l;for(let r of t){let t=r*12;for(let r=0;r<4;r++){let i=r===3,a=e[t+r]-(i?n[0]:0),o=e[t+4+r]-(i?n[1]:0),s=e[t+8+r]-(i?n[2]:0);e[t+r]=f*a+p*o+m*s+(i?n[0]:0),e[t+4+r]=h*a+g*o+_*s+(i?n[1]:0),e[t+8+r]=v*a+y*o+b*s+(i?n[2]:0)}}}function O(e){return e*e*(3-2*e)}function we(e,t,n){return n||!t.fade?{}:{opacity:+!!e,transition:`opacity ${t.duration}s cubic-bezier(0.22, 1, 0.36, 1)`}}function Te(){return{position:`absolute`,left:`50%`,top:`50%`,width:120,height:2,marginLeft:-60,marginTop:-1,borderRadius:2,overflow:`hidden`,pointerEvents:`none`,animation:`wp-preloader-in 0.3s ease ${rt}s both`}}function Ee(e,t){return{position:`absolute`,inset:0,opacity:+!e,transition:`opacity ${Math.min(.4,t.duration)}s ease`}}function De(e){return{position:`absolute`,inset:0,background:e.color,opacity:.2}}function Oe(e,t){return t===null?{position:`absolute`,top:0,bottom:0,left:0,width:`40%`,background:e.color,animation:`wp-preloader-sweep 1.1s cubic-bezier(0.45, 0, 0.55, 1) infinite`}:{position:`absolute`,top:0,bottom:0,left:0,width:`${Math.round(Math.max(0,Math.min(1,t))*100)}%`,background:e.color,transition:`width 0.3s ease`}}function ke(e,t,n,r){if(e==null||e===``)return n;if(typeof e==`number`)return r===`em`?e:e/t;let i=parseFloat(e);return isFinite(i)?e.endsWith(`px`)?i/t:e.endsWith(`%`)?i/100:i:n}function Ae(e){let t=e.font??{},n=typeof t.fontSize==`number`?t.fontSize:parseFloat(t.fontSize??``)||$.fontSize,r={x:50,start:42,rest:55,...e.placement},i={background:$.background,tint:$.waterTint,tintStrength:$.tintStrength*100,start:$.waterStart*100,end:$.waterEnd*100,surfaceLine:$.surfaceLine,swell:$.swell,swellLength:$.swellLength,swellSpeed:$.swellSpeed,caustics:$.caustics,refraction:$.refraction,highlights:$.highlights,...e.water},a={amount:$.chromaAmount,underwater:$.chromaWater,splash:$.chromaSplash,drops:$.chromaDrops,bubbles:$.chromaBubbles,waterline:$.chromaWaterline,lens:$.chromaLens,spectral:$.chromaSpectral,...e.chromatic},o={start:$.startOn,trigger:$.triggerOffset,distance:$.scrollDistance,back:$.scrollBack,delay:$.startDelay,dive:$.startDive*100,...e.scroll},s={gravity:$.gravity,tumble:$.tumble,sinkSpeed:$.sinkSpeed,splash:$.splash,waves:$.waves,waveDamping:$.waveDamping,...e.physics},c={amount:$.bubbles,residualTime:$.residualTime,...e.bubbles},l={drips:$.wetDrips,dripTime:$.wetDripTime,beads:$.wetBeads,sheen:$.wetSheen,...e.wet},u={enabled:$.glassDrops,amount:$.glassAmount,dryTime:$.dryTime,...e.glass},d={mode:$.cursorMode,strength:$.cursorStrength,radius:$.cursorRadius,...e.cursor},f={enabled:$.fish,size:$.fishSize*100,speed:$.fishSpeed,delay:$.fishDelay,offset:$.fishOffsetY*100,direction:$.fishDirection,repeat:$.fishRepeat,layer:$.fishLayer,wake:$.fishWake,bubbles:$.fishBubbles,...e.fish},p=e.fish?.reaction??(e.fish?.shy===!1?`ignore`:$.fishReaction);return{shape:e.content??$.shape,svgSource:e.svgCode?.trim()||e.svgFile||``,svgColors:e.svgColors??$.svgColors,text:e.text??$.text,fontFamily:t.fontFamily||$.fontFamily,fontWeight:Number(t.fontWeight)||$.fontWeight,fontStyle:t.fontStyle||`normal`,fontSize:n,fitWidth:(e.fitWidth??$.fitWidth*100)/100,letterSpacing:ke(t.letterSpacing,n,$.letterSpacing,`em`),lineHeight:ke(t.lineHeight,n,$.lineHeight,`em`),textColor:e.textColor??$.textColor,textX:r.x/100,textStartY:r.start/100,textRestY:r.rest/100,background:i.background,waterTint:i.tint,tintStrength:i.tintStrength/100,waterStart:i.start/100,waterEnd:i.end/100,surfaceLine:i.surfaceLine,swell:i.swell,swellLength:i.swellLength,swellSpeed:i.swellSpeed,caustics:i.caustics,refraction:i.refraction,highlights:i.highlights,chromaAmount:a.amount,chromaWater:a.underwater,chromaSplash:a.splash,chromaDrops:a.drops,chromaBubbles:a.bubbles,chromaWaterline:a.waterline,chromaLens:a.lens,chromaSpectral:a.spectral,startOn:o.start,triggerOffset:o.trigger,scrollDistance:o.distance,scrollBack:o.back,startDelay:o.delay,startDive:o.dive/100,gravity:s.gravity,tumble:s.tumble,sinkSpeed:s.sinkSpeed,splash:s.splash,waves:s.waves,waveDamping:s.waveDamping,bubbles:c.amount,residualTime:c.residualTime,wetDrips:l.drips,wetDripTime:l.dripTime,wetBeads:l.beads,wetSheen:l.sheen,glassDrops:u.enabled,glassAmount:u.amount,dryTime:u.dryTime,cursorMode:d.mode,cursorStrength:d.strength,cursorRadius:d.radius,fish:f.enabled,fishModel:e.fishModel||Q.model,fishColor:e.fishTexture||Q.color,fishNormal:e.fishNormal||(e.fishModel?``:Q.normal),fishSize:f.size/100,fishSpeed:f.speed,fishDelay:f.delay,fishOffsetY:f.offset/100,fishDirection:f.direction,fishRepeat:f.repeat,fishLayer:f.layer,fishReaction:p,fishWake:f.wake,fishBubbles:f.bubbles,quality:e.quality??$.quality}}function je(e){let t=o(null),n=o(null),l=o(null),u=m(),[f,p]=a(!1),[h,g]=a(!1),[_,v]=a(!1),y={...Z,...e.preloader},b=Ae(e),x=JSON.stringify(b),S=+(e.preview===`underwater`);d(()=>{let a=n.current,o=t.current;if(!a||!o||i===void 0)return;let s;try{s=new nt(a,b)}catch{p(!0);return}l.current=s,e.onEngine?.(s);let c=()=>r(()=>g(!0));s.onReady=c;let d=i.setTimeout(c,Math.max(.5,y.maxWait)*1e3),f=o.getBoundingClientRect();s.resize(f.width,f.height),s.setScroll(i.scrollY);let m=new ResizeObserver(e=>{let t=e[0]?.contentRect;t&&s.resize(t.width,t.height)});if(m.observe(o),u)return s.setStatic(S),()=>{i.clearTimeout(d),m.disconnect(),s.destroy(),l.current=null};let h=()=>s.setScroll(i.scrollY),_=e=>{let t=o.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;n<0||r<0||n>t.width||r>t.height?s.pointerLeave():s.pointerMove(n,r)},v=()=>s.pointerLeave(),x=ne(o,e=>s.setVisible(e));return i.addEventListener(`scroll`,h,{passive:!0}),i.addEventListener(`pointermove`,_,{passive:!0}),document.addEventListener(`pointerleave`,v),s.start(),()=>{i.clearTimeout(d),m.disconnect(),x(),i.removeEventListener(`scroll`,h),i.removeEventListener(`pointermove`,_),document.removeEventListener(`pointerleave`,v),s.destroy(),l.current=null,e.onEngine?.(null)}},[u]),d(()=>{l.current?.setOptions(b)},[x]),d(()=>{u&&l.current?.setStatic(S)},[u,S]),d(()=>{if(!h)return;let e=i.setTimeout(()=>v(!0),600);return()=>i.clearTimeout(e)},[h]);let C=h||f,w=!u&&!f&&y.indicator===`bar`&&!_,T=e.font??{};return s(`div`,{ref:t,style:{...e.style,position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,background:b.background},children:[c(`h1`,{style:at,children:b.text}),f&&b.shape===`svg`&&b.svgSource?c(`img`,{alt:``,"aria-hidden":!0,src:b.svgSource.startsWith(`<`)?`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(b.svgSource):b.svgSource,style:{position:`absolute`,left:`50%`,top:`${(b.textStartY??$.textStartY)*100}%`,transform:`translate(-50%, -50%)`,width:`${(b.fitWidth||.5)*100}%`,maxHeight:`45%`,objectFit:`contain`}}):f?c(`div`,{"aria-hidden":!0,style:{position:`absolute`,inset:0,display:`flex`,alignItems:`center`,justifyContent:`center`,color:b.textColor,fontFamily:T.fontFamily,fontWeight:T.fontWeight,fontStyle:T.fontStyle,fontSize:T.fontSize,letterSpacing:T.letterSpacing,whiteSpace:`pre`},children:b.text}):c(`canvas`,{ref:n,"aria-hidden":!0,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`,...we(C,y,u)}}),w&&s(`div`,{"aria-hidden":!0,style:Te(),children:[c(`style`,{children:it}),s(`div`,{style:Ee(C,y),children:[c(`div`,{style:De(y)}),c(`div`,{style:Oe(y,null)})]})]})]})}var k,A,j,M,N,P,F,I,Me,L,R,Ne,z,B,V,H,Pe,U,Fe,W,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,G,K,q,J,Y,et,X,tt,nt,Z,rt,it,Q,$,at,ot=e((()=>{t(),l(),u(),p(),k={shape:`text`,svgSource:``,svgColors:`original`,text:`WATERPROOF`,fontFamily:`Inter, system-ui, sans-serif`,fontWeight:800,fontStyle:`normal`,fontSize:140,fitWidth:.8,letterSpacing:-.03,lineHeight:1,textColor:`#0B0B0C`,textX:.5,textStartY:.42,textRestY:.55,background:`#FFFFFF`,waterTint:`#3FA7D6`,tintStrength:.35,waterStart:.8,waterEnd:.1,surfaceLine:1,swell:6,swellLength:360,swellSpeed:1,startOn:`scroll`,triggerOffset:20,scrollDistance:900,scrollBack:`rise`,startDelay:.8,startDive:0,gravity:2600,tumble:.35,sinkSpeed:1,splash:1,waves:1,waveDamping:1,bubbles:1,residualTime:8,wetDrips:1,wetDripTime:7,wetBeads:1,wetSheen:.6,glassDrops:!0,glassAmount:.5,dryTime:12,cursorMode:`flow`,cursorStrength:1,cursorRadius:90,refraction:1,caustics:.5,highlights:.8,chromaAmount:1,chromaWater:1,chromaSplash:1,chromaDrops:1,chromaBubbles:1,chromaWaterline:.6,chromaLens:.3,chromaSpectral:!0,fish:!0,fishModel:``,fishColor:``,fishNormal:``,fishSize:.2,fishSpeed:1,fishDelay:1.2,fishOffsetY:.17,fishDirection:`random`,fishRepeat:10,fishLayer:`random`,fishReaction:`flee`,fishWake:1,fishBubbles:1,quality:`auto`},A={high:{dprCap:2,maxPixels:46e5,minDpr:1,splashScale:.75,maxSplash:6e3,maxBubbles:1e3,maxDrops:1600,flowRes:160,rippleRes:320,pressureIters:20,columnPx:4,chromaTaps:7},medium:{dprCap:1.5,maxPixels:26e5,minDpr:.85,splashScale:.5,maxSplash:3500,maxBubbles:600,maxDrops:900,flowRes:112,rippleRes:224,pressureIters:14,columnPx:5,chromaTaps:5},low:{dprCap:1,maxPixels:13e5,minDpr:.75,splashScale:.5,maxSplash:1500,maxBubbles:260,maxDrops:300,flowRes:0,rippleRes:128,pressureIters:0,columnPx:7,chromaTaps:3}},j=null,M=class{use(){return this.gl.useProgram(this.program),this}f1(e,t){let n=this.uniforms[e];return n&&this.gl.uniform1f(n,t),this}f2(e,t,n){let r=this.uniforms[e];return r&&this.gl.uniform2f(r,t,n),this}f3(e,t){let n=this.uniforms[e];return n&&this.gl.uniform3f(n,t[0],t[1],t[2]),this}f4(e,t,n,r,i){let a=this.uniforms[e];return a&&this.gl.uniform4f(a,t,n,r,i),this}i1(e,t){let n=this.uniforms[e];return n&&this.gl.uniform1i(n,t),this}tex(e,t,n){let r=this.gl;r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,n);let i=this.uniforms[e];return i&&r.uniform1i(i,t),this}dispose(){this.gl.deleteProgram(this.program)}constructor(e,t,n){g(this,`gl`,void 0),g(this,`program`,void 0),g(this,`uniforms`,void 0),this.gl=e,this.uniforms={};let r=b(e,e.VERTEX_SHADER,t),i=b(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(`Program link failed: `+e.getProgramInfoLog(a));e.deleteShader(r),e.deleteShader(i),this.program=a;let o=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let t=0;t<o;t++){let n=e.getActiveUniform(a,t);if(!n)continue;let r=n.name.replace(/\[0\]$/,``),i=e.getUniformLocation(a,n.name);i&&(this.uniforms[r]=i)}}},N=class{swap(){let e=this.read;this.read=this.write,this.write=e}dispose(e){C(e,this.read),C(e,this.write)}constructor(e,t,n,r,i){g(this,`read`,void 0),g(this,`write`,void 0),this.read=S(e,t,n,r,i),this.write=S(e,t,n,r,i)}},P=class{upload(){let e=this.gl;this.count!==0&&(e.bindBuffer(e.ARRAY_BUFFER,this.instances),e.bufferSubData(e.ARRAY_BUFFER,0,this.data,0,this.count*8))}draw(){if(this.count===0)return;let e=this.gl;e.bindVertexArray(this.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.count),e.bindVertexArray(null)}dispose(){let e=this.gl;e.deleteBuffer(this.quad),e.deleteBuffer(this.instances),e.deleteVertexArray(this.vao)}constructor(e,t){g(this,`gl`,void 0),g(this,`capacity`,void 0),g(this,`vao`,void 0),g(this,`quad`,void 0),g(this,`instances`,void 0),g(this,`data`,void 0),g(this,`count`,void 0),this.gl=e,this.capacity=t,this.count=0,this.data=new Float32Array(t*8),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao),this.quad=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quad),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),this.instances=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.instances),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,32,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,32,16),e.vertexAttribDivisor(2,1),e.bindVertexArray(null)}},F=[.08,.5,.92],I=160,Me=class{resize(e,t){let n=Math.max(32,Math.min(640,Math.round(e/t)));if(n===this.n&&e===this.width)return;let r=new Float32Array(n),i=new Float32Array(n);if(this.n>2)for(let e=0;e<n;e++){let t=e/(n-1)*(this.n-1),a=Math.min(this.n-2,Math.floor(t)),o=t-a;r[e]=this.h[a]*(1-o)+this.h[a+1]*o,i[e]=this.v[a]*(1-o)+this.v[a+1]*o}this.n=n,this.width=e,this.dx=e/(n-1),this.h=r,this.v=i,this.total=new Float32Array(n),this.swellCol=new Float32Array(n),this.swellStamp[0]=NaN}reset(){this.h.fill(0),this.v.fill(0)}column(e){return Math.max(0,Math.min(this.n-1,Math.round(e/this.dx)))}swell(e){let t=this.swellAmp;if(t<=0)return 0;let n=Math.max(20,this.swellLength),r=70*this.swellSpeed,i=this.time,a=this.phases,o=Math.PI*2/n,s=o/.47,c=o/2.3;return t*(.55*Math.sin(o*(e-r*i)+a[0])+.3*Math.sin(s*(e+r*Math.sqrt(.47)*i)+a[1])+.2*Math.sin(c*(e-r*Math.sqrt(2.3)*i)+a[2]))}swellAtColumn(e){return this.refreshSwell(),this.swellCol[e]}refreshSwell(){let e=this.swellStamp;if(e[0]===this.time&&e[1]===this.swellAmp&&e[2]===this.swellLength&&e[3]===this.swellSpeed)return;e[0]=this.time,e[1]=this.swellAmp,e[2]=this.swellLength,e[3]=this.swellSpeed;let t=this.swellCol;if(this.swellAmp<=0){t.fill(0);return}for(let e=0;e<this.n;e++)t[e]=this.swell(e*this.dx)}heightAt(e){let t=Math.max(0,Math.min(this.n-1.001,e/this.dx)),n=Math.floor(t),r=t-n;this.refreshSwell();let i=this.swellCol;return(this.h[n]+i[n])*(1-r)+(this.h[n+1]+i[n+1])*r}updateTotal(){this.refreshSwell();for(let e=0;e<this.n;e++)this.total[e]=this.h[e]+this.swellCol[e];return this.total}worldY(e){return this.restY-this.heightAt(e)}slopeAt(e){return(this.heightAt(e+this.dx)-this.heightAt(e-this.dx))/(2*this.dx)}impulse(e,t,n){let r=Math.max(t,this.dx),i=Math.max(0,Math.floor((e-r*2)/this.dx)),a=Math.min(this.n-1,Math.ceil((e+r*2)/this.dx));for(let t=i;t<=a;t++){let i=(t*this.dx-e)/r;this.v[t]+=n*Math.exp(-i*i)}}step(e){this.time+=e,this.accumulator=Math.min(this.accumulator+e,.05);let t=this.h,n=this.v,r=this.n,i=0,a=0;for(let e=0;e<r;e++)i+=n[e],a+=t[e];i/=r,a=a/r*Math.min(1,e*2);for(let e=0;e<r;e++)n[e]-=i,t[e]-=a;let o=this.substep,s=Math.min(this.speed,.9*this.dx/o),c=s*s/(this.dx*this.dx),l=this.viscosity/(o*4),u=this.maxAmplitude;for(;this.accumulator>=o;){this.accumulator-=o;for(let e=0;e<r;e++){let i=e>0?t[e-1]:t[1],a=e<r-1?t[e+1]:t[r-2],s=e>0?n[e-1]:n[1],u=e<r-1?n[e+1]:n[r-2],d=c*(i+a-2*t[e])-this.damping*n[e]+l*(s+u-2*n[e]);n[e]+=d*o}for(let e=0;e<r;e++){let r=t[e]+n[e]*o;r>u?r=u:r<-u&&(r=-u),t[e]=r}}}energy(){let e=0;for(let t=0;t<this.n;t++)e+=Math.abs(this.h[t])+Math.abs(this.v[t])*.02;return e/this.n}constructor(){g(this,`n`,2),g(this,`dx`,1),g(this,`width`,1),g(this,`h`,new Float32Array(2)),g(this,`v`,new Float32Array(2)),g(this,`total`,new Float32Array(2)),g(this,`swellAmp`,0),g(this,`swellLength`,360),g(this,`swellSpeed`,1),g(this,`time`,0),g(this,`phases`,[Math.random()*6.28,Math.random()*6.28,Math.random()*6.28]),g(this,`restY`,0),g(this,`speed`,420),g(this,`damping`,.5),g(this,`viscosity`,.35),g(this,`maxAmplitude`,300),g(this,`accumulator`,0),g(this,`substep`,1/240),g(this,`swellCol`,new Float32Array(2)),g(this,`swellStamp`,[NaN,NaN,NaN,NaN])}},L=16,R=4,Ne=class{setSize(e,t){this.hw=Math.max(1,e/2),this.hh=Math.max(1,t/2);let n=0;for(let r=0;r<R;r++)for(let i=0;i<L;i++)this.sx[n]=((i+.5)/L-.5)*e,this.sy[n]=((r+.5)/R-.5)*t,n++}placeAtHero(){this.x=this.heroX,this.y=this.heroY,this.a=0,this.vx=this.vy=this.w=0,this.phase=`hero`,this.settle=0,this.underTime=0}placeAtRest(){this.x=this.restX,this.y=this.restY,this.a=0,this.vx=this.vy=this.w=0,this.phase=`falling`,this.settle=1,this.underTime=10}drop(e){this.phase!==`falling`&&(this.phase=`falling`,this.settle=0,this.underTime=0,this.w+=(Math.random()-.5)*e*2.4,this.vx+=(Math.random()-.5)*e*60)}lift(){this.phase!==`hero`&&(this.phase=`rising`,this.settle=0)}toWorld(e,t){let n=Math.cos(this.a),r=Math.sin(this.a);return[this.x+n*e-r*t,this.y+r*e+n*t]}extentAt(e){let t=Math.cos(this.a),n=Math.sin(this.a),r=e-this.x,i=-1/0,a=1/0,o=(e,t,n)=>{if(Math.abs(e)<1e-6){Math.abs(t)>n&&(i=1/0,a=-1/0);return}let r=(-n-t)/e,o=(n-t)/e;i=Math.max(i,Math.min(r,o)),a=Math.min(a,Math.max(r,o))};return o(n,t*r,this.hw),o(t,-n*r,this.hh),i>a?null:[this.y+i,this.y+a]}localX(e,t){let n=Math.cos(this.a),r=Math.sin(this.a);return n*(e-this.x)+r*(t-this.y)}halfWidthX(){let e=Math.abs(Math.cos(this.a)),t=Math.abs(Math.sin(this.a));return e*this.hw+t*this.hh}top(){let e=Math.abs(Math.cos(this.a)),t=Math.abs(Math.sin(this.a));return this.y-(t*this.hw+e*this.hh)}bottom(){let e=Math.abs(Math.cos(this.a)),t=Math.abs(Math.sin(this.a));return this.y+(t*this.hw+e*this.hh)}step(e,t,n,r,i){let a=e/4;for(let e=0;e<4;e++)this.substep(a,t,n,r,i);this.submerged>.98?this.wetness=1.6:this.wetness=Math.max(0,this.wetness-e)}substep(e,t,n,r,i){let a=(4*this.hw*this.hw+4*this.hh*this.hh)/12,o=Math.cos(this.a),s=Math.sin(this.a),c=this.sx.length,l=1/c,u=2*this.hh/R,d=0,f=0,p=0,m=0,h=0;for(let e=0;e<c;e++){let t=o*this.sx[e]-s*this.sy[e],r=s*this.sx[e]+o*this.sy[e],a=this.x+t,c=this.y+r-i.worldY(a);if(c<=-u*.5)continue;let g=Math.min(1,(c+u*.5)/u);h+=g*l;let _=this.vx-this.w*r,v=this.vy+this.w*t,y=(2.6+.012*Math.hypot(_,v))*l*g,b=-y*_,x=-y*v,S=-n*.9*l*g;d+=b,f+=x,p+=S,m+=t*(x+S)-r*b}this.submerged=h;let g=f,_=0,v=0,y=0;if(this.phase===`hero`||this.phase===`rising`){let e=this.phase===`hero`?1.6:.55,t=(2*Math.PI*e)**2,n=2*.95*Math.sqrt(t);_=t*(this.heroX-this.x)-n*this.vx,v=t*(this.heroY-this.y)-n*this.vy,y=t*(0-this.a)-n*this.w,this.phase===`rising`&&Math.abs(this.heroY-this.y)<1.5&&Math.abs(this.vy)<8&&Math.abs(this.heroX-this.x)<1.5&&(this.phase=`hero`)}else{let a=this.top()>i.worldY(this.x)+4;this.underTime=a?this.underTime+e:Math.max(0,this.underTime-e*2);let o=Math.max(0,Math.min(1,(this.underTime*r-.15)/.9));if(this.settle=Math.max(this.settle,o*o*(3-2*o)),g+=(n+p)*(1-this.settle),this.settle>0){let e=.3*r,n=(2*Math.PI*e)**2,i=2*.9*Math.sqrt(n),a=Math.sin(t*.9)*3,o=Math.sin(t*.63)*.01;_=(n*(this.restX-this.x)-i*this.vx)*this.settle,v=(n*(this.restY+a-this.y)-i*this.vy)*this.settle,y=(n*1.6*(o-this.a)-i*1.2*this.w)*this.settle}}this.vx+=(d+_)*e,this.vy+=(g+v)*e,this.w+=(m/a+y)*e,this.w*=1-Math.min(1,e*(.4+h*2.5)),this.x+=this.vx*e,this.y+=this.vy*e,this.a+=this.w*e}constructor(){g(this,`x`,0),g(this,`y`,0),g(this,`a`,0),g(this,`vx`,0),g(this,`vy`,0),g(this,`w`,0),g(this,`hw`,100),g(this,`hh`,40),g(this,`phase`,`hero`),g(this,`heroX`,0),g(this,`heroY`,0),g(this,`restX`,0),g(this,`restY`,0),g(this,`settle`,0),g(this,`submerged`,0),g(this,`wetness`,0),g(this,`underTime`,0),g(this,`sx`,new Float32Array(L*R)),g(this,`sy`,new Float32Array(L*R))}},z=class{emit(e,t,n,r,i,a=0){if(this.count>=this.capacity)return;let o=this.count++;this.x[o]=e,this.y[o]=t,this.vx[o]=n,this.vy[o]=r,this.r[o]=i,this.z[o]=0,this.vz[o]=a}remove(e){let t=--this.count;this.x[e]=this.x[t],this.y[e]=this.y[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.r[e]=this.r[t],this.z[e]=this.z[t],this.vz[e]=this.vz[t]}clear(){this.count=0}fill(e,t,n,r=0){let i=Math.min(this.count,e.capacity),a=e.data;for(let e=0;e<i;e++){let n=e*8;a[n]=this.x[e],a[n+1]=this.y[e]-t,a[n+2]=this.vx[e],a[n+3]=this.vy[e],a[n+4]=this.r[e],a[n+5]=this.z[e],a[n+6]=1,a[n+7]=0}let o=i;if(n)for(let i=0;i<r&&o<e.capacity;i++,o++){let e=o*8,r=n[i*3+2];a[e]=n[i*3],a[e+1]=n[i*3+1]-t,a[e+2]=0,a[e+3]=r*18,a[e+4]=r,a[e+5]=0,a[e+6]=1,a[e+7]=0}e.count=o}constructor(e){g(this,`capacity`,void 0),g(this,`count`,void 0),g(this,`x`,void 0),g(this,`y`,void 0),g(this,`vx`,void 0),g(this,`vy`,void 0),g(this,`r`,void 0),g(this,`z`,void 0),g(this,`vz`,void 0),this.capacity=e,this.count=0,this.x=new Float32Array(e),this.y=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.r=new Float32Array(e),this.z=new Float32Array(e),this.vz=new Float32Array(e)}},B=class{emit(e,t,n,r,i,a=0,o=0,s=0){if(this.count>=this.capacity)return;let c=this.count++;this.x[c]=e,this.y[c]=t,this.vx[c]=n,this.vy[c]=r,this.rTarget[c]=i,this.r[c]=a>0?i*.25:i,this.phase[c]=Math.random()*Math.PI*2,this.age[c]=0,this.attach[c]=a,this.lx[c]=o,this.ly[c]=s}remove(e){let t=--this.count;this.x[e]=this.x[t],this.y[e]=this.y[t],this.vx[e]=this.vx[t],this.vy[e]=this.vy[t],this.r[e]=this.r[t],this.rTarget[e]=this.rTarget[t],this.phase[e]=this.phase[t],this.age[e]=this.age[t],this.attach[e]=this.attach[t],this.lx[e]=this.lx[t],this.ly[e]=this.ly[t]}clear(){this.count=0}fill(e,t,n){let r=Math.min(this.count,e.capacity),i=e.data;for(let e=0;e<r;e++){let r=this.r[e],a=Math.min(.3,r/(45*n)),o=r>2.5*n?Math.sin(this.phase[e]+this.age[e]*9)*.08:0,s=e*8;i[s]=this.x[e],i[s+1]=this.y[e]-t,i[s+2]=r*(1+a*.6+o),i[s+3]=r*(1-a-o),i[s+4]=Math.min(1,this.age[e]*6),i[s+5]=r,i[s+6]=0,i[s+7]=0}e.count=r}constructor(e){g(this,`capacity`,void 0),g(this,`count`,void 0),g(this,`x`,void 0),g(this,`y`,void 0),g(this,`vx`,void 0),g(this,`vy`,void 0),g(this,`r`,void 0),g(this,`rTarget`,void 0),g(this,`phase`,void 0),g(this,`age`,void 0),g(this,`attach`,void 0),g(this,`lx`,void 0),g(this,`ly`,void 0),this.capacity=e,this.count=0,this.x=new Float32Array(e),this.y=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.r=new Float32Array(e),this.rTarget=new Float32Array(e),this.phase=new Float32Array(e),this.age=new Float32Array(e),this.attach=new Float32Array(e),this.lx=new Float32Array(e),this.ly=new Float32Array(e)}},V=class{add(e,t,n,r){if(this.count>=this.capacity){let e=0;for(let t=1;t<this.count;t++)this.r[t]<this.r[e]&&(e=t);if(this.r[e]>=n)return;this.remove(e)}let i=this.count++;this.x[i]=e,this.y[i]=t,this.r[i]=n,this.v[i]=0,this.age[i]=0,this.seed[i]=Math.random(),this.life[i]=r*(.55+Math.random()*.9),this.stick[i]=.15+Math.random()*.4,this.trail[i]=0}splat(e,t,n,r,i,a,o){this.add(e,t,n,a);let s=Math.floor(Math.random()*2.2+ +(n>4*o)),c=Math.hypot(r,i)+1;for(let l=0;l<s;l++){let s=Math.random()<.6?Math.atan2(i,r)+(Math.random()-.5)*1.2:Math.random()*Math.PI*2,l=n*(1.4+Math.random()*3)*Math.min(2,.5+c/600),u=Math.max(.5*o,n*(.08+Math.random()*.25));this.add(e+Math.cos(s)*l,t+Math.sin(s)*l,u,a*.6)}}remove(e){let t=--this.count;this.x[e]=this.x[t],this.y[e]=this.y[t],this.r[e]=this.r[t],this.v[e]=this.v[t],this.age[e]=this.age[t],this.life[e]=this.life[t],this.seed[e]=this.seed[t],this.stick[e]=this.stick[t],this.trail[e]=this.trail[t]}clear(){this.count=0}update(e,t,n,r,i){let a=5.2*r,o=320*r;for(let t=this.count-1;t>=0;t--){this.age[t]+=e;let s=this.r[t];if(this.age[t]>this.life[t]&&(s-=e*(.6+s*.25)*r,s<.3*r)){this.remove(t);continue}if(s>a){if(this.stick[t]>0)this.stick[t]-=e,this.v[t]*=.8;else{let n=(s-a)/a*1100*r;this.v[t]=Math.min(o,this.v[t]+n*e),Math.random()<e*.9&&(this.stick[t]=.05+Math.random()*.35)}let n=this.v[t]*e;if(this.y[t]+=n,this.x[t]+=Math.sin(this.y[t]*.04+this.seed[t]*40)*n*.12,this.trail[t]+=n,this.trail[t]>s*1.3&&this.count<this.capacity){this.trail[t]=0;let e=s*(.18+Math.random()*.16);s=Math.sqrt(Math.max(0,s*s-e*e*.6)),this.add(this.x[t],this.y[t]-s*.9,e,i*.5)}}else this.v[t]=0;this.r[t]=s,this.y[t]-s>n+4&&this.remove(t)}this.count>1&&this.merge(r,t,n)}merge(e,t,n){let r=14*e,i=Math.ceil(t/r)+2,a=Math.ceil(n/r)+2,o=i*a;this.head.length<o&&(this.head=new Int32Array(o));let s=this.head,c=this.next,l=this.dead;s.fill(-1,0,o);let u=(e,t)=>{let n=Math.max(0,Math.min(i-1,Math.floor(e/r)+1));return Math.max(0,Math.min(a-1,Math.floor(t/r)+1))*i+n};for(let e=0;e<this.count;e++){let t=u(this.x[e],this.y[e]);c[e]=s[t],s[t]=e}l.fill(0,0,this.count);outer:for(let e=0;e<this.count;e++){if(l[e])continue;let t=u(this.x[e],this.y[e]),n=t%i,r=(t-n)/i;for(let t=Math.max(0,r-1);t<=Math.min(a-1,r+1);t++)for(let r=Math.max(0,n-1);r<=Math.min(i-1,n+1);r++)for(let n=s[t*i+r];n>=0;n=c[n]){if(n<=e||l[n])continue;let t=this.x[n]-this.x[e],r=this.y[n]-this.y[e],i=(this.r[e]+this.r[n])*.8;if(t*t+r*r>i*i)continue;let a=this.r[e]>=this.r[n],o=a?e:n,s=a?n:e,c=this.r[o],u=this.r[s],d=u*u/(c*c+u*u);if(this.x[o]+=(this.x[s]-this.x[o])*d,this.y[o]+=(this.y[s]-this.y[o])*d,this.r[o]=Math.sqrt(c*c+u*u),this.v[o]=Math.max(this.v[o],this.v[s]),this.age[o]=Math.min(this.age[o],this.age[s]),l[s]=1,s===e)continue outer}}for(let e=this.count-1;e>=0;e--)l[e]&&this.remove(e)}fill(e,t){let n=Math.min(this.count,e.capacity),r=e.data;for(let e=0;e<n;e++){let n=this.r[e],i=1+Math.min(.6,this.v[e]/(500*t)),a=Math.min(1,n/(.9*t)),o=e*8;r[o]=this.x[e],r[o+1]=this.y[e],r[o+2]=n/Math.sqrt(i),r[o+3]=n*i,r[o+4]=a,r[o+5]=n,r[o+6]=0,r[o+7]=0}e.count=n}constructor(e){g(this,`capacity`,void 0),g(this,`count`,void 0),g(this,`x`,void 0),g(this,`y`,void 0),g(this,`r`,void 0),g(this,`v`,void 0),g(this,`age`,void 0),g(this,`life`,void 0),g(this,`seed`,void 0),g(this,`stick`,void 0),g(this,`trail`,void 0),g(this,`head`,void 0),g(this,`next`,void 0),g(this,`dead`,void 0),this.capacity=e,this.count=0,this.head=new Int32Array,this.x=new Float32Array(e),this.y=new Float32Array(e),this.r=new Float32Array(e),this.v=new Float32Array(e),this.age=new Float32Array(e),this.life=new Float32Array(e),this.seed=new Float32Array(e),this.stick=new Float32Array(e),this.trail=new Float32Array(e),this.next=new Int32Array(e),this.dead=new Uint8Array(e)}},H=Math.random,Pe=class{setRaster(e,t){this.scale=t,this.mask=e?.mask??null,this.sites=e?ve(e,t):[],this.reset()}reset(){this.active=!1,this.water=0,this.beadCount=0,this.hangingCount=0;for(let e of this.sites)e.fill=0}emerge(e){this.active=!0,this.water=1,this.age=0;for(let e of this.sites)e.fill=H()*.4,e.stream=0;this.spawnBeads(e)}update(e,t,n,r,i){if(this.hangingCount=0,!this.active)return;this.age+=e;let a=this.scale;this.water=Math.exp(-this.age/Math.max(.3,i.dripTime*.38));let o=this.age<.8;for(let s of this.sites){let[c,l]=t.toWorld(s.lx,s.ly);if(l>n.worldY(c)-1)continue;let u=Math.max(0,.45+.55*Math.sin(this.age*s.freq*6.283+s.phase)),d=s.rate*this.water*i.drips*(.35+u);if(o)for(s.stream+=e*d*55*(1-this.age/.8);s.stream>=1;)--s.stream,r.emit(c+(H()-.5)*3*a,l+H()*2*a,t.vx*.9+(H()-.5)*12*a,Math.max(0,t.vy)*.5+(40+H()*60)*a,(.7+H()*1.1)*a);s.fill+=e*d*(1.6+H()*1.4);let f=(.5+Math.sqrt(s.fill)*2.4)*a;if(f>=s.detachAt*a)r.emit(c,l+f*.8,t.vx*.95+(H()-.5)*6*a,Math.max(0,t.vy)*.4+(15+H()*40)*a,f),s.satellite=H()<.35?.04+H()*.08:0,s.fill=H()*.12,s.detachAt=2+H()*3.2;else if(f>.9*a&&this.hangingCount<64){let e=this.hangingCount++*3;this.hanging[e]=c,this.hanging[e+1]=l+f*.55,this.hanging[e+2]=f}s.satellite>0&&(s.satellite-=e,s.satellite<=0&&r.emit(c,l+1.5*a,t.vx,(25+H()*25)*a,(.6+H()*.7)*a))}this.updateBeads(e,i),this.water<.01&&this.beadCount===0&&(this.active=!1)}appendBeads(e,t,n){let r=this.scale,i=e.data,a=e.count,o=Math.cos(t.a),s=Math.sin(t.a);for(let c=0;c<this.beadCount&&a<e.capacity;c++){let e=this.br[c],l=1+Math.min(.5,this.bv[c]/(300*r)),u=a*8;i[u]=t.x+o*this.bx[c]-s*this.by[c],i[u+1]=t.y+s*this.bx[c]+o*this.by[c]-n,i[u+2]=e/Math.sqrt(l),i[u+3]=e*l,i[u+4]=Math.min(1,e/(.7*r)),i[u+5]=e,i[u+6]=0,i[u+7]=0,a++}e.count=a}spawnBeads(e){let t=this.mask;if(this.beadCount=0,!t||e.beads<=0)return;let n=0;for(let e=0;e<t.data.length;e++)n+=t.data[e];if(!n)return;let r=this.scale,i=t.width/t.gw*(t.height/t.gh),a=Math.min(this.capacity,Math.round(e.beads*(n*i/(900*r*r))*.9)),o=a*20;for(;this.beadCount<a&&o-->0;){let n=Math.floor(H()*t.gw),i=Math.floor(H()*t.gh);if(!t.data[i*t.gw+n])continue;let a=this.beadCount++;this.bx[a]=(n+H())/t.gw*t.width-t.width/2,this.by[a]=(i+H())/t.gh*t.height-t.height/2,this.br[a]=(.5+H()**2.6*4.2)*r,this.bv[a]=0,this.bAge[a]=0,this.bLife[a]=(.4+H())*e.dripTime*.9,this.bStick[a]=H()*1.2,this.bTrail[a]=0,this.bSeed[a]=H()}}updateBeads(e,t){let n=this.mask;if(!n)return;let r=this.scale,i=2.6*r;for(let a=this.beadCount-1;a>=0;a--){this.bAge[a]+=e;let o=this.br[a];if(this.bAge[a]>this.bLife[a]&&(o-=e*(.5+o*.2)*r,o<.3*r)){this.removeBead(a);continue}if(o>i){this.bStick[a]>0?(this.bStick[a]-=e,this.bv[a]*=.7):(this.bv[a]=Math.min(180*r,this.bv[a]+(o-i)/i*700*r*e),H()<e*1.2&&(this.bStick[a]=.08+H()*.5));let s=this.bv[a]*e;if(this.by[a]+=s,this.bx[a]+=Math.sin(this.by[a]*.05+this.bSeed[a]*30)*s*.15,this.bTrail[a]+=s,this.bTrail[a]>o*1.6&&this.beadCount<this.capacity){this.bTrail[a]=0;let e=o*(.2+H()*.15);o=Math.sqrt(Math.max(0,o*o-e*e*.5)),this.addBead(this.bx[a],this.by[a]-o,e,t.dripTime*.5)}if(!se(n,this.bx[a],this.by[a]+o*.6)){this.feedNearestSite(this.bx[a],this.by[a],o),this.removeBead(a);continue}}this.br[a]=o}this.mergeBeads()}feedNearestSite(e,t,n){let r=null,i=1/0;for(let n of this.sites){let a=(n.lx-e)**2+(n.ly-t)**2;a<i&&(i=a,r=n)}r&&(r.fill+=(n/this.scale)**2*.06)}addBead(e,t,n,r){let i=this.beadCount++;this.bx[i]=e,this.by[i]=t,this.br[i]=n,this.bv[i]=0,this.bAge[i]=0,this.bLife[i]=r*(.5+H()),this.bStick[i]=.2+H(),this.bTrail[i]=0,this.bSeed[i]=H()}removeBead(e){let t=--this.beadCount;this.bx[e]=this.bx[t],this.by[e]=this.by[t],this.br[e]=this.br[t],this.bv[e]=this.bv[t],this.bAge[e]=this.bAge[t],this.bLife[e]=this.bLife[t],this.bStick[e]=this.bStick[t],this.bTrail[e]=this.bTrail[t],this.bSeed[e]=this.bSeed[t]}mergeBeads(){for(let e=0;e<this.beadCount;e++)for(let t=e+1;t<this.beadCount;t++){let n=this.bx[t]-this.bx[e],r=this.by[t]-this.by[e],i=(this.br[e]+this.br[t])*.8;if(n*n+r*r>i*i)continue;let[a,o]=this.br[e]>=this.br[t]?[e,t]:[t,e],s=this.br[a],c=this.br[o],l=c*c/(s*s+c*c);this.bx[a]+=(this.bx[o]-this.bx[a])*l,this.by[a]+=(this.by[o]-this.by[a])*l,this.br[a]=Math.sqrt(s*s+c*c),this.bv[a]=Math.max(this.bv[a],this.bv[o]),this.removeBead(o),o===e&&e--;break}}constructor(){g(this,`active`,!1),g(this,`water`,0),g(this,`age`,0),g(this,`sites`,[]),g(this,`mask`,null),g(this,`scale`,1),g(this,`beadCount`,0),g(this,`capacity`,260),g(this,`bx`,new Float32Array(260)),g(this,`by`,new Float32Array(260)),g(this,`br`,new Float32Array(260)),g(this,`bv`,new Float32Array(260)),g(this,`bAge`,new Float32Array(260)),g(this,`bLife`,new Float32Array(260)),g(this,`bStick`,new Float32Array(260)),g(this,`bTrail`,new Float32Array(260)),g(this,`bSeed`,new Float32Array(260)),g(this,`hanging`,new Float32Array(192)),g(this,`hangingCount`,0)}},U=Math.random,Fe=class{setProfile(e){this.splash.capacity!==e.maxSplash&&(this.splash=new z(e.maxSplash)),this.bubbles.capacity!==e.maxBubbles&&(this.bubbles=new B(e.maxBubbles)),this.drops.capacity!==e.maxDrops&&(this.drops=new V(e.maxDrops)),this.qualityFactor=e.maxSplash/6e3}get dive(){return this.height*this.diveFraction}layout(e,t,n,r){this.width=e,this.height=t,this.scale=Math.max(.45,Math.min(1.5,e/1440)),this.surface.resize(e,r.columnPx),this.surface.restY=n.waterStart*t,this.applySwell(n),this.diveFraction=Math.max(0,n.waterStart-n.waterEnd);let i=this.body;i.heroX=n.textX*e,i.heroY=n.textStartY*t,i.restX=n.textX*e,this.fullRestY=n.textRestY*t+this.dive,i.restY=this.fullRestY}followCamera(e){let t=this.body,n=this.surface.restY+t.hh*1.6+24*this.scale;t.restY=Math.max(n,n+(this.fullRestY-n)*e)}applySwell(e){this.surface.swellAmp=e.swell*this.scale,this.surface.swellLength=e.swellLength*this.scale,this.surface.swellSpeed=e.swellSpeed}setRaster(e){if(this.raster=e,this.wet.setRaster(e,this.scale),!e){this.body.setSize(1,1);return}this.body.setSize(e.inkWidth,e.inkHeight)}reset(){this.surface.reset(),this.wet.reset(),this.prevSubmerged=0,this.splash.clear(),this.bubbles.clear(),this.drops.clear(),this.jets=[],this.wasPierced=!1,this.cavityDone=!0,this.residualClock=-1,this.body.placeAtHero()}isCalm(){let e=this.body;return this.splash.count===0&&this.bubbles.count===0&&this.drops.count===0&&this.jets.length===0&&!this.wet.active&&this.surface.energy()<.05&&Math.abs(e.vx)+Math.abs(e.vy)<2}gravity(e){return e.gravity*Math.max(.5,this.height/900)}step(e,t,n){this.time+=e;let r=this.surface;r.speed=430*Math.sqrt(this.scale),r.damping=.2+.9*t.waveDamping,r.viscosity=.3,r.maxAmplitude=this.height*.3,this.applySwell(t),this.body.step(e,this.time,this.gravity(t),t.sinkSpeed,r),this.couple(e,t),r.step(e),this.pointerToSurface(e,t,n),this.updateJets(e,t),this.updateResidual(e,t),this.updateWet(e,t),this.updateSplash(e,t),this.updateBubbles(e,t,n),t.glassDrops?this.drops.update(e,this.width,this.height,this.scale,t.dryTime):this.drops.clear()}couple(e,t){let n=this.surface,r=this.body,i=this.scale,a=r.halfWidthX(),o=Math.max(0,Math.floor((r.x-a)/n.dx)),s=Math.min(n.n-1,Math.ceil((r.x+a)/n.dx)),c=Math.min(1,e*16),l=r.phase===`falling`,u=0,d=1/0,f=-1/0,p=0;for(let a=o;a<=s;a++){let o=a*n.dx,s=r.extentAt(o);if(!s)continue;let m=s[0],h=s[1],g=n.restY-n.h[a]-n.swellAtColumn(a),_=r.vy+r.w*(o-r.x);if(m<g&&h>g){u++,d=Math.min(d,o),f=Math.max(f,o),p+=_;let r=-_*.12*t.waves;n.v[a]+=(r-n.v[a])*c,l&&_>140&&this.emitCurtain(o,g,_,t,e)}else m>=g&&m-g<50*i&&(n.v[a]-=_*.2*e*t.waves)}if(u>0){let i=p/u,a=7*n.dx,o=Math.abs(i)*.07*t.waves*Math.sign(i);n.impulse(d-a*.7,a*.5,o),n.impulse(f+a*.7,a*.5,o),l&&i>140&&this.emitEdgeSheets(d,f,i,t,e),!this.wasPierced&&l&&(this.entrySpeed=Math.max(0,r.vy),this.cavityDone=!1,this.reshapeCrown())}else l&&!this.cavityDone&&r.top()>n.worldY(r.x)&&(this.cavityDone=!0,this.onSubmerged(t));this.wasPierced=u>0}inkAt(e,t){let n=this.raster;if(!n)return 1;let r=this.body,i=r.localX(e,t)/(2*r.hw)+.5,a=Math.max(0,Math.min(I-1,Math.floor(i*I)));return n.profile[a]}glassVelocity(e,t){return!e.glassDrops||U()>e.glassAmount*t?0:1/(.2+U()*.55)}reshapeCrown(){let e=this.scale;this.finger={k1:Math.PI*2/((70+U()*50)*e),k2:Math.PI*2/((24+U()*18)*e),k3:Math.PI*2/((160+U()*120)*e),p1:U()*6.28,p2:U()*6.28,p3:U()*6.28}}crownAt(e){let t=this.finger;return .5+.5*(.55*Math.sin(e*t.k1+t.p1)+.3*Math.sin(e*t.k2+t.p2)+.15*Math.sin(e*t.k3+t.p3))}emitCurtain(e,t,n,r,i){let a=this.scale,o=this.surface,s=this.body,c=this.inkAt(e,t),l=1-c,u=.05*r.splash*this.qualityFactor*n*i*(o.dx/4)*(.5+.5*c+l*.5),d=Math.floor(u+U()),f=.55+.3*r.splash,p=this.crownAt(e),m=.28*Math.sin(e*this.finger.k3*1.7+this.finger.p1);for(;d-->0;){let i=U()<.45,c=n*(i?.08+U()*.18:.25+.75*p**1.6*(.85+U()*.3))*f*(1+l*.2),u=m+(U()-.5)*(i?.5:.18),d=(i?2.2+U()*2.5:1+U()**2*3.8)*a;this.splash.emit(e+(U()-.5)*o.dx,t-U()*3*a,Math.sin(u)*c+s.vx*.3,-Math.cos(u)*c,d,i?0:this.glassVelocity(r,.2))}}emitEdgeSheets(e,t,n,r,i){let a=this.scale;for(let o of[-1,1]){let s=o<0?e:t,c=this.surface.worldY(s),l=Math.floor(n*i*.35*r.splash*this.qualityFactor+U());for(;l-->0;){let e=o*(.3+U()*.75),t=n*(.3+U()*.8),i=(1.2+U()**2*5)*a;this.splash.emit(s+o*U()*6*a,c-2*a,Math.sin(e)*t,-Math.cos(e)*t,i,this.glassVelocity(r,.3))}}}onSubmerged(e){let t=this.body,n=this.scale,r=2*t.halfWidthX(),i=Math.max(1,Math.min(6,Math.round(r/(240*n))));for(let n=0;n<i;n++)this.jets.push({x:t.x+(U()-.5)*r*.85,delay:.06+U()*.22,duration:.12+U()*.14,t:0,strength:this.entrySpeed*(.28+U()*.32)*e.splash,started:!1});let a=this.raster?.topPoints,o=Math.round(170*e.bubbles*(r/(1e3*n)+.2)*this.qualityFactor);for(let e=0;e<o;e++){let e,r;if(a&&a.length){let t=Math.floor(U()*(a.length/2))*2;e=a[t],r=a[t+1]}else e=(U()-.5)*2*t.hw,r=-t.hh;let[i,o]=t.toWorld(e,r),s=(.6+U()**3.2*8.5)*n;this.bubbles.emit(i+(U()-.5)*6*n,o-U()*26*n,t.vx*.4+(U()-.5)*70*n,t.vy*.35+(U()-.5)*50*n,s)}this.residualClock=0,this.residualAcc=0}updateJets(e,t){let n=this.scale;for(let r=this.jets.length-1;r>=0;r--){let i=this.jets[r];if(i.t+=e,i.t<i.delay)continue;let a=(i.t-i.delay)/i.duration;if(a>=1){this.jets.splice(r,1);continue}i.started||(i.started=!0,this.surface.impulse(i.x,10*n,i.strength*.2));let o=this.surface.worldY(i.x),s=Math.floor(e*170*this.qualityFactor*Math.min(1.5,t.splash)+U());for(;s-->0;)this.splash.emit(i.x+(U()-.5)*5*n,o,(U()-.5)*40*n,-i.strength*(1-.55*a)*(.85+U()*.15),(2+U()*3)*n*(1-.45*a),this.glassVelocity(t,.12))}}updateResidual(e,t){if(this.residualClock<0)return;let n=this.body;if(this.residualClock+=e,this.residualClock>t.residualTime||n.phase!==`falling`){this.residualClock=-1;return}let r=this.scale,i=2*n.hw,a=55*t.bubbles*(i/(1e3*r)+.3)*Math.exp(-this.residualClock/(t.residualTime*.35));this.residualAcc+=a*e;let o=this.raster?.edgePoints,s=this.raster?.topPoints;for(;this.residualAcc>=1;){--this.residualAcc;let e=s&&s.length&&U()<.7?s:o;if(!e||!e.length)break;let t=Math.floor(U()*(e.length/2))*2,i=e[t],a=e[t+1],[c,l]=n.toWorld(i,a),u=(.7+U()**2*2.8)*r;this.bubbles.emit(c,l,0,0,u,.25+U()*1.1,i,a)}}wetSettings(e){return{drips:e.wetDrips*Math.max(.5,this.qualityFactor),dripTime:e.wetDripTime,beads:e.wetBeads}}updateWet(e,t){let n=this.body,r=n.submerged;r>.98?this.wet.active&&this.wet.reset():this.prevSubmerged>.5&&r<=.5&&n.vy<0&&n.phase!==`falling`&&this.wet.emerge(this.wetSettings(t)),this.prevSubmerged=r,this.wet.update(e,n,this.surface,this.splash,this.wetSettings(t))}pointerToSurface(e,t,n){if(!n.inside||t.cursorMode===`off`)return;let r=this.surface,i=this.scale,a=n.y+this.camY,o=Math.abs(a-r.worldY(n.x)),s=34*i;if(o>s)return;let c=1-o/s,l=-(n.vy*.35+Math.abs(n.vx)*.07)*c*t.cursorStrength;r.impulse(n.x,16*i,l*e*8)}updateSplash(e,t){let n=this.splash,r=this.surface,i=this.gravity(t),a=this.scale,o=this.camY+this.height+120;for(let s=n.count-1;s>=0;s--){n.vy[s]+=i*e,n.vx[s]*=1-e*.25,n.x[s]+=n.vx[s]*e,n.y[s]+=n.vy[s]*e;let c=n.x[s],l=n.y[s];if(n.vz[s]>0){if(n.z[s]+=n.vz[s]*e,n.z[s]>=1){if(t.glassDrops){let e=n.r[s]*(1.3+U()*1.1);this.drops.splat(c,l-this.camY,e,n.vx[s],n.vy[s],t.dryTime,a)}n.remove(s);continue}}else{let e=r.worldY(c);if(n.vy[s]>0&&l>e){let i=n.r[s];r.impulse(c,Math.max(i*1.5,r.dx),-Math.min(n.vy[s],900)*(i/a)*.012*t.waves),i>2.2*a&&U()<.25*t.bubbles&&this.bubbles.emit(c,e+i*2,n.vx[s]*.2,n.vy[s]*.15,i*.45),n.remove(s);continue}}(c<-60||c>this.width+60||l>o)&&n.remove(s)}}updateBubbles(e,t,n){let r=this.bubbles,i=this.surface,a=this.body,o=this.scale,s=n.x,c=n.y+this.camY,l=t.cursorRadius*1.4,u=n.inside&&t.cursorMode!==`off`,d=this.time;for(let f=r.count-1;f>=0;f--){if(r.age[f]+=e,r.attach[f]>0){r.attach[f]-=e,r.r[f]+=(r.rTarget[f]-r.r[f])*Math.min(1,e*3);let[t,n]=a.toWorld(r.lx[f],r.ly[f]);r.x[f]=t,r.y[f]=n-r.r[f]*.7,(r.attach[f]<=0||a.phase!==`falling`)&&(r.attach[f]=0,r.vx[f]=a.vx,r.vy[f]=a.vy);continue}let p=r.r[f],m=Math.min(320*o,(35+24*p/o)*o);r.vy[f]+=(-m-r.vy[f])*Math.min(1,e*3),p>2.5*o&&(r.vx[f]+=Math.sin(r.phase[f]+r.age[f]*(6+14*o/p))*p*10*e);let h=r.x[f]-a.x,g=r.y[f]-a.y;if(Math.abs(h)<a.hw*1.1&&Math.abs(g)<a.hh*2.5&&(r.vx[f]+=(a.vx-r.vx[f])*e*1.5,r.vy[f]+=(a.vy-r.vy[f])*e*1.5),u){let i=r.x[f]-s,a=r.y[f]-c,u=Math.hypot(i,a);if(u<l&&u>.001){let s=(1-u/l)**2*t.cursorStrength;r.vx[f]+=(n.vx*4+i/u*160*o)*s*e,r.vy[f]+=(n.vy*4+a/u*160*o)*s*e}}r.vx[f]+=Math.sin(r.y[f]*.02+d*1.3+r.phase[f])*22*o*e,r.vx[f]*=1-Math.min(1,e*1.2),r.x[f]+=r.vx[f]*e,r.y[f]+=r.vy[f]*e;let _=i.worldY(r.x[f]);if(r.y[f]-p*.4<_){i.impulse(r.x[f],Math.max(p*2,i.dx),-(p/o)*4),p>3*o&&U()<.5&&this.splash.emit(r.x[f],_-1,(U()-.5)*40*o,-(110+U()*170)*o,p*.35),r.remove(f);continue}(r.x[f]<-40||r.x[f]>this.width+40)&&r.remove(f)}}constructor(e){g(this,`surface`,new Me),g(this,`body`,new Ne),g(this,`splash`,void 0),g(this,`bubbles`,void 0),g(this,`drops`,void 0),g(this,`width`,1),g(this,`height`,1),g(this,`scale`,1),g(this,`camY`,0),g(this,`time`,0),g(this,`qualityFactor`,1),g(this,`raster`,null),g(this,`wet`,new Pe),g(this,`prevSubmerged`,0),g(this,`jets`,[]),g(this,`wasPierced`,!1),g(this,`entrySpeed`,0),g(this,`cavityDone`,!0),g(this,`residualClock`,-1),g(this,`residualAcc`,0),g(this,`diveFraction`,0),g(this,`fullRestY`,0),g(this,`finger`,{k1:0,k2:0,k3:0,p1:0,p2:0,p3:0}),this.splash=new z(e.maxSplash),this.bubbles=new B(e.maxBubbles),this.drops=new V(e.maxDrops),this.qualityFactor=e.maxSplash/6e3}},W=`#version 300 es
out vec2 vUv;
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    vUv = p;
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ie=`#version 300 es
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 iA; // x, y (screen px), vx, vy (px/s)
layout(location = 2) in vec4 iB; // radius, z (0 plane .. 1 glass), intensity, -
uniform vec2 uView;
uniform float uStretch;
out vec2 vQ;
out float vNear;
out float vIntensity;
void main() {
    vec2 v = iA.zw;
    float speed = length(v);
    vec2 dir = speed > 1.0 ? v / speed : vec2(0.0, 1.0);
    vec2 perp = vec2(-dir.y, dir.x);
    float r = iB.x * (1.0 + iB.y * 2.2);
    float len = r + min(speed * uStretch, r * 6.0);
    vec2 p = iA.xy + (dir * aCorner.x * len + perp * aCorner.y * r) * 2.2;
    vQ = aCorner * 2.2;
    vNear = iB.y;
    vIntensity = iB.z;
    gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`,Le=`#version 300 es
precision highp float;
in vec2 vQ;
in float vNear;
in float vIntensity;
out vec4 outColor;
void main() {
    float g = exp(-dot(vQ, vQ) * 0.8) * vIntensity;
    outColor = vec4(g, g * vNear, 0.0, 0.0);
}`,Re=`#version 300 es
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 iA; // x, y, rx, ry (screen px)
layout(location = 2) in vec4 iB; // alpha, radius, -, -
uniform vec2 uView;
uniform float uDpr;
out vec2 vQ;
out vec2 vR;
out vec2 vInfo;
void main() {
    vec2 ext = iA.zw + 1.5 / uDpr;
    vec2 p = iA.xy + aCorner * ext;
    vQ = aCorner * ext / max(iA.zw, vec2(0.01));
    vR = iA.zw * uDpr;
    vInfo = iB.xy;
    gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0);
}`,ze=`#version 300 es
precision highp float;
in vec2 vQ;
in vec2 vR;
in vec2 vInfo;
uniform int uShape; // 0 bubble, 1 drop on glass
out vec4 outColor;
void main() {
    vec2 q = vQ;
    if (uShape == 1) {
        // Drops on vertical glass sag: flatter on top, fuller at the bottom.
        q.y *= q.y < 0.0 ? 1.18 : 0.94;
    }
    float d = length(q);
    float aa = 1.0 / max(min(vR.x, vR.y), 1.0);
    float a = clamp((1.0 - d) / aa + 0.5, 0.0, 1.0) * vInfo.x;
    if (a <= 0.001) discard;
    vec2 n = q / max(d, 1.0);
    if (uShape == 1) n *= 0.55 + 0.45 * dot(n, n);
    outColor = vec4(n * 0.5 + 0.5, clamp(vInfo.y / 40.0, 0.0, 1.0), a);
}`,Be=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 outColor;

// All colors in this pass are premultiplied RGBA, so a transparent background lets the page show through.

uniform vec2 uView;
uniform float uDpr;
uniform float uScale;
uniform float uTime;
uniform float uCamY;
uniform float uSurfaceY;
uniform sampler2D uHeight;

uniform sampler2D uText;
uniform float uHasText;
uniform vec2 uTextPos;
uniform vec2 uTextHalf;
uniform vec2 uTextRot;
uniform vec4 uTextColor; // rgb + alpha
uniform vec4 uBg; // straight alpha
uniform float uTextLod;
uniform float uShapeOriginal; // 1 = the shape keeps its own colors (SVG)
uniform float uWet;           // water film on the headline after it surfaces (0 = dry)

float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}

uniform sampler2D uFish;      // premultiplied fish layer
uniform float uHasFish;
uniform vec4 uFishRect;       // x, y, width, height in CSS px (y down)
uniform float uFishFront;     // 1 = in front of the headline

uniform vec3 uTint;
uniform float uTintStrength;
uniform float uRefraction;
uniform float uCaustics;
uniform float uHighlights;
uniform float uSurfaceLine;

uniform sampler2D uSplash;
uniform vec2 uSplashTexel;
uniform float uHasSplash;
uniform sampler2D uBubbles;
uniform float uHasBubbles;
uniform sampler2D uDistort;
uniform vec2 uDistortTexel;
uniform int uDistortMode;

uniform float uChromaWater;
uniform float uChromaSplash;
uniform float uChromaBubbles;
uniform float uChromaLine;
uniform int uChromaTaps;

// Dispersion weight for a wavelength sample, t: 0 = red (bends least) .. 1 = violet (bends most).
vec3 spectralWeight(float t) {
    float h = t * 0.75;
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
}

/** Paint a layer of the given straight color and coverage over c. */
vec4 over(vec4 c, vec3 color, float a) {
    return vec4(color * a + c.rgb * (1.0 - a), a + c.a * (1.0 - a));
}

/** The falling text / SVG at p, premultiplied. */
vec4 shapeAt(vec2 p) {
    vec2 d = p - uTextPos;
    vec2 l = vec2(uTextRot.x * d.x + uTextRot.y * d.y, -uTextRot.y * d.x + uTextRot.x * d.y);
    vec2 uv = l / (2.0 * uTextHalf) + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
    // Explicit LOD: refracted lookups run in divergent branches where derivatives are garbage.
    vec4 t = textureLod(uText, uv, uTextLod) * uHasText;
    t = uShapeOriginal > 0.5 ? t : vec4(uTextColor.rgb * t.a, t.a);
    if (uWet > 0.001 && t.a > 0.01) {
        // Rivulets: thin streaks in fixed lanes, broken into pieces that slide down the strokes.
        vec2 q = l / uScale;
        float lane = vnoise(vec2(q.x * 0.11, 7.3));
        float flow = vnoise(vec2(q.x * 0.11, q.y * 0.02 - uTime * 0.9));
        float streak = smoothstep(0.58, 0.92, lane) * smoothstep(0.4, 0.85, flow);
        float gloss = (0.07 + 0.5 * streak) * uWet;
        t.rgb = t.rgb * (1.0 - gloss) + vec3(gloss) * t.a;
    }
    return t * uTextColor.a;
}

vec4 fishAt(vec2 p) {
    vec2 uv = vec2((p.x - uFishRect.x) / uFishRect.z, 1.0 - (p.y - uFishRect.y) / uFishRect.w);
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
    return textureLod(uFish, uv, 0.0);
}

vec4 sceneColor(vec2 p) {
    vec4 bg = vec4(uBg.rgb * uBg.a, uBg.a);
    vec4 s = shapeAt(p);
    if (uHasFish > 0.5) {
        vec4 f = fishAt(p);
        if (uFishFront > 0.5) {
            vec4 back = s + bg * (1.0 - s.a);
            return f + back * (1.0 - f.a);
        }
        vec4 back = f + bg * (1.0 - f.a);
        return s + back * (1.0 - s.a);
    }
    return s + bg * (1.0 - s.a);
}

/**
 * How many samples a spectrum spread over this many device pixels needs: none below a pixel,
 * an RGB split up to a couple of pixels, then about one sample every two pixels.
 */
int spectrumTaps(float spreadPx) {
    if (spreadPx < 0.6) return 1;
    if (spreadPx < 2.5 || uChromaTaps <= 3) return 3;
    return min(uChromaTaps, 3 + int(spreadPx * 0.5));
}

/** Scene seen through a refraction offset, each wavelength bent by a slightly different amount. */
vec4 dispersedScene(vec2 p, vec2 off, float k) {
    vec4 mid = sceneColor(p + off);
    if (k < 0.001) return mid;
    int taps = spectrumTaps(length(off) * k * 2.0 * uDpr);
    if (taps == 1) return mid;
    if (taps == 3) {
        return vec4(sceneColor(p + off * (1.0 - k)).r, mid.g, sceneColor(p + off * (1.0 + k)).b, mid.a);
    }
    vec3 acc = vec3(0.0);
    vec3 wsum = vec3(0.0);
    float last = float(taps - 1);
    for (int i = 0; i < 9; i++) {
        if (i >= taps) break;
        float t = float(i) / last;
        vec3 w = spectralWeight(t);
        acc += sceneColor(p + off * (1.0 - k + 2.0 * k * t)).rgb * w;
        wsum += w;
    }
    return vec4(min(acc / max(wsum, vec3(0.001)), vec3(mid.a)), mid.a);
}

float heightAt(float x) {
    return texture(uHeight, vec2(clamp(x / uView.x, 0.0, 1.0), 0.5)).r;
}

float surfaceAt(float x) {
    return uSurfaceY - heightAt(x);
}

float caustic(vec2 p, float t) {
    vec2 q = p * 0.0095 / uScale;
    float c = 0.0;
    for (int i = 0; i < 2; i++) {
        float fi = float(i);
        vec2 w = q * (1.0 + fi * 0.9) + vec2(fi * 3.7, fi * 1.3);
        w += 0.6 * vec2(sin(w.y * 1.3 + t * 0.8 + fi), cos(w.x * 1.1 - t * 0.7 - fi));
        float v = sin(w.x * 2.0 + t * 0.6) + sin(w.y * 2.3 - t * 0.5) + sin((w.x - w.y) * 1.7 + t * 0.9);
        c += pow(1.0 - min(abs(v) * 0.5, 1.0), 8.0) / (1.0 + fi * 0.8);
    }
    return c;
}

/**
 * Light through the water column. Per-channel transmission T can't be expressed with one alpha,
 * so whatever the scene doesn't cover is treated as a white backdrop: over a white page this is
 * exact, over other pages it reads as tinted glass.
 */
vec4 absorb(vec4 c, float depth, float light, float near) {
    float d = max(depth, 0.0) / uView.y;
    vec3 k = (vec3(1.0) - uTint) * uTintStrength * 2.2;
    // We look in sideways through the glass: whatever swims close to it has less water in front of it.
    vec3 T = exp(-k * (0.3 + d * 1.8) * (1.0 - near)) * (1.0 + light);
    float tMin = min(min(T.r, T.g), min(T.b, 1.0));
    vec3 scatter = uTint * (1.0 - min(T, vec3(1.0))) * 0.6;
    float uncovered = 1.0 - c.a;
    vec3 rgb = c.rgb * T + uncovered * (T - tMin) + scatter;
    float a = 1.0 - uncovered * tMin;
    return vec4(min(rgb, vec3(a)), a);
}

vec2 distortion(vec2 p, float depth) {
    vec2 off = vec2(0.0);
    if (uDistortMode == 1) {
        vec2 v = texture(uDistort, vUv).xy;
        off = vec2(v.x, -v.y) * uView.y * 0.03;
    } else if (uDistortMode == 2) {
        float l = texture(uDistort, vUv - vec2(uDistortTexel.x, 0.0)).r;
        float r = texture(uDistort, vUv + vec2(uDistortTexel.x, 0.0)).r;
        float b = texture(uDistort, vUv - vec2(0.0, uDistortTexel.y)).r;
        float t = texture(uDistort, vUv + vec2(0.0, uDistortTexel.y)).r;
        off = vec2(r - l, b - t) * 40.0 * uScale;
    }
    float wy = p.y + uCamY;
    off += vec2(
        sin(wy * 0.021 + uTime * 1.1) + 0.5 * sin(wy * 0.047 - uTime * 1.7),
        cos(p.x * 0.017 + uTime * 0.9)
    ) * 0.7 * uScale;
    return off * uRefraction;
}

vec4 underwater(vec2 p, vec2 off, float depth, float chroma) {
    vec4 c = dispersedScene(p, off, chroma);
    float fade = exp(-max(depth, 0.0) / (uView.y * 0.65));
    float ca = uCaustics > 0.001 ? caustic(vec2(p.x, p.y + uCamY) + off * 2.0, uTime) : 0.2;
    float near = uHasFish > 0.5 ? fishAt(p + off).a * (uFishFront > 0.5 ? 0.7 : 0.35) : 0.0;
    return absorb(c, depth, uCaustics * (ca - 0.2) * 0.28 * fade, near);
}

void main() {
    vec2 p = vec2(vUv.x * uView.x, (1.0 - vUv.y) * uView.y);
    float sy = surfaceAt(p.x);
    float depth = p.y - sy;
    float aa = 0.8 / uDpr;
    float under = smoothstep(-aa, aa, depth);

    vec4 col = sceneColor(p);

    if (under > 0.0) {
        vec2 off = distortion(p, depth);
        float e = 3.0 * uScale;
        float slope = (heightAt(p.x + e) - heightAt(p.x - e)) / (2.0 * e);
        off.y -= slope * 22.0 * uScale * exp(-max(depth, 0.0) / (70.0 * uScale)) * uRefraction;
        // The fish swims close to the glass: little water between it and us, so its wake barely bends it.
        if (uHasFish > 0.5) off *= 1.0 - fishAt(p).a * (uFishFront > 0.5 ? 0.85 : 0.45);
        vec4 uw = underwater(p, off, depth, uChromaWater);

        if (uHasBubbles > 0.5) {
            vec4 b = texture(uBubbles, vUv);
            if (b.a > 0.003) {
                vec2 n = (b.rg - 0.5) * 2.0 / max(b.a, 0.001);
                float rad = b.b * 40.0;
                float l2 = clamp(dot(n, n), 0.0, 1.0);
                vec4 bc = underwater(p, off + n * rad * 0.6, depth, uChromaBubbles);
                bc = over(bc, vec3(1.0), 0.1);
                bc = over(bc, vec3(0.0), smoothstep(0.35, 1.0, l2) * 0.6);
                float hl = smoothstep(0.34, 0.0, length(n - vec2(-0.38, -0.42)));
                float hl2 = smoothstep(0.22, 0.0, length(n - vec2(0.4, 0.46))) * 0.35;
                bc = over(bc, vec3(1.0), clamp((hl + hl2) * uHighlights, 0.0, 1.0));
                uw = mix(uw, bc, b.a);
            }
        }
        col = mix(col, uw, under);
    }

    // Meniscus: a thin dark line with a pale band of total internal reflection under it.
    float line = exp(-abs(depth) * uDpr * 0.85);
    float band = smoothstep(0.0, 1.5, depth) * exp(-max(depth, 0.0) / (11.0 * uScale));
    col = over(col, uTint * 0.42, line * 0.6 * uSurfaceLine);
    col = over(col, vec3(1.0), band * 0.22 * uSurfaceLine);

    // Prism fringe: the waterline splits light into a thin spectrum right under the surface.
    if (uChromaLine > 0.001) {
        float span = 16.0 * uScale;
        float prism = smoothstep(0.0, 1.0, depth) * exp(-max(depth, 0.0) / span);
        if (prism > 0.002) {
            vec3 hue = spectralWeight(clamp(depth / span, 0.0, 1.0));
            col.rgb = clamp(col.rgb + (hue - vec3(0.45)) * prism * uChromaLine * 0.22, 0.0, 1.0);
            col.a = max(col.a, max(col.r, max(col.g, col.b)));
        }
    }

    if (uHasSplash > 0.5) {
        vec4 s = texture(uSplash, vUv);
        if (s.r > 0.04) {
            float fx = texture(uSplash, vUv + vec2(uSplashTexel.x, 0.0)).r - texture(uSplash, vUv - vec2(uSplashTexel.x, 0.0)).r;
            float fy = texture(uSplash, vUv + vec2(0.0, uSplashTexel.y)).r - texture(uSplash, vUv - vec2(0.0, uSplashTexel.y)).r;
            float near = clamp(s.g / max(s.r, 0.001), 0.0, 1.0);
            float m = smoothstep(0.4 - near * 0.25, 0.56 + near * 0.3, s.r);
            vec3 n = normalize(vec3(-fx, fy, 0.3 + near * 0.6));
            vec2 so = -n.xy * 24.0 * uScale * uRefraction;
            vec2 q = p + so;
            float qDepth = q.y - surfaceAt(q.x);
            vec4 sc = qDepth > 0.0 ? underwater(p, so, qDepth, uChromaSplash) : dispersedScene(p, so, uChromaSplash);
            sc = over(sc, vec3(0.0), (1.0 - n.z) * 0.6);
            sc = over(sc, uTint, 0.1 + uTintStrength * 0.15);
            vec3 L = normalize(vec3(-0.45, -0.75, 0.6));
            vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
            float nh = max(dot(n, H), 0.0);
            sc = over(sc, vec3(1.0), clamp((pow(nh, 70.0) * 1.3 + pow(nh, 10.0) * 0.08) * uHighlights, 0.0, 1.0));
            col = mix(col, sc, m * (1.0 - near * 0.3));
        }
    }

    outColor = col;
}`,Ve=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uComp; // premultiplied
uniform sampler2D uDrops;
uniform float uHasDrops;
uniform vec2 uView;
uniform float uScale;
uniform float uRefraction;
uniform float uHighlights;
uniform float uChromaDrops;
uniform float uChromaLens;
uniform int uChromaTaps;
uniform float uDpr;

// Dispersion weight for a wavelength sample, t: 0 = red (bends least) .. 1 = violet (bends most).
vec3 spectralWeight(float t) {
    float h = t * 0.75;
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
}

vec4 over(vec4 c, vec3 color, float a) {
    return vec4(color * a + c.rgb * (1.0 - a), a + c.a * (1.0 - a));
}

int spectrumTaps(float spreadPx) {
    if (spreadPx < 0.6) return 1;
    if (spreadPx < 2.5 || uChromaTaps <= 3) return 3;
    return min(uChromaTaps, 3 + int(spreadPx * 0.5));
}

vec4 dispersedComp(vec2 uv, vec2 off, float k) {
    vec4 mid = texture(uComp, uv + off);
    if (k < 0.001) return mid;
    int taps = spectrumTaps(length(off * uView) * k * 2.0 * uDpr);
    if (taps == 1) return mid;
    if (taps == 3) {
        return vec4(texture(uComp, uv + off * (1.0 - k)).r, mid.g, texture(uComp, uv + off * (1.0 + k)).b, mid.a);
    }
    vec3 acc = vec3(0.0);
    vec3 wsum = vec3(0.0);
    float last = float(taps - 1);
    for (int i = 0; i < 9; i++) {
        if (i >= taps) break;
        float t = float(i) / last;
        vec3 w = spectralWeight(t);
        acc += texture(uComp, uv + off * (1.0 - k + 2.0 * k * t)).rgb * w;
        wsum += w;
    }
    return vec4(min(acc / max(wsum, vec3(0.001)), vec3(mid.a)), mid.a);
}

void main() {
    // Lens fringe: radial dispersion that grows towards the edges of the frame.
    vec2 d = vUv - 0.5;
    d.x *= uView.x / uView.y;
    vec2 lensOff = (vUv - 0.5) * dot(d, d) * uChromaLens * 0.03;
    vec4 col = uChromaLens > 0.001 ? dispersedComp(vUv - lensOff, lensOff, 1.0) : texture(uComp, vUv);
    if (uHasDrops > 0.5) {
        vec4 dr = texture(uDrops, vUv);
        if (dr.a > 0.003) {
            vec2 n = (dr.rg - 0.5) * 2.0 / max(dr.a, 0.001);
            float rad = dr.b * 40.0;
            // A drop is a tiny convex lens: it shows a flipped, shrunken view of what is behind.
            vec2 offPx = -n * (rad * 1.7 + 5.0 * uScale) * uRefraction;
            vec4 rc = dispersedComp(vUv, vec2(offPx.x, -offPx.y) / uView, uChromaDrops);
            float l2 = clamp(dot(n, n), 0.0, 1.0);
            // Light comes from above: the lower rim is the thick, dark side of the lens.
            float rim = smoothstep(0.3, 1.0, l2);
            float lower = clamp(n.y * 0.8 + 0.45, 0.0, 1.0);
            rc = over(rc, vec3(0.0), rim * (0.18 + 0.5 * lower) + 0.03);
            rc = over(rc, vec3(1.0), smoothstep(0.6, 0.0, length(n - vec2(0.05, 0.42))) * 0.07);
            float hl = smoothstep(0.26, 0.0, length(n - vec2(-0.3, -0.5)));
            float hl2 = smoothstep(0.12, 0.0, length(n - vec2(0.38, 0.55))) * 0.4;
            rc = over(rc, vec3(1.0), clamp((hl + hl2) * 0.9 * uHighlights, 0.0, 1.0));
            col = mix(col, rc, dr.a);
        }
    }
    outColor = col;
}`,He=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform float uDt;
uniform float uDissipation;
uniform float uAspectInv;
uniform vec2 uShift;
void main() {
    vec2 v = texture(uVelocity, vUv).xy;
    vec2 coord = vUv - uDt * v * vec2(uAspectInv, 1.0) + uShift;
    outColor = uDissipation * texture(uSource, coord);
}`,Ue=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec3 uValue;
uniform float uRadius;
uniform float uAspect;
void main() {
    vec2 d = vUv - uPoint;
    d.x *= uAspect;
    float g = exp(-dot(d, d) / uRadius);
    vec4 base = texture(uTarget, vUv);
    outColor = vec4(base.xyz + g * uValue, base.w);
}`,We=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
    float L = texture(uVelocity, vUv - vec2(uTexel.x, 0.0)).y;
    float R = texture(uVelocity, vUv + vec2(uTexel.x, 0.0)).y;
    float T = texture(uVelocity, vUv + vec2(0.0, uTexel.y)).x;
    float B = texture(uVelocity, vUv - vec2(0.0, uTexel.y)).x;
    outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,Ge=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexel;
uniform float uCurlStrength;
uniform float uDt;
void main() {
    float L = texture(uCurl, vUv - vec2(uTexel.x, 0.0)).x;
    float R = texture(uCurl, vUv + vec2(uTexel.x, 0.0)).x;
    float T = texture(uCurl, vUv + vec2(0.0, uTexel.y)).x;
    float B = texture(uCurl, vUv - vec2(0.0, uTexel.y)).x;
    float C = texture(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= uCurlStrength * C;
    force.y *= -1.0;
    vec2 v = texture(uVelocity, vUv).xy + force * uDt;
    outColor = vec4(clamp(v, -20.0, 20.0), 0.0, 1.0);
}`,Ke=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
    vec2 C = texture(uVelocity, vUv).xy;
    float L = texture(uVelocity, vUv - vec2(uTexel.x, 0.0)).x;
    float R = texture(uVelocity, vUv + vec2(uTexel.x, 0.0)).x;
    float T = texture(uVelocity, vUv + vec2(0.0, uTexel.y)).y;
    float B = texture(uVelocity, vUv - vec2(0.0, uTexel.y)).y;
    if (vUv.x - uTexel.x < 0.0) L = -C.x;
    if (vUv.x + uTexel.x > 1.0) R = -C.x;
    if (vUv.y + uTexel.y > 1.0) T = -C.y;
    if (vUv.y - uTexel.y < 0.0) B = -C.y;
    outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,qe=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
void main() {
    float L = texture(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
    float R = texture(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
    float T = texture(uPressure, vUv + vec2(0.0, uTexel.y)).x;
    float B = texture(uPressure, vUv - vec2(0.0, uTexel.y)).x;
    float div = texture(uDivergence, vUv).x;
    outColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`,Je=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
void main() {
    float L = texture(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
    float R = texture(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
    float T = texture(uPressure, vUv + vec2(0.0, uTexel.y)).x;
    float B = texture(uPressure, vUv - vec2(0.0, uTexel.y)).x;
    vec2 v = texture(uVelocity, vUv).xy - 0.5 * vec2(R - L, T - B);
    outColor = vec4(v, 0.0, 1.0);
}`,Ye=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSource;
uniform float uFactor;
void main() {
    outColor = texture(uSource, vUv) * uFactor;
}`,Xe=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uDamping;
uniform vec2 uShift;
void main() {
    vec2 uv = vUv + uShift;
    vec4 c = texture(uState, uv);
    float n = (
        texture(uState, uv + vec2(uTexel.x, 0.0)).r +
        texture(uState, uv - vec2(uTexel.x, 0.0)).r +
        texture(uState, uv + vec2(0.0, uTexel.y)).r +
        texture(uState, uv - vec2(0.0, uTexel.y)).r
    ) * 0.5 - c.g;
    outColor = vec4(n * uDamping, c.r, 0.0, 1.0);
}`,Ze=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;
layout(location = 3) in vec4 aJoints;
layout(location = 4) in vec4 aWeights;
uniform vec4 uBones[192]; // up to 64 bones, 3 rows each
uniform mat4 uModel;      // fish space -> local px space (y up, z towards the viewer)
uniform vec3 uHalf;       // half extents of the render box, px
out vec3 vNormal;
out vec3 vPos;
out vec2 vUv;

mat4 bone(float j) {
    int i = int(j + 0.5) * 3;
    vec4 r0 = uBones[i];
    vec4 r1 = uBones[i + 1];
    vec4 r2 = uBones[i + 2];
    return mat4(r0.x, r1.x, r2.x, 0.0, r0.y, r1.y, r2.y, 0.0, r0.z, r1.z, r2.z, 0.0, r0.w, r1.w, r2.w, 1.0);
}

void main() {
    mat4 skin = bone(aJoints.x) * aWeights.x + bone(aJoints.y) * aWeights.y
              + bone(aJoints.z) * aWeights.z + bone(aJoints.w) * aWeights.w;
    vec4 local = uModel * (skin * vec4(aPos, 1.0));
    vNormal = mat3(uModel) * (mat3(skin) * aNormal);
    vPos = local.xyz;
    vUv = aUv;
    // Orthographic box around the fish; it is composited into the scene afterwards.
    gl_Position = vec4(local.x / uHalf.x, local.y / uHalf.y, -local.z / uHalf.z, 1.0);
}`,Qe=`#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vPos;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uColor;
uniform sampler2D uNormalMap; // rg: tangent normal, b: roughness
uniform float uHasNormalMap;
uniform vec3 uLightDir;
uniform vec3 uWater;          // water tint, used for ambient light and depth haze
uniform float uHaze;

vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

// Normal mapping without stored tangents (cotangent frame from screen derivatives).
vec3 perturb(vec3 n, vec3 p, vec2 uv, vec3 tn) {
    vec3 dp1 = dFdx(p);
    vec3 dp2 = dFdy(p);
    vec2 duv1 = dFdx(uv);
    vec2 duv2 = dFdy(uv);
    vec3 dp2perp = cross(dp2, n);
    vec3 dp1perp = cross(n, dp1);
    vec3 t = dp2perp * duv1.x + dp1perp * duv2.x;
    vec3 b = dp2perp * duv1.y + dp1perp * duv2.y;
    float invmax = inversesqrt(max(max(dot(t, t), dot(b, b)), 1e-12));
    return normalize(mat3(t * invmax, b * invmax, n) * tn);
}

void main() {
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    float rough = 0.55;
    if (uHasNormalMap > 0.5) {
        vec4 nm = texture(uNormalMap, vUv);
        vec3 tn = vec3(nm.r * 2.0 - 1.0, 1.0 - nm.g * 2.0, 0.0);
        tn.z = sqrt(max(0.0, 1.0 - dot(tn.xy, tn.xy)));
        n = perturb(n, vPos, vUv, tn);
        rough = clamp(nm.b, 0.08, 1.0);
    }
    vec3 base = toLinear(texture(uColor, vUv).rgb);
    vec3 L = normalize(uLightDir);
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 H = normalize(L + V);
    // Light from the surface above, a cooler bounce from the water around.
    float wrap = max((dot(n, L) + 0.35) / 1.35, 0.0);
    vec3 sky = mix(toLinear(uWater) * 0.55, vec3(0.6), 0.5);
    vec3 ambient = mix(toLinear(uWater) * 0.25, sky, n.y * 0.5 + 0.5);
    float shininess = mix(90.0, 6.0, rough);
    float spec = pow(max(dot(n, H), 0.0), shininess) * (1.0 - rough) * 0.9;
    float fresnel = pow(1.0 - max(n.z, 0.0), 3.0) * 0.18;
    vec3 c = base * (ambient + wrap * vec3(1.05, 1.02, 0.95)) + vec3(spec) + fresnel * sky;
    c = mix(c, toLinear(uWater) * 0.5, uHaze);
    outColor = vec4(toSrgb(c), 1.0);
}`,$e=class{get ready(){return!!this.model&&!!this.vao&&!!this.colorTex}setModel(e){let t=this.gl;if(this.disposeMesh(),this.model=e,!e||e.boneCount>64)return;let n=t.createVertexArray();t.bindVertexArray(n);let r=(e,n,r,i,a)=>{let o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),t.enableVertexAttribArray(n),t.vertexAttribPointer(n,r,i,a,0,0),this.buffers.push(o)};r(e.positions,0,3,t.FLOAT,!1),r(e.normals,1,4,t.BYTE,!0),r(e.uvs,2,2,t.UNSIGNED_SHORT,!0),r(e.joints,3,4,t.UNSIGNED_BYTE,!1),r(e.weights,4,4,t.UNSIGNED_BYTE,!0);let i=t.createBuffer();t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i),t.bufferData(t.ELEMENT_ARRAY_BUFFER,e.indices,t.STATIC_DRAW),this.buffers.push(i),t.bindVertexArray(null),this.vao=n}setTextures(e,t){let n=this.gl;this.colorTex&&n.deleteTexture(this.colorTex),this.normalTex&&n.deleteTexture(this.normalTex),this.colorTex=e?te(n,e):null,this.normalTex=t?te(n,t,!0):null}render(e,t){let n=this.gl,r=this.model;if(!r||!this.vao||!this.colorTex)return null;let i=e.length*.62,a=Math.max(16,Math.min(2048,Math.ceil(i*2*t)));this.ensureTarget(a);let o=this.target;this.sampleBones(e.frame),(e.finAngle||e.finSweep)&&this.flapFins(e.finAngle??0,e.finSweep??0);let s=e.length,c=Math.cos(e.yaw),l=Math.sin(e.yaw),u=Math.cos(e.pitch),d=Math.sin(e.pitch),f=Math.cos(e.roll),p=Math.sin(e.roll),m=u,h=d,g=-d*f,_=u*f,v=p,y=d*p,b=-u*p,x=f,S=this.model4;S[0]=(c*m+l*0)*s,S[1]=h*s,S[2]=(-l*m+c*0)*s,S[4]=(c*g+l*v)*s,S[5]=_*s,S[6]=(-l*g+c*v)*s,S[8]=(c*y+l*x)*s,S[9]=b*s,S[10]=(-l*y+c*x)*s,S[3]=S[7]=S[11]=S[12]=S[13]=S[14]=0,S[15]=1,n.bindFramebuffer(n.FRAMEBUFFER,o.msFbo),n.viewport(0,0,o.size,o.size),n.clearColor(0,0,0,0),n.clearDepth(1),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.CULL_FACE);let C=this.program.use();return n.uniform4fv(C.uniforms.uBones,this.bones),n.uniformMatrix4fv(C.uniforms.uModel,!1,S),C.f3(`uHalf`,[i,i,e.length]),C.tex(`uColor`,0,this.colorTex),C.tex(`uNormalMap`,1,this.normalTex).f1(`uHasNormalMap`,+!!this.normalTex),C.f3(`uLightDir`,[-.25,1,.55]).f3(`uWater`,e.water).f1(`uHaze`,e.haze),n.bindVertexArray(this.vao),n.drawElements(n.TRIANGLES,r.indexCount,r.indices instanceof Uint32Array?n.UNSIGNED_INT:n.UNSIGNED_SHORT,0),n.bindVertexArray(null),n.disable(n.DEPTH_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,o.msFbo),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,o.fbo),n.blitFramebuffer(0,0,o.size,o.size,0,0,o.size,o.size,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),{texture:o.texture,x:e.x-i,y:e.y-i,width:i*2,height:i*2}}sampleBones(e){let t=this.model,n=t.frameCount,r=(e%n+n)%n,i=Math.floor(r),a=(i+1)%n,o=r-i,s=t.boneCount*12,c=t.matrices;for(let e=0;e<t.boneCount;e++)for(let t=0;t<12;t++){let n=c[i*s+e*12+t],r=c[a*s+e*12+t];this.bones[e*12+t]=n+(r-n)*o}}flapFins(e,t){let n=this.model,r=this.bones;for(let i of n.fins){let n=i.bones[0]*12,[a,o,s]=i.pivot,c=[r[n]*a+r[n+1]*o+r[n+2]*s+r[n+3],r[n+4]*a+r[n+5]*o+r[n+6]*s+r[n+7],r[n+8]*a+r[n+9]*o+r[n+10]*s+r[n+11]],l=[r[n+1],r[n+5],r[n+9]],u=[r[n+2],r[n+6],r[n+10]];e&&Ce(r,i.bones,c,l,e*i.sign),t&&Ce(r,i.bones,c,u,t)}}ensureTarget(e){let t=this.gl;if(this.target&&this.target.size>=e&&this.target.size<=e*1.5)return;this.disposeTarget();let n=Math.min(2048,Math.ceil(e/64)*64),r=t.createFramebuffer(),i=t.createRenderbuffer(),a=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorageMultisample(t.RENDERBUFFER,this.samples,t.RGBA8,n,n),t.bindRenderbuffer(t.RENDERBUFFER,a),t.renderbufferStorageMultisample(t.RENDERBUFFER,this.samples,t.DEPTH_COMPONENT24,n,n),t.bindFramebuffer(t.FRAMEBUFFER,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,a);let o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,n,n,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let s=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,s),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0),t.bindFramebuffer(t.FRAMEBUFFER,null),this.target={size:n,msFbo:r,color:i,depth:a,fbo:s,texture:o}}disposeTarget(){let e=this.gl,t=this.target;t&&(e.deleteFramebuffer(t.msFbo),e.deleteFramebuffer(t.fbo),e.deleteRenderbuffer(t.color),e.deleteRenderbuffer(t.depth),e.deleteTexture(t.texture),this.target=null)}disposeMesh(){let e=this.gl;for(let t of this.buffers)e.deleteBuffer(t);this.buffers=[],this.vao&&e.deleteVertexArray(this.vao),this.vao=null}dispose(){let e=this.gl;this.disposeMesh(),this.disposeTarget(),this.colorTex&&e.deleteTexture(this.colorTex),this.normalTex&&e.deleteTexture(this.normalTex),this.program.dispose()}constructor(e){g(this,`gl`,void 0),g(this,`model`,void 0),g(this,`program`,void 0),g(this,`vao`,void 0),g(this,`buffers`,void 0),g(this,`colorTex`,void 0),g(this,`normalTex`,void 0),g(this,`target`,void 0),g(this,`bones`,void 0),g(this,`model4`,void 0),g(this,`samples`,void 0),this.gl=e,this.model=null,this.vao=null,this.buffers=[],this.colorTex=null,this.normalTex=null,this.target=null,this.bones=new Float32Array(768),this.model4=new Float32Array(16),this.program=new M(e,Ze,Qe),this.samples=Math.min(4,e.getParameter(e.MAX_SAMPLES))}},G=.9,K=0,q=-Math.PI,J=4.2,Y=Math.random,et=class{get tailPhase(){return this.frame/Math.max(1,this.frameCount)*Math.PI*2}get facing(){return Math.cos(this.yaw)}get turning(){return Math.abs(this.yaw-(this.dir>0?K:q))>.05}tail(){return[this.x-this.facing*this.length*.48,this.y+this.length*.01]}mouth(){return[this.x+this.facing*this.length*.47,this.y+this.length*.02]}reset(){this.active=!1,this.wait=0,this.passes=0,this.cooldown=0,this.flee=0,this.pull=0,this.avoidSide=0}pose(e,t){if(!e.textRest)return;this.length=t.size*e.width,this.active=!0,this.dir=t.direction===`rtl`?-1:1,this.front=t.layer!==`behind`;let n=this.length*.62;this.x=Math.max(n,Math.min(e.width-n,e.textRest.x+this.dir*e.width*.22)),this.y=e.textRest.y+t.offsetY*e.height,this.yaw=this.dir>0?K:q,this.pitch=0,this.roll=0,this.frame=6}update(e,t,n,r,i){this.time+=e,this.frameCount=i,this.length=n.size*t.width;let a=this.length,o=t.width;if(!this.active){if(!t.textRest){this.wait=0;return}if(this.passes>0){if(n.repeat<=0||(this.cooldown-=e,this.cooldown>0))return}else if(this.wait+=e,this.wait<n.delay)return;this.spawn(t,n);return}let s=n.speed*(o+2*a)/7,c=s*(1-.3*(t.textRest?Math.exp(-(((this.x-t.textRest.x)/(t.textRest.halfWidth+a))**2)):0)),l=Math.sin(this.time*.7)*t.height*.025,u=t.surfaceAt(this.x)+a*.45,d=t.camY+t.height-a*.35,f=this.targetY+l,p=t.pointer.x,m=t.pointer.y+t.camY,h=t.pointer.inside&&m>t.surfaceAt(p)+a*.15,g=0,_=f;if(h&&n.reaction!==`ignore`){let r=Math.max(a*.85,t.height*.14),i=(p-this.x)*this.dir,o=i>0?i/(r*3.4):-i/(r*1.1);g=Math.exp(-2*o*o);let s=m-this.y;if(n.reaction===`flee`){if(Math.abs(s)<r*1.2||this.avoidSide!==0){if(this.avoidSide===0&&g>.2){let e=this.y<=m?-1:1,t=m+e*r;(t<u||t>d)&&(e=-e),this.avoidSide=e}this.avoidSide!==0&&(_=m+this.avoidSide*r)}else g=0;if(this.fleeCooldown-=e,Math.hypot(p-this.x,s)<a*.75&&this.fleeCooldown<=0){this.flee=1,this.fleeCooldown=1.2;let e=Math.round((6+Y()*6)*n.bubbles);for(let n=0;n<e;n++)this.gillBubble(t,.6+Y()*1.6)}}else{_=m-a*.02,c*=1-.25*g;let[r,i]=this.mouth();if(this.kissCooldown-=e,Math.hypot(p-r,m-i)<a*.22&&this.kissCooldown<=0){this.kissCooldown=1+Y();let e=Math.round((2+Y()*3)*n.bubbles);for(let n=0;n<e;n++)this.mouthBubble(t,.5+Y()*1.1,.3)}}}if(g<.05&&(this.avoidSide=0),this.pull+=(g-this.pull)*Math.min(1,e*1.2),this.flee>0){this.flee-=e*.8;let t=Math.max(0,this.flee);c*=1+.6*t*t*(3-2*t)}let v=Math.max(u,Math.min(d,f+(_-f)*this.pull)),y=this.turning?.35:1;this.vx+=(this.dir*c*y-this.vx)*Math.min(1,e*2);let b=s*.5,x=Math.max(-b,Math.min(b,(v-this.y)*1.2));this.vy+=(x-this.vy)*Math.min(1,e*1.3),this.x+=this.vx*e,this.y+=this.vy*e;let S=(this.dir>0?K:q)-this.yaw;this.yaw+=Math.max(-4.2*e,Math.min(J*e,S));let C=Math.max(-.35,Math.min(.35,Math.atan2(-this.vy,Math.abs(this.vx)+s*.35)*.7));this.pitch+=(C-this.pitch)*Math.min(1,e*2.5),this.roll=Math.sin(this.time*1.3)*.06;let w=Math.min(1.2,Math.abs(this.vy)/Math.max(1,s));this.effort=Math.max(.5,Math.min(3,Math.abs(this.vx)/Math.max(1,s)+w*.8)),this.frame=(this.frame+e*r*this.effort)%i;let T=Math.min(1,Math.abs(this.vy)/Math.max(1,s*.35)),E=Math.max(0,1-Math.abs(this.vx)/Math.max(1,c))*.6,ee=Math.min(1,T+E+(this.flee>0?.5:0));this.finWork+=(ee-this.finWork)*Math.min(1,e*3),this.finPhase+=e*Math.PI*2*(1.4+3.2*this.finWork),this.finAngle=this.finWork*(.3+.12*Math.sin(this.finPhase+1.2)),this.finSweep=this.finWork*.5*Math.sin(this.finPhase)+.04*Math.sin(this.finPhase*.5),this.emitBubbles(e,t,n,s),(this.dir>0&&this.x>o+a||this.dir<0&&this.x<-a)&&(this.active=!1,this.passes++,this.cooldown=n.repeat)}emitBubbles(e,t,n,r){if(n.bubbles<=0)return;let i=Math.abs(this.vx)/Math.max(1,r);for(this.trailAcc+=e*n.bubbles*(2+8*i*i+(this.turning?10:0));this.trailAcc>=1;){--this.trailAcc;let[e,n]=this.tail(),r=this.scale(t);t.emitBubble(e+(Y()-.5)*this.length*.06,n+(Y()-.5)*this.length*.08,-this.vx*.25+(Y()-.5)*30*r,(Y()-.5)*30*r,(.45+Y()**2*1.4)*2.2*r)}if(this.bubbleClock-=e,this.bubbleClock<=0){this.bubbleClock=(1.2+Y()*2)/Math.max(.2,n.bubbles);let e=1+Math.floor(Y()*2);for(let n=0;n<e;n++)this.mouthBubble(t,.5+Y(),0)}}scale(e){return Math.max(.45,Math.min(1.5,e.width/1440))}spawn(e,t){let n=this.length,r=e.width;this.dir=t.direction===`ltr`?1:t.direction===`rtl`?-1:this.passes%2==0?Y()<.5?1:-1:-this.dir,this.x=this.dir>0?-n*.7:r+n*.7,this.front=t.layer===`random`?Y()<.5:t.layer!==`behind`;let i=e.textRest;this.targetY=i.y+t.offsetY*e.height+(Y()-.5)*e.height*.04,this.y=this.targetY+(Y()-.5)*e.height*.06,this.vx=this.dir*(t.speed*(r+2*n))/7,this.vy=0,this.yaw=this.dir>0?K:q,this.pitch=0,this.flee=0,this.pull=0,this.avoidSide=0,this.bubbleClock=.8+Y(),this.active=!0}mouthBubble(e,t,n){let[r,i]=this.mouth(),a=this.scale(e);e.emitBubble(r,i,this.vx*.3+this.facing*n*120*a+(Y()-.5)*20,-20*a,t*2.2*a)}gillBubble(e,t){let n=this.scale(e),r=this.x+this.facing*this.length*.22;e.emitBubble(r+(Y()-.5)*this.length*.1,this.y+(Y()-.5)*this.length*.15,-this.vx*.2+(Y()-.5)*120*n,(Y()-.5)*80*n,t*2.2*n)}constructor(){g(this,`active`,!1),g(this,`x`,0),g(this,`y`,0),g(this,`vx`,0),g(this,`vy`,0),g(this,`dir`,1),g(this,`yaw`,0),g(this,`pitch`,0),g(this,`roll`,0),g(this,`frame`,0),g(this,`frameCount`,1),g(this,`length`,200),g(this,`front`,!0),g(this,`effort`,1),g(this,`finAngle`,0),g(this,`finSweep`,0),g(this,`finPhase`,0),g(this,`finWork`,0),g(this,`wait`,0),g(this,`passes`,0),g(this,`cooldown`,0),g(this,`time`,0),g(this,`targetY`,0),g(this,`flee`,0),g(this,`fleeCooldown`,0),g(this,`avoidSide`,0),g(this,`pull`,0),g(this,`kissCooldown`,0),g(this,`bubbleClock`,1.5),g(this,`trailAcc`,0)}},X=class{setProfile(e){let t=this.gl;e.maxSplash!==this.profile.maxSplash&&(this.splashSprites.dispose(),this.splashSprites=new P(t,e.maxSplash)),e.maxBubbles!==this.profile.maxBubbles&&(this.bubbleSprites.dispose(),this.bubbleSprites=new P(t,e.maxBubbles)),e.maxDrops!==this.profile.maxDrops&&(this.dropSprites.dispose(),this.dropSprites=new P(t,e.maxDrops)),this.profile=e,this.resize(this.cssWidth,this.cssHeight,this.dpr,!0)}resize(e,t,n,r=!1){let i=Math.max(1,Math.round(e*n)),a=Math.max(1,Math.round(t*n));if(!r&&i===this.canvas.width&&a===this.canvas.height)return;this.cssWidth=e,this.cssHeight=t,this.dpr=n,this.canvas.width=i,this.canvas.height=a;let o=this.gl;this.disposeTargets();let s=o.LINEAR;this.compRT=S(o,i,a,this.fmtRGBA8,s);let c=this.profile.splashScale;if(this.splashRT=S(o,i*c,a*c,this.fmtRGBA16F,s),this.bubbleRT=S(o,i,a,this.fmtRGBA8,s),this.dropRT=S(o,i,a,this.fmtRGBA8,s),this.halfFloat&&this.profile.flowRes>0){let n=this.profile.flowRes,r=Math.max(8,Math.round(n*t/e));this.velocity=new N(o,n,r,this.fmtRG16F,s),this.pressureRT=new N(o,n,r,this.fmtR16F,o.NEAREST),this.divergenceRT=S(o,n,r,this.fmtR16F,o.NEAREST),this.curlRT=S(o,n,r,this.fmtR16F,o.NEAREST)}if(this.halfFloat&&this.profile.rippleRes>0){let n=this.profile.rippleRes,r=Math.max(8,Math.round(n*t/e));this.rippleRT=new N(o,n,r,this.fmtRG16F,s)}}setText(e){let t=this.gl;if(!e){this.text=null;return}t.bindTexture(t.TEXTURE_2D,this.textTex),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e.canvas),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.text={width:e.width,height:e.height,scale:e.canvas.width/e.width}}hasFluid(e){return e===`flow`&&!!this.velocity||e===`ripple`&&!!this.rippleRT}uploadHeights(e){let t=this.gl,n=e.surface;t.bindTexture(t.TEXTURE_2D,this.heightTex),this.heightWidth===n.n?t.texSubImage2D(t.TEXTURE_2D,0,0,0,n.n,1,t.RED,t.FLOAT,n.updateTotal()):(this.heightWidth=n.n,t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.R16F,n.n,1,0,t.RED,t.FLOAT,n.updateTotal()))}fullscreen(e){let t=this.gl;w(t,e,this.canvas.width,this.canvas.height),t.bindVertexArray(this.emptyVao),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null)}stepFluid(e){let t=this.gl;t.disable(t.BLEND);let n=this.cssWidth/this.cssHeight,r=-e.camDelta/this.cssHeight;if(e.cursorMode===`flow`&&this.velocity&&this.pressureRT&&this.divergenceRT&&this.curlRT){let t=this.velocity,i=t.read.texel;for(let r of e.splats)this.splat.use().tex(`uTarget`,0,t.read.texture),this.splat.f2(`uPoint`,r.x,r.y).f1(`uAspect`,n).f1(`uRadius`,r.radius*r.radius),this.splat.f3(`uValue`,[r.dx,r.dy,0]),this.fullscreen(t.write),t.swap();this.curl.use().tex(`uVelocity`,0,t.read.texture).f2(`uTexel`,i[0],i[1]),this.fullscreen(this.curlRT),this.vorticity.use().tex(`uVelocity`,0,t.read.texture).tex(`uCurl`,1,this.curlRT.texture),this.vorticity.f2(`uTexel`,i[0],i[1]).f1(`uCurlStrength`,18).f1(`uDt`,e.dt),this.fullscreen(t.write),t.swap(),this.divergence.use().tex(`uVelocity`,0,t.read.texture).f2(`uTexel`,i[0],i[1]),this.fullscreen(this.divergenceRT),this.scale.use().tex(`uSource`,0,this.pressureRT.read.texture).f1(`uFactor`,.8),this.fullscreen(this.pressureRT.write),this.pressureRT.swap(),this.pressure.use().f2(`uTexel`,i[0],i[1]).tex(`uDivergence`,1,this.divergenceRT.texture);for(let e=0;e<this.profile.pressureIters;e++)this.pressure.tex(`uPressure`,0,this.pressureRT.read.texture),this.fullscreen(this.pressureRT.write),this.pressureRT.swap();this.gradient.use().tex(`uPressure`,0,this.pressureRT.read.texture),this.gradient.tex(`uVelocity`,1,t.read.texture).f2(`uTexel`,i[0],i[1]),this.fullscreen(t.write),t.swap(),this.advect.use().tex(`uVelocity`,0,t.read.texture).tex(`uSource`,1,t.read.texture),this.advect.f1(`uDt`,e.dt).f1(`uDissipation`,Math.exp(-e.dt*1.4)),this.advect.f1(`uAspectInv`,1/n).f2(`uShift`,0,r),this.fullscreen(t.write),t.swap()}if(e.cursorMode===`ripple`&&this.rippleRT){let t=this.rippleRT;for(let r of e.splats){let e=Math.min(.6,Math.hypot(r.dx,r.dy)*.25);this.splat.use().tex(`uTarget`,0,t.read.texture),this.splat.f2(`uPoint`,r.x,r.y).f1(`uAspect`,n),this.splat.f1(`uRadius`,(r.radius*.35)**2).f3(`uValue`,[e,0,0]),this.fullscreen(t.write),t.swap()}this.rippleClock=Math.min(this.rippleClock+e.dt,.1);let i=!0;for(;this.rippleClock>=1/60;)this.rippleClock-=1/60,this.ripple.use().tex(`uState`,0,t.read.texture),this.ripple.f2(`uTexel`,t.read.texel[0],t.read.texel[1]).f1(`uDamping`,.985),this.ripple.f2(`uShift`,0,i?r:0),this.fullscreen(t.write),t.swap(),i=!1}}render(e,t){let n=this.gl;if(!this.compRT||!this.splashRT||!this.bubbleRT||!this.dropRT)return;let r=this.cssWidth,i=this.cssHeight;this.uploadHeights(e);let a=t.fish?this.fish.render(t.fish,this.dpr):null,o=this.hasFluid(t.cursorMode);o&&this.stepFluid(t),e.splash.fill(this.splashSprites,t.camY,e.wet.hanging,e.wet.hangingCount);let s=this.splashSprites.count>0;s&&(this.splashSprites.upload(),w(n,this.splashRT),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),this.splashProgram.use().f2(`uView`,r,i).f1(`uStretch`,.012),this.splashSprites.draw()),e.bubbles.fill(this.bubbleSprites,t.camY,e.scale);let c=this.bubbleSprites.count>0;c&&(this.bubbleSprites.upload(),w(n,this.bubbleRT),n.clearColor(.5,.5,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),this.lens.use().f2(`uView`,r,i).f1(`uDpr`,this.dpr).i1(`uShape`,0),this.bubbleSprites.draw()),e.drops.fill(this.dropSprites,e.scale),e.wet.appendBeads(this.dropSprites,e.body,t.camY);let l=this.dropSprites.count>0;l&&(this.dropSprites.upload(),w(n,this.dropRT),n.clearColor(.5,.5,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),this.lens.use().f2(`uView`,r,i).f1(`uDpr`,this.dpr).i1(`uShape`,1),this.dropSprites.draw()),n.disable(n.BLEND);let u=e.body,d=this.composite.use();d.f2(`uView`,r,i).f1(`uDpr`,this.dpr).f1(`uScale`,e.scale).f1(`uTime`,t.time),d.f1(`uCamY`,t.camY).f1(`uSurfaceY`,e.surface.restY-t.camY),d.tex(`uHeight`,0,this.heightTex),d.tex(`uText`,1,this.textTex).f1(`uHasText`,+!!this.text).f1(`uShapeOriginal`,+!!t.shapeOriginal),d.f2(`uTextPos`,u.x,u.y-t.camY),d.f2(`uTextHalf`,(this.text?.width??2)/2,(this.text?.height??2)/2),d.f2(`uTextRot`,Math.cos(u.a),Math.sin(u.a)).f1(`uWet`,t.wet),d.f1(`uTextLod`,Math.max(0,Math.log2((this.text?.scale??1)/this.dpr))),d.f4(`uTextColor`,...t.textColor).f4(`uBg`,...t.background).f3(`uTint`,t.tint),d.f1(`uTintStrength`,t.tintStrength).f1(`uRefraction`,t.refraction),d.f1(`uCaustics`,t.caustics).f1(`uHighlights`,t.highlights).f1(`uSurfaceLine`,t.surfaceLine),d.tex(`uSplash`,2,this.splashRT.texture).f1(`uHasSplash`,+!!s),d.f2(`uSplashTexel`,this.splashRT.texel[0]*1.5,this.splashRT.texel[1]*1.5),d.tex(`uBubbles`,3,this.bubbleRT.texture).f1(`uHasBubbles`,+!!c);let f=0;o&&t.cursorMode===`flow`&&this.velocity?(f=1,d.tex(`uDistort`,4,this.velocity.read.texture)):o&&t.cursorMode===`ripple`&&this.rippleRT?(f=2,d.tex(`uDistort`,4,this.rippleRT.read.texture),d.f2(`uDistortTexel`,this.rippleRT.read.texel[0],this.rippleRT.read.texel[1])):d.tex(`uDistort`,4,null),d.i1(`uDistortMode`,f),d.tex(`uFish`,5,a?.texture??null).f1(`uHasFish`,+!!a).f1(`uFishFront`,+!!t.fishFront),a&&d.f4(`uFishRect`,a.x,a.y,a.width,a.height);let p=t.chroma,m=p.spectral?this.profile.chromaTaps:3;d.f1(`uChromaWater`,p.water*.22).f1(`uChromaSplash`,p.splash*.3),d.f1(`uChromaBubbles`,p.bubbles*.3).f1(`uChromaLine`,p.waterline).i1(`uChromaTaps`,m);let h=l||p.lens>.001;if(this.fullscreen(h?this.compRT:null),h){let n=this.glass.use();n.tex(`uComp`,0,this.compRT.texture).tex(`uDrops`,1,this.dropRT.texture).f1(`uHasDrops`,+!!l),n.f2(`uView`,r,i).f1(`uScale`,e.scale).f1(`uDpr`,this.dpr),n.f1(`uRefraction`,t.refraction).f1(`uHighlights`,t.highlights),n.f1(`uChromaDrops`,p.drops*.35).f1(`uChromaLens`,p.lens).i1(`uChromaTaps`,m),this.fullscreen(null)}}disposeTargets(){let e=this.gl;C(e,this.compRT),C(e,this.splashRT),C(e,this.bubbleRT),C(e,this.dropRT),C(e,this.divergenceRT),C(e,this.curlRT),this.velocity?.dispose(e),this.pressureRT?.dispose(e),this.rippleRT?.dispose(e),this.compRT=this.splashRT=this.bubbleRT=this.dropRT=this.divergenceRT=this.curlRT=null,this.velocity=this.pressureRT=this.rippleRT=null}dispose(){let e=this.gl;this.disposeTargets();for(let e of[this.composite,this.glass,this.splashProgram,this.lens,this.advect,this.splat,this.curl,this.vorticity,this.divergence,this.pressure,this.gradient,this.scale,this.ripple])e.dispose();this.splashSprites.dispose(),this.bubbleSprites.dispose(),this.dropSprites.dispose(),this.fish.dispose(),e.deleteTexture(this.heightTex),e.deleteTexture(this.textTex),e.deleteVertexArray(this.emptyVao),e.getExtension(`WEBGL_lose_context`)?.loseContext()}constructor(e,t){g(this,`canvas`,void 0),g(this,`gl`,void 0),g(this,`halfFloat`,void 0),g(this,`cssWidth`,void 0),g(this,`cssHeight`,void 0),g(this,`dpr`,void 0),g(this,`profile`,void 0),g(this,`fmtRGBA8`,void 0),g(this,`fmtRGBA16F`,void 0),g(this,`fmtRG16F`,void 0),g(this,`fmtR16F`,void 0),g(this,`emptyVao`,void 0),g(this,`composite`,void 0),g(this,`glass`,void 0),g(this,`splashProgram`,void 0),g(this,`lens`,void 0),g(this,`advect`,void 0),g(this,`splat`,void 0),g(this,`curl`,void 0),g(this,`vorticity`,void 0),g(this,`divergence`,void 0),g(this,`pressure`,void 0),g(this,`gradient`,void 0),g(this,`scale`,void 0),g(this,`ripple`,void 0),g(this,`compRT`,void 0),g(this,`splashRT`,void 0),g(this,`bubbleRT`,void 0),g(this,`dropRT`,void 0),g(this,`velocity`,void 0),g(this,`pressureRT`,void 0),g(this,`divergenceRT`,void 0),g(this,`curlRT`,void 0),g(this,`rippleRT`,void 0),g(this,`rippleClock`,void 0),g(this,`heightTex`,void 0),g(this,`heightWidth`,void 0),g(this,`textTex`,void 0),g(this,`text`,void 0),g(this,`fish`,void 0),g(this,`splashSprites`,void 0),g(this,`bubbleSprites`,void 0),g(this,`dropSprites`,void 0),this.canvas=e,this.cssWidth=1,this.cssHeight=1,this.dpr=1,this.compRT=null,this.splashRT=null,this.bubbleRT=null,this.dropRT=null,this.velocity=null,this.pressureRT=null,this.divergenceRT=null,this.curlRT=null,this.rippleRT=null,this.rippleClock=0,this.heightWidth=0,this.text=null;let n=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:`high-performance`});if(!n)throw Error(`WebGL2 is not available`);this.gl=n,this.profile=t,this.halfFloat=!!n.getExtension(`EXT_color_buffer_float`),n.getExtension(`OES_texture_float_linear`),this.fmtRGBA8={internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE},this.fmtRGBA16F=this.halfFloat?{internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT}:this.fmtRGBA8,this.fmtRG16F={internalFormat:n.RG16F,format:n.RG,type:n.HALF_FLOAT},this.fmtR16F={internalFormat:n.R16F,format:n.RED,type:n.HALF_FLOAT},this.emptyVao=n.createVertexArray(),this.composite=new M(n,W,Be),this.glass=new M(n,W,Ve),this.splashProgram=new M(n,Ie,Le),this.lens=new M(n,Re,ze),this.advect=new M(n,W,He),this.splat=new M(n,W,Ue),this.curl=new M(n,W,We),this.vorticity=new M(n,W,Ge),this.divergence=new M(n,W,Ke),this.pressure=new M(n,W,qe),this.gradient=new M(n,W,Je),this.scale=new M(n,W,Ye),this.ripple=new M(n,W,Xe),this.fish=new $e(n),this.heightTex=n.createTexture(),this.textTex=n.createTexture(),this.splashSprites=new P(n,t.maxSplash),this.bubbleSprites=new P(n,t.maxBubbles),this.dropSprites=new P(n,t.maxDrops)}},tt=[`shape`,`svgSource`,`text`,`fontFamily`,`fontWeight`,`fontStyle`,`fontSize`,`fitWidth`,`letterSpacing`,`lineHeight`],nt=class{setOptions(e){let t=this.options;this.options={...t,...e};let n=this.options;n.quality!==t.quality&&this.setQuality(n.quality===`auto`?_():n.quality),this.updateColors(),this.sim.layout(this.width,this.height,n,this.profile),tt.some(e=>n[e]!==t[e])&&this.rebuildText(),this.loadFish(),this.requestStaticRender()}resize(e,t){if(e<2||t<2)return;let n=e!==this.width||t!==this.height;this.width=e,this.height=t;let r=this.profile;this.dpr=T(e,t,r.dprCap,r.maxPixels,r.minDpr),this.renderer.resize(e,t,this.dpr),this.sim.layout(e,t,this.options,this.profile),n&&(this.sim.body.phase===`hero`&&this.sim.body.placeAtHero(),this.rebuildText()),this.camY=this.sim.dive*O(this.camP),this.requestStaticRender()}setScroll(e){this.scrollY=e,this.scrollKnown||(this.scrollKnown=!0,this.options.startOn===`scroll`&&e>this.options.triggerOffset&&(this.triggered=!0,this.camP=this.scrollTarget(),this.camY=this.sim.dive*O(this.camP),this.sim.body.placeAtRest(),this.wantFish()))}pointerMove(e,t){this.rawPointer.x=e,this.rawPointer.y=t,this.rawPointer.has||(this.lastPointer.x=e,this.lastPointer.y=t),this.rawPointer.has=!0,this.rawPointer.moved=!0,this.rawPointer.idle=0}pointerLeave(){this.rawPointer.has=!1}setVisible(e){this.visible=e,e?this.start():this.stop()}setStatic(e){if(this.staticProgress=e,e===null){this.start();return}this.stop(),this.wantFish(),this.requestStaticRender()}replay(){this.sim.reset(),this.fish.reset(),this.triggered=!1,this.camP=0,this.camY=0}stats(){return{fps:this.fps,quality:this.qualityName,splash:this.sim.splash.count,bubbles:this.sim.bubbles.count,drops:this.sim.drops.count,phase:this.sim.body.phase,fish:this.fish.active?{x:this.fish.x,y:this.fish.y-this.camY,vx:this.fish.vx,front:this.fish.front}:null}}start(){this.running||this.staticProgress!==null||!this.visible||(this.running=!0,this.lastFrame=performance.now(),this.raf=requestAnimationFrame(this.frame),this.schedulePrefetch())}stop(){this.running=!1,cancelAnimationFrame(this.raf)}destroy(){this.stop(),i.clearTimeout(this.prefetchTimer),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.onContextRestored),typeof document<`u`&&document.fonts&&document.fonts.removeEventListener(`loadingdone`,this.onFontsLoaded),i.clearTimeout(this.fontTimer),this.renderer.dispose()}setQuality(e){e!==this.qualityName&&(this.qualityName=e,this.profile=A[e],this.sim.setProfile(this.profile),this.renderer.setProfile(this.profile),this.resize(this.width,this.height))}updateColors(){let e=this.options;this.colors.text=v(e.textColor,[0,0,0,1]),this.colors.bg=v(e.background,[1,1,1,1]),this.colors.tint=y(e.waterTint,[.25,.65,.84])}scrollTarget(){let e=this.options;return e.startOn===`load`?this.triggered?Math.max(0,Math.min(1,e.startDive)):0:Math.max(0,Math.min(1,this.scrollY/Math.max(1,e.scrollDistance)))}textStyle(){let e=this.options;return{text:e.text,fontFamily:e.fontFamily,fontWeight:e.fontWeight,fontStyle:e.fontStyle,fontSize:e.fontSize,letterSpacing:e.letterSpacing,lineHeight:e.lineHeight}}rebuildText(){if(typeof document>`u`||this.width<2)return;if(this.options.shape===`svg`){this.rebuildSvg();return}let e=this.textStyle(),t=JSON.stringify([e,this.options.fitWidth,this.width,this.dpr]);if(t===this.textKey)return;let n=JSON.stringify(e);n!==this.fontStyleKey&&(this.fontStyleKey=n,this.fontRetries=0),this.textKey=t;let r=++this.textVersion,i=()=>{if(r!==this.textVersion)return;let t=this.options,n={...e};t.fitWidth>0&&(n.fontSize=fe(e,this.width*t.fitWidth));let i=pe(n,this.dpr*1.5);this.sim.setRaster(i),this.renderer.setText(i),this.requestStaticRender()};i(),ue(e).then(()=>{i(),this.markReady(),this.watchFont(e,r)})}rebuildSvg(){let e=this.options,t=e.svgSource.trim(),n=JSON.stringify([`svg`,t,e.fitWidth,this.width,this.height,this.dpr]);if(n===this.textKey)return;this.textKey=n;let r=++this.textVersion,i=e=>{r===this.textVersion&&(this.sim.setRaster(e),this.renderer.setText(e),this.markReady(),this.requestStaticRender())};if(!t){i(null);return}he(t).then(t=>{let n=e.fitWidth>0?e.fitWidth:.5;i(_e(t,this.width*n,this.height*.45,this.dpr*1.5))}).catch(()=>i(null))}watchFont(e,t){i.clearTimeout(this.fontTimer),!(le(e)===!0||this.fontRetries>=12)&&(this.fontTimer=i.setTimeout(()=>{t===this.textVersion&&(this.fontRetries++,this.textKey=``,this.rebuildText())},400))}markReady(){this.readyState===`waiting`&&(this.readyState=`pending`,!this.running&&this.staticProgress===null&&this.width>1?this.renderFrame(0,0):this.staticProgress!==null&&this.requestStaticRender())}requestStaticRender(){if(this.staticProgress===null||this.width<2)return;let e=this.options,t=this.staticProgress>.5,n=e.startOn===`load`?t?Math.max(0,Math.min(1,e.startDive)):0:this.staticProgress;this.sim.reset(),this.camP=n,this.camY=this.sim.dive*O(n),this.sim.camY=this.camY,this.sim.followCamera(O(n)),this.fish.reset(),t&&(this.sim.body.placeAtRest(),this.fishReady()&&this.fish.pose(this.fishWorld(),this.fishSettings())),this.renderFrame(0,0)}tick(e){this.time+=e;let t=this.options,n=this.sim,r=n.body,i=this.scrollTarget();this.camP+=(i-this.camP)*(1-Math.exp(-e*7));let a=n.dive*O(this.camP),o=a-this.camY;this.camY=a,n.camY=a;let s=t.startOn===`load`;if(!this.triggered&&(s?this.time>=t.startDelay:this.scrollY>t.triggerOffset)?(this.triggered=!0,this.wantFish(),this.reducedMotion?r.placeAtRest():r.drop(t.tumble)):!s&&this.triggered&&this.scrollY<t.triggerOffset*.5&&t.scrollBack!==`stay`&&(this.triggered=!1,t.scrollBack===`reset`||this.reducedMotion?(n.reset(),this.fish.reset()):r.lift()),this.updatePointer(e),n.followCamera(O(this.camP)),n.step(e,t,this.pointer),this.fishReady()&&!this.reducedMotion){let t=this.fishAssets.model;this.fish.update(e,this.fishWorld(),this.fishSettings(),t.fps,t.frameCount)}this.collectSplats(),this.renderFrame(e,o)}updatePointer(e){let t=this.rawPointer,n=this.pointer;if(t.idle+=e,n.inside=t.has,!t.has){n.vx*=.8,n.vy*=.8;return}let r=(t.x-this.lastPointer.x)/e,i=(t.y-this.lastPointer.y)/e,a=.45;n.vx+=(r-n.vx)*a,n.vy+=(i-n.vy)*a,n.x=t.x,n.y=t.y,this.lastPointer.x=t.x,this.lastPointer.y=t.y}collectSplats(){this.splats.length=0;let e=this.options;if(e.cursorMode===`off`)return;let t=this.sim,n=this.height,r=this.width,i=this.pointer;if(i.inside&&this.rawPointer.moved){this.rawPointer.moved=!1;let a=t.surface.worldY(i.x)-this.camY,o=Math.hypot(i.vx,i.vy);if(i.y>a+4&&o>5){let t=.55*e.cursorStrength;this.splats.push({x:i.x/r,y:1-i.y/n,dx:i.vx/n*t,dy:-i.vy/n*t,radius:e.cursorRadius/n})}}let a=this.fish;if(a.active&&this.fishReady()&&e.fishWake>0){let t=e.fishWake,i=a.length*(a.front?1:G),[o,s]=a.tail(),c=Math.hypot(a.vx,a.vy);if(e.cursorMode===`flow`){this.splats.push({x:a.x/r,y:1-(a.y-this.camY)/n,dx:a.vx/n*.15*t,dy:-a.vy/n*.15*t,radius:i*.3/n});let e=i*1.6*a.effort/n*Math.sin(a.tailPhase);this.splats.push({x:o/r,y:1-(s-this.camY)/n,dx:-a.facing*c*.3/n*t,dy:e*.3*t,radius:i*.15/n})}else{let e=Math.abs(Math.sin(a.tailPhase));this.splats.push({x:o/r,y:1-(s-this.camY)/n,dx:c*(.4+e)/n*.5*t,dy:0,radius:i*.2/n})}}let o=t.body,s=Math.hypot(o.vx,o.vy);if(e.cursorMode===`flow`&&o.submerged>.3&&s>40)for(let e=-1;e<=1;e++){let[t,i]=o.toWorld(e*o.hw*.6,-o.hh*.8);this.splats.push({x:t/r,y:1-(i-this.camY)/n,dx:o.vx/n*.35,dy:-o.vy/n*.35,radius:o.hh*1.4/n})}}renderFrame(e,t){this.drawFrame(e,t),this.readyState===`pending`&&(this.readyState=`done`,this.onReady?.())}drawFrame(e,t){let n=this.options;this.renderer.render(this.sim,{time:this.time,dt:e,camY:this.camY,camDelta:t,textColor:this.colors.text,background:this.colors.bg,tint:this.colors.tint,tintStrength:n.tintStrength,refraction:n.refraction,caustics:n.caustics,highlights:n.highlights,surfaceLine:n.surfaceLine,cursorMode:n.cursorMode,splats:this.splats,shapeOriginal:n.shape===`svg`&&n.svgColors===`original`,fish:this.fishReady()&&this.fish.active?{x:this.fish.x,y:this.fish.y-this.camY,length:this.fish.length*(this.fish.front?1:G),yaw:this.fish.yaw,pitch:this.fish.pitch,roll:this.fish.roll,frame:this.fish.frame,finAngle:this.fish.finAngle,finSweep:this.fish.finSweep,water:this.colors.tint,haze:(this.fish.front?.08:.22)*Math.min(1,n.tintStrength*2.5)}:null,fishFront:this.fish.front,wet:this.sim.wet.active?n.wetSheen*this.sim.wet.water:0,chroma:{water:n.chromaAmount*n.chromaWater,splash:n.chromaAmount*n.chromaSplash,drops:n.chromaAmount*n.chromaDrops,bubbles:n.chromaAmount*n.chromaBubbles,waterline:n.chromaAmount*n.chromaWaterline,lens:n.chromaAmount*n.chromaLens,spectral:n.chromaSpectral}})}trackPerformance(e){let t=this.frameTimes;if(t.push(e),t.length<90)return;let n=t.reduce((e,t)=>e+t,0)/t.length;t.length=0,this.fps=Math.round(1/n),!(this.options.quality!==`auto`||this.time<3)&&(n>.026&&this.qualityName===`high`?this.setQuality(`medium`):n>.03&&this.qualityName===`medium`&&this.setQuality(`low`))}wantFish(){this.fishWanted||(this.fishWanted=!0,i.clearTimeout(this.prefetchTimer),this.loadFish())}schedulePrefetch(){if(this.fishWanted||this.prefetchTimer||i===void 0)return;let e=()=>{let e=i.requestIdleCallback;e?e(()=>this.wantFish(),{timeout:2500}):this.wantFish()};this.prefetchTimer=i.setTimeout(()=>{document.readyState===`complete`?e():i.addEventListener(`load`,e,{once:!0})},1200)}fishReady(){return this.options.fish&&!!this.fishAssets&&this.renderer.fish.ready}fishSettings(){let e=this.options;return{size:e.fishSize,speed:e.fishSpeed,delay:e.fishDelay,offsetY:e.fishOffsetY,direction:e.fishDirection,repeat:e.fishRepeat,reaction:e.fishReaction,layer:e.fishLayer,bubbles:e.fishBubbles}}fishWorld(){let e=this.sim,t=e.body,n=t.phase===`falling`&&t.settle>.9;return{width:this.width,height:this.height,camY:this.camY,surfaceAt:t=>e.surface.worldY(t),textRest:n||this.staticProgress!==null?{x:t.restX,y:t.restY,halfWidth:t.hw}:null,pointer:this.pointer,emitBubble:(t,n,r,i,a)=>e.bubbles.emit(t,n,r,i,a)}}loadFish(){let e=this.options;if(!this.fishWanted)return;let t=e.fish&&e.fishModel&&e.fishColor?[e.fishModel,e.fishColor,e.fishNormal].join(`|`):``;if(t!==this.fishKey){if(this.fishKey=t,!t){this.fishAssets=null,this.renderer.fish.setModel(null),this.fish.reset();return}Promise.all([Se(e.fishModel),E(e.fishColor),e.fishNormal?E(e.fishNormal,!0).catch(()=>null):null]).then(([e,n,r])=>{if(t!==this.fishKey){n instanceof HTMLImageElement||n.close(),r&&!(r instanceof HTMLImageElement)&&r.close();return}this.fishAssets={key:t,model:e},this.renderer.fish.setModel(e),this.renderer.fish.setTextures(n,r),this.requestStaticRender()}).catch(()=>{t===this.fishKey&&(this.fishAssets=null)})}}constructor(e,t={}){g(this,`canvas`,void 0),g(this,`options`,void 0),g(this,`onReady`,void 0),g(this,`readyState`,void 0),g(this,`renderer`,void 0),g(this,`sim`,void 0),g(this,`profile`,void 0),g(this,`qualityName`,void 0),g(this,`width`,void 0),g(this,`height`,void 0),g(this,`dpr`,void 0),g(this,`raf`,void 0),g(this,`running`,void 0),g(this,`visible`,void 0),g(this,`lastFrame`,void 0),g(this,`time`,void 0),g(this,`camP`,void 0),g(this,`camY`,void 0),g(this,`scrollY`,void 0),g(this,`scrollKnown`,void 0),g(this,`triggered`,void 0),g(this,`textKey`,void 0),g(this,`textVersion`,void 0),g(this,`fontRetries`,void 0),g(this,`fontTimer`,void 0),g(this,`fontStyleKey`,void 0),g(this,`pointer`,void 0),g(this,`rawPointer`,void 0),g(this,`lastPointer`,void 0),g(this,`splats`,void 0),g(this,`colors`,void 0),g(this,`staticProgress`,void 0),g(this,`reducedMotion`,void 0),g(this,`fish`,void 0),g(this,`fishAssets`,void 0),g(this,`fishKey`,void 0),g(this,`fishWanted`,void 0),g(this,`prefetchTimer`,void 0),g(this,`frameTimes`,void 0),g(this,`skipFrame`,void 0),g(this,`fps`,void 0),g(this,`onFontsLoaded`,void 0),g(this,`frame`,void 0),g(this,`onContextLost`,void 0),g(this,`onContextRestored`,void 0),this.canvas=e,this.onReady=null,this.readyState=`waiting`,this.width=1,this.height=1,this.dpr=1,this.raf=0,this.running=!1,this.visible=!0,this.lastFrame=0,this.time=0,this.camP=0,this.camY=0,this.scrollY=0,this.scrollKnown=!1,this.triggered=!1,this.textKey=``,this.textVersion=0,this.fontRetries=0,this.fontTimer=0,this.fontStyleKey=``,this.pointer={x:0,y:0,vx:0,vy:0,inside:!1},this.rawPointer={x:0,y:0,has:!1,moved:!1,idle:0},this.lastPointer={x:0,y:0},this.splats=[],this.colors={text:[0,0,0,1],bg:[1,1,1,1],tint:[.25,.65,.84]},this.staticProgress=null,this.reducedMotion=!1,this.fish=new et,this.fishAssets=null,this.fishKey=``,this.fishWanted=!1,this.prefetchTimer=0,this.frameTimes=[],this.skipFrame=!1,this.fps=0,this.onFontsLoaded=()=>{this.textKey=``,this.rebuildText()},this.frame=e=>{if(!this.running)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(1/30,Math.max(.001,(e-this.lastFrame)/1e3));this.lastFrame=e;let n=this.sim.isCalm()&&!this.fish.active&&this.rawPointer.idle>1.5&&Math.abs(this.camP-this.scrollTarget())<.001;if(n&&(this.skipFrame=!this.skipFrame,this.skipFrame))return;let r=n?Math.min(1/30,t*2):t;this.tick(r),this.trackPerformance(t)},this.onContextLost=e=>{e.preventDefault(),this.stop()},this.onContextRestored=()=>{this.renderer=new X(this.canvas,this.profile),this.renderer.resize(this.width,this.height,this.dpr,!0),this.textKey=``,this.rebuildText(),this.fishAssets=null,this.fishKey=``,this.loadFish(),this.start()},this.options={...k,...t},this.qualityName=this.options.quality===`auto`?_():this.options.quality,this.profile=A[this.qualityName],this.renderer=new X(e,this.profile),this.sim=new Fe(this.profile),i!==void 0&&i.matchMedia&&(this.reducedMotion=i.matchMedia(`(prefers-reduced-motion: reduce)`).matches),this.updateColors(),e.addEventListener(`webglcontextlost`,this.onContextLost),e.addEventListener(`webglcontextrestored`,this.onContextRestored),typeof document<`u`&&document.fonts&&document.fonts.addEventListener(`loadingdone`,this.onFontsLoaded)}},Z={fade:!0,duration:.6,indicator:`bar`,color:`rgba(11, 11, 12, 0.5)`,maxWait:4},rt=.35,it=`@keyframes wp-preloader-in{from{opacity:0}to{opacity:1}}@keyframes wp-preloader-sweep{from{transform:translateX(-100%)}to{transform:translateX(250%)}}`,Q={model:`./IMPuzHwvFnJRkiBY15c5sbydCgA.bin`,color:`./pS8LzCH1PxsXt6GDE12WG5Od4.webp`,normal:`./7XOxoj17w3sTq3z6yIxmUKlrA.webp`},$=k,at={position:`absolute`,width:1,height:1,margin:-1,padding:0,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`,border:0},f(je,{content:{type:h.Enum,title:`Content`,defaultValue:$.shape,options:[`text`,`svg`],optionTitles:[`Text`,`SVG`],displaySegmentedControl:!0},svgFile:{type:h.File,title:`SVG File`,allowedFileTypes:[`svg`],hidden:e=>e.content!==`svg`},svgCode:{type:h.String,title:`SVG Code`,description:`Paste <svg> markup. Used instead of the file when filled.`,placeholder:`<svg …>…</svg>`,defaultValue:``,displayTextArea:!0,hidden:e=>e.content!==`svg`},svgColors:{type:h.Enum,title:`SVG Colors`,defaultValue:$.svgColors,options:[`original`,`tint`],optionTitles:[`Original`,`Tint`],displaySegmentedControl:!0,hidden:e=>e.content!==`svg`},text:{type:h.String,title:`Text`,description:`The headline. With an SVG it becomes the accessible name (SEO / screen readers).`,defaultValue:$.text,displayTextArea:!0},font:{type:h.Font,title:`Font`,hidden:e=>e.content===`svg`,controls:`extended`,defaultFontType:`sans-serif`,defaultValue:{fontSize:`140px`,variant:`Extra Bold`,letterSpacing:`-0.03em`,lineHeight:`1em`}},fitWidth:{type:h.Number,title:`Fit Width`,description:`Scales the text or SVG to this share of the width (SVGs are also capped at 45% of the height). 0 uses the font size.`,defaultValue:$.fitWidth*100,min:0,max:100,step:1,unit:`%`},textColor:{type:h.Color,title:`Text Color`,description:`Also paints the SVG when SVG Colors is set to Tint.`,defaultValue:$.textColor},placement:{type:h.Object,title:`Placement`,icon:`object`,controls:{x:{type:h.Number,title:`X`,defaultValue:50,min:0,max:100,unit:`%`},start:{type:h.Number,title:`Hero Y`,defaultValue:42,min:0,max:100,unit:`%`},rest:{type:h.Number,title:`Rest Y`,defaultValue:55,min:0,max:100,unit:`%`}}},water:{type:h.Object,title:`Water`,icon:`color`,controls:{background:{type:h.Color,title:`Background`,defaultValue:$.background},tint:{type:h.Color,title:`Tint`,defaultValue:$.waterTint},tintStrength:{type:h.Number,title:`Tint Amount`,defaultValue:$.tintStrength*100,min:0,max:100,unit:`%`},start:{type:h.Number,title:`Level Start`,defaultValue:$.waterStart*100,min:10,max:100,unit:`%`},end:{type:h.Number,title:`Level End`,defaultValue:$.waterEnd*100,min:-50,max:100,unit:`%`},surfaceLine:{type:h.Number,title:`Surface Line`,defaultValue:$.surfaceLine,min:0,max:1,step:.05},swell:{type:h.Number,title:`Swell`,description:`Height of the gentle waves that keep the surface alive. 0 = still water.`,defaultValue:$.swell,min:0,max:40,step:.5,unit:`px`},swellLength:{type:h.Number,title:`Swell Size`,defaultValue:$.swellLength,min:60,max:1500,step:10,unit:`px`},swellSpeed:{type:h.Number,title:`Swell Speed`,defaultValue:$.swellSpeed,min:0,max:4,step:.05},refraction:{type:h.Number,title:`Refraction`,defaultValue:$.refraction,min:0,max:2,step:.05},caustics:{type:h.Number,title:`Caustics`,defaultValue:$.caustics,min:0,max:1,step:.05},highlights:{type:h.Number,title:`Highlights`,defaultValue:$.highlights,min:0,max:1,step:.05}}},chromatic:{type:h.Object,title:`Chromatic`,icon:`effect`,controls:{amount:{type:h.Number,title:`Amount`,defaultValue:$.chromaAmount,min:0,max:3,step:.05},underwater:{type:h.Number,title:`Underwater`,defaultValue:$.chromaWater,min:0,max:3,step:.05},splash:{type:h.Number,title:`Splash`,defaultValue:$.chromaSplash,min:0,max:3,step:.05},drops:{type:h.Number,title:`Glass Drops`,defaultValue:$.chromaDrops,min:0,max:3,step:.05},bubbles:{type:h.Number,title:`Bubbles`,defaultValue:$.chromaBubbles,min:0,max:3,step:.05},waterline:{type:h.Number,title:`Waterline`,defaultValue:$.chromaWaterline,min:0,max:3,step:.05},lens:{type:h.Number,title:`Lens Edges`,defaultValue:$.chromaLens,min:0,max:3,step:.05},spectral:{type:h.Boolean,title:`Spectrum`,description:`Smooth rainbow (more samples) instead of a plain RGB split.`,defaultValue:$.chromaSpectral}}},scroll:{type:h.Object,title:`Scroll`,icon:`interaction`,controls:{start:{type:h.Enum,title:`Start`,description:`On Load drops the headline after Delay without scrolling (404 pages, short pages).`,defaultValue:$.startOn,options:[`scroll`,`load`],optionTitles:[`On Scroll`,`On Load`],displaySegmentedControl:!0},trigger:{type:h.Number,title:`Drop After`,defaultValue:$.triggerOffset,min:0,max:1e3,unit:`px`},distance:{type:h.Number,title:`Dive Length`,defaultValue:$.scrollDistance,min:100,max:4e3,step:10,unit:`px`},back:{type:h.Enum,title:`Scroll Up`,defaultValue:$.scrollBack,options:[`rise`,`reset`,`stay`],optionTitles:[`Float Up`,`Reset`,`Stay`]},delay:{type:h.Number,title:`Delay`,description:`On Load: seconds on screen before the drop.`,defaultValue:$.startDelay,min:0,max:10,step:.1,unit:`s`},dive:{type:h.Number,title:`Dive`,description:`On Load: how far the view follows the headline down (0 = the water stays put).`,defaultValue:$.startDive*100,min:0,max:100,unit:`%`}}},physics:{type:h.Object,title:`Physics`,icon:`effect`,controls:{gravity:{type:h.Number,title:`Gravity`,defaultValue:$.gravity,min:300,max:6e3,step:50},tumble:{type:h.Number,title:`Tumble`,defaultValue:$.tumble,min:0,max:1,step:.05},sinkSpeed:{type:h.Number,title:`Settle Speed`,defaultValue:$.sinkSpeed,min:.2,max:3,step:.05},splash:{type:h.Number,title:`Splash`,defaultValue:$.splash,min:0,max:2,step:.05},waves:{type:h.Number,title:`Waves`,defaultValue:$.waves,min:0,max:2,step:.05},waveDamping:{type:h.Number,title:`Wave Damping`,defaultValue:$.waveDamping,min:.1,max:3,step:.05}}},bubbles:{type:h.Object,title:`Bubbles`,icon:`effect`,controls:{amount:{type:h.Number,title:`Amount`,defaultValue:$.bubbles,min:0,max:2,step:.05},residualTime:{type:h.Number,title:`Fizz Time`,defaultValue:$.residualTime,min:0,max:30,step:.5,unit:`s`}}},wet:{type:h.Object,title:`Wet Text`,icon:`effect`,controls:{drips:{type:h.Number,title:`Drips`,description:`Water running off the headline when it comes back up.`,defaultValue:$.wetDrips,min:0,max:2,step:.05},dripTime:{type:h.Number,title:`Drip Time`,defaultValue:$.wetDripTime,min:1,max:30,step:.5,unit:`s`},beads:{type:h.Number,title:`Beads`,description:`Droplets clinging to the letters; big ones slide down and drip.`,defaultValue:$.wetBeads,min:0,max:2,step:.05},sheen:{type:h.Number,title:`Sheen`,defaultValue:$.wetSheen,min:0,max:1,step:.05}}},glass:{type:h.Object,title:`Glass Drops`,icon:`boolean`,controls:{enabled:{type:h.Boolean,title:`Enabled`,defaultValue:$.glassDrops},amount:{type:h.Number,title:`Amount`,defaultValue:$.glassAmount,min:0,max:1,step:.05},dryTime:{type:h.Number,title:`Dry Time`,defaultValue:$.dryTime,min:1,max:60,step:1,unit:`s`}}},cursor:{type:h.Object,title:`Cursor`,icon:`interaction`,controls:{mode:{type:h.Enum,title:`Mode`,defaultValue:$.cursorMode,options:[`flow`,`ripple`,`off`],optionTitles:[`Flow`,`Ripple`,`Off`],displaySegmentedControl:!0},strength:{type:h.Number,title:`Strength`,defaultValue:$.cursorStrength,min:0,max:3,step:.05},radius:{type:h.Number,title:`Radius`,defaultValue:$.cursorRadius,min:10,max:300,unit:`px`}}},fish:{type:h.Object,title:`Fish`,icon:`effect`,controls:{enabled:{type:h.Boolean,title:`Enabled`,defaultValue:$.fish},size:{type:h.Number,title:`Size`,defaultValue:$.fishSize*100,min:5,max:60,unit:`%`},speed:{type:h.Number,title:`Speed`,defaultValue:$.fishSpeed,min:.2,max:3,step:.05},delay:{type:h.Number,title:`Delay`,defaultValue:$.fishDelay,min:0,max:15,step:.1,unit:`s`},offset:{type:h.Number,title:`Depth`,description:`Swim height relative to the resting headline (+ = below).`,defaultValue:$.fishOffsetY*100,min:-50,max:50,unit:`%`},direction:{type:h.Enum,title:`Direction`,defaultValue:$.fishDirection,options:[`random`,`ltr`,`rtl`],optionTitles:[`Random`,`Left → Right`,`Right → Left`]},repeat:{type:h.Number,title:`Repeat`,description:`Seconds between passes. 0 = swims by once.`,defaultValue:$.fishRepeat,min:0,max:60,step:.5,unit:`s`},layer:{type:h.Enum,title:`Layer`,description:`Random picks a side of the headline for every pass. Behind passes are a bit smaller and hazier.`,defaultValue:$.fishLayer,options:[`random`,`front`,`behind`],optionTitles:[`Random`,`In Front`,`Behind`],displaySegmentedControl:!0},reaction:{type:h.Enum,title:`Cursor`,description:`The fish always crosses the screen; the cursor only changes its height. Afraid: passes above or below it. Curious: rises or dips to meet it.`,defaultValue:$.fishReaction,options:[`flee`,`curious`,`ignore`],optionTitles:[`Afraid`,`Curious`,`Ignore`],displaySegmentedControl:!0},wake:{type:h.Number,title:`Wake`,description:`How much the fish stirs the water (uses the Cursor mode: flow or ripple).`,defaultValue:$.fishWake,min:0,max:2,step:.05},bubbles:{type:h.Number,title:`Bubbles`,defaultValue:$.fishBubbles,min:0,max:2,step:.05}}},fishModel:{type:h.File,title:`Fish Model`,description:`Baked .bin from scripts/export-fish.py. Empty uses the bundled red snapper.`,allowedFileTypes:[`bin`],hidden:e=>e.fish?.enabled===!1},fishTexture:{type:h.File,title:`Fish Texture`,allowedFileTypes:[`webp`,`png`,`jpg`,`jpeg`],hidden:e=>e.fish?.enabled===!1},fishNormal:{type:h.File,title:`Fish Normal`,description:`Normal map with roughness in the blue channel (optional).`,allowedFileTypes:[`webp`,`png`,`jpg`,`jpeg`],hidden:e=>e.fish?.enabled===!1},preloader:{type:h.Object,title:`Preloader`,icon:`effect`,controls:{fade:{type:h.Boolean,title:`Fade In`,description:`Hidden until the headline is drawn with its real font (or the SVG is ready), then fades in.`,defaultValue:Z.fade},duration:{type:h.Number,title:`Duration`,defaultValue:Z.duration,min:0,max:3,step:.05,unit:`s`},indicator:{type:h.Enum,title:`Indicator`,description:`A thin bar in the middle, only if loading takes a moment.`,defaultValue:Z.indicator,options:[`bar`,`none`],optionTitles:[`Bar`,`None`],displaySegmentedControl:!0},color:{type:h.Color,title:`Bar Color`,defaultValue:Z.color},maxWait:{type:h.Number,title:`Max Wait`,description:`Shows the component anyway after this long.`,defaultValue:Z.maxWait,min:.5,max:10,step:.5,unit:`s`}}},quality:{type:h.Enum,title:`Quality`,defaultValue:$.quality,options:[`auto`,`high`,`medium`,`low`],optionTitles:[`Auto`,`High`,`Medium`,`Low`]},preview:{type:h.Enum,title:`Canvas Preview`,defaultValue:`hero`,options:[`hero`,`underwater`],optionTitles:[`Hero`,`Underwater`],displaySegmentedControl:!0}})}));export{ot as n,je as t};
//# sourceMappingURL=Waterproof.DYd95que.mjs.map