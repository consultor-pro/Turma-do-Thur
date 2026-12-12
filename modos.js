/* Turma do Thur — desenhos dos botões dos modos novos e adesivos extras */
'use strict';
{
const box=(bg,inner)=>`<div style="position:relative;width:100%;height:100%;background:${bg};overflow:hidden">${inner}</div>`;
const img=(src,css)=>`<img src="${src}" alt="" style="position:absolute;${css}">`;
window.MODOS_ART={
  doces:()=>box('linear-gradient(#FFF3E0,#FFD9A8)','<span style="position:absolute;left:8%;top:14%;font-size:44px">🎂</span><span style="position:absolute;right:8%;top:8%;font-size:34px">🧁</span><span style="position:absolute;right:12%;bottom:8%;font-size:36px">🍕</span><span style="position:absolute;left:12%;bottom:6%;font-size:32px">🍦</span>'),
  casinha:()=>box('linear-gradient(#E8DDFF 60%,#C9A97E 60%)','<span style="position:absolute;left:10%;bottom:20%;font-size:40px">🛏️</span><span style="position:absolute;right:10%;bottom:22%;font-size:34px">🪴</span><span style="position:absolute;left:40%;top:10%;font-size:28px">🖼️</span>'+img('img/thur/acenando.webp','height:78%;left:34%;bottom:4%')),
  magico:()=>box('linear-gradient(#7B61FF,#FF85C0)','<span style="position:absolute;left:6%;top:8%;font-size:34px">🦄</span><span style="position:absolute;right:6%;top:10%;font-size:30px">🧚</span><span style="position:absolute;right:8%;bottom:6%;font-size:32px">🧜‍♀️</span><span style="position:absolute;left:8%;bottom:8%;font-size:28px">🏰</span><span style="position:absolute;left:44%;top:40%;font-size:26px">✨</span>'),
  corrida:()=>box('linear-gradient(#8FD3F5 45%,#7BE495 45%)','<div style="position:absolute;left:30%;right:30%;top:45%;bottom:0;background:#C98B4E;clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)"></div><span style="position:absolute;left:10%;top:18%;font-size:24px">⭐</span><span style="position:absolute;right:12%;top:26%;font-size:24px">🍬</span>'+img('img/thur/correndo.webp','height:70%;left:30%;bottom:2%'))};
window.EXTRA_ACTS=['blocos:30','blocos:100','blocos:foto',...(window.DOCES?window.DOCES.ACTS:[]),...(window.CASINHA?window.CASINHA.ACTS:[]),...(window.CORRIDA?window.CORRIDA.ACTS:[])];
}
