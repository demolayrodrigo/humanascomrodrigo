/* Humanas com Rodrigo — GE12 (Transportes, Comércio Internacional e Globalização) em quatro etapas.
   Piloto editorial de 31/12/2026, versão 1. Fio condutor: a cadeia da soja de Mato Grosso à China.
   A teoria completa continua na aula (âncoras #tema1…#tema7). Dados reais só com fonte, data e unidade conferidas. */
(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["GE12"]={
  codigo:"GE12", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar a circulação de mercadorias no Brasil rodoviarista do século XX e na globalização do século XXI, seguindo o caminho da soja de Mato Grosso até os portos e o mercado chinês.",
    conceituar:"Definir com precisão modal, transbordo, intermodalidade, custo por tonelada-quilômetro, balança comercial, termos de troca, DIT, cadeia global de valor, fixos e fluxos.",
    problematizar:"Se uma nova rota barateia o frete e amplia as exportações, quem ganha, quem arca com os custos e em que escala (local, nacional ou global) cada efeito aparece?",
    relacionar:"Ligar a cadeia da soja ao rodoviarismo de JK (B14), ao espaço agrário (GE09), às barreiras ambientais e blocos (GE14, GE16) e à leitura de Milton Santos sobre globalização e conflitos territoriais em S16.",
    resolver:"Ler mapa e gráfico pela fonte, data, unidade e escala antes de concluir, separar o que o dado mostra do que ele não mostra e escolher o conceito que explica o mecanismo descrito no comando."
  },
  etapas:[
  /* ───────────── ETAPA 1 ───────────── */
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue descrever as etapas da cadeia da soja de Mato Grosso a um porto exportador, nomear o modal de cada trecho e explicar por que a troca de modal pode baratear o transporte.",
    blocos:[
      {tipo:"texto", html:`<h3>Uma situação de todo dia</h3>
<p>O óleo de cozinha, a ração que alimenta frangos e porcos e muitos alimentos industrializados têm um ponto de partida comum: um grão de soja colhido em uma lavoura. Uma parte grande da soja brasileira nasce no Centro-Oeste, longe do mar, e é vendida para o outro lado do planeta. Entre a colheitadeira e o navio, o grão viaja centenas ou milhares de quilômetros e muda de veículo mais de uma vez.</p>
<p>Seguir esse caminho é a melhor porta de entrada para este módulo: ele mostra, em um só percurso, transportes, comércio internacional e globalização. As duas perguntas que guiam a aula são simples de enunciar: <strong>por onde a mercadoria passa?</strong> E <strong>o que cada passagem deixa no território?</strong></p>`},
      {tipo:"texto", html:`<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Cadeia produtiva</strong>: a sequência de etapas que leva um produto da produção ao consumo (lavoura, armazenagem, transporte, porto, comprador).</li>
<li><strong>Modal</strong>: o tipo de transporte usado em um trecho: rodoviário, ferroviário, hidroviário (fluvial, cabotagem ou longo curso), dutoviário ou aéreo.</li>
<li><strong>Transbordo</strong>: a passagem da carga de um veículo para outro, por exemplo do caminhão para a barcaça.</li>
<li><strong>Intermodalidade</strong>: o uso articulado de dois ou mais modais no mesmo percurso.</li>
<li><strong>Custo por tonelada-quilômetro (t·km)</strong>: quanto custa levar uma tonelada por um quilômetro; é a medida que permite comparar modais.</li>
<li><strong>Commodity</strong>: mercadoria padronizada, negociada em grandes volumes e com preço definido em mercados internacionais, como soja, minério de ferro e petróleo.</li>
<li><strong>Escala</strong>: em cartografia, a relação entre a medida no mapa e a medida real; em Geografia, também o nível em que um fenômeno é analisado (local, regional, nacional, global).</li>
</ul>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p>Pense na cadeia como uma corrida de revezamento: cada trecho entrega a carga ao seguinte, e um bastão derrubado no transbordo atrasa todo o percurso. A analogia tem limites. No revezamento, todos correm a mesma distância e dividem a mesma medalha; na cadeia, as etapas ficam com fatias muito diferentes do valor, e os custos, como estradas desgastadas ou conflitos por terra, ficam no lugar depois que a carga passa.</p>`},
      {tipo:"visual", id:"GE12-cadeia", titulo:"A cadeia da soja: de Mato Grosso ao navio (esquema sem escala)",
        pergunta:"Em que pontos do esquema a soja muda de modal na rota pelo Arco Norte, e o que essas mudanças indicam?",
        observar:"Acompanhe a legenda: cada tipo de traço corresponde a um modal. Veja onde um traço termina e outro começa. Lembre que o esquema não tem escala: ele mostra a sequência, não as distâncias reais.",
        acao:"Selecione as etapas na ordem (1 a 5), anote os pontos de transbordo e escreva em uma frase o que eles revelam sobre a rota.",
        devolutiva:"Há duas trocas de modal na rota pelo Arco Norte: em Miritituba (PA), a carga passa do caminhão (BR-163) para a barcaça na hidrovia do Tapajós; em Santarém ou Barcarena (PA), passa da barcaça para o navio de longo curso. Isso indica intermodalidade: o caminhão faz o trecho em que a flexibilidade importa, e a hidrovia e o navio fazem os trechos longos com menor custo por t·km. O esquema não permite concluir qual rota é mais curta em quilômetros, porque não tem escala; para isso seria preciso um mapa com escala ou dados de distância.",
        texto_alternativo:`<p>Esquema cartográfico sem escala; posições aproximadas, apenas para indicar a sequência. Rotas traçadas como simulação didática, com base na aula.</p>
<p>Ponto de partida: lavoura de soja em Sorriso (MT), no centro do esquema. Rota pelo Arco Norte: rodovia BR-163 (traço tracejado marrom) para o norte até Miritituba (PA), às margens do rio Tapajós; ali há um terminal de transbordo. Do terminal, a hidrovia do Tapajós (traço azul contínuo e grosso) segue até Santarém (PA), no rio Amazonas, e o rio segue até Barcarena (PA), perto do litoral. Dos portos, uma rota marítima (traço cinza fino com pontos) sai pelo Oceano Atlântico com a indicação "rumo à China, fora do esquema". Paralela à BR-163, entre Sinop (MT) e Miritituba, aparece a Ferrogrão (traço preto pontilhado), marcada como ferrovia planejada, ainda não construída. Rota alternativa: rodovia longa (tracejado marrom) de Sorriso até o porto de Santos (SP), no litoral sudeste, de onde também sai uma rota marítima.</p>
<p>Etapas selecionáveis: 1 lavoura; 2 rodovia BR-163; 3 transbordo em Miritituba e hidrovia do Tapajós; 4 porto (Santarém ou Barcarena); 5 navio e comprador. Cada etapa traz o modal, a escala em que seus efeitos aparecem mais e uma lista de ganhos e custos territoriais, apresentada como síntese qualitativa da aula, não como dado medido.</p>
<p>Gráfico de barras (dado real): destinos das exportações do agronegócio brasileiro em 2025, em US$ bilhões, segundo o Ministério da Agricultura (Agência Gov, 08/01/2026): China, 55,3; União Europeia, 25,2; Estados Unidos, 11,4. Tabela (dados reais): soja em grão exportada em 2025, 108,2 milhões de toneladas e US$ 43,5 bilhões (mesma fonte); a China respondeu por 32,7% do valor exportado pelo agronegócio em 2025 (mesma fonte); portos do Arco Norte embarcaram 39% da soja e do milho exportados entre janeiro e outubro de 2024, 47,7 milhões de toneladas (Antaq, citada pela Revista Cultivar em 27/12/2024). Valor médio derivado: cerca de US$ 402 por tonelada de soja em grão em 2025 (cálculo do site: 43,5 bilhões divididos por 108,2 milhões de toneladas).</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Situação:</strong> um mapa da rota da soja traz a nota “esquema sem escala”. Um estudante conclui: “a rota pelo Arco Norte é mais curta do que a rota por Santos, porque a linha é menor no desenho”.</p>
<p><strong>Passo 1. Leia a legenda e as notas antes do desenho.</strong> “Sem escala” significa que as distâncias desenhadas não são proporcionais às reais.</p>
<p><strong>Passo 2. Separe o que o esquema mostra do que ele não mostra.</strong> Ele mostra a sequência dos trechos e os modais; não mostra quilômetros.</p>
<p><strong>Passo 3. Conclua com o grau de certeza adequado.</strong> A conclusão sobre distância não se sustenta com esse material. O esquema permite afirmar que a rota pelo Arco Norte combina rodovia, hidrovia e navio, enquanto a rota desenhada até Santos depende de um longo trecho rodoviário. Para comparar distâncias, seria preciso um mapa com escala ou uma tabela de quilometragem.</p>`},
      {tipo:"aula", tema:1, texto:"Na aula completa, a seção 1 compara os cinco modais (custo fixo, custo por t·km, capacidade e cargas típicas) e explica conteinerização, intermodalidade e multimodalidade."}
    ],
    atividade:{ tipo:"objetiva", id:"GE12-E1-A1",
      enunciado:`<p>Na rota pelo Arco Norte, a soja sai de Sorriso (MT) de caminhão, passa para barcaças em Miritituba (PA) e desce o rio Tapajós até Santarém (PA). Por que essa troca de modal tende a baratear o transporte de grandes volumes em longa distância?</p>`,
      opcoes:[
        {id:"a", html:"Porque a barcaça é mais veloz que o caminhão, o que encurta o tempo total da viagem até o porto e reduz o frete.", correta:false, devolutiva:"Atraente porque “mais rápido” costuma parecer “mais barato”. Mas o hidroviário é mais lento que o rodoviário; sua vantagem está no custo, não na velocidade."},
        {id:"b", html:"Porque a barcaça leva muita carga de uma vez, com custo operacional por tonelada-quilômetro menor que o do caminhão.", correta:true, devolutiva:"Correta. Capacidade alta e baixo custo operacional por t·km fazem do hidroviário o modal adequado para grãos em longas distâncias, desde que haja rio navegável e terminais."},
        {id:"c", html:"Porque o transbordo dispensa armazéns, balanças e equipamentos de carga, o que elimina custos fixos no terminal fluvial.", correta:false, devolutiva:"O transbordo exige justamente essa estrutura e tem custo próprio. A troca compensa apesar dele, porque o trecho seguinte é muito mais barato por tonelada."},
        {id:"d", html:"Porque o rio permite entrega porta a porta, como a rodovia, mas com menos paradas e sem pedágios no percurso.", correta:false, devolutiva:"Confunde as vantagens dos modais: entrega porta a porta é a marca do rodoviário. A hidrovia tem rota fixa e depende de terminais nas margens."}
      ],
      explicacao:`<p>O conceito decisivo é o <strong>custo por tonelada-quilômetro</strong>. Para comparar modais em qualquer questão, cruze três informações: tipo de carga (volume, valor, perecibilidade), distância e infraestrutura disponível. Grãos e minérios em longa distância favorecem ferrovia e hidrovia; cargas urgentes e de alto valor favorecem o aéreo; distribuição fracionada e trechos curtos favorecem o rodoviário.</p>` },
    proximo:{ texto:"Na Etapa 2, você vai entender por que o Brasil depende tanto das rodovias, o que é o “Custo Brasil” e como a soja entra no debate sobre balança comercial, termos de troca e divisão internacional do trabalho.", etapa:2 }
  },

  /* ───────────── ETAPA 2 ───────────── */
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue explicar as causas históricas do rodoviarismo, relacionar o Arco Norte ao “Custo Brasil” e distinguir balança comercial, termos de troca e posição na divisão internacional do trabalho em um caso.",
    blocos:[
      {tipo:"texto", html:`<h3>O núcleo em um quadro</h3>
<table>
<thead><tr><th>Tema</th><th>Pergunta que responde</th><th>Formulação essencial</th></tr></thead>
<tbody>
<tr><td>Rodoviarismo</td><td>Por que a carga brasileira roda tanto de caminhão?</td><td>Escolha político-econômica do século XX, decisiva no Plano de Metas de JK (1956–1961), aprofundada pelo regime militar; não é destino imposto pela natureza.</td></tr>
<tr><td>“Custo Brasil”</td><td>Por que exportar sai caro?</td><td>Gargalos de logística, portos, tributos e insegurança jurídica que encarecem a produção nacional.</td></tr>
<tr><td>Arco Norte</td><td>Como reduzir o trecho rodoviário dos grãos?</td><td>Corredor intermodal (BR-163, ferrovias, hidrovias Madeira e Tapajós) até portos como Itaqui (MA), Barcarena e Santarém (PA) e Itacoatiara (AM).</td></tr>
<tr><td>Balança comercial</td><td>O país vende mais do que compra?</td><td>Exportações menos importações, em valor: superávit ou déficit.</td></tr>
<tr><td>Termos de troca</td><td>Quanto o país precisa vender para comprar o mesmo?</td><td>Relação entre preços médios de exportações e de importações (Prebisch, CEPAL).</td></tr>
<tr><td>Nova DIT e cadeias globais de valor</td><td>Onde fica o valor de um produto?</td><td>Etapas espalhadas por vários países; P&amp;D, marca e serviços concentram mais valor do que a produção básica e a montagem (curva sorriso).</td></tr>
</tbody></table>`},
      {tipo:"texto", html:`<h3>Causas e consequências na cadeia da soja</h3>
<p><strong>Causa histórica:</strong> a malha ferroviária do café foi construída do interior para os portos, com bitolas diferentes, e o Estado passou a priorizar rodovias e a indústria automobilística a partir dos anos 1950. <strong>Consequência:</strong> quando a fronteira agrícola avançou para o Centro-Oeste, a produção encontrou sobretudo estradas, e o grão passou a percorrer longos trechos rodoviários até Santos e Paranaguá.</p>
<p><strong>Resposta recente:</strong> o Arco Norte encurta o trecho de caminhão e usa a hidrovia, de menor custo por t·km. <strong>Novo problema:</strong> as obras e os terminais chegam a áreas de floresta, unidades de conservação e terras indígenas, e o ganho logístico passa a disputar espaço com outros usos do território.</p>
<p><strong>Do porto ao mundo:</strong> a soja em grão é uma commodity de preço internacional. Exportá-la gera divisas e pode produzir superávit, mas o esmagamento que transforma o grão em farelo e óleo ocorre onde ele é processado. Por isso, a pauta concentrada em produtos básicos é lida, na aula, como sinal de <strong>reprimarização</strong>, e a dependência de preços voláteis remete à tese da <strong>deterioração dos termos de troca</strong>.</p>`},
      {tipo:"texto", html:`<h3>Conceitos próximos que não são sinônimos</h3>
<table>
<thead><tr><th>Par</th><th>Diferença</th></tr></thead>
<tbody>
<tr><td>Intermodalidade × multimodalidade</td><td>Ambas combinam modais; na multimodalidade, um único operador (OTM) responde pelo percurso inteiro com um só documento.</td></tr>
<tr><td>Balança comercial × termos de troca</td><td>A balança mede o saldo em valor; os termos de troca medem preços relativos. Um país pode ter superávit e, ao mesmo tempo, termos de troca em piora.</td></tr>
<tr><td>Fixos × fluxos (Milton Santos)</td><td>Fixos são o porto, a rodovia, o silo; fluxos são a soja, o frete, o dinheiro e a informação que circulam entre eles.</td></tr>
</tbody></table>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>“Arco Norte” não é sinônimo de “Região Norte”: o porto de Itaqui fica no Maranhão, no Nordeste. E “hidrovia é sempre mais barata” só vale com rio navegável, calado adequado e terminais; sem essas condições, o custo e o risco sobem. Desconfie de alternativas que transformam uma tendência em regra absoluta.</p>`},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Item (formato do banco):</strong> “A crescente migração das exportações mato-grossenses de soja dos portos do Sudeste para o Arco Norte explica-se pela combinação de…”</p>
<p><strong>1. Ache o verbo e o objeto.</strong> “Explica-se pela combinação de” pede <em>causas</em>, e mais de uma.</p>
<p><strong>2. Liste as causas que a aula sustenta.</strong> Menor trecho rodoviário; uso da hidrovia, de baixo custo por t·km; menor distância marítima dos portos amazônicos até a Europa e a Ásia.</p>
<p><strong>3. Elimine pelas pegadinhas típicas.</strong> Alternativas que atribuem a mudança à maior velocidade das barcaças, ao fim das rodovias ou a portos do Norte “sem custos” trocam vantagem de custo por vantagem de tempo ou usam absolutos.</p>
<p><strong>4. Confira a escala.</strong> A pergunta é sobre a rota de exportação (escala nacional e global), não sobre a distribuição urbana.</p>
<p>Pratique o mesmo raciocínio em GE12-Q31 e GE12-Q17 no banco de questões.</p>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Segundo a Secex/MDIC, divulgado pela Agência Gov em 06/01/2026, o Brasil exportou o recorde de US$ 348,7 bilhões em 2025. As vendas para a China cresceram 6%, para cerca de US$ 100 bilhões, enquanto as exportações para os Estados Unidos caíram 6,6%, após tarifas impostas a parte dos produtos brasileiros. Concentração em um comprador e protecionismo aparecem no mesmo dado.</p>`},
      {tipo:"aula", tema:2, texto:"Na aula completa, a seção 2 traz a matriz de transportes brasileira, a linha do tempo de 1854 a 2025 e os corredores do Arco Norte."},
      {tipo:"aula", tema:4, texto:"Na aula completa, a seção 4 explica DIT clássica, Nova DIT, cadeias globais de valor, curva sorriso e reprimarização."},
      {tipo:"conexao", codigo:"B14", texto:"Que projeto de desenvolvimento levou o governo JK a apostar em rodovias, montadoras e Brasília, e que herança isso deixou para a logística atual?"},
      {tipo:"conexao", codigo:"GE09", texto:"Como a expansão da fronteira agrícola no Cerrado mudou o lugar onde a soja é produzida e, com isso, os caminhos até o porto?"}
    ],
    atividade:{ tipo:"objetiva", id:"GE12-E2-A1",
      enunciado:`<p>Situação hipotética (simulação didática, não são dados reais): entre dois anos, o preço médio da tonelada de soja exportada por um país cai 10%, enquanto o preço médio das máquinas agrícolas que ele importa permanece estável. Segundo o conceito de termos de troca, nessa situação</p>`,
      opcoes:[
        {id:"a", html:"os termos de troca se deterioram, pois o país precisa vender mais soja para importar a mesma quantidade de máquinas.", correta:true, devolutiva:"Correta. Termos de troca são preços relativos: se o preço do que se exporta cai e o do que se importa fica igual, cada tonelada vendida compra menos máquinas."},
        {id:"b", html:"a balança comercial passa a ser deficitária, pois a queda do preço da soja reduz o valor total das exportações.", correta:false, devolutiva:"Confunde termos de troca com saldo. O saldo depende também dos volumes: se o país vender mais toneladas, pode manter o superávit mesmo com preço menor."},
        {id:"c", html:"os termos de troca melhoram, pois a soja mais barata fica mais competitiva e conquista novos compradores no exterior.", correta:false, devolutiva:"Mistura competitividade com termos de troca. Vender mais por um preço menor pode até ampliar mercados, mas a relação entre preços exportados e importados piorou."},
        {id:"d", html:"nada se altera, pois os termos de troca medem as toneladas embarcadas, e não os preços das mercadorias negociadas.", correta:false, devolutiva:"Definição errada: os termos de troca são justamente uma relação entre índices de preços, não entre volumes físicos."}
      ],
      explicacao:`<p>Diante de um item sobre comércio exterior, pergunte primeiro <strong>o que está sendo medido</strong>: valor (balança comercial), preço relativo (termos de troca) ou volume (toneladas). Muitas alternativas erradas trocam uma medida pela outra. Depois, relacione o resultado à posição do país na DIT: exportar sobretudo produtos básicos expõe o país à volatilidade de preços que Prebisch associou à periferia.</p>` },
    proximo:{ texto:"Na Etapa 3, você vai ler um gráfico real pela fonte, data e unidade, comparar duas interpretações da cadeia da soja e conectá-las à leitura de Milton Santos em S16.", etapa:3 }
  },

  /* ───────────── ETAPA 3 ───────────── */
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue ler um gráfico e uma tabela de comércio exterior indicando fonte, data, unidade e limite, e comparar duas interpretações da cadeia da soja apontando evidências para cada uma.",
    blocos:[
      {tipo:"texto", html:`<h3>Fontes identificadas: o mesmo fato, dois números</h3>
<p>Em janeiro de 2026, duas fontes publicaram o volume de soja exportado pelo Brasil em 2025. O Ministério da Agricultura informou <strong>108,2 milhões de toneladas</strong> de soja em grão (Agência Gov, 08/01/2026). A agência marítima Cargonave, citada pela Forbes em 06/01/2026, registrou embarques de <strong>108,68 milhões de toneladas</strong>. As duas apontam recorde; a pequena diferença vem de levantamentos distintos (registro oficial de exportação e acompanhamento de embarques nos portos).</p>
<p>A lição para a prova: um número só é evidência quando você sabe <strong>quem mediu, o quê, quando e em que unidade</strong>. Em um gráfico, procure título, fonte, ano, unidade (toneladas ou dólares?) e o que exatamente está sendo contado (soja ou todo o agronegócio? exportações ou importações?).</p>`},
      {tipo:"texto", html:`<h3>Palavras com história</h3>
<p><strong>Commodity</strong> vem do inglês, que a tomou do francês <em>commodité</em>, por sua vez do latim <em>commoditas</em> (“conveniência, vantagem”). Hoje designa mercadoria padronizada, cujo preço se forma em mercados internacionais, e não pela marca de quem a produz. <strong>Transbordo</strong> é formado de <em>trans-</em> (“através, de um lado a outro”) e <em>bordo</em> (o costado da embarcação): passar a carga de um bordo a outro.</p>`},
      {tipo:"visual", id:"GE12-cadeia", titulo:"A cadeia da soja: gráfico e tabela com dados reais",
        pergunta:"Que evidência do gráfico e da tabela sustenta a ideia de concentração das exportações em um comprador, e qual é o limite dessa evidência quando o assunto é a soja?",
        observar:"Leia o título do gráfico, a unidade (US$ bilhões), o ano e a fonte. Na tabela, veja de que produto e de que período cada linha fala. Compare a etapa 5 (navio e comprador) com as demais.",
        acao:"Escreva uma evidência (com número e unidade) e um limite (o que o dado não permite afirmar).",
        devolutiva:"Evidência: em 2025, a China absorveu US$ 55,3 bilhões das exportações do agronegócio brasileiro, 32,7% do total do setor e mais que o dobro da União Europeia (US$ 25,2 bilhões), segundo o Ministério da Agricultura. Limites: o gráfico trata de todo o agronegócio, em valor, e não da soja em toneladas por destino; reflete preços de um único ano; e a participação do Arco Norte (39%) é de soja e milho somados, entre janeiro e outubro de 2024, outro período e outra fonte. Juntar esses números exige cuidado; afirmar quanto da soja foi para a China pediria a série específica do produto por destino.",
        texto_alternativo:`<p>Gráfico de barras horizontais, dado real, barras começando em zero: destinos das exportações do agronegócio brasileiro em 2025, em US$ bilhões, segundo o Ministério da Agricultura (Agência Gov, 08/01/2026). China: 55,3. União Europeia: 25,2. Estados Unidos: 11,4.</p>
<p>Tabela, dados reais: soja em grão exportada em 2025, 108,2 milhões de toneladas e US$ 43,5 bilhões (Ministério da Agricultura, Agência Gov, 08/01/2026); participação da China no valor exportado pelo agronegócio em 2025, 32,7% (mesma fonte); portos do Arco Norte, participação de 39% nas exportações de soja e milho somados entre janeiro e outubro de 2024, 47,7 milhões de toneladas (Antaq, citada pela Revista Cultivar em 27/12/2024). Valor médio derivado pelo site: cerca de US$ 402 por tonelada de soja em grão em 2025.</p>
<p>Esquema sem escala da cadeia (lavoura em Sorriso, MT; BR-163; transbordo em Miritituba, PA; hidrovia do Tapajós; portos de Santarém e Barcarena, PA; rota marítima rumo à China; rota alternativa rodoviária até Santos, SP; Ferrogrão planejada entre Sinop, MT, e Miritituba). Para cada etapa, uma síntese qualitativa de ganhos e custos territoriais, que não é dado medido.</p>`},
      {tipo:"texto", html:`<h3>Duas interpretações da mesma cadeia</h3>
<table>
<thead><tr><th></th><th>Leitura da competitividade logística</th><th>Leitura crítica do território</th></tr></thead>
<tbody>
<tr><td>Ideia central</td><td>Reduzir o “Custo Brasil” com intermodalidade torna a produção nacional mais competitiva e amplia divisas.</td><td>As redes são seletivas: o território é reorganizado para fluxos comandados de fora (verticalidades), e os custos ficam nos lugares atravessados.</td></tr>
<tr><td>Evidências que mobiliza</td><td>Menor custo por t·km e menor emissão relativa da hidrovia; exportações recordes de soja em 2025; participação crescente do Arco Norte.</td><td>Conflitos em torno da Ferrogrão e do Parque Nacional do Jamanxim; concentração em produtos básicos e em um comprador; pressão sobre o Cerrado e povos tradicionais.</td></tr>
<tr><td>Conceitos de apoio</td><td>Custo Brasil, intermodalidade, vantagens logísticas.</td><td>Fixos e fluxos, espaços luminosos e opacos, verticalidades e horizontalidades (Milton Santos); zona de sacrifício e justiça ambiental (S16).</td></tr>
<tr><td>Ponto cego possível</td><td>Tratar ganhos nacionais como se fossem distribuídos igualmente pelos lugares.</td><td>Ignorar que a redução de frete e de emissões também é um ganho real e que alternativas têm custos.</td></tr>
</tbody></table>
<p>As duas leituras não precisam se excluir: uma boa resposta mostra em que escala cada uma acerta. O ganho de competitividade aparece com mais clareza na escala nacional e global; vários custos aparecem na escala local.</p>`},
      {tipo:"olhar", rotulo:"Conectando Humanas", html:`<p>Em S16, Milton Santos usa justamente o exemplo de um polo exportador de soja no Cerrado conectado a bolsas distantes para explicar as verticalidades. A pergunta comum aos dois módulos: quando uma rota global atravessa um lugar, o que circula por ali e o que permanece com quem vive ali?</p>`},
      {tipo:"conexao", codigo:"S16", tema:2, texto:"Fábula, perversidade e possibilidade: em qual das três faces da globalização você enquadraria o Arco Norte, e com que evidência?"},
      {tipo:"conexao", codigo:"S16", tema:4, texto:"Quem arca com os riscos ambientais de uma nova rota de exportação? O conceito de zona de sacrifício ajuda a responder?"},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 20/02/2026, segundo o Brasil de Fato, a Suprema Corte dos Estados Unidos decidiu, por 6 votos a 3, que a lei de poderes econômicos de emergência (IEEPA) não autoriza o presidente a impor tarifas, derrubando sobretaxas aplicadas desde 2025, inclusive ao Brasil; as tarifas sobre aço e alumínio foram mantidas. Protecionismo e livre-cambismo também se decidem nos tribunais.</p>`},
      {tipo:"aula", tema:3, texto:"Na aula completa, a seção 3 detalha OMC, protecionismo, barreiras não tarifárias (CBAM e EUDR), guerras comerciais e estágios de integração dos blocos."},
      {tipo:"aula", tema:5, texto:"Na aula completa, a seção 5 apresenta Milton Santos (meio técnico-científico-informacional, fixos e fluxos, espaços luminosos e opacos) e a compressão espaço-tempo de David Harvey."}
    ],
    atividade:{ tipo:"objetiva", id:"GE12-E3-A1",
      enunciado:`<p>Um colega lê o gráfico do recurso visual (Ministério da Agricultura, dados de 2025) e afirma: “A China comprou 32,7% da soja brasileira em 2025”. Qual é o problema dessa leitura?</p>`,
      opcoes:[
        {id:"a", html:"O percentual se refere ao valor de todas as exportações do agronegócio por destino, e não à quantidade de soja vendida à China.", correta:true, devolutiva:"Correta. O dado mede valor (US$) e abrange todo o agronegócio. A afirmação troca o produto (soja) e a medida (quantidade) ao mesmo tempo."},
        {id:"b", html:"O percentual está expresso em toneladas, e a frase do colega só seria válida se o dado estivesse em dólares.", correta:false, devolutiva:"Inverte a unidade: o gráfico está em US$ bilhões. Ler a unidade é o primeiro passo, e aqui ele foi pulado."},
        {id:"c", html:"O gráfico mostra dados de 2024, e a frase fala de 2025, de modo que o ano do dado e o da afirmação não coincidem.", correta:false, devolutiva:"O ano do gráfico é 2025. O dado de 2024 na tabela é outro (participação do Arco Norte, soja e milho, janeiro a outubro)."},
        {id:"d", html:"O percentual mede as importações que o Brasil fez da China, e não as exportações brasileiras para aquele país.", correta:false, devolutiva:"Confunde o sentido do fluxo. O título fala em destinos das exportações do agronegócio brasileiro."}
      ],
      explicacao:`<p>Antes de concluir a partir de um gráfico, faça quatro perguntas: <strong>o que é contado</strong> (qual produto ou setor), <strong>em que unidade</strong> (valor ou volume), <strong>quando</strong> (ano ou período) e <strong>segundo quem</strong> (fonte). Alternativas erradas costumam trocar uma dessas quatro coisas. Quando a afirmação vai além do que o dado mede, a resposta correta aponta o limite, não o número.</p>` },
    proximo:{ texto:"Na Etapa 4, você vai enfrentar um material inédito sobre novas rotas de exportação e escrever uma análise com argumento, contra-argumento e escalas.", etapa:4 }
  },

  /* ───────────── ETAPA 4 ───────────── */
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue avaliar um projeto de infraestrutura de exportação comparando ganhos e custos territoriais em pelo menos duas escalas, com conceitos de GE12 e S16, argumento, contra-argumento e indicação das evidências que faltam.",
    blocos:[
      {tipo:"texto", html:`<h3>Leitura orientada: como analisar uma obra de logística</h3>
<ol>
<li><strong>Identifique a cadeia.</strong> Que mercadoria, de onde para onde, por quais modais?</li>
<li><strong>Separe as escalas.</strong> Local (municípios, comunidades, áreas protegidas atravessadas), regional e nacional (custo de frete, emprego, arrecadação, balança comercial), global (compradores, preços, barreiras ambientais).</li>
<li><strong>Liste ganhos e custos em cada escala</strong>, distinguindo o que é dado medido, o que é projeção e o que é argumento.</li>
<li><strong>Pergunte quem decide e quem arca.</strong> É aqui que entram as verticalidades e horizontalidades de Milton Santos e a discussão de justiça ambiental de S16.</li>
<li><strong>Feche com o que falta saber.</strong> Uma conclusão forte diz quais evidências poderiam mudá-la.</li>
</ol>`},
      {tipo:"texto", html:`<h3>Estudo de caso: a Ferrogrão</h3>
<p>A Ferrogrão (EF-170) é uma ferrovia planejada entre Sinop (MT) e Itaituba (PA), onde fica o distrito portuário de Miritituba, às margens do Tapajós, paralela à BR-163. <strong>Argumento a favor:</strong> trocar parte do trecho rodoviário por trem reduziria o custo por t·km, o número de caminhões e as emissões no escoamento de grãos pelo Arco Norte. <strong>Contra-argumento:</strong> o traçado exigiu reduzir a área do Parque Nacional do Jamanxim, e críticos apontam riscos de desmatamento indireto, valorização especulativa de terras e impactos sobre povos indígenas da bacia do Tapajós. <strong>Réplica possível:</strong> a rodovia já existe e já produz impactos; a ferrovia poderia reduzir parte deles se acompanhada de controle fundiário e ambiental. <strong>Tréplica:</strong> a experiência de grandes obras amazônicas mostra que infraestrutura costuma atrair ocupação, e o controle depende de fiscalização que a obra não garante sozinha.</p>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 21/05/2026, a Agência Brasil noticiou que o Supremo Tribunal Federal validou, por 9 votos a 1, a lei que reduziu a área do Parque Nacional do Jamanxim, no Pará, para permitir a passagem da Ferrogrão. A decisão resolve a questão jurídica da lei, mas não encerra o debate sobre ganhos e custos territoriais do projeto.</p>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Em temas sobre meio ambiente, desigualdade ou desenvolvimento, a cadeia da soja é repertório produtivo quando sustenta a tese: “a globalização integra o território de forma seletiva”. Cite Milton Santos (<em>Por uma outra globalização</em>, 2000) e as faces da fábula e da perversidade, explique com o caso do Arco Norte e ligue ao argumento. Citar o autor sem o caso é decoração.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Em itens sobre infraestrutura, o comando costuma pedir que você <em>avalie</em> ou <em>relacione</em>, não que escolha um lado. Alternativas que só exaltam o ganho econômico ou só condenam a obra tendem a ser incompletas; procure a que articula as duas dimensões e indica a escala.</p>`},
      {tipo:"aula", tema:7, texto:"Na aula completa, a seção 7 reúne o dossiê de fontes, as perguntas para refletir em sala (rodoviarismo, barreiras ambientais da União Europeia, reprimarização e as três faces da globalização) e as referências."},
      {tipo:"conexao", codigo:"GE16", texto:"Barreiras ambientais como a lei antidesmatamento da União Europeia protegem o clima, protegem mercados ou fazem as duas coisas?"},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"SANTOS, Milton. Por uma outra globalização: do pensamento único à consciência universal. Rio de Janeiro: Record, 2000.", comentario:"As três faces da globalização e a crítica às redes seletivas; base para a leitura crítica do território."},
        {ref:"SANTOS, Milton. A natureza do espaço: técnica e tempo, razão e emoção. 4. ed. São Paulo: Edusp, 2006.", comentario:"Fixos e fluxos, verticalidades e horizontalidades, em formulação mais teórica."},
        {ref:"HARVEY, David. Condição pós-moderna. São Paulo: Loyola, 1992.", comentario:"A compressão espaço-tempo produzida por transportes e comunicações."},
        {ref:"CNT — Confederação Nacional do Transporte. Anuário CNT do Transporte: estatísticas consolidadas. Brasília: CNT, 2024.", comentario:"Referência listada na aula para dados da matriz de transportes; consulte a edição mais recente e cite ano e tabela."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"GE12-E4-A1",
      enunciado:`<p>Com base no material, avalie se a Ferrogrão e o Corredor Bioceânico podem ser analisados apenas como soluções para o “Custo Brasil”. Compare ganhos e custos territoriais em pelo menos duas escalas, mobilize ao menos um conceito de Milton Santos trabalhado em GE12 e S16 e indique que evidência adicional seria necessária para fortalecer sua conclusão.</p>`,
      material:`<p><strong>Documento 1</strong> (paráfrase de reportagem da Agência Brasil, 21/05/2026). Em maio de 2026, o Supremo Tribunal Federal validou, por 9 votos a 1, a lei que reduziu a área do Parque Nacional do Jamanxim, no Pará, para permitir a passagem da Ferrogrão, ferrovia planejada entre Sinop (MT) e Itaituba (PA). O projeto é defendido pelo agronegócio e enfrenta críticas ambientais.</p>
<p><strong>Documento 2</strong> (paráfrase de reportagem do portal Uai, do Estado de Minas, 16/09/2026). Em julho de 2026, foram unidas as duas margens da ponte de 1.294 metros sobre o rio Paraguai, entre Porto Murtinho (MS) e Carmelo Peralta (Paraguai), marco do Corredor Bioceânico, rota rodoviária entre Brasil, Paraguai, Argentina e Chile. Em setembro, os acessos e o centro aduaneiro ainda não estavam prontos, e a burocracia de fronteira era apontada como o principal gargalo.</p>
<p><strong>Documento 3</strong> (dados do Ministério da Agricultura, Agência Gov, 08/01/2026). Em 2025, o Brasil exportou 108,2 milhões de toneladas de soja em grão, no valor de US$ 43,5 bilhões. A China foi o principal destino do agronegócio brasileiro, com US$ 55,3 bilhões, 32,7% do valor exportado pelo setor.</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — ausência ou erro central: usa “Custo Brasil”, intermodalidade ou conceitos de Milton Santos de forma equivocada ou apenas os nomeia.","1 — resposta parcial: emprega os conceitos corretamente, mas sem explicá-los no caso.","2 — domínio fundamentado: define e aplica ao caso ao menos um conceito logístico e um de Milton Santos (fixos e fluxos, verticalidades, espaços luminosos e opacos ou faces da globalização)."]},
        {nome:"Uso do material e das escalas", niveis:["0 — ausência ou erro central: ignora os documentos ou acrescenta fatos como se estivessem neles.","1 — resposta parcial: usa os documentos, mas trata ganhos e custos em uma única escala.","2 — domínio fundamentado: usa dados dos três documentos com fonte e data e compara efeitos em pelo menos duas escalas (por exemplo, local e nacional ou global)."]},
        {nome:"Relação entre evidência e conclusão", niveis:["0 — ausência ou erro central: a conclusão não decorre dos dados ou é afirmada sem justificativa.","1 — resposta parcial: há relação entre dados e conclusão, mas com saltos ou generalizações.","2 — domínio fundamentado: cada afirmação importante se apoia em um dado do material ou em um conceito, com o grau de certeza adequado."]},
        {nome:"Contra-argumento e limites", niveis:["0 — ausência ou erro central: não considera outra leitura nem limites.","1 — resposta parcial: menciona um contra-argumento ou um limite, sem desenvolvê-lo.","2 — domínio fundamentado: apresenta e responde a um contra-argumento plausível e indica evidências que faltam (por exemplo, estudos de impacto, custo de frete por rota, efeitos sobre comunidades)."]}
      ],
      resposta_orientadora:`<p>Uma resposta bem construída reconhece que as duas obras respondem a gargalos reais do “Custo Brasil”: a Ferrogrão substituiria parte do trecho rodoviário da BR-163 por um modal de menor custo por t·km, e o Corredor Bioceânico busca uma saída terrestre para o Pacífico. Na escala nacional e global, os dados do Documento 3 mostram o peso da soja e da China nas exportações, o que explica o interesse em reduzir custos de escoamento.</p>
<p>Em seguida, a resposta mostra que a análise só pelo custo é insuficiente. Na escala local, o Documento 1 indica que a ferrovia exigiu reduzir uma unidade de conservação, o que levanta questões de desmatamento e de impacto sobre povos da região; o Documento 2 mostra que uma obra física não basta, porque acessos, aduana e burocracia também fazem parte da infraestrutura. Com Milton Santos, é possível ler as obras como fixos que servem a fluxos comandados de fora (verticalidades), criando espaços luminosos ligados ao mercado global ao lado de áreas que arcam com custos sem partilhar os ganhos.</p>
<p>Uma conclusão sustentada pode defender que as obras são legítimas desde que acompanhadas de controle ambiental e fundiário, ou que seus custos locais superam ganhos concentrados, desde que indique o que falta saber: estudos de impacto, comparação de frete entre rotas, efeitos sobre emprego e terra nas cidades atravessadas.</p>`,
      caminhos:[
        "Defender que as obras são necessárias para reduzir o “Custo Brasil”, mas condicionar seu mérito a medidas de controle ambiental e fundiário, apontando os dados que comprovariam essa condição.",
        "Sustentar que a lógica das verticalidades concentra ganhos em poucos agentes e transfere custos aos lugares atravessados, reconhecendo a redução de frete e de emissões como ganho real a ser comparado.",
        "Comparar as duas obras: a Ferrogrão evidencia o conflito ambiental; o Corredor Bioceânico evidencia que infraestrutura também é aduana, acesso e coordenação entre Estados."
      ],
      erros_comuns:[
        "Analisar apenas o ganho econômico ou apenas o impacto ambiental, sem comparar escalas.",
        "Afirmar que a soja exportada para a China corresponde a 32,7% do total, confundindo o dado do agronegócio em valor com a soja em volume.",
        "Citar Milton Santos sem aplicar o conceito ao caso.",
        "Tratar projeção ou opinião como dado medido.",
        "Apresentar a decisão do STF como prova de que não há impactos, quando ela resolve a questão jurídica da lei."
      ],
      bibliografia:[
        {ref:"SANTOS, Milton. Por uma outra globalização. Rio de Janeiro: Record, 2000.", comentario:"Para fundamentar a leitura seletiva das redes e as três faces da globalização."},
        {ref:"SANTOS, Milton. A natureza do espaço. 4. ed. São Paulo: Edusp, 2006.", comentario:"Para precisar fixos e fluxos, verticalidades e horizontalidades."},
        {ref:"Aula S16 do site, seções 2 e 4.", comentario:"Território usado, zona de sacrifício e justiça ambiental, aplicados a conflitos no Cerrado e na Amazônia."}
      ]
    },
    proximo:{ texto:"Pratique no banco com GE12-Q31 (rotas da soja), GE12-Q33 (Ferrogrão), GE12-Q26 (barreiras ambientais), GE12-Q32 (comércio Brasil–China) e as atualidades GE12-AT02 e GE12-AT03. Depois, siga para S16 para aprofundar globalização e crise ambiental." }
  }
  ],
  destino_secoes:{
    "1":"Etapa 1: vocabulário (modal, transbordo, intermodalidade, custo por t·km), atividade sobre a troca de modal e botão para a seção, que guarda o quadro comparativo dos cinco modais.",
    "2":"Etapa 2: quadro do núcleo (rodoviarismo, Custo Brasil, Arco Norte), causas e consequências na cadeia da soja, pegadinha sobre o Arco Norte e botão para a seção; Etapa 4: estudo de caso da Ferrogrão.",
    "3":"Etapa 2: balança comercial e termos de troca no quadro e na atividade; Etapa 3: protecionismo nos tribunais (Isso acontece hoje) e botão para a seção (OMC, CBAM, EUDR, blocos); Etapa 4: conexão com GE16 sobre barreiras ambientais.",
    "4":"Etapa 2: Nova DIT, cadeias globais de valor, curva sorriso e reprimarização aplicadas à soja, com botão para a seção.",
    "5":"Etapa 3: duas interpretações da cadeia com fixos e fluxos, verticalidades e espaços luminosos e opacos, e botão para a seção; Etapa 4: repertório de redação e resposta orientadora.",
    "6":"Etapa 1: parte do vocabulário indispensável retoma o glossário (intermodalidade, termos de troca); Etapa 3: etimologias de commodity e transbordo. O glossário completo continua na aula.",
    "7":"Etapa 4: botão para o dossiê e as perguntas de reflexão, que inspiram o estudo de caso; bibliografia comentada a partir das referências da seção."
  },
  fontes:[
    {ref:"AGÊNCIA GOV (via Ministério da Agricultura e Pecuária). Agronegócio brasileiro fecha 2025 com recorde em exportações de US$ 169 bilhões e superávit de US$ 149,07 bilhões. 08 jan. 2026.", url:"https://agenciagov.ebc.com.br/noticias/202601/agronegocio-brasileiro-fecha-2025-com-recorde-em-exportacoes-de-us-169-bilhoes-e-superavit-de-us-149-07-bilhoes", uso:"Dados reais do recurso visual: soja em grão 2025 (108,2 milhões de t; US$ 43,5 bi); destinos do agronegócio (China US$ 55,3 bi e 32,7%; UE US$ 25,2 bi; EUA US$ 11,4 bi)."},
    {ref:"REVISTA CULTIVAR. Portos do Arco Norte escoaram 39% do milho e soja em 2024. 27 dez. 2024 (dados do Estatístico Aquaviário da Antaq).", url:"https://revistacultivar.com.br/noticias/portos-do-arco-norte-escoaram-39-do-milho-e-soja-em-2024", uso:"Dado real da tabela: 39% e 47,7 milhões de t de soja e milho pelo Arco Norte, janeiro a outubro de 2024."},
    {ref:"FORBES AGRO. Embarque de soja brasileira atinge 108,6 milhões de toneladas e bate recorde em 2025. 06 jan. 2026 (dados da Cargonave).", url:"https://forbes.com.br/forbesagro/2026/01/embarque-de-soja-brasileira-atinge-1086-milhoes-de-toneladas-e-bate-recorde-em-2025/", uso:"Segundo número (108,68 milhões de t) para a comparação de fontes na Etapa 3."},
    {ref:"AGÊNCIA GOV, com dados da Secex/MDIC. Exportações brasileiras alcançam US$ 349 bi em 2025 e batem recorde histórico. 06 jan. 2026.", url:"https://agenciagov.ebc.com.br/noticias/202601/exportacoes-brasileiras-alcancam-us-349-bi-em-2025-e-batem-recorde-historico", uso:"Isso acontece hoje da Etapa 2 (mesma fonte do item GE12-AT04)."},
    {ref:"BRASIL DE FATO. Suprema Corte dos EUA derruba tarifaço de Trump a produtos estrangeiros após decidir que medida é ilegal. 20 fev. 2026.", url:"https://www.brasildefato.com.br/2026/02/20/suprema-corte-dos-eua-derruba-tarifaco-de-trump-a-produtos-estrangeiros-apos-decidir-que-medida-e-ilegal/", uso:"Isso acontece hoje da Etapa 3 (mesma fonte do item GE12-AT01)."},
    {ref:"AGÊNCIA BRASIL (EBC). Supremo valida lei que viabiliza construção da Ferrogrão. 21 maio 2026.", url:"https://agenciabrasil.ebc.com.br/justica/noticia/2026-05/supremo-valida-lei-que-viabiliza-construcao-da-ferrograo", uso:"Isso acontece hoje e Documento 1 da Etapa 4 (mesma fonte do item GE12-AT02)."},
    {ref:"UAI (Estado de Minas). O que é o Corredor Bioceânico e por que a ponte pronta em setembro ainda não é o corredor. 16 set. 2026.", url:"https://www.uai.com.br/networking-e-negocios/2026/09/16/o-que-e-o-corredor-bioceanico-e-por-que-a-ponte-pronta-em-setembro-ainda-nao-e-o-corredor/", uso:"Documento 2 da Etapa 4 (mesma fonte do item GE12-AT03)."},
    {ref:"Aula GE12 do site (geografia/ge12/index.html), seções 1 a 7; aula S16 (sociologia/s16/index.html), seções 2, 4 e 5.", url:"", uso:"Teoria existente e síntese qualitativa de ganhos e custos; não editadas."}
  ]
};

/* ───────────── RECURSO VISUAL: cadeia da soja ───────────── */
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["GE12-cadeia"]=function(caixa,api){
  api.estilo("vx-GE12-cadeia",
    ".vx-GE12-aviso{font-size:.92em;border-left:4px solid var(--ouro);padding:6px 10px;background:#fbf7ee;margin:0 0 10px}"+
    ".vx-GE12-aviso p{margin:3px 0}"+
    ".vx-GE12-rot{display:inline-block;font-size:.78em;font-weight:700;padding:1px 6px;border-radius:4px;margin-right:6px;vertical-align:1px}"+
    ".vx-GE12-real{background:#e3efe6;color:#1d5a2c;border:1px solid #1d5a2c}"+
    ".vx-GE12-sim{background:#f3ecdc;color:#6b4c12;border:1px solid #6b4c12}"+
    ".vx-GE12-mapa svg,.vx-GE12-graf svg{display:block;width:100%;height:auto;max-width:560px}"+
    ".vx-GE12-mapa .vx-GE12-no circle{fill:#fff;stroke:#173455;stroke-width:2}"+
    ".vx-GE12-mapa .vx-GE12-no.on circle{fill:#b8892d;stroke:#173455;stroke-width:3}"+
    ".vx-GE12-mapa .vx-GE12-tr.on{stroke-width:7}"+
    ".vx-GE12-leg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.88em;margin:6px 0 10px;padding:0;list-style:none}"+
    ".vx-GE12-leg svg{width:34px;height:12px;vertical-align:-1px;margin-right:5px}"+
    ".vx-GE12-bts{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}"+
    ".vx-GE12-bts button{min-height:44px;padding:6px 10px;border:2px solid var(--tinta);border-radius:6px;background:var(--papel);color:var(--tinta);font:inherit;cursor:pointer}"+
    ".vx-GE12-bts button[aria-pressed=true]{background:var(--tinta);color:var(--papel)}"+
    ".vx-GE12-bts button:focus-visible{outline:3px solid var(--ouro);outline-offset:2px}"+
    ".vx-GE12-card{border:1px solid var(--linha);border-radius:8px;padding:10px 12px;margin:0 0 12px}"+
    ".vx-GE12-card h4{margin:2px 0 6px}"+
    ".vx-GE12-card p{margin:4px 0}"+
    ".vx-GE12-cols{display:grid;grid-template-columns:1fr;gap:8px}"+
    "@media (min-width:600px){.vx-GE12-cols{grid-template-columns:1fr 1fr}}"+
    ".vx-GE12-cols h5{margin:4px 0;font-size:1em}"+
    ".vx-GE12-cols ul{margin:2px 0;padding-left:1.2em}"+
    ".vx-GE12-g h5::before{content:'+ ';font-weight:700}.vx-GE12-c h5::before{content:'− ';font-weight:700}"+
    ".vx-GE12-tab{width:100%;border-collapse:collapse;table-layout:fixed;font-size:.88em;margin:6px 0 12px}"+
    ".vx-GE12-tab th,.vx-GE12-tab td{border:1px solid var(--linha);padding:5px 6px;text-align:left;vertical-align:top;overflow-wrap:anywhere}"+
    ".vx-GE12-tab caption{text-align:left;font-weight:700;margin-bottom:4px}"+
    ".vx-GE12-fonte{font-size:.85em;margin:2px 0 12px}"
  );

  /* Etapas da cadeia: síntese qualitativa da aula (simulação didática do percurso, não é dado medido). */
  var E=[
    {k:"e1", bt:"1 Lavoura", nome:"Etapa 1 · Lavoura de soja em Sorriso (MT)", modal:"Produção; o grão segue de caminhão até armazéns e estradas.", escala:"Local e regional",
      g:["Renda agrícola e arrecadação ligadas à produção.","Demanda por máquinas, insumos e serviços técnicos nas cidades do agronegócio."],
      c:["Pressão pela conversão de vegetação nativa do Cerrado e da transição para a Amazônia.","Concentração fundiária e conflitos com povos e comunidades tradicionais (S16, seção 5).","Dependência de insumos importados, como fertilizantes."]},
    {k:"e2", bt:"2 Rodovia BR-163", nome:"Etapa 2 · Rodovia BR-163 até Miritituba (PA)", modal:"Rodoviário (caminhão).", escala:"Regional",
      g:["Integra as áreas produtoras ao terminal fluvial.","Gera serviços ao longo da estrada (postos, oficinas, armazéns)."],
      c:["Frete mais caro por tonelada-quilômetro que o das barcaças.","Maior emissão de CO₂ por tonelada transportada, desgaste da via e acidentes.","Vulnerabilidade a paralisações, como mostrou a greve dos caminhoneiros de 2018."]},
    {k:"e3", bt:"3 Transbordo e hidrovia", nome:"Etapa 3 · Transbordo em Miritituba e hidrovia do Tapajós", modal:"Transbordo do caminhão para a barcaça; hidroviário (fluvial).", escala:"Regional e local",
      g:["Menor custo por t·km e menor emissão relativa entre os modais motorizados.","Empregos em terminais e serviços portuários fluviais."],
      c:["Depende do regime dos rios e de calado adequado.","Terminais e tráfego de barcaças disputam o rio com a pesca e com modos de vida ribeirinhos e indígenas.","Atrai projetos como a Ferrogrão, que reabrem o conflito sobre áreas protegidas."]},
    {k:"e4", bt:"4 Porto", nome:"Etapa 4 · Porto exportador (Santarém ou Barcarena, PA)", modal:"Transbordo da barcaça para o navio de longo curso.", escala:"Local e nacional",
      g:["Arrecadação e empregos portuários.","Menor distância marítima rumo à Europa e à Ásia do que pelos portos do Sudeste (aula, seção 2)."],
      c:["Pressão sobre a orla, o tráfego e a infraestrutura urbana das cidades portuárias.","Ganhos concentrados em poucos operadores de terminais."]},
    {k:"e5", bt:"5 Navio e comprador", nome:"Etapa 5 · Navio de longo curso e comprador (China)", modal:"Hidroviário de longo curso (marítimo).", escala:"Global e nacional",
      g:["Divisas: a soja em grão rendeu US$ 43,5 bilhões em 2025 (dado real, Ministério da Agricultura).","Contribui para o superávit da balança comercial."],
      c:["Concentração em um comprador principal: a China respondeu por 32,7% do valor exportado pelo agronegócio em 2025 (dado real, mesma fonte).","Exportação do grão sem processamento: farelo e óleo são produzidos onde ele é esmagado.","Exposição a preços voláteis e a barreiras ambientais, como a lei antidesmatamento da União Europeia."]},
    {k:"alt", bt:"Rota por Santos", nome:"Rota alternativa · Rodovia até o porto de Santos (SP)", modal:"Rodoviário em longo trecho; depois, marítimo.", escala:"Nacional",
      g:["Porto com infraestrutura e serviços consolidados.","Ligação com o maior centro econômico do país."],
      c:["Longo trecho rodoviário até os portos do Sudeste e do Sul (a aula fala em mais de 1.800 km).","Frete mais alto, perdas de grãos e sobrecarga portuária, componentes do “Custo Brasil”."]}
  ];

  /* Aviso de natureza dos dados */
  var av=api.el("div","vx-GE12-aviso");
  var p1=api.el("p"); p1.appendChild(api.el("span","vx-GE12-rot vx-GE12-sim","simulação didática")); p1.appendChild(document.createTextNode("Esquema cartográfico sem escala: posições aproximadas, só para mostrar a sequência. Não meça distâncias nele. Ganhos e custos são síntese qualitativa da aula, não dado medido."));
  var p2=api.el("p"); p2.appendChild(api.el("span","vx-GE12-rot vx-GE12-real","dado real")); p2.appendChild(document.createTextNode("Gráfico e tabela trazem números conferidos, com fonte, ano e unidade indicados."));
  av.appendChild(p1); av.appendChild(p2); caixa.appendChild(av);

  /* Esquema cartográfico */
  var mapa=api.el("div","vx-GE12-mapa");
  mapa.appendChild(api.svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" role="img" aria-labelledby="vxGE12t vxGE12d">'+
    '<title id="vxGE12t">Esquema sem escala da cadeia da soja de Sorriso (MT) aos portos</title>'+
    '<desc id="vxGE12d">Rodovia BR-163 de Sorriso a Miritituba; hidrovia do Tapajós até Santarém e rio Amazonas até Barcarena; rota marítima rumo à China; Ferrogrão planejada entre Sinop e Miritituba; rota rodoviária alternativa até Santos.</desc>'+
    '<rect x="0" y="0" width="360" height="300" fill="#f7f9fc"/>'+
    '<path d="M268 0 L270 30 L292 60 L318 92 L322 130 L306 180 L284 220 L262 250 L238 272 L214 300 L360 300 L360 0 Z" fill="#dfeaf5"/>'+
    '<text x="330" y="160" font-size="10" fill="#173455" text-anchor="middle" transform="rotate(-90 330 160)">Oceano Atlântico</text>'+
    '<path d="M86 64 L160 66 L196 62 L232 56 L262 48" fill="none" stroke="#2f6fa8" stroke-width="2" opacity=".55"/>'+
    '<text x="110" y="58" font-size="9" fill="#2f6fa8">rio Amazonas</text>'+
    /* trechos */
    '<path class="vx-GE12-tr" data-e="e2" d="M150 200 L146 150 L150 104" fill="none" stroke="#8a4b1f" stroke-width="4" stroke-dasharray="9 5"/>'+
    '<path d="M162 196 L160 150 L162 104" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="2 4"/>'+
    '<path class="vx-GE12-tr" data-e="e3" d="M152 100 Q160 84 172 68 L196 62 L232 56" fill="none" stroke="#2f6fa8" stroke-width="5"/>'+
    '<path class="vx-GE12-tr" data-e="e5" d="M232 56 Q262 40 290 22 L338 8" fill="none" stroke="#6b7a90" stroke-width="2.5" stroke-dasharray="6 3 1 3"/>'+
    '<path class="vx-GE12-tr" data-e="alt" d="M154 206 Q190 236 236 252" fill="none" stroke="#8a4b1f" stroke-width="4" stroke-dasharray="9 5"/>'+
    '<path d="M240 254 Q290 262 340 270" fill="none" stroke="#6b7a90" stroke-width="2.5" stroke-dasharray="6 3 1 3"/>'+
    '<text x="354" y="40" font-size="9" fill="#173455" text-anchor="end">rumo à China</text><text x="354" y="51" font-size="8" fill="#173455" text-anchor="end">(fora do esquema)</text>'+
    '<text x="286" y="284" font-size="9" fill="#173455">rumo à China</text>'+
    '<text x="166" y="160" font-size="8" fill="#111">Ferrogrão</text><text x="166" y="170" font-size="8" fill="#111">(planejada)</text>'+
    '<text x="104" y="160" font-size="9" fill="#8a4b1f">BR-163</text>'+
    /* nós */
    '<g class="vx-GE12-no" data-e="e1"><circle cx="152" cy="204" r="8" fill="#fff" stroke="#173455" stroke-width="2"/><text x="140" y="214" font-size="10" fill="#173455" font-weight="700" text-anchor="end">Sorriso (MT)</text><text x="168" y="196" font-size="8" fill="#111">Sinop (MT)</text></g>'+
    '<g class="vx-GE12-no" data-e="e3"><circle cx="150" cy="102" r="7" fill="#fff" stroke="#173455" stroke-width="2"/><text x="140" y="106" font-size="10" fill="#173455" font-weight="700" text-anchor="end">Miritituba (PA)</text></g>'+
    '<g class="vx-GE12-no" data-e="e4"><circle cx="196" cy="62" r="6" fill="#fff" stroke="#173455" stroke-width="2"/><text x="176" y="82" font-size="9" fill="#173455" font-weight="700">Santarém</text><circle cx="232" cy="56" r="6" fill="#fff" stroke="#173455" stroke-width="2"/><text x="214" y="44" font-size="9" fill="#173455" font-weight="700">Barcarena</text></g>'+
    '<g class="vx-GE12-no" data-e="alt"><circle cx="238" cy="252" r="7" fill="#fff" stroke="#173455" stroke-width="2"/><text x="196" y="276" font-size="10" fill="#173455" font-weight="700">Santos (SP)</text></g>'+
    '<text x="8" y="292" font-size="8" fill="#173455">Esquema sem escala · simulação didática do percurso</text>'+
    '</svg>'));
  caixa.appendChild(mapa);

  /* Legenda com padrão de traço, além da cor */
  var leg=api.el("ul","vx-GE12-leg"); leg.setAttribute("aria-label","Legenda do esquema");
  [["Rodovia (tracejado marrom)",'<line x1="0" y1="6" x2="34" y2="6" stroke="#8a4b1f" stroke-width="4" stroke-dasharray="9 5"/>'],
   ["Hidrovia (contínuo azul)",'<line x1="0" y1="6" x2="34" y2="6" stroke="#2f6fa8" stroke-width="5"/>'],
   ["Rota marítima (traço e ponto cinza)",'<line x1="0" y1="6" x2="34" y2="6" stroke="#6b7a90" stroke-width="2.5" stroke-dasharray="6 3 1 3"/>'],
   ["Ferrovia planejada (pontilhado preto)",'<line x1="0" y1="6" x2="34" y2="6" stroke="#111" stroke-width="2" stroke-dasharray="2 4"/>'],
   ["Etapa selecionada (círculo dourado)",'<circle cx="17" cy="6" r="5" fill="#b8892d" stroke="#173455" stroke-width="2"/>']
  ].forEach(function(it){
    var li=api.el("li"); var s=api.svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 12" aria-hidden="true" focusable="false">'+it[1]+'</svg>');
    li.appendChild(s); li.appendChild(document.createTextNode(it[0])); leg.appendChild(li);
  });
  caixa.appendChild(leg);

  /* Botões das etapas */
  var bts=api.el("div","vx-GE12-bts"); bts.setAttribute("role","group"); bts.setAttribute("aria-label","Escolher etapa da cadeia");
  caixa.appendChild(bts);
  var card=api.el("div","vx-GE12-card"); caixa.appendChild(card);
  var botoes={};

  function lista(cls,tit,itens){
    var d=api.el("div",cls); d.appendChild(api.el("h5",null,tit)); var ul=api.el("ul");
    itens.forEach(function(t){ ul.appendChild(api.el("li",null,t)); }); d.appendChild(ul); return d;
  }
  function mostrar(k,avisar){
    var e=null; E.forEach(function(x){ if(x.k===k) e=x; }); if(!e){ e=E[0]; k=e.k; }
    card.innerHTML="";
    card.appendChild(api.el("h4",null,e.nome));
    card.appendChild(api.el("p",null,"Modal: "+e.modal));
    card.appendChild(api.el("p",null,"Escala em que os efeitos aparecem mais: "+e.escala));
    var cols=api.el("div","vx-GE12-cols");
    cols.appendChild(lista("vx-GE12-g","Ganhos territoriais",e.g));
    cols.appendChild(lista("vx-GE12-c","Custos territoriais",e.c));
    card.appendChild(cols);
    var nota=api.el("p"); nota.appendChild(api.el("span","vx-GE12-rot vx-GE12-sim","síntese qualitativa"));
    nota.appendChild(document.createTextNode(k==="e5"?"Os dois valores marcados como dado real vêm do Ministério da Agricultura (2025); o restante é síntese da aula.":"Lista elaborada a partir da aula; não é dado medido."));
    card.appendChild(nota);
    Array.prototype.forEach.call(mapa.querySelectorAll("[data-e]"),function(n){
      var on=n.getAttribute("data-e")===k; if(n.classList){ if(on) n.classList.add("on"); else n.classList.remove("on"); }
    });
    Object.keys(botoes).forEach(function(b){ botoes[b].setAttribute("aria-pressed",String(b===k)); });
    api.salvar("etapa",k);
    if(avisar) api.anunciar(e.nome+". Modal: "+e.modal+" "+e.g.length+" ganhos e "+e.c.length+" custos listados.");
  }
  E.forEach(function(e){ var b=api.botao(e.bt,function(){ mostrar(e.k,true); }); botoes[e.k]=b; bts.appendChild(b); });

  /* Comparação completa em tabela (alternativa à seleção uma a uma) */
  var compBox=api.el("div"); var compAberto=false;
  var compBt=api.botao("Ver todas as etapas em tabela",function(){
    compAberto=!compAberto; compBt.setAttribute("aria-expanded",String(compAberto));
    compBt.textContent=compAberto?"Ocultar tabela de etapas":"Ver todas as etapas em tabela";
    compBox.innerHTML="";
    if(compAberto){
      var t=api.el("table","vx-GE12-tab"); t.appendChild(api.el("caption",null,"Ganhos e custos por etapa (síntese qualitativa da aula)"));
      var th=api.el("thead"); var tr=api.el("tr"); ["Etapa","Ganhos","Custos"].forEach(function(h){ var c=api.el("th",null,h); c.setAttribute("scope","col"); tr.appendChild(c); }); th.appendChild(tr); t.appendChild(th);
      var tb=api.el("tbody");
      E.forEach(function(e){ var r=api.el("tr"); var h=api.el("th",null,e.bt+" ("+e.escala.toLowerCase()+")"); h.setAttribute("scope","row"); r.appendChild(h);
        r.appendChild(api.el("td",null,e.g.join(" "))); r.appendChild(api.el("td",null,e.c.join(" "))); tb.appendChild(r); });
      t.appendChild(tb); compBox.appendChild(t);
    }
  });
  compBt.setAttribute("aria-expanded","false");
  var bw=api.el("div","vx-GE12-bts"); bw.appendChild(compBt); caixa.appendChild(bw); caixa.appendChild(compBox);

  /* Gráfico de barras: dado real */
  var graf=api.el("div","vx-GE12-graf");
  var gt=api.el("p"); gt.appendChild(api.el("span","vx-GE12-rot vx-GE12-real","dado real"));
  var gs=api.el("strong",null,"Destinos das exportações do agronegócio brasileiro, 2025 (US$ bilhões)"); gt.appendChild(gs);
  graf.appendChild(gt);
  var D=[["China",55.3],["União Europeia",25.2],["Estados Unidos",11.4]];
  var x0=104, w=200, max=60, svgB='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 132" role="img" aria-label="Gráfico de barras: China 55,3; União Europeia 25,2; Estados Unidos 11,4 bilhões de dólares em 2025">';
  svgB+='<title>Destinos das exportações do agronegócio brasileiro em 2025, em US$ bilhões</title>';
  for(var t=0;t<=60;t+=20){ var xx=x0+t/max*w; svgB+='<line x1="'+xx+'" y1="8" x2="'+xx+'" y2="104" stroke="#d7deea"/><text x="'+xx+'" y="118" font-size="10" text-anchor="middle" fill="#173455">'+t+'</text>'; }
  D.forEach(function(d,i){ var y=14+i*32, bw2=d[1]/max*w;
    svgB+='<text x="'+(x0-6)+'" y="'+(y+15)+'" font-size="10.5" text-anchor="end" fill="#173455">'+d[0]+'</text>';
    svgB+='<rect x="'+x0+'" y="'+y+'" width="'+bw2.toFixed(1)+'" height="22" fill="#173455"/>';
    svgB+='<text x="'+(x0+bw2+4).toFixed(1)+'" y="'+(y+15)+'" font-size="10.5" font-weight="700" fill="#173455">'+String(d[1]).replace(".",",")+'</text>'; });
  svgB+='<text x="'+(x0+w/2)+'" y="130" font-size="9" text-anchor="middle" fill="#173455">US$ bilhões (eixo começa em zero)</text></svg>';
  graf.appendChild(api.svg(svgB));
  graf.appendChild(api.el("p","vx-GE12-fonte","Fonte: Ministério da Agricultura e Pecuária, divulgado pela Agência Gov em 08/01/2026. Valores de todo o agronegócio, não apenas da soja."));
  caixa.appendChild(graf);

  /* Tabela de dados reais */
  var tab=api.el("table","vx-GE12-tab");
  tab.appendChild(api.el("caption",null,"Dados da cadeia (cada linha indica natureza, período e fonte)"));
  var h=api.el("thead"), hr=api.el("tr"); ["Indicador","Valor e unidade","Natureza, período e fonte"].forEach(function(x){ var c=api.el("th",null,x); c.setAttribute("scope","col"); hr.appendChild(c); }); h.appendChild(hr); tab.appendChild(h);
  var b=api.el("tbody");
  [["Soja em grão exportada","108,2 milhões de t","Dado real · 2025 · Ministério da Agricultura (Agência Gov, 08/01/2026)"],
   ["Receita da soja em grão","US$ 43,5 bilhões","Dado real · 2025 · mesma fonte"],
   ["Participação da China no valor exportado pelo agronegócio","32,7%","Dado real · 2025 · mesma fonte"],
   ["Participação dos portos do Arco Norte na exportação de soja e milho somados","39% (47,7 milhões de t)","Dado real · jan.–out. 2024 · Antaq, citada pela Revista Cultivar (27/12/2024)"],
   ["Valor médio da tonelada de soja em grão","cerca de US$ 402/t","Cálculo derivado pelo site: 43,5 bilhões ÷ 108,2 milhões de t (2025)"]
  ].forEach(function(r){ var tr=api.el("tr"); var th=api.el("th",null,r[0]); th.setAttribute("scope","row"); tr.appendChild(th); tr.appendChild(api.el("td",null,r[1])); tr.appendChild(api.el("td",null,r[2])); b.appendChild(tr); });
  tab.appendChild(b); caixa.appendChild(tab);

  var inicial=api.ler("etapa")||"e1"; if(!botoes[inicial]) inicial="e1";
  mostrar(inicial,false);
};
