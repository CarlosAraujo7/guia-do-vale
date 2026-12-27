'use strict';
/* Sons gerados na hora (sem arquivos) e pequenos efeitos visuais. */
let ax, saida;
const calmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function nota(f,t,d,{o='triangle',v=.16,ate}={}){const c=ax.createOscillator(),g=ax.createGain(),i=ax.currentTime+t;c.type=o;c.frequency.setValueAtTime(f,i);if(ate)c.frequency.exponentialRampToValueAtTime(ate,i+d);
  g.gain.setValueAtTime(0.0001,i);g.gain.exponentialRampToValueAtTime(v,i+.008);g.gain.exponentialRampToValueAtTime(.0001,i+d);c.connect(g).connect(saida);c.start(i);c.stop(i+d+.02)}
const SONS={
  toque(){nota(420,0,.05,{v:.07})},aba(){nota(330,0,.06,{v:.08});nota(495,.04,.07,{v:.07})},abrir(){nota(300,0,.12,{ate:520,v:.08})},fechar(){nota(480,0,.1,{ate:290,v:.06})},
  marcar(){nota(659,0,.09);nota(988,.07,.18)},desmarcar(){nota(440,0,.1,{ate:294,v:.1})},coracao(){nota(523,0,.12);nota(784,.09,.22)},
  festa(){[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.11,i===5?.5:.16));[262,330,392].forEach((f,i)=>nota(f,i*.22,.3,{v:.08}))},
  dormir(){[659,523,440,330].forEach((f,i)=>nota(f,i*.2,.34,{o:'sine',v:.12}))},
  galo(){nota(520,0,.13,{o:'square',ate:760,v:.045});nota(700,.15,.12,{o:'square',ate:880,v:.045});nota(900,.3,.42,{o:'square',ate:520,v:.05})},
  galinha(){nota(620,0,.06,{o:'square',ate:480,v:.04});nota(660,.11,.05,{o:'square',ate:500,v:.04});nota(840,.2,.13,{o:'square',ate:560,v:.045})},
  enviar(){nota(392,0,.07,{v:.1});nota(587,.05,.1,{v:.1})},chegou(){nota(784,0,.1,{o:'sine'});nota(1175,.08,.2,{o:'sine',v:.11})},erro(){nota(233,0,.16,{v:.12});nota(196,.13,.22,{v:.12})}};
function som(n){if(!P.som)return;try{if(!ax){ax=new (window.AudioContext||webkitAudioContext)();const f=ax.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;saida=ax.createGain();saida.gain.value=.8;saida.connect(f).connect(ax.destination)}
  if(ax.state==='suspended')ax.resume();SONS[n]()}catch{/* sem áudio, segue o jogo */}}
const vibrar=p=>{if(P.som)navigator.vibrate?.(p)};

const FOLHAS=['#4b7f3f','#d99a2b','#b5483f','#fff9ea','#8b5e3c'];
function camada(){return ficha.open?ficha:document.body} // o dialog fica acima do body
function faiscas(el,n=12,cores=FOLHAS){if(calmo()||!el)return;const q=el.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;
  for(let i=0;i<n;i++){const p=document.createElement('i'),a=Math.PI*2*i/n+Math.random()*.5,d=28+Math.random()*34,t=5+Math.random()*4;p.className='pix';p.style.cssText=`left:${cx}px;top:${cy}px;width:${t}px;height:${t}px;background:${cores[i%cores.length]}`;camada().append(p);
    p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-14}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.1}px,${Math.sin(a)*d+22}px) scale(.3)`,opacity:0}],{duration:620+Math.random()*200,easing:'cubic-bezier(.2,.7,.4,1)'}).finished.then(()=>p.remove(),()=>p.remove())}}
function festa(titulo,sprite){som('festa');vibrar([30,40,60]);const d=document.createElement('div');d.className='festa';d.setAttribute('role','status');
  d.innerHTML=`<div class="placa">${sprite}<b>${esc(titulo)}</b><span>Completo!</span></div>`;camada().append(d);
  if(!calmo())for(let i=0;i<36;i++){const p=document.createElement('i');p.className='pix';const t=6+Math.random()*6;p.style.cssText=`left:${Math.random()*100}vw;top:-14px;width:${t}px;height:${t}px;background:${FOLHAS[i%5]}`;d.append(p);p.animate([{transform:'none'},{transform:`translate(${(Math.random()-.5)*120}px,105vh) rotate(${Math.random()*720}deg)`}],{duration:1500+Math.random()*1200,delay:Math.random()*400,easing:'ease-in',fill:'both'})}
  const sai=()=>{d.classList.add('sai');setTimeout(()=>d.remove(),300)};d.onclick=sai;setTimeout(sai,2700)}
function noite(texto,no_meio){const fim=()=>{no_meio();som('galo')};if(calmo())return fim();
  som('dormir');const d=document.createElement('div');d.className='noite';d.innerHTML=`<i class="lua"></i>${Array.from({length:18},()=>`<i class="est" style="left:${Math.random()*100}%;top:${Math.random()*60}%;animation-delay:${Math.random()}s"></i>`).join('')}<b>${esc(texto)}</b>`;document.body.append(d);
  setTimeout(fim,1150);setTimeout(()=>d.classList.add('sai'),1500);setTimeout(()=>d.remove(),2000)}
