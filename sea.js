const $=i=>document.getElementById(i),root=document.documentElement,mac=$('mac'),lcd=$('lcd'),cv=$('c'),isl=$('isl'),mini=$('mini'),title=$('title'),under=$('under'),imgs=[...isl.children],pet=$('pet'),all=$('all'),locked=$('locked'),deep=$('deep'),looks=[...$('looks').querySelectorAll('b')],picks=[...$('words').querySelectorAll('button')],words=[...document.querySelectorAll('.word')],says=[...document.querySelectorAll('.say')],chs=[...document.querySelectorAll('.ch')];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,LINE=.768,CY=.55,D=7.5,F=1.75,HZ=-.14;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,cl=x=>Math.min(Math.max(x,0),1),sm=x=>{x=cl(x);return x*x*(3-2*x)};
let W,H,S,k,sw,sh,pad,top0,Lw,Lh,landed=false,now=-1,rise=0,day=0,ask=0,look=0,pick=0,avail=0,wideRoom=0;
function measure(){W=innerWidth;H=$('stage').clientHeight;const mw=mac.offsetWidth,mh=mac.offsetHeight;
  // The Mac starts below the words, however short the window is. Its tilt lifts one corner a little.
  mac.style.top='';mac.style.top=Math.max(mac.offsetTop,title.offsetTop+title.offsetHeight+24+mw*.03)+'px';pad=mw*.0125;sw=mw-2*pad;sh=mh-2*pad;top0=mac.offsetTop;S=Math.max(W/sw,H/sh)*1.004;Lw=sw*S;Lh=sh*S;
  k=Math.min(W<761?(W-16)/440:1.6,H*.405/256);avail=wideRoom=W-16;if(W>760){const was=root.classList.contains('landed');root.classList.add('landed');const edge=e=>{const b=e.getBoundingClientRect();return b.width?Math.min(b.right,W-b.left)+20:0},ends=l=>W-2*Math.max(...l.map(edge));const head=document.querySelector('header'),links=[...head.querySelectorAll('a')];wideRoom=ends(links.filter(a=>!a.classList.contains('in')));k=Math.min(k,ends(links)/440);root.classList.toggle('landed',was)}root.style.setProperty('--k',k);root.style.setProperty('--line',Lh*LINE+'px');fit()}
function frame(){ask=0;const y=scrollY,p=still?(y>H*.4?1:0):cl(y/(H*.95)),e=ease(p);
 const tx=-top0-pad*S;mac.style.transform=`translate3d(0,${tx*e}px,0) scale(${1+(S-1)*e}) rotateX(${-14*(1-e)}deg) rotateY(${-13*(1-e)*(1-p)}deg)`;
 title.style.opacity=1-cl(p*3.6);title.style.visibility=p>.28?'hidden':'visible';
 const m=cl(p/.5);mini.style.clipPath=`inset(0 ${m*38}% ${m*92}% ${m*38}% round 0 0 7% 7%)`;mini.style.opacity=m>=1?0:1;$('seam').style.opacity=m>0?0:1;
 landed=p>=.985;root.classList.toggle('landed',landed);
 now=-1;rise=0;let q=0;chs.forEach((c,i)=>{const b=c.getBoundingClientRect(),len=H*1.25,t=(-b.top)/len;if(t>=-.06&&t<.94){now=i;q=t}});
 if(now>=0)rise=still?1:sm((q+.06)/.24)*(1-sm((q-.74)/.18));
 words.forEach((w,i)=>{const on=i===now&&landed;w.style.visibility=on?'visible':'hidden';w.style.transform=on?`translateY(${drop(1-rise)}px)`:'';const s=says[i];s.style.visibility=on?'visible':'hidden';s.style.opacity=on?sm((rise-.6)/.4):0});
 // One notch for the whole page: a chapter, a word or the lock screen decides what it shows.
 const mid=H*.5,A=all.getBoundingClientRect(),L=locked.getBoundingClientRect(),inAll=A.top<=mid&&A.bottom>mid,inLock=L.top<=mid&&L.bottom>mid;
 let on=null;if(landed&&inLock)on=imgs.find(a=>'lock'in a.dataset);else if(landed&&inAll)on=imgs.find(a=>a.dataset.word==pick);else if(landed&&A.top>mid&&now>=0&&q>0&&q<.88)on=imgs.filter(a=>a.dataset.ch==now)[now===1?look:0];
 imgs.forEach(a=>a.classList.toggle('now',a===on));isl.classList.toggle('open',!!on);
 const pw=on?(W<1081&&on.dataset.w>800?440:+on.dataset.w):0,f=on?Math.min(k,(pw>800?wideRoom:avail)/pw):1,flat=on&&on.dataset.h<100;
 if(on)on.style.width=pw*f+'px';
 const nw=W<761?104:Math.max(Math.min(sw*S*.136,210),120),nh=Math.min(sh*S*.035,38),w=on?pw*f:nw,h=on?on.dataset.h*f:nh;isl.style.width=w+'px';isl.style.height=h+'px';isl.style.marginLeft=-w/2+'px';isl.style.borderRadius=on?`0 0 ${(flat&&pw<500?10:flat?20:30)*f}px ${(flat&&pw<500?10:flat?20:30)*f}px`:'';
 const petOn=landed&&inAll&&!on;pet.classList.toggle('on',petOn);pet.style.marginLeft=nw/2+10+'px';
 looks.forEach((b,i)=>b.classList.toggle('on',i===look));
 root.classList.toggle('wide',!!on&&W>760&&pw>800);root.classList.toggle('is-locked',L.top<=22&&L.bottom>44||!!on&&W<761);
 day=cl((y-H)/(H*6));root.classList.toggle('under-now',deep.getBoundingClientRect().top<30);wake()}
// The word's letters stop at the baseline: what hangs lower is under water.
let base=0,asc=0;const drop=u=>base+u*asc*1.06;
function fit(){const f=parseFloat(getComputedStyle(words[0]).fontSize),x=document.createElement('canvas').getContext('2d');x.font=`700 ${f}px Optima,Candara,serif`;const a=x.measureText('Hold');const box=a.fontBoundingBoxAscent+a.fontBoundingBoxDescent;base=(f-box)/2+a.fontBoundingBoxDescent;asc=a.actualBoundingBoxAscent;texts&&texts()}
const req=()=>{if(!ask)ask=requestAnimationFrame(frame)};let texts=null,wake=()=>{};
const gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,$('fs').textContent));gl.linkProgram(P);gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
const u={};for(const n of['R','T','day','wr','rip'])u[n]=gl.getUniformLocation(P,n);const tex=[],wid=[];
texts=()=>{const f=parseFloat(getComputedStyle(words[0]).fontSize);words.forEach((w,i)=>{const s=.5,c=document.createElement('canvas'),x=c.getContext('2d'),ft=`700 ${f*s}px Optima,Candara,serif`;x.font=ft;if('letterSpacing'in x)x.letterSpacing=.025*f*s+'px';const ww=x.measureText(w.textContent).width;c.width=Math.ceil(ww);c.height=Math.ceil(asc*s*1.04);x.font=ft;if('letterSpacing'in x)x.letterSpacing=.025*f*s+'px';x.fillText(w.textContent,0,c.height);wid[i]=[c.width/s,c.height/s];tex[i]=tex[i]||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)})};
let q=1,raf=0,last=0,slow=0,rip=new Float32Array(20).fill(-99),ri=0,lr=0;const t0=performance.now(),wpp=()=>D/F/Lh;
window.sizeSea=()=>{const s=Math.min(Math.min(devicePixelRatio,1.5)*q,Math.sqrt(2.2e6*q/(Lw*Lh)));cv.width=Lw*s;cv.height=Lh*s;gl.viewport(0,0,cv.width,cv.height)};
addEventListener('pointermove',e=>{if(!landed||still)return;const n=performance.now(),py=e.clientY,ry=(Lh/2-py)/Lh-HZ;if(n-lr<240||ry>-.05)return;lr=n;const z=CY*F/-ry,x=(e.clientX-W/2)/Lh*z/F;rip.set([x,D-z,(n-t0)/1000,.9],ri*4);ri=(ri+1)%5},{passive:true});
function draw(n){raf=0;const dt=(n-last)/1000;last=n;gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.T,still?8:(n-t0)/1000);gl.uniform1f(u.day,day);gl.uniform4fv(u.rip,rip);
 if(now>=0&&landed&&tex[now]){gl.bindTexture(gl.TEXTURE_2D,tex[now]);const m=wpp(),gut=parseFloat(getComputedStyle(words[now]).left);gl.uniform4f(u.wr,(gut-W/2)*m,-(1-rise)*asc*1.06*m,wid[now][0]*m,wid[now][1]*m)}else gl.uniform4f(u.wr,99,99,1,1);
 // Draw only what the window shows.
 if(landed&&Lw>W*1.1){gl.enable(gl.SCISSOR_TEST);const s=cv.width/Lw;gl.scissor((Lw-W)/2*s-1,0,W*s+2,cv.height)}else gl.disable(gl.SCISSOR_TEST);
 gl.drawArrays(gl.TRIANGLES,0,3);if(dt>.028&&dt<.1){if(++slow>30&&q>.55){slow=0;q*=.8;sizeSea()}}else slow=Math.max(slow-1,0);if(!still&&seen()&&!document.hidden)raf=requestAnimationFrame(draw)}
const seen=()=>under.getBoundingClientRect().top>0;wake=()=>{if(!raf&&seen()&&!document.hidden){last=performance.now();raf=requestAnimationFrame(draw)}};document.addEventListener('visibilitychange',wake)}
const redo=()=>{measure();window.sizeSea&&sizeSea();frame()};addEventListener('scroll',req,{passive:true});addEventListener('resize',redo);
const tick=()=>{$('clock').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})};tick();setInterval(tick,10000);redo();document.fonts.ready.then(redo)
// Download: a Mac gets the file and lands on the steps; a phone sends the page to the Mac instead.
const phone=/iPhone|iPad|Android/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
document.querySelectorAll('[data-dl]').forEach(b=>{
 if(phone)b.textContent='Send this to your Mac';
 b.addEventListener('click',async e=>{
  if(!phone){setTimeout(()=>$('install').scrollIntoView(),400);return}
  e.preventDefault();const url=location.href.split('#')[0];
  try{if(navigator.share)await navigator.share({title:'Dweep for Mac',url});else{await navigator.clipboard.writeText(url);b.textContent='Link copied'}}catch{}
 })});

// Point at a word and the notch opens for it. Keys and taps work too.
const choose=i=>{pick=i;picks.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('nt').textContent=picks[i].textContent;$('np').textContent=$('w'+i).textContent;req()};
picks.forEach((b,i)=>{b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choose(i)});b.addEventListener('focus',()=>choose(i));b.addEventListener('click',()=>choose(i))});choose(0);
// Home shows its three looks in turn while it's on screen.
if(!still)setInterval(()=>{if(now===1&&!document.hidden){look=(look+1)%3;req()}},2600);
