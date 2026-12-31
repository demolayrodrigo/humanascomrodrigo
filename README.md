# Humanas com Rodrigo • V61

Abra index.html na raiz, mantendo as pastas juntas. A versão é estática e pode ser visualizada localmente. No Windows, extraia todo o ZIP primeiro.

São 145 módulos em sete disciplinas, 7.250 questões objetivas e 2.900 discursivas. O gerador usa as mesmas 7.250 objetivas, mais 168 extras e 722 de Atualidades (8.140 no total). A Arena possui 21 jogos e a Copa Humanas.

O menu usa assets/layout.css e assets/common.js. A correção das atividades usa assets/aula.js. Não remova esses arquivos. O ranking permanece local. Não ative o serviço online antes de revisar as permissões e a privacidade dos dados. A revisão pedagógica das alternativas (V71) está aplicada nos 145 módulos, nas aulas e no gerador de simulados.

Atualizações cumulativas até a V55. V53 embaralha as alternativas. V54 acrescenta atalhos. V55 salva o progresso neste navegador. O ranking compartilhado continua desativado.

Versão 60 • Busca em seções · Filtros de jogos · Revisão das dez primeiras questões F03 · Links de revisão · Sugestões locais de estudo

V61 • Trilhas, progresso por arquivo, classificação por códigos sem cadastro e prática antes das alternativas. Rodada recreativa com link estático. Dados de jogos anteriores continuam locais e separados.

V71 • Alternativas revisadas para tirar a pista de tamanho da correta, sem mudar a ordem nem o gabarito (o progresso salvo continua valendo). 303 novas questões de Atualidades com fonte no gerador. Rótulos "(Estilo ...)" retirados dos enunciados quando a banca já aparece na aba. Transferência de progresso aceita o banco inteiro.

V72 (prévia, ramo evolucao-pilotos) • Aulas em quatro etapas (Fundamentos, Consolidação, Aprofundamento, Excelência) nos 7 pilotos G11, B12, A04, F04, S05, GE12 e R03, como uma aba "Etapas" a mais; a aula completa continua igual nas abas Teoria, Questões e Glossário. Página praticar/ com filtros combináveis, diagnóstico opcional e caderno de erros por perfil local. IDs permanentes para as 8.140 objetivas (dados/mapa_ids.json), fonte canônica dados/questoes.json e geradores em ferramentas/:
  node ferramentas/migrar_ids.mjs     (atribui IDs; rodar duas vezes não renumera)
  node ferramentas/gerar_canonico.mjs (atualiza dados/questoes.json a partir do banco e das classificações)
  node ferramentas/gerar_banco.mjs    (gera simulados/banco_questoes.js e assets/classificacao.js a partir da fonte canônica)
Conteúdo das etapas: assets/etapas/CÓDIGO.js; motor: assets/etapas.js; progresso novo: assets/perfil.js (chaves hcr.v72.*), separado do registro v55, que não é alterado.
