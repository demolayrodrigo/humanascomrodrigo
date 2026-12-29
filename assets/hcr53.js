window.HCR=(()=>{
 const letters='ABCDE';
 const fixed=(o,e)=>o.length<=2||/(?:alternativa|letra|opção|item)\s+["“(‘']?[A-E]\b|(?:todas|nenhuma|duas|opções|alternativas) (?:as |das )?(?:anteriores|acima|abaixo)/u.test([e,...o].join(' '));
 function order(n,lock,prior){
  const a=Array.from({length:n},(_,i)=>i);
  if(lock)return a;
  for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(prior===a.join(''))a.push(a.shift());
  return a;
 }
 function exam(item){
  const q=item.original||item;
  const ix=order(q.o.length,fixed(q.o,q.e),item.sequence);
  return {...q,original:q,sequence:ix.join(''),o:ix.map(i=>q.o[i]),a:ix.indexOf(q.a)};
 }
 const api={exam,record(){},reset(){api.list.forEach(x=>x.mix());api.onreset?.()},start(){
  const qs=[...document.querySelectorAll('.question-box')];
  qs.forEach((q,i)=>q.id='q'+(i+1));
  api.list=qs.filter(q=>q.dataset.ans).map((q,k)=>{
   const items=[...q.querySelectorAll('li[data-opt]')],list=q.querySelector('.options'),key=q.querySelector('.ans-box strong');
   const correct=items.findIndex(i=>i.dataset.opt===q.dataset.ans),lock=fixed(items.map(i=>i.textContent),q.querySelector('.ans-box').textContent);
   const rec={q,items,correct,lock,mix(saved){
    const seq=saved&&saved.length===items.length&&[...saved].sort().join('')===items.map((_,i)=>i).join('')?[...saved].map(Number):order(items.length,lock,rec.seq);
    rec.seq=seq.join('');
    seq.forEach((i,j)=>{
     const el=items[i];el.dataset.opt=letters[j];el.dataset.ref=i;
     const t=el.querySelector('button').firstChild;
     t.nodeValue=t.nodeValue.replace(/^[a-eA-E]\)/,letters[j]+')');list.append(el);
    });
    q.dataset.ans=letters[seq.indexOf(correct)];
    key.textContent=key.textContent.replace(/Gabarito:\s*[A-E]/,'Gabarito: '+q.dataset.ans);
   }};
   rec.mix();return rec;
  });
  api.nav?.();api.progress?.();
 }};
 return api;
})();
