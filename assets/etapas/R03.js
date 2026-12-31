(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["R03"]={
  codigo:"R03", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar a redação do Enem e dos vestibulares como resposta a uma frase-tema datada, com recorte próprio, e não como texto sobre um assunto qualquer.",
    conceituar:"Definir assunto, tema, recorte, tangenciamento, fuga ao tema e repertório legitimado, pertinente e produtivo conforme a Cartilha do Participante do Enem 2026.",
    problematizar:"Perguntar por que uma referência famosa e verdadeira pode não sustentar nada, enquanto um dado ou um filme bem explicado sustenta a tese.",
    relacionar:"Ligar o repertório às áreas de onde ele vem (Filosofia, Sociologia, dados oficiais, Literatura, Cinema, Direito) e ao projeto de texto trabalhado em R04.",
    resolver:"Diagnosticar e reescrever parágrafos, explicitando tese, referência, explicação e vínculo com o argumento, e resolver questões que distinguem fuga, tangenciamento e abordagem completa."
  },
  etapas:[
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue separar assunto e recorte numa frase-tema e apontar, num período curto, se a referência foi só mencionada ou realmente usada.",
    blocos:[
      {tipo:"texto", html:`<p>Numa discussão em família sobre quem lava a louça, alguém encerra o assunto: “A Constituição diz que todos são iguais”. A frase tem prestígio e é verdadeira, mas a conversa não avança: ninguém explicou o que a igualdade prevista em lei tem a ver com a pia cheia, nem por que a tarefa continua caindo sobre as mesmas pessoas. A referência foi <strong>mencionada</strong>, não <strong>usada</strong>.</p>
<p>Na redação acontece o mesmo. A Competência 2 do Enem avalia se você compreendeu a proposta e se aplicou conhecimentos de várias áreas para desenvolver o tema, dentro da estrutura do texto dissertativo-argumentativo em prosa. Citar alguém não basta: a referência precisa ajudar a explicar o problema que a frase-tema recortou.</p>
<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Assunto</strong>: o campo amplo em que o tema se insere (trabalho, saúde, cultura).</li>
<li><strong>Tema e recorte temático</strong>: o problema específico que a frase-tema delimita dentro do assunto — quem, o quê, sob qual ângulo e onde.</li>
<li><strong>Tangenciamento</strong>: ficar no assunto amplo sem desenvolver o recorte.</li>
<li><strong>Fuga ao tema</strong>: não desenvolver nem o assunto amplo nem o recorte.</li>
<li><strong>Repertório sociocultural</strong>: informação, fato, citação ou experiência vivida, relacionada ao tema, que contribui como argumento (paráfrase da definição da Cartilha do Participante do Enem 2026).</li>
<li><strong>Uso produtivo</strong>: a referência é interpretada corretamente e posta a serviço do argumento. No uso <strong>decorativo</strong>, ela aparece e é abandonada na frase seguinte.</li>
</ul>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p>Pense no repertório como uma testemunha num julgamento: não adianta ela ser famosa; importa o que ela diz sobre <em>este</em> caso. Limites da comparação: na redação ninguém contesta a testemunha, a referência não prova nada sozinha (quem constrói a prova é a sua explicação) e a “testemunha” pode ser um dado, um filme ou uma lei, não só uma pessoa.</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Frase-tema do Enem 2023:</strong> “Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”.</p>
<p><strong>1. Separe as camadas.</strong> Assunto: trabalho e gênero. Núcleo do problema: <em>desafios para enfrentar a invisibilidade</em>. Objeto: o <em>trabalho de cuidado</em> (casa, filhos, idosos, doentes) <em>realizado pela mulher</em>. Lugar: <em>no Brasil</em>.</p>
<p><strong>2. Teste um período.</strong> “Segundo Simone de Beauvoir, ninguém nasce mulher: torna-se mulher. Assim, as mulheres sofrem muito no Brasil.” A referência é legítima e tem relação com gênero, mas o período não diz o que a frase significa nem como ela explica a <em>invisibilidade do cuidado</em>. Diagnóstico: uso decorativo.</p>
<p><strong>3. Reescreva o vínculo.</strong> “Se, como argumenta Beauvoir, o que se espera das mulheres é aprendido socialmente, cuidar passa a parecer instinto feminino — e o que parece instinto deixa de ser visto como trabalho.” Agora a referência explica um dos desafios do recorte.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Nome famoso não é sinônimo de uso produtivo. A Cartilha do Enem 2026 desestimula os “repertórios de bolso”: referências memorizadas e genéricas, encaixadas em qualquer tema. O teste é simples: se a mesma frase serviria, sem mudar nada, numa redação sobre trânsito, vacinas ou cinema, ela ainda não está trabalhando para o seu tema.</p>`},
      {tipo:"aula", tema:2, texto:"Na aula completa, a seção 2 decompõe as frases-tema do Enem de 2019, 2022, 2023 e 2024 e apresenta a checagem lexical das palavras-chave."}
    ],
    atividade:{ tipo:"objetiva", id:"R03-E1-A1",
      enunciado:`<p>Tema (Enem 2023): “Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”. Em qual trecho a referência <strong>trabalha a favor do argumento</strong>, em vez de apenas aparecer?</p>`,
      opcoes:[
        {id:"a", html:"“Como afirmou Simone de Beauvoir, ninguém nasce mulher: torna-se mulher, e isso mostra que o Brasil precisa mudar muita coisa.”", correta:false,
         devolutiva:"A citação é legítima e ligada a gênero, por isso parece boa. Mas “isso mostra que o Brasil precisa mudar” não diz o que a frase significa nem como ela explica a invisibilidade do cuidado: o vínculo é só aparente."},
        {id:"b", html:"“A Constituição de 1988 garante a igualdade entre homens e mulheres, mas na prática isso não acontece em muitos lares do país.”", correta:false,
         devolutiva:"A Constituição é repertório legítimo, e o contraste entre lei e prática é tentador. Porém a fórmula “não acontece na prática” serve a qualquer tema e não toca no trabalho de cuidado nem explica por que ele é invisível."},
        {id:"c", html:"“Em 2022, segundo o IBGE, mulheres dedicaram 21,3 horas semanais a tarefas domésticas e cuidados, ante 11,7 dos homens: a carga existe, falta reconhecê-la.”", correta:true,
         devolutiva:"Correta. O dado tem fonte e ano, mede justamente o cuidado e é interpretado: se o trabalho é feito e medido, o problema não é falta de esforço, e sim falta de reconhecimento — exatamente o recorte da invisibilidade."},
        {id:"d", html:"“Segundo o IBGE, as mulheres trabalham muito em casa, e o filme Que horas ela volta? também retrata esse tema de forma emocionante.”", correta:false,
         devolutiva:"Duas referências pertinentes, mas apenas justapostas: o dado não tem número nem ano, e o filme é elogiado, não interpretado. Acumular referências não substitui a explicação de como cada uma sustenta a tese."}
      ],
      explicacao:`<p>O conceito decisivo é <strong>uso produtivo</strong>: a referência precisa ser interpretada e ligada ao recorte (aqui, a <em>invisibilidade</em> do cuidado). Orientação transferível: depois de citar, escreva a frase que começa com “isso explica que…” ou “isso mostra que…” e verifique se ela fala do seu tema, e não do assunto em geral.</p>` },
    proximo:{ texto:"Na Etapa 2, você verá como a Cartilha 2026 descreve os níveis da Competência 2 e testará as marcações em dois parágrafos completos.", etapa:2 }
  },
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue distinguir fuga ao tema, tangenciamento e abordagem completa, indicar a consequência de cada um segundo a Cartilha 2026 e identificar, num parágrafo, tese, referência, explicação e vínculo.",
    blocos:[
      {tipo:"texto", html:`<h3>A Competência 2 segundo a Cartilha do Participante 2026</h3>
<p>A cartilha <em>A redação do Enem 2026</em>, publicada pelo Inep em 18 de setembro de 2026, organiza a Competência 2 em seis níveis. A síntese abaixo é uma <strong>paráfrase</strong> do quadro oficial, não uma transcrição:</p>
<table>
<thead><tr><th>Pontos</th><th>O que caracteriza o nível (paráfrase)</th></tr></thead>
<tbody>
<tr><td>200</td><td>Desenvolve o tema com argumentação consistente, a partir de repertório sociocultural produtivo, e excelente domínio do texto dissertativo-argumentativo.</td></tr>
<tr><td>160</td><td>Argumentação consistente e bom domínio do tipo textual, com proposição, argumentação e conclusão.</td></tr>
<tr><td>120</td><td>Argumentação previsível e domínio mediano do tipo textual, com proposição, argumentação e conclusão.</td></tr>
<tr><td>80</td><td>Desenvolve o tema recorrendo à cópia de trechos dos textos motivadores, ou com domínio insuficiente da estrutura.</td></tr>
<tr><td>40</td><td>Apresenta o assunto tangenciando o tema, ou domínio precário do tipo textual, com traços constantes de outros tipos.</td></tr>
<tr><td>0</td><td>Fuga ao tema ou não atendimento à estrutura dissertativo-argumentativa: a redação é anulada.</td></tr>
</tbody></table>
<p>Repare que a palavra <strong>produtivo</strong> só aparece no nível mais alto. Nos comentários de redações e na seção sobre repertório, a cartilha descreve o uso plenamente produtivo como aquele em que a referência é legitimada socialmente, tem relação direta com o tema, é interpretada corretamente e fundamenta a argumentação.</p>`},
      {tipo:"texto", html:`<h3>Três situações que costumam ser confundidas</h3>
<table>
<thead><tr><th>Situação</th><th>O que acontece no texto</th><th>Consequência (Cartilha 2026)</th></tr></thead>
<tbody>
<tr><td>Fuga ao tema</td><td>Nem o assunto amplo nem o recorte são desenvolvidos.</td><td>Nota zero; a redação é anulada.</td></tr>
<tr><td>Tangenciamento</td><td>O texto fica no assunto amplo e não desenvolve o recorte.</td><td>Até 40 pontos na Competência 2; as Competências 3 e 5 também ficam limitadas a 40 pontos cada.</td></tr>
<tr><td>Abordagem completa</td><td>Os elementos centrais da frase-tema são desenvolvidos ao longo do texto.</td><td>Abre caminho para os níveis mais altos, que dependem também de argumentação, repertório e estrutura.</td></tr>
</tbody></table>
<p>Exemplo com o tema do Enem 2019, “Democratização do acesso ao cinema no Brasil”: um texto sobre a importância da arte em geral fica no assunto (cultura) e tangencia; um texto sobre vício em redes sociais não trata nem de cinema nem de cultura e foge ao tema.</p>
<p><strong>Confusão frequente: usar a coletânea × copiar a coletânea.</strong> A cartilha orienta a não copiar trechos dos textos motivadores, e as linhas copiadas são desconsideradas na contagem do mínimo de linhas. Isso não proíbe usar uma informação da coletânea reformulada com suas palavras; o problema é depender dela no lugar de argumentar.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Circulam tabelas que associam cada faixa da Competência 2 a um tipo de repertório (“baseado na coletânea = 120”, “pertinente sem uso produtivo = 160”). Esse quadro não está na Cartilha 2026. Use essas tabelas como hipótese de estudo, nunca como regra oficial, e desconfie de quem promete nota a partir delas.</p>`},
      {tipo:"visual", id:"R03-marcacoes", titulo:"Dois parágrafos, uma referência que trabalha e outra que enfeita",
        pergunta:"Qual dos dois parágrafos faz a referência trabalhar a favor da tese? Aponte a frase que prova isso.",
        observar:"Procure, depois de cada referência, a frase que explica o que ela significa e a frase que a liga ao recorte (a invisibilidade do cuidado). Ative as marcações só depois de responder.",
        acao:"Responda à pergunta, ative as marcações para conferir e reescreva o parágrafo A na caixa de texto antes de abrir a solução comentada.",
        devolutiva:"O parágrafo B é produtivo: depois de apresentar a divisão sexual do trabalho, ele explica o mecanismo (o cuidado tratado como atributo feminino deixa de ser contado como trabalho) e usa o dado do IBGE para confirmar essa leitura. No parágrafo A, a citação de Beauvoir é legítima e pertinente, mas nenhuma frase diz o que ela significa; “Dessa forma” promete uma consequência que a citação não sustenta.",
        texto_alternativo:`<p>Os dois parágrafos são modelos didáticos autorais, escritos para este site sobre o tema do Enem 2023; não são redações avaliadas pelo Inep.</p><p><strong>Parágrafo A.</strong> Segundo a filósofa Simone de Beauvoir, “ninguém nasce mulher: torna-se mulher”. Dessa forma, percebe-se que as mulheres enfrentam muitos problemas na sociedade brasileira. Elas cuidam da casa, dos filhos e dos idosos e, muitas vezes, não recebem nada por isso, o que é muito injusto. Portanto, é preciso valorizar o trabalho de cuidado realizado pela mulher no Brasil.</p><p><strong>Parágrafo B.</strong> A invisibilidade do trabalho de cuidado no Brasil se apoia, antes de tudo, na crença de que cuidar seria uma vocação natural feminina, e não um trabalho. As sociólogas Helena Hirata e Danièle Kergoat descrevem a divisão sexual do trabalho por dois princípios: separação, segundo o qual haveria tarefas “de homem” e “de mulher”, e hierarquia, segundo o qual as tarefas associadas aos homens valeriam mais. Quando o cuidado é classificado como atributo feminino, deixa de ser visto como esforço que exige tempo e competência e passa a parecer simples expressão de afeto; por isso não é contado, pago nem dividido. Os números confirmam essa lógica: em 2022, segundo a PNAD Contínua do IBGE, as mulheres dedicaram em média 21,3 horas semanais a afazeres domésticos ou cuidados de pessoas, contra 11,7 horas dos homens. Assim, enfrentar a invisibilidade exige mais do que elogiar as cuidadoras: é preciso desfazer a hierarquia que torna esse trabalho menos digno de reconhecimento público.</p><p>O recurso permite ativar marcações que rotulam, em texto, cada trecho como tese, referência, explicação, vínculo com o argumento ou problema, e pede a reescrita do parágrafo A antes de mostrar uma versão comentada.</p>`},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Questão do módulo (R03-Q11):</strong> no tema do Enem 2023 sobre o trabalho de cuidado, um candidato escreve todo o texto sobre a desigualdade salarial de mulheres em cargos de diretoria, sem abordar o cuidado nem sua invisibilidade. O que ele comete?</p>
<p><strong>1. Ache a palavra decisiva do comando:</strong> “sem abordar o trabalho de cuidado <em>nem</em> sua invisibilidade”. O enunciado já informa que o recorte ficou de fora.</p>
<p><strong>2. Pergunte se o assunto amplo continua presente.</strong> Sim: gênero e trabalho. Isso elimina a fuga ao tema, que exige perder também o assunto.</p>
<p><strong>3. Conclua:</strong> assunto presente e recorte ausente é <strong>tangenciamento</strong>. As alternativas que falam em cópia ou em coesão tratam de outras competências e não respondem ao que foi descrito.</p>`},
      {tipo:"aula", tema:4, texto:"Na aula completa, a seção 4 traz outros exemplos de fuga, tangenciamento e abordagem completa e comenta diferenças entre Enem, FUVEST, UNICAMP e UFG."},
      {tipo:"aula", tema:5, texto:"Na aula completa, a seção 5 apresenta um banco de referências por área do conhecimento e a crítica aos repertórios de bolso."},
      {tipo:"conexao", codigo:"R04", texto:"Se o repertório sustenta a tese, de onde vem a tese? Em R04, o projeto de texto mostra como planejar o argumento antes de escolher a referência."}
    ],
    atividade:{ tipo:"objetiva", id:"R03-E2-A1",
      enunciado:`<p>Segundo a Cartilha do Participante do Enem 2026, qual afirmação descreve corretamente as consequências de problemas na abordagem do tema?</p>`,
      opcoes:[
        {id:"a", html:"O tangenciamento anula a redação, porque o texto deixa de tratar do recorte exigido pela frase-tema.", correta:false,
         devolutiva:"Confunde tangenciamento com fuga. A anulação ocorre quando nem o assunto amplo nem o recorte são desenvolvidos; quem tangencia ainda trata do assunto e recebe nota, embora limitada."},
        {id:"b", html:"O tangenciamento limita a Competência 2 a 40 pontos, e as Competências 3 e 5 também ficam limitadas a 40.", correta:true,
         devolutiva:"Correta. A cartilha descreve o tangenciamento como abordagem parcial baseada no assunto amplo, com teto de 40 pontos na Competência 2 e reflexo nas Competências 3 e 5, também limitadas a 40."},
        {id:"c", html:"O tangenciamento limita só a Competência 2, porque as demais avaliam aspectos independentes do tema.", correta:false,
         devolutiva:"Parece lógico separar as competências, mas a cartilha registra o efeito sobre a 3 (projeto de texto e argumentação) e a 5 (proposta de intervenção), que dependem do recorte."},
        {id:"d", html:"A fuga ao tema limita a Competência 2 a 40 pontos, desde que o texto mantenha a estrutura dissertativa.", correta:false,
         devolutiva:"Inverte as consequências. O teto de 40 é do tangenciamento; a fuga ao tema leva à nota zero, mesmo que o texto seja bem estruturado."},
        {id:"e", html:"Um repertório legitimado afasta o tangenciamento, porque mostra domínio de outras áreas do conhecimento.", correta:false,
         devolutiva:"Atraente para quem acumula citações, mas a abordagem do tema vem antes do repertório: uma referência legítima usada fora do recorte não corrige o desvio."}
      ],
      explicacao:`<p>O conceito decisivo é a diferença entre <strong>perder o recorte</strong> (tangenciamento, com teto de 40 nas Competências 2, 3 e 5) e <strong>perder também o assunto</strong> (fuga, nota zero). Orientação transferível: diante de um caso, pergunte primeiro “o assunto amplo está no texto?” e depois “o recorte está no texto?”.</p>` },
    proximo:{ texto:"Na Etapa 3, você vai comparar duas leituras sobre o que torna um repertório “legitimado” e testar os limites do parágrafo produtivo.", etapa:3 }
  },
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue comparar duas interpretações sobre o que legitima um repertório, sustentar a sua com evidências da Cartilha 2026 e apontar um limite de um parágrafo considerado produtivo.",
    blocos:[
      {tipo:"texto", html:`<h3>Duas leituras sobre “repertório legitimado”</h3>
<p>Professores, cursinhos e estudantes não leem os critérios da Competência 2 do mesmo jeito. Duas interpretações aparecem com frequência; ambas estão descritas aqui como posições em debate, não como regra do Inep.</p>
<p><strong>Leitura do prestígio.</strong> Legitimado seria o repertório de autoridade reconhecida: filósofos clássicos, sociólogos consagrados, leis. Quanto mais erudita a fonte, mais segura a nota. Essa leitura acerta num ponto: referências precisas, com autor e obra, mostram domínio. Mas ela estimula listas memorizadas e transforma o nome em garantia.</p>
<p><strong>Leitura funcional.</strong> Legitimado seria o repertório reconhecido socialmente e verificável, de qualquer área, cujo valor depende do que ele faz no argumento. Essa leitura também tem um risco: se tudo pode ser repertório, o estudante pode trocar a análise por uma anedota pessoal ou pelo resumo de um filme.</p>
<p><strong>O que a fonte oficial permite afirmar.</strong> A Cartilha 2026 define repertório de modo amplo — informação, fato, citação ou experiência vivida relacionada ao tema que contribua como argumento —, desestimula os repertórios de bolso e analisa como produtivos trechos que usam a Constituição de 1988, um romance de Machado de Assis e um filme recente. As evidências favorecem a leitura funcional, sem apagar a exigência de precisão que a leitura do prestígio valoriza.</p>
<p>Atenção a uma divergência com a aula completa: a seção 5 afirma que experiências pessoais não são repertório legitimado. A cartilha vigente admite a experiência vivida quando ela se relaciona ao tema e funciona como argumento.</p>`},
      {tipo:"texto", html:`<h3>O que as palavras guardam</h3>
<ul>
<li><strong>Repertório</strong> vem do latim <em>repertorium</em>, inventário onde se encontra algo, ligado a <em>reperire</em>, “achar”. O repertório é o que você consegue achar na memória na hora certa; por isso decorar sem compreender não resolve.</li>
<li><strong>Pertinente</strong> vem de <em>pertinere</em>, “dizer respeito a”. A pergunta da pertinência é: isto diz respeito a <em>este</em> recorte?</li>
<li><strong>Tangenciar</strong> vem de <em>tangere</em>, “tocar”. Na geometria, a tangente toca a circunferência num só ponto e segue fora dela: o texto que tangencia toca o tema e passa ao largo.</li>
</ul>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 18 de setembro de 2026, o Inep divulgou a cartilha <em>A redação do Enem 2026</em>. Nela, um parágrafo que cita o “animal político” de Aristóteles sem relacioná-lo ao problema é tratado como ornamental, enquanto o uso da Constituição de 1988 para discutir a distância entre direitos previstos e efetivados para a população idosa é considerado produtivo (questão R03-AT01 do módulo).</p>`},
      {tipo:"visual", id:"R03-marcacoes", titulo:"O parágrafo produtivo também tem limites",
        pergunta:"No parágrafo B, qual evidência sustenta melhor a explicação e qual pergunta um leitor crítico ainda poderia fazer a ele?",
        observar:"Compare o que o dado do IBGE mede (horas de trabalho) com o que a tese afirma (invisibilidade e falta de reconhecimento). Observe também de onde vem o conceito usado.",
        acao:"Indique uma evidência e um limite do parágrafo B; depois reescreva o parágrafo A, se ainda não o fez.",
        devolutiva:"A evidência mais forte é o dado da PNAD Contínua de 2022, porque mostra que o trabalho existe e é desigual. Um limite: horas de trabalho não medem diretamente o reconhecimento; para isso seriam úteis evidências sobre remuneração, previdência ou políticas públicas de cuidado. Outro limite possível: o conceito de divisão sexual do trabalho foi formulado em pesquisas com base também na França, e sua aplicação ao Brasil se apoia nos dados nacionais apresentados.",
        texto_alternativo:`<p>Mesmos dois parágrafos autorais da Etapa 2, sobre o tema do Enem 2023. <strong>Parágrafo A:</strong> cita Simone de Beauvoir (“ninguém nasce mulher: torna-se mulher”), afirma em seguida que as mulheres enfrentam muitos problemas no Brasil, que cuidam da casa, dos filhos e dos idosos sem receber, e conclui que é preciso valorizar o trabalho de cuidado. <strong>Parágrafo B:</strong> afirma que a invisibilidade do cuidado se apoia na crença de que cuidar seria vocação feminina; apresenta os princípios de separação e hierarquia da divisão sexual do trabalho, segundo Helena Hirata e Danièle Kergoat; explica que o cuidado tratado como atributo feminino deixa de ser contado, pago e dividido; informa que, em 2022, segundo a PNAD Contínua do IBGE, mulheres dedicaram 21,3 horas semanais a afazeres domésticos ou cuidados de pessoas, contra 11,7 dos homens; e conclui que é preciso desfazer a hierarquia que reduz o reconhecimento desse trabalho.</p>`},
      {tipo:"texto", html:`<h3>Relações interdisciplinares</h3>
<p>O repertório produtivo raramente nasce na aula de Redação: ele vem de conceitos estudados em outras disciplinas e precisa ser compreendido lá. Nos dois parágrafos do recurso, a frase de Simone de Beauvoir pertence à tradição existencialista estudada em Filosofia; a divisão sexual do trabalho é um conceito da Sociologia do trabalho e do gênero; o dado de horas é uma estatística oficial que exige fonte, ano e unidade. Em cada caso, a pergunta é a mesma: eu sei explicar este conceito em uma frase, sem a citação?</p>`},
      {tipo:"conexao", codigo:"F24", texto:"O que significa dizer que alguém “torna-se” mulher? Em F24, a fenomenologia e o existencialismo de Beauvoir explicam a frase que costuma ser usada como enfeite."},
      {tipo:"conexao", codigo:"S27", texto:"Por que certos trabalhos valem menos quando associados às mulheres? Em S27, gênero e feminismos ajudam a entender a divisão sexual do trabalho."},
      {tipo:"aula", tema:3, texto:"Na aula completa, a seção 3 compara o papel da coletânea no Enem, na UNICAMP, na FUVEST e na UFG — outra fronteira em que as leituras dos critérios divergem."}
    ],
    atividade:{ tipo:"aberta", id:"R03-E3-A1",
      enunciado:`<p>Compare as duas leituras sobre “repertório legitimado” apresentadas nesta etapa (prestígio e função). Em até 12 linhas: (1) diga qual delas se ajusta melhor à Cartilha do Enem 2026; (2) apoie sua escolha em duas evidências da fonte oficial; (3) reconheça um ponto forte da leitura que você não escolheu e um limite da sua.</p>`,
      material:`<p><strong>Posição 1 (modelo autoral):</strong> “Repertório bom é repertório de peso. Um filósofo clássico sempre vale mais que um filme, porque mostra cultura.”</p><p><strong>Posição 2 (modelo autoral):</strong> “Qualquer referência reconhecida serve, inclusive uma série ou uma experiência vivida, desde que eu explique como ela ajuda a entender o problema do tema.”</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — confunde legitimado, pertinente e produtivo ou atribui à cartilha regras que ela não traz.","1 — define os termos de modo parcial ou genérico.","2 — distingue com clareza legitimação, pertinência e uso produtivo, conforme a cartilha vigente."]},
        {nome:"Uso de evidências da fonte oficial", niveis:["0 — não usa evidência ou inventa afirmações atribuídas ao Inep.","1 — usa uma evidência ou cita a cartilha de forma vaga.","2 — usa duas evidências identificáveis (definição de repertório, crítica ao repertório de bolso, exemplos analisados)."]},
        {nome:"Relação entre evidência e conclusão", niveis:["0 — a conclusão não decorre das evidências.","1 — a relação existe, mas fica implícita.","2 — explica por que as evidências favorecem a leitura escolhida."]},
        {nome:"Consideração da outra leitura e dos limites", niveis:["0 — ignora a posição contrária.","1 — menciona a outra leitura sem reconhecer nela nenhum mérito.","2 — reconhece um ponto forte da outra leitura e um limite da própria."]}
      ],
      resposta_orientadora:`<p>Uma resposta bem fundamentada tende a favorecer a posição 2, porque a Cartilha 2026 define repertório de forma ampla (inclui fato, citação e experiência vivida relacionada ao tema), desestimula referências memorizadas e genéricas e trata como produtivos trechos com Constituição, literatura e cinema, enquanto classifica como ornamental uma citação de Aristóteles sem ligação com o problema. A posição 1 acerta ao valorizar precisão (autor, obra, conceito bem compreendido), mas erra ao fazer do prestígio uma garantia. A posição 2 precisa de um limite: experiência vivida e cultura pop só funcionam quando interpretadas e ligadas ao recorte; um resumo de enredo ou uma anedota não argumentam.</p>`,
      caminhos:["Defender a posição 2 com as evidências da cartilha, ressalvando a exigência de precisão.","Defender uma síntese: a fonte precisa ser verificável e precisa, mas o critério decisivo é a função argumentativa.","Defender a posição 1 parcialmente, mostrando que referências de alta precisão conceitual facilitam o uso produtivo, sem dizer que garantem nota."],
      erros_comuns:["Afirmar que a cartilha hierarquiza filosofia acima de cinema.","Citar tabelas de cursinho como se fossem o quadro oficial do Inep.","Tratar experiência vivida como sempre válida, sem condição de relação com o tema e de função argumentativa.","Escolher uma posição sem apresentar evidência."],
      bibliografia:[{ref:"INEP. A redação do Enem 2026: cartilha do participante. Brasília: Inep, 2026.", comentario:"Fonte primária do debate; leia a seção sobre repertório sociocultural e os comentários das redações."},{ref:"FIORIN, José Luiz. Argumentação. São Paulo: Contexto, 2015.", comentario:"Ajuda a entender argumento de autoridade e seus limites."}] },
    proximo:{ texto:"Na Etapa 4, você vai diagnosticar e reescrever um parágrafo inédito sobre outro tema, explicando como a referência sustenta a tese.", etapa:4 }
  },
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue reescrever um parágrafo decorativo inédito e justificar, por escrito, como a referência escolhida sustenta a tese e onde ela encontra limites.",
    blocos:[
      {tipo:"texto", html:`<h3>Leitura orientada de qualquer proposta</h3>
<ol>
<li><strong>Sublinhe o núcleo do problema</strong> (desafios, caminhos, impactos, perspectivas). Ele diz o que o texto precisa fazer.</li>
<li><strong>Circule o objeto e o grupo</strong> delimitados. Eles impedem que você escreva sobre o assunto em geral.</li>
<li><strong>Marque o lugar e o tempo</strong> (“no Brasil”, “na sociedade brasileira”). Referências estrangeiras são bem-vindas, desde que expliquem a realidade pedida.</li>
<li><strong>Só então escolha o repertório</strong>, perguntando: que causa, consequência ou contradição do recorte esta referência me ajuda a explicar?</li>
</ol>
<p>Os parágrafos deste módulo são modelos didáticos autorais e não foram avaliados pelo Inep. Redações oficialmente avaliadas com nota máxima, com comentários da banca, estão na própria Cartilha 2026, que reproduz textos do Enem 2025 (tema: “Perspectivas acerca do envelhecimento na sociedade brasileira”). Nenhum modelo garante nota.</p>`},
      {tipo:"texto", html:`<h3>Argumento e contra-argumento: cultura pop vale como repertório?</h3>
<p><strong>Argumento:</strong> a Cartilha 2026 analisa como produtivo um trecho que usa o filme <em>A substância</em>; o que pesa é a interpretação correta e a função no argumento, não a origem erudita da referência.</p>
<p><strong>Contra-argumento:</strong> obras populares convidam ao resumo do enredo e ao elogio (“o filme mostra de forma emocionante…”), que não argumentam. Além disso, uma série pouco conhecida exige que o próprio texto a apresente com clareza.</p>
<p><strong>Síntese possível:</strong> a origem da referência não decide; decide o trabalho que você faz com ela. Uma obra popular bem interpretada vale mais que um clássico apenas citado.</p>`},
      {tipo:"texto", html:`<h3>Repertório conferido, com o que cada referência explica</h3>
<table>
<thead><tr><th>Referência</th><th>O que ela ajuda a explicar</th><th>Cuidado</th></tr></thead>
<tbody>
<tr><td>Simone de Beauvoir, <em>O segundo sexo</em> (1949)</td><td>Expectativas de gênero aprendidas socialmente.</td><td>Explique a frase; ela não fala sozinha de trabalho doméstico.</td></tr>
<tr><td>Helena Hirata e Danièle Kergoat, “Novas configurações da divisão sexual do trabalho” (2007)</td><td>Separação e hierarquia entre trabalhos associados a homens e a mulheres.</td><td>Apresente os dois princípios, não só o nome do conceito.</td></tr>
<tr><td>IBGE, PNAD Contínua 2022, módulo “Outras formas de trabalho”</td><td>Desigualdade de horas dedicadas a afazeres domésticos e cuidados.</td><td>Dado tem fonte, ano e unidade; não arredonde a ponto de distorcer.</td></tr>
<tr><td>Constituição de 1988, art. 196</td><td>Saúde como direito de todos e dever do Estado.</td><td>Cite o artigo e mostre a distância entre direito e prática no recorte.</td></tr>
<tr><td>George Orwell, <em>1984</em> (1949)</td><td>Controle da informação por um poder central.</td><td>Analogia com limites quando a desinformação é descentralizada.</td></tr>
</tbody></table>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Uma fórmula de controle para cada parágrafo: <strong>tese do parágrafo</strong> → <strong>referência</strong> (com autor, obra ou fonte e ano) → <strong>explicação</strong> (o que ela significa) → <strong>vínculo</strong> (o que ela mostra sobre o recorte). Se faltar a explicação ou o vínculo, a referência ainda é enfeite.</p>`},
      {tipo:"olhar", rotulo:"Desafio do Rodrigo", html:`<p>Pegue uma referência que você costuma usar em qualquer tema. Escreva, para dois temas diferentes, a frase de vínculo de cada um. Se as duas frases ficarem iguais, a referência é de bolso; se precisarem ser diferentes, você começou a usá-la de verdade. Critério: a frase de vínculo deve citar uma palavra do recorte de cada tema.</p>`},
      {tipo:"conexao", codigo:"R10", texto:"Desinformação sobre saúde é tema de comportamento e mídia: em R10, o eixo de saúde pública e cultura oferece repertórios para esse recorte."},
      {tipo:"conexao", codigo:"R11", texto:"Trabalho de cuidado, renda e desigualdade se cruzam: em R11, o eixo de trabalho e desigualdade amplia o tema dos dois parágrafos do recurso."},
      {tipo:"conexao", codigo:"R09", texto:"Quando o recorte envolve direitos de um grupo, como mulheres, idosos ou povos tradicionais, R09 mostra como cidadania e inclusão viram argumento."},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"INEP. A redação do Enem 2026: cartilha do participante. Brasília: Inep, 2026.", comentario:"Documento oficial vigente: níveis da Competência 2, definição de repertório, crítica ao repertório de bolso e redações do Enem 2025 comentadas.", url:"https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/cartilha_enem_2026.pdf"},
        {ref:"HIRATA, Helena; KERGOAT, Danièle. Novas configurações da divisão sexual do trabalho. Cadernos de Pesquisa, v. 37, n. 132, p. 595-609, set./dez. 2007.", comentario:"Artigo curto e acessível que apresenta os princípios de separação e hierarquia usados no parágrafo B."},
        {ref:"BEAUVOIR, Simone de. O segundo sexo. Tradução de Sérgio Milliet. Rio de Janeiro: Nova Fronteira (edição brasileira em dois volumes).", comentario:"Leia o início do segundo volume para entender o contexto da frase mais citada da obra, publicada originalmente em 1949."},
        {ref:"KOCH, Ingedore Villaça; ELIAS, Vanda Maria. Ler e escrever: estratégias de produção textual. São Paulo: Contexto.", comentario:"Mostra como conhecimentos de mundo e intertextualidade entram no projeto de dizer de um texto argumentativo."},
        {ref:"FIORIN, José Luiz. Argumentação. São Paulo: Contexto, 2015.", comentario:"Útil para distinguir argumento de autoridade, exemplo e analogia, e para reconhecer seus limites."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"R03-E4-A1",
      enunciado:`<p>Leia a proposta e o parágrafo abaixo. Em seguida: (1) diagnostique o problema do uso do repertório; (2) reescreva o parágrafo, mantendo ou trocando a referência; (3) em duas ou três frases, explique como a referência sustenta a sua tese e indique um limite dela.</p>`,
      material:`<p><strong>Proposta hipotética (autoral, não é tema oficial):</strong> “Caminhos para enfrentar a desinformação sobre vacinas no Brasil”.</p><p><strong>Parágrafo (modelo didático autoral):</strong> “No livro 1984, de George Orwell, a sociedade vive sob o controle do Grande Irmão. Da mesma forma, hoje vivemos em um mundo de mentiras, em que as pessoas acreditam em tudo o que veem. Isso acontece também com as vacinas, que são muito importantes para a saúde. Por isso, é necessário combater a desinformação no Brasil.”</p>`,
      criterios:[
        {nome:"Atendimento ao recorte", niveis:["0 — o parágrafo reescrito trata de mentira ou tecnologia em geral, sem vacinas.","1 — menciona vacinas, mas não discute desinformação nem caminhos para enfrentá-la.","2 — trabalha desinformação sobre vacinas no Brasil e aponta um caminho de enfrentamento."]},
        {nome:"Função do repertório", niveis:["0 — a referência continua decorativa.","1 — há explicação da referência, mas o vínculo com a tese é vago.","2 — a referência é explicada e usada para sustentar uma causa, consequência ou contradição do recorte."]},
        {nome:"Precisão da referência", niveis:["0 — atribui à obra ou à fonte algo que ela não diz ou inventa dados.","1 — referência correta, mas imprecisa (sem obra, ano ou fonte quando necessários).","2 — referência correta e precisa; dados só com fonte e ano que o estudante saiba confirmar."]},
        {nome:"Limite e contra-argumento", niveis:["0 — não reconhece nenhum limite.","1 — aponta um limite genérico (“toda analogia é imperfeita”).","2 — aponta um limite específico, como a diferença entre censura estatal centralizada e desinformação descentralizada."]}
      ],
      resposta_orientadora:`<p>Diagnóstico: Orwell é legítimo e a vigilância de <em>1984</em> é conhecida, mas o parágrafo usa a obra para dizer apenas que “vivemos em um mundo de mentiras”, fórmula que serviria a qualquer tema; não há explicação nem vínculo com vacinas. Uma reescrita possível mantém Orwell e transforma o limite em argumento: em <em>1984</em>, o Ministério da Verdade reescreve registros para que o poder central controle o que se considera verdadeiro; a desinformação sobre vacinas, ao contrário, circula de forma descentralizada, por muitos emissores. Por isso, o caminho não é só um órgão que “corrija” a verdade, mas educação midiática e comunicação pública de saúde com fontes verificáveis. Outra via troca a referência pelo art. 196 da Constituição, mostrando que a garantia da saúde depende também de informação confiável sobre imunização.</p>`,
      caminhos:["Manter Orwell e usar a diferença entre controle centralizado e desinformação descentralizada como argumento.","Trocar por um marco legal pertinente, como o art. 196 da Constituição, ligando direito à saúde e informação confiável.","Usar dados oficiais de cobertura vacinal, desde que com fonte e ano conferidos, para mostrar a consequência do problema."],
      erros_comuns:["Trocar a referência por outra igualmente decorativa.","Inventar estatísticas ou atribuir números a instituições sem conferir.","Resumir o enredo de 1984 sem ligá-lo às vacinas.","Sair do recorte e falar de redes sociais em geral."],
      bibliografia:[{ref:"ORWELL, George. 1984. Publicado originalmente em 1949 (várias edições brasileiras).", comentario:"Leia os capítulos sobre o Ministério da Verdade antes de usar a obra como analogia."},{ref:"BRASIL. Constituição da República Federativa do Brasil de 1988, art. 196.", comentario:"Base para relacionar direito à saúde e políticas públicas."}] },
    proximo:{ texto:"Pratique no banco as questões de R03 de demanda 3 e 4 (por exemplo, R03-Q21, R03-Q27 e R03-Q41) e siga para R04, sobre projeto de texto e tese." }
  }
  ],
  destino_secoes:{
    "1":"Etapa 2: níveis da Competência 2 reapresentados em paráfrase da Cartilha 2026; bloco aula não usado para esta seção porque sua tabela de repertório por nível não consta da fonte oficial (ver editorial).",
    "2":"Etapa 1: decomposição da frase-tema no exemplo resolvido e bloco aula (tema 2); Etapa 4: leitura orientada de proposta.",
    "3":"Etapa 2: confusão frequente entre usar e copiar a coletânea; Etapa 3: bloco aula (tema 3) sobre diferenças entre bancas.",
    "4":"Etapa 2: tabela comparativa de fuga, tangenciamento e abordagem completa, exemplo “Como ler o comando” e bloco aula (tema 4).",
    "5":"Núcleo do piloto: Etapa 1 (uso produtivo × decorativo), Etapa 2 (recurso R03-marcacoes e bloco aula tema 5), Etapa 3 (debate sobre legitimação) e Etapa 4 (repertório conferido).",
    "6":"Etapa 1: vocabulário indispensável com seis termos; o glossário integral permanece na aula completa.",
    "7":"Etapa 4: bibliografia comentada com obras conferidas; as citações literais do dossiê não foram reproduzidas por falta de página e edição verificáveis; as perguntas de reflexão inspiraram a atividade da Etapa 3."
  },
  fontes:[
    {ref:"INEP. A redação do Enem 2026: cartilha do participante. Brasília: Inep, 18/09/2026.", url:"https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/cartilha_enem_2026.pdf", uso:"Níveis da Competência 2 (p. 27), definição de repertório e repertório de bolso (p. 15–22), tangenciamento e fuga (p. 25), cópia e contagem de linhas (p. 8–9); conferido por leitura automatizada do PDF em 31/12/2026."},
    {ref:"Agência Gov / MEC. Enem 2026: cartilha da redação está disponível, 18/09/2026.", url:"https://agenciagov.ebc.com.br/noticias/202609/enem-2026-cartilha-da-redacao-esta-disponivel-1", uso:"Data de publicação da cartilha e casos de nota zero."},
    {ref:"IBGE, Agência de Notícias. Em 2022, mulheres dedicaram 9,6 horas por semana a mais do que os homens aos afazeres domésticos ou ao cuidado de pessoas (PNAD Contínua, Outras formas de trabalho), 11/08/2023.", url:"https://agenciadenoticias.ibge.gov.br/en/agencia-news/37632-in-2022-women-dedicated-more-9-6-weekly-hours-than-men-to-household-tasks-and-care-of-persons.html", uso:"Dado de 21,3 e 11,7 horas semanais usado no parágrafo B e na atividade da Etapa 1."},
    {ref:"HIRATA, H.; KERGOAT, D. Novas configurações da divisão sexual do trabalho. Cadernos de Pesquisa, v. 37, n. 132, 2007.", url:"https://seer.ufu.br/index.php/neguem/article/download/31674/pdf/147629", uso:"Referência bibliográfica conferida por citação em artigo acadêmico; o texto integral (SciELO) não abriu neste ambiente."},
    {ref:"Descomplica. Gabarito Enem 2015, 1º dia, questão 42 (trecho de O segundo sexo).", url:"https://descomplica.com.br/gabarito-enem/questoes/2015/primeiro-dia/ninguem-nasce-mulher-torna-se-mulher-nenhum-destino-biologico-psiquico-economico-define-a-forma/", uso:"Forma da frase de Beauvoir em português, tal como usada no Enem 2015 (fonte secundária)."},
    {ref:"Estratégia Vestibulares. Temas de redação da Fuvest nos últimos anos.", url:"https://vestibulares.estrategia.com/portal/materias/redacao/temas-redacao-vestibular-fuvest-ultimos-anos/", uso:"Conferência dos títulos de temas da FUVEST citados na aula e nas questões (fonte secundária)."}
  ]
};
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["R03-marcacoes"]=function(caixa,api){
  var ROT={tese:"Tese",referencia:"Referência",explicacao:"Explicação",vinculo:"Vínculo com o argumento",problema:"Problema"};
  var SIG={tese:"T",referencia:"R",explicacao:"E",vinculo:"V",problema:"!"};
  var PA=[
    {f:"referencia",t:"Segundo a filósofa Simone de Beauvoir, “ninguém nasce mulher: torna-se mulher”.",n:"Referência legítima e ligada a gênero, mas sem obra, data nem explicação."},
    {f:"problema",lacuna:true,t:"Falta explicação: o parágrafo não diz o que a frase significa."},
    {f:"problema",t:"Dessa forma, percebe-se que as mulheres enfrentam muitos problemas na sociedade brasileira.",n:"Vínculo só aparente: “Dessa forma” anuncia uma consequência que a citação não sustenta, e a frase fala do assunto em geral."},
    {f:"problema",t:"Elas cuidam da casa, dos filhos e dos idosos e, muitas vezes, não recebem nada por isso, o que é muito injusto.",n:"Afirmação pertinente, mas sem dado, fonte ou ligação com a citação."},
    {f:"tese",t:"Portanto, é preciso valorizar o trabalho de cuidado realizado pela mulher no Brasil.",n:"A ideia central só aparece no fim e repete o tema, sem dizer qual é o desafio."}
  ];
  var PB=[
    {f:"tese",t:"A invisibilidade do trabalho de cuidado no Brasil se apoia, antes de tudo, na crença de que cuidar seria uma vocação natural feminina, e não um trabalho.",n:"Tese do parágrafo: nomeia um desafio específico do recorte."},
    {f:"referencia",t:"As sociólogas Helena Hirata e Danièle Kergoat descrevem a divisão sexual do trabalho por dois princípios: separação, segundo o qual haveria tarefas “de homem” e “de mulher”, e hierarquia, segundo o qual as tarefas associadas aos homens valeriam mais.",n:"Referência apresentada com autoras e com o conteúdo do conceito."},
    {f:"explicacao",t:"Quando o cuidado é classificado como atributo feminino, deixa de ser visto como esforço que exige tempo e competência e passa a parecer simples expressão de afeto; por isso não é contado, pago nem dividido.",n:"Explica o mecanismo: liga o conceito à invisibilidade."},
    {f:"referencia",t:"Os números confirmam essa lógica: em 2022, segundo a PNAD Contínua do IBGE, as mulheres dedicaram em média 21,3 horas semanais a afazeres domésticos ou cuidados de pessoas, contra 11,7 horas dos homens.",n:"Segunda referência (dado com fonte, ano e unidade) que confirma a explicação."},
    {f:"vinculo",t:"Assim, enfrentar a invisibilidade exige mais do que elogiar as cuidadoras: é preciso desfazer a hierarquia que torna esse trabalho menos digno de reconhecimento público.",n:"Vínculo: volta à tese e indica o que o argumento exige."}
  ];
  var PS=[
    {f:"tese",t:"Um dos obstáculos para reconhecer o trabalho de cuidado no Brasil é a ideia de que cuidar faz parte da “natureza” feminina.",n:"A tese do parágrafo passa para o início e nomeia um desafio."},
    {f:"referencia",t:"Simone de Beauvoir, em O segundo sexo (1949), afirma que “ninguém nasce mulher: torna-se mulher”,",n:"A mesma citação, agora com obra e data."},
    {f:"explicacao",t:"isto é, aquilo que se espera das mulheres é aprendido socialmente, e não determinado pela biologia. Se a dedicação ao cuidado é ensinada desde a infância como parte do que é “ser mulher”, ela passa a parecer espontânea — e o que parece espontâneo raramente é tratado como trabalho que merece tempo, remuneração ou divisão.",n:"Explica a frase e mostra como ela produz a invisibilidade."},
    {f:"vinculo",t:"Logo, a invisibilidade não decorre da falta de esforço das cuidadoras, mas de uma construção social que transforma trabalho em suposto instinto, e é essa construção que escolas e políticas públicas precisam enfrentar.",n:"Vínculo com o argumento e ponte para a proposta de intervenção."}
  ];
  var MIN=30;
  api.estilo("vx-R03-marcacoes",
    ".vx-R03-box{max-width:100%;overflow-wrap:anywhere}"+
    ".vx-R03-aviso{font-size:.9em;border-left:4px solid var(--ouro);padding:.4em .7em;margin:0 0 .8em;background:rgba(184,137,45,.08)}"+
    ".vx-R03-ctrl{display:flex;flex-wrap:wrap;gap:.6em;align-items:center;margin:0 0 .8em}"+
    ".vx-R03-ctrl button,.vx-R03-rees button{font:inherit;padding:.5em .9em;border:2px solid var(--tinta);border-radius:6px;background:var(--papel);color:var(--tinta);cursor:pointer;min-height:44px}"+
    ".vx-R03-ctrl button[aria-pressed=true]{background:var(--tinta);color:var(--papel)}"+
    ".vx-R03-ctrl select{font:inherit;padding:.4em;min-height:44px;max-width:100%}"+
    ".vx-R03-box button:focus-visible,.vx-R03-box select:focus-visible,.vx-R03-box textarea:focus-visible,.vx-R03-box input:focus-visible{outline:3px solid var(--ouro);outline-offset:2px}"+
    ".vx-R03-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:1em}"+
    ".vx-R03-par{border:1px solid var(--linha);border-radius:8px;padding:.8em;background:var(--papel)}"+
    ".vx-R03-par h4{margin:0 0 .5em;color:var(--tinta)}"+
    ".vx-R03-par p{margin:0;line-height:1.7}"+
    ".vx-R03-rot{display:inline-block;font-size:.72em;font-weight:700;text-transform:uppercase;letter-spacing:.03em;border:1.5px solid currentColor;border-radius:4px;padding:0 .35em;margin:0 .25em 0 .1em;line-height:1.5;vertical-align:.1em;color:var(--tinta);background:var(--papel)}"+
    ".vx-R03-on .vx-R03-seg{padding:.05em .1em;border-bottom-width:3px;border-bottom-color:var(--tinta)}"+
    ".vx-R03-on .vx-R03-seg[data-f=tese]{background:rgba(40,90,170,.14);border-bottom-style:solid;border-bottom-color:var(--et2)}"+
    ".vx-R03-on .vx-R03-seg[data-f=referencia]{background:rgba(110,60,160,.13);border-bottom-style:double;border-bottom-color:var(--et3)}"+
    ".vx-R03-on .vx-R03-seg[data-f=explicacao]{background:rgba(40,130,80,.13);border-bottom-style:dotted;border-bottom-color:var(--et1)}"+
    ".vx-R03-on .vx-R03-seg[data-f=vinculo]{background:rgba(184,137,45,.18);border-bottom-style:solid;border-bottom-color:var(--et4)}"+
    ".vx-R03-on .vx-R03-seg[data-f=problema]{background:rgba(180,40,30,.10);border-bottom-style:dashed;border-bottom-color:#a3261b}"+
    ".vx-R03-seg[data-f=tese] .vx-R03-rot{color:var(--et2)}.vx-R03-seg[data-f=referencia] .vx-R03-rot{color:var(--et3)}"+
    ".vx-R03-seg[data-f=explicacao] .vx-R03-rot{color:var(--et1)}.vx-R03-seg[data-f=vinculo] .vx-R03-rot{color:var(--tinta);border-color:var(--et4)}"+
    ".vx-R03-seg[data-f=problema] .vx-R03-rot{color:#a3261b}"+
    ".vx-R03-lac{font-style:italic;font-size:.9em}"+
    ".vx-R03-esmaecido{opacity:.45}"+
    ".vx-R03-notas{margin:.6em 0 0;padding-left:1.2em;font-size:.9em}"+
    ".vx-R03-notas li{margin:.25em 0}"+
    ".vx-R03-leg{display:flex;flex-wrap:wrap;gap:.4em .8em;list-style:none;padding:0;margin:.2em 0 .8em;font-size:.9em}"+
    ".vx-R03-rees{margin-top:1.2em;border-top:1px solid var(--linha);padding-top:1em}"+
    ".vx-R03-rees label{display:block;font-weight:700;margin-bottom:.3em}"+
    ".vx-R03-rees textarea{width:100%;box-sizing:border-box;min-height:9em;font:inherit;padding:.6em;border:1px solid var(--tinta);border-radius:6px}"+
    ".vx-R03-chk{list-style:none;padding:0;margin:.6em 0}"+
    ".vx-R03-chk li{margin:.3em 0}.vx-R03-chk label{display:inline;font-weight:400}"+
    ".vx-R03-chk input{width:1.2em;height:1.2em;vertical-align:-.15em;margin-right:.4em}"+
    ".vx-R03-msg{font-weight:700;color:var(--tinta)}"+
    ".vx-R03-sol{margin-top:1em;border:2px solid var(--ouro);border-radius:8px;padding:.8em}"+
    ".vx-R03-sua{border-left:4px solid var(--linha);margin:.6em 0;padding:.3em .8em;white-space:pre-wrap}"+
    (api.movimentoReduzido?"":".vx-R03-seg{transition:background-color .2s}")+
    "@media print{.vx-R03-ctrl,.vx-R03-rees button{display:none}}"
  );
  var estado={on:false,filtro:"todas"};
  var box=api.el("div","vx-R03-box");
  box.appendChild(api.el("p","vx-R03-aviso","Modelo didático autoral, escrito para este site sobre o tema do Enem 2023 (“Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil”). Não são redações avaliadas pelo Inep e não indicam nota."));
  var ctrl=api.el("div","vx-R03-ctrl");
  var bt=api.botao("Ativar marcações",function(){estado.on=!estado.on;desenhar();api.anunciar(estado.on?"Marcações ativadas: cada trecho recebeu um rótulo em texto.":"Marcações desativadas.");});
  bt.setAttribute("aria-pressed","false");
  ctrl.appendChild(bt);
  var idSel="vx-R03-filtro-"+Math.random().toString(36).slice(2,8);
  var lab=api.el("label",null,"Destacar: ");lab.setAttribute("for",idSel);
  var sel=document.createElement("select");sel.id=idSel;
  [["todas","todas as funções"],["tese","só tese"],["referencia","só referência"],["explicacao","só explicação"],["vinculo","só vínculo"],["problema","só problemas"]].forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];sel.appendChild(op);});
  sel.disabled=true;
  sel.addEventListener("change",function(){estado.filtro=sel.value;desenhar();api.anunciar("Destaque: "+sel.options[sel.selectedIndex].text+".");});
  ctrl.appendChild(lab);ctrl.appendChild(sel);
  box.appendChild(ctrl);
  var leg=api.el("ul","vx-R03-leg");leg.setAttribute("aria-label","Legenda das marcações");
  box.appendChild(leg);
  var grade=api.el("div","vx-R03-grade");box.appendChild(grade);
  function paragrafo(titulo,segs,sempre){
    var art=api.el("section","vx-R03-par");
    art.appendChild(api.el("h4",null,titulo));
    var p=api.el("p",(estado.on||sempre)?"vx-R03-on":null);
    var notas=api.el("ol","vx-R03-notas");
    var mostrar=estado.on||sempre;
    segs.forEach(function(s,i){
      if(s.lacuna&&!mostrar)return;
      var sp=api.el("span","vx-R03-seg"+(s.lacuna?" vx-R03-lac":""));
      sp.setAttribute("data-f",s.f);
      if(mostrar){
        if(estado.filtro!=="todas"&&estado.filtro!==s.f&&!sempre)sp.className+=" vx-R03-esmaecido";
        var r=api.el("span","vx-R03-rot","["+SIG[s.f]+"] "+ROT[s.f]+":");
        sp.appendChild(r);
      }
      sp.appendChild(document.createTextNode(s.t));
      p.appendChild(sp);
      if(i<segs.length-1)p.appendChild(document.createTextNode(" "));
      if(mostrar&&s.n&&(sempre||estado.filtro==="todas"||estado.filtro===s.f))notas.appendChild(api.el("li",null,ROT[s.f]+" — "+s.n));
    });
    art.appendChild(p);
    if(mostrar&&notas.childNodes.length)art.appendChild(notas);
    return art;
  }
  function desenhar(){
    bt.textContent=estado.on?"Desativar marcações":"Ativar marcações";
    bt.setAttribute("aria-pressed",estado.on?"true":"false");
    sel.disabled=!estado.on;
    leg.textContent="";
    if(estado.on){["tese","referencia","explicacao","vinculo","problema"].forEach(function(f){var li=api.el("li");var r=api.el("span","vx-R03-rot","["+SIG[f]+"] "+ROT[f]);var w=api.el("span","vx-R03-seg");w.setAttribute("data-f",f);w.appendChild(r);li.appendChild(w);leg.appendChild(li);});leg.className="vx-R03-leg vx-R03-on";leg.hidden=false;}else{leg.hidden=true;}
    grade.textContent="";
    grade.appendChild(paragrafo("Parágrafo A",PA,false));
    grade.appendChild(paragrafo("Parágrafo B",PB,false));
  }
  // Reescrita
  var rees=api.el("div","vx-R03-rees");
  rees.appendChild(api.el("h4",null,"Sua vez: reescreva o parágrafo A"));
  rees.appendChild(api.el("p",null,"Mantenha o tema e, se quiser, a citação de Beauvoir. Faça a referência trabalhar: escreva a tese do parágrafo, apresente a referência, explique o que ela significa e ligue-a à invisibilidade do cuidado. A solução comentada abre depois que você escrever pelo menos "+MIN+" palavras."));
  var idTa="vx-R03-ta-"+Math.random().toString(36).slice(2,8);
  var lt=api.el("label",null,"Reescrita do parágrafo A");lt.setAttribute("for",idTa);rees.appendChild(lt);
  var ta=document.createElement("textarea");ta.id=idTa;ta.rows=7;
  var salvo=api.ler("reescrita");if(typeof salvo==="string")ta.value=salvo;
  rees.appendChild(ta);
  var cont=api.el("p",null,"");cont.id=idTa+"-cont";ta.setAttribute("aria-describedby",cont.id);rees.appendChild(cont);
  var chk=api.el("ul","vx-R03-chk");chk.setAttribute("aria-label","Confira sua reescrita");
  var marc=api.ler("checklist")||{};
  [["tese","Escrevi a tese do parágrafo, ligada ao recorte."],["referencia","Apresentei a referência com autor ou fonte."],["explicacao","Expliquei o que a referência significa."],["vinculo","Mostrei o que ela prova sobre a invisibilidade do cuidado."]].forEach(function(c){
    var li=api.el("li");var id=idTa+"-"+c[0];var cb=document.createElement("input");cb.type="checkbox";cb.id=id;cb.checked=!!marc[c[0]];
    cb.addEventListener("change",function(){marc[c[0]]=cb.checked;api.salvar("checklist",marc);});
    var l=api.el("label",null,c[1]);l.setAttribute("for",id);li.appendChild(cb);li.appendChild(l);chk.appendChild(li);});
  rees.appendChild(chk);
  var msg=api.el("p","vx-R03-msg","");msg.setAttribute("role","status");
  var solArea=api.el("div");
  function palavras(){return ta.value.trim().split(/\s+/).filter(Boolean).length;}
  var avisado=false;
  function atualizar(){var n=palavras();cont.textContent=n+(n===1?" palavra":" palavras")+(n<MIN?" (faltam "+(MIN-n)+" para abrir a solução)":" — solução disponível");if(n>=MIN&&!avisado){avisado=true;api.anunciar("Você já pode abrir a solução comentada.");}}
  ta.addEventListener("input",function(){api.salvar("reescrita",ta.value);atualizar();});
  var bs=api.botao("Ver solução comentada",function(){
    var n=palavras();
    if(n<MIN){msg.textContent="Escreva pelo menos "+MIN+" palavras antes de ver a solução (agora: "+n+").";ta.focus();return;}
    msg.textContent="";mostrarSolucao(true);api.salvar("solucao",true);
  });
  rees.appendChild(bs);rees.appendChild(msg);rees.appendChild(solArea);
  function mostrarSolucao(focar){
    solArea.textContent="";
    var s=api.el("div","vx-R03-sol");s.setAttribute("tabindex","-1");
    s.appendChild(api.el("h4",null,"Solução comentada (uma reescrita possível, não a única)"));
    var sua=api.el("div");sua.appendChild(api.el("p",null,"Sua versão:"));sua.appendChild(api.el("blockquote","vx-R03-sua",ta.value.trim()));s.appendChild(sua);
    s.appendChild(paragrafo("Reescrita comentada do parágrafo A",PS,true));
    var ul=api.el("ul");
    ["A citação é a mesma do parágrafo A: o que mudou foi o trabalho feito com ela.","A tese do parágrafo vem primeiro e nomeia um desafio do recorte, em vez de repetir o tema no fim.","A explicação traduz a frase de Beauvoir e mostra o mecanismo que produz a invisibilidade.","Compare com a sua: se faltou explicação ou vínculo, acrescente a frase que diz o que a referência prova sobre o recorte."].forEach(function(t){ul.appendChild(api.el("li",null,t));});
    s.appendChild(ul);solArea.appendChild(s);
    if(focar){s.focus();api.anunciar("Solução comentada exibida abaixo da sua reescrita.");}
  }
  box.appendChild(rees);
  caixa.appendChild(box);
  desenhar();atualizar();
  if(api.ler("solucao")===true&&palavras()>=MIN)mostrarSolucao(false);
};
