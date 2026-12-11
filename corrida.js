/* Turma do Thur — Corrida: 3 pistas, pular e desviar, pegar estrelas, doces e moedas (estilo Subway Surfers, bem colorido) */
'use strict';
{
const TH=window.TH,{$,$$,pop,speak,party,toast,rnd}=TH;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function tone(type,f1,f2,dur,vol=.1,delay=0){if(!TH.cfg.som)return;const a=TH.actx();if(!a)return;try{const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const sCoin=()=>{tone('square',988,988,.06,.05);tone('square',1319,1319,.12,.05,.06)};
const sJump=()=>tone('sine',300,800,.18,.1);
const sHit=()=>{tone('sawtooth',220,60,.35,.12)};
const sPower=()=>[784,988,1175,1568].forEach((f,i)=>tone('triangle',f,f,.2,.07,i*.07));

/* temas */
const TEMAS={
  parque:{n:'Parque',e:'🌳',ceu:['#8FD3F5','#D9F3FF'],chao:'#7BD66B',chao2:'#6CC75C',pista:'#E8C48A',faixa:'#fff',borda:'#C98B4E',lado:['🌳','🌷','🌻','🌲','🏡'],baixos:['🚧','🪨','🦆'],altos:['🌳','📦','🚌'],doces:['🍬','🍭']},
  doces:{n:'Terra dos Doces',e:'🍭',ceu:['#FFC4E1','#FFF0F7'],chao:'#BFF0DA',chao2:'#A8E6CB',pista:'#FF8FB8',faixa:'#fff',borda:'#E0569B',lado:['🍭','🍬','🧁','🍩','🎂'],baixos:['🍩','🍪','🧃'],altos:['🎂','🍦','🧁'],doces:['🍬','🍫']},
  nuvens:{n:'Arco-íris',e:'🌈',ceu:['#B69CFF','#FFD3EA'],chao:'#FFFFFF',chao2:'#F1ECFF',pista:'#C9B6FF',faixa:'#FFD60A',borda:'#9B5DE5',lado:['☁️','🌈','⭐','🦄','🏰'],baixos:['☁️','🌙','💎'],altos:['🏰','🌈','🦄'],doces:['🍭','🧁']},
  praia:{n:'Praia',e:'🏖️',ceu:['#6FD3F7','#E0F7FF'],chao:'#F5D99B',chao2:'#EFCF86',pista:'#4FB3F0',faixa:'#fff',borda:'#1E6FB8',lado:['🌴','⛱️','🐚','🦀','🏝️'],baixos:['🦀','🐚','🏐'],altos:['🌴','⛱️','🗿'],doces:['🍦','🍉']}};
const PERS=[['thur','Thur','img/thur/costas.webp','img/thur/costas.webp','img/thur/costas.webp',1],['zuzu','Zuzu','img/poses/zuzu-costas.webp','img/poses/zuzu-costas.webp','img/poses/zuzu-costas.webp',1],['lelo','Lelo','img/poses/lelo-costas.webp','img/poses/lelo-costas.webp','img/poses/lelo-costas.webp',1],['pituca','Pituca','img/poses/pituca-costas.webp','img/poses/pituca-costas.webp','img/poses/pituca-costas.webp',1],['bubu','Bubu','img/poses/bubu-costas.webp','img/poses/bubu-costas.webp','img/poses/bubu-costas.webp',1]];
const IMG={};function img(src){if(!IMG[src]){const i=new Image();i.src=src;IMG[src]=i}return IMG[src]}
/* emojis desenhados uma vez num canvas pequeno (fica rápido no celular) */
const EM={};function emo(e){if(!EM[e]){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='104px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);EM[e]=c}return EM[e]}

/* ---------- tela ---------- */
const sec=document.createElement('section');sec.id='corrida';sec.className='view';sec.setAttribute('aria-label','Corrida');
sec.innerHTML=`<div class="bar"><button class="ico" id="crBack" aria-label="Voltar"><svg><use href="#i-back"/></svg></button><h2>Corrida</h2>
<div class="crhud"><span>⭐ <b id="crS">0</b></span><span>🍬 <b id="crD">0</b></span><span>🪙 <b id="crM">0</b></span><span id="crV">❤️❤️❤️</span><span class="crdist"><b id="crDist">0</b> m</span></div><button class="ico" id="crPausa" aria-label="Pausar">⏸️</button></div>
<div class="crwrap" id="crWrap"><canvas id="crCv"></canvas>
<div class="crctl"><button id="crL" aria-label="Esquerda">◀</button><button id="crU" aria-label="Pular">▲</button><button id="crR" aria-label="Direita">▶</button></div>
<div class="crover" id="crMenu"><h3>Escolha o caminho</h3><div class="crtemas" id="crTemas"></div><h3>Quem vai correr?</h3><div class="crpers" id="crPers"></div><button class="mbtn ok" id="crGo">▶ Correr!</button><p class="crrec" id="crRec"></p></div>
<div class="crover" id="crFim" hidden><h3 id="crFimT">Fim da corrida!</h3><div class="crres" id="crRes"></div><div class="row"><button class="mbtn" id="crDe">🔁 De novo</button><button class="mbtn alt" id="crMn">🏁 Trocar</button></div></div></div>`;
document.body.insertBefore(sec,document.getElementById('veil'));
const cv=$('#crCv'),ctx=cv.getContext('2d');
let tema=LS.get('thur-corrida-tema','parque'),quem=LS.get('thur-corrida-quem','thur');
function menu(){G=null;$('#crFim').hidden=true;$('#crMenu').hidden=false;
  $('#crTemas').innerHTML=Object.entries(TEMAS).map(([k,t])=>`<button class="crop${k===tema?' on':''}" data-tema="${k}" style="background:linear-gradient(${t.ceu[0]},${t.pista})"><span>${t.e}</span><b>${t.n}</b></button>`).join('');
  $('#crPers').innerHTML=PERS.map(([k,n,a])=>`<button class="crop${k===quem?' on':''}" data-quem="${k}"><img src="${k==='thur'?'img/thur.png':'img/pets/'+k+'.png'}" alt=""><b>${n}</b></button>`).join('');
  const rec=LS.get('thur-corrida-rec',0);$('#crRec').textContent=rec?`Recorde: ${rec} metros`:'';draw0()}
$('#crTemas').onclick=e=>{const b=e.target.closest('[data-tema]');if(!b)return;tema=b.dataset.tema;LS.set('thur-corrida-tema',tema);pop(520);menu()};
$('#crPers').onclick=e=>{const b=e.target.closest('[data-quem]');if(!b)return;quem=b.dataset.quem;LS.set('thur-corrida-quem',quem);pop(560);menu();speak(quem==='thur'?'Eu vou correr!':'Eu quero correr!',quem)};

/* ---------- jogo ---------- */
let G=null,raf=0,lastT=0;
function resize(){const r=$('#crWrap').getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d|0;cv.height=r.height*d|0;cv.style.width=r.width+'px';cv.style.height=r.height+'px'}
window.addEventListener('resize',()=>{if(sec.classList.contains('on')){resize();if(!G)draw0()}});
function start(){resize();const p=PERS.find(x=>x[0]===quem);[p[2],p[3],p[4]].forEach(img);
  G={t:TEMAS[tema],p,lane:0,lx:0,y:0,vy:0,spd:9,dist:0,objs:[],side:[],next:6,sideNext:0,vidas:3,inv:0,arco:0,s:0,d:0,m:0,run:0,on:true,pausa:false,fim:false,shake:0,parts:[]};
  $('#crMenu').hidden=true;$('#crFim').hidden=true;hud();lastT=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);speak('Já!',quem);sPower()}
$('#crGo').onclick=start;$('#crDe').onclick=start;$('#crMn').onclick=()=>{pop(480);menu()};
$('#crBack').onclick=()=>{cancelAnimationFrame(raf);G=null;pop(440);TH.show('home')};
$('#crPausa').onclick=()=>{if(!G||G.fim)return;G.pausa=!G.pausa;$('#crPausa').textContent=G.pausa?'▶️':'⏸️';if(!G.pausa){lastT=performance.now();raf=requestAnimationFrame(loop)}};
function hud(){if(!G)return;$('#crS').textContent=G.s;$('#crD').textContent=G.d;$('#crM').textContent=G.m;$('#crV').textContent='❤️'.repeat(G.vidas)+'🤍'.repeat(3-G.vidas);$('#crDist').textContent=G.dist|0}
const mover=dir=>{if(!G||G.fim||G.pausa)return;const n=Math.max(-1,Math.min(1,G.lane+dir));if(n!==G.lane){G.lane=n;tone('sine',500,700,.06,.05)}};
const pular=()=>{if(!G||G.fim||G.pausa)return;if(G.y<=0.01){G.vy=9.5;sJump()}};
$('#crL').onpointerdown=e=>{e.preventDefault();mover(-1)};$('#crR').onpointerdown=e=>{e.preventDefault();mover(1)};$('#crU').onpointerdown=e=>{e.preventDefault();pular()};
document.addEventListener('keydown',e=>{if(!sec.classList.contains('on'))return;if(e.key==='ArrowLeft')mover(-1);else if(e.key==='ArrowRight')mover(1);else if(e.key==='ArrowUp'||e.key===' ')pular()});
/* deslizar o dedo */
let sw=null;cv.addEventListener('pointerdown',e=>{sw=[e.clientX,e.clientY,performance.now()]});
cv.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw[0],dy=e.clientY-sw[1];if(Math.abs(dx)<24&&Math.abs(dy)<24){pular()}else if(Math.abs(dx)>Math.abs(dy))mover(dx>0?1:-1);else if(dy<0)pular();sw=null});

/* gerar obstáculos e coisas para pegar, sempre deixando um caminho livre */
function gerar(){const t=G.t,d=60;const livre=rnd(3)-1;const tipo=Math.random();
  [-1,0,1].forEach(l=>{if(l===livre)return;if(Math.random()<.55){const baixo=Math.random()<.5;G.objs.push({l,d,k:baixo?'baixo':'alto',e:baixo?t.baixos[rnd(t.baixos.length)]:t.altos[rnd(t.altos.length)]})}});
  if(tipo<.08)G.objs.push({l:livre,d:d,k:'arco',e:'🌈'});
  else if(tipo<.16)G.objs.push({l:livre,d:d,k:'vida',e:'💖'});
  else{const what=Math.random();const k=what<.6?'estrela':what<.82?'doce':'moeda';for(let i=0;i<5;i++)G.objs.push({l:livre,d:d+i*2.2,k,e:k==='estrela'?'⭐':k==='moeda'?'🪙':t.doces[rnd(t.doces.length)]})}
  G.next=G.dist+Math.max(9,16-G.spd*.3)}
function loop(now){if(!G||!G.on||G.pausa)return;let dt=Math.min(.05,(now-lastT)/1000);lastT=now;update(dt);draw();if(!G.fim)raf=requestAnimationFrame(loop)}
function update(dt){const g=G;g.spd=Math.min(22,9+g.dist/90);const dz=g.spd*dt;g.dist+=dz;g.run+=dt*g.spd;
  g.lx+=(g.lane-g.lx)*Math.min(1,dt*14);g.vy-=26*dt;g.y=Math.max(0,g.y+g.vy*dt);if(g.y===0)g.vy=Math.max(0,g.vy);
  if(g.inv>0)g.inv-=dt;if(g.arco>0)g.arco-=dt;if(g.shake>0)g.shake-=dt;
  g.objs.forEach(o=>o.d-=dz);g.side.forEach(o=>o.d-=dz);
  if(g.dist>=g.next)gerar();
  if(g.dist>=g.sideNext){[-1,1].forEach(s=>{if(Math.random()<.8)g.side.push({s,d:60,e:g.t.lado[rnd(g.t.lado.length)],o:2.2+Math.random()*1.4})});g.sideNext=g.dist+3+Math.random()*3}
  /* colisões */
  for(const o of g.objs){if(o.hit||o.d>0.9||o.d<-0.6)continue;if(Math.abs(o.l-g.lx)>.45)continue;
    if(o.k==='baixo'||o.k==='alto'){if(o.k==='baixo'&&g.y>.9)continue;if(g.inv>0||g.arco>0){if(g.arco>0){o.hit=1;o.voa=1;tone('triangle',1200,1600,.1,.05)}continue}
      o.hit=1;g.vidas--;g.inv=1.6;g.shake=.35;sHit();hud();if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}
      if(g.vidas<=0){fim();return}speak(['Ai! Cuidado!','Opa!','Quase!'][rnd(3)],quem)}
    else{o.hit=1;o.pega=1;if(o.k==='estrela'){g.s++;sCoin()}else if(o.k==='doce'){g.d++;sCoin()}else if(o.k==='moeda'){g.m++;sCoin()}
      else if(o.k==='arco'){g.arco=5;sPower();speak('Arco-íris mágico!',quem)}else if(o.k==='vida'){g.vidas=Math.min(3,g.vidas+1);sPower()}
      for(let i=0;i<5;i++)g.parts.push({x:o.l,y:.5,vx:(Math.random()-.5)*2,vy:Math.random()*2+1,t:.6,e:o.k==='estrela'?'✨':'✦'});hud()}}
  g.objs=g.objs.filter(o=>o.d>-2&&!o.pega);g.side=g.side.filter(o=>o.d>-2);
  g.parts.forEach(p=>{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt});g.parts=g.parts.filter(p=>p.t>0);
  if((g.dist|0)%50===0&&(g.dist|0)!==g._ultimo50){g._ultimo50=g.dist|0;if(g.dist>10){tone('triangle',1047,1047,.1,.05)}}
  $('#crDist').textContent=g.dist|0}
/* projeção: d = distância à frente (0 = personagem) */
function proj(l,d,W,H){const por=H>W;const hy=H*(por?.4:.36),by=H*(por?.82:1.02);const p=1/(1+Math.max(-.9,d)/10);const y=hy+(by-hy)*p;const lw=W*.24;return{x:W/2+l*lw*p,y,p}}
function draw0(){resize();const W=cv.width,H=cv.height;G0=G0||{t:TEMAS[tema],dist:0,objs:[],side:[],run:0,lx:0,y:0,parts:[],p:PERS.find(x=>x[0]===quem)};G0.t=TEMAS[tema];G0.p=PERS.find(x=>x[0]===quem);const k=G;G=G0;draw();G=k}
let G0=null;
function draw(){const g=G,W=cv.width,H=cv.height,t=g.t;ctx.save();if(g.shake>0)ctx.translate((Math.random()-.5)*14,(Math.random()-.5)*8);
  const hy=H*(H>W?.4:.36);let gr=ctx.createLinearGradient(0,0,0,hy);gr.addColorStop(0,t.ceu[0]);gr.addColorStop(1,t.ceu[1]);ctx.fillStyle=gr;ctx.fillRect(-20,-20,W+40,hy+22);
  /* sol e nuvens */
  ctx.fillStyle='#FFE066';ctx.beginPath();ctx.arc(W*.85,H*.1,H*.06,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';[[.18,.12,1],[.5,.07,.7],[.7,.18,.8]].forEach(([x,y,s])=>{const cx=((x*W-(g.dist*3)%W)+W)%W;ctx.beginPath();ctx.ellipse(cx,y*H,60*s*W/1000,22*s*W/1000,0,0,7);ctx.arc(cx-20*s*W/1000,y*H-10*s*W/1000,22*s*W/1000,0,7);ctx.arc(cx+18*s*W/1000,y*H-14*s*W/1000,26*s*W/1000,0,7);ctx.fill()});
  ctx.fillStyle=t.chao;ctx.fillRect(-20,hy,W+40,H-hy+20);
  /* faixas de grama passando */
  for(let i=0;i<14;i++){const d=((i*4.5-g.dist%9)+60)%60;const a=proj(0,d,W,H),b=proj(0,d+2.2,W,H);ctx.fillStyle=t.chao2;ctx.fillRect(-20,b.y,W+40,a.y-b.y)}
  /* pista */
  const pts=[proj(-1.6,60,W,H),proj(1.6,60,W,H),proj(1.6,-.9,W,H),proj(-1.6,-.9,W,H)];ctx.fillStyle=t.pista;ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fill();
  ctx.strokeStyle=t.borda;ctx.lineWidth=W*.012;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);ctx.lineTo(pts[3].x,pts[3].y);ctx.moveTo(pts[1].x,pts[1].y);ctx.lineTo(pts[2].x,pts[2].y);ctx.stroke();
  /* faixas entre as pistas */
  ctx.fillStyle=t.faixa;for(const l of [-.5,.5])for(let i=0;i<20;i++){const d=((i*3-g.dist%6)+60)%60;const a=proj(l,d,W,H),b=proj(l,d+1.3,W,H);const w=W*.008*a.p+1;ctx.beginPath();ctx.moveTo(a.x-w,a.y);ctx.lineTo(a.x+w,a.y);ctx.lineTo(b.x+w*b.p/a.p,b.y);ctx.lineTo(b.x-w*b.p/a.p,b.y);ctx.fill()}
  /* tudo o que tem profundidade, do mais longe para o mais perto */
  const U=Math.min(H,W*.9);const list=[...g.side.map(o=>({d:o.d,f:()=>{const q=proj(o.s*o.o,o.d,W,H);const s=U*.3*q.p;ctx.drawImage(emo(o.e),q.x-s/2,q.y-s*.92,s,s)}})),
    ...g.objs.map(o=>({d:o.d,f:()=>{const q=proj(o.l,o.d,W,H);let s=U*(o.k==='alto'?.3:o.k==='baixo'?.17:.13)*q.p;let yy=q.y;
      if(o.k==='baixo'||o.k==='alto'){ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(q.x,q.y,s*.45,s*.12,0,0,7);ctx.fill()}
      else{yy-=H*.05*q.p+Math.sin(g.run*.8+o.d)*H*.012*q.p}
      if(o.voa){yy-=(1-q.p)*H*.3}ctx.drawImage(emo(o.e),q.x-s/2,yy-s*.95,s,s)}})),
    {d:0.0001,f:()=>drawPlayer(W,H)}].sort((a,b)=>b.d-a.d);list.forEach(o=>o.f());
  g.parts.forEach(p=>{const q=proj(p.x,0,W,H);ctx.globalAlpha=Math.max(0,p.t/.6);ctx.drawImage(emo(p.e),q.x-H*.03+p.vx*30,q.y-H*.2-p.y*H*.12,H*.06,H*.06);ctx.globalAlpha=1});
  if(g.arco>0){ctx.globalAlpha=.18+.08*Math.sin(g.run*3);const rg=ctx.createLinearGradient(0,0,W,0);['#FF4D4D','#FFD60A','#4CC764','#4FB3F0','#9B5DE5'].forEach((c,i)=>rg.addColorStop(i/4,c));ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
  ctx.restore()}
function drawPlayer(W,H){const g=G;const q=proj(g.lx,0,W,H);const p=g.p;const no_ar=g.y>.05;
  const src=no_ar?p[4]:(Math.floor(g.run*1.6)%2?p[2]:p[3]);const im=img(src);const U=Math.min(H,W*(H>W?1.25:.9));const hh=U*(p[0]==='thur'?.36:.2);
  const yy=q.y-H*.06-g.y*H*.07;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(q.x,q.y-H*.05,hh*.28*(1-g.y*.06),hh*.06,0,0,7);ctx.fill();
  if(g.inv>0&&Math.floor(g.inv*10)%2)ctx.globalAlpha=.4;
  if(im.complete&&im.naturalWidth){const w=hh*im.naturalWidth/im.naturalHeight;const bob=no_ar?0:Math.abs(Math.sin(g.run*1.6*Math.PI))*U*.014*(p[5]?1:2.2);
    if(p[5]){/* de costas: balança de um lado para o outro e troca o passo, como se estivesse correndo para dentro da pista */
      const passo=Math.floor(g.run*1.6)%2,inc=no_ar?0:(passo?.07:-.07)+(g.lane-g.lx)*.25;ctx.save();ctx.translate(q.x,yy-bob);ctx.rotate(inc);if(passo&&!no_ar)ctx.scale(-1,1);ctx.drawImage(im,-w/2,-hh,w,hh);ctx.restore()}
    else ctx.drawImage(im,q.x-w/2,yy-hh-bob,w,hh)}
  ctx.globalAlpha=1;if(g.arco>0){ctx.drawImage(emo('✨'),q.x+hh*.2,yy-hh,H*.06,H*.06)}}
function fim(){const g=G;g.fim=true;cancelAnimationFrame(raf);const metros=g.dist|0;const rec=LS.get('thur-corrida-rec',0);const novo=metros>rec;if(novo)LS.set('thur-corrida-rec',metros);
  /* estrelas vão para a carteira (a mesma da loja da Garagem) */
  try{const w=+(localStorage.getItem('thur-estrelas')||0);localStorage.setItem('thur-estrelas',String(w+g.s))}catch(e){}
  $('#crFimT').textContent=novo?'Novo recorde! 🏆':'Fim da corrida!';
  $('#crRes').innerHTML=`<div><b>${metros}</b> metros</div><div>⭐ ${g.s} &nbsp; 🍬 ${g.d} &nbsp; 🪙 ${g.m}</div><p class="small">As estrelas foram para a sua carteira da loja da Garagem!</p>`;
  $('#crFim').hidden=false;party();speak(novo?'Uau! Novo recorde!':'Muito bem! Vamos de novo?',quem);
  if(metros>=200&&!LS.get('thur-corrida-ad-'+tema,false)){LS.set('thur-corrida-ad-'+tema,true);setTimeout(()=>TH.complete(null,null,'corrida:'+tema),1200)}}

TH.onShow.corrida=()=>{menu();setTimeout(()=>{resize();draw0()},60)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.fim&&!G.pausa){G.pausa=true;$('#crPausa').textContent='▶️'}});
window.CORRIDA={ACTS:Object.keys(TEMAS).map(k=>'corrida:'+k)};
}
