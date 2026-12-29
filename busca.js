const q52=document.querySelector('.search-input');
const normalize52=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function searchMods(q){
 const words=normalize52(q).split(/\s+/);
 let count=0;
 for(const sec of document.querySelectorAll('.menu-section[data-disc]')){
   const visible=!sec.classList.contains('hidden');
   let found=0;
   for(const item of sec.querySelectorAll('.mod-item')){
     const data=normalize52(item.dataset.title);
     const match=words.every(w=>data.includes(w));
     item.classList.toggle('hidden',!match);
     if(match)found++;
   }
   sec.hidden=!found;
   if(visible)count+=found;
 }
 document.getElementById('status52').textContent=count?count+(count===1?' módulo encontrado':' módulos encontrados'):'Nenhum módulo encontrado. Tente outro tema ou limpe os filtros.';
}
function clear52(){
 q52.value='';
 filterDisc('all',document.querySelector('.filter-btn[data-disc="all"]'));
 q52.focus();
}
searchMods(q52.value);
