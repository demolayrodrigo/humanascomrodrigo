(()=>{
const tracks={
 '1ª série':'G01 G02 G03 G04 G05 G06 G07 G08 G09 B01 B02 B03 B04 B05 GE01 GE02 GE03 GE04 GE05 GE06 A01 A02 A03 A04 A15 F01 F02 F03 F04 F05 F06 F07 F08 F09 F10 S01 S02 S03 S04 S05 S06 S07 S08 S09 R01 R02 R03 R04',
 '2ª série':'G10 G11 G12 G13 G14 G15 B06 B07 B08 B09 B10 B11 B12 GE07 GE08 GE09 GE10 GE11 GE12 A05 A06 A07 A08 A09 A10 F11 F12 F13 F14 F15 F16 F17 F18 F19 F20 F21 S10 S11 S12 S13 S14 S15 S16 S17 S18 S19 R05 R06 R07 R08',
 '3ª série':'G16 G17 G18 G19 B13 B14 B15 B16 B17 B18 GE13 GE14 GE15 GE16 A11 A12 A13 A14 A16 F22 F23 F24 F25 F26 F27 F28 F29 F30 F31 F32 S20 S21 S22 S23 S24 S25 S26 S27 S28 S29 S30 S31 S32 R09 R10 R11 R12',
 'ENEM':'G01 B01 B04 S25 S26 S22 F05 F19 G11 G12 S05 S13 S14 GE08 GE09 GE16 B12 B15 B17 S24 S10 A11 A15 R02 R03 R04 R05 R06',
 'UFU':'G03 F03 F04 F06 G06 G10 F12 F13 F14 F15 S03 S04 S05 G14 B04 B09 B10 B12 G17 G18 B15 B17 S18 GE15 A11 R12',
 'UFG':'G01 B01 B03 B05 B09 GE01 GE06 GE09 GE15 GE16 B10 B12 B15 B17 S08 S19 S24 S25 F05 F12 F19 A15 A16 R07 R08 R12'
};
const tips=['Leia a teoria, identifique três conceitos no glossário e responda cinco questões.','Compare duas explicações do tema e sustente a sua com uma fonte da aula.','Resolva um bloco de questões e volte às que errou antes de avançar.','Identifique o problema no enunciado e a evidência da fonte. Elimine uma alternativa por vez.','Formule uma resposta discursiva com conceito, exemplo e conclusão. Confira depois a resolução.','Relacione a aula a um caso de Goiás ou do Centro-Oeste. Explique uma conexão com outra disciplina.'];
const root=document.querySelector('#trilhas61');
root.innerHTML='<details><summary>Trilhas por série e vestibular</summary><div><label>Objetivo <select id="rota61"></select></label><label>Disciplina <select id="area61"><option value="">Todas</option></select></label><p id="dica61"></p><p id="qt61" role="status"></p><ol id="lista61"></ol><button id="mais61">Ver mais aulas</button></div></details><details><summary>Transferir progresso entre aparelhos</summary><div><p>Baixe o arquivo, envie para seu outro aparelho e abra aqui. Para trazer as novidades de volta, repita no sentido inverso. Guarde o arquivo em local privado.</p><p>A transferência é manual. Por aula vale o registro mais recente, inclusive respostas e favoritos. O histórico de simulados vem do aparelho com a última prova. Jogos e dados de identificação ficam de fora.</p><button id="baixar61">Baixar meu progresso</button><label>Abrir arquivo de progresso<input id="ler61" type="file" accept=".json,application/json"></label><p role="status" id="aviso61"></p><button hidden id="unir61">Combinar e salvar</button></div></details>';
const id=x=>document.getElementById(x+'61'),sel=id('rota'),area=id('area'),list=id('lista'),more=id('mais');
const code=c=>c.replace(/\d+$/,''),names={G:'História Geral',B:'Brasil',GE:'Geografia',F:'Filosofia',S:'Sociologia',A:'Arte',R:'Redação'};
Object.keys(tracks).forEach(t=>sel.add(new Option(t,t)));
Object.entries(names).forEach(([k,t])=>area.add(new Option(t,k)));
let limit=6;
function render(){
 const data=Estudo.read(),ls=data.lessons||{},rows=tracks[sel.value].split(' ').filter(c=>!area.value||area.value===code(c));
 id('dica').textContent='Roteiro sugerido pelo portal. '+tips[sel.selectedIndex];
 id('qt').textContent=rows.filter(c=>ls[c]?.done).length+' de '+rows.length+' aulas concluídas · '+sel.value;
 list.replaceChildren();
 for(const c of rows.slice(0,limit)){
 const [,t,p]=aulasPortal.find(a=>a[0]===c),li=document.createElement('li');
 for(const [label,url] of [[(ls[c]?.done?'✓ ':'')+c+' • '+t,p+(ls[c]?'#retomar':'')],['Exercícios',p+'#praticar'],['Simulado','simulados/index.html?aula='+c]]){
  const a=document.createElement('a');a.textContent=label;a.href=url;li.append(a)
 }
 list.append(li)
 }
 more.hidden=limit>=rows.length;
}
function refresh(){const goal=Estudo.read().goal;if(Object.hasOwn(tracks,goal))sel.value=goal;else sel.selectedIndex=0;render()}
sel.onchange=()=>{limit=6;Estudo.save(d=>{d.goal=sel.value;d.goalTime=Date.now()});render()};
area.onchange=()=>{limit=6;render()};more.onclick=()=>{limit+=8;render()};
addEventListener('pageshow',refresh);addEventListener('storage',refresh);document.addEventListener('click',e=>{if(e.target.id==='clear55')setTimeout(refresh,0)});
if(location.hash==='#trilhas61')root.querySelector('details').open=true;
refresh();
const msg=id('aviso'),apply=id('unir');
const validate=o=>{if(!o)throw Error('Formato inválido')};
const int=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
function clean(raw){
 validate(raw?.format==='Humanas61'&&raw.data&&typeof raw.data==='object'&&!Array.isArray(raw.data));
 const d=raw.data,result={lessons:{}},time=x=>int(x,Date.now()+86400000);
 if(d.goal){validate(Object.hasOwn(tracks,d.goal)&&time(d.goalTime));result.goal=d.goal;result.goalTime=d.goalTime}
 for(const [c,l] of Object.entries(d.lessons||{})){
  validate(aulasPortal.some(a=>a[0]===c)&&time(l.date));
  const row={date:l.date,fav:l.fav===true,done:l.done===true,errors:{},answers:{}};
  for(const k of ['y','sec','n','hits'])if(l[k]!=null){validate(Number.isFinite(l[k])&&Math.abs(l[k])<1e9);row[k]=Math.max(0,l[k])}
  if(/^n[1-7]$/.test(l.tab))row.tab=String(l.tab);
  if(/^q([1-9]|[1-6]\d|70)$/.test(l.last))row.last=String(l.last);
  for(const [n,a] of Object.entries(l.answers||{})){
   validate(/^(?:[1-9]|[1-4]\d|50)$/.test(n)&&Array.isArray(a)&&typeof a[0]==='string'&&[4,5].includes(a[0].length)&&[...a[0]].sort().join('')==='01234'.slice(0,a[0].length)&&int(a[1],a[0].length-1));row.answers[n]=[a[0],a[1]]
  }
  for(const n of Object.keys(l.errors||{})){validate(/^(?:[1-9]|[1-4]\d|50)$/.test(n));row.errors[n]=true}
  result.lessons[c]=row
 }
 if(d.history?.length){
  validate(Array.isArray(d.history)&&d.history.length<=40);result.history=d.history.map(x=>{validate(time(x.time)&&int(x.n,7418)&&int(x.hits,x.n)&&typeof x.title==='string');return {time:x.time,n:x.n,hits:x.hits,title:x.title.slice(0,300),sec:int(x.sec)?x.sec:0}});
  validate(Array.isArray(d.examErrors)&&d.examErrors.length<=7418&&d.examErrors.every(k=>int(k,7417)));result.examErrors=d.examErrors;
  result.byDisc={};for(const [k,x] of Object.entries(d.byDisc||{})){validate(Object.hasOwn(names,k)&&int(x.n)&&int(x.hits,x.n));result.byDisc[k]={hits:x.hits,n:x.n}}
 }
 validate(result.goal||result.history||Object.keys(result.lessons).length);
 return result
}
id('baixar').onclick=()=>{
 try{
 const data=clean({format:'Humanas61',data:Estudo.read()});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'Humanas61',data})],{type:'application/json'}));a.download='Humanas-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);msg.textContent='Arquivo preparado. Abra-o no outro aparelho usando esta mesma seção.'
 }catch{msg.textContent='Não foi possível exportar. Confira se já há aulas ou simulados salvos.'}
};
id('ler').onchange=async e=>{
 apply.hidden=true;const f=e.target.files[0];if(!f)return;
 try{
 validate(f.size<3000000);const data=clean(JSON.parse(await f.text()));
 msg.textContent='Arquivo válido com '+Object.keys(data.lessons).length+' aulas e '+(data.history?.length||0)+' simulados. Antes de combinar, baixe uma cópia dos dados atuais.';
 apply.hidden=false;apply.onclick=()=>{
 if(!confirm('Combinar os registros? Nas aulas repetidas, fica a versão mais recente de cada aula.'))return;
 Estudo.save(d=>{
 d.lessons||={};for(const [k,l] of Object.entries(data.lessons))if(l.date>(d.lessons[k]?.date||0))d.lessons[k]=l;
 if((data.history?.[0]?.time||0)>(d.history?.[0]?.time||0))for(const k of ['byDisc','history','examErrors'])d[k]=data[k];
 if(data.goalTime>(d.goalTime||0)){d.goalTime=data.goalTime;d.goal=data.goal}
 });
 if(document.getElementById('warning55'))return;
 location.hash='estudos';location.reload()
 }
 }catch{msg.textContent='Arquivo inválido ou incompatível. Seus dados foram mantidos.'}
};
})();
