(()=>{
 const nav=document.querySelector('#portal52 details');
 if(!nav)return;
 const close=()=>{nav.open=false};
 document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.open){close();nav.querySelector('summary').focus()}});
 nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))close()});
})();
