from pathlib import Path
import re,json,shutil,html
r=Path('V61')
shutil.copytree('orig61',r,dirs_exist_ok=True)
source=Path(__file__).parent
for f in ['portal61.js','turma61.js','estilo61.css']:shutil.copy(source/f,r/'assets'/f)
home=r/'index.html';game=r/'jogos/index.html';sim=r/'simulados/index.html'
def sub(s,a,b):
 assert a in s,a
 return s.replace(a,b,1)
def add(f,pre,js):
 s=f.read_text()
 s=sub(s,'</head>','<link rel="stylesheet" href="'+pre+'assets/estilo61.css"></head>')
 f.write_text(sub(s,'</body>',js+'</body>'))
add(home,'./','<script src="./assets/portal61.js"></script><script src="./assets/turma61.js"></script>')
home.write_text(sub(home.read_text(),'<section id="painel55">','<section hidden class="p61" id="turma61"></section><section id="trilhas61" class="p61"></section><section id="painel55">'))
add(game,'../','<section class="p61" id="turma61"></section><script src="../assets/turma61.js"></script>')
s=game.read_text()
s=re.sub(r'<div class="dm-form-grid">.*?(?=<div class="feedback-box" id="dm-form-err")','''<div class="p61"><label for="dm-name">Seu identificador na Copa</label>
<input id="dm-name" type="text" maxlength="7" autocomplete="off" spellcheck="false">
<p>Guarde este código. Se já tem um, use o mesmo. Formato H seguido de seis números. Não informe dados pessoais.</p>
<input id="dm-email" type="hidden"><input id="dm-class" type="hidden" value="Copa"></div>
''',s,count=1,flags=re.S)
s=sub(s,'Cadastro obrigatório com data e horário de execução','Participação por código, sem cadastro')
s=sub(s,'<strong>Cadastro obrigatório:</strong> informe nome completo, e-mail e turma/escola.','<strong>Sem cadastro.</strong> Use um identificador aleatório.')
s=sub(s,"if (!email || !email.includes('@'))","if (!/^H[0-9]{6}$/.test(email))")
s=sub(s,"if (name.length < 3 || !email.includes('@') || turma.length < 2)","if (!/^H[0-9]{6}$/.test(name) || email !== name.toLowerCase())")
s=sub(s,'Preencha corretamente seu nome completo, um e-mail válido e sua turma/escola para iniciar.','Use H e seis algarismos para entrar.')
s=sub(s,'const DM_STORAGE_KEY = \'humanas_desafio_mensal_v27\';',"const DM_STORAGE_KEY = 'humanas_copa_codigos61';")
s=sub(s,"return Boolean(cfg && cfg.url && cfg.anonKey);","return false;")
s=sub(s,'<div id="dm-result-summary"','<section hidden id="ticket61" class="p61"></section><div id="dm-result-summary"')
s=sub(s,"await persistAttempt(rec);","await persistAttempt(rec);window.resultado61(rec);")
s=sub(s,'Ranking — Melhores do Mês (1ª Tentativa Oficial)','Placar deste navegador · primeira tentativa por código')
s=sub(s,'<th>Estudante</th>','<th>Código</th>')
s=s.replace('Ranking Oficial do mês','placar local da rodada').replace('registrada no Ranking dos Melhores do Mês!','registrada no placar local. Envie o código para entrar na classificação da turma.')
s=sub(s,"document.getElementById('dm-lobby').style.display = 'block';","document.getElementById('dm-lobby').style.display = 'block';")
s=s.replace('Ranking Oficial • Rodada','Copa da turma • Rodada').replace('Finalizar e Enviar','Finalizar e gerar resultado')
s=s.replace('somente a 1ª tentativa oficial do mês','somente a 1ª tentativa por código neste navegador')
game.write_text(s)
add(sim,'../','')
s=sim.read_text()
s=sub(s,'./banco_questoes.js?v=60','./banco_questoes.js?v=61')
s=sub(s,'<ul class="opt-list" id="q-opts">','<label class="no-print"><input type="checkbox" id="treino61"> Tentar responder antes de ver as opções</label><button class="active61" hidden id="revelar61">Mostrar alternativas</button><ul class="opt-list" id="q-opts">')
s=sub(s,"optsEl.innerHTML = '';","""optsEl.innerHTML = '';
        const reveal=$('revelar61'),mode=$('treino61');
        const toggle=hide=>{reveal.hidden=!hide;optsEl.classList.toggle('hide61',hide)};
        mode.onchange=()=>toggle(mode.checked&&chosen===null);
        reveal.onclick=()=>toggle(false);mode.onchange();""")
sim.write_text(s)
lessonjs="""<script>
(()=>{const box=document.createElement('label');
box.className='active61';box.style.cssText='display:block;margin:10px auto;max-width:760px';
box.innerHTML='<input type="checkbox"> Tentar responder antes de ver as opções';
document.querySelector('.score-bar').before(box);
const mode=box.querySelector('input');
const refresh=()=>HCR.list.forEach(({q})=>{
 const opts=q.querySelector('.options');let b=q.querySelector('.reveal61');
 if(!b){b=document.createElement('button');b.className='active61 reveal61';b.textContent='Mostrar alternativas';b.onclick=()=>{opts.classList.remove('hide61');b.hidden=true};opts.before(b)}
 const hide=mode.checked&&!q.dataset.answered;
 b.hidden=!hide;opts.classList.toggle('hide61',hide)
});
mode.onchange=refresh;
const reset=HCR.onreset;HCR.onreset=()=>{reset?.();refresh()};
})()</script>"""
for f in r.rglob('index.html'):
 if 'assets/aula.js' in f.read_text():add(f,'../'*f.relative_to(r).as_posix().count('/'),lessonjs)
bank=r/'simulados/banco_questoes.js'
s=bank.read_text();prefix,tail=s.split('window.BANCO_QUESTOES = ');qs,end=json.JSONDecoder().raw_decode(tail)
file=r/'historia/geral/m01/index.html';page=file.read_text()
rows=[
['as interpretações formuladas pelos pesquisadores e as mudanças sociais que deram origem a essas leituras.','os documentos preservados nos arquivos e o conjunto dos acontecimentos registrados nessas fontes.','a narrativa que uma sociedade elabora sobre si e as experiências concretas que essa narrativa descreve.','o trabalho de seleção das fontes e o passado tal como ocorreu antes de ser investigado.'],
['Etnocentrismo.','Presentismo historiográfico.','Historicismo.','Determinismo geográfico.'],
['cartas de viajantes da época, manuais escolares atuais e ferramentas usadas pelos trabalhadores.','fotografias da época, testamentos originais e uma síntese historiográfica recente sobre o período.','depoimentos de testemunhas, mapas do período e uma resenha atual sobre a sociedade analisada.','peças de vestuário do período, diários de moradores e um artigo recente de revisão bibliográfica.'],
['os interesses do autor e as estratégias de persuasão usadas no texto.','o sentido das expressões e as intenções políticas de quem escreveu.','o grau de credibilidade das afirmações do narrador sobre seus adversários.','as relações de poder sugeridas pelas omissões e escolhas de vocabulário.'],
['ordena as experiências sociais em intervalos regulares, definidos pela sucessão de anos e décadas.','adota a duração dos governos como unidade comum para medir as mudanças nas diferentes sociedades.','estabelece que mudanças políticas e culturais coincidem quando ocorrem dentro de um mesmo século.','mede a transformação dos costumes pelo número de anos transcorridos entre duas mudanças de governo.'],
['estudar as sociedades europeias a partir das relações comerciais que mantiveram com outras regiões.','comparar os marcos políticos europeus às periodizações elaboradas por pesquisadores africanos.','analisar como os processos coloniais transformaram tanto a Europa quanto as áreas colonizadas.','investigar a trajetória das monarquias europeias com base em fontes produzidas em suas colônias.'],
['as decisões dos governantes explicam as mudanças sociais, cabendo aos demais grupos executar suas ordens.','a participação política de um grupo começa quando seus membros recebem o direito legal de votar.','a autoria de documentos públicos determina quais indivíduos podem ser agentes de mudança histórica.','a ação histórica de uma comunidade exige que seus membros ocupem cargos nas instituições do Estado.'],
['A memória preserva o acontecimento sem seleção, enquanto a História seleciona o que será lembrado.','A memória trata da experiência coletiva e a História se restringe às trajetórias individuais.','A História transforma lembranças em fatos comprovados quando obtém relatos coincidentes.','A memória perde o valor de fonte quando apresenta divergências em relação aos registros escritos.'],
['a preferência pelos relatos tardios em relação às evidências produzidas na época estudada.','a seleção de testemunhos conforme sua adequação a uma tese previamente estabelecida.','a aceitação de um documento de Estado como prova suficiente do fato que ele relata.','a ordenação de episódios conforme sua utilidade para a educação moral do leitor.'],
['interpretar os costumes de uma comunidade segundo os sentidos atribuídos por seus participantes.','investigar as mudanças de hábitos que resultam de contatos prolongados entre grupos culturais.','comparar práticas de diferentes sociedades sem pressupor uma hierarquia de valores entre elas.','reconhecer que o observador mobiliza referências culturais ao estudar outra comunidade.']]
rows[1][1]='Determinismo econômico.'
for i,row in enumerate(rows):
 q=qs[i];assert q['m']==0 and q['b']=='Base'
 for j,old in enumerate(q['o']):
  if j==q['a'] and i!=8:continue
  new='a busca de objetividade por meio do exame crítico de documentos da época.' if j==q['a'] else row.pop(0)
  k=chr(65+j)+') '
  page=sub(page,k+html.escape(old)+'</button>',k+new+'</button>');q['o'][j]=new
 if i==8:
  for key,new in [('q','Na historiografia do século XIX, o ideal de Leopold von Ranke de investigar o passado a partir de suas fontes valorizava:'),('e','A crítica documental examina a origem e a credibilidade das fontes. O ideal de objetividade não garante neutralidade absoluta nem dispensa a interpretação do historiador.')]:
   page=sub(page,html.escape(q[key]),new);q[key]=new
file.write_text(page)
bank.write_text(prefix+'window.BANCO_QUESTOES = '+json.dumps(qs,ensure_ascii=False,separators=(',',':'))+tail[end:])
(r/'README.md').write_text((r/'README.md').read_text().replace('V60','V61',1)+'\nV61 • Trilhas, progresso por arquivo, classificação por códigos sem cadastro e prática antes das alternativas. Rodada recreativa com link estático. Dados de jogos anteriores continuam locais e separados.\n')
