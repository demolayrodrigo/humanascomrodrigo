// Cria/atualiza a FONTE CANÔNICA das questões objetivas: dados/questoes.json.
// Uso (da raiz): node ferramentas/gerar_canonico.mjs
// Lê o banco publicado (simulados/banco_questoes.js), o mapa de IDs (dados/mapa_ids.json, de migrar_ids.mjs)
// e as classificações (dados/classificacao/*.json). Se dados/questoes.json já existir, preserva os campos
// editoriais de cada ID (estado, alterações, pendências) e só atualiza o que veio do banco/classificação.
// Valores desconhecidos ficam null ("pendente"). Idempotente.
import fs from 'node:fs';
const w={}; new Function('window', fs.readFileSync('simulados/banco_questoes.js','utf8'))(w);
const Q=w.BANCO_QUESTOES, M=w.SIMULADOS_MODULOS;
const mapa=JSON.parse(fs.readFileSync('dados/mapa_ids.json','utf8'));
const [versao, reg]=Object.entries(mapa.versoes).find(([,v])=>v.indices.length===Q.length&&v.indices.every((id,i)=>!Q[i].id||Q[i].id===id))||[];
if(!versao) throw new Error('Nenhuma versão do mapa corresponde ao banco atual: rode node ferramentas/migrar_ids.mjs');
const cls={}; for(const f of fs.existsSync('dados/classificacao')?fs.readdirSync('dados/classificacao'):[]) if(f.endsWith('.json')) Object.assign(cls, JSON.parse(fs.readFileSync('dados/classificacao/'+f,'utf8')).itens);
const antigo=fs.existsSync('dados/questoes.json')?JSON.parse(fs.readFileSync('dados/questoes.json','utf8')):{itens:[]};
const porId=new Map(antigo.itens.map(x=>[x.id,x]));
const hoje=new Date().toISOString().slice(0,10);
const itens=Q.map((q,i)=>{
  const id=reg.indices[i], c=cls[id]||{}, a=porId.get(id)||{}, mod=M[q.m];
  const opcoes=q.o.map((t,k)=>({id:`${id}-o${k+1}`, texto:t}));
  const ctrl=a.controle||{estado_editorial:'pendente de revisão individual', data:hoje, autor_revisao:null, evidencia:null, alteracoes:[], pendencias:[]};
  return {
    id, versao:a.versao||1, indice_legado:{...(a.indice_legado||{}), [versao]:i},
    modulo:mod[0], disciplina:mod[1], tema:c.tema??null, subtema:null, secao_revisao:c.tema?`#tema${c.tema}`:null,
    pedagogia:{etapa:c.etapa??null, demanda:c.demanda??null, dificuldade_estimada:c.dificuldade_estimada??null, dificuldade_observada:null, habilidade:c.habilidade??null, competencia_enem:null, habilidade_bncc:null, classificacao:c.demanda?'editorial individual 2026-12-31, não validada com alunos':null},
    procedencia:{modalidade:'objetiva', banca_referencia:q.b, origem:q.b==='Atualidades'?'autoral de atualidades':'origem a verificar', ano:null, prova:null, fonte:q.fonte??null, url:q.url??null, datas:null},
    correcao:{enunciado:q.q, opcoes, chave:opcoes[q.a].id, explicacao:q.e, justificativa_por_opcao:null, erro_conceitual:null, rubrica:null},
    controle:ctrl
  };
});
const out={sobre:'Fonte canônica das questões objetivas do Humanas com Rodrigo. As representações publicadas (simulados/banco_questoes.js e assets/classificacao.js) são geradas a partir daqui por ferramentas/gerar_banco.mjs. Campos null = pendente.', versao_do_banco:versao, gerado:hoje,
  meta:{disciplinas:w.SIMULADOS_DISCIPLINAS, bancas:w.SIMULADOS_BANCAS, modulos:M}, itens};
const txt='{"sobre":'+JSON.stringify(out.sobre)+',"versao_do_banco":'+JSON.stringify(versao)+',"gerado":'+JSON.stringify(antigo.gerado||hoje)+',\n"meta":'+JSON.stringify(out.meta)+',\n"itens":[\n'+itens.map(x=>JSON.stringify(x)).join(',\n')+'\n]}\n';
fs.writeFileSync('dados/questoes.json',txt);
console.log(`Canônico: ${itens.length} itens · classificados: ${itens.filter(x=>x.pedagogia.demanda).length} · versão ${versao}`);
