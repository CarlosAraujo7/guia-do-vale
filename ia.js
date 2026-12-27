'use strict';
/* Corrida de modelos do Gemini: largam 3 juntos, o primeiro a escrever vence e os outros são cancelados. */
const MODELOS=[ // do mais leve ao mais pesado; p = menor nível de raciocínio aceito
  {id:'gemini-3.5-flash-lite',n:'3.5 Flash-Lite',p:{thinkingLevel:'minimal'}},{id:'gemini-3.1-flash-lite',n:'3.1 Flash-Lite',p:{thinkingLevel:'minimal'}},
  {id:'gemini-3.6-flash',n:'3.6 Flash',p:{thinkingLevel:'minimal'}},{id:'gemini-3-flash-preview',n:'3 Flash',p:{thinkingLevel:'minimal'}},
  {id:'gemini-3.8-flash',n:'3.8 Flash',p:{thinkingLevel:'low'}},{id:'gemini-2.5-flash-lite',n:'2.5 Flash-Lite',p:{thinkingBudget:0}}];
const API='https://generativelanguage.googleapis.com/v1beta/models', LARGADA=3, REFORCO=3500, LIMITE=45000;
const descanso={}; let volta=0;
const salvarIA=()=>gravar(CHAVE_IA,IA);
class ErroIA extends Error{constructor(m,tipo){super(m);this.tipo=tipo}}

// Lista os modelos que a chave enxerga. Confere a chave sem gastar pergunta.
async function conferirChave(chave){
  let r;try{r=await fetch(API+'?pageSize=1000',{headers:{'x-goog-api-key':chave}})}catch{throw new ErroIA('Sem conexão com o Google. Confira a internet.')}
  const j=await r.json().catch(()=>({}));if(!r.ok)throw erroDe(r.status,j);
  return (j.models||[]).filter(m=>m.supportedGenerationMethods?.includes('generateContent')).map(m=>m.name.replace('models/',''))}
function modelos(){
  const l=IA.lista?MODELOS.filter(m=>IA.lista.includes(m.id)):MODELOS;
  if(l.length)return l; // se um dia todos saírem do ar, usa os Flash que a chave oferecer
  return (IA.lista||[]).filter(i=>/flash/.test(i)&&!/tts|image|live|audio|embed|omni/.test(i)).slice(0,6).map(id=>({id,n:id.replace('gemini-','')}))}
function erroDe(s,j){const m=j?.error?.message||'';
  if(/api.?key/i.test(m)||s===401||s===403)return new ErroIA('O Google recusou a chave. Confira em Ajustes.','chave');
  if(s===429)return new ErroIA('Os modelos chegaram ao limite de uso da sua chave. Espere um pouco e tente de novo.','cota');
  if(s===404)return new ErroIA('Modelo indisponível para a sua chave.','sumiu');
  return new ErroIA(s>=500?'O Gemini está sobrecarregado agora. Tente de novo em instantes.':'O Gemini devolveu um erro: '+(m||s))}

async function lerFluxo(m,corpo,sinal,aoTexto){
  const c={...corpo,generationConfig:{...(m.p?{thinkingConfig:m.p}:{})}};
  const r=await fetch(`${API}/${encodeURIComponent(m.id)}:streamGenerateContent?alt=sse`,{method:'POST',signal:sinal,headers:{'Content-Type':'application/json','x-goog-api-key':IA.chave},body:JSON.stringify(c)});
  if(!r.ok)throw erroDe(r.status,await r.json().catch(()=>({})));
  const l=r.body.getReader(),dec=new TextDecoder();let sobra='',texto='',g=null;
  const evento=b=>{const d=b.split(/\r?\n/).filter(x=>x.startsWith('data:')).map(x=>x.slice(5).trim()).join('');if(!d)return;const j=JSON.parse(d);if(j.error)throw erroDe(j.error.code,j);
    const k=j.candidates?.[0],t=(k?.content?.parts||[]).filter(p=>p.text&&!p.thought).map(p=>p.text).join('');if(k?.groundingMetadata)g=k.groundingMetadata;if(t){texto+=t;aoTexto(texto)}};
  for(;;){const {done,value}=await l.read();sobra+=dec.decode(value,{stream:!done});const bl=sobra.split(/\r?\n\r?\n/);sobra=bl.pop();bl.forEach(evento);if(done){if(sobra.trim())evento(sobra);break}}
  if(!texto.trim())throw new ErroIA('O Gemini não devolveu resposta. Tente escrever de outro jeito.');
  return {texto,g}}

function correr(corpo,{aoTexto,aoMudar,sinal}){return new Promise((ok,falhou)=>{
  const web=!!corpo.tools, marca=m=>m.id+(web?'+web':''), ms=m=>IA.placar[m.id]?.ms??1500, t0=performance.now();
  const aptos=modelos().filter(m=>!IA.fora.includes(m.id)&&!(descanso[marca(m)]>Date.now())).sort((a,b)=>ms(a)-ms(b));
  // rodízio: os 2 mais rápidos sempre largam; a terceira vaga gira entre os demais
  const resto=aptos.splice(2);for(let i=0,g=resto.length?volta++%resto.length:0;i<g;i++)resto.push(resto.shift());
  const fila=[...aptos,...resto], ativos=new Map(), estado={};let vencedor=null,fim=false,ultimo=null,primeiro=0,relogio;
  if(!fila.length)return falhou(new ErroIA('Todos os modelos estão descansando depois de bater no limite. Tente em um minuto.','cota'));
  const mudar=()=>aoMudar?.({...estado}), acabar=(f,v)=>{if(fim)return;fim=true;clearInterval(relogio);clearTimeout(geral);ativos.forEach(a=>a.abort());sinal?.removeEventListener('abort',parar);f(v)};
  const parar=()=>acabar(falhou,new ErroIA('','parado')), geral=setTimeout(()=>acabar(falhou,new ErroIA('A resposta demorou demais. Confira a internet e tente de novo.')),LIMITE);
  sinal?.addEventListener('abort',parar);
  const medir=(m,t,ganhou)=>{const p=IA.placar[m.id]??={ms:t,v:0};p.ms=Math.round(ganhou?p.ms*.6+t*.4:Math.max(p.ms,t));if(ganhou)p.v++};
  function largar(){const m=fila.shift();if(!m||fim)return;const a=new AbortController(),i=performance.now();ativos.set(m,a);estado[m.id]={n:m.n,s:'correndo'};mudar();
    lerFluxo(m,corpo,a.signal,t=>{if(fim||vencedor&&vencedor!==m)return;
      if(!vencedor){vencedor=m;clearInterval(relogio);primeiro=performance.now()-t0;medir(m,performance.now()-i,true);estado[m.id].s='venceu';ativos.forEach((o,k)=>{if(k!==m){medir(k,performance.now()-t0,false);estado[k.id].s='parou';o.abort()}});ativos.clear();ativos.set(m,a);salvarIA();mudar()}
      aoTexto(t,m)}).then(r=>{if(vencedor===m)acabar(ok,{...r,modelo:m.n,tempo:primeiro})},e=>{
      if(fim||vencedor&&vencedor!==m)return;ativos.delete(m);estado[m.id].s='caiu';mudar();
      if(e.name!=='AbortError'){ultimo=e instanceof ErroIA?(ultimo?.tipo==='cota'?ultimo:e):ultimo||new ErroIA('Sem conexão com o Gemini. Confira a internet.')}
      if(e.tipo==='chave')return acabar(falhou,e);
      if(e.tipo==='cota')descanso[marca(m)]=Date.now()+60e3;if(e.tipo==='sumiu')descanso[marca(m)]=Date.now()+864e5;
      if(vencedor===m){vencedor=null;aoTexto('',m)} // caiu no meio: outro assume do começo
      if(fila.length)largar();else if(!ativos.size)acabar(falhou,ultimo)})}
  for(let i=0;i<LARGADA;i++)largar();
  relogio=setInterval(largar,REFORCO)})}

let conversa=[], rascunho='', pedido=null;
async function gemini(q,{aoMudar,aoFim}){
  const minha=conversa;minha.push({r:'user',t:q});rascunho='';const m={r:'model',t:'',pend:1,corrida:{}};minha.push(m);const ctl=pedido=new AbortController();aoFim('inicio');
  const base={systemInstruction:{parts:[{text:`Você é a Pipoca, uma galinha simpática que ajuda uma pessoa a jogar Stardew Valley 1.6 dentro de um aplicativo de guia. Responda em português do Brasil, direto, curto e com bom humor leve, sem exagerar nas piadas. Use texto simples ou listas, sem tabelas. Use os nomes em português do jogo e ponha o nome em inglês entre parênteses quando ajudar. Dê prioridade aos DADOS DO GUIA; se não tiver certeza, diga. Evite spoilers grandes que não foram pedidos.\n\nPROGRESSO DO JOGADOR: ${resumo()}\n\nPLANO DO CENTRO COMUNITÁRIO (ano 1), etapas abertas agora ou com prazo vencido: ${planoIA()}\n\nDADOS DO GUIA:\n${contexto(minha.filter(x=>x.r==='user').slice(-2).map(x=>x.t).join(' '))||'(nada específico)'}`}]},
    contents:minha.filter(x=>x.t&&!x.erro&&!x.local).slice(-12).map(x=>({role:x.r,parts:[{text:x.t}]}))};
  while(base.contents[0]?.role!=='user')base.contents.shift();
  const op={sinal:ctl.signal,aoMudar:c=>{m.corrida=c;aoMudar(m)},aoTexto:t=>{m.t=t;aoMudar(m)}};
  try{let r;
    if(IA.web)try{r=await correr({...base,tools:[{google_search:{}}]},op)}catch(e){if(e.tipo==='parado'||e.tipo==='chave')throw e;m.semWeb=1;m.t=''}
    r??=await correr(base,op);
    m.t=r.texto;m.modelo=r.modelo;m.tempo=r.tempo;m.f=(r.g?.groundingChunks||[]).filter(x=>/^https:/.test(x.web?.uri||'')).slice(0,5).map(x=>({u:x.web.uri,t:x.web.title||'Fonte'}));m.sug=r.g?.searchEntryPoint?.renderedContent||'';
  }catch(e){if(e.tipo==='parado'){if(!m.t)m.t='Parei por aqui.'}else{m.erro=1;m.t=e instanceof ErroIA?e.message:'Algo deu errado ao ler a resposta. Tente de novo.';m.local=achar(q)}}
  delete m.pend;if(pedido===ctl)pedido=null;if(conversa===minha)aoFim('fim',m)}

// Sem chave (ou se a IA falhar): procura a resposta nos dados do próprio guia.
function achar(q){const n=' '+norm(q).replace(/[^a-z0-9]+/g,' ')+' ',tem=s=>{const x=norm(s).replace(/[^a-z0-9]+/g,' ').trim();return x.length>2&&(n.includes(' '+x+' ')||n.includes(' '+x+'s '))};
  const vistos=new Set();return {p:C.pessoas.filter(p=>tem(p.n)||tem(p.id)).map(p=>p.id).slice(0,3),i:Object.keys(D.itens).filter(i=>(tem(D.itens[i][0])||tem(D.itens[i][1]))&&fatos(i).length&&!vistos.has(nome(i))&&vistos.add(nome(i))).slice(0,4)}}
