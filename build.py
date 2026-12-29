from pathlib import Path
import shutil,json,re,html
src=Path('humanascomrodrigo-main')
dst=Path('V52')
shutil.copytree(src,dst,dirs_exist_ok=True)
for name in ('layout.css','common.js'):shutil.copy(name,dst/'assets'/name)
links=[('Início','index.html'),('História Geral','index.html#sec-hist-geral'),('História do Brasil','index.html#sec-hist-brasil'),('Geografia','geografia/index.html'),('História da Arte','arte/index.html'),('Filosofia','filosofia/index.html'),('Sociologia','sociologia/index.html'),('Redação','redacao/index.html'),('Arena de Jogos','jogos/index.html'),('Simulados','simulados/index.html'),('Indicações','indicacoes/index.html'),('Infográficos','infograficos/index.html')]
def nav(base,path):
 def a(x):
  label,target=x
  extra=' aria-current="page"' if target==path else ''
  if path=='index.html' and '#' in target:
   extra+=' onclick="q52.value=\'\';jumpTo(\''+target.split('#sec-')[1]+'\',this)"'
  return f'<a href="{base}{target}"{extra}>{label}</a>'
 return f'''<nav id="portal52" aria-label="Navegação principal"><div class="bar52"><a class="logo52" href="{base}index.html">HUMANAS COM RODRIGO</a><div class="links52">{''.join(map(a,links[-4:]))}</div><details><summary>☰ Menu</summary><div class="drawer52">{''.join(map(a,links))}</div></details></div></nav>'''
for f in dst.rglob('*.html'):
 path=f.relative_to(dst).as_posix();base='../'*path.count('/') or './'
 s=f.read_text()
 title=re.search('<title>(.*?)</title>',s,re.S)[1]
 s=s.replace('</head>',f'<meta name="description" content="{html.escape(html.unescape(title))}. Estude, pratique e revise com o Professor Rodrigo.">\n<link rel="stylesheet" href="{base}assets/layout.css"><script defer src="{base}assets/common.js"></script>\n</head>',1)
 s,n=re.subn(r'<(header|nav) class="topbar[^"]*">.*?</\1>',lambda m:nav(base,path),s,count=1,flags=re.S);assert n,path
 s=s.replace('humanascomrodrigo.netlify.app','demolayrodrigo.github.io/humanascomrodrigo')
 if 'function pickOpt(li)' in s and 'function openTab(evt, id)' in s and path.count('/')>=2:
  s=re.sub(r'&lt;(/?(?:em|strong|i|b))&gt;',r'<\1>',s)
  js=re.search(r'<script>(.*?)</script>',s,re.S)[1]
  (dst/'assets/aula.js').write_text(js)
  s=s.replace('<script>'+js+'</script>',f'<script src="{base}assets/aula.js"></script>')
  s,n=re.subn(r'<li class="opt-item" data-opt="([A-E])" onclick="pickOpt\(this\)">(.*?)</li>',r'<li class="opt-item" data-opt="\1"><button type="button" onclick="pickOpt(this.parentElement)">\2</button></li>',s,flags=re.S)
  assert n==s.count('class="opt-item"'),path
  s=s.replace('class="score-text"','class="score-text" aria-live="polite"')
 if path=='index.html':
  s=s.replace('950 questões','950 objetivas e 380 discursivas').replace('900 questões','900 objetivas e 360 discursivas').replace('16 Jogos +','21 Jogos +')
  s=re.sub('<p>Passe o cursor sobre cada faixa.*?</p>','<p>Escolha um dos 21 jogos para revisar o conteúdo ou participe da Copa Humanas.</p>',s)
  cards=''.join(f'<a href="./jogos/index.html#{slug}">{name}</a>' for slug,name in [('duelo-gloss','Duelo de Conceitos'),('forca','Forca'),('liga','Liga-Conceitos'),('caca','Caça-Palavras'),('hashtag','Hashtag')])
  s=s.replace('<div class="arena-vertical-accordion">','<div class="more52">'+cards+'</div><div class="arena-vertical-accordion">')
  s=s.replace('type="search"','type="search" aria-label="Buscar módulo, tema ou autor"').replace('<section id="sec-hist-geral"','<div id="search52"><span role="status" id="status52"></span><button onclick="clear52()">Limpar busca e filtros</button></div><section id="sec-hist-geral"')
  s=s[:s.index('    function searchMods')]+Path('busca.js').read_text()+s[s.index('</script>',s.index('    function searchMods')):]
  s=s.replace('    }\n\n    function selectDisc','      searchMods(q52.value);\n    }\n\n    function selectDisc')
  s=s.replace('if (btn) filterDisc(item.id, btn);',"if (btn) { q52.value=''; filterDisc(item.id, btn); }")
  s=s.replace('Passe o mouse ou toque para abrir uma área • Clique novamente para acessar','Escolha uma área para ver os módulos ou use a busca abaixo.')
 if path=='jogos/index.html':
  s=re.sub(r'<script>\s*\(function\(\)\{\s*var btn = document.getElementById\(\'v51MenuBtn\'\);.*?</script>','',s,flags=re.S)
  s=s.replace('Treine História Geral, História do Brasil, Filosofia, Sociologia e História da Arte','Revise as sete disciplinas').replace('dispute o ranking oficial dos Melhores do Mês','acompanhe o placar neste navegador')
  s=s.replace("          markDailyDone('termo');","").replace("          markDailyDone('cruzadas');","")
  s=s.replace('showTermoEndFeedback(saved.won, false);',"if(saved.won) markDailyDone('termo');\n            showTermoEndFeedback(saved.won, false);")
  s=s.replace('function finishTermo(won, fromTimeout) {',"""function finishTermo(won, fromTimeout) {
      if(won && termoMode==='daily') markDailyDone('termo');""")
  s=s.replace('if (correct === total) {',"""if (correct === total) {
        if(total && !cruzFinished && cruzMode==='daily') markDailyDone('cruzadas');""")
  s=s.replace('el.style.gridTemplateColumns = `repeat(${cpSize}, auto)`;','''el.style.setProperty('--n',cpSize);
        el.style.gridTemplateColumns = `repeat(${cpSize},minmax(0,1fr))`;
        el.onpointermove=e=>{
          if(!cpDragging) return;
          const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cp-cell');
          if(!target || !el.contains(target))return;
          cpDragEnd=[+target.dataset.r,+target.dataset.c];
          highlightCacaLine(cpDragStart,cpDragEnd);
        };
        el.onpointercancel=()=>{cpDragging=false;cpFirst=null;clearCacaSelecting()};''')
  s=s.replace("cell.addEventListener('pointerdown', (e) => {","cell.addEventListener('pointerdown', (e) => {\n              if(!e.isPrimary)return;")
  s=s.replace('class="arena-vpanel arena-vpanel--full"','class="arena-vpanel arena-vpanel--full" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}"')
 f.write_text(s)
f=dst/'index.html'
s=f.read_text()
q=re.search('<input class="search-input".*?>',s)[0]
s=s.replace(q,'').replace('<section class="curtain-menu-section',f'<div id="busca52">{q}</div><section class="curtain-menu-section')
s=s.replace(' const words=normalize52(q)'," document.querySelector('.curtain-menu-section').hidden=!!q.trim();\n const words=normalize52(q)")
s=s.replace('use a busca abaixo','use a busca acima')
f.write_text(s)
f=dst/'jogos/index.html';s=f.read_text()
foot=re.search(r'<footer .*?</footer>\s*</main>',s,re.S)[0]
s=s.replace(foot,'').replace('  <script>\n    const ARENA_DATA',foot+'\n  <script>\n    const ARENA_DATA')
assert s.count('</main>')==1
s=s.replace('Modo Treino Livre — clique em Nova Grade para sortear outra','Treino livre').replace('Arraste ou clique na primeira e na última letra de cada palavra.','Arraste ou toque na primeira e na última letra.')
for k,t in [('disc','Disciplina'),('mode','Modo de jogo'),('level','Dificuldade')]:
 s=s.replace(f'<select id="cp-{k}"',f'<select aria-label="{t}" id="cp-{k}"')
s=s.replace('Modo Local (navegador) — pronto para plugar Supabase','Placar local • Somente neste navegador').replace('Ranking Oficial • Melhores do Mês','Placar local • Melhores do Mês')
f.write_text(s)
f=dst/'README.md'
f.write_text('''# Humanas com Rodrigo • V52

Abra index.html na raiz, mantendo as pastas juntas. A versão é estática e pode ser visualizada localmente. No Windows, extraia todo o ZIP primeiro.

São 145 módulos em sete disciplinas, 7.250 questões objetivas e 2.900 discursivas. O gerador usa as mesmas 7.250 objetivas e mais 168. A Arena possui 21 jogos e a Copa Humanas.

O menu usa assets/layout.css e assets/common.js. A correção das atividades usa assets/aula.js. Não remova esses arquivos. O ranking permanece local. Não ative o serviço online antes de revisar as permissões e a privacidade dos dados. A revisão pedagógica das alternativas continua pendente.
''')
f=dst/'GUIA_RANKING_SUPABASE.md'
f.write_text('# Documento histórico • Não ativar nesta versão\n\nO placar da V52 funciona no navegador. Antes de configurar um ranking compartilhado, revise a proteção dos dados dos alunos, separe os registros pessoais do placar público e valide o resultado no servidor. As instruções antigas abaixo ficam arquivadas para referência.\n\n'+f.read_text())
f=dst/'index.html'
s=f.read_text().replace('use a busca acima','use a busca acima')
s=s.replace('const words=normalize52(q).split',"""const words=normalize52(q).split""")
s=s.replace("if (activeIdx === idx) {\n            navigate(item);","if (activeIdx === idx || window.innerWidth <= 900) {\n            navigate(item);")
s=s.replace("if (activeIdx === idx) navigate(item);","if (activeIdx === idx || window.innerWidth <= 900) navigate(item);")
s=s.replace('const target = document.querySelector(item.href);','const target = document.querySelector(item.href);')
f.write_text(s)
