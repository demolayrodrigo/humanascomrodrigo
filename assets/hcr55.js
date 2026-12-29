window.Estudo=(()=>{
 const key='humanas.estudo.v55';
 let fallback={},available=true;
 const read=()=>{try{return available?JSON.parse(localStorage.getItem(key)||'{}')||{}:fallback}catch{return fallback}};
 function save(change){
  const data=read();change(data);fallback=data;
  try{localStorage.setItem(key,JSON.stringify(data))}
  catch{available=false;warn()}
 }
 function warn(){
  if(!document.body||document.getElementById('warning55'))return;
  const s=document.createElement('div');s.id='warning55';s.setAttribute('role','alert');
  s.textContent='O navegador bloqueou o armazenamento. Seu progresso pode se perder ao sair.';document.querySelector('main').prepend(s)
 }
 function exam(state,mods,bank){
  save(data=>{
   const missed=new Set(data.examErrors||[]);let hits=0;
   const scores=data.byDisc||={};
   state.exam.forEach((q,i)=>{
    const id=bank.indexOf(q.original||q);if(id<0)return;
    const code=mods[q.m][0].replace(/\d+$/,'');
    const count=scores[code]||={hits:0,n:0};count.n++;
    if(state.answers[i]===q.a){missed.delete(id);hits++;count.hits++}else missed.add(id)
   });
   data.examErrors=[...missed];data.history=[{time:Date.now(),title:state.examTitle,hits,n:state.exam.length,sec:state.elapsedSec},...(data.history||[])].slice(0,40)
  })
 }
 const byId=id=>document.getElementById(id);
 const link=(parent,title,href)=>{let a=document.createElement('a');a.href=href;a.textContent=title;parent.append(a)};
 const line=(parent,s)=>{let a=document.createElement('p');a.textContent=s;parent.append(a)};
 const group=code=>code.replace(/\d+$/,'');
 const names={G:'História Geral',B:'História do Brasil',GE:'Geografia',S:'Sociologia',F:'Filosofia',A:'História da Arte',R:'Redação'};
 function dashboard(){
  const panel=byId('painel55');if(!panel)return;
  const data=read(),ls=data.lessons||{},items=aulasPortal.filter(([c])=>ls[c]).sort((a,b)=>ls[b[0]].date-ls[a[0]].date);
  const fav=items.filter(([c])=>ls[c].fav),done=items.filter(([c])=>ls[c].done);
  const refs=items.flatMap(([c,t,p])=>Object.keys(ls[c].errors||{}).map(n=>[c,t,p,n]));
  const total=items.reduce((n,[c])=>n+(ls[c].sec||0),0);
  const errors=data.examErrors||[];
  const opened=panel.querySelector('details')?.open||location.hash==='#estudos';
  panel.innerHTML='<details id="estudos"><summary>Meus estudos <span id="brief55"></span></summary><div id="inside55"><p>Salvo só neste navegador. Em computador compartilhado, outras pessoas podem ver seu progresso.</p><div id="last55"></div><div class="m55"></div><div class="blocks55"></div><button id="clear55">Apagar meus dados de estudo</button></div></details>';
  byId('brief55').textContent=items.length||data.history?.length?done.length+'/145 concluídos · '+(refs.length+errors.length)+' para rever':'Progresso e favoritos';
  if(items.length){const [c,t,p]=items[0];link(byId('last55'),'Continuar · '+c+' • '+t,p+'#retomar')}
  const plan=document.createElement('section');plan.id='plano60';byId('last55').after(plan);
  const heading=document.createElement('h3');heading.textContent='Próximo passo';plan.append(heading);
  const pending=items.filter(([c])=>Object.keys(ls[c].errors||{}).length).sort((a,b)=>Object.keys(ls[b[0]].errors).length-Object.keys(ls[a[0]].errors).length);
  if(pending.length){
   const [c,t,p]=pending[0],nums=Object.keys(ls[c].errors);
   line(plan,t+' • '+nums.length+' para rever. Comece pela questão '+nums[0]+'. Depois, explique o conceito com suas palavras.');
   link(plan,'Rever questão '+nums[0]+' de '+c,p+'#rever'+nums[0]);
  }else if(errors.length){
   line(plan,'Você tem '+errors.length+' questões de simulado erradas ou em branco. Refaça a rodada e compare as justificativas.');
   link(plan,'Treinar questões pendentes','simulados/index.html?erros=1')
  }else if(items.length){
   const [c,t,p]=items[0],l=ls[c],n=Object.keys(l.answers||{}).length;
   line(plan,t+' • '+n+' de 50 objetivas respondidas.'+(n<5?' Resolva mais '+(5-n)+' para completar um bloco de cinco.':' Teste o que aprendeu com um simulado de dez questões.'));
   if(n<5)link(plan,'Praticar em '+c,p+'#praticar');else link(plan,'Iniciar revisão de '+c,'simulados/index.html?aula='+c)
  }else line(plan,'Escolha uma aula e responda cinco questões. As próximas sugestões vão usar as respostas salvas neste navegador.');
  const stat=panel.querySelector('.m55');
  for(const [title,n] of [['Aulas visitadas',items.length],['Favoritas',fav.length],['Estudo ativo',Math.floor(total/60)+' min']]){
    const block=document.createElement('div');let b=document.createElement('b');b.textContent=n;block.append(b,title);stat.append(block)
  }
  function box(label){const el=document.createElement('details'),s=document.createElement('summary');s.textContent=label;el.append(s);panel.querySelector('.blocks55').append(el);return el}
  const notebook=box('Caderno de erros · '+(refs.length+errors.length));
  if(!refs.length&&!errors.length)line(notebook,'Quando você errar uma questão, ela aparecerá aqui para revisão.');
  if(errors.length)link(notebook,'Refazer questões dos simulados · '+errors.length+' pendentes (até 45 por vez)','simulados/index.html?erros=1');
  for(const [c,t,p,n] of refs)link(notebook,c+' • Questão '+n+' — '+t,p+'#rever'+n);
  for(const [label,arr] of [['Favoritos',fav],['Concluídas',done],['Visitadas',items]]){
   const el=box(label+' · '+arr.length);if(!arr.length)line(el,'Sem aulas nesta lista.');
   for(const [c,t,p] of arr)link(el,c+' • '+t,p+'#retomar')
  }
  const stats=box('Desempenho por disciplina');
  line(stats,'Acertos / tentativas. As repetições também contam. Nos simulados, respostas em branco entram como erro.');
  for(const [id,name] of Object.entries(names)){
   let n=0,hits=0;for(const [c] of items)if(group(c)===id){n+=ls[c].n||0;hits+=ls[c].hits||0}
   const s=data.byDisc?.[id];line(stats,name+' • Aulas '+hits+'/'+n+' · Simulados '+(s?.hits||0)+'/'+(s?.n||0))
  }
  const hist=box('Histórico de simulados');
  if(!data.history?.length)line(hist,'Conclua um simulado para ver o resultado aqui.');
  for(const x of data.history||[])line(hist,new Date(x.time).toLocaleDateString('pt-BR')+' · '+x.hits+'/'+x.n+' • '+x.title);
  byId('clear55').onclick=()=>{if(confirm('Apagar todas as respostas, favoritos e histórico de estudos neste navegador? Esta ação não pode ser desfeita.')){save(d=>{for(const k of Object.keys(d))delete d[k]});dashboard()}};
  byId('estudos').open=opened
 }
 function lesson(){
  const code=document.body.dataset.code,base=document.body.dataset.base;
  const load=()=>read().lessons?.[code]||{};
  const write=fn=>save(d=>{const all=d.lessons||={};const l=all[code]||={};fn(l);l.date=Date.now()});
  const box=document.createElement('div');box.id='save55';box.innerHTML='<button id="fav55"></button><button id="done55"></button><a href="'+base+'index.html#estudos">Meus estudos</a><span id="info55" role="status"></span>';
  byId('steps54').before(box);
  const fresh=()=>{
   const l=load();
   byId('fav55').textContent=l.fav?'★ Favorita':'☆ Favoritar';byId('done55').textContent=l.done?'✓ Concluída':'Marcar concluída';
   byId('fav55').setAttribute('aria-pressed',!!l.fav);byId('done55').setAttribute('aria-pressed',!!l.done);
   byId('info55').textContent=Object.keys(l.answers||{}).length+'/50 objetivas · '+Object.keys(l.errors||{}).length+' para rever · Salvo neste navegador'
  };
  for(const k of ['fav','done'])byId(k+'55').onclick=()=>{write(l=>l[k]=!l[k]);fresh()};
  const saved=load();let restoring=true;
  function clearOne(r){
    delete r.q.dataset.answered;delete r.q.dataset.correct;
    r.items.forEach(i=>i.classList.remove('opt-correct','opt-wrong'));
    r.q.querySelector('.ans-box').classList.remove('open');r.q.querySelector('.ans-btn').textContent='Ver resolução comentada';
    r.q.querySelector('.retry55')?.remove();r.mix();
    write(l=>{if(l.answers)delete l.answers[r.q.id.slice(1)]});
    updateScore(document);fresh()
  }
  HCR.record=(q,li)=>{
    const n=q.id.slice(1),r=HCR.list[n-1],ok=q.dataset.correct==='1';
    if(!restoring)write(l=>{
     (l.answers||={})[n]=[r.seq,+li.dataset.ref];l.errors||={};
     if(ok)delete l.errors[n];else l.errors[n]=true;
     l.n=(l.n||0)+1;l.hits=(l.hits||0)+Number(ok);l.last=q.id
    });
    if(!ok){
     const btn=document.createElement('button');btn.className='retry55';btn.textContent='Tentar novamente';btn.onclick=()=>{clearOne(r);HCR.show(q)};q.append(btn)
    }
    if(!restoring)fresh()
  };
  HCR.onreset=()=>{write(l=>{l.answers={};delete l.last});document.querySelectorAll('.retry55').forEach(e=>e.remove());fresh()};
  for(const [n,pair] of Object.entries(saved.answers||{})){
    const r=HCR.list[n-1];if(!r||!Array.isArray(pair)||!r.items[pair[1]])continue;
    r.mix(pair[0]);pickOpt(r.items[pair[1]])
  }
  restoring=false;write(()=>{});fresh();
  const hash=location.hash,match=hash.match(/^#rever(\d+)$/),r=match&&HCR.list[+match[1]-1];
  const tab=document.querySelector('.tab-panel[data-tab="'+(saved.tab||'n1')+'"]');
  if(tab)document.querySelectorAll('.tab-btn')[Number(tab.dataset.tab.slice(1))-1].click();
  document.querySelectorAll('.tab-btn').forEach((btn,i)=>btn.addEventListener('click',()=>write(l=>l.tab='n'+(i+1))));
  const resume=()=>{const dest=byId(saved.last);if(dest)HCR.show(dest);else scrollTo({top:saved.y||0,behavior:'instant'})};
  if(r){clearOne(r);requestAnimationFrame(()=>HCR.show(r.q))}
  else if(hash==='#retomar')requestAnimationFrame(resume);
  else if(saved.last||saved.y>400){const b=document.createElement('button');b.textContent='Retomar';b.onclick=resume;box.prepend(b)}
  if(hash==='#praticar')requestAnimationFrame(()=>HCR.show((HCR.list.find(x=>!x.q.dataset.answered)||HCR.list[0]).q));
  if(match||hash==='#retomar'||hash==='#praticar')history.replaceState(null,'',location.pathname+location.search);
  let last=Date.now(),tick=last,changed=false;
  const active=()=>{last=Date.now()};
  for(const ev of ['pointerdown','keydown','wheel','touchmove'])addEventListener(ev,active,{passive:true});
  addEventListener('scroll',()=>{changed=true},{passive:true});
  function flush(){
   const t=Date.now(),sec=Math.min(15,Math.floor((Math.min(last+90000,t)-tick)/1000));tick=t;
   if(!load().date)return;
   if(sec>0||changed)write(l=>{l.sec=(l.sec||0)+Math.max(0,sec);
    if(changed){l.y=scrollY;const qs=[...document.querySelectorAll('.tab-panel.active .question-box')];const current=qs.find(q=>q.getBoundingClientRect().bottom>130&&q.getBoundingClientRect().top<innerHeight);
     if(current)l.last=current.id;else delete l.last}
   });changed=false
  }
  setInterval(()=>{if(!document.hidden)flush()},10000);
  addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){flush();last=0}else last=tick=Date.now()})
 }
 if(document.body?.dataset.code)HCR.progress=lesson;
 addEventListener('pageshow',dashboard);
 addEventListener('hashchange',dashboard);
 addEventListener('storage',e=>{if(e.key===key)dashboard()});
 return {read,save,exam}
})();
