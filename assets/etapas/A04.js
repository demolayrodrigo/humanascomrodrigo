/* Humanas com Rodrigo — A04 (Renascimento Italiano e Nórdico) em quatro etapas.
   Piloto editorial de 31/12/2026, versão 1. Conteúdo próprio de cada etapa; a teoria completa continua na aula (âncoras #tema1…#tema7).
   Recurso visual central: A04-obras (A Escola de Atenas, de Rafael, e Os Embaixadores, de Holbein, lado a lado, com zoom independente). */
(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["A04"]={
  codigo:"A04", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar o Renascimento entre os séculos XV e XVI, nas cidades mercantis italianas e nos centros flamengos, alemães e ingleses, onde papas, banqueiros, príncipes e diplomatas encomendavam e pagavam as obras.",
    conceituar:"Definir perspectiva linear, ponto de fuga, linha do horizonte, ortogonais, escorço, afresco, óleo em veladuras, anamorfose, humanismo e mecenato, separando técnica, função e significado.",
    problematizar:"Se a perspectiva e o detalhe minucioso parecem apenas “imitar a natureza”, que escolhas de quem pagou e de quem pintou eles organizam, e até onde uma leitura simbólica pode ir sem documento que a sustente?",
    relacionar:"Ligar a obra de arte à arte medieval e a Giotto (A03), ao humanismo e à revolução científica (F11), às Reformas e à política de 1533 (G07), a Platão (F04) e ao Barroco que vem depois (A05).",
    resolver:"Diante de uma imagem, descrever primeiro o que se vê (figuras, espaço, luz, objetos), depois relacionar com técnica, encomenda e contexto, e só então escolher a interpretação que as evidências sustentam."
  },
  etapas:[
  /* ───────────── ETAPA 1 ───────────── */
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue separar, em frases sobre uma obra renascentista, o que é descrição verificável na imagem e o que é interpretação, e localizar o ponto de fuga de uma pintura em perspectiva linear.",
    blocos:[
      {tipo:"texto", html:`<h3>Uma situação de todo dia</h3>
<p>Fotografe o corredor da escola a partir do meio. No chão, as juntas do piso são paralelas; na foto, parecem correr para um mesmo ponto lá no fundo. As portas mais distantes saem menores, embora tenham o mesmo tamanho das próximas. Ninguém estranha: a imagem “parece natural”.</p>
<p>No século XV, pintores e arquitetos de Florença transformaram essa experiência em <strong>regra geométrica</strong>. Ao norte dos Alpes, outros pintores levaram ao extremo a observação de tecidos, metais e reflexos com a tinta a óleo. Este módulo compara as duas tradições com duas obras identificadas: <em>A Escola de Atenas</em>, afresco de Rafael (1509–1511), e <em>Os Embaixadores</em>, óleo de Hans Holbein, o Jovem (1533). A regra do módulo é simples: <strong>observar antes de interpretar</strong>.</p>`},
      {tipo:"texto", html:`<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Perspectiva linear</strong>: método geométrico para representar profundidade numa superfície plana; as linhas que, na cena, seguem para o fundo convergem num ponto.</li>
<li><strong>Ponto de fuga</strong>: o ponto para onde convergem essas linhas. Fica sobre a <strong>linha do horizonte</strong>, que corresponde à altura dos olhos de quem olha.</li>
<li><strong>Ortogonais</strong>: as linhas da cena que vão em direção ao fundo (bordas do piso, cornijas, degraus vistos de lado).</li>
<li><strong>Afresco</strong>: pintura sobre reboco ainda úmido; a cor se fixa na parede ao secar.</li>
<li><strong>Óleo sobre madeira</strong>: pigmento misturado a óleo, aplicado em camadas finas (veladuras) sobre painel.</li>
<li><strong>Anamorfose</strong>: imagem deformada de propósito, que só se recompõe vista de um ângulo específico.</li>
<li><strong>Mecenato</strong> (ou patronato): encomenda e financiamento de obras por papas, príncipes, banqueiros ou particulares, que definem lugar, função e, muitas vezes, assunto.</li>
</ul>`},
      {tipo:"visual", id:"A04-obras", titulo:"Duas obras lado a lado: Rafael e Holbein",
        pergunta:"Antes de interpretar: que três elementos você consegue descrever em cada obra, sem usar palavras como “simboliza” ou “representa”?",
        observar:"Comece pela obra inteira. Repare no lugar das figuras, no espaço (arquitetura, piso, estante) e nos objetos. Só depois abra um detalhe da lista.",
        acao:"Escolha um detalhe de cada obra e escreva uma frase de descrição para cada um (o que está ali, onde, com que forma e cor).",
        devolutiva:"Boas descrições dizem o que está na imagem e onde: “no centro, sob o arco mais distante, dois homens caminham para a frente; o mais velho ergue o indicador”; “no piso, entre os dois homens, há uma forma clara e alongada na diagonal”. Frases como “Platão defende as ideias” ou “o crânio lembra a morte” já são interpretações: podem estar certas, mas dependem de identificação, tradição ou documento. Separar as duas operações é o primeiro passo para responder questões com imagem.",
        texto_alternativo:`<p>Recurso com duas reproduções de obras em domínio público, lado a lado (no celular, uma de cada vez, com botões para alternar).</p>
<p>Obra 1: <em>A Escola de Atenas</em>, de Rafael, afresco de 1509–1511 na Stanza della Segnatura, Palácios Apostólicos, Vaticano. A fotografia mostra a parede inteira: no alto, um grande arco pintado com friso; dentro dele, uma arquitetura de pilares, nichos com estátuas e três arcos sucessivos que se abrem para o céu. Sob o arco mais distante, no centro, dois homens caminham para a frente: um mais velho, de barba branca, com o indicador erguido e um livro na outra mão; outro, mais jovem, com a mão direita aberta e estendida para a frente, palma para baixo, e um livro apoiado na coxa. Cerca de cinquenta figuras se distribuem em dois níveis: uma plataforma ao fundo e degraus que descem para o primeiro plano. Nos degraus, um homem seminu está semideitado; à frente, um homem sentado escreve apoiado num bloco. À direita, um homem curvado traça com um compasso sobre uma pequena lousa, cercado de jovens; ao lado, figuras seguram um globo com estrelas e outro globo. Na extremidade direita, um jovem de boina preta olha para fora da cena. Abaixo da cena há uma faixa de painéis monocromáticos e, à esquerda, uma porta real da sala.</p>
<p>Obra 2: <em>Os Embaixadores</em>, de Hans Holbein, o Jovem, óleo sobre carvalho de 1533, National Gallery, Londres. Dois homens em pé, de corpo inteiro, diante de uma cortina verde de damasco. O da esquerda veste gibão de cetim rosado, casaco escuro forrado de pele clara, boina preta e corrente com medalhão; segura uma adaga. O da direita veste uma longa túnica escura e barrete. Entre eles, uma estante de dois níveis: em cima, sobre um tapete, um globo celeste e instrumentos de metal e madeira para medir tempo e posição de astros; embaixo, um globo terrestre, um alaúde, um livro de música aberto, um livro com um esquadro e um estojo de flautas. No piso de mosaico, entre os pés dos dois, há uma forma clara, alongada e deformada, atravessada na diagonal. No canto superior esquerdo, parcialmente coberto pela cortina, aparece um pequeno crucifixo.</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Tarefa</strong>: classificar três frases sobre o centro de <em>A Escola de Atenas</em>.</p>
<ol>
<li>“O homem de barba branca ergue o indicador para cima.” <strong>Descrição</strong>: qualquer pessoa confere na imagem.</li>
<li>“As linhas das cornijas convergem entre os dois homens do centro.” <strong>Descrição com medida</strong>: confere-se prolongando as linhas (ligue a camada Perspectiva no recurso).</li>
<li>“O gesto para cima indica o mundo das ideias de Platão.” <strong>Interpretação</strong>: depende de identificar a figura como Platão (os Museus Vaticanos registram que ela segura o <em>Timeu</em>) e de conhecer a filosofia platônica.</li>
</ol>
<p><strong>Por que importa</strong>: em prova, a alternativa errada costuma pular da descrição para uma conclusão que a imagem sozinha não sustenta.</p>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p><strong>Analogia</strong>: a perspectiva funciona como olhar por uma janela com um só olho, sem mexer a cabeça; o vidro seria o quadro. Leon Battista Alberti, em <em>Da Pintura</em> (1435), comparou o quadro a uma janela aberta. <strong>Limites</strong>: ninguém vê assim (temos dois olhos e mexemos a cabeça), e o pintor escolhe onde pôr o ponto de fuga. A perspectiva é construção, não cópia automática do mundo.</p>`},
      {tipo:"aula", tema:1, texto:"Na aula completa, a seção 1 apresenta humanismo, mecenato e as inovações técnicas (perspectiva, escorço, chiaroscuro, sfumato e óleo)."}
    ],
    atividade:{ tipo:"objetiva", id:"A04-E1-A1",
      enunciado:"<p>Observe o centro de <em>A Escola de Atenas</em> no recurso visual. Qual frase é uma <strong>descrição verificável na imagem</strong>, e não uma interpretação?</p>",
      opcoes:[
        {id:"a", html:"O filósofo de barba branca defende que o conhecimento verdadeiro está no mundo das ideias.", correta:false, devolutiva:"Atraente porque a leitura é conhecida, mas é interpretação: exige identificar a figura como Platão e conhecer sua filosofia. A imagem mostra um gesto, não uma tese."},
        {id:"b", html:"O mais velho ergue o indicador; o mais jovem estende a mão com a palma para baixo.", correta:true, devolutiva:"Correto: gesto, posição e idade aparente podem ser conferidos por qualquer observador, sem saber quem são os personagens."},
        {id:"c", html:"Rafael quis mostrar que a filosofia antiga era superior à teologia cristã.", correta:false, devolutiva:"É interpretação sobre intenção do pintor, e frágil: na mesma sala, a parede oposta traz a Disputa do Sacramento, dedicada à teologia. O conjunto sugere conciliação, não superioridade."},
        {id:"d", html:"As linhas da arquitetura provam que Rafael leu o tratado de Alberti sobre pintura.", correta:false, devolutiva:"A convergência das linhas é observável, mas a conclusão vai além: a perspectiva circulava em oficinas e obras, e a imagem não prova a leitura de um livro específico."}
      ],
      explicacao:"<p>Descrever é dizer o que está na imagem e onde; interpretar é atribuir identidade, intenção ou significado. As duas operações são legítimas, mas a interpretação precisa de apoio (identificação documentada, contexto, fonte). Em questões com imagem, confira primeiro se a alternativa se apoia no que se vê.</p>"
    },
    proximo:{ texto:"Na Etapa 2, você compara as duas obras quanto à técnica, ao espaço e a quem as encomendou.", etapa:2 }
  },
  /* ───────────── ETAPA 2 ───────────── */
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue comparar Renascimento italiano e nórdico em técnica, espaço, luz e encomenda, usando evidências de duas obras identificadas e evitando a ideia de que só os italianos dominavam a perspectiva.",
    blocos:[
      {tipo:"texto", html:`<h3>O núcleo em quatro movimentos</h3>
<ol>
<li><strong>Humanismo e cidades.</strong> Nas cidades mercantis italianas (Florença, Veneza, Roma), o estudo dos textos antigos (<em>studia humanitatis</em>) valorizou a dignidade humana e o mundo observável. Isso não significou abandono da religião: a maior parte das encomendas continuou sacra.</li>
<li><strong>A perspectiva como regra.</strong> Filippo Brunelleschi demonstrou a perspectiva linear por volta de 1415; Alberti a teorizou em 1435; Masaccio a aplicou em escala monumental na <em>Santíssima Trindade</em> (c. 1427).</li>
<li><strong>O Alto Renascimento em Roma.</strong> Com o mecenato papal, Leonardo, Michelangelo e Rafael buscaram síntese entre geometria, anatomia e monumentalidade. Júlio II encomendou o teto da Capela Sistina e as salas pintadas por Rafael.</li>
<li><strong>O Norte.</strong> Em Flandres e na Alemanha, cortes e burguesia mercantil financiaram uma pintura de observação minuciosa, feita com óleo em veladuras, além da gravura difundida pela imprensa (Dürer).</li>
</ol>`},
      {tipo:"aula", tema:2, texto:"Na aula completa, a seção 2 percorre Giotto, Brunelleschi, Masaccio, Donatello e Botticelli."},
      {tipo:"aula", tema:3, texto:"A seção 3 apresenta a tríade do Alto Renascimento e descreve A Escola de Atenas."},
      {tipo:"texto", html:`<h3>Duas obras, duas encomendas</h3>
<table>
<thead><tr><th>Critério</th><th><em>A Escola de Atenas</em> (Rafael)</th><th><em>Os Embaixadores</em> (Holbein)</th></tr></thead>
<tbody>
<tr><td>Data e técnica</td><td>1509–1511; afresco</td><td>1533; óleo sobre carvalho</td></tr>
<tr><td>Lugar e encomenda</td><td>Parede da Stanza della Segnatura, no palácio papal; ciclo encomendado por Júlio II para a sala que abrigava sua biblioteca</td><td>Painel de 207 × 209,5 cm encomendado por Jean de Dinteville, embaixador francês na Inglaterra; provavelmente destinado a seu castelo em Polisy (National Gallery)</td></tr>
<tr><td>Assunto</td><td>Filósofos e sábios antigos reunidos sob arquitetura monumental; na mesma sala, outras paredes tratam de teologia, poesia e justiça</td><td>Retrato duplo de Dinteville e de seu amigo Georges de Selve, bispo de Lavaur, com objetos de saber</td></tr>
<tr><td>Espaço</td><td>Um ponto de fuga central organiza arquitetura, piso e grupos</td><td>Espaço raso, fechado pela cortina; o crânio no piso exige um segundo ponto de vista, oblíquo</td></tr>
<tr><td>Luz</td><td>Céu aberto ao fundo recorta as figuras centrais</td><td>Luz que descreve materiais: cetim, pele, metal, madeira</td></tr>
</tbody></table>`},
      {tipo:"texto", html:`<h3>Afresco e óleo: a técnica condiciona a imagem</h3>
<p>No <strong>afresco</strong>, a cor penetra no reboco úmido e seca com ele. O pintor trabalha por <em>giornate</em> (jornadas): a cada dia, só a área de reboco que conseguirá pintar. Isso exige desenho prévio (a Pinacoteca Ambrosiana, em Milão, guarda o grande cartão preparatório de <em>A Escola de Atenas</em>) e favorece formas claras e grandes campos de cor, legíveis a distância por quem está no chão da sala.</p>
<p>No <strong>óleo sobre madeira</strong>, camadas finas e translúcidas (veladuras) secam devagar, permitem correções e acumulam luz. Holbein, nascido em Augsburgo e ativo em Basileia e na Inglaterra, usa esse recurso para diferenciar cetim, pele, metal, madeira e tapete. É uma imagem feita para ser vista de perto, quase objeto a objeto.</p>
<h3>Causas e consequências em poucas linhas</h3>
<ul>
<li><strong>Causas</strong>: riqueza comercial e bancária das cidades; disputa de prestígio entre famílias, repúblicas, cortes e papado; redescoberta e estudo de textos antigos; circulação de artistas entre Norte e Sul.</li>
<li><strong>Consequências</strong>: novas regras de representação (perspectiva, anatomia, óleo); difusão de modelos pela gravura impressa; mudança no lugar social do artista.</li>
</ul>
<h3>O artista muda de lugar social</h3>
<p>Rafael se pinta entre os sábios; Holbein assina e data o quadro no piso, atrás do homem da esquerda. Os dois gestos dialogam com a reivindicação de que pintar é atividade intelectual (arte liberal), e não só ofício manual. Mas ambos trabalham sob encomenda: assinatura e autorretrato convivem com contrato e patrono.</p>`},
      {tipo:"visual", id:"A04-obras", titulo:"Perspectiva nas duas obras",
        pergunta:"Onde está o ponto de fuga de A Escola de Atenas, e que ponto de vista o crânio de Os Embaixadores exige do observador?",
        observar:"Ligue a camada Perspectiva em cada obra. Em Rafael, siga as linhas das cornijas; em Holbein, compare o eixo do crânio com o restante da cena, vista de frente.",
        acao:"Abra o detalhe “Ponto de fuga e figuras centrais” e o detalhe “Crânio anamórfico” e explique, em duas frases, o que cada construção faz com o olhar de quem está diante da obra.",
        devolutiva:"Em Rafael, as ortogonais das cornijas convergem entre as duas figuras centrais, na altura de suas mãos: a geometria conduz o olhar ao centro do debate, sob o arco mais distante. Em Holbein, a cena inteira está construída para um observador de frente, mas o crânio só se recompõe num ângulo bem rasante; a National Gallery indica olhá-lo a partir da parte inferior direita. As duas obras usam projeção geométrica: uma para unificar o espaço num centro, a outra para criar dois pontos de vista que não se veem ao mesmo tempo.",
        texto_alternativo:`<p>Em <em>A Escola de Atenas</em>, as cornijas das paredes laterais, que descem em diagonal da esquerda e da direita, prolongadas, cruzam-se entre as duas figuras centrais, na altura de suas mãos, sob o arco mais distante. Os degraus são horizontais. A arquitetura é simétrica em torno de um eixo vertical que passa por esse ponto.</p>
<p>Em <em>Os Embaixadores</em>, os dois homens, a estante e os objetos estão pintados para quem olha de frente. A forma clara do piso, entre os pés dos dois, é alongada na diagonal, da parte inferior esquerda para a direita, e não se reconhece de frente. Segundo a National Gallery, ela se revela como um crânio quando olhada em ângulo bem rasante a partir da parte inferior direita. Os círculos do mosaico do piso aparecem achatados, como elipses.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Duas confusões frequentes. <strong>1)</strong> “Renascimento é arte laica”: a maioria das encomendas seguiu religiosa, e Rafael pintou filosofia numa sala papal ao lado de uma parede dedicada à teologia. <strong>2)</strong> “Os nórdicos não conheciam perspectiva”: Holbein constrói o crânio com projeção geométrica sofisticada. A diferença está mais na ênfase (centro geométrico versus descrição de superfícies) do que em saber ou não saber.</p>`},
      {tipo:"aula", tema:4, texto:"A seção 4 detalha o Renascimento nórdico (Van Eyck, Bosch, Bruegel, Dürer) e traz a tabela comparativa com o Maneirismo."},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Comando típico</strong>: “A comparação entre as obras permite identificar, no Renascimento, a…”.</p>
<ol>
<li><strong>Grife o verbo e o objeto</strong>: “comparação entre as obras” pede algo comum <em>ou</em> diferente às duas, não um traço de só uma delas.</li>
<li><strong>Liste evidências antes de ler as alternativas</strong>: técnica (afresco, óleo), lugar (sala papal, retrato privado), espaço (ponto de fuga central, anamorfose), objetos (livros, instrumentos).</li>
<li><strong>Elimine</strong> o que é verdadeiro mas não responde (um dado só de Rafael, por exemplo) e o que generaliza demais (“toda arte renascentista era…”).</li>
<li><strong>Escolha</strong> a alternativa que as evidências das duas obras sustentam: por exemplo, valorização do saber humano e uso de recursos geométricos, em contextos de encomenda diferentes.</li>
</ol>`},
      {tipo:"conexao", codigo:"A03", tema:5, texto:"O que muda entre o espaço de Giotto, no Trecento, e a perspectiva com ponto de fuga do Quattrocento?"}
    ],
    atividade:{ tipo:"objetiva", id:"A04-E2-A1",
      enunciado:"<p>Um estudante afirmou: “O Renascimento nórdico ignorava a perspectiva, que foi conquista exclusiva dos italianos”. Qual evidência de <em>Os Embaixadores</em> contesta melhor essa afirmação?</p>",
      opcoes:[
        {id:"a", html:"O tapete da estante superior, pintado com minúcia de cores e padrões geométricos.", correta:false, devolutiva:"A minúcia mostra domínio do óleo e da textura, não de projeção espacial. É evidência de outro traço nórdico."},
        {id:"b", html:"O crânio do piso, deformado para só se recompor de um ponto de vista oblíquo.", correta:true, devolutiva:"Correto: a anamorfose é uma aplicação deliberada de projeção geométrica. Quem a constrói domina as regras da perspectiva a ponto de distorcê-las."},
        {id:"c", html:"O crucifixo do canto superior esquerdo, parcialmente coberto pela cortina verde.", correta:false, devolutiva:"O crucifixo importa para o contexto religioso de 1533, mas não diz nada sobre a construção do espaço."},
        {id:"d", html:"A data de 1533, posterior ao tratado de Alberti, que Holbein teria lido.", correta:false, devolutiva:"A data é real, mas a leitura do tratado é suposição: cronologia não prova contato com um texto."},
        {id:"e", html:"Os dois retratados em pé, de corpo inteiro e em tamanho próximo do natural.", correta:false, devolutiva:"Escala e corpo inteiro tratam do gênero retrato e da afirmação social dos retratados, não de perspectiva."}
      ],
      explicacao:"<p>Para contestar uma generalização, procure a evidência que atinge exatamente o termo em disputa (aqui, “perspectiva”). Evidências verdadeiras sobre outro aspecto da obra não refutam a afirmação.</p>"
    },
    proximo:{ texto:"Na Etapa 3, você confronta interpretações sobre a perspectiva e sobre os objetos de Holbein, com fontes identificadas.", etapa:3 }
  },
  /* ───────────── ETAPA 3 ───────────── */
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue comparar duas interpretações de uma mesma obra, indicar a evidência visual ou documental de cada uma e apontar um limite de cada leitura.",
    blocos:[
      {tipo:"texto", html:`<h3>Fontes da época</h3>
<ul>
<li><strong>Leon Battista Alberti, <em>Da Pintura</em> (1435)</strong>: o pintor traça um retângulo e o trata como uma janela aberta pela qual se vê a cena (paráfrase). É a formulação teórica mais citada da perspectiva.</li>
<li><strong>Giorgio Vasari, <em>Vidas</em> (1550; 2ª ed. 1568)</strong>: biografias que contam a arte como progresso até Michelangelo. São fonte preciosa e também construção: Vasari criou boa parte da imagem do “gênio” renascentista.</li>
<li><strong>A própria obra como documento</strong>: inscrições, retratos, objetos e o lugar para onde foi feita. Em Holbein, o livro sob o cotovelo de Selve traz a inscrição latina “aetatis suae 25” (“em seu 25º ano de idade”), visível no detalhe do recurso.</li>
</ul>
<h3>Palavras que explicam</h3>
<p><strong>Perspectiva</strong> vem do latim <em>perspicere</em>, “ver através”, o que combina com a janela de Alberti. <strong>Anamorfose</strong> vem do grego <em>aná</em> (“de novo”) e <em>morphé</em> (“forma”): uma forma que precisa ser refeita pelo olhar. <strong>Mecenato</strong> lembra Mecenas, protetor de poetas na Roma de Augusto.</p>`},
      {tipo:"aula", tema:6, texto:"O glossário etimológico da aula traz os doze termos fundamentais do módulo."},
      {tipo:"texto", html:`<h3>Debate 1: a perspectiva é técnica ou visão de mundo?</h3>
<p><strong>Interpretação A</strong> (Erwin Panofsky, <em>A perspectiva como forma simbólica</em>, 1927, em paráfrase): a perspectiva não é só um truque óptico; ela exprime uma concepção de espaço contínuo, infinito e medido a partir de um observador individual, coerente com uma época que valoriza o ponto de vista humano.</p>
<p><strong>Interpretação B</strong> (Ernst Gombrich, <em>Arte e ilusão</em>, 1960, em paráfrase): a perspectiva é um instrumento eficaz para produzir ilusão de profundidade, que funciona porque explora a maneira como vemos; tratá-la como “símbolo” de uma época arrisca exagerar.</p>
<p><strong>Evidências para pesar</strong>: em Rafael, o ponto de fuga coincide com o centro do debate filosófico, o que favorece a leitura de que a geometria organiza um sentido. Em Holbein, a mesma geometria serve para esconder um crânio, o que mostra que a técnica pode ser usada para fins muito diferentes.</p>
<h3>Debate 2: até onde vai o simbolismo dos objetos?</h3>
<p>Panofsky propôs, para a pintura flamenga, a ideia de <strong>simbolismo disfarçado</strong>: objetos cotidianos carregariam sentidos religiosos. Críticos como Craig Harbison (<em>Jan van Eyck: the play of realism</em>, 1991) alertaram para o risco de ler símbolo em tudo, sem documento. Em <em>Os Embaixadores</em>, a National Gallery lê a corda partida do alaúde e a flauta que falta como sinais de desarmonia, e o hinário luterano aberto em “Vem, Espírito Santo” e nos Dez Mandamentos como esperança de unidade cristã, no ano em que Henrique VIII rompeu com Roma. John North (<em>The Ambassadors’ Secret</em>, 2002) foi além e propôs que os instrumentos indicariam uma data e uma hora precisas: hipótese discutida, não consenso.</p>`},
      {tipo:"texto", html:`<h3>Relações interdisciplinares</h3>
<ul>
<li><strong>Matemática</strong>: a perspectiva linear é uma projeção central, em que cada ponto da cena é levado ao quadro pela reta que o liga ao olho. A anamorfose usa a mesma projeção, mas calculada para um olho colocado muito de lado; por isso, vista de frente, a forma parece esticada.</li>
<li><strong>Física</strong>: Alberti descreve a visão como uma pirâmide de raios que parte do olho e chega aos objetos, e o quadro como um corte dessa pirâmide. A óptica da época supunha propagação em linha reta, base de toda a construção.</li>
<li><strong>História</strong>: em 1533, Henrique VIII rompeu com Roma e casou-se com Ana Bolena; Dinteville estava em Londres como embaixador do rei da França. O retrato nasce no meio de uma crise religiosa e diplomática.</li>
<li><strong>Filosofia</strong>: Platão segura o <em>Timeu</em>, diálogo sobre a ordem matemática do cosmos; a arquitetura geométrica do afresco conversa com essa ideia de ordem.</li>
</ul>
<p><strong>Como comparar duas interpretações</strong>: (1) formule cada uma numa frase; (2) indique a evidência que cada uma usa; (3) diga o que cada evidência não prova; (4) decida se elas se excluem ou podem coexistir.</p>`},
      {tipo:"visual", id:"A04-obras", titulo:"Luz e composição: evidências para uma leitura",
        pergunta:"Que evidência de luz ou de composição você usaria para defender que, em Rafael, o espaço organiza um centro, e, em Holbein, a estante organiza dois mundos?",
        observar:"Ligue as camadas Luz e Composição. Em Rafael, procure onde está o céu aberto e o que fica contra ele. Em Holbein, compare os dois níveis da estante e os pontos de brilho nos materiais.",
        acao:"Escreva uma evidência e um limite: o que a camada mostra e o que ela não prova sozinha.",
        devolutiva:"Em Rafael, as aberturas de céu se alinham no eixo de simetria, e a mais distante fica exatamente atrás das cabeças das duas figuras centrais, recortadas contra o claro; os três arcos repetem esse enquadramento. Isso sustenta a leitura de um centro construído. Em Holbein, a estante superior reúne globo celeste e instrumentos de medir tempo e astros; a inferior, globo terrestre, livros e instrumentos musicais. A leitura “céu e terra” é apoiada pela National Gallery, mas é interpretação: a distribuição também pode responder a razões práticas de composição. Limite comum: luz e composição mostram ênfase, não a intenção declarada do pintor nem do encomendante.",
        texto_alternativo:`<p>Em <em>A Escola de Atenas</em>, há três aberturas para o céu, uma atrás da outra, no eixo vertical central: janelas no alto da cúpula, uma faixa de céu entre os arcos e, por fim, a abertura do arco mais distante, de céu claro. As cabeças das duas figuras centrais ficam diante dessa última abertura. Três arcos sucessivos, cada vez menores, emolduram o centro. Uma plataforma horizontal separa o grupo do fundo das figuras dos degraus e do primeiro plano.</p>
<p>Em <em>Os Embaixadores</em>, os dois homens ocupam as laterais como duas colunas verticais. A estante entre eles tem dois níveis: no de cima, sobre um tapete, um globo celeste, relógios de sol e outros instrumentos de metal e madeira; no de baixo, um globo terrestre, um alaúde, um livro de música aberto, um livro com esquadro e flautas. Há pontos de brilho intenso no cetim rosado das mangas, no forro de pele, nos anéis dourados do globo celeste, nos instrumentos de metal, na madeira do alaúde e na superfície clara da forma do piso. A forma do piso atravessa a base da composição na diagonal, a única grande diagonal da cena.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Os Museus Vaticanos identificam Heráclito, apoiado no bloco, como retrato de Michelangelo, e o jovem de boina preta à direita como autorretrato de Rafael. Outras identificações que circulam (Platão “com traços de Leonardo”) são tradição, não registro documental. Em prova, desconfie da alternativa que trata uma identificação tradicional como fato comprovado. O Smarthistory registra ainda que a figura de Heráclito foi acrescentada depois de concluído o afresco.</p>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 26 de junho de 2025, os Museus Vaticanos apresentaram restaurada a Sala de Constantino, a maior das Salas de Rafael, após cerca de dez anos de trabalho. Os restauradores confirmaram que Rafael pintou duas figuras com óleo diretamente na parede, e não em afresco (Arab News, com Associated Press, 27/06/2025). O restauro também é fonte: revela técnica e processo de trabalho da oficina.</p>`},
      {tipo:"conexao", codigo:"F04", texto:"Platão segura o Timeu em A Escola de Atenas: o que a teoria das ideias ajuda a explicar no gesto e o que a imagem não pode provar sobre a filosofia dele?"},
      {tipo:"conexao", codigo:"G07", tema:2, texto:"Por que um hinário luterano aberto num retrato de dois católicos franceses, pintado em Londres em 1533, conversa com as Reformas religiosas?"},
      {tipo:"conexao", codigo:"F11", tema:4, texto:"Os instrumentos da estante de Holbein medem tempo e posição dos astros: como se ligam à revolução científica e à matematização da natureza?"}
    ],
    atividade:{ tipo:"aberta", id:"A04-E3-A1",
      enunciado:"<p>Compare duas leituras da estante de <em>Os Embaixadores</em>. Para cada leitura, indique <strong>uma evidência</strong> (visual ou documental) e <strong>um limite</strong>. Conclua dizendo qual leitura você considera mais bem sustentada, ou se elas podem coexistir. Responda em 8 a 12 linhas.</p>",
      material:"<p><strong>Leitura A</strong>: os objetos formam uma mensagem moral e religiosa: a corda partida do alaúde e a flauta que falta indicam discórdia; o hinário luterano aberto em “Vem, Espírito Santo” e nos Dez Mandamentos indica esperança de unidade cristã, em 1533.</p><p><strong>Leitura B</strong>: os objetos formam sobretudo um repertório de saberes (astronomia, medida do tempo, geografia, aritmética, música) que afirma a cultura e a posição social dos retratados e de quem encomendou o quadro.</p>",
      criterios:[
        {nome:"Evidências", niveis:["0 — não indica evidência ou indica algo que não está na obra nem nas fontes","1 — indica evidência para só uma das leituras, ou evidências vagas (“os objetos”)","2 — indica evidência específica para cada leitura (objeto, inscrição, data, informação do acervo)"]},
        {nome:"Relação entre evidência e conclusão", niveis:["0 — afirma a conclusão sem ligá-la às evidências","1 — liga parcialmente, com salto de inferência (trata hipótese como fato)","2 — mostra como cada evidência apoia a leitura e até onde ela vai"]},
        {nome:"Limites e alternativa", niveis:["0 — não aponta limites","1 — aponta limite de apenas uma leitura","2 — aponta um limite de cada leitura e considera a possibilidade de coexistência"]}
      ],
      resposta_orientadora:"<p>A Leitura A se apoia em objetos precisos e no contexto datado: a National Gallery descreve a corda partida, a flauta ausente e o hinário com hinos luteranos, num ano marcado pela ruptura de Henrique VIII com Roma e pelo casamento com Ana Bolena. Seu limite: nenhum documento de Holbein ou de Dinteville explica o programa, e o sentido de cada objeto é inferido. A Leitura B se apoia no conjunto da estante (globo celeste, relógios de sol, globo terrestre, livro de aritmética aberto na divisão, instrumentos musicais) e no gênero retrato, que afirma status; seu limite é deixar sem explicação escolhas pouco usuais, como a corda partida e o hinário luterano. As leituras podem coexistir: um repertório de saber pode carregar também uma mensagem sobre discórdia e unidade.</p>",
      caminhos:["Defender A, reconhecendo que a ausência de documento do encomendante limita a certeza.","Defender B, explicando por que objetos de saber eram comuns em retratos de elite e admitindo que a corda partida pede explicação.","Defender a coexistência, mostrando que os mesmos objetos funcionam em dois níveis."],
      erros_comuns:["Tratar a hipótese da data astronômica como fato comprovado.","Ler símbolo em todos os objetos sem indicar evidência.","Confundir os retratados com protestantes por causa do hinário (Selve era bispo católico)."],
      bibliografia:[{ref:"FOISTER, Susan; ROY, Ashok; WYLD, Martin. Making & Meaning: Holbein’s Ambassadors. London: National Gallery Publications, 1997.", comentario:"Catálogo de exposição da National Gallery sobre a obra, com estudo técnico e leitura dos objetos."}]
    },
    proximo:{ texto:"Na Etapa 4, você enfrenta um caso inédito: avaliar um recorte da obra usado fora de contexto.", etapa:4 }
  },
  /* ───────────── ETAPA 4 ───────────── */
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue avaliar o uso de um recorte de obra renascentista, sustentando uma tese com evidências da obra inteira, da ficha técnica e do contexto de encomenda, e considerando uma interpretação alternativa.",
    blocos:[
      {tipo:"texto", html:`<h3>Leitura orientada: quem manda na imagem?</h3>
<p>Michael Baxandall, em <em>O olhar renascentista</em> (1972; ed. bras. 1991), mostra que a pintura do século XV era um negócio regulado por contratos. Ele analisa, por exemplo, o contrato de 1485 entre Domenico Ghirlandaio e o prior do Hospital dos Inocentes, em Florença, para uma <em>Adoração dos Magos</em>: o documento fixa prazo, preço e a qualidade do azul ultramarino a ser usado (paráfrase). A lição é dupla: o encomendante decide muito, e o olhar de quem vê também é formado pela sua época.</p>
<h3>Estudo de caso: dois encomendantes, dois usos</h3>
<p><strong>Rafael</strong> pinta para o papa Júlio II, numa sala do palácio apostólico cujas quatro paredes tratam de filosofia (<em>A Escola de Atenas</em>), teologia (<em>Disputa do Sacramento</em>), poesia (<em>Parnaso</em>) e justiça. A filosofia antiga entra num programa que a harmoniza com a fé, num espaço de poder da Igreja. <strong>Holbein</strong> pinta para um diplomata, num retrato que, segundo a National Gallery, comemora a amizade de Dinteville com Selve e o tempo que passaram na Inglaterra, e que provavelmente seguiria para a residência familiar.</p>
<p><strong>Por que o lugar importa</strong>: na sala de Júlio II, quem levantasse os olhos dos livros via, numa parede, os filósofos antigos e, na oposta, a discussão teológica sobre a Eucaristia. O afresco não é uma “janela” neutra: é parte de um programa que ordena os saberes sob a autoridade papal. Já o painel de Holbein circularia num espaço privado, diante de familiares e visitantes que reconheceriam os retratados, os objetos e, talvez, o jogo do crânio.</p>`},
      {tipo:"texto", html:`<h3>Argumento e contra-argumento</h3>
<p><strong>Tese</strong>: o Renascimento foi obra de artistas geniais. <strong>Argumento</strong>: soluções como a anamorfose de Holbein ou a síntese espacial de Rafael não decorrem de nenhum contrato; dependem de saber técnico e invenção individual. Os próprios artistas assinavam, se retratavam e reivindicavam o estatuto de artes liberais.</p>
<p><strong>Contra-argumento</strong>: sem Júlio II não haveria a Stanza; sem Dinteville, não haveria o retrato duplo. Lugar, tamanho, assunto e materiais vinham da encomenda, e o mito do gênio foi em parte construído depois, por Vasari.</p>
<p><strong>Síntese possível</strong>: a obra nasce da negociação entre a invenção do artista e os interesses de quem paga. Uma boa resposta mostra os dois lados com evidências, sem escolher um herói.</p>`},
      {tipo:"visual", id:"A04-obras", titulo:"Material inédito: o recorte e a obra inteira",
        pergunta:"O que se perde quando se mostra apenas o crânio de Os Embaixadores, sem o restante do quadro?",
        observar:"Mantenha as camadas desligadas. Abra o detalhe “Crânio anamórfico” e, em seguida, volte para “Obra inteira”. Use o mapa de posição para ver o tamanho do recorte em relação ao quadro.",
        acao:"Antes de abrir a devolutiva, escreva uma hipótese: que três elementos da obra inteira mudam o sentido do crânio?",
        devolutiva:"Na obra inteira, o crânio está entre dois homens jovens, ricamente vestidos, cercados de instrumentos de saber, e só aparece para quem muda de posição; no canto, o crucifixo semiescondido acrescenta uma referência religiosa. O recorte elimina essa tensão entre afirmação do saber e do status humanos e lembrança da morte (o <em>memento mori</em>). Sem a obra inteira, não se vê que o crânio é uma surpresa construída pela perspectiva, nem que ele convive com a celebração das capacidades humanas.",
        texto_alternativo:`<p>A forma do piso ocupa cerca de metade da largura do quadro na parte inferior, mas pouca altura. Vista isoladamente, é uma faixa clara, deformada, com reentrâncias escuras. Na obra inteira, ela fica abaixo e entre os dois homens de corpo inteiro, à frente da estante com globos, relógios de sol, livros e instrumentos musicais. No canto superior esquerdo, um pequeno crucifixo aparece parcialmente coberto pela cortina. Segundo a National Gallery, a forma se revela como crânio quando olhada em ângulo rasante, a partir da parte inferior direita.</p>`},
      {tipo:"texto", html:`<h3>Roteiro para o desafio discursivo</h3>
<ol>
<li><strong>Tese</strong> em uma frase: o que o recorte acerta e o que distorce.</li>
<li><strong>Evidências da obra inteira</strong>: retratados, estante, crucifixo, inscrições, data.</li>
<li><strong>Conceito</strong>: explique a anamorfose e o que se perde ao “corrigi-la”.</li>
<li><strong>Comparação</strong>: use Rafael para testar a generalização sobre “o Renascimento”.</li>
<li><strong>Limite</strong>: diga o que não se pode afirmar sem documento (intenções do pintor ou do encomendante).</li>
<li><strong>Legenda alternativa</strong>: curta, verificável e proporcional às evidências.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Desafio do Rodrigo", html:`<p>Inverta o caso: um cartaz recorta só as duas figuras centrais de <em>A Escola de Atenas</em> com a legenda “O Renascimento abandonou a fé”. Que evidência da sala inteira você usaria para corrigir a legenda? Critérios: citar o lugar e o encomendante, citar a parede da teologia e não negar a valorização da filosofia antiga.</p>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Em temas sobre patrimônio cultural ou acesso à arte, o restauro da Sala de Constantino (2025) mostra que conservar é também produzir conhecimento sobre técnicas. Já a anamorfose de Holbein serve como repertório sobre ponto de vista: uma mesma imagem muda conforme o lugar de quem olha. Use o repertório para sustentar a tese, explicando a relação, e não como enfeite.</p>`},
      {tipo:"aula", tema:5, texto:"A seção 5 mostra como o Maneirismo rompe o equilíbrio clássico: compare com a síntese espacial de Rafael."},
      {tipo:"aula", tema:7, texto:"O dossiê da aula reúne fontes primárias, perguntas de reflexão e as referências bibliográficas do módulo."},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"BAXANDALL, Michael. O olhar renascentista: pintura e experiência social na Itália da Renascença. Rio de Janeiro: Paz e Terra, 1991.", comentario:"Base da leitura orientada: contratos, encomendas e o “olhar da época”."},
        {ref:"PANOFSKY, Erwin. A perspectiva como forma simbólica. Lisboa: Edições 70, 1999.", comentario:"Ensaio de 1927 que trata a perspectiva como expressão de uma concepção de espaço; leitura exigente, ideal para o debate da Etapa 3."},
        {ref:"GOMBRICH, Ernst Hans. A história da arte. 16. ed. Rio de Janeiro: LTC, 2013.", comentario:"Visão geral clara dos dois Renascimentos, com boa introdução a Rafael e Holbein."},
        {ref:"FOISTER, Susan; ROY, Ashok; WYLD, Martin. Making & Meaning: Holbein’s Ambassadors. London: National Gallery Publications, 1997.", comentario:"Estudo do quadro pela instituição que o guarda: técnica, retratados e objetos."},
        {ref:"BURKE, Peter. O Renascimento italiano: cultura e sociedade na Itália. São Paulo: Nova Alexandria, 1999.", comentario:"Mostra o Renascimento como fenômeno social: encomendantes, artistas e público."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"A04-E4-A1",
      enunciado:"<p>Uma mostra escolar fez um cartaz que reproduz <strong>apenas o crânio</strong> de <em>Os Embaixadores</em>, já corrigido para ficar legível, com a legenda: “O Renascimento celebrava a morte, e não o ser humano”. Avalie o cartaz usando: (1) a obra inteira de Holbein e sua ficha; (2) a comparação com <em>A Escola de Atenas</em>; (3) o conceito de anamorfose. Termine propondo uma legenda alternativa de até 25 palavras, sustentada por evidências. Responda em 15 a 20 linhas.</p>",
      material:"<p>Cartaz descrito: fundo preto; no centro, a imagem do crânio, girada e “desentortada” digitalmente; abaixo, a legenda citada; no rodapé, apenas “Holbein, 1533”. Sem título da obra, acervo, encomendante ou indicação de que se trata de um recorte.</p>",
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — erro central (ex.: trata a anamorfose como defeito ou o Renascimento como arte sem religião)","1 — usa anamorfose, humanismo ou memento mori com imprecisões","2 — define e aplica corretamente anamorfose, humanismo e lembrança da morte"]},
        {nome:"Uso da obra inteira e da ficha", niveis:["0 — analisa só o crânio","1 — cita outros elementos da obra, sem ligá-los ao sentido do crânio","2 — mostra como retratados, estante, crucifixo, data e encomenda alteram o sentido do recorte"]},
        {nome:"Relação entre evidência, contexto e conclusão", niveis:["0 — conclusão sem apoio","1 — apoio parcial, com saltos (ex.: generaliza de uma obra para todo o Renascimento)","2 — conclusão proporcional às evidências, com a comparação com Rafael bem usada"]},
        {nome:"Interpretação alternativa e limites", niveis:["0 — ignora outras leituras","1 — menciona outra leitura sem examiná-la","2 — reconhece o que a legenda do cartaz capta (o crânio é real e lembra a morte) e delimita o que ela distorce"]}
      ],
      resposta_orientadora:"<p>O cartaz capta algo verdadeiro: o crânio é uma lembrança da morte, comum na arte cristã. Mas o recorte distorce a obra. Na pintura inteira, o crânio aparece entre dois jovens de elite, cercados de instrumentos de astronomia, medida do tempo, geografia, aritmética e música, isto é, de afirmações das capacidades humanas; e ele só se torna legível para quem muda de posição, efeito construído com perspectiva, que o cartaz apaga ao “corrigir” a imagem. O crucifixo semiescondido e o hinário luterano lembram o contexto religioso de 1533. A comparação com Rafael reforça a crítica: <em>A Escola de Atenas</em> celebra o saber humano dentro de um programa papal que o harmoniza com a fé. A legenda erra ao opor morte e ser humano e ao generalizar uma obra para todo o Renascimento. Legenda possível: “Holbein, 1533: saber, poder e fé convivem com a morte, que só aparece a quem muda de ponto de vista”.</p>",
      caminhos:["Criticar o recorte pela perda da tensão entre saber humano e lembrança da morte.","Criticar a correção digital, que apaga a anamorfose e o deslocamento exigido do observador.","Aceitar parte da legenda (presença da morte) e corrigir a oposição entre morte e humanismo com a comparação com Rafael."],
      erros_comuns:["Concluir, a partir de uma obra, que todo o Renascimento “celebrava a morte” ou “ignorava a religião”.","Descrever o crânio sem explicar a anamorfose.","Atribuir a Holbein ou a Dinteville intenções declaradas que nenhum documento registra."],
      bibliografia:[{ref:"BAXANDALL, Michael. O olhar renascentista. Rio de Janeiro: Paz e Terra, 1991.", comentario:"Ajuda a pensar o peso da encomenda e do público na leitura da obra."},{ref:"PANOFSKY, Erwin. A perspectiva como forma simbólica. Lisboa: Edições 70, 1999.", comentario:"Para fundamentar a relação entre perspectiva e ponto de vista do observador."}]
    },
    proximo:{ texto:"Pratique com as questões do módulo A04 no banco ou num simulado de Arte; depois, siga para A05 e compare a diagonal e a luz teatral do Barroco com o equilíbrio de Rafael.", etapa:4 }
  }
  ],
  destino_secoes:{
    "1":"Etapa 1: vocabulário (perspectiva, afresco, óleo, mecenato) e botão para a seção; Etapa 2: humanismo e cidades no quadro do núcleo.",
    "2":"Etapa 2: perspectiva como regra (Brunelleschi, Alberti, Masaccio) e botão para a seção; conexão com A03 (Giotto).",
    "3":"Etapa 2: Alto Renascimento e mecenato papal, botão para a seção; Etapa 3: identificações de figuras de A Escola de Atenas conferidas com os Museus Vaticanos; Etapa 4: estudo de caso da Stanza della Segnatura.",
    "4":"Etapa 2: Norte (óleo, gravura), tabela comparativa e botão para a seção; Etapa 3: simbolismo disfarçado e seus críticos, aplicado a Holbein (obra não tratada na aula).",
    "5":"Etapa 4: botão para a seção (Maneirismo) como comparação com Rafael; próximo passo para A05.",
    "6":"Etapa 3: etimologias de perspectiva, anamorfose e mecenato e botão para o glossário.",
    "7":"Etapa 3: Alberti e Vasari como fontes (paráfrase); Etapa 4: botão para o dossiê e bibliografia comentada, que retoma Baxandall, Panofsky, Gombrich e Burke da aula."
  },
  fontes:[
    {ref:"NATIONAL GALLERY. Hans Holbein the Younger, The Ambassadors, 1533 (NG1314).", url:"https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors", uso:"Ficha (data, técnica, suporte, dimensões, retratados, encomenda e destino provável), leitura dos objetos e ponto de vista do crânio."},
    {ref:"MUSEI VATICANI. School of Athens (Stanza della Segnatura).", url:"https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html", uso:"Livros de Platão e Aristóteles, identificações de Heráclito/Michelangelo e do autorretrato de Rafael, arquitetura inspirada no projeto de Bramante."},
    {ref:"SMARTHISTORY. Raphael, School of Athens.", url:"https://smarthistory.org/raphael-school-of-athens-2/", uso:"Datação 1509–1511, sala como biblioteca de Júlio II, estátuas de Apolo e Atena, Heráclito acrescentado depois."},
    {ref:"ARAB NEWS (com Associated Press). Restauro da Sala de Constantino, 27 jun. 2025.", url:"https://www.arabnews.com/node/2606012/amp", uso:"Fato datado do bloco Isso acontece hoje (mesma fonte do item A04-AT02)."},
    {ref:"WIKIMEDIA COMMONS. Arquivos \"The School of Athens\" by Raffaello Sanzio da Urbino.jpg e Hans Holbein the Younger - The Ambassadors - Google Art Project.jpg.", url:"https://commons.wikimedia.org/wiki/File:Hans_Holbein_the_Younger_-_The_Ambassadors_-_Google_Art_Project.jpg", uso:"Origem das reproduções já presentes no repositório (A04.jpg e G07.jpg); créditos herdados de assets/common.js, páginas não reabertas (acesso bloqueado neste ambiente)."},
    {ref:"Aula A04 do site (arte/a04/index.html), seções 1 a 7.", url:"", uso:"Fonte da teoria existente; não editada."}
  ]
};

/* ───────────── RECURSO VISUAL: duas obras lado a lado, com zoom independente ───────────── */
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["A04-obras"]=function(caixa,api){
  var P="vx-A04-", mov=!api.movimentoReduzido;
  api.estilo("vx-A04-obras",
    ".vx-A04-raiz [hidden]{display:none!important}"+
    ".vx-A04-nota{font-size:.9em;margin:0 0 .6rem}"+
    ".vx-A04-abas{display:flex;gap:.4rem;margin:0 0 .6rem;flex-wrap:wrap}"+
    ".vx-A04-grade{display:grid;grid-template-columns:1fr;gap:1rem}"+
    ".vx-A04-lado .vx-A04-grade{grid-template-columns:1fr 1fr}"+
    ".vx-A04-painel{min-width:0;border:1px solid var(--linha,#d7deea);border-radius:8px;padding:.6rem;background:var(--papel,#fff)}"+
    ".vx-A04-tit{margin:0 0 .15rem;font-size:1.05em;color:var(--tinta,#173455)}"+
    ".vx-A04-cred{margin:0 0 .5rem;font-size:.82em}"+
    ".vx-A04-vista{position:relative;width:100%;overflow:hidden;background:#eee;border:1px solid var(--linha,#d7deea);border-radius:6px}"+
    ".vx-A04-palco{position:absolute;left:0;top:0;width:100%;height:100%}"+
    ".vx-A04-anim{transition:left .35s ease,top .35s ease,width .35s ease,height .35s ease}"+
    ".vx-A04-palco img{display:block;width:100%;height:100%}"+
    ".vx-A04-palco svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}"+
    ".vx-A04-falha{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:1rem;text-align:center;background:#f4f4f4}"+
    ".vx-A04-ctrl{display:flex;flex-wrap:wrap;gap:.35rem;margin:.5rem 0;align-items:center}"+
    ".vx-A04-raiz button{font:inherit;padding:.4rem .65rem;border:2px solid var(--tinta,#173455);border-radius:6px;background:var(--papel,#fff);color:var(--tinta,#173455);cursor:pointer;min-height:44px;min-width:44px}"+
    ".vx-A04-raiz button[aria-pressed=true]{background:var(--tinta,#173455);color:#fff}"+
    ".vx-A04-raiz button:focus-visible{outline:3px solid var(--ouro,#b8892d);outline-offset:2px}"+
    ".vx-A04-raiz button:disabled{opacity:.45;cursor:default}"+
    ".vx-A04-zoom{font-size:.85em;min-width:6.5em}"+
    ".vx-A04-mapa{position:relative;width:132px;max-width:40%;border:1px solid var(--linha,#d7deea)}"+
    ".vx-A04-mapa img{display:block;width:100%;height:auto}"+
    ".vx-A04-mapa svg{position:absolute;inset:0;width:100%;height:100%}"+
    ".vx-A04-linha{display:flex;gap:.6rem;align-items:flex-start;margin:.4rem 0}"+
    ".vx-A04-linha p{margin:0;font-size:.82em}"+
    ".vx-A04-sub{font-size:.9em;font-weight:700;margin:.6rem 0 .3rem}"+
    ".vx-A04-lista{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.35rem}"+
    ".vx-A04-lista button{text-align:left;font-size:.88em}"+
    ".vx-A04-info{border-left:4px solid var(--ouro,#b8892d);background:#fffaf0;padding:.4rem .6rem;margin:.5rem 0}"+
    ".vx-A04-info p{margin:.2rem 0}"+
    ".vx-A04-leg{font-size:.85em;margin:.3rem 0 0;padding-left:1.2rem}"+
    ".vx-A04-raiz details{margin-top:.6rem;font-size:.88em}"+
    ".vx-A04-raiz summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}"+
    ".vx-A04-raiz summary:focus-visible{outline:3px solid var(--ouro,#b8892d)}"+
    ".vx-A04-raiz dl{margin:.3rem 0;display:grid;grid-template-columns:minmax(6em,auto) 1fr;gap:.2rem .6rem}"+
    ".vx-A04-raiz dt{font-weight:700}.vx-A04-raiz dd{margin:0;overflow-wrap:anywhere}"+
    ".vx-A04-sob .c-per,.vx-A04-sob .c-luz,.vx-A04-sob .c-comp{display:none}"+
    ".vx-A04-sob.on-per .c-per,.vx-A04-sob.on-luz .c-luz,.vx-A04-sob.on-comp .c-comp{display:inline}"+
    ".vx-A04-sob line,.vx-A04-sob path,.vx-A04-sob rect,.vx-A04-sob ellipse,.vx-A04-sob circle,.vx-A04-sob polyline{vector-effect:non-scaling-stroke;fill:none}"+
    ".vx-A04-sob .c-per line,.vx-A04-sob .c-per polyline,.vx-A04-sob .c-per ellipse{stroke:#d7263d;stroke-width:3}"+
    ".vx-A04-sob .c-luz rect,.vx-A04-sob .c-luz circle{stroke:#f2c14e;stroke-width:4}"+
    ".vx-A04-sob .c-comp line,.vx-A04-sob .c-comp path,.vx-A04-sob .c-comp rect{stroke:#1d7fd1;stroke-width:3;stroke-dasharray:10 6}"+
    ".vx-A04-sob .fundo{stroke:#fff!important;stroke-width:7!important;stroke-dasharray:none!important;opacity:.85}"+
    ".vx-A04-sob text{font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:5px;fill:#173455;font-family:inherit}"+
    ".vx-A04-sob .marca{stroke:#fff;stroke-width:3;stroke-dasharray:8 5}"+
    ".vx-A04-sob .marca2{stroke:#173455;stroke-width:5}"
  );

  /* Camadas: cada item gera forma(s) no SVG e uma linha de legenda numerada. Coordenadas em pixels da imagem. */
  var OBRAS=[
    {id:"rafael", aba:"Rafael, A Escola de Atenas", titulo:"A Escola de Atenas — Rafael, 1509–1511", curto:"A Escola de Atenas",
     src:"assets/img/aulas/A04.jpg", W:1100, H:853,
     legenda:"Afresco, Stanza della Segnatura, Palácios Apostólicos (Vaticano). Fotografia da parede inteira, com a moldura do arco e a base da sala. Domínio público.",
     alt:"Afresco visto de frente, com a parede inteira: um grande arco pintado emoldura uma arquitetura clássica de pilares, nichos com estátuas e três arcos sucessivos abertos para o céu. Sob o arco mais distante, no centro, dois homens caminham para a frente; o mais velho, de barba branca, ergue o indicador; o mais jovem estende a mão aberta com a palma para baixo. Cerca de cinquenta figuras ocupam uma plataforma ao fundo e degraus que descem ao primeiro plano. Abaixo, uma faixa de painéis monocromáticos e, à esquerda, uma porta real da sala.",
     ficha:[["Título","A Escola de Atenas (Scuola di Atene)"],["Autoria","Rafael Sanzio (1483–1520)"],["Datação","1509–1511"],["Técnica","Afresco"],["Dimensões","c. 5 × 7,7 m (medida usual na bibliografia; não informada na página do acervo consultada)"],["Acervo e local","Stanza della Segnatura, Palácios Apostólicos, Cidade do Vaticano (Museus Vaticanos)"],["Encomenda","Papa Júlio II, para a sala que abrigava sua biblioteca"],["Imagem","Arquivo \"The School of Athens\" by Raffaello Sanzio da Urbino.jpg, Wikimedia Commons; cópia local assets/img/aulas/A04.jpg (1100 × 853 px)"],["Licença","Obra em domínio público; reprodução registrada como domínio público em assets/common.js"],["Origem","commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"]],
     detalhes:[
      {nome:"Obra inteira", r:[0,0,1100,853], ver:"A fotografia mostra o afresco dentro do arco da parede, com a faixa de painéis monocromáticos embaixo e uma porta real à esquerda. A cena pintada ocupa o semicírculo.", ler:"Ver a parede inteira lembra que o afresco foi feito para um lugar: a sala do papa, com uma porta embaixo e outras três paredes pintadas por Rafael."},
      {nome:"Ponto de fuga e figuras centrais", r:[470,330,200,200], ver:"Dois homens caminham para a frente sob o arco mais distante. O mais velho, de barba branca, ergue o indicador e segura um livro de pé; o mais jovem estende a mão aberta com a palma para baixo e apoia um livro na coxa. As cornijas, prolongadas, cruzam-se entre os dois, na altura das mãos.", ler:"Os Museus Vaticanos identificam Platão, com o Timeu, e Aristóteles, com a Ética. A leitura usual opõe o gesto para cima (ideias) ao gesto para baixo (mundo observável); é interpretação apoiada nessa identificação."},
      {nome:"Abóbadas em caixotões", r:[400,30,360,240], ver:"Abóbadas de berço decoradas com caixotões (quadrados rebaixados) que diminuem conforme se afastam; ao fundo, janelas e céu.", ler:"Segundo os Museus Vaticanos, a arquitetura se inspira no projeto de Bramante para a nova basílica de São Pedro: arquitetura contemporânea vestida de Antiguidade."},
      {nome:"Piso e degraus", r:[180,480,840,210], ver:"Degraus horizontais separam uma plataforma do primeiro plano. No piso da frente, placas claras e escuras formam um desenho geométrico.", ler:"Os degraus organizam a cena em dois níveis; o desenho do piso reforça a profundidade."},
      {nome:"Estátua do nicho esquerdo", r:[205,125,110,195], ver:"Estátua masculina nua, em pé, num nicho, segurando um instrumento de cordas.", ler:"Apolo com a lira (Smarthistory), do lado da figura identificada como Platão."},
      {nome:"Estátua do nicho direito", r:[825,145,105,190], ver:"Estátua feminina com capacete, lança e escudo, num nicho.", ler:"Atena, ou Minerva para os romanos, deusa da sabedoria (Smarthistory), do lado da figura identificada como Aristóteles."},
      {nome:"Homem apoiado no bloco", r:[420,505,165,165], ver:"No primeiro plano, um homem de botas, sentado e isolado, apoia a cabeça na mão e escreve sobre um bloco de pedra.", ler:"Os Museus Vaticanos o identificam como Heráclito com traços de Michelangelo; o Smarthistory registra que a figura foi acrescentada depois de concluído o afresco."},
      {nome:"Homem semideitado nos degraus", r:[575,485,160,110], ver:"Um homem seminu, de manto azul, está semideitado nos degraus, afastado dos grupos, lendo uma folha.", ler:"Costuma ser identificado como Diógenes, o filósofo cínico; identificação tradicional, não documentada na obra."},
      {nome:"Grupo do compasso e dos globos", r:[830,445,200,240], ver:"Um homem curvado traça com um compasso sobre uma pequena lousa, observado por jovens. Atrás, um homem segura um globo com estrelas e outro, de costas, um globo liso.", ler:"Os Museus Vaticanos identificam Euclides ensinando geometria. Os globos remetem à astronomia e à geografia."},
      {nome:"Jovem de boina preta", r:[950,430,90,100], ver:"Na extremidade direita, entre outras cabeças, um jovem de boina preta olha para fora da cena, na direção de quem observa.", ler:"Autorretrato de Rafael, segundo os Museus Vaticanos: o pintor se inclui entre os sábios."}
     ],
     camadas:{
      per:{nome:"Perspectiva", itens:[
        {svg:'<line class="fundo" x1="566" y1="418" x2="333" y2="0"/><line x1="566" y1="418" x2="333" y2="0"/><line class="fundo" x1="566" y1="418" x2="804" y2="0"/><line x1="566" y1="418" x2="804" y2="0"/>', leg:"Cornijas das paredes laterais prolongadas: as duas diagonais seguem as arestas pintadas e se cruzam no ponto de fuga."},
        {svg:'<line x1="566" y1="418" x2="200" y2="690"/><line x1="566" y1="418" x2="400" y2="690"/><line x1="566" y1="418" x2="566" y2="690"/><line x1="566" y1="418" x2="735" y2="690"/><line x1="566" y1="418" x2="930" y2="690"/>', leg:"Linhas-guia do piso traçadas a partir do ponto de fuga (aproximadas, para mostrar a direção das ortogonais)."},
        {svg:'<polyline points="120,418 1010,418" style="stroke-dasharray:12 8"/>', leg:"Linha do horizonte, na altura do ponto de fuga."},
        {svg:'<circle cx="566" cy="418" r="11" style="stroke:#d7263d;stroke-width:4;fill:#fff"/>', leg:"Ponto de fuga, entre as duas figuras centrais, na altura de suas mãos.", n:[590,452]}
      ]},
      luz:{nome:"Luz", itens:[
        {svg:'<rect x="525" y="112" width="90" height="45"/>', leg:"Janelas no alto da cúpula, abertas para o céu.", n:[620,110]},
        {svg:'<rect x="503" y="248" width="122" height="42"/>', leg:"Faixa de céu entre os arcos do fundo.", n:[630,246]},
        {svg:'<rect x="520" y="325" width="92" height="70"/>', leg:"Abertura do arco mais distante: o céu claro fica atrás das cabeças das duas figuras centrais.", n:[618,324]}
      ]},
      comp:{nome:"Composição", itens:[
        {svg:'<line x1="566" y1="0" x2="566" y2="853"/>', leg:"Eixo vertical de simetria da arquitetura.", n:[574,24]},
        {svg:'<path d="M106 470 A460 445 0 0 1 1026 470"/><path d="M477 290 A90 100 0 0 1 657 290"/><path d="M516 365 A50 47 0 0 1 616 365"/>', leg:"Três arcos sucessivos, cada vez menores, enquadram o centro.", n:[660,200]},
        {svg:'<line x1="180" y1="508" x2="1010" y2="508"/>', leg:"Borda da plataforma: separa o grupo do fundo das figuras dos degraus e do primeiro plano.", n:[186,500]}
      ]}
     }},
    {id:"holbein", aba:"Holbein, Os Embaixadores", titulo:"Os Embaixadores — Hans Holbein, o Jovem, 1533", curto:"Os Embaixadores",
     src:"assets/img/aulas/G07.jpg", W:1100, H:1084,
     legenda:"Óleo sobre carvalho, 207 × 209,5 cm, National Gallery, Londres. Reprodução do quadro inteiro. Domínio público.",
     alt:"Pintura quase quadrada: dois homens em pé, de corpo inteiro, diante de uma cortina verde de damasco. O da esquerda veste cetim rosado, casaco escuro forrado de pele clara, boina preta e corrente com medalhão, e segura uma adaga; o da direita veste longa túnica escura e barrete. Entre eles, uma estante de dois níveis: em cima, sobre um tapete, um globo celeste e instrumentos de medir tempo e astros; embaixo, um globo terrestre, um alaúde, um livro de música aberto, outro livro com esquadro e flautas. No piso de mosaico, entre os pés dos dois, uma forma clara, alongada e deformada atravessa a cena na diagonal. No canto superior esquerdo, um pequeno crucifixo aparece parcialmente coberto pela cortina.",
     ficha:[["Título","Os Embaixadores (The Ambassadors)"],["Autoria","Hans Holbein, o Jovem (1497/98–1543)"],["Datação","1533 (data junto à assinatura, no piso)"],["Técnica e suporte","Óleo sobre carvalho"],["Dimensões","207 × 209,5 cm"],["Acervo","National Gallery, Londres (NG1314)"],["Encomenda","Jean de Dinteville, embaixador francês na Inglaterra; retrata também Georges de Selve, bispo de Lavaur; destino provável: castelo de Polisy (National Gallery)"],["Imagem","Arquivo Hans Holbein the Younger - The Ambassadors - Google Art Project.jpg, Wikimedia Commons; cópia local assets/img/aulas/G07.jpg (1100 × 1084 px)"],["Licença","Obra em domínio público; reprodução registrada como domínio público em assets/common.js"],["Origem","commons.wikimedia.org/wiki/File:Hans_Holbein_the_Younger_-_The_Ambassadors_-_Google_Art_Project.jpg"]],
     detalhes:[
      {nome:"Obra inteira", r:[0,0,1100,1084], ver:"Dois homens de corpo inteiro nas laterais, uma estante de dois níveis no centro, cortina verde ao fundo e uma forma clara e deformada no piso.", ler:"Retrato duplo de grande formato: os retratados aparecem quase em tamanho natural, com objetos que falam de saber e de posição social."},
      {nome:"Crânio anamórfico", r:[215,815,600,269], ver:"Forma clara, alongada na diagonal, com reentrâncias escuras; vista de frente, não se reconhece.", ler:"Segundo a National Gallery, revela-se como crânio quando olhada em ângulo bem rasante a partir da parte inferior direita. Crânio é motivo tradicional de lembrança da morte (memento mori)."},
      {nome:"Estante superior", r:[420,170,430,210], ver:"Sobre um tapete estampado: um globo com figuras de constelações, um cilindro dourado, um quadrante, um bloco de faces com mostradores e um instrumento de discos no alto.", ler:"A National Gallery descreve globo celeste, relógio de sol poliédrico e instrumentos para medir tempo, altura e posição dos astros: o céu medido pelo saber humano."},
      {nome:"Globo celeste", r:[405,185,150,150], ver:"Globo azul com figuras desenhadas, preso a anéis dourados.", ler:"Globo celeste, que mapeia estrelas e constelações (National Gallery)."},
      {nome:"Quadrante e relógio poliédrico", r:[560,250,170,130], ver:"Um instrumento em forma de quarto de círculo com escalas e um bloco de várias faces, cada uma com um mostrador.", ler:"Quadrante e relógio de sol poliédrico, instrumentos de medida do tempo e da altura dos astros."},
      {nome:"Instrumento de discos", r:[700,150,90,150], ver:"No alto da estante, um instrumento de madeira dourada com discos inclinados sobre um suporte.", ler:"A audiodescrição da National Gallery menciona um torquetum, instrumento astronômico para medir posições celestes."},
      {nome:"Globo terrestre", r:[440,590,120,120], ver:"Na estante inferior, um globo claro com contornos de terras e mares, com uma alça de madeira.", ler:"Globo terrestre; segundo a National Gallery, assinala Polisy, o castelo de Dinteville (detalhe pequeno demais para esta reprodução)."},
      {nome:"Alaúde e flautas", r:[560,590,290,190], ver:"Um alaúde de madeira clara, de corpo arredondado, deitado; à direita, um estojo com flautas.", ler:"A National Gallery registra uma corda partida no alaúde (pouco visível nesta reprodução) e uma flauta faltando no estojo, e os lê como sinais de desarmonia."},
      {nome:"Livros da estante inferior", r:[440,680,360,100], ver:"Um livro aberto com notação musical e texto; à esquerda, outro livro com um esquadro entre as páginas.", ler:"Hinário luterano aberto em “Vem, Espírito Santo” e nos Dez Mandamentos, e livro de aritmética aberto na divisão (National Gallery)."},
      {nome:"Crucifixo no canto", r:[0,0,70,160], ver:"No canto superior esquerdo, onde a cortina se afasta, um pequeno crucifixo prateado.", ler:"A National Gallery liga o crucifixo à esperança de redenção e de unidade cristã."},
      {nome:"Livro sob o cotovelo", r:[700,345,110,40], ver:"Sob o braço do homem da direita, um livro fechado com inscrição em letras latinas que terminam em “25”.", ler:"Inscrição “aetatis suae 25”: Georges de Selve em seu 25º ano de idade."},
      {nome:"Homem da esquerda", r:[100,90,370,380], ver:"Barba ruiva, boina preta, gibão de cetim rosado, casaco forrado de pele e corrente com medalhão.", ler:"Jean de Dinteville, o encomendante; a bibliografia identifica o medalhão como insígnia da Ordem de São Miguel."}
     ],
     camadas:{
      per:{nome:"Perspectiva", itens:[
        {svg:'<line class="fundo" x1="232" y1="1078" x2="792" y2="834"/><line x1="232" y1="1078" x2="792" y2="834"/>', leg:"Eixo da anamorfose: a forma do piso é esticada ao longo desta diagonal.", n:[700,830]},
        {svg:'<polyline points="1088,1072 960,1020" style="stroke-dasharray:10 6"/><circle cx="1080" cy="1068" r="10" style="stroke:#d7263d;stroke-width:4;fill:#fff"/>', leg:"Ponto de vista indicado pela National Gallery para o crânio: ângulo rasante, a partir da parte inferior direita.", n:[1000,1004]},
        {svg:'<ellipse cx="958" cy="1008" rx="145" ry="48"/>', leg:"Círculo do mosaico visto como elipse: o chão está em escorço, construído para quem olha de frente (contorno aproximado).", n:[830,960]}
      ]},
      luz:{nome:"Luz", itens:[
        {svg:'<circle cx="110" cy="450" r="22"/><circle cx="470" cy="340" r="22"/>', leg:"Brilhos no cetim rosado das mangas.", n:[138,446]},
        {svg:'<circle cx="370" cy="300" r="22"/>', leg:"Forro de pele: pelos claros pintados um a um.", n:[396,296]},
        {svg:'<circle cx="490" cy="215" r="22"/><circle cx="685" cy="345" r="22"/><circle cx="742" cy="215" r="22"/>', leg:"Reflexos nos metais e na madeira dourada dos instrumentos.", n:[768,212]},
        {svg:'<circle cx="760" cy="625" r="22"/>', leg:"Madeira polida do alaúde.", n:[786,620]},
        {svg:'<circle cx="720" cy="860" r="22"/>', leg:"Superfície clara da forma do piso, mais luminosa que o chão em volta.", n:[746,856]}
      ]},
      comp:{nome:"Composição", itens:[
        {svg:'<rect x="10" y="100" width="455" height="910"/><rect x="730" y="110" width="365" height="870"/>', leg:"Os dois retratados ocupam as laterais como duas colunas verticais.", n:[20,128]},
        {svg:'<line x1="420" y1="372" x2="840" y2="372"/><line x1="405" y1="768" x2="830" y2="768"/>', leg:"Estante em dois níveis: em cima, céu e tempo (globo celeste e instrumentos); embaixo, terra e cultura (globo terrestre, livros, música). Leitura apoiada pela National Gallery.", n:[426,364]},
        {svg:'<line x1="232" y1="1078" x2="792" y2="834"/>', leg:"A única grande diagonal da cena, a do crânio, corta a base horizontal e vertical da composição.", n:[300,1040]},
        {svg:'<rect x="2" y="4" width="66" height="150"/>', leg:"Crucifixo no canto, quase escondido pela cortina.", n:[76,40]}
      ]}
     }}
  ];

  var raiz=api.el("div",P+"raiz");
  raiz.appendChild(api.el("p",P+"nota","Cada obra abre inteira. Depois, escolha um detalhe ou use os botões de zoom e de deslocamento. As camadas de linhas começam desligadas; cada uma tem legenda numerada em texto."));
  var abas=api.el("div",P+"abas");abas.setAttribute("role","group");abas.setAttribute("aria-label","Alternar a obra exibida");
  raiz.appendChild(abas);
  var grade=api.el("div",P+"grade");raiz.appendChild(grade);
  var salvo=api.ler("estado");if(!salvo||typeof salvo!=="object")salvo={};
  var ativa=api.ler("ativa");if(ativa!==0&&ativa!==1)ativa=0;
  function guardar(){var o={};paineis.forEach(function(p){o[p.id]=p.estado()});api.salvar("estado",o)}
  function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}

  function montar(o){
    var st=salvo[o.id]||{};
    var sec=api.el("section",P+"painel");sec.setAttribute("aria-label",o.titulo);
    sec.appendChild(api.el("h4",P+"tit",o.titulo));
    sec.appendChild(api.el("p",P+"cred",o.legenda));
    var vista=api.el("div",P+"vista");vista.style.aspectRatio=o.W+"/"+o.H;
    var palco=api.el("div",P+"palco"+(mov?" "+P+"anim":""));
    var img=document.createElement("img");img.src=api.base+o.src;img.width=o.W;img.height=o.H;img.setAttribute("loading","lazy");img.setAttribute("decoding","async");img.alt=o.alt;
    img.addEventListener("error",function(){if(!vista.querySelector("."+P+"falha"))vista.appendChild(api.el("div",P+"falha","A imagem não carregou. A ficha, a lista de detalhes, as legendas das camadas e a versão em texto do recurso trazem as mesmas evidências."))});
    palco.appendChild(img);
    /* SVG das camadas */
    var m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+o.W+' '+o.H+'" class="'+P+'sob" role="img" aria-label="Camadas de leitura sobre '+esc(o.curto)+': veja as legendas numeradas abaixo da imagem"><title>Camadas de leitura sobre '+esc(o.curto)+'</title>';
    ["per","luz","comp"].forEach(function(k){var c=o.camadas[k];m+='<g class="c-'+k+'">';c.itens.forEach(function(it,j){m+=it.svg;if(it.n)m+='<text x="'+it.n[0]+'" y="'+it.n[1]+'" font-size="'+Math.round(o.W/36)+'">'+(j+1)+'</text>'});m+='</g>'});
    m+='<rect class="marca2" x="0" y="0" width="0" height="0" visibility="hidden"/><rect class="marca" x="0" y="0" width="0" height="0" visibility="hidden"/></svg>';
    var svg=api.svg(m);palco.appendChild(svg);
    vista.appendChild(palco);sec.appendChild(vista);
    var marcas=[svg.querySelector(".marca2"),svg.querySelector(".marca")];
    var textos=Array.prototype.slice.call(svg.querySelectorAll("text"));
    /* controles de zoom e deslocamento */
    var ctrl=api.el("div",P+"ctrl");ctrl.setAttribute("role","group");ctrl.setAttribute("aria-label","Zoom e deslocamento em "+o.curto);
    var v={x:0,y:0,w:o.W,h:o.H};
    var bMais=api.botao("+",function(){zoom(1/1.5)});bMais.setAttribute("aria-label","Aproximar "+o.curto);
    var bMenos=api.botao("−",function(){zoom(1.5)});bMenos.setAttribute("aria-label","Afastar "+o.curto);
    var nivel=api.el("span",P+"zoom","");nivel.setAttribute("aria-hidden","true");
    var setas=[["←","Mover para a esquerda",-1,0],["→","Mover para a direita",1,0],["↑","Mover para cima",0,-1],["↓","Mover para baixo",0,1]].map(function(s){var b=api.botao(s[0],function(){v.x+=s[2]*v.w*.25;v.y+=s[3]*v.h*.25;limitar();aplicar();guardar();api.anunciar(s[1]+": "+o.curto)});b.setAttribute("aria-label",s[1]+" em "+o.curto);return b});
    var bInteira=api.botao("Obra inteira",function(){escolher(0,true)});
    [bMais,bMenos,nivel].concat(setas).concat([bInteira]).forEach(function(b){ctrl.appendChild(b)});
    sec.appendChild(ctrl);
    /* mapa de posição */
    var linha=api.el("div",P+"linha");
    var mapa=api.el("div",P+"mapa");mapa.setAttribute("aria-hidden","true");
    var mi=document.createElement("img");mi.src=api.base+o.src;mi.width=o.W;mi.height=o.H;mi.setAttribute("loading","lazy");mi.setAttribute("decoding","async");mi.alt="";
    mapa.appendChild(mi);
    var msvg=api.svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+o.W+' '+o.H+'" preserveAspectRatio="none"><rect x="0" y="0" width="'+o.W+'" height="'+o.H+'" style="fill:none;stroke:#b8892d;stroke-width:'+Math.round(o.W/90)+'"/></svg>');
    mapa.appendChild(msvg);var mrect=msvg.querySelector("rect");
    linha.appendChild(mapa);
    var posTxt=api.el("p",null,"");linha.appendChild(posTxt);
    sec.appendChild(linha);
    /* camadas */
    sec.appendChild(api.el("p",P+"sub","Camadas opcionais"));
    var cbox=api.el("div",P+"ctrl");cbox.setAttribute("role","group");cbox.setAttribute("aria-label","Camadas sobre "+o.curto);
    var ligadas={per:false,luz:false,comp:false};
    var legs={};
    var botC={};
    ["per","luz","comp"].forEach(function(k){
      var b=api.botao(o.camadas[k].nome,function(){ligadas[k]=!ligadas[k];camadas();guardar();api.anunciar("Camada "+o.camadas[k].nome+(ligadas[k]?" ligada em ":" desligada em ")+o.curto+(ligadas[k]?". Legenda numerada abaixo dos botões.":"."))});
      b.setAttribute("aria-pressed","false");botC[k]=b;cbox.appendChild(b)});
    sec.appendChild(cbox);
    ["per","luz","comp"].forEach(function(k){
      var box=api.el("div",null);box.hidden=true;
      box.appendChild(api.el("p",P+"sub","Legenda: "+o.camadas[k].nome));
      var ol=document.createElement("ol");ol.className=P+"leg";
      o.camadas[k].itens.forEach(function(it){ol.appendChild(api.el("li",null,it.leg))});
      box.appendChild(ol);sec.appendChild(box);legs[k]=box});
    function camadas(){["per","luz","comp"].forEach(function(k){svg.classList.toggle("on-"+k,ligadas[k]);botC[k].setAttribute("aria-pressed",ligadas[k]?"true":"false");legs[k].hidden=!ligadas[k]})}
    /* detalhes */
    sec.appendChild(api.el("p",P+"sub","Detalhes pré-definidos"));
    var ul=api.el("ul",P+"lista");
    var det=0;
    var bDet=o.detalhes.map(function(d,i){var li=document.createElement("li");var b=api.botao(d.nome,function(){escolher(i,true)});b.setAttribute("aria-pressed","false");li.appendChild(b);ul.appendChild(li);return b});
    sec.appendChild(ul);
    var info=api.el("div",P+"info");info.setAttribute("aria-live","polite");
    var pVer=api.el("p",null,"");var pLer=api.el("p",null,"");pLer.hidden=true;
    var bLer=api.botao("Mostrar leitura",function(){pLer.hidden=!pLer.hidden;bLer.textContent=pLer.hidden?"Mostrar leitura":"Ocultar leitura";bLer.setAttribute("aria-expanded",pLer.hidden?"false":"true")});
    bLer.setAttribute("aria-expanded","false");
    info.appendChild(pVer);info.appendChild(bLer);info.appendChild(pLer);sec.appendChild(info);
    /* ficha */
    var dt=document.createElement("details");var su=document.createElement("summary");su.textContent="Ficha da obra e da imagem";dt.appendChild(su);
    var dl=document.createElement("dl");o.ficha.forEach(function(f){dl.appendChild(api.el("dt",null,f[0]));dl.appendChild(api.el("dd",null,f[1]))});
    dt.appendChild(dl);sec.appendChild(dt);

    function limitar(){var minW=o.W/8;if(v.w<minW)v.w=minW;if(v.w>o.W)v.w=o.W;v.h=v.w*o.H/o.W;if(v.x<0)v.x=0;if(v.y<0)v.y=0;if(v.x>o.W-v.w)v.x=o.W-v.w;if(v.y>o.H-v.h)v.y=o.H-v.h}
    function zoom(f){var cx=v.x+v.w/2,cy=v.y+v.h/2;v.w*=f;limitar();v.x=cx-v.w/2;v.y=cy-v.h/2;limitar();aplicar();guardar();api.anunciar("Ampliação "+nivelTxt()+" em "+o.curto)}
    function nivelTxt(){var z=o.W/v.w;return (Math.round(z*10)/10).toString().replace(".",",")+"×"}
    function aplicar(){
      palco.style.width=(o.W/v.w*100)+"%";palco.style.height=(o.H/v.h*100)+"%";
      palco.style.left=(-v.x/v.w*100)+"%";palco.style.top=(-v.y/v.h*100)+"%";
      nivel.textContent="Zoom "+nivelTxt();
      bMais.disabled=v.w<=o.W/8+0.5;bMenos.disabled=v.w>=o.W-0.5;
      var inteira=v.w>=o.W-0.5;
      setas.forEach(function(b){b.disabled=inteira});
      mrect.setAttribute("x",v.x);mrect.setAttribute("y",v.y);mrect.setAttribute("width",v.w);mrect.setAttribute("height",v.h);
      var fs=Math.max(7,(o.W/36)*Math.pow(v.w/o.W,0.7));textos.forEach(function(t){t.setAttribute("font-size",fs.toFixed(1));t.style.strokeWidth=(fs/6).toFixed(1)+"px"});
      posTxt.textContent=inteira?"Mapa de posição: você está vendo a obra inteira.":"Mapa de posição: o retângulo dourado mostra a área ampliada ("+Math.round(v.w*v.h/(o.W*o.H)*100)+"% da obra), na região "+regiao()+".";
    }
    function regiao(){var cx=(v.x+v.w/2)/o.W,cy=(v.y+v.h/2)/o.H;var h=cx<.36?"esquerda":cx>.64?"direita":"central";var ve=cy<.36?"superior":cy>.64?"inferior":"média";return ve+" "+h}
    function escolher(i,anunciar){
      det=i;var d=o.detalhes[i],r=d.r;
      bDet.forEach(function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false")});
      if(i===0){v={x:0,y:0,w:o.W,h:o.H}}
      else{var w=Math.max(r[2],r[3]*o.W/o.H)*1.15;v={x:r[0]+r[2]/2-w/2,y:0,w:w,h:0};limitar();v.y=r[1]+r[3]/2-v.h/2;v.x=r[0]+r[2]/2-v.w/2;limitar()}
      marcas.forEach(function(mk){mk.setAttribute("x",r[0]);mk.setAttribute("y",r[1]);mk.setAttribute("width",r[2]);mk.setAttribute("height",r[3]);mk.setAttribute("visibility",i===0?"hidden":"visible")});
      pVer.innerHTML="";pVer.appendChild(api.el("strong",null,"Observe: "));pVer.appendChild(document.createTextNode(d.ver));
      pLer.innerHTML="";pLer.appendChild(api.el("strong",null,"Leitura: "));pLer.appendChild(document.createTextNode(d.ler));
      pLer.hidden=true;bLer.textContent="Mostrar leitura";bLer.setAttribute("aria-expanded","false");
      aplicar();
      if(anunciar){guardar();api.anunciar(o.curto+": "+d.nome+". "+d.ver)}
    }
    /* restaurar estado */
    var dIni=(typeof st.d==="number"&&st.d>=0&&st.d<o.detalhes.length)?st.d:0;
    escolher(dIni,false);
    if(st.v&&typeof st.v.w==="number"&&typeof st.v.x==="number"&&typeof st.v.y==="number"){v={x:st.v.x,y:st.v.y,w:st.v.w,h:0};limitar();aplicar()}
    if(st.c&&typeof st.c==="object"){["per","luz","comp"].forEach(function(k){ligadas[k]=st.c[k]===true})}
    camadas();
    return {id:o.id, el:sec, nome:function(){return o.detalhes[det].nome},
      estado:function(){return {d:det,v:{x:Math.round(v.x),y:Math.round(v.y),w:Math.round(v.w)},c:{per:ligadas.per,luz:ligadas.luz,comp:ligadas.comp}}}};
  }
  var paineis=OBRAS.map(function(o){var p=montar(o);grade.appendChild(p.el);return p});
  var botAba=OBRAS.map(function(o,i){var b=api.botao(o.aba,function(){ativa=i;api.salvar("ativa",i);modo();api.anunciar("Exibindo "+o.curto+". Detalhe selecionado: "+paineis[i].nome()+".")});b.setAttribute("aria-pressed","false");abas.appendChild(b);return b});
  caixa.appendChild(raiz);
  function modo(){
    var w=raiz.clientWidth||caixa.clientWidth||window.innerWidth||1000;
    var lado=w>=700;
    raiz.classList.toggle(P+"lado",lado);abas.hidden=lado;
    paineis.forEach(function(p,i){p.el.hidden=!lado&&i!==ativa});
    botAba.forEach(function(b,i){b.setAttribute("aria-pressed",(!lado&&i===ativa)?"true":"false")});
  }
  modo();
  if(typeof ResizeObserver!=="undefined"){var ro=new ResizeObserver(function(){modo()});ro.observe(raiz)}
  else window.addEventListener("resize",modo);
};
