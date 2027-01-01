// Migração de IDs permanentes das questões objetivas (idempotente).
// Uso: node ferramentas/migrar_ids.mjs   (rodar da raiz do repositório)
// Lê simulados/banco_questoes.js e, se existir, dados/mapa_ids.json.
// Regras: (1) ID já existente no item é preservado; (2) um item já mapeado mantém o ID
// pela impressão digital do texto; (3) item novo recebe o próximo número livre do grupo.
// Grupos: MOD-Qnn (50 objetivas da aula, na ordem da página), MOD-Xnn (outras bancas),
// MOD-ATnn (Atualidades). Rodar de novo não renumera nada.
import fs from 'node:fs';
import crypto from 'node:crypto';
const BANCO='simulados/banco_questoes.js', MAPA='dados/mapa_ids.json';
const w={}; new Function('window', fs.readFileSync(BANCO,'utf8'))(w);
const Q=w.BANCO_QUESTOES, M=w.SIMULADOS_MODULOS;
const AULA=['Base','ENEM','UFG / UFU','FUVEST','UNICAMP'];
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const digital=q=>crypto.createHash('sha1').update(M[q.m][0]+'|'+norm(q.q)+'|'+q.o.map(norm).join('|')).digest('hex').slice(0,16);
const anterior=fs.existsSync(MAPA)?JSON.parse(fs.readFileSync(MAPA,'utf8')):{versoes:{},itens:{}};
const porDigital=new Map(Object.entries(anterior.itens||{}).map(([id,x])=>[x.digital,id]));
const usados=new Set(Object.keys(anterior.itens||{}));Q.forEach(q=>q.id&&usados.add(q.id));
const grupo=q=>AULA.includes(q.b)?'Q':q.b==='Atualidades'?'AT':'X';
const proximo=(cod,g)=>{for(let n=1;;n++){const id=`${cod}-${g}${String(n).padStart(2,'0')}`;if(!usados.has(id)){usados.add(id);return id}}};
// 1ª passada: preserva IDs já presentes e os mapeados por impressão digital
const ids=Q.map(q=>q.id||porDigital.get(digital(q))||null);
// 2ª passada: objetivas da aula recebem MOD-Qnn pela posição na bateria (1..50)
const cont={};
Q.forEach((q,i)=>{const cod=M[q.m][0];if(grupo(q)!=='Q')return;const n=(cont[cod]=(cont[cod]||0)+1);
 if(!ids[i]){const id=`${cod}-Q${String(n).padStart(2,'0')}`;if(usados.has(id))ids[i]=proximo(cod,'Q');else{usados.add(id);ids[i]=id}}});
// 3ª passada: demais grupos
Q.forEach((q,i)=>{if(!ids[i])ids[i]=proximo(M[q.m][0],grupo(q))});
if(new Set(ids).size!==ids.length)throw new Error('IDs duplicados');
const versao='v71-'+crypto.createHash('sha1').update(fs.readFileSync(BANCO)).digest('hex').slice(0,7);
const itens={...(anterior.itens||{})};let novos=0;
Q.forEach((q,i)=>{const id=ids[i];if(!itens[id])novos++;itens[id]={digital:digital(q),modulo:M[q.m][0],grupo:grupo(q),banca:q.b,...(itens[id]?.criado?{criado:itens[id].criado}:{criado:new Date().toISOString().slice(0,10)})}});
const versoes={...(anterior.versoes||{})};
if(!Object.values(versoes).some(v=>v.indices.join()===ids.join()))versoes[versao]={data:new Date().toISOString().slice(0,10),total:Q.length,indices:ids};
fs.writeFileSync(MAPA,JSON.stringify({sobre:'Mapa de IDs permanentes das questões objetivas. versoes[v].indices[i] = ID do item no índice i daquela versão do banco. Gerado por ferramentas/migrar_ids.mjs; não editar à mão.',versoes,itens},null,0).replace(/\],"/g,'],\n"').replace(/\},"/g,'},\n"'));
console.log(`Itens: ${Q.length} · IDs novos nesta execução: ${novos} · versões no mapa: ${Object.keys(versoes).length}`);
