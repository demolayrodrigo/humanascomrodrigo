// Gera as representações publicadas a partir da fonte canônica dados/questoes.json:
//  - simulados/banco_questoes.js (mesmo formato de antes, agora com "id" em todos os itens; ordem e gabaritos preservados)
//  - assets/classificacao.js (classificação pedagógica por ID, usada pela página Praticar)
// Uso (da raiz): node ferramentas/gerar_banco.mjs
import fs from 'node:fs';
const C=JSON.parse(fs.readFileSync('dados/questoes.json','utf8'));
const {disciplinas,bancas,modulos}=C.meta, idx=new Map(modulos.map((m,i)=>[m[0],i]));
const py=o=>JSON.stringify(o).replace(/","/g,'", "').replace(/":"/g,'": "'); // formato do cabeçalho original
const itens=C.itens.slice().sort((a,b)=>a.indice_legado[C.versao_do_banco]-b.indice_legado[C.versao_do_banco]).map(x=>{
  const r={m:idx.get(x.modulo), b:x.procedencia.banca_referencia, q:x.correcao.enunciado, o:x.correcao.opcoes.map(o=>o.texto), a:x.correcao.opcoes.findIndex(o=>o.id===x.correcao.chave), e:x.correcao.explicacao};
  if(x.procedencia.fonte!=null) r.fonte=x.procedencia.fonte; if(x.procedencia.url!=null) r.url=x.procedencia.url; r.id=x.id; return r;});
const txt='// HUMANAS COM RODRIGO — Banco de Questões Objetivas para o Gerador de Simulados \n// Total: '+itens.length+' questões\nwindow.SIMULADOS_DISCIPLINAS = '+py(disciplinas)+';\nwindow.SIMULADOS_BANCAS = '+JSON.stringify(bancas).replace(/","/g,'", "')+';\nwindow.SIMULADOS_MODULOS = '+JSON.stringify(modulos)+';\nwindow.BANCO_QUESTOES = '+JSON.stringify(itens)+';\n';
fs.writeFileSync('simulados/banco_questoes.js',txt);
const cls={}; for(const x of C.itens) if(x.pedagogia.demanda) cls[x.id]=[x.pedagogia.demanda,x.pedagogia.etapa,x.pedagogia.habilidade,x.tema,x.pedagogia.dificuldade_estimada];
fs.writeFileSync('assets/classificacao.js','/* Gerado por ferramentas/gerar_banco.mjs a partir de dados/questoes.json. Não editar à mão.\n   ID: [demanda 1-5, etapa 1-4, habilidade, tema da aula, dificuldade estimada 1-3]. Classificação editorial individual, não validada com alunos. */\nwindow.HCR_CLASSIFICACAO='+JSON.stringify(cls)+';\n');
console.log(`banco_questoes.js: ${itens.length} itens · classificacao.js: ${Object.keys(cls).length} itens`);
