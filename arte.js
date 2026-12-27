'use strict';
/* Desenhos em pixel feitos por código: moradores, galinha e paisagem. */
const ROSTOS={ // p: pele, c: cabelo, r: roupa, e: estilo, x: extras
 Abigail:{p:0,c:'#7a5a9c',r:'#4a6a92',e:'longo'},Alex:{p:1,c:'#6b4526',r:'#5c8247',e:'topete'},Caroline:{p:0,c:'#5f8a5a',r:'#b98a3e',e:'rabo'},
 Clint:{p:1,c:'#5a3d28',r:'#6d6a66',e:'curto',x:'barba'},Demetrius:{p:3,c:'#2e2420',r:'#d9d2c0',e:'curto',x:'bigode'},Dwarf:{p:2,c:'#54688f',r:'#7a5230',e:'capuz'},
 Elliott:{p:0,c:'#b0683a',r:'#8e3b34',e:'longo'},Emily:{p:0,c:'#4d86a8',r:'#a8443e',e:'chanel'},Evelyn:{p:0,c:'#c9c3b8',r:'#b9727a',e:'coque'},
 George:{p:1,c:'#c4beb4',r:'#6f5a43',e:'careca',x:'bigode'},Gus:{p:1,c:'#6a4327',r:'#3f5a63',e:'careca',x:'bigode'},Haley:{p:0,c:'#e2c063',r:'#5d8fae',e:'longo'},
 Harvey:{p:0,c:'#6a4527',r:'#55704a',e:'curto',x:'bigode oculos'},Jas:{p:0,c:'#4b3a5c',r:'#9a6fa0',e:'longo',x:'laco'},Jodi:{p:0,c:'#a5673a',r:'#5e8a86',e:'rabo'},
 Kent:{p:1,c:'#a98246',r:'#5d6b43',e:'curto'},Krobus:{p:4,c:'#2f2b33',r:'#3b3640',e:'sombra'},Leah:{p:0,c:'#c0713a',r:'#6b8a4c',e:'rabo'},
 Leo:{p:2,c:'#5b3a22',r:'#c08a3a',e:'topete'},Lewis:{p:1,c:'#b9b1a3',r:'#6a7a45',e:'bone',x:'bigode'},Linus:{p:2,c:'#d6d0c2',r:'#c28a35',e:'longo',x:'barba'},
 Marnie:{p:0,c:'#7a4d2b',r:'#4f7f6a',e:'rabo'},Maru:{p:2,c:'#7a3b2a',r:'#6a86a8',e:'chanel',x:'oculos'},Pam:{p:1,c:'#d9b45a',r:'#8a6a94',e:'cachos'},
 Penny:{p:0,c:'#c06238',r:'#d2ab4e',e:'chanel'},Pierre:{p:1,c:'#7a4f2c',r:'#a88a4a',e:'curto',x:'oculos'},Robin:{p:0,c:'#cc7a35',r:'#8a5a34',e:'rabo'},
 Sam:{p:0,c:'#e3bd55',r:'#5a7fa0',e:'topete'},Sandy:{p:2,c:'#c97f94',r:'#5f8f88',e:'longo'},Sebastian:{p:0,c:'#322c3c',r:'#4d4560',e:'franja'},
 Shane:{p:1,c:'#42384a',r:'#54708c',e:'franja',x:'barbarala'},Vincent:{p:0,c:'#a8683a',r:'#6d8f4c',e:'curto'},Willy:{p:2,c:'#a59c8c',r:'#4a6378',e:'bone',x:'barba'},
 Wizard:{p:0,c:'#6b5487',r:'#3f3a5a',e:'chapeu',x:'barba'}};
const PELE=[['#f4cfa8','#dda77f'],['#e8b88a','#c98f63'],['#c98f62','#a86f47'],['#8a5a3c','#6f452c'],['#3a3540','#2c2832']];
const TRACO='#3a2a1e', faces={};
function rosto(id,k=''){
  if(!faces[id]){const f=ROSTOS[id], N=18, g=Array.from({length:N},()=>Array(N).fill(0)), [p,ps]=PELE[f.p], x=f.x||'';
    const r=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let i=x0;i<=x1;i++)if(g[y]&&i>=0&&i<N)g[y][i]=c}, pt=(c,...a)=>a.forEach(([i,y])=>{g[y][i]=c});
    const esc2=c=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.substr(i,2),16)*.78).toString(16).padStart(2,'0')).join(''), c=f.c, cs=esc2(c);
    if(f.e==='longo'){r(3,5,14,14,cs)} if(f.e==='chanel'){r(3,5,14,11,cs)} if(f.e==='cachos'){r(2,4,15,10,cs);pt(cs,[3,11],[14,11])}
    if(f.e==='rabo'){r(13,7,14,13,cs);pt(cs,[15,9],[15,10],[15,11])} if(f.e==='coque')r(7,1,10,2,cs);
    r(7,13,10,14,ps);r(3,15,14,17,f.r);r(5,14,12,14,f.r);r(8,14,9,14,ps);pt(esc2(f.r),[5,16],[5,17],[12,16],[12,17]);
    r(5,5,12,12,p);r(4,6,13,11,p);r(6,13,11,13,ps);pt(ps,[4,11],[13,11]);
    if(f.e!=='careca'&&f.e!=='sombra'){r(5,3,12,4,c);r(4,4,13,5,c);r(4,6,4,7,c);r(13,6,13,7,c)}
    if(f.e==='careca'){r(4,6,4,9,c);r(13,6,13,9,c);pt(c,[5,5],[12,5])}
    if(f.e==='curto')pt(cs,[6,5],[9,5],[11,5]);
    if(f.e==='topete'){pt(c,[5,2],[7,2],[8,1],[10,2],[11,1],[12,2],[3,4],[6,6],[9,6]);r(7,2,11,3,c)}
    if(f.e==='franja'){r(4,5,10,6,c);r(4,7,6,8,c);pt(cs,[7,7],[11,6])}
    if(f.e==='longo'){r(4,6,4,12,c);r(13,6,13,12,c);r(5,6,7,6,c)}
    if(f.e==='chanel'){r(4,6,4,10,c);r(13,6,13,10,c);r(5,6,12,6,c)}
    if(f.e==='cachos'){pt(c,[3,4],[3,6],[14,4],[14,6],[5,2],[8,2],[11,2],[6,6],[9,6]);r(3,8,3,9,c);r(14,8,14,9,c)}
    if(f.e==='rabo'){r(9,6,12,6,c);pt(cs,[5,5],[8,5])}
    if(f.e==='bone'){r(4,2,13,4,'#7a5a38');r(3,5,14,5,'#5f4428');r(4,6,4,8,c);r(13,6,13,8,c)}
    if(f.e==='chapeu'){r(7,0,10,1,'#3f3a5a');r(5,2,12,3,'#3f3a5a');r(2,5,15,5,'#322e49');r(4,4,13,4,'#8a6f3a');r(4,6,4,12,c);r(13,6,13,12,c)}
    if(f.e==='capuz'){r(4,2,13,5,c);r(3,5,4,13,c);r(13,5,14,13,c);r(8,1,9,1,'#d2a23c')}
    if(f.e==='sombra'){r(5,3,12,4,p);pt(p,[4,5],[13,5]);r(6,8,7,9,'#efe9da');r(10,8,11,9,'#efe9da')}
    else{pt('#3a2a1e',[6,8],[6,9],[11,8],[11,9]);pt('#d98f78',[5,10],[12,10]);pt(ps,[8,10],[9,10]);if(!/bigode|barba/.test(x)||x==='barbarala')pt('#a85a48',[8,11],[9,11])}
    if(x.includes('bigode')){r(6,11,11,11,c)}
    if(x==='barba'){r(5,11,12,13,c);r(4,10,4,12,c);r(13,10,13,12,c);pt('#a85a48',[8,12],[9,12])}
    if(x==='barbarala')pt(ps,[6,12],[8,12],[10,12],[7,11],[11,11]);
    if(x.includes('oculos')){pt('#4a4038',[5,8],[7,8],[10,8],[12,8],[5,7],[6,7],[7,7],[10,7],[11,7],[12,7],[8,8],[9,8]);pt('#cfe0e4',[6,8],[11,8]);pt('#3a2a1e',[6,9],[11,9])}
    if(x.includes('laco'))pt('#b9727a',[12,2],[14,2],[13,3],[12,4],[14,4]);
    const cv=document.createElement('canvas');cv.width=cv.height=N+2;const q=cv.getContext('2d'),ch=(i,y)=>g[y]?.[i];
    for(let y=-1;y<=N;y++)for(let i=-1;i<=N;i++){const v=ch(i,y);if(v){q.fillStyle=v;q.fillRect(i+1,y+1,1,1)}else if(ch(i-1,y)||ch(i+1,y)||ch(i,y-1)||ch(i,y+1)){q.fillStyle=TRACO;q.fillRect(i+1,y+1,1,1)}}
    faces[id]=cv.toDataURL()}
  return `<img class="rosto ${k}" alt="" src="${faces[id]}">`}

/* Galinha: dois quadros de caminhada */
const GAL=[`......vv....|.....vvv....|....bbbbb...|....bbpbb...|....bbbbaa..|s...bbbbv...|ss.bbbbbb...|sbbbbbbbb...|sbbsssbbb...|.bbbssbb....|..bbbbbb....|...a..a.....|...aa.aa....`,`......vv....|.....vvv....|....bbbbb...|....bbpbb...|....bbbbaa..|s...bbbbv...|ss.bbbbbb...|sbbbbbbbb...|sbbsssbbb...|.bbbssbb....|..bbbbbb....|....aa......|....aaa.....`];
const galUrl=GAL.map(q=>{const c=document.createElement('canvas');c.width=14;c.height=15;const x=c.getContext('2d'),m=q.split('|'),cor={v:'#b5483f',b:'#fffaf0',s:'#d9c9ad',p:TRACO,a:'#d99a2b'},at=(i,y)=>m[y]?.[i]&&m[y][i]!=='.'?m[y][i]:0;
  for(let y=-1;y<14;y++)for(let i=-1;i<13;i++){const v=at(i,y);if(v)x.fillStyle=cor[v];else if(at(i-1,y)||at(i+1,y)||at(i,y-1)||at(i,y+1))x.fillStyle=TRACO;else continue;x.fillRect(i+1,y+1,1,1)}return c.toDataURL()});
const galinha=(k='')=>`<span class="gal ${k}" aria-hidden="true"><img alt="" src="${galUrl[0]}"><img alt="" src="${galUrl[1]}"></span>`;

/* Paisagem da estação, em baixa resolução */
const PAIS={Primavera:{ceu:['#a9cfdc','#bddce0','#d3e8e0'],m:['#8fb0a8','#7a9f96'],g:['#8fb866','#7aa656','#669149'],a:['#d99aa8','#c07f90'],f:['#f3e3b0','#d98f9e','#fffaf0']},
 Verão:{ceu:['#86bcd6','#a2cddd','#c4e0dd'],m:['#7fa39c','#6a9288'],g:['#7fae52','#6b9a44','#58853a'],a:['#5f8f45','#4d7a39'],f:['#e2b84a','#c9674f','#fffaf0']},
 Outono:{ceu:['#c3c6bd','#dccfae','#ecdcb4'],m:['#a08f80','#8c7a6c'],g:['#c0a255','#a98a45','#907338'],a:['#c4753a','#a85a30'],f:['#a8503a','#d99a2b','#8a5a34']},
 Inverno:{ceu:['#a7b8c9','#bccad4','#d5dee0'],m:['#93a3b3','#8090a2'],g:['#eef1ee','#dde4e4','#c6d1d4'],a:['#6f8f88','#5b7a74'],f:['#c6d1d4','#ffffff','#b3c0c6']}};
const cenas={};
function paisagem(e){if(cenas[e])return cenas[e];
  const W=240,H=112,p=PAIS[e],c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647, r=(a,b,w,h,cor)=>{x.fillStyle=cor;x.fillRect(Math.round(a),Math.round(b),w,h)};
  p.ceu.forEach((k,i)=>r(0,i*26,W,40,k));for(let i=0;i<W;i+=4){r(i,25,2,1,p.ceu[1]);r(i,51,2,1,p.ceu[2])}
  r(176,14,14,14,e==='Inverno'?'#f4efe0':'#f3dc9a');r(178,12,10,18,e==='Inverno'?'#f4efe0':'#f3dc9a');r(174,16,18,10,e==='Inverno'?'#f4efe0':'#f3dc9a');
  for(let i=0;i<W;i++){const h=66-Math.abs(((i+20)%90)-45)*.62-Math.sin(i/9)*2;r(i,h,1,60,p.m[0]);if(h<46)r(i,h,1,4+(i%3),e==='Verão'?p.m[0]:'#eef0ea');const h2=72-Math.abs(((i+70)%120)-60)*.4-Math.sin(i/7)*1.5;r(i,h2,1,60,p.m[1])}
  for(let i=0;i<W;i++){r(i,72+Math.sin(i/28)*5,1,60,p.g[0]);r(i,84+Math.sin(i/22+2)*4,1,60,p.g[1]);r(i,99,1,20,p.g[2])}
  const arv=(a,b,t)=>{r(a-1,b-6,3,7,'#7a5230');for(let y=0;y<t;y++){const w=Math.round(Math.sin((y+1)/(t+1)*Math.PI)*t*.62)+2;r(a-w,b-6-t+y,w*2+1,1,y<t*.45?p.a[0]:p.a[1])}if(e==='Inverno')r(a-3,b-6-t,7,2,'#fff')};
  [[14,82,12],[30,85,15],[52,80,11],[206,82,14],[226,86,17],[190,79,10]].forEach(a=>arv(...a));
  // casa da fazenda
  r(100,68,34,20,'#c79a63');for(let i=0;i<5;i++)r(100,71+i*4,34,1,'#a97c49');for(let i=0;i<11;i++)r(96+i,67-i,42-i*2,1,e==='Inverno'&&i>3?'#f4f6f4':i%3?'#8e4a3c':'#7a3d31');r(124,54,5,9,'#8a7f76');r(112,75,9,13,'#6b4429');r(119,81,1,2,'#d9a63c');r(103,74,6,6,'#f3dc9a');r(106,74,1,6,'#6b4429');r(124,74,6,6,'#f3dc9a');r(127,74,1,6,'#6b4429');
  for(let i=0;i<W;i+=9){if(i>92&&i<140)continue;r(i,88,2,9,'#8b5e3c');r(i,90,9,1,'#a5754c');r(i,94,9,1,'#a5754c')}
  for(let i=0;i<70;i++)r(rnd()*W,97+rnd()*14,1,1,p.f[i%3]);for(let i=0;i<60;i++)r(rnd()*W,78+rnd()*20,2,1,p.g[1]);
  return cenas[e]=c.toDataURL()}
