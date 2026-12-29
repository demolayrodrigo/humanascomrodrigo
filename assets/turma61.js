(()=>{
const by=k=>document.getElementById(k),root=by('turma61'),game=!!by('dm-lobby');
const valid=s=>/^H\d{6}$/.test(s);
function draw(where,rows){
 where.replaceChildren();
 const sorted=rows.slice().sort((a,b)=>b[1]-a[1]||a[2]-b[2]||a[0].localeCompare(b[0]));
 sorted.forEach(([c,n,t])=>{const li=document.createElement('li');li.textContent=c+' · '+n+'/15 · '+Math.floor(t/60)+'min '+String(t%60).padStart(2,'0')+'s';where.append(li)})
}
const parse=row=>{
 const a=row.split('.');
 if(a.length!==3||!valid(a[0])||!/^([0-9]|1[0-5])$/.test(a[1])||!/^\d{1,5}$/.test(a[2])||+a[2]<1)throw Error();
 return [a[0],+a[1],+a[2]]
};
if(!game){
 const display=()=>{
 root.hidden=true;root.replaceChildren();const hash=location.hash;
 if(!hash.startsWith('#turma-'))return;
 root.hidden=false;
 try{
 const [date,...strings]=hash.slice(7).split('_');
 if(!/^\d{4}-\d\d$/.test(date)||!strings.length||strings.length>60)throw Error();
 const rows=strings.map(parse);
 if(new Set(rows.map(x=>x[0])).size!==rows.length)throw Error();
 const h=document.createElement('h2'),p=document.createElement('p'),ol=document.createElement('ol');
 h.textContent='Copa Humanas · '+date;
 p.textContent='Classificação compartilhada · '+rows.length+(rows.length===1?' participante':' participantes')+'. Retrato da rodada, sem validação de identidade. Mais acertos e, em seguida, menor tempo.';
 draw(ol,rows);root.append(h,p,ol)
 }catch{root.textContent='Link de classificação incompleto ou inválido.'}
 root.scrollIntoView()
 };display();addEventListener('hashchange',display);return
}
const dm=ARENA_DATA.desafioMensal,round=dm.roundId,field=by('dm-name');
field.value='H'+String(Math.floor(Math.random()*1000000)).padStart(6,'0');
const refresh=()=>{field.value=field.value.toUpperCase().trim();by('dm-email').value=field.value;checkStudentAttemptStatus()};
field.oninput=refresh;refresh();
const host=by('dm-lobby');host.prepend(root);
root.innerHTML='<details><summary>Ranking da turma · montar e compartilhar</summary><div><p>Depois da primeira tentativa, cada aluno envia ao professor o código do resultado em particular. Cole os códigos abaixo, um por linha. O placar aceita até 60 alunos por link. O primeiro envio de cada identificador é mantido.</p><p>Para uso recreativo. Não verifica identidade ou autoria. Compartilhe apenas com a turma. Cada link mostra uma versão fixa, sem atualização automática.</p><label>Códigos de resultado<textarea id="entradas61" rows="3" maxlength="6000"></textarea></label><button id="montar61">Montar classificação</button><p role="status" id="status61"></p><ol id="ordem61"></ol><div hidden id="partilha61"><label>Link para a turma<input id="url61" readonly></label><button id="copiar61">Copiar link da turma</button></div></div></details>';
const copy=async(input,b)=>{input.select();try{await navigator.clipboard.writeText(input.value);b.textContent='Copiado'}catch{b.textContent='Selecione e copie o texto acima'}};
by('copiar61').onclick=e=>copy(by('url61'),e.currentTarget);
by('entradas61').oninput=()=>{by('partilha61').hidden=true;by('ordem61').replaceChildren();by('status61').textContent=''};
by('montar61').onclick=()=>{
 const records=new Map();let dropped=0;
 for(const text of by('entradas61').value.trim().split(/\s+/)){
 try{
 const [tag,date,id,sec,letters,...rest]=text.toUpperCase().split('.');
 if(tag!=='CH'||rest.length||date!==round||!valid(id)||!/^\d{1,5}$/.test(sec)||+sec<1||! /^[A-EX]{15}$/.test(letters)||records.has(id))throw Error();
 const score=dm.questions.filter((q,i)=>q.ans===letters[i]).length;
 records.set(id,[id,score,+sec])
 }catch{dropped++}
 }
 const rows=[...records.values()];by('partilha61').hidden=true;by('ordem61').replaceChildren();
 if(rows.length>60){by('status61').textContent='Separe em grupos de até 60.';return}
 by('status61').textContent=rows.length+' aceitos · '+dropped+' inválidos, repetidos ou de outra rodada.';
 if(!rows.length)return;
 draw(by('ordem61'),rows);by('partilha61').hidden=false;by('copiar61').textContent='Copiar link da turma';
 by('url61').value=new URL('../index.html#turma-'+round+'_'+rows.map(x=>x.join('.')).join('_'),location.href).href
};
window.resultado61=rec=>{
 const el=by('ticket61');el.replaceChildren();el.hidden=!rec.counts_for_ranking;if(el.hidden)return;
 const letters=dm.questions.map(q=>{const i=dmQuestions.findIndex(x=>x.q===q.q);return dmQuestions[i].shuffledOpts[dmAnswers[i]]?.key||'X'}).join('');
 el.innerHTML='<label>Código do resultado<input readonly></label><p>Envie em particular ao professor. O código contém seu identificador, tempo e respostas. Guarde-o antes de sair.</p><button>Copiar resultado</button>';
 const input=el.querySelector('input');input.value=['CH',round,rec.student_name,rec.duration_seconds,letters].join('.');
 el.querySelector('button').onclick=e=>copy(input,e.currentTarget)
};
})();
