# V63 — mesmo visual nas aulas e em todas as páginas
- Aulas: abertura com foto e abas Teoria / Questões / Glossário. Montado por `assets/common.js` + `assets/visual63.css`; os arquivos das aulas e das questões não foram alterados.
- Infográficos: ficam dentro do tópico da aula que explicam. Não há mais página nem item de menu próprios (o endereço antigo leva ao início). Códigos de aula errados e o endereço antigo saíram das imagens.
- Para incluir um infográfico, em qualquer disciplina: salvar a imagem 1600x900 .jpg em `assets/infograficos/` e acrescentar uma linha na lista `INFOGRAFICOS` de `assets/common.js`, por exemplo `{arquivo:"geo_m01",titulo:"Cartografia",aulas:{GE01:2}}` (código da aula: número do tópico). Meta: um infográfico por aula, com o nome do código (ex.: `GE01.jpg`). O infográfico próprio substitui o coletivo automaticamente.
- Imagem de abertura de cada aula: `assets/img/aulas/CÓDIGO.jpg`, com descrição, crédito e enquadramento na lista `IMAGENS` de `assets/common.js`. Todas são de uso livre (Wikimedia Commons). Para trocar: substituir o arquivo e ajustar o crédito.
- Indicações, Simulados, Jogos e Busca: mesmas letras, botões e cores.
- `assets/visual62.css` permanece por causa do cache dos navegadores.
- Ao publicar outras revisões, partir da versão atual da main e manter: index.html, painel.html, index.html das disciplinas, infograficos/index.html, indicacoes/, assets/common.js, estilo61.css, menu62.*, visual62.css, visual63.css, assets/infograficos/ e assets/img/aulas/.
