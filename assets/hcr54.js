HCR.nav=()=>{
 const {code,base}=document.body.dataset,idx=aulasPortal.findIndex(a=>a[0]===code);
 const main=document.querySelector('main'), hero=main.querySelector('.hero'),tests=main.querySelector('.score-bar').closest('section'),topics=[...main.querySelectorAll('h2')].filter(e=>!tests.contains(e));
 const jump=el=>{el.scrollIntoView({block:'start',behavior:'instant'});el.tabIndex=-1;el.focus({preventScroll:true})};
 const show=q=>{const tab=q.closest('.tab-panel');if(tab)main.querySelectorAll('.tab-btn')[+tab.dataset.tab.slice(1)-1].click();jump(q)};
 HCR.show=show;
 const rail=document.createElement('nav');rail.id='rail54';rail.setAttribute('aria-label','Atalhos da aula');
 rail.innerHTML='<div><button id="top54" aria-label="Voltar ao topo">↑ '+code+'</button><button id="go54">Exercícios</button><button id="gl54">Glossário</button><button id="more54" aria-expanded="false" aria-controls="extra54">Mais ▾</button></div><aside id="extra54" hidden><button id="theory54">Teoria</button><button id="summary54">Resumo da aula</button><button id="disc54">Discursivas</button><a href="'+base+'simulados/index.html?aula='+code+'">Simulado da aula</a><a href="'+base+'jogos/index.html?aula='+code+'#duelo-gloss">Jogo de conceitos</a><button id="read54">Modo leitura</button><button id="font54">Tamanho da letra</button><button id="print54">Imprimir aula</button></aside><progress max="100" value="0" aria-label="Posição na página"></progress>';
 main.before(rail);
 const $=id=>document.getElementById(id+'54'),extra=$('extra');
 function toggle(open){extra.hidden=!open;$('more').setAttribute('aria-expanded',String(open))}
 $('more').onclick=()=>toggle(extra.hidden);
 document.addEventListener('click',e=>{if(!e.target.closest('#more54'))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!extra.hidden){toggle(false);$('more').focus()}});
 $('top').onclick=()=>scrollTo({top:0,behavior:'instant'});
 $('theory').onclick=()=>jump(topics[0]||hero);
 $('summary').onclick=()=>jump(hero);
 $('gl').onclick=()=>jump(topics.find(e=>/glossário/i.test(e.textContent))||main.querySelector('.gloss-item')||hero);
 $('go').onclick=()=>{if(main.querySelector('.tab-panel.active:not([data-tab="n6"]):not([data-tab="n7"])')===null)main.querySelector('.tab-btn').click();jump(main.querySelector('.score-bar'))};
 $('disc').onclick=()=>show(document.querySelector('#q51'));
 $('print').onclick=()=>window.print();
 $('read').onclick=()=>{$('read').textContent=main.classList.toggle('leitura54')?'Sair da leitura':'Modo leitura'};
 let sz=0;$('font').onclick=()=>{sz=(sz+1)%3;main.dataset.size=sz;$('font').textContent='Tamanho • '+['normal','grande','maior'][sz]};
 const bar=rail.querySelector('progress'),update=()=>bar.value=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
 addEventListener('scroll',update,{passive:true});update();
 const toc=main.querySelector('.toc-box ul');
 if(toc&&topics.length){toc.replaceChildren();topics.forEach((h,i)=>{const l=document.createElement('li'),btn=document.createElement('button');h.id='tema'+(i+1);btn.textContent=h.textContent;btn.onclick=()=>jump(h);l.append(btn);toc.append(l)})}
 const menu=document.createElement('div');menu.id='steps54';
 for(const [n,label] of [[-1,'← Anterior'],[1,'Próxima →']]){
  const a=aulasPortal[idx+n];if(!a)continue;
  const link=document.createElement('a');link.textContent=label+' · '+a[0];link.title=a[1];link.href=base+a[2];menu.append(link)
 }
 hero.after(menu);
 const practice=document.createElement('div');practice.id='practice54';
 practice.innerHTML='<a href="'+base+'simulados/index.html?aula='+code+'">Simulado desta aula</a><a href="'+base+'jogos/index.html?aula='+code+'#duelo-gloss">Jogar com conceitos</a>';
 tests.before(practice);
};
