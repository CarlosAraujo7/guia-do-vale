'use strict';
/* ---------- Peças: tudo no app é feito com estas ---------- */
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={busca:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',ajustes:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',volta:'<path d="M15 5l-7 7 7 7"/>',som:'<path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11"/>',mudo:'<path d="M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4"/>',certo:'<path d="M5 12.500l5 5L19 7"/>',enviar:'<path d="M12 19V5M5.500 11.500L12 5l6.500 6.500"/>',parar:'<rect x="7" y="7" width="10" height="10" rx="1.500" fill="currentColor"/>',lua:'<path d="M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z"/>',fechar:'<path d="M6 6l12 12M18 6L6 18"/>'};
const CORA=k=>`<svg class="cora ${k}" viewBox="0 0 9 8" shape-rendering="crispEdges" aria-hidden="true"><path class="b" d="M1 0h3v1h1V0h3v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/><path class="d" d="M1 1h2v1h3V1h2v3H7v1H6v1H5v1H4V6H3V5H2V4H1z"/></svg>`;
const REG={}, reg=i=>(REG[i.k]=i,i); // o que está na tela, para abrir ou marcar pela chave
const cheio=i=>val(i)>=(i.max||1);
const barra=(a,b)=>`<span class="barra"><i style="width:${pct(a,b)}%"></i></span>`;
const casa=(i,q,qual)=>{reg(i);const v=i.pronto||cheio(i);return `<button class="casa${v?' tem':''}" data-k="${esc(i.k)}" aria-label="${esc(i.t)}${v?', marcado':''}"><span class="vao">${i.i?img(i.i):'<b class="ouro">G</b>'}${q>1?`<em>${q}</em>`:''}${qual?`<u class="q${qual}" title="Qualidade ${QUAL[qual]}"></u>`:''}</span><span class="nm">${esc(i.t)}</span></button>`};
const casaItem=i=>D.itens[i]?`<button class="casa tem" data-item="${esc(i)}"><span class="vao">${img(i)}</span><span class="nm">${esc(nome(i))}</span></button>`:'';
const medalha=(i,ic)=>{reg(i).ic=ic;const v=cheio(i);return `<button class="medalha${v?' tem':''}" data-k="${esc(i.k)}" aria-label="${esc(i.t)}${v?', marcado':''}">${img(ic)}<span>${esc(i.t)}</span>${i.max>1?`<em>${val(i)} de ${i.max}</em>`:''}</button>`};
const anel=(href,ic,t,a,b,txt)=>`<a class="bloco${a>=b&&b?' ouro':''}" href="${href}"><span class="anel" style="--p:${pct(a,b)}"><span>${img(ic)}</span></span><b>${esc(t)}</b><small>${txt||`${a} de ${b}`}</small></a>`;
const pessoaBloco=p=>{const h=S.h[p.id]||0;return `<a class="bloco${h>=meta(p)?' ouro':''}" href="#/pessoa/${p.id}">${rosto(p.id)}<b>${esc(p.n)}</b><small>${CORA(h?'on':'')} ${h} de ${meta(p)}</small></a>`};
const chips=(n,ops,atual)=>ops.map(([v,t])=>`<button class="chip" data-f="${n}" data-v="${esc(v)}" aria-pressed="${v===atual}">${esc(t)}</button>`).join('');
const seg=(ops,atual,attr)=>`<div class="seg" role="group">${ops.map(([v,t])=>`<button ${attr}="${esc(v)}" aria-pressed="${String(v)===String(atual)}">${esc(t)}</button>`).join('')}</div>`;
const modoToque=()=>`<div class="modo"><span>Ao tocar</span>${seg([['ver','Ver detalhes'],['marcar','Marcar']],P.modo,'data-modo')}</div>`;
const vazioTela=(t)=>`<div class="nada">${galinha()}<p>${t}</p></div>`;
const chave=(rot,on,acao)=>`<button class="chave" role="switch" aria-checked="${on}" data-acao="${acao}"><span>${rot}</span><i></i></button>`;

/* ---------- Telas: devolvem [título, html, voltar] ---------- */
const F={}, f=(k,p)=>F[k]??=p, T={};
const prox=(e,d,n)=>{const t=ESTS.indexOf(e)*28+d-1+n;return {e:ESTS[Math.floor(t/28)%4],d:t%28+1}};
const nivel=t=>['Recém-chegado','Mão na terra','Fazendeiro','Veterano do vale','Mestre do vale','Lenda do vale'][t>=100?5:Math.min(4,Math.floor(t/20))];
const totalP=()=>perfeicao().reduce((s,x)=>s+x[1]*x[2],0);
const missoes=()=>L.roteiro.l.filter(i=>!S.c[i.k]);

T.inicio=()=>{
  const {e,d,a}=S.dia, tot=Math.floor(totalP()), av=[];
  for(let n=0;n<=6;n++){const q=prox(e,d,n), quando=n===0?'Hoje':n===1?'Amanhã':`Em ${n} dias`;
    C.festivais.filter(x=>x[0]===q.e&&(x[1]===q.d||(n===0&&x[1]<q.d&&x[2]>=q.d))).forEach(x=>av.push(`<button class="aviso-card" data-dia-ver="${q.e}:${q.d}">${img('O:434','g')}<span><small>${quando}</small><b>${esc(x[3])}</b></span></button>`));
    C.pessoas.filter(p=>p.a[0]===q.e&&p.a[1]===q.d&&(p.id!=='Kent'||a>1)).forEach(p=>av.push(`<a class="aviso-card" href="#/pessoa/${p.id}">${rosto(p.id)}<span><small>${quando}, aniversário</small><b>${esc(p.n)}</b><span class="mini">${p.am.slice(0,4).map(i=>img(i,'p')).join('')}</span></span></a>`))}
  const m=missoes()[0]; if(m)reg(m);const cx=a===1&&agoraCC()[0], raros=[['Bulletin Board|Dye|10'],['Bulletin Board|Enchanter\'s|2'],['Bulletin Board|Chef\'s|2']].flatMap(i=>itensDe({i})).filter(o=>!entregue(o));
  if(C.carrinho(e,d)&&raros.length)av.unshift(`<a class="aviso-card" href="#/plano">${img(raros[0].x[0],'g')}<span><small>Hoje, na floresta</small><b>Dia do carrinho</b><span class="mini">${raros.map(o=>img(o.x[0],'p')).join('')}</span></span></a>`);
  const falta=D.peixes.filter(p=>!p.a&&p.e.includes(e)&&p.e.length<4&&!S.c['pe:'+p.i]).map(p=>L.peixes.l.find(x=>x.i===p.i));
  return ['Guia do Vale',`
  <div class="placa-dia"><button data-acao="calendario" aria-label="Trocar o dia"><small>Ano ${a}</small><b>${e}, dia ${d}</b></button><button class="bt sol" data-acao="dormir">${svg(IC.lua)}Dormir</button></div>
  ${m?`<section class="painel missao"><small>Missão atual</small><h2>${esc(m.t)}</h2>${m.s?`<p>${esc(m.s)}</p>`:''}<div class="par"><button class="bt" data-marca="${esc(m.k)}">${svg(IC.certo)}Feito</button><a class="bt leve" href="#/trilha">Ver trilha</a></div></section>`:''}
  ${cx?`<h2>Para o Centro Comunitário</h2><a class="painel etapa ${fase(cx)[0]}" href="#/plano"><span class="par2"><small>${esc(cx.e)}, até o dia ${cx.d[1]}</small><em>${fase(cx)[1]}</em></span><b class="tt">${esc(cx.t)}</b><span class="mini">${itensDe(cx).filter(o=>!entregue(o)&&D.itens[o.x[0]]).slice(0,7).map(o=>img(o.x[0],'p g2')).join('')}</span><small>Ver o plano do ano 1</small></a>`:''}
  ${av.length?`<h2>Vem aí</h2><div class="fila">${av.join('')}</div>`:''}
  ${falta.length?`<h2>Para pescar nesta estação</h2><div class="fila casas">${falta.map(i=>casa(i)).join('')}</div>`:''}
  <h2>Sua jornada</h2><a class="painel jornada" href="#/perfeicao">${img('O:434','g')}<span><small>${nivel(tot)}</small><b>${tot}% de perfeição</b>${barra(tot,100)}</span></a>
  <div class="blocos">${anel('#/centro','O:268','Centro Comunitário',...totalCC())}${anel('#/album/peixes','O:128','Peixes',...conta(L.peixes))}${anel('#/album/envio','O:24','Envios',...conta(L.envio))}</div>`]};

T.perfeicao=()=>{const t=totalP();return ['Perfeição',`<section class="painel centro-t">${img('O:434','xg')}<h2>${Math.floor(t)}%</h2><p>${nivel(t)}</p>${barra(t,100)}</section>
  <div class="blocos">${perfeicao().map(([n,w,r,k])=>anel(k==='!pessoas'?'#/vila':'#/album/'+k,k==='!pessoas'?'O:221':L[k].ic,n,Math.round(r*1000),1000,`${(w*r).toFixed(1).replace('.0','').replace('.',',')} de ${w}%`)).join('')}</div>`,'#/inicio']};

const GRUPOS=[['Principal',['centro','envio','peixes','artefatos','minerais','culinaria','criacao','habilidades','ferramentas']],['Segredos e aventuras',['estrelas','monstros','poderes','notas','guaxinins','conquistas']],['Ilha Gengibre e fim de jogo',['nozes','ilha','construcoes']]];
T.colecoes=()=>['Coleções',GRUPOS.map(([t,ks])=>`<h2>${t}</h2><div class="blocos">${ks.map(k=>k==='centro'?anel('#/centro','O:268','Centro Comunitário',...totalCC()):anel('#/album/'+k,L[k].ic,L[k].t,...conta(L[k]))).join('')}</div>`).join('')];

T.album=k=>{const l=L[k];if(!l)return T.colecoes();const x=f(k,{q:'',e:'',falta:false});
  return [l.t,`<section class="painel fino" id="prog">${prog(k)}</section>${modoToque()}
  ${l.l.length>20?`<input class="campo" type="search" placeholder="Buscar" aria-label="Buscar em ${esc(l.t)}" data-q="${k}" value="${esc(x.q)}">`:''}
  <div class="filtros"><button class="chip" data-f="${k}.falta" aria-pressed="${x.falta}">Só o que falta</button>${l.est?chips(k+'.e',ESTS.map(e=>[e,e]),x.e):''}</div><div id="conteudo">${album(k)}</div>`,'#/colecoes']};
const prog=k=>{const c=conta(L[k]);return `<span><b>${c[0]} de ${c[1]}</b><small>${esc(L[k].s)}</small></span>${barra(...c)}`};
function album(k){const x=F[k],q=norm(x.q),v=L[k].l.filter(i=>(!q||norm(i.t+' '+(i.s||'')+' '+(D.itens[i.i]?.[1]||'')).includes(q))&&(!x.e||i.e.includes(x.e))&&(!x.falta||!cheio(i)));
  if(!v.length)return vazioTela('Nada por aqui com esses filtros.');
  return [...new Set(v.map(i=>i.g))].map(g=>{const s=v.filter(i=>i.g===g);return (g?`<h2>${esc(g)}</h2>`:'')+(s[0].i?`<div class="casas">${s.map(i=>casa(i)).join('')}</div>`:`<div class="medalhas">${s.map(i=>medalha(i,L[k].ic)).join('')}</div>`)}).join('')}

const ICS={'Pantry':'O:24','Crafts Room':'O:20','Fish Tank':'O:145','Boiler Room':'O:334','Vault':'O:336','Bulletin Board':'O:79','Abandoned Joja Mart':'O:268'};
T.centro=()=>['Centro Comunitário',`<section class="painel"><div class="par2"><b>Conjuntos do seu jogo</b>${seg([[0,'Padrão'],[1,'Remixado']],+S.remix,'data-remix')}</div>${S.remix?'<p class="fraco">Aparecem todos os conjuntos possíveis. Marque só os que saíram no seu.</p>':''}<a class="bt largo" href="#/plano">Plano para o primeiro ano</a></section>
  <div class="blocos">${D.salas.map(s=>anel('#/sala/'+encodeURIComponent(s.k),D.itens[ICS[s.k]]?ICS[s.k]:'O:268',s.n,sala(s).f,s.t)).join('')}</div>`,'#/colecoes'];
const itemCC=(s,b,x,n)=>({k:bKey(s,b,n),t:x[0]==='-1'?fmt(x[1])+' ouros':nome(x[0]),s:`${b.n}: ${x[0]==='-1'?'pagar':x[1]+'x'}${x[0]!=='-1'&&x[2]?', qualidade '+QUAL[x[2]]+' ou melhor':''}`,i:D.itens[x[0]]?x[0]:null,cc:1});
T.sala=k=>{const s=D.salas.find(s=>s.k===k);if(!s)return T.centro();const {bs,f:fe}=sala(s);
  return [s.n,`<section class="painel fino"><span><b>${fe} de ${s.t} conjuntos</b><small>Recompensa: ${esc(s.pr)}</small></span>${barra(fe,s.t)}</section>${modoToque()}
  ${bs.map(b=>{const vs=visiveis(b),n=vs.filter(v=>S.c[bKey(s,b,v.n)]).length,ok=n>=b.q;return `<section class="painel conj${ok?' pronto':''}" data-conj="${esc(s.k+b.k)}"><div class="par2"><h2>${esc(b.n)}</h2><em>${ok?'Completo':`${n} de ${b.q}`}</em></div>${vs.length>b.q&&!ok?`<p class="fraco">Escolha ${b.q} entre ${vs.length}</p>`:''}<div class="casas">${vs.map(({x,n})=>casa(itemCC(s,b,x,n),x[0]==='-1'?0:x[1],x[0]==='-1'?0:x[2])).join('')}</div>${b.r?`<p class="fraco">Prêmio: ${b.r[1]>1?b.r[1]+'x ':''}${esc(nome(b.r[0]))}</p>`:''}</section>`}).join('')}`,'#/centro']};

T.vila=()=>{const x=f('vila',{q:'',m:''});return ['Vila',`<input class="campo" type="search" placeholder="Nome ou presente" aria-label="Buscar morador" data-q="vila" value="${esc(x.q)}">
  <div class="filtros">${chips('vila.m',[['c','Casáveis'],['falta','Falta amizade'],['niver','Por aniversário']],x.m)}</div><div id="conteudo">${vila()}</div>`]};
function vila(){const x=F.vila,q=norm(x.q),o=p=>ESTS.indexOf(p.a[0])*28+p.a[1];
  const v=C.pessoas.filter(p=>(!q||norm(p.n+' '+p.am.map(nome).join(' ')).includes(q))&&(x.m!=='c'||p.c)&&(x.m!=='falta'||(S.h[p.id]||0)<meta(p))).sort(x.m==='niver'?(a,b)=>o(a)-o(b):(a,b)=>a.n.localeCompare(b.n));
  if(!v.length)return vazioTela('Ninguém com esse nome ou presente.');
  const bl=l=>`<div class="blocos">${l.map(pessoaBloco).join('')}</div>`;
  return x.m==='niver'?ESTS.map(e=>{const l=v.filter(p=>p.a[0]===e);return l.length?`<h2>${e}</h2><div class="blocos">${l.map(p=>`<a class="bloco" href="#/pessoa/${p.id}">${rosto(p.id)}<b>${esc(p.n)}</b><small>dia ${p.a[1]}</small></a>`).join('')}</div>`:''}).join(''):bl(v)}
const coracoes=p=>`<div class="coras" role="group" aria-label="Corações de ${esc(p.n)}">${Array.from({length:maxH(p)},(_,i)=>`<button data-cora="${p.id}:${i+1}" aria-label="${i+1} corações">${CORA((S.h[p.id]||0)>i?'on':'')}</button>`).join('')}</div>`;
T.pessoa=id=>{const p=C.pessoas.find(p=>p.id===id);if(!p)return T.vila();
  return [p.n,`<section class="painel perfil">${rosto(p.id,'xg')}<p>${esc(p.t)}</p>${coracoes(p)}</section>
  <div class="fatos"><div><small>Aniversário</small><b>${p.a[1]} de ${p.a[0].toLowerCase()}</b></div><div><small>Casamento</small><b>${p.c?'Pode casar':p.id==='Krobus'?'Pode morar junto':'Não casa'}</b></div><div class="todo"><small>Onde fica</small><b>${esc(p.m)}</b></div></div>
  <h2>Ama ganhar</h2><div class="casas">${p.am.map(casaItem).join('')}</div>
  <details class="painel"><summary>Dicas de presente</summary><p>Quase todos também amam ${C.amorUniversal.map(nome).map(esc).join(', ').toLowerCase()}. A Haley odeia fragmento prismático e a Penny odeia pé de coelho.</p><p>São 2 presentes por semana. No aniversário o presente vale 8 vezes mais.</p></details>
  ${p.ev.length?`<h2>Eventos de coração</h2>${p.ev.map(([h,t])=>{const k=`ev:${p.id}:${h}`,v=S.c[k];return `<button class="evento${v?' tem':''}" data-marca="${k}" aria-pressed="${!!v}"><span class="n">${CORA('on')}<b>${h}</b></span><span>${esc(t)}<small>${v?'Já vi':'Toque quando assistir'}</small></span></button>`}).join('')}`:''}
  <button class="bt leve largo" data-pergunta="Me fale da rotina de ${esc(p.n)}: onde encontrar em cada dia e como ganhar amizade rápido?">Perguntar sobre ${esc(p.n)}</button>`,'#/vila']};

T.guias=()=>['Guias',`<a class="painel jornada" href="#/plano">${img('O:268','g')}<span><small>Dia a dia, estação por estação</small><b>Centro Comunitário no ano 1</b></span></a><div class="blocos dois">${[['#/trilha','BC:8','Trilha','Do dia 1 à perfeição'],['#/plantas','O:400','Plantações','O que dá mais lucro'],['#/calendario','O:591','Calendário','Festivais e aniversários'],['#/dicas','O:Book_WildSeeds','Dicas','O que mais confunde']].map(x=>`<a class="bloco grande" href="${x[0]}">${img(D.itens[x[1]]?x[1]:'O:434','xg')}<b>${x[2]}</b><small>${x[3]}</small></a>`).join('')}</div>`];
T.trilha=()=>{const atual=missoes()[0]?.k;let n=0;const X=[24,13,24,50,76,87,76,50];
  return ['Trilha',C.roteiro.map(g=>{const l=L.roteiro.l.filter(i=>i.g===g.t),f=l.filter(i=>S.c[i.k]).length,xs=l.map((_,i)=>X[(n+i)%8]);n+=l.length;const H=118,pts=xs.map((x,i)=>[x,i*H+31]);
    const cam=pts.map(([x,y],i)=>i?`C${pts[i-1][0]} ${y-H/2} ${x} ${y-H/2} ${x} ${y}`:`M${x} ${y}`).join('');
    return `<section class="capitulo"><div class="faixa"><b>${esc(g.t)}</b><em>${f} de ${l.length}</em></div><div class="caminho" style="height:${l.length*H}px"><svg viewBox="0 0 100 ${l.length*H}" preserveAspectRatio="none" aria-hidden="true"><path d="${cam}"/></svg>${l.map((i,j)=>{reg(i);const v=S.c[i.k],ag=i.k===atual;return `<button class="no${xs[j]>50?' esq':''}${v?' tem':ag?' agora':''}" style="--l:${xs[j]===50?'min(122px,33vw)':'min(180px,44vw)'};left:${xs[j]}%;top:${j*H+4}px" data-abre="${i.k}" aria-label="${esc(i.t)}${v?', feito':''}"><i>${v?svg(IC.certo):ag?galinha():j+1}</i><span>${esc(i.t)}</span></button>`}).join('')}</div></section>`}).join(''),'#/guias']};
/* ---------- Plano do Centro Comunitário no ano 1 ---------- */
const CCDE={};D.salas.forEach(s=>s.b.forEach(b=>{CCDE[s.k+'|'+b.k]=[s,b]}));
const itensDe=x=>(x.i||[]).flatMap(r=>{const [s,b,ns]=r.split('|'),[S0,B]=CCDE[s+'|'+b];return ns.split(',').map(n=>({s:S0,b:B,x:B.x[n],n:+n}))});
const entregue=o=>!!S.c[bKey(o.s,o.b,o.n)]||feito(o.s,o.b);
const fimPlano=x=>x.i?itensDe(x).every(entregue):!!S.c['pl:'+x.c];
const diaAno=(e,d)=>ESTS.indexOf(e)*28+d;
function fase(x){const {e,d,a}=S.dia,h=diaAno(e,d),de=diaAno(x.e,x.d[0]),fim=diaAno(x.e,x.d[1]);
  if(fimPlano(x))return ['feito','Feito'];
  if(h<de&&a===1)return ['depois',x.e===e?`Em ${de-h} ${de-h===1?'dia':'dias'}`:'Mais tarde'];
  if(a>1&&x.e!==e)return ['depois',x.e];if(h<de)return ['depois',`Em ${de-h} dias`];
  if(h>fim)return ['passou',x.p?'Prazo passou: veja o plano B':'Prazo passou'];
  const f=fim-h;return [x.x&&f<=5?'urgente':'agora',f===0?'Último dia':`${f===1?'Falta':'Faltam'} ${f} ${f===1?'dia':'dias'}`]}
const agoraCC=()=>C.plano.filter(x=>['agora','urgente'].includes(fase(x)[0])).sort((a,b)=>(fase(b)[0]==='urgente')-(fase(a)[0]==='urgente')||(b.x||0)-(a.x||0)||a.d[1]-b.d[1]);
const planoIA=()=>C.plano.filter(x=>['agora','urgente','passou'].includes(fase(x)[0])).map(x=>`${x.t} (${x.e}, dias ${x.d[0]} a ${x.d[1]}; falta: ${itensDe(x).filter(o=>!entregue(o)).map(o=>nome(o.x[0])).join(', ')||'fazer a etapa'})`).join('; ')||'nada em aberto';
const etapa=x=>{const [f,txt]=fase(x),it=itensDe(x),n=it.filter(entregue).length;return `<section class="painel etapa ${f}"><div class="par2"><small>${x.d[0]===x.d[1]?`Dia ${x.d[0]}`:`Dias ${x.d[0]} a ${x.d[1]}`}</small><em>${txt}</em></div><h2>${esc(x.t)}</h2><p>${esc(x.s)}</p>${x.p&&f!=='feito'?`<p class="planob"><b>Plano B:</b> ${esc(x.p)}</p>`:''}
  ${it.length?`<div class="casas">${it.map(o=>casa({...itemCC(o.s,o.b,o.x,o.n),pronto:entregue(o)},o.x[0]==='-1'?0:o.x[1],o.x[0]==='-1'?0:o.x[2])).join('')}</div>`:`<div class="selos">${selo('pl:'+x.c,'Marcar como feito','Feito')}</div>`}</section>`};
T.plano=()=>{const x=f('plano',{e:S.dia.e}),l=C.plano.filter(p=>p.e===x.e),cc=totalCC(),ord={passou:0,urgente:0,agora:0,depois:1,feito:2};
  return ['Centro no ano 1',`<section class="painel fino"><span><b>${cc[0]} de ${cc[1]} conjuntos</b><small>${S.dia.a===1?`${112-diaAno(S.dia.e,S.dia.d)} dias até o fim do ano 1`:`Você está no ano ${S.dia.a}: siga pela estação`}</small></span>${barra(...cc)}</section>
  ${S.remix?'<p class="fraco aviso-r">O plano segue os conjuntos padrão. No remixado, parte dos itens muda: confira cada sala.</p>':''}
  <div class="modo">${seg(ESTS.map(e=>[e,e]),x.e,'data-plano')}</div>${modoToque()}
  ${[...l].sort((a,b)=>ord[fase(a)[0]]-ord[fase(b)[0]]).map(etapa).join('')}
  <button class="bt leve largo" data-pergunta="Olhando o meu progresso, o que devo priorizar esta semana para completar o Centro Comunitário no primeiro ano?">Perguntar o que priorizar</button>
  <p class="fraco meio">O resultado depende um pouco de sorte: repolho roxo, trufa e pé de coelho podem atrasar tudo.</p>`,'#/guias']};
T.plantas=()=>{const x=f('plantas',{e:S.dia.e}), aqui=x.e===S.dia.e, resto=28-S.dia.d+1;
  const l=C.plantas.filter(p=>p[1].includes(x.e)).map(([i,es,d,r,v,c,o])=>{const n=r?1+Math.floor((27-d)/r):Math.floor(27/d), m=i==='O:258'?3:i==='O:282'?2:i==='O:433'?4:1, custo=r?c:c*n, dias=r?d+(n-1)*r:d*n;return {i,d,r,v,o,g:n>0?(n*m*v-custo)/dias:0,longa:d>27,tarde:aqui&&es.length===1&&d>=resto}}).sort((a,b)=>b.g-a.g), mx=Math.max(...l.map(p=>p.g),1);
  return ['Plantações',`<div class="filtros">${chips('plantas.e',[...ESTS,'Estufa'].map(e=>[e,e]),x.e)}</div><p class="fraco">Lucro por dia plantando no dia 1, em qualidade normal e sem fertilizante.${aqui?` Restam ${resto} dias nesta estação.`:''}</p>
  <div class="medalhas">${l.map(p=>`<button class="planta" data-item="${p.i}"><span class="par2">${img(p.i)}<strong>${p.longa?'Longa':p.g.toFixed(1).replace('.',',')}</strong></span><b>${esc(nome(p.i))}</b>${barra(p.g,mx)}<small>${p.d} dias${p.r?`, depois a cada ${p.r}`:''}. Vende por ${fmt(p.v)}.</small>${p.o?`<small>${esc(p.o)}</small>`:''}${p.tarde?'<em>Não dá mais tempo</em>':''}</button>`).join('')}</div>`,'#/guias']};

const mes=(e,hoje,sel)=>`<div class="mes">${Array.from({length:28},(_,i)=>{const d=i+1,ps=C.pessoas.filter(p=>p.a[0]===e&&p.a[1]===d),fs=C.festivais.some(x=>x[0]===e&&x[1]<=d&&x[2]>=d);return `<button data-dia-ver="${e}:${d}" class="${fs?'fest ':''}${hoje===d?'hoje ':''}${sel===d?'sel':''}" aria-label="Dia ${d}${fs?', festival':''}${ps.length?', aniversário: '+ps.map(p=>p.n).join(', '):''}"><small>${d}</small>${ps[0]?rosto(ps[0].id):fs?img('O:434','p'):''}</button>`}).join('')}</div>`;
const doDia=(e,d)=>{const fs=C.festivais.filter(x=>x[0]===e&&x[1]<=d&&x[2]>=d),ps=C.pessoas.filter(p=>p.a[0]===e&&p.a[1]===d);
  return fs.map(x=>`<section class="painel"><h2>${esc(x[3])}</h2><p>${x[2]>x[1]?`Dias ${x[1]} a ${x[2]}. `:''}${esc(x[4])}</p></section>`).join('')+ps.map(p=>`<section class="painel"><a class="aviso-card solto" href="#/pessoa/${p.id}">${rosto(p.id)}<span><small>Aniversário</small><b>${esc(p.n)}</b></span></a><div class="casas">${p.am.slice(0,4).map(casaItem).join('')}</div></section>`).join('')||'<p class="fraco">Dia livre, sem festival nem aniversário.</p>'};
T.calendario=()=>{const x=f('cal',{e:S.dia.e,d:S.dia.d});return ['Calendário',`${seg(ESTS.map(e=>[e,e]),x.e,'data-cal')}<section class="painel">${mes(x.e,x.e===S.dia.e?S.dia.d:0,x.d)}</section><h2>${x.e}, dia ${x.d}</h2>${doDia(x.e,x.d)}`,'#/guias']};
const DICAS=[['O:434','Energia e tempo','O dia vai das 6h às 2h. Durma antes da meia-noite para recuperar toda a energia. Desmaiar às 2h custa ouro.'],['O:446','Sorte do dia','A TV mostra a sorte. Guarde a Caverna da Caveira para os dias de espíritos muito felizes.'],['BC:130','Guarde um de tudo','Antes de vender, deixe um de cada colheita, peixe e item de coleta no baú. O Centro Comunitário pede quase todos.'],['O:268','Joja ou Centro Comunitário','Comprar o título da Joja (5.000 ouros) encerra o Centro Comunitário naquele save. As recompensas principais são as mesmas, só que pagas em ouro.'],['O:336','Profissões que rendem','Cultivo: Lavrador no nível 5 e Artesão no 10. Pesca: Pescador e depois Pescador experiente. Dá para trocar na estátua do esgoto por 10.000 ouros.'],['O:368','Fertilizante e qualidade','Qualidade ouro depende do nível de Cultivo e do fertilizante. Ponha o fertilizante antes de a planta crescer.'],['O:348','Vinho e conserva','Barril triplica o preço da fruta. Jarra de conserva dobra o preço e soma 50 ouros. Use barril nas frutas caras e jarra nas baratas.'],['O:621','Aspersores','O de qualidade rega 8 espaços e o de irídio rega 24. Eles liberam sua manhã.'],['O:176','Animais','Dê carinho todo dia e deixe sair no sol. No inverno, mantenha feno e um aquecedor.'],['O:74','O que não vender cedo','Fragmento prismático (o primeiro vira a Espada da Galáxia no deserto), sementes antigas, repolho roxo, trufa e pé de coelho.']];
T.dicas=()=>['Dicas',`<div class="baralho" tabindex="0" aria-label="Cartas de dicas">${DICAS.map((x,i)=>`<section class="painel cartao"><small>${i+1} de ${DICAS.length}</small>${img(D.itens[x[0]]?x[0]:'O:434','xg')}<h2>${x[1]}</h2><p>${x[2]}</p></section>`).join('')}</div><p class="fraco meio">Arraste para o lado para ver a próxima.</p>`,'#/guias'];

T.buscar=()=>{const x=f('buscar',{q:''});return ['Buscar',`<input class="campo" type="search" placeholder="Item, morador ou festival" aria-label="Buscar no guia" data-q="buscar" value="${esc(x.q)}"><div id="conteudo">${achados()}</div>`,'#/inicio']};
function achados(){const q=norm(F.buscar.q.trim());if(q.length<2)return vazioTela('Procure um item para ver onde achar, para que serve e quem ama.');
  const ps=C.pessoas.filter(p=>norm(p.n).includes(q)), is=Object.keys(D.itens).filter(i=>norm(D.itens[i][0]+' '+D.itens[i][1]).includes(q)).slice(0,60), fs=C.festivais.filter(x=>norm(x[3]).includes(q));
  return ((ps.length?`<h2>Moradores</h2><div class="blocos">${ps.map(pessoaBloco).join('')}</div>`:'')+(fs.length?`<h2>Festivais</h2><div class="fila">${fs.map(x=>`<button class="aviso-card" data-dia-ver="${x[0]}:${x[1]}">${img('O:434','g')}<span><small>${x[1]} de ${x[0].toLowerCase()}</small><b>${esc(x[3])}</b></span></button>`).join('')}</div>`:'')+(is.length?`<h2>Itens</h2><div class="casas">${is.map(casaItem).join('')}</div>`:'')||vazioTela('Não achei isso no guia.'))+`<button class="bt leve largo" data-pergunta="${esc(F.buscar.q)}">Perguntar para a Pipoca</button>`}

/* ---------- Conversa ---------- */
const SUG=['O que faço agora no meu save?','Melhor plantação desta estação?','Como chego à Ilha Gengibre?','Quem é mais fácil de casar?'];
T.conversa=()=>['Pergunte à Pipoca',`<div id="chat" aria-live="polite">${conversa.length?conversa.map((m,i)=>balao(m,i)).join(''):`<div class="ola">${galinha('gg')}<div class="msg ia"><p>Oi! Eu sou a Pipoca. ${IA.chave?'Pergunte qualquer coisa do jogo que eu olho o seu progresso antes de responder.':'Já sei procurar itens e moradores aqui no guia. Para eu responder de tudo, me dê uma chave do Gemini.'}</p></div>${IA.chave?'':formChave()}<div class="sug">${SUG.map(s=>`<button class="chip" data-manda="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`}</div>
  <form id="perg" autocomplete="off"><div>${conversa.length&&!pedido?'<button type="button" class="chip" data-acao="limpar">Nova conversa</button>':''}</div><div class="linha-perg"><textarea id="q" rows="1" aria-label="Sua pergunta" placeholder="Pergunte alguma coisa">${esc(rascunho)}</textarea><button class="bt redondo" aria-label="${pedido?'Parar':'Enviar'}">${svg(pedido?IC.parar:IC.enviar)}</button></div></form>`];
const formChave=()=>`<section class="painel"><h2>Ligar a Pipoca ao Gemini</h2><p>Crie uma chave no <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> e cole aqui. Ela fica só neste aparelho.</p><input class="campo" id="chave" type="password" autocomplete="off" placeholder="Chave do Gemini" aria-label="Chave do Gemini" value="${esc(IA.chave)}"><button class="bt largo" data-acao="salvaria">Salvar chave</button></section>`;
const pista=c=>`<div class="pista">${Object.values(c||{}).map(x=>`<div class="raia ${x.s}">${galinha()}<span>${esc(x.n)}</span></div>`).join('')}</div>`;
function balao(m,i){if(m.r==='user')return `<div class="msg eu">${esc(m.t)}</div>`;
  const l=m.local;
  return `<div class="msg ia" id="m${i}">${m.pend&&!m.t?`<p class="fraco">Quem responde primeiro?</p>${pista(m.corrida)}`:md(m.t)}${l?(l.p.length?`<div class="blocos">${l.p.map(id=>pessoaBloco(C.pessoas.find(p=>p.id===id))).join('')}</div>`:'')+(l.i.length?`<div class="casas">${l.i.map(casaItem).join('')}</div>`:''):''}
  ${m.f?.length?`<div class="fontes">${m.f.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join('')}</div>`:''}${m.sug?`<iframe class="sugg" title="Buscas sugeridas pelo Google" sandbox="allow-popups allow-popups-to-escape-sandbox" srcdoc="${esc('<base target="_blank">'+m.sug)}"></iframe>`:''}
  ${m.modelo?`<small class="quem">${esc(m.modelo)} chegou primeiro, em ${(m.tempo/1000).toFixed(1).replace('.',',')} s${m.semWeb?'. Sem pesquisa no Google: sua chave não liberou.':''}</small>`:''}</div>`}
function md(t){ // markdown mínimo, sempre depois de escapar
  const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|\s)\*(\S[^*]*)\*/g,'$1<em>$2</em>').replace(/`([^`]+)`/g,'$1');
  let h='',li='';const fecha=()=>{if(li){h+=`</${li}>`;li=''}};
  for(const l of t.split('\n')){const u=l.match(/^\s*[-*•]\s+(.*)/),o=l.match(/^\s*\d+[.)]\s+(.*)/),k=u?'ul':o?'ol':'';
    if(k){if(li!==k){fecha();h+=`<${k}>`;li=k}h+=`<li>${inl((u||o)[1])}</li>`}else if(l.trim()){fecha();const c=l.match(/^#+\s+(.*)/);h+=`<p>${c?`<b>${inl(c[1])}</b>`:inl(l)}</p>`}}
  fecha();return h}
const noChat=()=>rota()[0]==='conversa', descer=()=>scrollTo(0,document.body.scrollHeight);
let quadro=0;
function mandar(q){q=q.trim();if(!q||pedido)return;som('enviar');
  if(!IA.chave){const r=achar(q),n=r.p.length+r.i.length;conversa.push({r:'user',t:q},{r:'model',local:r,t:n?'Achei isto no guia. Toque para abrir:':'Isso eu ainda não sei responder só com o guia. Com uma chave do Gemini, colocada em Ajustes, eu respondo.'});rascunho='';if(!noChat())return location.hash='#/conversa';desenhar();descer();setTimeout(()=>som('chegou'),150);return}
  if(!noChat())location.hash='#/conversa';
  gemini(q,{aoMudar:m=>{cancelAnimationFrame(quadro);quadro=requestAnimationFrame(()=>{const e=$('#m'+conversa.indexOf(m));if(!e||!noChat())return;const perto=innerHeight+scrollY>document.body.scrollHeight-140;e.outerHTML=balao(m,conversa.indexOf(m));if(perto)descer()})},
    aoFim:(q,m)=>{cancelAnimationFrame(quadro);if(noChat()){const foco=document.activeElement?.id==='q';rascunho=$('#q')&&q==='fim'?$('#q').value:rascunho;desenhar();descer();if(foco)$('#q').focus()}if(q==='fim')som(m.erro?'erro':'chegou')}})}

/* ---------- Ajustes ---------- */
T.ajustes=()=>['Ajustes',`<section class="painel">${chave('Sons e vibração',P.som,'som')}${chave('Modo noite',P.tema==='noite','tema')}</section>
  ${formChave()}
  ${IA.chave?`<section class="painel"><h2>Corrida de modelos</h2><p>Largam três de cada vez e vale a resposta de quem começar a escrever primeiro. Os outros são cancelados. Cada pergunta conta no limite de todos os que largaram.</p>
  <div class="placar">${modelos().map(m=>{const x=IA.placar[m.id],on=!IA.fora.includes(m.id);return `<button class="chave" role="switch" aria-checked="${on}" data-modelo="${m.id}"><span>${m.n}<small>${x?`${x.v} ${x.v===1?'vitória':'vitórias'}, cerca de ${(x.ms/1000).toFixed(1).replace('.',',')} s`:'Ainda não correu'}</small></span><i></i></button>`}).join('')}</div>
  ${chave('Pesquisar no Google ao responder<small>Pode exigir cobrança ativa na sua conta do Google. Se não der, respondo sem pesquisar.</small>',IA.web,'web')}</section>`:''}
  <section class="painel"><h2>Backup</h2><p>O progresso fica só neste aparelho. Baixe uma cópia para guardar ou levar a outro celular.</p><div class="par"><button class="bt leve" data-acao="exportar">Baixar</button><button class="bt leve" data-acao="importar">Restaurar</button></div><input type="file" id="arq" accept="application/json,.json" hidden></section>
  <button class="bt leve largo" data-acao="zerar">Apagar progresso</button>
  <p class="fraco">Guia de fã, sem ligação com a ConcernedApe. Stardew Valley e as imagens dos itens pertencem à ConcernedApe. Dados: projetos stardew.app (MIT) e stardewids.</p>`,'#/inicio'];

/* ---------- Folha que sobe: item, missão ou dia ---------- */
let refazer=null;
function abrir(fn){const nova=!ficha.open;refazer=fn;ficha.innerHTML=`<button class="ico x" data-acao="fechar" aria-label="Fechar">${svg(IC.fechar)}</button>`+fn();if(nova){som('abrir');ficha.showModal()}ficha.scrollTop=0}
const selo=(k,t,ja)=>`<button class="selo${S.c[k]?' tem':''}" data-marca="${esc(k)}" aria-pressed="${!!S.c[k]}"><i>${svg(IC.certo)}</i>${S.c[k]?ja:t}</button>`;
const SELOS={'pe:':['Marcar como pescado','Pescado'],'en:':['Marcar como enviado','Enviado'],'mu:':['Marcar como doado ao museu','Doado ao museu'],'cu:':['Marcar como cozinhado','Cozinhado'],'cr:':['Marcar como fabricado','Fabricado']};
const abrirItem=(i,x)=>abrir(()=>{const r=fatos(i);
  return `<div class="cab"><span class="vao">${img(i,'xg')}</span><div><h1>${esc(nome(i))}</h1><p class="fraco">${esc(D.itens[i][1])}</p></div></div>
  <div class="selos">${x?.cc?`<p class="fraco">${esc(x.s)}</p>${selo(x.k,'Marcar como entregue','Entregue no conjunto')}`:''}${Object.keys(SELOS).filter(p=>TODAS.has(p+i)).map(p=>selo(p+i,...SELOS[p])).join('')}</div>
  ${r.map(([t,l])=>`<h3>${t}</h3>${l.map(x=>`<p>${esc(x)}</p>`).join('')}`).join('')||'<p>O guia não tem mais detalhes deste item.</p>'}
  <button class="bt leve largo" data-pergunta="Como conseguir e para que serve ${esc(nome(i))} (${esc(D.itens[i][1])})?">Perguntar sobre este item</button>`});
const abrirTexto=i=>abrir(()=>`<div class="cab">${i.ic?`<span class="vao">${img(i.ic,'xg')}</span>`:''}<div><h1>${esc(i.t)}</h1>${i.g?`<p class="fraco">${esc(i.g)}</p>`:''}</div></div>${i.s?`<p>${esc(i.s)}</p>`:''}
  ${i.max>1?`<div class="passo"><button class="bt leve redondo" data-soma="-1" data-de="${esc(i.k)}" aria-label="Menos uma">−</button><output>${val(i)} de ${i.max}</output><button class="bt redondo" data-soma="1" data-de="${esc(i.k)}" aria-label="Mais uma">+</button></div>`:`<div class="selos">${selo(i.k,'Marcar como feito','Feito')}</div>`}
  <button class="bt leve largo" data-pergunta="Explique em detalhes: ${esc(i.t)}">Perguntar sobre isso</button>`);
const abrirK=k=>{const i=REG[k];if(i)i.i?abrirItem(i.i,i):abrirTexto(i)};
const abrirCal=()=>{const x={...S.dia};abrir.x=x;abrir(()=>`<h1>Que dia é no seu jogo?</h1><div class="passo"><button class="bt leve redondo" data-ano="-1" aria-label="Ano anterior">−</button><output>Ano ${x.a}</output><button class="bt redondo" data-ano="1" aria-label="Próximo ano">+</button></div>${seg(ESTS.map(e=>[e,e]),x.e,'data-esc')}${mes(x.e,0,x.d).replaceAll('data-dia-ver','data-escolhe')}<button class="bt largo" data-acao="usardia">Usar ${x.e.toLowerCase()}, dia ${x.d}</button>`)};

/* ---------- Marcar ---------- */
const listasDe=k=>Object.values(L).filter(l=>l.l.some(i=>i.k===k));
const situacao=k=>{const r=[];if(k.startsWith('cc:'))D.salas.forEach(s=>s.b.forEach(b=>{if(k.startsWith(`cc:${s.k}:${b.k}:`))r.push([feito(s,b),b.n,b.r&&D.itens[b.r[0]]?b.r[0]:'O:268'],[sala(s).f>=s.t,s.n,ICS[s.k]])}));
  else listasDe(k).forEach(l=>{const c=conta(l);r.push([c[0]>=c[1],l.t,l.ic])});return r};
function aplicar(k,el,muda,subiu){const antes=situacao(k);muda();salvar();const ok=subiu();
  som(ok?'marcar':'desmarcar');if(ok){vibrar(12);faiscas(el)}
  const nv=situacao(k).filter((x,i)=>x[0]&&!antes[i][0]).pop();if(ok&&nv)setTimeout(()=>festa(nv[1],img(nv[2],'xg')),350);
  atualizar();if(ok)document.querySelectorAll(`[data-k="${CSS.escape(k)}"],[data-marca="${CSS.escape(k)}"],[data-abre="${CSS.escape(k)}"]`).forEach(e=>e.classList.add('pulo'))}
const marcar=(k,el)=>aplicar(k,el,()=>{if(S.c[k])delete S.c[k];else S.c[k]=1},()=>!!S.c[k]);
const somar=(i,n,el)=>{const a=val(i),b=n?Math.max(0,Math.min(i.max,a+n)):(a+1)%(i.max+1);if(a!==b)aplicar(i.k,el,()=>{S.n[i.k]=b},()=>b>a)};

/* ---------- Navegação ---------- */
const rota=()=>{const [a,...b]=location.hash.slice(2).split('/');return [T[a]?a:'inicio',decodeURIComponent(b.join('/'))]};
const MENU=[['inicio','Hoje','O:24'],['colecoes','Coleções','BC:130'],['conversa','Pipoca',''],['vila','Vila','@Abigail'],['guias','Guias','O:Book_WildSeeds']];
const ABA={perfeicao:'inicio',buscar:'inicio',ajustes:'inicio',centro:'colecoes',sala:'colecoes',album:'colecoes',pessoa:'vila',plantas:'guias',calendario:'guias',dicas:'guias',trilha:'guias',plano:'guias'};
let cenaDe='';
function cena(){const c=$('#cena'),on=rota()[0]==='inicio';c.hidden=!on;if(on&&cenaDe!==S.dia.e){cenaDe=S.dia.e;c.style.backgroundImage=`url(${paisagem(cenaDe)})`;
  c.innerHTML=`<i class="nuvem"></i><i class="nuvem b"></i>${Array.from({length:9},(_,i)=>`<i class="cai" style="left:${i*11+4}%;animation-delay:${-i*1.7}s;animation-duration:${9+i%4*2}s;background:${PAIS[cenaDe].f[i%2]}"></i>`).join('')}<button class="passeia" data-acao="cacareja" aria-label="Fazer carinho na galinha">${galinha()}</button>`}}
function desenhar(entrar){
  const [a,p]=rota(), [t,h,volta]=T[a](p), aba=ABA[a]||a, H=document.documentElement;
  H.dataset.tema=P.tema;H.dataset.tela=a;cena();
  $('#topo').innerHTML=`${volta?`<a class="ico" href="${volta}" aria-label="Voltar">${svg(IC.volta)}</a>`:''}<h1>${esc(t)}</h1><button class="ico" data-acao="som" aria-label="${P.som?'Desligar som':'Ligar som'}">${svg(P.som?IC.som:IC.mudo)}</button><a class="ico" href="#/buscar" aria-label="Buscar">${svg(IC.busca)}</a><a class="ico" href="#/ajustes" aria-label="Ajustes">${svg(IC.ajustes)}</a>`;
  document.title=a==='inicio'?t:t+' · Guia do Vale';
  tela.classList.remove('entra');tela.innerHTML=h;if(entrar){void tela.offsetWidth;tela.classList.add('entra')}
  $('#menu').innerHTML=MENU.map(([k,n,i])=>`<a href="#/${k}"${k===aba?' aria-current="page"':''}>${!i?galinha():i[0]==='@'?rosto(i.slice(1)):img(i)}<span>${n}</span></a>`).join('')}
const redesenhar=()=>{const y=scrollY,g=[...tela.querySelectorAll('.fila,.filtros,.baralho')].map(e=>e.scrollLeft);desenhar();[...tela.querySelectorAll('.fila,.filtros,.baralho')].forEach((e,i)=>e.scrollLeft=g[i]||0);scrollTo(0,y)};
const atualizar=()=>{redesenhar();if(ficha.open&&refazer){const y=ficha.scrollTop;ficha.innerHTML=ficha.querySelector('.x').outerHTML+refazer();ficha.scrollTop=y}};
const fechar=()=>{if(ficha.open){som('fechar');ficha.close()}};
const pos={};let atual=location.hash;
history.scrollRestoration='manual';
addEventListener('scroll',()=>{pos[atual]=scrollY},{passive:true});
addEventListener('hashchange',()=>{const y=pos[location.hash]||0;atual=location.hash;if(ficha.open)ficha.close();som('aba');desenhar(true);
  const a=rota()[0], no=a==='trilha'&&!y&&$('.no.agora');if(a==='conversa')conversa.length?descer():scrollTo(0,0);else if(no)no.scrollIntoView({block:'center'});else scrollTo(0,y);tela.focus({preventScroll:true})});

const ACOES={
  dormir(){const {e,d,a}=S.dia,n=prox(e,d,1);if($('.noite'))return;noite(`${n.e}, dia ${n.d}`,()=>{S.dia={...n,a:a+(e==='Inverno'&&d===28?1:0)};delete F.cal;delete F.plano;salvar();redesenhar()})},
  calendario(){abrirCal()},usardia(){S.dia={...abrir.x};delete F.cal;delete F.plano;delete F.plantas;salvar();fechar();redesenhar();som('marcar')},
  fechar(){fechar()},cacareja(b){som('galinha');b.classList.remove('feliz');void b.offsetWidth;b.classList.add('feliz');faiscas(b,6,['#b5483f'])},
  som(){P.som=!P.som;salvarP();som('marcar');redesenhar()},tema(){P.tema=P.tema==='noite'?'dia':'noite';salvarP();som('toque');redesenhar()},
  limpar(){conversa=[];som('aba');desenhar(true)},
  web(){IA.web=!IA.web;salvarIA();som('toque');redesenhar()},
  async salvaria(b){const c=$('#chave').value.trim();if(!c){IA.chave='';IA.lista=null;salvarIA();avisar('Chave removida.');return redesenhar()}
    b.disabled=true;b.textContent='Conferindo…';try{const l=await conferirChave(c);IA.chave=c;IA.lista=l;salvarIA();som('festa');avisar(`Chave certa! ${modelos().length} modelos prontos para correr.`);desenhar()}catch(e){som('erro');avisar(e.message);b.disabled=false;b.textContent='Salvar chave'}},
  exportar(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'guia-vale',v:1,dados:S})],{type:'application/json'}));a.download=`guia-do-vale-ano${S.dia.a}-${S.dia.e.toLowerCase()}-${S.dia.d}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)},
  importar(){$('#arq').click()},
  zerar(){if(confirm('Apagar todas as marcações? Não dá para desfazer sem um backup.')){S=vazio();salvar();redesenhar();avisar('Progresso apagado.')}}};
document.addEventListener('click',ev=>{
  if(ev.target===ficha)return fechar();
  const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.acao)return ACOES[d.acao](b);
  if(d.k){const i=REG[d.k];return P.modo!=='marcar'||rota()[0]==='inicio'?abrirK(d.k):i.max>1?somar(i,0,b):marcar(d.k,b)}
  if(d.marca)return marcar(d.marca,b);
  if(d.abre)return abrirK(d.abre);
  if(d.soma)return somar(REG[d.de],+d.soma,b);
  if(d.item)return abrirItem(d.item);
  if(d.cora){const [id,n]=d.cora.split(':'),v=S.h[id]===+n?+n-1:+n,sobe=v>(S.h[id]||0);S.h[id]=v;salvar();som(sobe?'coracao':'desmarcar');if(sobe){vibrar(12);faiscas(b,8,['#b5483f','#d98f9e'])}redesenhar();if(sobe)[...document.querySelectorAll('.coras button')].slice(0,v).forEach((e,i)=>{e.style.animationDelay=i*35+'ms';e.classList.add('pulo')});return}
  if(d.manda)return mandar(d.manda);
  if(d.pergunta){fechar();return mandar(d.pergunta)}
  som('toque');
  if(d.modo){P.modo=d.modo;salvarP();return redesenhar()}
  if(d.remix){S.remix=d.remix==='1';salvar();return redesenhar()}
  if(d.modelo){const on=IA.fora.includes(d.modelo);if(!on&&modelos().filter(m=>!IA.fora.includes(m.id)).length<2)return avisar('Deixe pelo menos um modelo ligado.');IA.fora=on?IA.fora.filter(x=>x!==d.modelo):[...IA.fora,d.modelo];salvarIA();return redesenhar()}
  if(d.plano){F.plano={e:d.plano};return redesenhar()}
  if(d.cal){F.cal={e:d.cal,d:d.cal===S.dia.e?S.dia.d:1};return redesenhar()}
  if(d.diaVer){const [e,n]=d.diaVer.split(':');if(rota()[0]==='calendario'){F.cal={e,d:+n};return redesenhar()}return abrir(()=>`<h1>${e}, dia ${n}</h1>${doDia(e,+n)}`)}
  if(d.esc){abrir.x.e=d.esc;return atualizar()}
  if(d.escolhe){abrir.x.d=+d.escolhe.split(':')[1];return atualizar()}
  if(d.ano){abrir.x.a=Math.max(1,abrir.x.a+ +d.ano);return atualizar()}
  if(d.f){const [k,c]=d.f.split('.');F[k][c]=c==='falta'?!F[k][c]:F[k][c]===d.v&&k!=='plantas'?'':d.v;redesenhar()}
});
document.addEventListener('submit',ev=>{if(ev.target.id!=='perg')return;ev.preventDefault();if(pedido)return pedido.abort();mandar($('#q').value)});
document.addEventListener('keydown',ev=>{if(ev.target.id==='q'&&ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();if(!pedido)mandar(ev.target.value)}});
document.addEventListener('input',ev=>{const t=ev.target;
  if(t.id==='q'){rascunho=t.value;t.style.height='auto';t.style.height=Math.min(140,t.scrollHeight+4)+'px'}
  if(t.dataset.q){const k=t.dataset.q;F[k].q=t.value;$('#conteudo').innerHTML=k==='vila'?vila():k==='buscar'?achados():album(k)}});
document.addEventListener('change',async ev=>{const t=ev.target;
  if(t.id==='arq'&&t.files[0]){try{const j=JSON.parse(await t.files[0].text()),x=j.dados;if(j.app!=='guia-vale'||!x||typeof x.c!=='object'||!ESTS.includes(x.dia?.e)||!(x.dia.d>=1&&x.dia.d<=28)||!(x.dia.a>=1))throw 0;
      const num=(o,m)=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>Number.isInteger(v)&&v>=0&&v<=m));
      if(confirm('Trocar o progresso atual pelo do backup?')){S={c:num(x.c,1),h:num(x.h,14),n:num(x.n,10),dia:{e:x.dia.e,d:Math.floor(x.dia.d),a:Math.floor(x.dia.a)},remix:!!x.remix};salvar();redesenhar();som('festa');avisar('Backup restaurado.')}}catch{avisar('Esse arquivo não é um backup do guia.')}t.value=''}});

desenhar();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
