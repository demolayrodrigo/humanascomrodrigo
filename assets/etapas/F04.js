/* Humanas com Rodrigo — F04 (Platão: Teoria do Conhecimento e Metafísica) em quatro etapas.
   Piloto editorial de 31/12/2026, versão 1. Conteúdo próprio de cada etapa; a teoria completa continua na aula (âncoras #tema1…#tema7).
   Citações: só traduções próprias curtas, marcadas; o restante é paráfrase identificada. */
(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["F04"]={
  codigo:"F04", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar Platão na Atenas do século IV a.C., depois da condenação de Sócrates (399 a.C.), em disputa com os sofistas e com o impasse entre Heráclito e Parmênides, e localizar o Sol, a Linha e a Caverna nos Livros VI e VII da República.",
    conceituar:"Definir dóxa, epistéme, sensível, inteligível, Ideia (eîdos), eikasía, pístis, diánoia, nóesis e periagogé, distinguindo opinião verdadeira de conhecimento.",
    problematizar:"Se uma opinião pode ser verdadeira, o que falta a ela para ser conhecimento, e até onde uma imagem como a da caverna, ou uma analogia com telas e redes, consegue explicar essa diferença sem distorcê-la?",
    relacionar:"Ligar Platão à condenação de Sócrates (F03), à crítica aristotélica do dualismo (F06), ao rei-filósofo e à crítica da democracia (F05) e à sociedade em rede (S12), comparando leituras que divergem sobre os \"dois mundos\" e sobre a correspondência entre Caverna e Linha.",
    resolver:"Identificar no comando qual objeto o observador apreende (imagem, coisa sensível, objeto matemático ou Ideia) e como o apreende (por aparência, por hipótese com figuras ou por dialética), e só então nomear o grau da Linha."
  },
  etapas:[
  /* ───────────── ETAPA 1 ───────────── */
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue explicar com um exemplo a diferença entre opinião verdadeira e conhecimento e identificar, no desenho da caverna, o que o observador toma por realidade em cada passo.",
    blocos:[
      {tipo:"texto", html:`<h3>Uma situação de todo dia</h3>
<p>Duas estudantes acertam a mesma questão. A primeira lembrou que, numa lista parecida, a resposta era “C”. A segunda refez o raciocínio e consegue explicar por que a resposta só pode ser aquela. No boletim, as duas valem o mesmo ponto. Para Platão, porém, elas estão em situações diferentes: a primeira tem uma <strong>opinião verdadeira</strong>; a segunda começa a ter <strong>conhecimento</strong>, porque sabe dar a razão do que afirma.</p>
<p>No diálogo <em>Mênon</em> (97a–98a), Sócrates usa um exemplo parecido (em paráfrase): quem acerta o caminho para a cidade de Larissa por ouvir dizer chega lá tanto quanto quem conhece a estrada; mas a opinião, se não estiver “amarrada” por um raciocínio sobre a causa, foge com facilidade. Essa diferença entre <strong>acertar</strong> e <strong>saber por quê</strong> é a porta de entrada deste módulo.</p>`},
      {tipo:"texto", html:`<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Dóxa</strong> (opinião): juízo que pode ser verdadeiro ou falso, mas é instável, porque não sabe justificar-se.</li>
<li><strong>Epistéme</strong> (ciência, conhecimento): saber que dá conta de suas razões e se refere ao que não muda.</li>
<li><strong>Sensível</strong>: o que percebemos pelos sentidos, sempre em mudança.</li>
<li><strong>Inteligível</strong>: o que só o pensamento alcança, como a igualdade em si ou a justiça em si.</li>
<li><strong>Ideia ou Forma</strong> (<em>eîdos</em>, <em>idéa</em>): para Platão, a realidade inteligível que serve de modelo às coisas sensíveis. Não é um pensamento dentro da cabeça.</li>
<li><strong>Eikasía</strong>: o grau mais baixo da opinião, que toma imagens, sombras e reflexos pela própria coisa.</li>
</ul>`},
      {tipo:"visual", id:"F04-caverna", titulo:"A caverna em quatro passos (ilustração didática original)",
        pergunta:"Em qual passo o observador descobre pela primeira vez que aquilo que via era imagem de outra coisa?",
        observar:"Comece no passo 1, que mostra só o que os prisioneiros conseguem ver, e avance um passo por vez. Repare no que aparece de novo e na pergunta que acompanha cada passo.",
        acao:"Escolha o passo e escreva em uma frase o que o observador passa a saber nele que não sabia antes.",
        devolutiva:"É no passo 2: ao ver os objetos carregados atrás do muro, o observador entende que as sombras dependiam deles. Antes disso, nada no que ele via indicava que havia outra coisa por trás. No passo 3 ele conhece a fonte de luz que produz as sombras, e no passo 4 sai do recinto iluminado pelo fogo. Repare que a descoberta não acontece olhando melhor para as sombras: exige voltar-se para outra direção, que é o que Platão chama de conversão (periagogé).",
        texto_alternativo:`<p>Ilustração didática original, não é documento de época; foi montada a partir da descrição de Platão em República VII, 514a–517a. Corte lateral de uma caverna subterrânea, revelado em quatro passos.</p>
<p>Passo 1: três prisioneiros sentados no chão, acorrentados, voltados para a parede do fundo, à direita. Na parede aparecem duas sombras escuras, uma com forma de jarro e outra com forma de cavalo. Rótulos: “Sombras” e “Prisioneiros acorrentados”.</p>
<p>Passo 2: atrás dos prisioneiros surge um muro baixo e, atrás do muro, duas pessoas que passam carregando acima da cabeça um jarro e a figura de um cavalo. Rótulos: “Muro baixo” e “Objetos carregados”.</p>
<p>Passo 3: mais atrás e mais acima, sobre uma saliência de pedra, aparece um fogo. Linhas tracejadas ligam o fogo aos objetos e os objetos às sombras na parede. Rótulo: “Fonte de luz: fogo”.</p>
<p>Passo 4: abre-se uma passagem íngreme que sobe até a superfície. Uma pessoa sobe por ela. Lá fora aparecem o céu, uma árvore, uma poça com reflexo e o sol. Rótulos: “Saída”, “Reflexo na água” e “Sol”.</p>
<p>Cada passo traz uma pergunta sobre o que muda no conhecimento de quem observa.</p>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p><strong>Analogia</strong>: a caverna lembra um teatro de sombras ou uma sala de cinema, em que vemos projeções e não as coisas. <strong>Limites</strong>: no cinema, a plateia sabe que está diante de projeções e pode sair quando quiser; os prisioneiros não sabem e estão presos desde a infância. Além disso, para Platão a saída não leva a outra tela, mas a um grau mais alto de realidade.</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Situação</strong>: um torcedor diz que o atacante do seu time “é o melhor do campeonato” depois de assistir só a vídeos curtos com os gols dele. Por coincidência, as estatísticas da temporada confirmam a afirmação. Ele tem conhecimento, no sentido de Platão?</p>
<ol>
<li><strong>O que ele afirma é verdadeiro?</strong> Sim, por hipótese, as estatísticas confirmam.</li>
<li><strong>Em que ele se apoia?</strong> Em recortes, imagens escolhidas por outras pessoas, e não no exame do conjunto.</li>
<li><strong>Ele sabe dar a razão?</strong> Não: se alguém mostrar outro vídeo, ele não teria como decidir.</li>
<li><strong>Conclusão</strong>: é uma opinião verdadeira, e não epistéme. Acertar não basta; falta a justificação que torna o juízo estável.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Dóxa não quer dizer “opinião falsa”. Uma opinião pode ser verdadeira e continuar sendo opinião. Questões costumam oferecer “a dóxa é sempre um erro” como alternativa atraente. O critério de Platão não é o acerto, mas a capacidade de justificar e o tipo de objeto a que o juízo se refere.</p>`},
      {tipo:"aula", tema:4, texto:"Na aula completa, a seção 4 apresenta a Linha Dividida, com os quatro graus entre dóxa e epistéme, seus objetos e seus métodos."}
    ],
    atividade:{ tipo:"objetiva", id:"F04-E1-A1",
      enunciado:`<p>Duas estudantes acertam a mesma questão de geometria. Ana lembrou que o gabarito de uma lista parecida era “C”. Bia refez a demonstração e consegue explicar por que a resposta só pode ser aquela. Segundo a distinção platônica entre opinião e conhecimento, é correto afirmar que</p>`,
      opcoes:[
        {id:"a", html:"Ana tem conhecimento, pois acertou, e o acerto é o critério platônico do saber.", correta:false, devolutiva:"Atraente porque, na escola, o acerto é o que conta. Para Platão, porém, uma opinião pode ser verdadeira por sorte ou por memória; o que distingue o conhecimento é a capacidade de dar a razão."},
        {id:"b", html:"Ana tem uma opinião verdadeira, e Bia se aproxima do conhecimento por dar a razão.", correta:true, devolutiva:"Correto. As duas afirmam algo verdadeiro, mas só Bia consegue justificar. Essa é a diferença que Platão marca no Mênon entre opinião verdadeira e conhecimento “amarrado” pelo raciocínio sobre a causa."},
        {id:"c", html:"as duas têm apenas dóxa, porque toda atividade escolar pertence ao mundo sensível.", correta:false, devolutiva:"Confunde o lugar da atividade com o objeto do pensamento. Quem demonstra um teorema raciocina sobre objetos inteligíveis, ainda que use um desenho como apoio."},
        {id:"d", html:"Bia tem opinião, porque usou um desenho, e Ana tem epistéme, porque usou a memória.", correta:false, devolutiva:"Mistura duas ideias. Recordar um gabarito não é a reminiscência (anamnese) platônica, que é recuperar pela razão o que a alma já conhecia; e usar figuras como apoio não rebaixa a demonstração à opinião."},
        {id:"e", html:"as duas têm epistéme, porque a resposta correta é a mesma nos dois casos.", correta:false, devolutiva:"Mesmo resultado não significa mesmo estado de conhecimento. O critério platônico olha para a justificação, e não apenas para o conteúdo da resposta."}
      ],
      explicacao:`<p>O conceito decisivo é a diferença entre <strong>opinião verdadeira</strong> e <strong>conhecimento</strong>: o conhecimento sabe dar conta de suas razões e, por isso, é estável. Em questões, pergunte sempre: o sujeito descrito <em>acerta</em> ou <em>sabe por que acerta</em>?</p>`
    },
    proximo:{ texto:"Na Etapa 2, você vai organizar as três imagens da República (Sol, Linha e Caverna), comparar os quatro graus de conhecimento e resolver uma questão sobre a matemática na Linha.", etapa:2 }
  },

  /* ───────────── ETAPA 2 ───────────── */
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue associar cada grau da Linha Dividida ao seu objeto e ao seu método, distinguir eikasía de pístis e diánoia de nóesis, e relacionar a alegoria da caverna às outras imagens da República.",
    blocos:[
      {tipo:"texto", html:`<h3>Três imagens encadeadas</h3>
<p>Platão (427–347 a.C.) escreveu a <em>República</em> na maturidade, décadas depois da condenação de Sócrates em 399 a.C. Nos Livros VI e VII, Sócrates explica o conhecimento por meio de três imagens que se completam. Ler uma sem as outras é a origem de muitos erros.</p>
<table>
<thead><tr><th>Imagem</th><th>Passagem</th><th>O que ensina</th></tr></thead>
<tbody>
<tr><td>Sol</td><td>VI, 507b–509c</td><td>Assim como o sol torna as coisas visíveis e permite que existam e cresçam, a Ideia do Bem torna as Ideias cognoscíveis e lhes dá o ser.</td></tr>
<tr><td>Linha Dividida</td><td>VI, 509d–511e</td><td>Quatro graus de clareza, cada um com seu tipo de objeto: imagens, coisas sensíveis, objetos matemáticos e Ideias.</td></tr>
<tr><td>Caverna</td><td>VII, 514a–517a (narrativa) e 517a–518b (aplicação)</td><td>A educação como conversão do olhar e o dever de quem saiu de voltar para os que ficaram.</td></tr>
</tbody></table>
<p>Por trás das três está o <strong>dualismo</strong> platônico: o sensível, múltiplo e mutável, depende do inteligível, uno e imutável, do qual <strong>participa</strong> (<em>méthexis</em>) como cópia participa de um modelo.</p>`},
      {tipo:"texto", html:`<h3>Por que Platão precisa dessa distinção</h3>
<p><strong>Causas.</strong> Três problemas empurram Platão para a separação entre opinião e conhecimento. O primeiro é político: a democracia ateniense condenou Sócrates em um tribunal popular de cerca de quinhentos juízes, e Platão desconfia de decisões tomadas só pelo que parece convincente. O segundo é o relativismo atribuído aos sofistas, para quem o que parece a cada um seria, para ele, verdadeiro. O terceiro é o impasse herdado dos pré-socráticos: se tudo muda, como Heráclito mostrava no sensível, não há objeto estável para o saber; se o ser não muda, como queria Parmênides, de onde vem a mudança?</p>
<p><strong>Consequências.</strong> A resposta platônica distribui movimento e permanência em planos diferentes e liga a cada um um tipo de conhecimento. Daí decorrem um programa de educação (a matemática como passagem para a dialética, no Livro VII) e uma proposta política: deve governar quem conhece o Bem, tema de F05.</p>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p>O Sol e a Caverna funcionam juntos: dentro da caverna, o <strong>fogo</strong> faz o papel do sol visível; fora dela, o <strong>sol</strong> faz o papel do Bem. Assim como não basta ter olhos para ver, sendo preciso luz, não basta ter inteligência para conhecer: é preciso aquilo que torna as Ideias inteligíveis. Por isso o Bem está no topo, e não ao lado das outras Ideias.</p>`},
      {tipo:"texto", html:`<h3>Os quatro graus comparados</h3>
<table>
<thead><tr><th>Grau</th><th>Objeto</th><th>Como conhece</th><th>Domínio</th></tr></thead>
<tbody>
<tr><td>Eikasía</td><td>sombras, reflexos, imagens</td><td>toma a imagem pela coisa</td><td>dóxa (sensível)</td></tr>
<tr><td>Pístis</td><td>animais, plantas, objetos fabricados</td><td>confia nos sentidos diante da própria coisa</td><td>dóxa (sensível)</td></tr>
<tr><td>Diánoia</td><td>objetos matemáticos</td><td>parte de hipóteses aceitas e usa figuras visíveis como apoio</td><td>inteligível</td></tr>
<tr><td>Nóesis</td><td>Ideias e, no alto, o Bem</td><td>usa as hipóteses como degraus até um princípio que não depende de hipótese, sem imagens</td><td>inteligível</td></tr>
</tbody></table>
<p><strong>Duas comparações decisivas.</strong> Eikasía e pístis olham para o sensível, mas a primeira para em cópias de cópias, enquanto a segunda está diante das coisas. Diánoia e nóesis olham para o inteligível, mas o matemático <em>não justifica</em> seus pontos de partida (par e ímpar, figuras, ângulos) e ainda desenha, enquanto o dialético examina os próprios princípios.</p>`},
      {tipo:"visual", id:"F04-caverna", titulo:"Da caverna à Linha: associar e desconfiar",
        pergunta:"Que grau da Linha Dividida cada passo do desenho costuma representar, e em qual passo essa associação fica menos evidente?",
        observar:"Compare o que o observador vê no passo 1 (sombras), no passo 2 (objetos), no passo 3 (a fonte de luz dentro da caverna) e no passo 4 (reflexos, coisas e sol do lado de fora).",
        acao:"Escreva, para cada passo, o nome de um grau da Linha e marque o passo em que você hesitou.",
        devolutiva:"A leitura escolar mais comum associa as sombras à eikasía, os objetos e o fogo à pístis (o fogo faz, dentro da caverna, o papel do sol visível, como diz o próprio texto em 517b), os reflexos e as coisas de fora à diánoia e à nóesis, e o sol à Ideia do Bem. A hesitação costuma surgir no passo 4: o desenho mostra coisas visíveis do lado de fora, mas elas representam o inteligível, que nenhum desenho consegue mostrar. Também é discutível se os reflexos na água correspondem exatamente à matemática. Guarde a associação como ferramenta de leitura, não como tabela fixada pelo próprio Platão; a Etapa 3 explora essa divergência.",
        texto_alternativo:`<p>Ilustração didática original, não é documento de época; foi montada a partir da descrição de Platão em República VII, 514a–517a. Corte lateral de uma caverna subterrânea, revelado em quatro passos.</p>
<p>Passo 1: três prisioneiros acorrentados, voltados para a parede do fundo, onde aparecem duas sombras, uma de jarro e outra de cavalo.</p>
<p>Passo 2: atrás deles, um muro baixo e duas pessoas que passam carregando acima da cabeça um jarro e a figura de um cavalo.</p>
<p>Passo 3: mais atrás e acima, um fogo sobre uma saliência de pedra; linhas tracejadas ligam o fogo aos objetos e os objetos às sombras.</p>
<p>Passo 4: uma passagem íngreme sobe até a superfície; uma pessoa sobe por ela; lá fora há céu, uma árvore, uma poça com reflexo e o sol.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>O nome dos graus muda dentro da própria <em>República</em>. No Livro VI, o segmento mais alto chama-se nóesis. No Livro VII (533e–534a), Sócrates propõe chamar só esse segmento de <strong>epistéme</strong> e reservar <strong>nóesis</strong> para os dois segmentos superiores juntos; os dois inferiores juntos continuam sendo dóxa. A aula e a maioria das questões usam “epistéme” para todo o inteligível. Leia o enunciado para saber qual uso ele adota.</p>`},
      {tipo:"aula", tema:2, texto:"Na aula completa, a seção 2 explica participação, cópia e o Demiurgo do Timeu, além da autocrítica de Platão no Parmênides."},
      {tipo:"aula", tema:3, texto:"Na aula completa, a seção 3 mostra como a reminiscência (anamnese) responde à pergunta sobre como conhecemos Ideias que os olhos nunca viram."},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Item F04-Q16 do banco.</strong> O texto (adaptado de República 510c–d) diz que geômetras e aritméticos tomam o par e o ímpar, as figuras e os ângulos como hipóteses, sem dar conta delas, e usam figuras visíveis pensando nas realidades que elas imitam. O comando pergunta por que a matemática, embora superior à opinião, é inferior à dialética.</p>
<ol>
<li><strong>Delimite a comparação</strong>: diánoia contra nóesis, e não contra a dóxa. Alternativas que falam de sombras ou de relativismo respondem a outra pergunta.</li>
<li><strong>Procure as duas evidências do texto</strong>: “hipóteses” não justificadas e “figuras visíveis” como apoio.</li>
<li><strong>Escolha a alternativa que reúne as duas</strong>: a matemática parte de hipóteses não justificadas e ainda se apoia em figuras sensíveis.</li>
<li><strong>Descarte a confusão</strong>: o geômetra não confunde o triângulo desenhado com o Bem; ele sabe que pensa no triângulo inteligível. O limite está no método, não em um erro grosseiro.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em dezembro de 2025, segundo reportagem da PBS NewsHour de 15/12/2025, o dicionário Merriam-Webster escolheu <em>slop</em> como palavra do ano, definindo-a como conteúdo digital de baixa qualidade, em geral produzido em grande quantidade com inteligência artificial. Na Linha, tomar esse tipo de imagem pela realidade descreve a eikasía. É o tema do item F04-AT03.</p>`},
      {tipo:"conexao", codigo:"F03", tema:5, texto:"Por que a caverna termina com a ameaça de morte a quem tenta libertar os prisioneiros? Retome em F03 o processo e a condenação de Sócrates."}
    ],
    atividade:{ tipo:"objetiva", id:"F04-E2-A1",
      enunciado:`<p>Uma arquiteta desenha no papel um triângulo retângulo para calcular a inclinação de um telhado. Ela sabe que o desenho tem espessura e imperfeições, mas raciocina sobre o triângulo retângulo enquanto tal, partindo de propriedades que aceita sem discutir. No esquema da Linha Dividida, esse modo de pensar corresponde à</p>`,
      opcoes:[
        {id:"a", html:"eikasía, porque trabalha com um desenho, que é uma imagem.", correta:false, devolutiva:"O desenho é imagem, mas a arquiteta não o toma pela coisa: ela pensa no triângulo inteligível. Na eikasía, quem vê a imagem não sabe que é imagem."},
        {id:"b", html:"pístis, porque o telhado é um objeto físico que ela vê e toca.", correta:false, devolutiva:"O telhado motiva o cálculo, mas o raciocínio se refere a uma figura geométrica, e não ao objeto físico. A pístis é a confiança nos sentidos diante das coisas."},
        {id:"c", html:"diánoia, porque pensa um objeto inteligível com apoio de figura e hipóteses.", correta:true, devolutiva:"Correto. Os dois traços da diánoia estão no enunciado: o uso da figura visível como apoio e a aceitação de pontos de partida sem justificá-los."},
        {id:"d", html:"nóesis, porque chega a uma verdade universal sem depender de imagem alguma.", correta:false, devolutiva:"O enunciado mostra o contrário: ela depende do desenho e não examina seus princípios. A nóesis dispensa imagens e sobe até o princípio não hipotético."},
        {id:"e", html:"anamnese, quarto grau da Linha, porque recorda uma forma contemplada antes do nascimento.", correta:false, devolutiva:"A anamnese é uma teoria sobre como aprendemos, apresentada no Mênon e no Fédon, e não um dos graus da Linha. Os quatro graus são eikasía, pístis, diánoia e nóesis."}
      ],
      explicacao:`<p>Para nomear um grau, pergunte duas coisas: <strong>qual é o objeto</strong> (imagem, coisa sensível, objeto matemático ou Ideia) e <strong>qual é o método</strong> (aparência, percepção, hipótese com figuras, dialética). Um desenho no enunciado não basta para dizer “eikasía”: importa saber se o sujeito toma a imagem pela coisa.</p>`
    },
    proximo:{ texto:"Na Etapa 3, você vai ler o que Platão de fato diz da caverna, conhecer a origem dos termos gregos e comparar interpretações que divergem sobre os “dois mundos” e sobre a correspondência entre Caverna e Linha.", etapa:3 }
  },

  /* ───────────── ETAPA 3 ───────────── */
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue comparar duas interpretações da relação entre a Caverna e a Linha e duas leituras do dualismo platônico, indicando passagens da República que sustentam ou enfraquecem cada uma.",
    blocos:[
      {tipo:"texto", html:`<h3>O que o próprio texto diz</h3>
<p>Platão não chama a passagem de “mito” nem de “alegoria”. Quando Sócrates termina de descrever os prisioneiros, o diálogo segue assim:</p>
<blockquote><p>— Estranha é a imagem de que falas, disse ele, e estranhos os prisioneiros.<br>— Semelhantes a nós, respondi.</p><cite>Platão, República VII, 515a. Tradução própria do grego, para uso didático.</cite></blockquote>
<p>A palavra usada é <em>eikṓn</em>, “imagem”, da mesma família de <em>eikasía</em>. “Alegoria” vem do grego <em>allegoría</em>, “dizer outra coisa”, e é um rótulo da tradição posterior; “mito da caverna” é um uso escolar. A resposta de Sócrates (“semelhantes a nós”) avisa que a imagem fala da condição humana comum, não de um grupo de ignorantes distante do leitor.</p>
<p>Depois da narrativa, Sócrates aplica a imagem ao que fora dito antes (517a–c, em paráfrase): a morada-prisão corresponde à região que a vista revela; a luz do fogo, ao poder do sol; a subida, à ascensão da alma ao lugar inteligível. E acrescenta uma ressalva que costuma ser esquecida: “um deus sabe, talvez, se ela é verdadeira” (517b, tradução própria). Mais adiante (517d–e), o liberto que volta é obrigado a disputar, nos tribunais, sobre as “sombras da justiça”.</p>`},
      {tipo:"texto", html:`<h3>Palavras que carregam o argumento</h3>
<ul>
<li><strong>Idéa</strong> e <strong>eîdos</strong> derivam do verbo grego que significa “ver” e queriam dizer, no uso comum, “aspecto”, “forma visível”. Platão nomeia o que só o intelecto alcança com o vocabulário da visão, e por isso suas imagens de luz, sol e olhar não são enfeite.</li>
<li><strong>Dóxa</strong> liga-se a <em>dokéō</em>, “parecer” e “julgar”: a opinião é o que parece a alguém.</li>
<li><strong>Periagogé</strong>, de <em>perí</em> (em volta) e <em>ágō</em> (conduzir): girar. Em 518c–d, educar é virar a alma inteira em outra direção, e não pôr visão em olhos cegos.</li>
<li><strong>Mundo das Ideias</strong> é expressão didática. Na República, Platão fala em “lugar inteligível” (<em>noetòs tópos</em>, 508c e 517b); “lugar supraceleste” aparece no Fedro (247c).</li>
</ul>`},
      {tipo:"texto", html:`<h3>Primeira divergência: a Caverna é um mapa da Linha?</h3>
<p><strong>Leitura da correspondência ponto a ponto.</strong> Cada região da caverna corresponde a um segmento da Linha: sombras, eikasía; objetos e fogo, pístis; reflexos e coisas do lado de fora, diánoia e nóesis; sol, Bem. A favor: o próprio Sócrates manda aplicar a imagem “ao que foi dito antes” (517b) e repete a ordem da subida (sombras, reflexos, coisas, céu noturno, sol, em 516a–b). É a leitura da tabela da aula.</p>
<p><strong>Leitura da correspondência parcial.</strong> A caverna retoma a Linha, mas acrescenta o que ela não tinha: a dor da mudança, a resistência, o retorno e a política. A favor: as “sombras da justiça” nos tribunais (517d–e) mostram que as sombras incluem opiniões sobre valores, e não só reflexos físicos; e os prisioneiros representam a condição humana comum, que inclui objetos do dia a dia. A ressalva de 517b também pesa contra uma leitura rígida. A enciclopédia de filosofia de Stanford, por exemplo, trata a Caverna como reforço da Linha e apresenta as associações como interpretação discutida.</p>`},
      {tipo:"texto", html:`<h3>Segunda divergência: dois mundos ou dois modos de conhecer?</h3>
<p>No Livro V (476e–480a), Sócrates distingue conhecimento e opinião como capacidades voltadas a objetos diferentes. A leitura dos <strong>“dois mundos”</strong> entende que o conhecimento só se refere às Ideias e a opinião só às coisas sensíveis; por isso, não haveria conhecimento do sensível nem opinião sobre as Ideias. Intérpretes como Gail Fine contestam essa leitura: o conhecimento e a opinião se distinguiriam pelo modo como se relacionam com a verdade e com a justificação, e quem conhece as Ideias poderia também julgar com acerto as coisas sensíveis. A favor da segunda leitura está o próprio retorno do filósofo, que volta à caverna para ver melhor do que os outros as sombras e governar (520c).</p>
<p>Há ainda uma terceira frente: a escola de Tübingen e Milão, divulgada no Brasil por Giovanni Reale, lê a Ideia do Bem à luz das doutrinas que Platão teria ensinado oralmente na Academia, e não só dos diálogos escritos. Outros intérpretes preferem limitar-se ao que os diálogos dizem.</p>`},
      {tipo:"visual", id:"F04-caverna", titulo:"Uma imagem, duas leituras",
        pergunta:"Que elemento do desenho sustenta melhor a leitura ponto a ponto, e o que ele não consegue mostrar da leitura parcial?",
        observar:"Compare a ordem dos passos com a ordem dos graus da Linha e procure no desenho algo que represente as “sombras da justiça” discutidas nos tribunais (517d–e).",
        acao:"Indique um elemento que sustenta cada leitura e um limite do próprio desenho.",
        devolutiva:"A sequência dos passos, com sombras, objetos, fonte de luz e saída, sustenta a leitura ponto a ponto, porque reproduz a ordem de subida que o texto descreve. Mas o desenho não tem como mostrar opiniões sobre a justiça, a dor da adaptação dos olhos nem a reação dos prisioneiros ao retorno, que pesam a favor da leitura parcial. Esse é um limite de qualquer ilustração: ela traduz em coisas visíveis aquilo que, no texto, também é moral e político. As duas leituras se apoiam em passagens reais; o que muda é o peso dado a cada uma.",
        texto_alternativo:`<p>Ilustração didática original, não é documento de época; foi montada a partir da descrição de Platão em República VII, 514a–517a. Corte lateral de uma caverna subterrânea, revelado em quatro passos.</p>
<p>Passo 1: prisioneiros acorrentados diante de sombras de um jarro e de um cavalo na parede do fundo. Passo 2: um muro baixo e duas pessoas que carregam os objetos acima da cabeça. Passo 3: um fogo atrás do muro, com linhas que ligam o fogo, os objetos e as sombras. Passo 4: uma passagem íngreme até a superfície, onde há céu, árvore, poça com reflexo e sol; uma pessoa sobe pela passagem.</p>
<p>O desenho não contém tribunais, falas nem pessoas reagindo ao retorno de alguém.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Quando uma questão afirma que a caverna “prova” ou “demonstra” algo, desconfie. O próprio Sócrates apresenta a imagem como uma esperança sobre a verdade, não como demonstração (517b). Questões bem feitas falam em “representa”, “ilustra” ou “simboliza”; e uma alternativa que transforma a imagem em argumento conclusivo costuma estar errada.</p>`},
      {tipo:"conexao", codigo:"F06", tema:1, texto:"Se as Ideias estão separadas das coisas, como explicam o que muda? Veja em F06 por que Aristóteles critica a separação e propõe a forma dentro da própria coisa."},
      {tipo:"aula", tema:6, texto:"Na aula completa, a seção 6 reúne o glossário etimológico de doze termos, de Ideia a nóesis."},
      {tipo:"fontes", titulo:"Fontes", itens:[
        {ref:"PLATÃO. República, Livro VII, 514a–520e e 533e–534a. Texto grego e tradução inglesa de Paul Shorey (Harvard University Press, 1930–1935), no repositório Perseus/Perseids.", comentario:"Base das traduções próprias curtas e das paráfrases desta etapa (515a, 516a–b, 517b, 517d–e).", url:"https://cts.perseids.org/read/greekLit/tlg0059/tlg030/perseus-eng2/7.514-7.520"},
        {ref:"SILVERMAN, Allan. Plato’s Middle Period Metaphysics and Epistemology. Stanford Encyclopedia of Philosophy, 2003, rev. 2014.", comentario:"Apresenta a leitura dos “dois mundos”, a objeção de Gail Fine e o caráter discutido das associações entre Linha e Caverna.", url:"https://plato.stanford.edu/entries/plato-metaphysics/"},
        {ref:"FINE, Gail. Knowledge and Belief in Republic V. Archiv für Geschichte der Philosophie, v. 60, 1978.", comentario:"Artigo clássico contra a leitura dos “dois mundos”; citado aqui a partir da enciclopédia de Stanford, sem consulta direta."},
        {ref:"REALE, Giovanni. Para uma nova interpretação de Platão. Trad. Marcelo Perine. São Paulo: Loyola, 1997.", comentario:"Exposição, em português, da leitura que relaciona os diálogos às doutrinas não escritas."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"F04-E3-A1",
      enunciado:`<p>Leia as duas sínteses abaixo, escritas para esta atividade (não são citações de autores). Em 10 a 15 linhas, diga qual delas você considera mais bem sustentada e indique pelo menos uma passagem da República a favor de cada uma.</p>`,
      material:`<p><strong>Leitura A.</strong> A caverna é a Linha Dividida contada como história: cada região corresponde exatamente a um grau de conhecimento, e quem entende a Linha já entendeu a caverna.</p>
<p><strong>Leitura B.</strong> A caverna retoma a Linha, mas seu centro é outro: a educação como mudança dolorosa e a relação conflituosa entre quem conhece e a cidade. As correspondências com a Linha são aproximadas.</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — ausência ou erro central: confunde os graus da Linha ou atribui à caverna elementos que ela não tem.","1 — resposta parcial: usa os graus corretamente, mas sem relacioná-los às partes da imagem.","2 — domínio fundamentado: relaciona com precisão graus, objetos e partes da imagem, distinguindo imagem de demonstração."]},
        {nome:"Uso de evidências textuais", niveis:["0 — ausência ou erro central: não indica passagens ou indica passagens que não dizem o que é afirmado.","1 — resposta parcial: indica passagens para apenas uma das leituras.","2 — domínio fundamentado: indica ao menos uma passagem pertinente para cada leitura, com o que ela mostra."]},
        {nome:"Comparação e posição sustentada", niveis:["0 — ausência ou erro central: não toma posição ou toma posição sem justificativa.","1 — resposta parcial: toma posição, mas ignora o argumento mais forte da outra leitura.","2 — domínio fundamentado: toma posição, reconhece o que a outra leitura explica bem e mostra por que pesa menos."]}
      ],
      resposta_orientadora:`<p>As duas leituras se apoiam no texto. A favor de A: Sócrates manda aplicar a imagem “ao que foi dito antes” e diz que a prisão corresponde à região visível e o fogo ao poder do sol (517b); a ordem da subida (sombras, reflexos, coisas, céu, sol, em 516a–b) repete a ordem crescente da Linha. A favor de B: a imagem inclui a dor dos olhos e a resistência (515c–e), as “sombras da justiça” nos tribunais (517d–e), o risco de morte de quem liberta (517a) e o dever de retornar (519d–520c), que a Linha não contém; além disso, Sócrates diz que só um deus sabe se a imagem é verdadeira (517b). Uma boa resposta escolhe uma posição e reconhece o que a outra explica.</p>`,
      caminhos:["Defender A, mostrando a correspondência entre a ordem da subida e os graus, e reconhecer que a dimensão política fica fora da Linha.","Defender B, apoiando-se nas sombras da justiça e no retorno, e reconhecer que Platão manda relacionar a imagem ao que foi dito antes.","Defender que A explica a estrutura e B explica a função da imagem, e que elas se complementam."],
      erros_comuns:["Chamar a caverna de “prova” da teoria das Ideias.","Atribuir a tabela de correspondências ao próprio Platão como se ele a tivesse escrito.","Esquecer que, em 515a, os prisioneiros são “semelhantes a nós”, e tratá-los como um grupo específico de ignorantes."],
      bibliografia:[
        {ref:"ANNAS, Julia. An Introduction to Plato’s Republic. Oxford: Clarendon Press, 1981.", comentario:"Introdução muito usada, que discute em conjunto as imagens do Sol, da Linha e da Caverna."}
      ]
    },
    proximo:{ texto:"Na Etapa 4, você vai fazer uma leitura orientada da caverna e testar até onde ela explica a vida diante de telas e redes, com argumento, contra-argumento e um desafio discursivo.", etapa:4 }
  },

  /* ───────────── ETAPA 4 ───────────── */
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue usar a alegoria da caverna para analisar um caso contemporâneo de telas e redes, apontando o que a analogia explica, pelo menos dois de seus limites e as evidências que a análise exige.",
    blocos:[
      {tipo:"texto", html:`<h3>Leitura orientada: quatro momentos da caverna</h3>
<p>Leia cada momento (paráfrase de República VII, 514a–517a) e responda à pergunta antes de seguir. Se puder, acompanhe numa tradução integral, como a de Maria Helena da Rocha Pereira.</p>
<ol>
<li><strong>A prisão (514a–515c).</strong> Presos desde a infância, os prisioneiros só veem a parede. Atrás deles, pessoas passam por trás de um muro carregando figuras; algumas falam, outras ficam em silêncio. Os prisioneiros atribuiriam os ecos às próprias sombras. <em>Pergunta</em>: os carregadores querem enganar? O texto diz isso?</li>
<li><strong>A libertação forçada (515c–516b).</strong> Solto e obrigado a virar-se, alguém sente dor, julga as sombras mais verdadeiras que os objetos e é arrastado pela subida. Lá fora, vê primeiro sombras e reflexos, depois as coisas, o céu à noite e, por fim, o sol. <em>Pergunta</em>: por que a mudança precisa ser gradual?</li>
<li><strong>Os prêmios das sombras (516c–d).</strong> Na caverna havia honras para quem melhor previa a sequência das sombras. <em>Pergunta</em>: que tipo de saber esses prêmios recompensam?</li>
<li><strong>O retorno (516e–517a).</strong> Quem volta enxerga mal no escuro, é ridicularizado e correria risco de morte se tentasse libertar os outros. <em>Pergunta</em>: o que isso diz sobre a relação entre quem conhece e a cidade?</li>
</ol>`},
      {tipo:"visual", id:"F04-caverna", titulo:"O que a imagem não mostra",
        pergunta:"No passo 4, o que o desenho mostra como coisas visíveis e que, no texto de Platão, não pode ser visto com os olhos?",
        observar:"Detenha-se no passo 4: a saída, os reflexos, a árvore e o sol. Compare com o que eles representam na leitura da Etapa 2.",
        acao:"Escreva uma hipótese em uma frase e, depois, um limite que essa mesma dificuldade cria para qualquer analogia contemporânea com telas.",
        devolutiva:"A árvore, o reflexo e o sol são coisas visíveis no desenho, mas representam realidades inteligíveis, as Ideias e o Bem, que nenhum olho vê. É o limite de toda ilustração da caverna, e vale também para as analogias com telas: “sair da caverna” não é desligar o celular nem trocar de fonte, pois verificar um vídeo em outro vídeo continua no sensível. Para Platão, a saída é uma educação longa do pensamento, que passa pela matemática e pela dialética. Uma analogia contemporânea pode ser útil para a eikasía, mas fica fraca quando tenta representar a subida.",
        texto_alternativo:`<p>Ilustração didática original, não é documento de época; foi montada a partir da descrição de Platão em República VII, 514a–517a.</p>
<p>Passo 4 do desenho: uma passagem íngreme sobe do interior da caverna até a superfície; uma pessoa sobe por ela. Na superfície aparecem o céu, uma árvore, uma poça com o reflexo da árvore e o sol no alto. Dentro da caverna continuam visíveis os prisioneiros, as sombras na parede, o muro, os objetos carregados e o fogo.</p>`},
      {tipo:"texto", html:`<h3>Estudo de caso: a “caverna das telas”</h3>
<p>É comum comparar feeds de redes sociais, recomendações automáticas e vídeos curtos à caverna. <strong>Argumento a favor da analogia</strong>: vemos imagens selecionadas por sistemas que não vemos nem controlamos, assim como os prisioneiros veem sombras de objetos carregados por outros; e as métricas de engajamento lembram os prêmios dados a quem melhor previa as sombras (516c–d).</p>
<p><strong>Contra-argumentos e limites</strong>:</p>
<ul>
<li><strong>Quem carrega os objetos.</strong> O texto não diz que os carregadores querem enganar; já um sistema de recomendação é projetado com objetivos definidos por empresas. A analogia acrescenta uma intenção que Platão não descreve.</li>
<li><strong>Prisioneiros passivos, usuários ativos.</strong> Nas redes, as pessoas também produzem, comentam e compartilham imagens. Os prisioneiros não fabricam sombras.</li>
<li><strong>A saída.</strong> Para Platão, sair é chegar ao inteligível; checar uma informação em outra fonte é bom hábito, mas continua no sensível.</li>
<li><strong>A conclusão política.</strong> A caverna sustenta, em Platão, o governo de quem conhece o Bem (F05). Usar a imagem para chamar os outros de “prisioneiros” pode virar desprezo pela opinião alheia, justamente o que o diálogo deveria evitar.</li>
</ul>`},
      {tipo:"texto", html:`<h3>Como usar a analogia sem trair o texto</h3>
<p>Um bom uso da caverna contemporânea faz três movimentos: <strong>identifica</strong> o elemento do texto que está sendo comparado (sombras, carregadores, prêmios, subida, retorno); <strong>diz o que a comparação explica</strong>, em geral a eikasía, isto é, tomar recortes pela realidade; e <strong>marca onde ela para de funcionar</strong>, quase sempre na saída e na intenção dos carregadores. Quem pula o terceiro passo transforma Platão em slogan; quem faz os três usa a filosofia para pensar um problema novo.</p>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Segundo a Universidade de Oxford, o Relatório Mundial da Felicidade de 2026, divulgado em 19/03/2026, encontrou associação negativa entre o bem-estar dos jovens e plataformas centradas em conteúdo selecionado por algoritmos, e associação positiva com as que favorecem a conexão entre pessoas. Associação não é causa: a analogia com a caverna ajuda a formular a pergunta, não a respondê-la. Veja o item F04-AT01.</p>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Em temas sobre desinformação, a caverna rende mais quando você identifica a obra (República, Livro VII), explica o mecanismo (tomar imagens selecionadas por outros pela realidade) e o liga à tese, por exemplo, sobre educação midiática. Evite usá-la como frase de efeito e mostre um limite: a solução não é só “sair da bolha”, mas aprender a justificar o que se afirma.</p>`},
      {tipo:"olhar", rotulo:"Desafio do Rodrigo", html:`<p>Uma escola anuncia que vai “tirar os alunos da caverna” com mais aulas expositivas e resumos prontos. Com base em República VII, 518b–d, em que Platão recusa a ideia de pôr visão em olhos cegos, Platão concordaria com esse método? Critérios: use periagogé corretamente, cite a passagem e diga o que a escola precisaria mudar.</p>`},
      {tipo:"conexao", codigo:"F05", tema:4, texto:"Se quem saiu da caverna deve governar, quem decide quem saiu? Veja em F05 o rei-filósofo, a crítica à democracia ateniense e o debate sobre os riscos dessa proposta."},
      {tipo:"conexao", codigo:"S12", tema:1, texto:"Os usuários das redes só recebem imagens ou também as produzem? Compare com a autocomunicação de massa em Manuel Castells, no módulo S12."},
      {tipo:"aula", tema:7, texto:"Na aula completa, a seção 7 traz o dossiê de fontes primárias e perguntas de reflexão, incluindo a comparação entre redes sociais e uma “caverna contemporânea”."},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"PLATÃO. A República. Trad. Maria Helena da Rocha Pereira. 13. ed. Lisboa: Fundação Calouste Gulbenkian, 2012.", comentario:"Tradução integral com introdução e notas; leia o Livro VII inteiro, e não só a narrativa da caverna."},
        {ref:"CHAUÍ, Marilena. Introdução à história da filosofia: dos pré-socráticos a Aristóteles. v. 1. São Paulo: Companhia das Letras, 2002.", comentario:"Apresenta, em português, a teoria das Ideias e os graus do conhecimento no conjunto da obra de Platão."},
        {ref:"KRAUT, Richard (org.). Platão. Trad. Saulo Krieger. Aparecida: Ideias & Letras, 2013.", comentario:"Coletânea de especialistas; útil para ver como as interpretações divergem."},
        {ref:"ANNAS, Julia. An Introduction to Plato’s Republic. Oxford: Clarendon Press, 1981.", comentario:"Discute as imagens do Sol, da Linha e da Caverna e as dificuldades de alinhá-las."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"F04-E4-A1",
      enunciado:`<p>Leia o anúncio fictício abaixo, criado para esta atividade. Em texto dissertativo de 15 a 25 linhas, avalie se a alegoria da caverna ajuda a analisar a proposta do anúncio. Use os conceitos de dóxa, epistéme, eikasía e periagogé, diga o que a analogia explica e aponte pelo menos dois limites dela. Antes de escrever, formule sua hipótese em uma frase.</p>`,
      material:`<p>“Com o FeedPuro, você nunca mais vai ver o que não interessa. Nosso sistema aprende com cada toque e mostra só o que combina com você. Ganhe selos ao acertar quais vídeos vão viralizar. Sua tela, sua verdade.”</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — ausência ou erro central: confunde dóxa com opinião falsa, trata a anamnese como grau da Linha ou usa os termos sem definição.","1 — resposta parcial: define alguns conceitos, mas não os relaciona entre si.","2 — domínio fundamentado: define e articula dóxa, epistéme, eikasía e periagogé, distinguindo opinião verdadeira de conhecimento."]},
        {nome:"Leitura do texto platônico", niveis:["0 — ausência ou erro central: atribui à caverna elementos que ela não tem ou nenhum elemento identificável.","1 — resposta parcial: usa a imagem de modo genérico, sem relacionar partes do texto ao caso.","2 — domínio fundamentado: relaciona partes precisas (sombras, carregadores, prêmios de 516c–d, subida, retorno) a elementos do anúncio."]},
        {nome:"Uso do material", niveis:["0 — ausência ou erro central: ignora o anúncio ou acrescenta dados como se fossem fatos.","1 — resposta parcial: cita o anúncio, mas não distingue o que ele promete do que ele não diz.","2 — domínio fundamentado: analisa as promessas do anúncio (seleção, personalização, selos, “sua verdade”) e o que ficaria por provar."]},
        {nome:"Limites e interpretação alternativa", niveis:["0 — ausência ou erro central: não aponta limites da analogia.","1 — resposta parcial: aponta um limite ou aponta dois sem explicá-los.","2 — domínio fundamentado: explica ao menos dois limites e considera uma leitura alternativa do caso."]}
      ],
      resposta_orientadora:`<p>Uma boa resposta pode começar pela última frase do anúncio: “sua tela, sua verdade” transforma o que <strong>parece</strong> a cada um (dóxa) em critério de verdade, o oposto da epistéme, que exige justificação. A seleção automática lembra as sombras de objetos carregados por outros, e quem toma esses recortes pela realidade estaria na <strong>eikasía</strong>; os selos para quem acerta o que vai viralizar lembram os prêmios dados a quem melhor previa as sombras (516c–d), um saber de previsão das aparências, não de causas.</p>
<p>A analogia tem limites. O anúncio é de um produto projetado com objetivos comerciais, enquanto Platão não atribui intenção de enganar aos carregadores; os usuários escolhem e produzem conteúdo, ao contrário dos prisioneiros; e a <strong>periagogé</strong> não se resolve trocando de aplicativo, porque, para Platão, sair da caverna é educar o pensamento até o inteligível. Uma leitura alternativa diria que personalizar conteúdo não é, por si, enganar, e que só dados sobre o uso real permitiriam avaliar o efeito do aplicativo. A conclusão mais forte mostra o que a imagem ilumina e o que ela não decide.</p>`,
      caminhos:["Sustentar que o anúncio descreve uma caverna voluntária, com base em “sua verdade” e nos selos, reconhecendo que o usuário não está acorrentado.","Sustentar que a analogia ajuda a criticar a confusão entre parecer e ser, mas falha ao tratar a solução como troca de fonte, e não como educação.","Sustentar que a analogia é exagerada, porque personalização não implica engano, indicando que evidências seriam necessárias para decidir."],
      erros_comuns:["Concluir que “sair da caverna” é desligar o celular.","Tratar os carregadores como manipuladores conscientes, como se o texto dissesse isso.","Usar a caverna como frase de efeito sem relacionar partes do texto ao caso.","Confundir eikasía (tomar imagens pela realidade) com qualquer uso de imagens.","Apresentar a posição pessoal sobre redes sociais sem argumentos ligados aos conceitos."],
      bibliografia:[
        {ref:"PLATÃO. A República, Livro VII, 514a–521b. Trad. Maria Helena da Rocha Pereira. 13. ed. Lisboa: Fundação Calouste Gulbenkian, 2012.", comentario:"Leitura da caverna, de sua aplicação e da discussão sobre o retorno do filósofo."},
        {ref:"CASTELLS, Manuel. O poder da comunicação. Trad. Vera Lúcia Mello Joscelyne. São Paulo: Paz e Terra, 2015.", comentario:"Ajuda a pensar os usuários como produtores de mensagens, um limite da comparação com prisioneiros passivos."}
      ]
    },
    proximo:{ texto:"Pratique no banco com F04-Q11 (a dor do olhar), F04-Q16 (diánoia), F04-Q17 (eikasía), F04-Q34 (os prêmios das sombras), F04-Q43 (o dever de governar) e F04-AT01. Depois, siga para F05, onde a saída da caverna se torna uma proposta de cidade justa." }
  }
  ],
  destino_secoes:{
    "1":"Etapa 2: quadro das três imagens (Sol e dualismo, com participação); Etapa 3: debate sobre “dois mundos” e a expressão “mundo das Ideias”. A segunda navegação fica na aula (item F04-Q21 no banco).",
    "2":"Etapa 2: menção à participação no quadro e botão para a seção (Demiurgo, khôra, Terceiro Homem ficam na aula).",
    "3":"Etapa 1: opinião verdadeira e conhecimento no Mênon (97a–98a) e devolutiva que distingue anamnese de memória escolar; Etapa 2: botão para a seção e atividade que separa anamnese dos graus da Linha.",
    "4":"Etapa 1: vocabulário e botão para a seção; Etapa 2: quadro comparativo dos quatro graus, mudança de nomes em 533e–534a e resolução de F04-Q16; Etapa 3: correspondência com a Caverna.",
    "5":"Recurso visual F04-caverna nas quatro etapas; Etapa 2: associação com a Linha; Etapa 3: o que o texto diz (515a, 517b, 517d–e) e debate sobre a correspondência; Etapa 4: leitura orientada, estudo de caso e desafio.",
    "6":"Etapa 3: etimologias (idéa, dóxa, periagogé, eikṓn, alegoria) e botão para o glossário.",
    "7":"Etapa 4: botão para o dossiê; a pergunta de reflexão sobre a “caverna contemporânea” inspira o estudo de caso; referências reaproveitadas na bibliografia comentada."
  },
  fontes:[
    {ref:"PLATÃO. República VII, 514a–520e. Texto e tradução inglesa de Paul Shorey (1930–1935), Perseus/Perseids.", url:"https://cts.perseids.org/read/greekLit/tlg0059/tlg030/perseus-eng2/7.514-7.520", uso:"Conferir 515a (imagem, “semelhantes a nós”, carregadores que falam ou calam), 516a–b (ordem da subida), 517b (aplicação e ressalva) e 517d–e (sombras da justiça); base das traduções próprias."},
    {ref:"PLATÃO. República VII, 533e–534a. Tradução de Paul Shorey, Perseus/Perseids.", url:"https://cts.perseids.org/read/greekLit/tlg0059/tlg030/perseus-eng2/7.534-7.540", uso:"Conferir a mudança de nomes dos segmentos (epistéme, diánoia, pístis, eikasía; nóesis e dóxa)."},
    {ref:"SILVERMAN, Allan. Plato’s Middle Period Metaphysics and Epistemology. Stanford Encyclopedia of Philosophy, 2003, rev. 2014.", url:"https://plato.stanford.edu/entries/plato-metaphysics/", uso:"Leitura dos “dois mundos”, objeção de Gail Fine (1978, 1990) e associações discutidas entre Linha e Caverna."},
    {ref:"UNIVERSIDADE DE OXFORD. World Happiness Report 2026 shows complex global picture of social media and happiness. 19 mar. 2026.", url:"https://www.ox.ac.uk/news/2026-03-19-world-happiness-report-2026-shows-complex-global-picture-social-media-and-happiness", uso:"Fato datado do bloco Isso acontece hoje da Etapa 4 (mesma fonte do item F04-AT01)."},
    {ref:"PBS NEWSHOUR. Merriam-Webster’s word of the year for 2025 is AI’s “slop”. 15 dez. 2025.", url:"https://www.pbs.org/newshour/nation/merriam-websters-word-of-the-year-for-2025-is-ais-slop", uso:"Fato datado do bloco Isso acontece hoje da Etapa 2 (mesma fonte do item F04-AT03)."},
    {ref:"Aula F04 do site (filosofia/f04/index.html), seções 1 a 7, e itens F04-Q11, Q16, Q17, Q34, Q43, AT01 e AT03 do banco.", url:"", uso:"Fonte da teoria existente e das questões indicadas; não editados."}
  ]
};

/* ───────────── RECURSO VISUAL: a caverna em quatro passos ───────────── */
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["F04-caverna"]=function(caixa,api){
  api.estilo("vx-F04-caverna",
    ".vx-F04-aviso{font-size:.9em;margin:0 0 8px;padding:6px 8px;border-left:4px solid var(--ouro);background:#fbf7ee}"+
    ".vx-F04-bts{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}"+
    ".vx-F04-bts button{min-height:44px;padding:6px 10px;border:2px solid var(--tinta);border-radius:6px;background:var(--papel);color:var(--tinta);font:inherit;cursor:pointer;flex:1 1 130px}"+
    ".vx-F04-bts button[aria-pressed=true]{background:var(--tinta);color:var(--papel)}"+
    ".vx-F04-bts button:focus-visible,.vx-F04-nav button:focus-visible{outline:3px solid var(--ouro);outline-offset:2px}"+
    ".vx-F04-fig{margin:0;border:2px solid var(--tinta);border-radius:8px;overflow:hidden;background:var(--papel)}"+
    ".vx-F04-fig svg{display:block;width:100%;height:auto}"+
    ".vx-F04-info{margin-top:10px}.vx-F04-info h4{margin:4px 0}"+
    ".vx-F04-info p,.vx-F04-info ul{margin:6px 0}"+
    ".vx-F04-perg{padding:6px 10px;border-left:4px solid var(--disc,var(--tinta));background:#f4f6fa}"+
    ".vx-F04-lim{font-size:.92em;color:var(--tinta)}"+
    ".vx-F04-nav{display:flex;gap:6px;margin-top:8px}"+
    ".vx-F04-nav button{min-height:44px;padding:6px 12px;border:1px solid var(--linha);border-radius:6px;background:var(--papel);color:var(--tinta);font:inherit;cursor:pointer}"+
    ".vx-F04-nav button[disabled]{opacity:.5;cursor:default}"+
    "@keyframes vxF04surge{from{opacity:0}to{opacity:1}}"+
    ".vx-F04-novo{animation:vxF04surge .5s ease}"+
    "@media (prefers-reduced-motion:reduce){.vx-F04-novo{animation:none}}"
  );
  var P=[
    {nome:"Prisioneiros e sombras", curto:"1. Prisioneiros e sombras",
     leg:"Presos desde a infância, os prisioneiros só conseguem olhar para a parede do fundo. Para eles, as sombras e os ecos são tudo o que existe (paráfrase de 514a–515c).",
     itens:["Sombras na parede do fundo (um jarro e um cavalo)","Prisioneiros acorrentados, voltados para a parede"],
     perg:"Se as sombras são tudo o que o observador conhece, o que ele chama de verdade? Ele teria como perceber que está enganado olhando só para a parede?"},
    {nome:"Muro e objetos carregados", curto:"2. Muro e objetos",
     leg:"Atrás dos prisioneiros há um muro baixo. Por trás dele passam pessoas carregando figuras e objetos acima da cabeça; algumas falam, outras ficam em silêncio (paráfrase de 514b–515a).",
     itens:["Muro baixo","Objetos carregados acima do muro (jarro e figura de cavalo)","Pessoas que carregam os objetos"],
     perg:"Ao descobrir que as sombras vêm de objetos, o que o observador passa a entender sobre o que via antes? Esses objetos já são a realidade última?"},
    {nome:"Fogo", curto:"3. Fogo",
     leg:"Mais atrás e mais acima arde um fogo, que projeta na parede as sombras dos objetos. Quem é solto e obrigado a virar-se sente dor nos olhos e ainda julga as sombras mais verdadeiras (paráfrase de 514b e 515c–e).",
     itens:["Fonte de luz: fogo","Linhas tracejadas: caminho da luz do fogo, pelos objetos, até as sombras"],
     perg:"Conhecer a causa das sombras (o fogo e os objetos) muda o grau de conhecimento do observador? Por que a primeira reação pode ser recusar o que se descobriu?"},
    {nome:"Saída e sol", curto:"4. Saída e sol",
     leg:"Arrastado pela subida íngreme, o liberto vê lá fora primeiro sombras e reflexos, depois as próprias coisas, o céu à noite e, por fim, o sol. Se voltasse, enxergaria mal no escuro e seria ridicularizado (paráfrase de 515e–517a).",
     itens:["Saída: passagem íngreme até a superfície","Reflexo na água e uma árvore do lado de fora","Sol, fora da caverna","Pessoa que sobe pela passagem"],
     perg:"O que o sol permite ver que o fogo não permitia? E o que acontece com o conhecimento desse observador se ele voltar para junto dos prisioneiros?"}
  ];
  caixa.appendChild(api.el("p","vx-F04-aviso","Ilustração didática original, não é documento de época nem reprodução de obra. Desenho esquemático montado a partir da descrição de Platão em República VII, 514a–517a."));
  var bts=api.el("div","vx-F04-bts"); bts.setAttribute("role","group"); bts.setAttribute("aria-label","Passos da alegoria da caverna");
  caixa.appendChild(bts);

  var T='font-size="15" fill="#173455" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"';
  function rot(x,y,t,a){ return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||"middle")+'" '+T+'>'+t+'</text>'; }
  function preso(x){ return '<circle cx="'+x+'" cy="262" r="9" fill="#c98f62" stroke="#173455" stroke-width="2"/>'+
    '<circle cx="'+(x+4)+'" cy="260" r="1.6" fill="#173455"/>'+
    '<path d="M'+x+' 271 L'+(x-4)+' 291 L'+(x+15)+' 291 L'+(x+15)+' 300" fill="none" stroke="#2f6fa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<path d="M'+(x-3)+' 274 L'+(x-16)+' 300 M'+(x+12)+' 298 L'+(x+2)+' 300" stroke="#173455" stroke-width="2" stroke-dasharray="2 2"/>'; }
  function carregador(x){ return '<circle cx="'+x+'" cy="244" r="9" fill="#c98f62" stroke="#173455" stroke-width="2"/>'+
    '<path d="M'+(x-9)+' 300 L'+(x-7)+' 256 L'+(x+7)+' 256 L'+(x+9)+' 300 Z" fill="#8a6bb0" stroke="#173455" stroke-width="2"/>'+
    '<path d="M'+(x-6)+' 258 L'+(x-4)+' 212 M'+(x+6)+' 258 L'+(x+4)+' 212" stroke="#173455" stroke-width="3" stroke-linecap="round"/>'; }
  var jarro='<path d="M199 178 h12 v4 q8 6 8 14 q0 8 -8 10 h-12 q-8 -2 -8 -10 q0 -8 8 -14 z" fill="#b8892d" stroke="#173455" stroke-width="2"/>';
  var cavalo='<g fill="#b8892d" stroke="#173455" stroke-width="2"><ellipse cx="240" cy="200" rx="15" ry="6"/><path d="M252 197 L260 186 L266 188 L258 200 Z"/><path d="M230 205 v8 M236 205 v8 M246 205 v8 M251 205 v8" fill="none"/></g>';
  var svgTxt='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 340" role="img" aria-label="Passo 1 de 4">'+
    '<title>Caverna de Platão em corte lateral, ilustração didática</title>'+
    '<rect width="480" height="340" fill="#c9d1de"/>'+
    '<path d="M80 300 L470 300 L470 112 Q380 88 280 98 Q170 104 104 142 Q80 200 80 300 Z" fill="#f3f5f9" stroke="#173455" stroke-width="2"/>'+
    '<g data-g="4">'+
      '<rect x="0" y="0" width="480" height="70" fill="#e6f0fb"/><line x1="0" y1="70" x2="480" y2="70" stroke="#173455" stroke-width="2"/>'+
      '<path d="M86 210 L112 158 L66 70 L30 70 Z" fill="#f3f5f9" stroke="#173455" stroke-width="2"/>'+
      '<path d="M98 200 L84 160 L64 120 L48 74" fill="none" stroke="#b8892d" stroke-width="2" stroke-dasharray="5 4"/>'+
      '<circle cx="70" cy="112" r="7" fill="#c98f62" stroke="#173455" stroke-width="2"/><path d="M70 119 L66 140 M70 124 L58 116 M66 140 L60 152 M66 140 L74 150" stroke="#173455" stroke-width="3" stroke-linecap="round"/>'+
      '<rect x="188" y="46" width="5" height="24" fill="#7a5a3a"/><circle cx="190" cy="40" r="13" fill="#5f9e6e" stroke="#173455" stroke-width="2"/>'+
      '<ellipse cx="300" cy="66" rx="30" ry="4" fill="#9cc3e6" stroke="#173455"/><circle cx="300" cy="66" r="3" fill="#5f9e6e" opacity=".7"/>'+
      '<circle cx="446" cy="30" r="15" fill="#f2c14e" stroke="#b8892d" stroke-width="2"/>'+
      '<path d="M446 8 v-5 M446 52 v5 M424 30 h-5 M468 30 h5 M430 14 l-4 -4 M462 14 l4 -4" stroke="#b8892d" stroke-width="2"/>'+
      rot(76,58,"Saída","start")+rot(300,52,"Reflexo na água")+rot(420,36,"Sol","end")+
    '</g>'+
    '<g data-g="1">'+
      '<path d="M434 118 L470 112 L470 300 L434 292 Z" fill="#e4e8ef" stroke="#173455" stroke-width="1"/>'+
      '<path d="M444 122 h14 v5 q10 8 10 18 q0 10 -10 13 h-14 q-10 -3 -10 -13 q0 -10 10 -18 z" fill="#4a5568"/>'+
      '<g fill="#4a5568"><ellipse cx="450" cy="192" rx="16" ry="7"/><path d="M462 189 L466 178 L470 180 L468 192 Z"/><rect x="438" y="196" width="3" height="10"/><rect x="445" y="196" width="3" height="10"/><rect x="454" y="196" width="3" height="10"/><rect x="460" y="196" width="3" height="10"/></g>'+
      preso(330)+preso(362)+preso(394)+
      rot(468,232,"Sombras","end")+rot(380,324,"Prisioneiros acorrentados")+
    '</g>'+
    '<g data-g="2">'+
      '<rect x="268" y="236" width="14" height="64" fill="#a7b2c4" stroke="#173455" stroke-width="2"/>'+
      carregador(205)+carregador(240)+jarro+cavalo+
      rot(280,324,"Muro baixo","end")+rot(222,166,"Objetos carregados")+
    '</g>'+
    '<g data-g="3">'+
      '<line x1="125" y1="205" x2="448" y2="142" stroke="#b8892d" stroke-width="1.5" stroke-dasharray="6 4"/>'+
      '<line x1="125" y1="205" x2="448" y2="192" stroke="#b8892d" stroke-width="1.5" stroke-dasharray="6 4"/>'+
      '<rect x="95" y="228" width="62" height="10" rx="3" fill="#a7b2c4" stroke="#173455"/>'+
      '<path d="M112 228 Q108 212 118 200 Q118 212 124 206 Q122 194 132 186 Q130 204 140 212 Q144 220 138 228 Z" fill="#e8742a" stroke="#a23b12" stroke-width="2"/>'+
      '<path d="M120 228 Q118 218 126 212 Q128 220 132 218 Q134 224 132 228 Z" fill="#f6c34a"/>'+
      rot(126,258,"Fonte de luz: fogo")+
    '</g>'+
  '</svg>';
  var fig=api.el("figure","vx-F04-fig"); var s=api.svg(svgTxt); fig.appendChild(s); caixa.appendChild(fig);
  var G={}; [1,2,3,4].forEach(function(k){ G[k]=s.querySelector('[data-g="'+k+'"]'); });
  var info=api.el("div","vx-F04-info"); caixa.appendChild(info);
  var nav=api.el("div","vx-F04-nav"); caixa.appendChild(nav);
  var atual=parseInt(api.ler("passo"),10); if(!(atual>=1&&atual<=4)) atual=1;
  var botoes=[];
  var ant=api.botao("← Passo anterior",function(){ if(atual>1) mostrar(atual-1,true); });
  var prox=api.botao("Próximo passo →",function(){ if(atual<4) mostrar(atual+1,true); });
  nav.appendChild(ant); nav.appendChild(prox);
  function mostrar(k,avisar){
    var antes=atual; atual=k;
    [1,2,3,4].forEach(function(g){
      if(!G[g]) return;
      var vis=g<=k; G[g].setAttribute("display",vis?"inline":"none");
      if(G[g].classList){ G[g].classList.remove("vx-F04-novo");
        if(vis&&avisar&&g>antes&&!api.movimentoReduzido) G[g].classList.add("vx-F04-novo"); }
    });
    var p=P[k-1];
    s.setAttribute("aria-label","Ilustração didática da caverna, passo "+k+" de 4, "+p.nome+". Elementos visíveis: "+
      P.slice(0,k).map(function(x){return x.itens.join("; ");}).join("; ")+".");
    info.innerHTML="";
    info.appendChild(api.el("h4",null,"Passo "+k+" de 4: "+p.nome));
    info.appendChild(api.el("p",null,p.leg));
    var ul=api.el("ul"); ul.setAttribute("aria-label","Rótulos novos neste passo");
    p.itens.forEach(function(t){ ul.appendChild(api.el("li",null,t)); }); info.appendChild(ul);
    info.appendChild(api.el("p","vx-F04-perg","Pergunta: "+p.perg));
    if(k===4) info.appendChild(api.el("p","vx-F04-lim","Limite do desenho: do lado de fora, coisas visíveis representam o que, para Platão, só o pensamento alcança. Associar cada parte a um grau da Linha Dividida é interpretação, não uma legenda escrita por Platão."));
    botoes.forEach(function(b,i){ b.setAttribute("aria-pressed",String(i+1===k)); });
    ant.disabled=(k===1); prox.disabled=(k===4);
    api.salvar("passo",k);
    if(avisar) api.anunciar("Passo "+k+" de 4: "+p.nome+". "+p.itens.join(". ")+".");
  }
  P.forEach(function(p,i){ var b=api.botao(p.curto,function(){ mostrar(i+1,true); }); botoes.push(b); bts.appendChild(b); });
  mostrar(atual,false);
};
