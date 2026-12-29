import html,json,re,sys,shutil
from pathlib import Path
v=int(sys.argv[1])
r=Path('V'+str(v))
shutil.copytree('V55',r,dirs_exist_ok=True)
def edit(f,a,b):
 p=r/f;s=p.read_text();assert a in s,a;p.write_text(s.replace(a,b,1))
home='index.html';game='jogos/index.html';sim='simulados/index.html'
cat=json.loads((r/'assets/catalogo.js').read_text().split('=',1)[1].rstrip(';\n'))
idx={}
for c,t,path in cat:
 f=r/path;s=f.read_text()
 bits=re.split(r'(?i)(<h2\b[^>]*>)',s)
 arr=[]
 for i in range(1,len(bits),2):
  if 'question-box' in bits[i+1] or 'score-bar' in bits[i+1]:break
  txt=' '.join(html.unescape(re.sub('<[^>]*>',' ',bits[i+1])).split())
  arr.append(txt)
  bits[i]+='<span id="tema'+str(len(arr))+'" class="tema56"></span>'
 assert arr,c
 idx[c.lower()]=arr
 f.write_text(''.join(bits).replace('</head>','<style>h2:has(.tema56:target){background:#fff1ba;color:#173455;padding:10px;border-radius:8px}.tema56{scroll-margin-top:165px}</style></head>'))
(r/'assets/indice56.js').write_text('window.indice56='+json.dumps(idx,ensure_ascii=False)+';')
print(len(idx),sum(map(len,idx.values())))
edit(home,'placeholder="Buscar módulo, tema ou autor..."','placeholder="Buscar nas aulas e glossários..."')
edit(home,'function searchMods(q){',"""let carregando56=false,erro56=false,delay56;
function searchMods(q){
 clearTimeout(delay56);
 if(q.trim().length>=3&&!window.indice56&&!carregando56){
   carregando56=true;
   const js=document.createElement('script');js.src='./assets/indice56.js';
   js.onload=()=>searchMods(q52.value);js.onerror=()=>{erro56=true;searchMods(q52.value)};document.head.append(js)
 }
 if(q.trim().length>=3&&window.indice56)delay56=setTimeout(()=>buscar56(q),140);
 else buscar56(q)
}
const cache56={};
function buscar56(q){""")
edit(home,'const match=words.every(w=>data.includes(w));',"""const code=data.split(' ')[0],arr=window.indice56?.[code];
     let pos=-1;
     if(arr&&q.trim().length>=3){
       const texts=cache56[code]||=arr.map(normalize52);
       pos=texts.findIndex(s=>s.includes(normalize52(q)));
       if(pos<0)pos=texts.findIndex(s=>words.every(w=>s.includes(w)||code===w));
     }
     const match=pos>=0||words.every(w=>data.includes(w));
     item.querySelector('.hit56')?.remove();
     if(item.hash)item.setAttribute('href',item.getAttribute('href').split('#')[0]);
     if(pos>=0){
       const note=document.createElement('small');note.className='hit56';
       const text=arr[pos],at=Math.max(0,cache56[code][pos].indexOf(words.find(w=>w!==code)||words[0])-38);
       note.textContent='Abrir trecho → '+(at?'…':'')+text.slice(at,at+150)+(at+150<text.length?'…':'');
       item.append(note);item.setAttribute('href',item.getAttribute('href')+'#tema'+(pos+1))
     }""")
edit(home,'function clear52(){',"""function clear52(){""")
edit(home,"limpe os filtros.';","""limpe os filtros.';
 if(q.trim().length>=3&&!window.indice56)document.getElementById('status52').textContent=erro56?'Busca limitada aos títulos e descrições. Recarregue para tentar novamente.':'Buscando dentro das aulas…';""")
edit(home,'</head>','<style>@media(max-width:480px){.mod-grid{grid-template-columns:minmax(0,1fr)!important}.mod-item{min-width:0;overflow-wrap:anywhere}}.mod-item:has(.hit56){flex-wrap:wrap;height:auto!important}.hit56{display:block;flex:1 0 100%;font-size:14px;line-height:1.5;padding:9px;background:#eef5fc;color:#16395a;border-radius:7px;overflow-wrap:anywhere;box-sizing:border-box}.curtain-menu-section[hidden],.menu-section[hidden]{display:none!important}</style></head>')
if v>=57:
 edit(game,'<div class="arena-vlist">','''<section id="find57" aria-label="Escolher jogo"><h2>O que você quer praticar?</h2><input type="search" aria-label="Procurar jogo" placeholder="Nome do jogo ou palavra-chave"><div></div><p role="status"></p></section><div class="arena-vlist">''')
 edit(game,'</body>',r'''<style>
 #find57{background:#f1f6fb;color:#112f50;border-radius:16px;padding:18px;margin:18px auto;max-width:1060px}
 #find57 h2{font-size:20px;margin:0 0 12px}#find57 input{border:1px solid #6a8195;padding:12px;border-radius:9px;font-size:16px;width:100%;box-sizing:border-box;background:white;color:#143150}
 #find57 button{cursor:pointer;font:inherit;font-size:14px;font-weight:600;padding:11px;border-radius:12px;border:1px solid #476681;background:white;color:#153453;margin:9px 6px 0 0}
 #find57 button[aria-pressed=true]{color:white;background:#14375d}#find57 p{margin:12px 0 0;color:#27466b}
 .arena-vlist>[hidden]{display:none!important}.arena-vlist>[role=button]:focus-visible{outline:4px solid #e89f06;outline-offset:3px}
 </style><script>
 (()=>{
 const box=document.querySelector('#find57'),field=box.querySelector('input'),cards=[...document.querySelectorAll('.arena-vlist > [onclick]')];
 const groups={'Todos':'','Conceitos':'perfil duelo-gloss contexto conexoes domino liga memoria','Palavras':'termo cruzadas forca caca','Análise e fontes':'tribunal cronologia quemdisse anacronismo mapa repertorio detetive fatomito','Desafios':'desafio duelo hashtag'};
 const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 let active='Todos';
 cards.forEach(el=>{
 if(!el.hasAttribute('onkeydown')){el.tabIndex=0;el.setAttribute('role','button');el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}})}
 el.dataset.key=el.getAttribute('onclick').split("'")[1];el.dataset.search=norm(el.textContent)
 });
 const apply=()=>{
 const list=groups[active],terms=norm(field.value).split(' ');let n=0;
 for(const el of cards){el.hidden=!!(list&&!list.split(' ').includes(el.dataset.key))||terms.some(w=>!el.dataset.search.includes(w));if(!el.hidden)n++}
 for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',b.textContent===active);
 box.querySelector('p').textContent=n?n+(n===1?' atividade':' atividades'):'Nenhuma atividade. Escolha Todos para limpar os filtros.'
 };
 for(const name in groups){const b=document.createElement('button');b.textContent=name;b.onclick=()=>{active=name;if(name==='Todos')field.value='';apply()};box.querySelector('div').append(b)}
 field.oninput=apply;apply()
 })()</script></body>''')
if v>=58:
 wrong=[
 ['da explicação da origem do cosmos para a descoberta de um único princípio material presente na natureza.','da análise da linguagem e da justiça para o estudo dos movimentos dos corpos celestes e de suas causas.','da participação dos cidadãos na pólis para a busca individual da tranquilidade pelo afastamento da vida pública.','da comparação dos costumes das cidades para a investigação dos elementos que compõem a matéria.'],
 ['consulta aos oráculos como recurso para decidir os conflitos entre os cidadãos na Assembleia.','formação militar como critério para definir quem poderia apresentar propostas nos tribunais.','memorização dos poemas épicos como requisito de acesso às magistraturas por sorteio.','demonstração geométrica como forma de estabelecer a validade das leis votadas na Assembleia.'],
 ['universalismo moral, segundo o qual a mesma norma de justiça vale em qualquer comunidade política.','realismo metafísico, pelo qual a essência de cada coisa independe das percepções dos indivíduos.','ceticismo radical, que recusa a possibilidade de formular juízos válidos até para quem os enuncia.','intelectualismo moral, para o qual conhecer o bem conduz necessariamente à conduta virtuosa.'],
 ['Protágoras de Abdera.','Hípias de Élis.','Pródico de Ceos.','Antifonte de Atenas.'],
 ['maiêutica.','aporia.','retórica.','erística.'],
 ['escultor, pois o mestre molda as convicções do discípulo segundo um modelo que ele já conhece.','juiz, pois o mestre avalia os argumentos das partes e encerra o debate com um veredito.','escriba, pois o mestre registra definições para que o discípulo as reproduza com fidelidade.','orador, pois o mestre persuade a audiência a aceitar as respostas que ele apresenta como certas.'],
 ['a virtude nasce do hábito de obedecer às leis, mesmo sem examinar se elas são justas.','o bem se define pela opinião da maioria, e o erro decorre de contrariar os costumes locais.','o saber moral é insuficiente, pois se pode conhecer plenamente o bem e escolher o mal enquanto mal.','a ação virtuosa depende do prestígio público que ela assegura ao cidadão perante os seus pares.'],
 ['resolve o problema inicial ao distinguir uma definição universal de um exemplo particular.','adota como critério de verdade a opinião que conquistou mais defensores no debate público.','passa a ensinar uma tese que recebeu do mestre como resposta definitiva à pergunta inicial.','substitui a investigação de um conceito pela defesa da tese mais vantajosa para a sua causa.'],
 ['participação no governo dos Trinta Tiranos e colaboração militar com Esparta durante a guerra.','cobrança ilegal pelo ensino da retórica e exercício de uma magistratura sem autorização dos cidadãos.','desobediência a uma decisão da Assembleia e recusa em participar do julgamento dos generais das Arginusas.','divulgação de segredos dos mistérios de Elêusis e mutilação de imagens sagradas em Atenas.'],
 ['uma faculdade racional que fornecia definições universais para as questões levantadas nos diálogos.','um oráculo público que lhe indicava quais cidadãos deveriam ser interrogados na praça de Atenas.','um impulso que lhe ordenava quais ações realizar e determinava as decisões de seus discípulos.','uma técnica de argumentação pela qual o filósofo identificava contradições no discurso de seus adversários.']]
 bank='simulados/banco_questoes.js';f=r/bank;s=f.read_text();prefix,rest=s.split('window.BANCO_QUESTOES = ');qs,end=json.JSONDecoder().raw_decode(rest)
 mods=json.loads(prefix.split('window.SIMULADOS_MODULOS = ')[1].split(';\n')[0])
 path=next(p for c,t,p in cat if c=='F03')
 for q,row in zip([x for x in qs if mods[x['m']][0]=='F03'],wrong,strict=False):
  assert q['b']=='Base' and len(q['o'])==5
  for i,old in enumerate(q['o']):
   if i==q['a']:continue
   new=row.pop(0);key=chr(i+65)+') '
   edit(path,key+html.escape(old)+'</button>',key+new+'</button>')
   q['o'][i]=new
 assert not any(wrong)
 f.write_text(prefix+'window.BANCO_QUESTOES = '+json.dumps(qs,ensure_ascii=False,separators=(',',':'))+rest[end:])
if v>=59:
 edit(sim,'          listEl.appendChild(div);',"""          const lesson=aulasPortal.find(m=>m[0]===mod[0]);
          if(lesson){
            const nav=document.createElement('nav');nav.className='links59';
            for(const [title,url] of [['Revisar '+mod[0],'../'+lesson[2]],['Praticar conceitos','../jogos/index.html?aula='+mod[0]+'#duelo-gloss']]){
              const a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener';nav.append(a)
            }
            div.append(nav)
          }
          listEl.appendChild(div);""")
 edit(sim,'</head>','<style>.links59{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.links59 a{background:#163959;color:white;border-radius:8px;padding:10px 14px;font-size:14px}@media print{.links59{display:none}}</style></head>')
 edit(game,'</body>',"""<script src="../assets/catalogo.js"></script><script>
 (()=>{const code=new URLSearchParams(location.search).get('aula'),a=aulasPortal.find(m=>m[0]===code);
 if(a){const nav=document.createElement('nav');nav.style.cssText='display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:12px auto';
 for(const [title,url] of [['Voltar à aula '+code,'../'+a[2]],['Simulado de '+code,'../simulados/index.html?aula='+code]]){
 const x=document.createElement('a');x.textContent=title;x.href=url;x.style.cssText='padding:10px 14px;border-radius:9px;background:#153a60;color:white';nav.append(x)}
 document.querySelector('#portal52').after(nav)}})()</script></body>""")
if v>=60:
 edit('assets/hcr55.js',"  const stat=panel.querySelector('.m55');","""  const plan=document.createElement('section');plan.id='plano60';byId('last55').after(plan);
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
  const stat=panel.querySelector('.m55');""")
 edit('assets/hcr55.js',"  if(match||hash==='#retomar')","""  if(hash==='#praticar')requestAnimationFrame(()=>HCR.show((HCR.list.find(x=>!x.q.dataset.answered)||HCR.list[0]).q));
  if(match||hash==='#retomar'||hash==='#praticar')""")
 edit(home,'</head>','<style>#plano60{margin:12px 0;background:#eff6ff;color:#173457;padding:14px;border-radius:12px;border-left:4px solid #235885}#plano60 h3{margin:0;color:#193e64;font-size:18px}</style></head>')
(r/'README.md').write_text((r/'README.md').read_text().replace('V55','V'+str(v),1)+'\nVersão '+str(v)+' • '+ ' · '.join(['Busca em seções','Filtros de jogos','Revisão das dez primeiras questões F03','Links de revisão','Sugestões locais de estudo'][:v-55])+'\n')
