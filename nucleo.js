'use strict';
const $=s=>document.querySelector(s), tela=$('#tela'), ficha=$('#ficha');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fmt=n=>n.toLocaleString('pt-BR'), ESTS=['Primavera','Verão','Outono','Inverno'];

/* ---------- Estado (só neste aparelho) ---------- */
const CHAVE='guia-vale', CHAVE_IA='guia-vale-ia';
const vazio=()=>({c:{},h:{},n:{},dia:{e:'Primavera',d:1,a:1},remix:false});
const ler=(k,p)=>{try{return {...p,...JSON.parse(localStorage.getItem(k)||'{}')}}catch{return p}};
let S=ler(CHAVE,vazio());
let IA=ler(CHAVE_IA,{chave:'',web:false,placar:{},lista:null,fora:[]}); // fora do backup de propósito
let P=ler('guia-vale-prefs',{som:true,tema:'dia',modo:'ver'});const salvarP=()=>gravar('guia-vale-prefs',P);
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{avisar('Não consegui salvar neste navegador.')}};
const salvar=()=>gravar(CHAVE,S);
let tAviso;const avisar=t=>{const a=$('#aviso');a.textContent=t;a.classList.add('on');clearTimeout(tAviso);tAviso=setTimeout(()=>a.classList.remove('on'),2600)};

/* ---------- Itens ---------- */
const nome=i=>D.itens[i]?.[0]||D.genericos[i]||i;
const img=(i,k='')=>D.itens[i]?`<img class="px ${k}" alt="" loading="lazy" src="data:image/png;base64,${D.itens[i][2]}">`:'';
const QUAL={1:'prata',2:'ouro',4:'irídio'};

/* ---------- Definição das listas ---------- */
const L={};
const chk=(k,t,s,i,extra)=>({k,t,s,i,...extra});
L.peixes={t:'Peixes',s:'Todos para o Mestre Pescador',ic:'O:128',est:1,l:D.peixes.map(p=>chk('pe:'+p.i,nome(p.i),[p.l.join(', '),p.a?'Covo ou coleta':[p.h,p.c].filter(Boolean).join(', ')].filter(Boolean).join(' · '),p.i,{e:p.e.length?p.e:ESTS}))};
L.envio={t:'Itens enviados',s:'Caixa de envio',ic:'O:24',est:1,l:D.envio.map(p=>chk('en:'+p.i,nome(p.i),[p.e.length&&p.e.length<4?p.e.join(', '):'',p.p?'Policultura: enviar 15':''].filter(Boolean).join(' · '),p.i,{e:p.e.length?p.e:ESTS}))};
L.artefatos={t:'Museu: artefatos',s:'Doações ao Gunther',ic:'O:96',l:D.museu.artifacts.map(p=>chk('mu:'+p.i,nome(p.i),p.l.slice(0,3).join(', '),p.i))};
L.minerais={t:'Museu: minerais',s:'Doações ao Gunther',ic:'O:60',l:D.museu.minerals.map(p=>chk('mu:'+p.i,nome(p.i),p.l.slice(0,3).join(', '),p.i))};
L.culinaria={t:'Culinária',s:'Cozinhar cada prato',ic:'O:206',l:D.culinaria.map(r=>chk('cu:'+r.i,nome(r.i),r.g.map(g=>(g[1]>1?g[1]+'x ':'')+nome(g[0])).join(', '),r.i))};
L.criacao={t:'Fabricação',s:'Fabricar cada item',ic:'BC:13',l:D.criacao.map(r=>chk('cr:'+r.i,nome(r.i),r.g.map(g=>(g[1]>1?g[1]+'x ':'')+nome(g[0])).join(', '),r.i))};
L.nozes={t:'Nozes douradas',s:'130 na Ilha Gengibre',ic:'O:73',l:C.nozes.map(n=>chk('no:'+n[0],n[3],n[1]>1?n[1]+' nozes':'',null,{max:n[1],g:n[2]}))};
for(const [k,v] of Object.entries(C.simples))L[k]={t:v.t,s:v.s,ic:v.i,l:v.l.map(x=>chk(`s:${k}:${x[0]}`,x[1],x[2]))};
L.roteiro={t:'Passo a passo',s:'Do primeiro dia à perfeição',ic:'BC:8',l:C.roteiro.flatMap(g=>g.i.map(x=>chk('ro:'+x[0],x[1],x[2],null,{g:g.t})))};

const val=i=>i.max>1?Math.min(S.n[i.k]||0,i.max):S.c[i.k]?1:0;
const conta=l=>l.l.reduce((a,i)=>[a[0]+val(i),a[1]+(i.max||1)],[0,0]);
const pct=(a,b)=>b?Math.floor(a/b*100):0;

/* Centro comunitário */
const bKey=(s,b,n)=>`cc:${s.k}:${b.k}:${n}`;
const visiveis=b=>b.x.map((x,n)=>({x,n})).filter(({x})=>S.remix||x[3]);
const feito=(s,b)=>visiveis(b).filter(({n})=>S.c[bKey(s,b,n)]).length>=b.q;
const sala=s=>{const bs=s.b.filter(b=>S.remix||b.p);return {bs,f:Math.min(s.t,bs.filter(b=>feito(s,b)).length)}};
const totalCC=()=>D.salas.filter(s=>s.k!=='Abandoned Joja Mart').reduce((a,s)=>[a[0]+sala(s).f,a[1]+s.t],[0,0]);

/* Amizades */
const meta=p=>p.c?8:10, maxH=p=>p.c?14:10;
const amigos=()=>C.pessoas.filter(p=>(S.h[p.id]||0)>=meta(p)).length;

function perfeicao(){
  const r=k=>{const [a,b]=conta(L[k]);return a/b}, t=(k,x)=>S.c[`s:${k}:${x}`]?1:0;
  const ob=['oterra','oagua','odeserto','oilha'].reduce((a,x)=>a+t('construcoes',x),0), nv=[1,2,3,4,5].reduce((a,x)=>a+t('habilidades','h'+x),0);
  return [['Itens enviados',15,r('envio'),'envio'],['Obeliscos',4,ob/4,'construcoes'],['Relógio Dourado',10,t('construcoes','relogio'),'construcoes'],['Caça aos monstros',10,+(r('monstros')===1),'monstros'],
    ['Amizades',11,amigos()/C.pessoas.length,'!pessoas'],['Habilidades',5,nv/5,'habilidades'],['Frutas-estrela',10,+(r('estrelas')===1),'estrelas'],['Culinária',10,r('culinaria'),'culinaria'],
    ['Fabricação',10,r('criacao'),'criacao'],['Peixes',10,r('peixes'),'peixes'],['Nozes douradas',5,r('nozes'),'nozes']];
}

/* ---------- Ficha de item: cruza todos os dados ---------- */
function fatos(i){
  const r=[], pe=D.peixes.find(p=>p.i===i), mu=[...D.museu.artifacts,...D.museu.minerals].find(p=>p.i===i), pl=C.plantas.find(p=>p[0]===i);
  if(pe)r.push(['Onde pescar ou coletar',[pe.l.join(', '),pe.e.length?'Estações: '+(pe.e.length===4?'todas':pe.e.join(', ')):'',pe.h?'Horário: '+pe.h:'',pe.c?'Clima: '+pe.c.toLowerCase():'',pe.d?'Dificuldade: '+pe.d:'',pe.n?'Nível de pesca mínimo: '+pe.n:''].filter(Boolean)]);
  if(mu)r.push(['Onde encontrar',mu.l]);
  if(pl)r.push(['Plantação',[pl[1].join(', '),`${pl[2]} dias para crescer${pl[3]?`, depois a cada ${pl[3]}`:''}`,`Venda base: ${fmt(pl[4])} ouros${pl[5]?`; semente: ${fmt(pl[5])}`:''}`,pl[6]].filter(Boolean)]);
  for(const [k,t] of [['culinaria','Receita de cozinha'],['criacao','Receita de fabricação']]){const x=D[k].find(x=>x.i===i);if(x)r.push([t,[x.g.map(g=>`${g[1]}x ${nome(g[0])}`).join(', '),'Como aprender: '+x.u]])}
  const cc=D.salas.flatMap(s=>s.b.filter(b=>b.x.some(x=>x[0]===i)).map(b=>{const x=b.x.find(x=>x[0]===i);return `${b.n} (${s.n}): ${x[1]}x${x[2]?' de qualidade '+QUAL[x[2]]:''}${b.p&&x[3]?'':', só no remixado'}`}));
  if(cc.length)r.push(['Centro Comunitário',cc]);
  const am=C.amorUniversal.includes(i)?['Quase todos os moradores']:C.pessoas.filter(p=>p.am.includes(i)).map(p=>p.n);if(am.length)r.push(['Quem ama',[am.join(', ')]]);
  const us=[...D.culinaria,...D.criacao].filter(x=>x.g.some(g=>g[0]===i)).map(x=>`${nome(x.i)} (${x.g.find(g=>g[0]===i)[1]}x)`);if(us.length)r.push(['Usado em',[us.join(', ')]]);
  return r}
const MARCAS=[['pe:','Pescado'],['en:','Enviado'],['mu:','Doado ao museu'],['cu:','Cozinhado'],['cr:','Fabricado']];
const TODAS=new Set(Object.values(L).flatMap(l=>l.l.map(i=>i.k)));

function contexto(q){ // dados do guia ligados à pergunta, para a IA não chutar
  const n=' '+norm(q).replace(/[^a-z0-9]+/g,' ')+' ', tem=s=>{const x=norm(s).replace(/[^a-z0-9]+/g,' ').trim();return x.length>2&&(n.includes(' '+x+' ')||n.includes(' '+x+'s '))};
  const is=Object.keys(D.itens).filter(i=>tem(D.itens[i][0])||tem(D.itens[i][1])).slice(0,8).map(i=>`${nome(i)} (${D.itens[i][1]}): `+fatos(i).map(([t,l])=>`${t}: ${l.join('; ')}`).join(' | '));
  const ps=C.pessoas.filter(p=>tem(p.n)||tem(p.id)).map(p=>`${p.n}: aniversário ${p.a.slice().reverse().join(' de ')}; ${p.m}; ama: ${p.am.map(nome).join(', ')}; eventos: ${p.ev.map(e=>e.join('♥ ')).join(' / ')}`);
  return [...ps,...is].join('\n')}
function resumo(){const cc=totalCC(), am=C.pessoas.filter(p=>S.h[p.id]).map(p=>`${p.n} ${S.h[p.id]}`).join(', ');
  return `Dia ${S.dia.d} de ${S.dia.e}, ano ${S.dia.a}. Centro Comunitário: ${cc.join('/')} conjuntos${S.remix?' (remixado)':''}. `+Object.values(L).map(l=>`${l.t}: ${conta(l).join('/')}`).join('; ')+`. Corações: ${am||'nenhum anotado'}. Próximos passos do roteiro: ${L.roteiro.l.filter(i=>!S.c[i.k]).slice(0,5).map(i=>i.t).join('; ')}.`}
