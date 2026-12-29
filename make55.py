import sys,re,shutil,json,html
from pathlib import Path
v=int(sys.argv[1])
source=Path('V52');root=Path('V'+str(v))
shutil.copytree(source,root,dirs_exist_ok=True)
def inject(path,old,new):
 s=path.read_text()
 assert old in s,(path,old)
 path.write_text(s.replace(old,new,1))
a=root/'assets'
sim=root/'simulados/index.html'
games=root/'jogos/index.html'
home=root/'index.html'
for k in range(53,v+1):
 for f in Path('.').glob('hcr'+str(k)+'.*'):shutil.copy(f,a/f.name)
inject(a/'aula.js','function resetScore(btn) {',"""function resetScore(btn) {
      if (!confirm('Iniciar nova tentativa com as alternativas em nova ordem? O placar atual será zerado.')) return;""")
inject(a/'aula.js','updateScore(scope);\n    }','updateScore(scope);\n      HCR.reset();\n    }')
inject(a/'aula.js','updateScore(qbox.closest',"""HCR.record(qbox,li);
      updateScore(qbox.closest""")
inject(a/'aula.js','Placar deste módulo (objetivas): ${correct.length} acertos de ${answered.length} respondidas','Acertos • ${correct.length} de ${answered.length} respondidas')
inject(sim,'<script src="./banco_questoes.js"', '<script src="../assets/hcr53.js"></script>\n  <script src="./banco_questoes.js"')
inject(sim,'state.exam = customPool ? shuffle(pool) : pickExam(pool, qty);','state.exam = (customPool ? shuffle(pool) : pickExam(pool, qty)).map(HCR.exam);')
inject(sim,'const exam = pickExam(pool, qty);','const exam = pickExam(pool, qty).map(HCR.exam);')
paths=json.loads((root/'simulados/banco_questoes.js').read_text().split('window.SIMULADOS_MODULOS = ')[1].split(';\n')[0])
catalog=[]
for f in sorted(root.rglob('*.html')):
 s=f.read_text()
 if 'assets/aula.js' not in s:continue
 code=re.search(r'<title>([A-Z]+\d\d)',s)[1]
 title=html.unescape(re.sub('<[^>]+>','',re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S)[1]))
 path=f.relative_to(root).as_posix()
 catalog.append([code,title,path])
 prefix='../'*path.count('/')
 tags=''.join(f'<script src="{prefix}assets/hcr{i}.js"></script>' for i in range(53,v+1))
 s=s.replace('<body>',f'<body data-code="{code}" data-base="{prefix}">').replace('</body>',tags+'<script>HCR.start()</script></body>')
 s=s.replace('Zerar placar','Nova tentativa')
 if v>=54:s=s.replace('</head>',f'<link rel="stylesheet" href="{prefix}assets/hcr54.css"></head>')
 f.write_text(s)
assert len(catalog)==145
if v>=54:
 catalog.sort(key=lambda row: next(i for i,m in enumerate(paths) if m[0]==row[0]))
 (a/'catalogo.js').write_text('window.aulasPortal='+json.dumps(catalog,ensure_ascii=False)+';')
 for f in root.rglob('*.html'):
  s=f.read_text()
  if 'assets/aula.js' in s:
   base='../'*f.relative_to(root).as_posix().count('/')
   inject(f,'<script src="'+base+'assets/hcr54.js">','<script src="'+base+'assets/catalogo.js"></script><script src="'+base+'assets/hcr54.js">')
 inject(sim,'      // Init\n', '      // Init\n')
 inject(sim,"      renderModOptions('');\n      updatePool();","""      renderModOptions('');
      const selectedCode=new URLSearchParams(location.search).get('aula');
      const mi=MODS.findIndex(m=>m[0]===selectedCode);
      if(mi>=0){
        document.querySelector('[data-mode="modulo"]').click();
        modSel.value=String(mi);modSel.onchange();
        document.querySelector('[data-qty="10"]').click();
      }
      updatePool();""")
 inject(sim,'const q = (filterText || \'\').toLowerCase().trim();',"""const norm=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().trim();
        const q = norm(filterText||'');""")
 inject(sim,'if (q && !hay.includes(q))','if (q && !norm(hay).includes(q))')
 inject(sim,"state.selectedModIdx = firstVal;\n        }","state.selectedModIdx = firstVal;\n        } else state.selectedModIdx=-1;")
 inject(sim,'Pool disponível neste recorte','Neste recorte')
 inject(sim,'</head>','<link rel="stylesheet" href="../assets/hcr54.css"></head>')
 inject(sim,'<div class="availability-bar">','<div id="start54" class="availability-bar">')
 inject(games,'const pool = v40Pool(disc);',"""let pool = v40Pool(disc);
      const code=new URLSearchParams(location.search).get('aula');
      if(code && disc==='all'){
        const local=pool.filter(x=>x.m===code);
        if(local.length>=4)pool=local;
      }""")
 inject(games,'function initDueloGloss() {',"""function initDueloGloss() {
      const code=new URLSearchParams(location.search).get('aula');
      if(code && v40Pool('all').filter(x=>x.m===code).length>=4){
        const sel=document.getElementById('duelo-disc');
        sel.options[0].textContent='Aula '+code;
        if(!sel.querySelector('[value="global"]'))sel.add(new Option('Todas as disciplinas','global'));
      }""")
 inject(games,'let pool = v40Pool(disc);',"let pool = v40Pool(disc==='global'?'all':disc);")
if v>=55:
 for f in [sim,home]:
  base='../' if f==sim else './'
  inject(f,'</head>',f'<link rel="stylesheet" href="{base}assets/hcr55.css"><script src="{base}assets/catalogo.js"></script><script src="{base}assets/hcr55.js"></script></head>')
 inject(home,'<div id="busca52">','<section id="painel55"></section><div id="busca52">')
 inject(sim,"        renderResults();","        Estudo.exam(state,MODS,BANK);\n        renderResults();")
 inject(sim,"      const selectedCode=", "      const selectedCode=")
 inject(sim,"        document.querySelector('[data-qty=\"10\"]').click();\n      }","""        document.querySelector('[data-qty="10"]').click();
      }
      if(new URLSearchParams(location.search).has('erros')){
        const err=Estudo.read().examErrors||[];
        const retry=err.map(id=>BANK[id]).filter(Boolean);
        if(retry.length) startExam(retry.slice(0,45),'Caderno de erros • Simulados');
      }""")
 for f in root.rglob('*.html'):
  if 'assets/aula.js' in f.read_text():
   base='../'*f.relative_to(root).as_posix().count('/')
   inject(f,'</head>',f'<link rel="stylesheet" href="{base}assets/hcr55.css"></head>')
 for f in root.rglob('*.html'):
  s=f.read_text();base='../'*f.relative_to(root).as_posix().count('/') or './'
  s=s.replace('<div class="drawer52">','<div class="drawer52"><a href="'+base+'index.html#estudos">Meus estudos</a>')
  f.write_text(s)
(root/'README.md').write_text((source/'README.md').read_text().replace('V52','V'+str(v))+'\nAtualizações cumulativas até a V'+str(v)+'. V53 embaralha as alternativas. V54 acrescenta atalhos. V55 salva o progresso neste navegador. O ranking compartilhado continua desativado.\n')
