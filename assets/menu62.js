(function(){
 var telas=[].slice.call(document.querySelectorAll('.tela')),base=document.title,primeira=true;
 function rota(){
  if(!telas.length)return;
  var r='';try{r=decodeURIComponent(location.hash.slice(1)).toLowerCase()}catch(e){}
  var alvo=telas.filter(function(t){return t.dataset.rota===r})[0]||telas[0];
  telas.forEach(function(t){t.hidden=t!==alvo});
  var h=alvo.querySelector('h1');
  document.title=alvo===telas[0]?base:h.textContent+' — Humanas com Rodrigo';
  if(!primeira){scrollTo(0,0);h.focus({preventScroll:true})}
  primeira=false;
 }
 addEventListener('hashchange',rota);rota();
 var m=document.querySelector('.mais');
 document.addEventListener('click',function(e){if(m.open&&(!m.contains(e.target)||e.target.closest('nav a')))m.open=false});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
})();
