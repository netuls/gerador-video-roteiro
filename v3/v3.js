// Gerador v3: troca só o desenho das cenas. Voz (/api/narrar), parse, tempos e gravação são os da raiz.
// Cenas novas: [abertura], [tela] (print real com destaque/zoom) e [fim] (onde fica / quem procurar).
// Campos novos: rotulo: (etiqueta acima do título), legenda: (texto da legenda, se for diferente da fala),
// img:, foco: x,y,l,a (em % da imagem), efeito: marca|zoom|nada (cena [tela]).

// siglas: a voz lê como se fala, a legenda mostra a sigla normal
PRON.push([/\bSEO\b/g,'ésse ê ó'],[/\bn8n\b/gi,'ene oito ene'],[/\bIA\b/g,'í á'],[/\bAPI(s?)\b/g,'a pê í$1'],[/\bLP(s?)\b/g,'éle pê$1'],
  [/\bGA4\b/g,'gê á quatro'],[/\bMeta Ads\b/g,'Meta ádis'],[/\bGoogle Ads\b/g,'Google ádis'],[/\bCAC\b/g,'cáqui'],[/\bCPMQL\b/g,'custo por ême quê éle'],[/\bROI\b/g,'rói']);


// pausas reais da fala (mudas > 140 ms), medidas no áudio decodificado
async function pausasDe(blob){try{const ac=new (window.AudioContext||window.webkitAudioContext)(),buf=await ac.decodeAudioData(await blob.arrayBuffer());ac.close();
  const d=buf.getChannelData(0),sr=buf.sampleRate,jan=Math.floor(sr*.02),env=[];for(let i=0;i<d.length;i+=jan){let s=0;for(let k=i;k<Math.min(i+jan,d.length);k++)s+=d[k]*d[k];env.push(Math.sqrt(s/jan))}
  const mx=Math.max(...env),lim=mx*.06,ps=[];let ini=-1;env.forEach((v,i)=>{if(v<lim){if(ini<0)ini=i}else{if(ini>=0&&(i-ini)*.02>.14)ps.push((ini+i)/2*.02);ini=-1}});
  const voz0=env.findIndex(v=>v>=lim)*.02,voz1=(env.length-1-[...env].reverse().findIndex(v=>v>=lim))*.02;return{ps:ps.filter(t=>t>voz0+.2&&t<voz1-.2),voz0,voz1}}catch(e){return{ps:[],voz0:0,voz1:0}}}
async function tts(t){if(cache[t])return cache[t];const r=await fetch('/api/narrar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:falar(t)})});
  if(!r.ok)throw new Error('narração falhou ('+r.status+'): '+(await r.text()).slice(0,140));const blob=await r.blob(),a=new Audio(URL.createObjectURL(blob));a.preload='auto';
  await new Promise(x=>{a.oncanplaythrough=x;a.onerror=x;a.load()});a.info=await pausasDe(blob);return cache[t]=a}
// espera o áudio tocar de verdade (o play() pode demorar segundos para começar na gravação)
async function tocaDeVerdade(a){try{a.currentTime=0;const p=a.play();if(p)await p.catch(()=>{})}catch(e){}
  const t0=performance.now();while(!stop&&a.currentTime<.02&&performance.now()-t0<6000)await sleep(15)}

// tema do vídeo: linha 'tema: escuro|claro|roxo' no topo do roteiro
const aplica0=aplica;aplica=function(E,i){aplica0(E,i);const g=$('stage');g.dataset.tema=(parse($('ta').value).g.tema||'escuro').toLowerCase().trim()}
// um visual só, sem sorteio
function plano(seed,sc){return{seed,an:'sobe',cd:'vidro',tr:'fade',hl:'cor',dc:'nada',temas:['profundo'],alterna:false,v:sc.map(()=>'')}}

const COR3={vermelho:'var(--coral)',amarelo:'var(--amarelo)',verde:'var(--verde)',azul:'var(--azul)',roxo:'var(--roxo)'};
const semAcento=t=>(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[{}]/g,'').toLowerCase().trim();
function rot(s,def,cor){const r=s.rotulo!=null?s.rotulo:def;return r?`<div class="rot a" style="--rc:${cor||'var(--roxo)'}">${hl(r)}</div>`:''}
function itensLista(it,ic,num){return it.map((i,k)=>`<div class="it card3 a" style="--ic:${ic}"><i>${num?k+1:OK}</i><div><strong>${i[0]||''}</strong>${i[1]?`<em>${i[1]}</em>`:''}</div></div>`).join('')}

function html(s,ix,v){return`<div class="cena3">${html0(s,ix,v)}</div>`}
function html0(s,ix,v){
  const it=s.it||[],n=it.length,c=COR3[s.cor];
  const H1=(cls='')=>s.titulo?`<h1 class="t3 ${cls} a wds">${W(s.titulo)}</h1>`:'';
  const S=s.sub?`<p class="s s3 a">${hl(s.sub)}</p>`:'';
  switch(s.tipo){
  case'abertura':return`<div class="meio abre">${rot(s,'Neste vídeo')}${H1('grande')}${S}${n?`<div class="gr3" style="--cols:${Math.min(n,3)}">`+
      it.map((i,k)=>`<div class="cd card3 a"><b>${k+1} · ${i[0]||''}</b><strong>${i[1]||''}</strong></div>`).join('')+`</div>`:''}</div>`;
  case'titulo':return`<div class="meio sol">${rot(s,'O que fizemos','var(--amarelo)')}${H1('grande')}${S}<div class="faixa-dor a"></div></div>`;
  case'fluxo':{const soRot=semAcento(s.titulo)=='como funciona';
    return`${soRot?rot({rotulo:'Como funciona'}):rot(s,'Como funciona')}${soRot?'':H1()}${S}<div class="fl3 n${n}">`+
      it.map((i,k)=>`<div class="pa card3 a" data-step="${k}"><i>${k+1}</i><strong>${i[0]||''}</strong>${i[1]?`<em>${i[1]}</em>`:''}</div>`).join('')+`</div>`}
  case'lista':return`${rot(s,'',c)}${H1()}${S}<div class="ls3 ${n>3?'duas':''}">${itensLista(it,c||'var(--verde)',v=='numerada'||s.estilo=='numerada')}</div>`;
  case'cards':return`${rot(s,'',c)}${H1()}${S}<div class="gr3" style="--cols:${n<=3?n:n==4?2:3}">`+
      it.map(i=>`<div class="cd card3 a">${i[0]?`<b>${i[0]}</b>`:''}<strong>${i[1]||''}</strong>${i[2]?`<em>${i[2]}</em>`:''}</div>`).join('')+`</div>`;
  case'colunas':return`${rot(s,'',c)}${H1()}${S}<div class="co3">`+
      it.map(i=>`<div class="cd card3 a" style="--c:${COR3[i[2]]||'var(--roxo)'}"><h3>${i[0]||''}</h3><p>${i[1]||''}</p></div>`).join('')+`</div>`;
  case'numero':{const raw=(s.titulo||'').replace(/[{}]/g,''),m=raw.match(/^(\D*?)(\d[\d.,]*)(.*)$/),sm=x=>x.trim()?`<small>${hl(x.trim())}</small>`:'';
    const nb=m?`<div class="nb3 a" data-n="${m[2].replace(/\.(?=\d{3}\b)/g,'').replace(',','.')}">${sm(m[1])}<span>${m[2]}</span>${sm(m[3])}</div>`:`<div class="nb3 a">${hl(raw)}</div>`;
    return`<div class="meio" style="--nc:${c||'var(--verde)'}">${rot(s,'O resultado',c||'var(--verde)')}${nb}${S}</div>`}
  case'citacao':return`<div class="meio">${rot(s,'')}<h1 class="qt3 a wds">${W(s.titulo)}</h1>${S}</div>`;
  case'tela':{const f=(s.foco||'').split(/[\s,;]+/).map(Number).filter(x=>!isNaN(x)),tem=f.length==4,
      ox=tem?f[0]+f[2]/2:50,oy=tem?f[1]+f[3]/2:50,zs=tem?Math.min(2.2,Math.max(1.2,70/Math.max(f[2],f[3]))):1.5;
    return`<div class="tela3"><div class="txt">${rot(s,'Na prática',c)}${H1()}${S}</div>`+
      `<div class="jan a" data-ef="${s.efeito||(tem?'marca':'nada')}" style="--ox:${ox}%;--oy:${oy}%;--zs:${zs}"><div class="barra"><span></span><span></span><span></span></div>`+
      `<div class="vp"><div class="zw"><img src="${(s.img||'').replace(/"/g,'')}" alt="">${tem?`<div class="foco" style="left:${f[0]}%;top:${f[1]}%;width:${f[2]}%;height:${f[3]}%"></div>`:''}</div></div></div></div>`}
  case'barras':{const vs=(s.valores||'').split(/[\s,]+/).map(Number).filter(x=>x),mx=Math.max(...vs),av=vs.slice(0,-1).reduce((a,b)=>a+b,0)/Math.max(1,vs.length-1);
    return`${rot(s,'',c)}${H1()}${S}<div class="br3">`+vs.map((x,k)=>`<div class="bar a ${k==vs.length-1&&x>av*1.8?'al':''}" data-h="${x/mx*100}%"></div>`).join('')+`</div>${s.legenda?`<div class="lg3 a">${hl(s.legenda)}</div>`:''}`}
  case'linha':return`${rot(s,'',c||'var(--coral)')}${H1()}${S}<div class="ls3">${it.map(i=>`<div class="it card3 a" style="--ic:${c||'var(--coral)'}"><i>${SINO}</i><div><strong>${i[0]||''}</strong>${i[1]?`<em>${i[1]}</em>`:''}</div></div>`).join('')}</div>`;
  case'fim':return`<div class="fim3">${rot(s,'Onde encontrar','var(--amarelo)')}${H1()}${S}<div class="gr3" style="--cols:${Math.min(Math.max(n,1),3)}">`+
      it.map(i=>`<div class="cd card3 a"><b>${i[0]||''}</b><strong>${i[1]||''}</strong>${i[2]?`<em>${i[2]}</em>`:''}</div>`).join('')+`</div></div>`;
  default:return`<div class="meio dor">${rot(s,'O problema','var(--coral)')}${H1('grande')}${S}<div class="faixa-dor a"></div></div>`}
}

// área segura: entre o cabeçalho e a legenda
function encaixa(){const g=$('stage'),w=$('sc').firstElementChild;if(!w)return;const sc=w;sc.style.zoom='';g.classList.add('medindo');
  const A={t:150,b:900,l:100,r:1820};let z=1;
  for(let k=0;k<10;k++){const sr=g.getBoundingClientRect(),q=sr.width/1920;let t=1e9,b=-1e9,l=1e9,r=-1e9;
    sc.querySelectorAll('*').forEach(e=>{if(e.closest('svg,.foco'))return;const x=e.getBoundingClientRect();if(!x.width||!x.height)return;
      t=Math.min(t,(x.top-sr.top)/q);b=Math.max(b,(x.bottom-sr.top)/q);l=Math.min(l,(x.left-sr.left)/q);r=Math.max(r,(x.right-sr.left)/q)});
    if(b<=A.b&&r<=A.r&&l>=A.l)break;
    z*=Math.min(.96,(A.b-A.t)/Math.max(1,b-A.t),(A.r-A.l)/Math.max(1,r-l));sc.style.zoom=z}
  g.offsetWidth;g.classList.remove('medindo')}

// legenda: quebra a fala em trechos curtos e distribui no tempo do áudio
function trechos(t){const out=[],MAX=12;(t||'').replace(/\s+/g,' ').trim().split(/(?<=[.!?…])\s+/).forEach(fr=>{
  const ws=fr.split(' ').filter(Boolean);if(!ws.length)return;if(ws.length<=MAX){out.push(fr);return}
  // corta primeiro em vírgula/dois-pontos; o que ainda passar do limite é dividido em partes iguais
  const blocos=[];let atual=[];fr.split(/(?<=[,;:])\s+/).forEach(p=>{const pw=p.split(' ');if(atual.length&&atual.length+pw.length>MAX){blocos.push(atual);atual=[]}atual.push(...pw)});if(atual.length)blocos.push(atual);
  blocos.forEach(b=>{const n=Math.ceil(b.length/MAX),tam=Math.ceil(b.length/n);for(let i=0;i<b.length;i+=tam)out.push(b.slice(i,i+tam).join(' '))})});return out}
function agendaLegenda(texto,dur,info){const L=$('leg'),ps=trechos(texto),tot=ps.reduce((a,p)=>a+p.length+6,0)||1;let acc=0;
  L.classList.remove('on');L.textContent='';const v0=info&&info.voz1?info.voz0:0,v1=info&&info.voz1?info.voz1:dur,pausas=(info&&info.ps)||[];
  const ts=ps.map(p=>{const t=v0+acc/tot*(v1-v0);acc+=p.length+6;return t});
  // cada troca de trecho cai na pausa real mais próxima (até 0,9 s de distância)
  for(let k=1;k<ts.length;k++){let best=null;pausas.forEach(x=>{if(Math.abs(x-ts[k])<.9&&x>ts[k-1]+.4&&(best==null||Math.abs(x-ts[k])<Math.abs(best-ts[k])))best=x});if(best!=null)ts[k]=best}
  ps.forEach((p,k)=>agenda(()=>{L.textContent=p;L.classList.add('on')},Math.max(0,ts[k]-.05)*1000));
  agenda(()=>L.classList.remove('on'),Math.max(0,v1+.25)*1000)}

// efeitos que dependem do momento em que o elemento entra
function aoEntrar(e){
  if(e.dataset.step!=null){[...e.parentNode.children].forEach(x=>{if(+x.dataset.step<+e.dataset.step)x.classList.add('past')})}
  if(e.classList.contains('jan')){const ef=e.dataset.ef;if(ef=='marca'||ef=='zoom')setTimeout(()=>e.classList.add('marca'),900);if(ef=='zoom')setTimeout(()=>e.classList.add('zoom'),2000)}}

async function play(){if(tocando){st('A prévia já está tocando. Pause ou aperte Esc antes de começar de novo.');return}stop=false;const{g,sc}=parse($('ta').value);if(!sc.length)return nada();iniciaPausa();
  try{await document.fonts.ready;const E=plano(semente(),sc),N=sc.length,TT=380;st('Tocando...');cabeca(g,0,N);
    for(let i=0;i<N&&!stop;i++){const s=sc[i],a=au[i],dur=a&&a.duration?a.duration:Math.max(3,(s.fala||'').split(/\s+/).length*.4),d=dur+.7;
      if(i>0){$('sc').classList.add('sai');await aguarda(TT)}
      aplica(E,i);conta(i,N);$('sc').innerHTML=html(s,i,E.v[i]);encaixa();$('sc').classList.remove('sai');
      if(a){audioAtual=a;await tocaDeVerdade(a)}else audioAtual=null;   // relógio da cena parte daqui
      const b=$('pg').children[i].firstChild;b.offsetWidth;b.style.transition=`width ${d}s linear`;b.style.width='100%';barra={b,d,ini:agora()};
      const els=[...$('sc').querySelectorAll('.a')],T=tempos(els,s.fala,dur),off=a?Math.max(0,a.currentTime):0;
      els.forEach((e,k)=>agenda(()=>{e.classList.add('on');if(e.dataset.h)e.style.height=e.dataset.h;if(e.dataset.w)e.style.width=e.dataset.w;if(e.dataset.n)contar(e);aoEntrar(e)},Math.max(0,T[k]-off)*1000));
      if(s.legenda!=='-'){agendaLegenda(s.legenda||s.fala,dur,a&&a.info);fila.forEach(x=>{});}
      if(a){while(!stop&&!a.ended&&(pausado||a.currentTime<dur-.05))await sleep(20);await aguarda(700-(i<N-1?TT:0))}
      else await aguarda(d*1000-(i<N-1?TT:0))}
    if(!stop)st('Fim.')}finally{fimPausa();$('leg').classList.remove('on')}}
