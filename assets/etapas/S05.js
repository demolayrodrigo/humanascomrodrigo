/* Humanas com Rodrigo — S05 (Karl Marx: Classes Sociais, Trabalho e Ideologia) em quatro etapas.
   Piloto editorial de 31/12/2026, versão 1. Conteúdo próprio de cada etapa; a teoria completa continua na aula (âncoras #tema1…#tema7). */
(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["S05"]={
  codigo:"S05", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar Marx na Europa da Revolução Industrial, com suas fábricas têxteis, jornadas longas e leis fabris, e no diálogo crítico com Hegel, Feuerbach e a economia política de Smith e Ricardo.",
    conceituar:"Definir com precisão meios de produção, força de trabalho, salário, valor novo, tempo necessário e excedente, mais-valia, classe, ideologia, alienação e fetichismo, sem trocar um pelo outro.",
    problematizar:"Se o contrato entre empresa e trabalhador é livre e a troca parece justa, de onde vem o excedente apropriado, e por que uma pessoa bem paga ainda pode ser explorada no sentido marxiano?",
    relacionar:"Ligar Marx à Revolução Industrial (G12), à alienação e à práxis (F22), à uberização (S14), à globalização (GE12) e ao tema do trabalho na redação (R11), comparando sua leitura com as de Durkheim e Weber.",
    resolver:"Ler o comando, separar os dados do caso (propriedade, jornada, salário, controle) e escolher o conceito que explica o mecanismo descrito, e não apenas a aparência da situação."
  },
  etapas:[
  /* ───────────── ETAPA 1 ───────────── */
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue explicar com um exemplo numérico a diferença entre força de trabalho, salário e valor novo produzido, e mostrar por que faturamento menos salários não é mais-valia.",
    blocos:[
      {tipo:"texto", html:`<h3>Uma situação de todo dia</h3>
<p>Pense em uma confecção de camisetas. O galpão, as máquinas de costura, o tecido e a linha pertencem à empresa. A costureira chega às 7h, trabalha oito horas e recebe um salário por dia. Duas perguntas abrem toda a sociologia de Marx neste módulo: <strong>quem possui os meios de produção?</strong> E <strong>o que, exatamente, a trabalhadora vende?</strong></p>
<p>A resposta intuitiva seria “ela vende o trabalho dela”. Marx propõe outra: ela vende a sua <strong>força de trabalho</strong>, isto é, a capacidade de trabalhar durante certo tempo. A empresa paga por essa capacidade e passa a usá-la durante a jornada. O que essa capacidade produz no uso é outra coisa, e é aí que mora o problema.</p>`},
      {tipo:"texto", html:`<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Meios de produção</strong>: tudo aquilo com que e sobre o que se trabalha (máquinas, ferramentas, terra, matérias-primas, galpão).</li>
<li><strong>Força de trabalho</strong>: a capacidade física e intelectual de trabalhar, vendida por um tempo.</li>
<li><strong>Salário</strong>: o preço pago pela força de trabalho. Em Marx, o valor dela corresponde ao que é preciso para reproduzir a vida do trabalhador e de sua família, com um componente histórico e social, e não apenas o mínimo biológico.</li>
<li><strong>Valor novo</strong>: o valor que o trabalho vivo acrescenta durante a jornada. Não inclui o valor do tecido e do desgaste das máquinas, que apenas passa para o produto.</li>
<li><strong>Tempo de trabalho necessário</strong>: a parte da jornada em que o valor novo criado equivale ao salário.</li>
<li><strong>Tempo de trabalho excedente</strong>: o restante da jornada.</li>
<li><strong>Mais-valia</strong> (ou <strong>mais-valor</strong>, na tradução da Boitempo para o alemão <em>Mehrwert</em>): o valor novo criado no tempo excedente e apropriado pelo dono dos meios de produção.</li>
</ul>`},
      {tipo:"visual", id:"S05-hq", titulo:"HQ: um dia na confecção (ilustração didática)",
        pergunta:"Em qual quadro aparece o elemento que permite falar em mais-valia, e por quê?",
        observar:"Compare o que pertence à empresa e o que pertence à trabalhadora no primeiro quadro; depois acompanhe o relógio e a pilha de camisetas até o holerite.",
        acao:"Escolha um quadro e escreva em uma frase qual é o elemento central que ele mostra.",
        devolutiva:"O elemento decisivo está no terceiro quadro: o trabalho continua depois do ponto em que o valor novo criado já equivale ao salário. O primeiro quadro mostra a condição (os meios de produção são da empresa e a trabalhadora só tem a força de trabalho); o segundo, o tempo necessário; o quarto, a aparência criada pelo salário, que parece pagar o dia inteiro. Sem o tempo excedente não há mais-valia, por mais que a empresa fature.",
        texto_alternativo:`<p>Ilustração didática em quatro quadros, cena hipotética contemporânea; não é documento de época.</p>
<p>Quadro 1, 7h: uma costureira chega à confecção. Etiquetas indicam que galpão, máquina de costura e tecido são da empresa e que a trabalhadora traz a própria capacidade de trabalhar. Um cartaz informa: jornada de 8 horas, salário de R$ 160 por dia.</p>
<p>Quadro 2, 11h: o relógio marca quatro horas de trabalho e há uma pilha de camisetas. A legenda informa que, pelas contas hipotéticas do exemplo, o valor novo criado até ali equivale a R$ 160.</p>
<p>Quadro 3, 15h: a pilha cresceu e uma prancheta mostra a meta do turno. A legenda informa que mais quatro horas de trabalho serão feitas e que o valor novo criado nelas, outros R$ 160, fica com a empresa.</p>
<p>Quadro 4, 17h: a trabalhadora sai com um holerite em que se lê “R$ 160 — 8 horas”. A legenda pergunta o que, exatamente, foi pago.</p>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p><strong>Analogia</strong>: é como alugar uma bicicleta por um dia. Você paga o aluguel, não o valor de tudo o que fará pedalando. <strong>Limites</strong>: a bicicleta não cria valor novo, e a força de trabalho cria; ela não se separa de uma pessoa, que se cansa, negocia, resiste e se organiza; e o preço dela não é fixado só pela técnica, mas também por lutas e padrões de vida de cada época.</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Dados hipotéticos</strong> (números escolhidos para o raciocínio, não são dados reais): jornada de 8 h; salário de R$ 160 por dia; tecido, linha e desgaste das máquinas consumidos no dia valem R$ 400; cada hora de trabalho acrescenta R$ 40 de valor novo. Suponha que o produto seja vendido pelo seu valor.</p>
<ol>
<li><strong>Valor novo do dia</strong>: 8 h × R$ 40 = R$ 320.</li>
<li><strong>Tempo necessário</strong>: R$ 160 ÷ R$ 40 = 4 h. <strong>Tempo excedente</strong>: 8 − 4 = 4 h.</li>
<li><strong>Mais-valia</strong>: R$ 320 − R$ 160 = R$ 160 (as 4 h excedentes).</li>
<li><strong>Valor do produto do dia</strong>: R$ 400 (transferido dos meios de produção) + R$ 320 (valor novo) = R$ 720.</li>
</ol>
<p><strong>A armadilha</strong>: faturamento menos salários dá R$ 720 − R$ 160 = R$ 560. Esse número não é a mais-valia, porque inclui os R$ 400 de tecido e de desgaste das máquinas, que não foram criados pelo trabalho do dia, apenas transferidos ao produto. E a mais-valia também não é o lucro líquido: dela ainda saem aluguel, juros, impostos e outras despesas, e os preços reais oscilam em torno dos valores.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Questões costumam oferecer “a diferença entre o que a empresa recebe e o que paga aos trabalhadores” como definição de mais-valia. Desconfie: a conta certa compara o <strong>valor novo</strong> criado pelo trabalho com o <strong>valor da força de trabalho</strong>. Matéria-prima e máquinas entram no preço, mas não geram mais-valia.</p>`},
      {tipo:"aula", tema:4, texto:"Na aula completa, a seção 4 detalha valor de uso e de troca, a força de trabalho como mercadoria especial e as duas formas de ampliar a mais-valia."}
    ],
    atividade:{ tipo:"objetiva", id:"S05-E1-A1",
      enunciado:`<p>Uma marcenaria hipotética tem jornada de 8 horas. Cada marceneiro recebe R$ 120 por dia. Madeira, cola e desgaste das ferramentas consumidos no dia valem R$ 300, e cada hora de trabalho acrescenta R$ 30 de valor novo. Supondo que os móveis sejam vendidos pelo seu valor, qual é a mais-valia diária de cada marceneiro e quantas horas da jornada são de trabalho excedente?</p>`,
      opcoes:[
        {id:"a", html:"R$ 420 de mais-valia, com 4 horas de trabalho excedente.", correta:false, devolutiva:"Você subtraiu o salário do valor total vendido (R$ 540 − R$ 120). Esse número inclui os R$ 300 de madeira, cola e ferramentas, que apenas transferem seu valor ao produto e não são criados pelo trabalho do dia."},
        {id:"b", html:"R$ 120 de mais-valia, com 4 horas de trabalho excedente.", correta:true, devolutiva:"Correto. O valor novo é 8 × R$ 30 = R$ 240. O salário é reposto em 4 horas (R$ 120 ÷ R$ 30); as outras 4 horas geram R$ 120 de mais-valia."},
        {id:"c", html:"R$ 240 de mais-valia, com 8 horas de trabalho excedente.", correta:false, devolutiva:"Você tratou todo o valor novo como excedente, como se o salário não fosse reposto por parte da jornada. O tempo necessário existe: são as horas em que o valor criado equivale ao salário."},
        {id:"d", html:"Nenhuma mais-valia, porque o salário paga as 8 horas trabalhadas.", correta:false, devolutiva:"É a aparência criada pela forma salário: parece que o pagamento cobre a jornada inteira. Para Marx, o salário paga o valor da força de trabalho, e não todo o valor que ela cria durante o uso."}
      ],
      explicacao:`<p>O conceito decisivo é a diferença entre <strong>valor novo criado</strong> e <strong>valor da força de trabalho</strong>. Para resolver qualquer item desse tipo: (1) calcule o valor novo da jornada; (2) descubra em quantas horas ele repõe o salário; (3) o restante é tempo excedente. Valores de matéria-prima e de desgaste de máquinas entram no preço, mas ficam fora da conta da mais-valia.</p>`
    },
    proximo:{ texto:"Na Etapa 2, você vai comparar as duas formas de ampliar o tempo excedente e organizar os grandes conceitos de Marx: materialismo histórico, classes, ideologia, alienação e fetichismo.", etapa:2 }
  },

  /* ───────────── ETAPA 2 ───────────── */
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue distinguir mais-valia absoluta e relativa em um caso, indicando as hipóteses de cada uma, e relacionar materialismo histórico, classes, ideologia, alienação e fetichismo sem confundi-los.",
    blocos:[
      {tipo:"texto", html:`<h3>O núcleo em um quadro</h3>
<table>
<thead><tr><th>Conceito</th><th>Pergunta que responde</th><th>Formulação essencial</th></tr></thead>
<tbody>
<tr><td>Materialismo histórico</td><td>Por onde começar a explicar uma sociedade?</td><td>Pela forma como ela produz e reproduz a vida material.</td></tr>
<tr><td>Modo de produção</td><td>O que distingue escravismo, feudalismo e capitalismo?</td><td>A combinação de forças produtivas (força de trabalho e meios de produção) com relações de produção (propriedade e apropriação do excedente).</td></tr>
<tr><td>Infraestrutura e superestrutura</td><td>Como economia, Estado, direito e ideias se relacionam?</td><td>A base econômica condiciona a superestrutura, que tem autonomia relativa e age sobre a base (Engels, carta a Joseph Bloch, 1890).</td></tr>
<tr><td>Classes</td><td>O que define burguesia e proletariado?</td><td>A posição diante dos meios de produção, e não a renda ou o consumo.</td></tr>
<tr><td>Ideologia</td><td>Por que a dominação parece natural?</td><td>Representações que apresentam interesses particulares como universais e eternos.</td></tr>
<tr><td>Alienação</td><td>O que o trabalho assalariado faz com quem trabalha?</td><td>Perda de controle sobre o produto, a atividade, o próprio gênero humano e a relação com os outros.</td></tr>
<tr><td>Fetichismo da mercadoria</td><td>Por que o preço parece uma qualidade da coisa?</td><td>Relações sociais entre produtores aparecem como relações entre coisas.</td></tr>
</tbody></table>`},
      {tipo:"aula", tema:1, texto:"Na aula completa, a seção 1 traz o quadro comparativo dos modos de produção escravista, feudal e capitalista."},
      {tipo:"aula", tema:3, texto:"Na aula completa, a seção 3 desenvolve classe em si e classe para si e o papel das frações intermediárias."},
      {tipo:"texto", html:`<h3>Obras, datas e contexto</h3>
<p>Marx (1818–1883) escreveu em diálogo com a industrialização inglesa, onde viveu a partir de 1849, e com as revoluções europeias de 1848. Alguns textos centrais só foram publicados depois de sua morte, o que pesa quando se fala em “Marx jovem” e “Marx maduro”:</p>
<ul>
<li><em>Manuscritos econômico-filosóficos</em> (1844; publicados em 1932): alienação.</li>
<li><em>Teses sobre Feuerbach</em> (1845; publicadas por Engels em 1888) e <em>A ideologia alemã</em>, com Engels (1845–1846; publicação integral em 1932): materialismo histórico e ideologia.</li>
<li><em>Manifesto Comunista</em>, com Engels (1848): classes e luta de classes.</li>
<li><em>O 18 de brumário de Luís Bonaparte</em> (1852): classes em uma conjuntura política concreta.</li>
<li><em>Contribuição à crítica da economia política</em> (1859): o prefácio com a metáfora da base e da superestrutura.</li>
<li><em>O capital</em>, Livro I (1867); os Livros II (1885) e III (1894) foram editados por Engels.</li>
</ul>
<p><strong>Causas e consequências.</strong> O ponto de partida histórico é a separação entre produtores e meios de produção (a chamada acumulação primitiva, com os cercamentos ingleses), que cria trabalhadores livres para vender a força de trabalho. A consequência analisada em <em>O capital</em> é uma disputa permanente em torno da jornada e da produtividade: quando leis fabris inglesas limitaram a jornada, como a Lei das Dez Horas de 1847 para mulheres e jovens, a expansão do excedente passou a depender cada vez mais da maquinaria.</p>`},
      {tipo:"visual", id:"S05-jornada", titulo:"Tempo necessário e tempo excedente: três cenários hipotéticos",
        pergunta:"Os cenários A e B chegam a mais tempo excedente do que o cenário base. Qual é a diferença entre os caminhos que cada um percorre?",
        observar:"Compare, em cada barra, o comprimento total da jornada e o tamanho do trecho necessário. Leia também as hipóteses escritas abaixo de cada cenário.",
        acao:"Alterne entre os cenários (ou use Comparar os três) e escreva qual parte da barra muda em A e qual muda em B.",
        devolutiva:"Em A, a jornada se alonga de 8 para 10 h e o tempo necessário fica em 4 h: o excedente cresce para 6 h por prolongamento, o que Marx chama de mais-valia absoluta. Em B, a jornada continua com 8 h e o tempo necessário cai para 3 h: o excedente cresce para 5 h por redução do tempo necessário, a mais-valia relativa. Repare na hipótese de B: o tempo necessário só cai porque os bens consumidos pelos trabalhadores ficaram mais baratos, o que depende de ganhos de produtividade nos ramos que os produzem, e não de uma máquina nova em uma única fábrica.",
        texto_alternativo:`<p>Simulação com números hipotéticos, não são dados reais. Cada jornada é dividida em tempo de trabalho necessário e tempo de trabalho excedente.</p>
<p>Cenário base: jornada de 8 h; 4 h necessárias; 4 h excedentes. Hipótese: salário e produtividade constantes.</p>
<p>Cenário A: jornada de 10 h; 4 h necessárias; 6 h excedentes. Hipótese: a jornada é prolongada sem alteração do valor da força de trabalho e da produtividade.</p>
<p>Cenário B: jornada de 8 h; 3 h necessárias; 5 h excedentes. Hipótese: ganhos de produtividade nos ramos que produzem os bens de consumo dos trabalhadores baratearam esses bens; o padrão de consumo do trabalhador e a duração da jornada permanecem iguais.</p>
<p>Avisos do recurso: tempo excedente não é lucro líquido; ganho de produtividade em uma empresa isolada não reduz automaticamente o valor da força de trabalho.</p>`},
      {tipo:"texto", html:`<h3>Jornada prolongada × redução do tempo necessário</h3>
<p><strong>Mais-valia absoluta</strong>: o tempo necessário fica igual e a jornada aumenta. É o caminho das jornadas de 14 a 16 horas da primeira industrialização e das horas extras não pagas. Encontra limites físicos (o corpo se esgota) e políticos (greves e leis que limitam a jornada).</p>
<p><strong>Mais-valia relativa</strong>: a jornada fica igual e o tempo necessário diminui. Marx é preciso quanto à condição: isso acontece quando cresce a produtividade nos ramos que produzem os meios de subsistência dos trabalhadores, ou os meios de produção desses ramos, de modo que esses bens ficam mais baratos (<em>O capital</em>, Livro I, cap. 10 na edição alemã e na da Boitempo). Uma empresa que inova sozinha obtém, por um tempo, um ganho extraordinário em relação às concorrentes; o efeito geral sobre o valor da força de trabalho depende da difusão do ganho pela economia.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Mais-valia relativa não é “trabalhar mais depressa” nem “a fábrica comprou um robô”. É a redução do tempo necessário por barateamento dos bens que o trabalhador consome. E nenhuma das duas formas é sinônimo de lucro: o tempo excedente é a fonte de onde saem lucro, juros e renda, não o resultado contábil de uma empresa.</p>`},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Item S05-Q44 do banco.</strong> O enunciado compara dois casos: o servo feudal, que sabe quais dias trabalha para si e quais trabalha para o senhor na corveia, e o assalariado, cujo salário dá a impressão de que toda a jornada foi paga. O comando pede o que a comparação “evidencia, segundo Marx”, sobre o capitalismo.</p>
<ol>
<li><strong>Localize a operação</strong>: comparar duas formas de extração do excedente, uma visível e outra encoberta.</li>
<li><strong>Destaque as evidências</strong>: “percebe claramente” (feudalismo) e “cria a aparência” (capitalismo).</li>
<li><strong>Formule a resposta antes de ler as alternativas</strong>: a forma salário oculta a divisão entre trabalho necessário e excedente.</li>
<li><strong>Elimine</strong>: alternativas que digam que a exploração desapareceu tomam a aparência como realidade; as que falem em violência física descrevem o feudalismo, não o salário.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 25 de fevereiro de 2025, segundo a Agência Câmara de Notícias, foi protocolada na Câmara dos Deputados a PEC 8/2025, que propõe o fim da escala 6x1 e jornada normal de 36 horas semanais, em quatro dias de trabalho. A Constituição fixa 8 horas diárias e 44 semanais. A disputa pela duração da jornada é o terreno clássico da mais-valia absoluta.</p>`},
      {tipo:"conexao", codigo:"G12", texto:"Por que as leis que limitaram a jornada na Inglaterra do século XIX não interromperam a expansão industrial? Retome em G12 as condições de trabalho da Revolução Industrial e o movimento operário."}
    ],
    atividade:{ tipo:"objetiva", id:"S05-E2-A1",
      enunciado:`<p>Considere duas situações hipotéticas. Em ambas, no ponto de partida, a jornada é de 8 horas e o tempo de trabalho necessário é de 4 horas.</p>
<p><strong>I.</strong> Uma empresa amplia a jornada para 10 horas, sem alterar o salário e a produtividade.</p>
<p><strong>II.</strong> Ganhos de produtividade nas indústrias de alimentos, vestuário e transporte barateiam os bens do consumo habitual dos trabalhadores; o tempo necessário cai para 3 horas, e a jornada continua de 8 horas.</p>
<p>Segundo a teoria de Marx, é correto afirmar que</p>`,
      opcoes:[
        {id:"a", html:"I e II expressam mais-valia relativa, pois nas duas o trabalhador passa a produzir mais em relação ao salário.", correta:false, devolutiva:"As duas situações ampliam o excedente, mas por caminhos diferentes. Chamar ambas de relativa apaga a distinção entre prolongar a jornada (I) e reduzir o tempo necessário (II)."},
        {id:"b", html:"I expressa mais-valia relativa, pois a jornada maior eleva a produtividade do dia, e II, mais-valia absoluta.", correta:false, devolutiva:"Os rótulos estão invertidos. Uma jornada maior não aumenta a produtividade por hora; apenas acrescenta horas excedentes, o que caracteriza a mais-valia absoluta."},
        {id:"c", html:"I expressa mais-valia absoluta e II, relativa, que depende do barateamento dos bens de consumo dos trabalhadores.", correta:true, devolutiva:"Correto. Em I o excedente passa de 4 para 6 horas pelo prolongamento; em II passa de 4 para 5 horas porque o valor da força de trabalho caiu, graças a ganhos de produtividade nos ramos que produzem os bens que os trabalhadores consomem."},
        {id:"d", html:"II mostra que qualquer máquina nova em uma fábrica reduz de imediato o valor da força de trabalho na economia.", correta:false, devolutiva:"A situação II fala de ganhos em ramos que produzem bens de consumo dos trabalhadores. Uma inovação isolada dá à empresa uma vantagem temporária, mas não reduz automaticamente o valor da força de trabalho."},
        {id:"e", html:"Nas duas situações o lucro líquido da empresa cresce na mesma proporção das horas excedentes acrescentadas.", correta:false, devolutiva:"Tempo excedente não é lucro líquido. Do valor criado nele saem juros, aluguéis, impostos e outras despesas, e os preços de mercado oscilam em torno dos valores."}
      ],
      explicacao:`<p>Para distinguir as duas formas, pergunte <strong>qual parte da jornada mudou</strong>: se foi o total, com o necessário constante, é absoluta; se foi o necessário, com o total constante, é relativa. Confira sempre a hipótese da relativa: o barateamento dos bens que compõem o consumo dos trabalhadores. Depois, use o recurso visual para conferir os números de cada cenário.</p>`
    },
    proximo:{ texto:"Na Etapa 3, você vai investigar de onde vêm os conceitos de Marx, diferenciar exploração e alienação e confrontar sua leitura com as de Durkheim e Weber.", etapa:3 }
  },

  /* ───────────── ETAPA 3 ───────────── */
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue diferenciar exploração e alienação, explicar valor de uso e de troca, trabalho concreto e abstrato, capital constante e variável, e comparar a leitura de Marx com as de Durkheim e Weber indicando evidências.",
    blocos:[
      {tipo:"texto", html:`<h3>De onde Marx parte, e o que muda</h3>
<ul>
<li><strong>Hegel</strong> (<em>Fenomenologia do espírito</em>, 1807) pensa a história como movimento dialético e o trabalho como atividade pela qual a consciência se forma. Marx conserva a dialética, mas desloca o motor da história do espírito para as relações materiais de produção.</li>
<li><strong>Feuerbach</strong> (<em>A essência do cristianismo</em>, 1841) descreve a religião como alienação: o ser humano projeta em Deus qualidades suas e passa a se submeter a elas. Marx leva a ideia para o trabalho e critica Feuerbach por pensar o ser humano de modo abstrato, fora da história. A 11ª das <em>Teses sobre Feuerbach</em> diz, em paráfrase, que os filósofos se limitaram a interpretar o mundo, quando o decisivo é transformá-lo.</li>
<li><strong>Economia política clássica</strong>: Adam Smith (<em>A riqueza das nações</em>, 1776) e David Ricardo (<em>Princípios de economia política e tributação</em>, 1817) relacionam valor e trabalho. Marx aceita o ponto de partida, mas pergunta por que o trabalho assume a forma de valor e como surge o excedente em uma troca entre equivalentes. E trata capital e salário como relações históricas, não como dados naturais.</li>
</ul>`},
      {tipo:"texto", html:`<h3>Três pares de conceitos de <em>O capital</em></h3>
<p><strong>Valor de uso e valor de troca.</strong> A mesa serve para apoiar objetos (uso) e se troca em certa proporção por outras mercadorias (troca). O valor que fundamenta essa proporção é medido pelo tempo de trabalho socialmente necessário.</p>
<p><strong>Trabalho concreto e trabalho abstrato.</strong> O trabalho do marceneiro é concreto (serrar, encaixar, lixar) e produz valor de uso; considerado apenas como gasto de trabalho humano em geral, é abstrato e produz valor. Marx afirma ter sido o primeiro a examinar criticamente esse duplo caráter do trabalho (Livro I, cap. 1, seção 2; paráfrase).</p>
<p><strong>Capital constante e capital variável</strong> (Livro I, cap. 6). O constante (<em>c</em>), gasto em meios de produção, transfere seu valor ao produto. O variável (<em>v</em>), gasto em força de trabalho, repõe seu valor e cria um excedente (<em>m</em>). No exemplo da Etapa 1: <em>c</em> = R$ 400, <em>v</em> = R$ 160, <em>m</em> = R$ 160, e a taxa de mais-valia <em>m/v</em> é de 100%.</p>`},
      {tipo:"texto", html:`<h3>Palavras que carregam debates</h3>
<p><strong>Mais-valia ou mais-valor?</strong> As duas traduzem <em>Mehrwert</em> (<em>mehr</em>, “mais”; <em>Wert</em>, “valor”). Traduções recentes, como a de Rubens Enderle para a Boitempo, preferem “mais-valor”; provas e livros didáticos ainda usam muito “mais-valia”. O conceito é o mesmo.</p>
<p><strong>Alienação ou estranhamento?</strong> “Alienar” vem do latim <em>alienus</em>, “de outro”. Nos <em>Manuscritos</em> de 1844, Marx usa dois termos, <em>Entäusserung</em> e <em>Entfremdung</em>. A tradução de Jesus Ranieri para a Boitempo os distingue como “alienação” (exteriorização) e “estranhamento”. Parte da bibliografia lê aí uma diferença conceitual, e parte trata os termos como quase sinônimos.</p>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p><strong>Exploração</strong> e <strong>alienação</strong> andam juntas, mas não são a mesma coisa. Exploração é uma relação de apropriação: alguém se apropria de trabalho excedente alheio, e ela pode ser medida pela taxa <em>m/v</em>. Alienação é uma relação de perda de controle e de sentido sobre o produto e a atividade. Uma resposta que confunde as duas perde o ponto de muitas questões.</p>`},
      {tipo:"texto", html:`<h3>Uma pessoa bem remunerada pode ser explorada?</h3>
<p><strong>Leitura estrutural.</strong> Sim, se ela vende sua força de trabalho e cria valor novo maior que o valor dessa força. Exploração, em Marx, não é sinônimo de pobreza nem de sofrimento: o valor da força de trabalho tem um elemento histórico e moral (Livro I, cap. 4) e é maior para trabalhos mais qualificados, mas o excedente pode existir em qualquer faixa salarial. Marx chega a dizer que o professor de uma escola privada é trabalhador produtivo quando enriquece o dono da escola (Livro I, cap. 14).</p>
<p><strong>Leituras que pedem cautela.</strong> Nem todo salário alto é só preço da força de trabalho: gerentes e executivos podem receber parte do excedente por exercerem funções do capital, como controlar e disciplinar o trabalho alheio. Weber, em <em>Economia e sociedade</em> (póstumo, 1921–1922), define a situação de classe pelas chances de vida no mercado, inclusive pela qualificação, o que dá peso à renda e às credenciais. Na tradição marxista, Erik Olin Wright (<em>Classes</em>, 1985) propôs “posições contraditórias de classe” para quem combina traços de patrão e de assalariado.</p>`},
      {tipo:"visual", id:"S05-jornada", titulo:"Tempo necessário e excedente: evidência e limite do modelo",
        pergunta:"Que evidência o diagrama oferece para falar em exploração, e qual limite impede usá-lo para medir o lucro de uma empresa real?",
        observar:"Leia o trecho excedente de cada barra e os avisos do recurso sobre lucro e produtividade.",
        acao:"Escreva uma evidência e um limite, cada um em uma frase.",
        devolutiva:"A evidência é a existência de tempo excedente: parte da jornada cria valor que não volta ao trabalhador como salário, mesmo que ele seja bem pago. O limite é que o modelo trabalha com valores e hipóteses simplificadas. Não mostra preços de mercado, impostos, juros, aluguéis nem a distribuição do excedente entre capitalistas, e por isso não mede lucro de empresa nem salário de um caso concreto.",
        texto_alternativo:`<p>Simulação com números hipotéticos, não são dados reais. Cenário base: jornada de 8 h, 4 h necessárias e 4 h excedentes. Cenário A: jornada de 10 h, 4 h necessárias e 6 h excedentes; hipótese de prolongamento da jornada com produtividade e valor da força de trabalho constantes. Cenário B: jornada de 8 h, 3 h necessárias e 5 h excedentes; hipótese de barateamento dos bens de consumo dos trabalhadores por ganhos de produtividade nos ramos que os produzem. Avisos: tempo excedente não é lucro líquido; produtividade de uma empresa isolada não reduz automaticamente o valor da força de trabalho.</p>`},
      {tipo:"texto", html:`<h3>Marx, Durkheim e Weber diante do trabalho moderno</h3>
<table>
<thead><tr><th>Autor e fonte</th><th>O que explica a divisão do trabalho e a desigualdade</th><th>Que evidência privilegia</th></tr></thead>
<tbody>
<tr><td>Marx, <em>O capital</em>, Livro I (1867)</td><td>A divisão capitalista fragmenta o trabalhador em tarefas parciais e o subordina ao capital; o conflito é estrutural.</td><td>Jornadas, salários, relatórios de inspetores de fábrica, leis fabris.</td></tr>
<tr><td>Durkheim, <em>Da divisão do trabalho social</em> (1893)</td><td>A especialização tende a criar solidariedade orgânica; conflitos e desigualdades impostas aparecem como formas anormais (divisão anômica e forçada).</td><td>Tipos de direito (repressivo e restitutivo) como indicadores da solidariedade.</td></tr>
<tr><td>Weber, <em>A ética protestante e o “espírito” do capitalismo</em> (1904–1905) e <em>Economia e sociedade</em></td><td>Racionalização e burocracia; classe (mercado), estamento (honra) e partido (poder) como dimensões distintas.</td><td>Sentido que os agentes dão à ação; afinidades entre ética religiosa e conduta econômica.</td></tr>
</tbody></table>
<p>Não se trata de escolher o “certo”: cada um responde a uma pergunta e mobiliza um tipo de evidência. A comparação mostra o que cada lente ilumina e o que deixa na sombra.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Em questões que comparam os clássicos, procure a palavra que denuncia o mecanismo: contradição, exploração e luta de classes (Marx); coesão, fato social e anomia (Durkheim); sentido da ação, racionalização e dominação (Weber). Atenção: “monopólio da violência física legítima” é formulação de Weber (<em>A política como vocação</em>, 1919), não de Marx.</p>`},
      {tipo:"conexao", codigo:"F22", texto:"O que muda quando a alienação deixa de ser um problema da consciência ou do espírito e passa a ser um problema do trabalho social? Compare em F22 a dialética de Hegel, a práxis em Marx e a leitura de Paulo Freire."},
      {tipo:"aula", tema:6, texto:"Na aula completa, a seção 6 reúne o glossário etimológico de doze termos, de alienação a superestrutura."},
      {tipo:"fontes", titulo:"Fontes", itens:[
        {ref:"MARX, Karl. O capital: crítica da economia política. Livro I. Trad. Rubens Enderle. São Paulo: Boitempo, 2013.", comentario:"Capítulos 1 (mercadoria), 4 (força de trabalho), 6 (capital constante e variável), 10 (mais-valor relativo) e 14 (mais-valor absoluto e relativo; trabalho produtivo)."},
        {ref:"MARX, Karl. Manuscritos econômico-filosóficos. Trad. Jesus Ranieri. São Paulo: Boitempo.", comentario:"Texto de 1844 sobre o trabalho estranhado; a tradução distingue alienação e estranhamento."},
        {ref:"DURKHEIM, Émile. Da divisão do trabalho social (1893). São Paulo: Martins Fontes.", comentario:"Livro III, sobre as formas anormais da divisão do trabalho, é o melhor ponto de contraste com Marx."},
        {ref:"QUINTANEIRO, Tania; BARBOSA, Maria Ligia de Oliveira; OLIVEIRA, Márcia Gardênia Monteiro de. Um toque de clássicos: Marx, Durkheim e Weber. 2. ed. Belo Horizonte: Editora UFMG, 2002.", comentario:"Manual didático que apresenta os três clássicos lado a lado, com trechos selecionados."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"S05-E3-A1",
      enunciado:`<p>Leia o caso. Depois responda, em um parágrafo de 8 a 12 linhas: <strong>a engenheira pode ser considerada explorada no sentido marxiano?</strong> Compare duas interpretações e indique, para cada uma, uma evidência do caso que a sustente.</p>`,
      material:`<p>Caso hipotético. Uma engenheira de software trabalha com carteira assinada em uma empresa de tecnologia e recebe cerca de quinze salários mínimos. Cumpre jornada de 9 horas, não tem participação nos lucros nem ações da empresa e não decide quais produtos serão desenvolvidos. O sistema que ela ajuda a programar é vendido por assinatura a milhares de clientes. A diretora executiva da mesma empresa recebe salário e um pacote de ações, e define metas, contratações e demissões.</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — confunde exploração com baixo salário ou com alienação, ou não usa o conceito.","1 — usa exploração corretamente, mas sem relacioná-la a valor da força de trabalho e excedente.","2 — define exploração como apropriação de trabalho excedente, distingue-a de alienação e de renda."]},
        {nome:"Uso de evidências do caso", niveis:["0 — não usa dados do caso ou os inventa.","1 — cita dados do caso sem explicar o que eles provam.","2 — usa dados como assalariamento, ausência de propriedade e de controle e venda do produto para sustentar cada leitura."]},
        {nome:"Comparação entre interpretações", niveis:["0 — apresenta uma única leitura.","1 — menciona outra leitura sem desenvolvê-la.","2 — compara duas leituras, como a estrutural marxiana e a weberiana ou a de funções do capital, e indica o que cada uma explica."]}
      ],
      resposta_orientadora:`<p>Uma resposta bem fundamentada pode afirmar que, na leitura estrutural de Marx, a engenheira é explorada: ela é assalariada, não possui meios de produção nem controle sobre o que produz, e o sistema que programa é vendido a muitos clientes, o que indica valor novo superior ao valor de sua força de trabalho, mesmo que esse valor seja alto pela qualificação. O salário elevado não elimina o excedente. Uma segunda leitura, weberiana, destacaria que suas chances de vida no mercado a colocam em situação de classe muito diferente da de um operário, por causa das credenciais; isso ajuda a explicar estilo de vida e mobilidade, mas não responde à pergunta sobre apropriação de excedente. Já a diretora mostra o limite da renda como critério: parte da sua remuneração pode corresponder a funções do capital (controle, metas, demissões) e à participação acionária.</p>`,
      caminhos:["Sustentar que sim, pela posição assalariada e pela ausência de propriedade e de controle, e reconhecer que a medida exata do excedente exigiria dados de receita e custos.","Sustentar que a exploração existe, mas que a alienação é menor ou diferente da de um operário de linha, distinguindo os dois conceitos.","Argumentar que a pergunta exige separar a engenheira da diretora, cuja remuneração combina salário e participação no excedente."],
      erros_comuns:["Concluir que não há exploração porque o salário é alto.","Tratar exploração como sinônimo de sofrimento ou de más condições de trabalho.","Afirmar que o valor do sistema vem das máquinas e dos servidores, esquecendo que eles transferem valor.","Classificar a diretora como proletária só por receber salário."],
      bibliografia:[
        {ref:"MARX, Karl. O capital. Livro I, cap. 14. Trad. Rubens Enderle. São Paulo: Boitempo, 2013.", comentario:"Trecho curto sobre trabalho produtivo, com o exemplo do professor de escola privada."},
        {ref:"WRIGHT, Erik Olin. Classes. Londres: Verso, 1985.", comentario:"Referência para quem quiser estudar posições intermediárias de classe na tradição marxista; em inglês."}
      ]
    },
    proximo:{ texto:"Na Etapa 4, você vai testar as categorias de Marx em um caso contemporâneo: o trabalho por aplicativo, com seus limites e as evidências que a análise exige.", etapa:4 }
  },

  /* ───────────── ETAPA 4 ───────────── */
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue redigir um argumento sobre o trabalho por plataforma que mobilize propriedade, autonomia, alienação e controle dos meios de produção, apresente um contra-argumento e indique o que as categorias marxianas não bastam para provar.",
    blocos:[
      {tipo:"texto", html:`<h3>Leitura orientada: subsunção formal e subsunção real</h3>
<p>Em <em>O capital</em> (Livro I, cap. 14) e em um manuscrito de 1863–1864 publicado só em 1933, o chamado <em>Capítulo VI inédito</em>, Marx distingue duas formas de submissão do trabalho ao capital:</p>
<ul>
<li><strong>Subsunção formal</strong>: o capital assume um processo de trabalho que já existia, como a oficina de tecelões, sem mudá-lo tecnicamente. Basta para a mais-valia absoluta.</li>
<li><strong>Subsunção real</strong>: o capital transforma o próprio processo, com maquinaria, ciência e nova organização, e o trabalhador passa a seguir o ritmo do sistema. É a base da mais-valia relativa.</li>
</ul>
<p><strong>Automação e inteligência artificial.</strong> Para Marx, máquinas e sistemas transferem ao produto o valor que contêm; o valor novo vem do trabalho vivo. Mais automação tende a elevar a proporção entre capital constante e variável e a formar uma população trabalhadora excedente (o exército industrial de reserva, cap. 23). Hoje se discute se essas categorias explicam o trabalho digital, a coleta de dados e o treinamento de sistemas de IA, ou se precisam ser revistas.</p>
<p><strong>Limites de categorias do século XIX.</strong> Marx analisava sobretudo a fábrica e o assalariamento. Diante de plataformas, é preciso evidência empírica: como se forma o preço, quanto a empresa retém de cada serviço, quantas horas são trabalhadas, que custos ficam com o trabalhador, que sanções existem. A teoria orienta as perguntas; não dispensa os dados.</p>`},
      {tipo:"texto", html:`<h3>Argumento e contra-argumento</h3>
<p><strong>Argumento.</strong> Ludmila Abílio descreve a uberização como a transformação do trabalhador em “autogerente subordinado”, disponível sob demanda e sem garantias, enquanto a empresa se apresenta como mera intermediária e exerce controle por gestão algorítmica (<em>Estudos Avançados</em>, 2020; paráfrase). Ricardo Antunes (<em>O privilégio da servidão</em>, 2018) lê o fenômeno como nova forma de precarização. Nessa linha, possuir o instrumento de trabalho não equivale a controlar o meio de produção decisivo, que seria a própria infraestrutura de intermediação: o aplicativo, os dados e as regras.</p>
<p><strong>Contra-argumento.</strong> Outros leem a mesma situação como trabalho por conta própria: o motorista é dono do carro, escolhe horários, recusa chamadas e pode usar várias plataformas, o que o aproxima da pequena burguesia ou de um prestador autônomo. Há também quem veja a plataforma cobrando algo semelhante a uma renda pela intermediação, e não extraindo mais-valia de uma jornada. A realidade é heterogênea: para alguns é renda complementar; para outros, ocupação principal com jornadas longas.</p>
<p><strong>O que decide entre as leituras</strong> são evidências: grau de dependência econômica, poder de definir preços, peso das avaliações e bloqueios, custos assumidos pelo trabalhador e tempo efetivamente trabalhado.</p>`},
      {tipo:"visual", id:"S05-jornada", titulo:"Do modelo hipotético ao caso real",
        pergunta:"Que dados reais seriam necessários para montar um diagrama como este para um motorista de aplicativo?",
        observar:"Veja que o modelo supõe uma jornada definida, um salário e um valor novo por hora. Pergunte-se o que corresponde a cada um no trabalho por plataforma.",
        acao:"Liste ao menos três dados que você pediria antes de afirmar que há tempo excedente nesse caso.",
        devolutiva:"Seria preciso saber o tempo total conectado e em corrida, a receita bruta das corridas, a parte retida pela plataforma, os custos que ficam com o motorista (combustível, manutenção, seguro, depreciação do carro, celular) e a renda líquida. Mesmo com esses dados, o diagrama não se aplica diretamente: não há salário formal, e a pergunta sobre quem se apropria do excedente depende de saber se o motorista vende força de trabalho ou um serviço, o que está em debate.",
        texto_alternativo:`<p>Simulação com números hipotéticos, não são dados reais. O recurso mostra três jornadas divididas em tempo necessário e excedente: 8 h (4 + 4), 10 h (4 + 6) e 8 h (3 + 5), com as hipóteses de cada cenário. Avisos: tempo excedente não é lucro líquido; produtividade de uma empresa isolada não reduz automaticamente o valor da força de trabalho.</p>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Em temas sobre trabalho e precarização, a distinção entre <strong>posse do instrumento</strong> e <strong>controle da intermediação</strong> rende um argumento produtivo. Nomeie o autor e o conceito, explique-o em uma frase e mostre como ele sustenta a sua tese, por exemplo: a autonomia anunciada pelas plataformas convive com formas de controle que o trabalhador não escolhe. Citação solta, sem explicação, é repertório decorativo.</p>`},
      {tipo:"olhar", rotulo:"Desafio do Rodrigo", html:`<p>Um sistema de inteligência artificial reduz pela metade o tempo para redigir contratos em um escritório de advocacia com advogados assalariados. Em que condições isso favorece a mais-valia relativa, e em que condições não? Critérios: distinguir ganho da empresa e barateamento dos bens de consumo dos trabalhadores; considerar demissões e intensificação; não igualar tempo poupado a lucro.</p>`},
      {tipo:"conexao", codigo:"S14", texto:"Uberização, flexibilidade e autonomia: o que Ricardo Antunes quer dizer com “privilégio da servidão”? Leia S14 e compare com a distinção entre posse do veículo e controle da plataforma."},
      {tipo:"conexao", codigo:"GE12", texto:"Onde é produzido e onde é apropriado o valor de um celular montado na Ásia e vendido no Brasil? Siga em GE12 a cadeia produtiva e compare com o fetichismo da mercadoria."},
      {tipo:"conexao", codigo:"R11", texto:"Como transformar a análise do trabalho por plataforma em argumento de redação? Veja em R11 o eixo trabalho, desigualdade e mobilidade urbana."},
      {tipo:"aula", tema:7, texto:"Na aula completa, a seção 7 traz o dossiê de fontes primárias e perguntas de reflexão sobre plataformas, igualdade jurídica e consumo."},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"ABÍLIO, Ludmila Costhek. Uberização: a era do trabalhador just-in-time? Estudos Avançados, São Paulo, v. 34, n. 98, p. 111–126, 2020.", comentario:"Artigo de acesso aberto que define a uberização e o trabalhador sob demanda; base para o argumento sobre controle algorítmico.", url:"https://revistas.usp.br/eav/en/article/view/170465"},
        {ref:"ANTUNES, Ricardo. O privilégio da servidão: o novo proletariado de serviços na era digital. São Paulo: Boitempo, 2018.", comentario:"Leitura marxista da precarização contemporânea; dialoga com S14."},
        {ref:"MARX, Karl. O capital. Livro I, caps. 13 e 14. Trad. Rubens Enderle. São Paulo: Boitempo, 2013.", comentario:"Maquinaria, grande indústria e a distinção entre subsunção formal e real."},
        {ref:"NETTO, José Paulo; BRAZ, Marcelo. Economia política: uma introdução crítica. 8. ed. São Paulo: Cortez, 2012.", comentario:"Introdução didática às categorias de valor, mais-valia e acumulação, útil para revisar antes do desafio."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"S05-E4-A1",
      enunciado:`<p>Leia o caso e responda em texto dissertativo de 15 a 25 linhas. Antes de começar, tente formular uma hipótese em uma frase; os critérios ajudam você a revisar o texto depois.</p>`,
      material:`<p>“Um motorista de aplicativo possui o automóvel, escolhe seus horários e pode recusar corridas. A plataforma determina preços, distribuição de chamadas e critérios de avaliação. O que as categorias marxianas de propriedade, autonomia, alienação e controle dos meios de produção ajudam a explicar? Em que pontos a análise exige outras evidências?”</p>`,
      criterios:[
        {nome:"Precisão dos conceitos", niveis:["0 — ausência ou erro central nos conceitos (por exemplo, tratar posse do carro como controle dos meios de produção sem discussão, ou confundir alienação com exploração).","1 — resposta parcial: usa alguns conceitos corretamente, mas sem definir ou relacionar propriedade, autonomia, alienação e controle.","2 — domínio fundamentado: define e articula os quatro conceitos e os distingue de termos próximos."]},
        {nome:"Uso dos dados do caso", niveis:["0 — ausência ou erro central: ignora o caso ou acrescenta dados que ele não traz como se fossem fatos.","1 — resposta parcial: cita dados do caso, mas não distingue a posse do veículo do controle da intermediação.","2 — domínio fundamentado: distingue claramente a posse do veículo (do motorista) e o controle da intermediação (preços, chamadas, avaliações) e explica o peso de cada um."]},
        {nome:"Relação entre evidência e conclusão", niveis:["0 — ausência ou erro central: a conclusão não decorre dos dados ou é afirmada sem justificativa.","1 — resposta parcial: há relação entre dados e conclusão, mas com saltos ou generalizações.","2 — domínio fundamentado: cada conclusão é apoiada por um dado do caso e por um conceito, com o grau de certeza adequado."]},
        {nome:"Interpretação alternativa e limites do argumento", niveis:["0 — ausência ou erro central: não considera outra leitura nem limites.","1 — resposta parcial: menciona outra leitura ou um limite, sem desenvolvê-los.","2 — domínio fundamentado: apresenta uma interpretação alternativa plausível e indica que evidências adicionais seriam necessárias para decidir."]}
      ],
      resposta_orientadora:`<p>Uma resposta bem construída pode partir da distinção entre <strong>posse do instrumento</strong> e <strong>controle dos meios de produção</strong>. O motorista possui o automóvel, mas a plataforma controla a infraestrutura que conecta passageiros e motoristas e define preços, distribuição de chamadas e critérios de avaliação. Nesse sentido, a <strong>propriedade</strong> do carro não garante controle sobre o processo, e a <strong>autonomia</strong> de escolher horários e recusar corridas convive com um controle exercido por regras e algoritmos que ele não decide, aproximando a situação do que Marx chamou de subsunção do trabalho ao capital. A <strong>alienação</strong> aparece na perda de controle sobre o preço e as condições do próprio serviço.</p>
<p>A análise, porém, exige outras evidências: quanto a plataforma retém por corrida, quantas horas o motorista trabalha, que custos assume, se depende da plataforma para viver ou usa várias delas, que sanções sofre ao recusar chamadas. Uma interpretação alternativa sustentável trata o motorista como trabalhador por conta própria e a plataforma como cobradora de uma taxa de intermediação; nesse caso, falar em mais-valia exigiria demonstrar que ele vende força de trabalho, e não um serviço. A conclusão mais forte reconhece o que os conceitos explicam (a assimetria de controle) e o que só os dados podem decidir (o grau de dependência e a forma de apropriação do excedente).</p>`,
      caminhos:["Sustentar que se trata de subordinação disfarçada de autonomia, com base no controle de preços, chamadas e avaliações, e reconhecer que o grau de dependência varia entre motoristas.","Sustentar que o motorista se aproxima de um pequeno proprietário que vende um serviço, e que a plataforma cobra pela intermediação, indicando os dados que poderiam refutar essa leitura.","Defender uma posição intermediária: as categorias marxianas explicam bem a assimetria de controle, mas a existência de mais-valia em sentido estrito depende de evidências sobre jornada, custos e dependência."],
      erros_comuns:["Concluir que não há subordinação porque o motorista é dono do carro.","Afirmar que há exploração sem explicar quem se apropria de quê e como.","Usar “alienação” como sinônimo de falta de consciência política.","Tratar a análise como obrigação de aderir a uma posição política, em vez de argumentar com conceitos e evidências.","Aplicar categorias do século XIX sem discutir o que mudou no trabalho mediado por plataformas."],
      bibliografia:[
        {ref:"ABÍLIO, Ludmila Costhek. Uberização: a era do trabalhador just-in-time? Estudos Avançados, v. 34, n. 98, p. 111–126, 2020.", comentario:"Sustenta a leitura do controle algorítmico e do autogerenciamento subordinado."},
        {ref:"ANTUNES, Ricardo (org.). Uberização, trabalho digital e indústria 4.0. São Paulo: Boitempo, 2020.", comentario:"Coletânea com estudos sobre plataformas no Brasil; útil para buscar dados empíricos."},
        {ref:"MARX, Karl. O capital. Livro I, cap. 14. Trad. Rubens Enderle. São Paulo: Boitempo, 2013.", comentario:"A distinção entre subsunção formal e real, base conceitual do caso."}
      ]
    },
    proximo:{ texto:"Pratique no banco com S05-Q40 (subsunção), S05-Q42 (uberização), S05-Q45 (fratura metabólica) e S05-Q46 (Estado e leis fabris). Depois, siga para S14 para aprofundar o mundo do trabalho contemporâneo." }
  }
  ],
  destino_secoes:{
    "1":"Etapa 2: quadro do núcleo (materialismo histórico e modo de produção), cronologia das obras e botão para a seção; o metabolismo humanidade-natureza é retomado na classificação de S05-Q45.",
    "2":"Etapa 2: quadro do núcleo (infraestrutura e superestrutura, Engels a Bloch, 1890); a teoria completa fica na aula.",
    "3":"Etapa 2: quadro do núcleo e botão para a seção (classe em si e para si, frações intermediárias); Etapa 3 retoma classe na pergunta sobre a pessoa bem remunerada.",
    "4":"Etapa 1: vocabulário e exemplo resolvido (força de trabalho, salário, valor novo) e botão para a seção; Etapa 2: mais-valia absoluta e relativa, com hipóteses, alienação e fetichismo no quadro; Etapa 3: valor de uso e de troca, trabalho concreto e abstrato, capital constante e variável, exploração e alienação; Etapa 4: subsunção formal e real e automação.",
    "5":"Etapa 2: ideologia e Estado no quadro do núcleo; Etapa 3: alerta de que o monopólio da violência legítima é formulação de Weber.",
    "6":"Etapa 3: etimologias de mais-valia e alienação e botão para o glossário.",
    "7":"Etapa 3: fontes com edições; Etapa 4: botão para o dossiê e as perguntas de reflexão, que inspiram o estudo de caso, e bibliografia comentada."
  },
  fontes:[
    {ref:"MARX, Karl. Capital, Volume One, cap. 6 (ed. inglesa), The Buying and Selling of Labour-Power. Marxists Internet Archive.", url:"https://www.marxists.org/archive/marx/works/1867-c1/ch06.htm", uso:"Conferir o elemento histórico e moral no valor da força de trabalho (cap. 4 da ed. alemã e da Boitempo)."},
    {ref:"MARX, Karl. Capital, Volume One, cap. 12 (ed. inglesa), The Concept of Relative Surplus-Value. Marxists Internet Archive.", url:"https://www.marxists.org/archive/marx/works/1867-c1/ch12.htm", uso:"Conferir a condição da mais-valia relativa (produtividade nos ramos que produzem meios de subsistência) e o ganho extraordinário do capitalista individual (cap. 10 da ed. alemã)."},
    {ref:"MARX, Karl. Capital, Volume One, cap. 16 (ed. inglesa), Absolute and Relative Surplus-Value. Marxists Internet Archive.", url:"https://www.marxists.org/archive/marx/works/1867-c1/ch16.htm", uso:"Conferir subsunção formal e real e o exemplo do professor como trabalhador produtivo (cap. 14 da ed. alemã)."},
    {ref:"AGÊNCIA CÂMARA DE NOTÍCIAS. PEC prevê carga de trabalho semanal de 36 horas, com três dias de descanso. 25 fev. 2025.", url:"https://www.camara.leg.br/noticias/1136412-PEC-PREVE-CARGA-DE-TRABALHO-SEMANAL-DE-36-HORAS,-COM-TRES-DIAS-DE-DESCANSO", uso:"Fato datado do bloco Isso acontece hoje (mesma fonte do item S05-AT01)."},
    {ref:"ABÍLIO, Ludmila Costhek. Uberização: a era do trabalhador just-in-time? Estudos Avançados, v. 34, n. 98, p. 111–126, 2020.", url:"https://revistas.usp.br/eav/en/article/view/170465", uso:"Dados bibliográficos e tese central do argumento da Etapa 4."},
    {ref:"Artigo em Redalyc sobre a tradução de Jesus Ranieri dos Manuscritos (Boitempo).", url:"https://www.redalyc.org/journal/3509/350959546009/350959546009.pdf", uso:"Conferir a distinção entre Entfremdung (estranhamento) e Entäusserung (alienação) na tradução."},
    {ref:"Aula S05 do site (sociologia/s05/index.html), seções 1 a 7.", url:"", uso:"Fonte da teoria existente; não editada."}
  ]
};

/* ───────────── RECURSO VISUAL: HQ de uma jornada ───────────── */
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["S05-hq"]=function(caixa,api){
  api.estilo("vx-S05-hq",
    ".vx-S05-hq{display:grid;grid-template-columns:1fr;gap:12px}"+
    "@media(min-width:620px){.vx-S05-hq{grid-template-columns:1fr 1fr}}"+
    ".vx-S05-quadro{margin:0;border:2px solid var(--tinta);border-radius:8px;background:var(--papel);overflow:hidden}"+
    ".vx-S05-quadro svg{display:block;width:100%;height:auto}"+
    ".vx-S05-quadro figcaption{padding:8px 10px;border-top:1px solid var(--linha);font-size:.95em;line-height:1.4}"+
    ".vx-S05-hora{font-weight:700;color:var(--tinta)}"+
    ".vx-S05-aviso{font-size:.9em;margin:0 0 8px;padding:6px 8px;border-left:4px solid var(--ouro);background:#fbf7ee}"+
    ".vx-S05-barra-ctl{margin:8px 0 12px}"+
    ".vx-S05-barra-ctl button:focus-visible{outline:3px solid var(--ouro);outline-offset:2px}"+
    ".vx-S05-et{display:none}.vx-S05-marcas .vx-S05-et{display:inline}"
  );
  var aviso=api.el("p","vx-S05-aviso","Ilustração didática, não é documento de época. Cena hipotética contemporânea, com números escolhidos para o exemplo.");
  caixa.appendChild(aviso);
  var ctl=api.el("div","vx-S05-barra-ctl");
  var ligado=api.ler("marcas")===true;
  var grade=api.el("div","vx-S05-hq"+(ligado?" vx-S05-marcas":""));
  var bt=api.botao(ligado?"Ocultar etiquetas de propriedade":"Mostrar etiquetas de propriedade",function(){
    ligado=!ligado; grade.classList.toggle("vx-S05-marcas",ligado);
    bt.textContent=ligado?"Ocultar etiquetas de propriedade":"Mostrar etiquetas de propriedade";
    bt.setAttribute("aria-pressed",String(ligado)); api.salvar("marcas",ligado);
    api.anunciar(ligado?"Etiquetas visíveis no primeiro quadro: galpão, máquina e tecido da empresa; força de trabalho da costureira.":"Etiquetas ocultas.");
  });
  bt.setAttribute("aria-pressed",String(ligado));
  ctl.appendChild(bt); caixa.appendChild(ctl); caixa.appendChild(grade);

  function relogio(h){ // ponteiros para a hora h (0–12)
    var a=(h%12)/12*2*Math.PI, x=262+Math.sin(a)*14, y=34-Math.cos(a)*14;
    return '<circle cx="262" cy="34" r="22" fill="#fff" stroke="#173455" stroke-width="3"/>'+
      '<line x1="262" y1="34" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#173455" stroke-width="4" stroke-linecap="round"/>'+
      '<line x1="262" y1="34" x2="262" y2="16" stroke="#173455" stroke-width="2" stroke-linecap="round"/>';
  }
  function pessoa(x){ return '<circle cx="'+x+'" cy="92" r="15" fill="#c98f62" stroke="#173455" stroke-width="2"/>'+
      '<path d="M'+(x-18)+' 172 L'+(x-14)+' 116 Q'+x+' 104 '+(x+14)+' 116 L'+(x+18)+' 172 Z" fill="#2f6fa8" stroke="#173455" stroke-width="2"/>'; }
  function maquina(){ return '<rect x="120" y="128" width="110" height="44" rx="4" fill="#d7deea" stroke="#173455" stroke-width="2"/>'+
      '<path d="M140 128 V100 H210 V116" fill="none" stroke="#173455" stroke-width="5"/><line x1="210" y1="116" x2="210" y2="128" stroke="#173455" stroke-width="2"/>'; }
  function pilha(n){ var s=""; for(var i=0;i<n;i++){ s+='<rect x="244" y="'+(164-i*9)+'" width="40" height="8" rx="2" fill="#b8892d" stroke="#173455" stroke-width="1"/>'; } return s; }
  var quadros=[
    {hora:"07h00", h:7, rot:"Quadro 1: a costureira chega à confecção; cartaz informa jornada de 8 horas e salário de 160 reais por dia; galpão, máquina e tecido pertencem à empresa.",
     extra:'<rect x="10" y="10" width="150" height="40" rx="4" fill="#fff" stroke="#b8892d" stroke-width="2"/><text x="85" y="27" text-anchor="middle" font-size="12" fill="#173455">Jornada: 8 h</text><text x="85" y="43" text-anchor="middle" font-size="12" fill="#173455">Salário: R$ 160/dia</text>'+
       '<g class="vx-S05-et"><rect x="118" y="178" width="116" height="18" rx="3" fill="#173455"/><text x="176" y="191" text-anchor="middle" font-size="11" fill="#fff">da empresa</text>'+
       '<rect x="24" y="178" width="84" height="18" rx="3" fill="#b8892d"/><text x="66" y="191" text-anchor="middle" font-size="11" fill="#173455">dela: força</text></g>',
     pilha:0, leg:"Ela bate o ponto. Máquinas, tecido e galpão são da empresa; a costureira leva o que é dela: a capacidade de trabalhar por um dia."},
    {hora:"11h00", h:11, rot:"Quadro 2: relógio marca 11 horas, quatro horas de trabalho; pequena pilha de camisetas.",
     extra:'<rect x="10" y="10" width="150" height="24" rx="4" fill="#fff" stroke="#b8892d" stroke-width="2"/><text x="85" y="27" text-anchor="middle" font-size="12" fill="#173455">4 h trabalhadas</text>', pilha:3,
     leg:"Pelas contas hipotéticas do exemplo, o valor novo criado nestas quatro horas já equivale ao salário do dia: R$ 160."},
    {hora:"15h00", h:3, rot:"Quadro 3: relógio marca 15 horas; pilha maior de camisetas; prancheta com a meta do turno.",
     extra:'<rect x="10" y="10" width="150" height="24" rx="4" fill="#fff" stroke="#b8892d" stroke-width="2"/><text x="85" y="27" text-anchor="middle" font-size="12" fill="#173455">Meta do turno</text><rect x="14" y="40" width="30" height="40" rx="2" fill="#fff" stroke="#173455" stroke-width="2"/><line x1="20" y1="52" x2="38" y2="52" stroke="#173455"/><line x1="20" y1="62" x2="38" y2="62" stroke="#173455"/>', pilha:6,
     leg:"A costura continua. Mais quatro horas de trabalho serão feitas, e o valor novo criado nelas, outros R$ 160, fica com a empresa."},
    {hora:"17h00", h:5, rot:"Quadro 4: a costureira sai com um holerite em que se lê 160 reais, 8 horas.",
     extra:'<rect x="150" y="70" width="110" height="70" rx="4" fill="#fff" stroke="#173455" stroke-width="2"/><text x="205" y="92" text-anchor="middle" font-size="12" fill="#173455">HOLERITE</text><text x="205" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#173455">R$ 160</text><text x="205" y="130" text-anchor="middle" font-size="12" fill="#173455">8 horas</text>', pilha:0,
     leg:"No holerite, o salário aparece como pagamento das 8 horas. Pergunta: o que, exatamente, foi pago?"}
  ];
  quadros.forEach(function(q,i){
    var fig=api.el("figure","vx-S05-quadro");
    var corpo=(i===3?'':maquina())+pessoa(i===3?90:70)+pilha(q.pilha);
    var s=api.svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" role="img" aria-label="'+q.rot+'">'+
      '<title>'+q.rot+'</title><rect x="0" y="0" width="300" height="200" fill="#f4f6fa"/><line x1="0" y1="172" x2="300" y2="172" stroke="#173455" stroke-width="2"/>'+
      relogio(q.h)+corpo+q.extra+'</svg>');
    fig.appendChild(s);
    var cap=api.el("figcaption");
    cap.appendChild(api.el("span","vx-S05-hora",q.hora+". "));
    cap.appendChild(document.createTextNode(q.leg));
    fig.appendChild(cap); grade.appendChild(fig);
  });
};

/* ───────────── RECURSO VISUAL: diagrama da jornada ───────────── */
(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["S05-jornada"]=function(caixa,api){
  api.estilo("vx-S05-jornada",
    ".vx-S05-bts{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}"+
    ".vx-S05-bts button{min-height:44px;padding:6px 12px;border:2px solid var(--tinta);border-radius:6px;background:var(--papel);color:var(--tinta);font:inherit;cursor:pointer}"+
    ".vx-S05-bts button[aria-pressed=true]{background:var(--tinta);color:var(--papel)}"+
    ".vx-S05-bts button:focus-visible{outline:3px solid var(--ouro);outline-offset:2px}"+
    ".vx-S05-cen{margin:0 0 12px}.vx-S05-cen h4{margin:4px 0}"+
    ".vx-S05-cen svg{display:block;width:100%;height:auto}"+
    ".vx-S05-num{margin:4px 0;font-weight:600}"+
    ".vx-S05-hip{margin:4px 0;font-size:.95em}"+
    ".vx-S05-leg{display:flex;flex-wrap:wrap;gap:14px;font-size:.9em;margin:0 0 8px}"+
    ".vx-S05-leg span::before{content:'';display:inline-block;width:14px;height:14px;margin-right:6px;vertical-align:-2px;border:1px solid var(--tinta)}"+
    ".vx-S05-leg .n::before{background:#2f6fa8}.vx-S05-leg .e::before{background:repeating-linear-gradient(45deg,#b8892d 0 4px,#e3c98d 4px 8px)}"+
    ".vx-S05-avisos{font-size:.9em;border-left:4px solid var(--ouro);padding:6px 10px;background:#fbf7ee;margin-top:8px}"+
    ".vx-S05-avisos p{margin:4px 0}"
  );
  var C={
    base:{nome:"Cenário base", j:8, n:4, hip:"Hipótese: salário (valor da força de trabalho) e produtividade constantes; jornada de 8 horas."},
    A:{nome:"Cenário A", j:10, n:4, hip:"Hipótese: a jornada é prolongada para 10 horas; produtividade e valor da força de trabalho não mudam, por isso o tempo necessário continua de 4 horas."},
    B:{nome:"Cenário B", j:8, n:3, hip:"Hipótese: ganhos de produtividade nos ramos que produzem os bens de consumo dos trabalhadores (alimentos, roupas, transporte) baratearam esses bens; o padrão de consumo do trabalhador e a jornada de 8 horas permanecem iguais, e o tempo necessário cai para 3 horas."}
  };
  caixa.appendChild(api.el("p","vx-S05-hip","Simulação com números hipotéticos, não são dados reais. Escala igual em todas as barras: a largura total corresponde a 10 horas."));
  var leg=api.el("div","vx-S05-leg");
  leg.appendChild(api.el("span","n","Tempo de trabalho necessário"));
  leg.appendChild(api.el("span","e","Tempo de trabalho excedente (listrado)"));
  caixa.appendChild(leg);
  var bts=api.el("div","vx-S05-bts"); bts.setAttribute("role","group"); bts.setAttribute("aria-label","Escolher cenário");
  var area=api.el("div"); area.setAttribute("aria-live","off");
  caixa.appendChild(bts); caixa.appendChild(area);
  var av=api.el("div","vx-S05-avisos");
  av.appendChild(api.el("p",null,"Tempo excedente não é lucro líquido: do valor criado nele ainda saem juros, aluguéis, impostos e outras despesas, e os preços de mercado oscilam em torno dos valores."));
  av.appendChild(api.el("p",null,"Ganho de produtividade em uma empresa isolada não reduz automaticamente o valor da força de trabalho: no cenário B, a redução depende do barateamento dos bens que os trabalhadores consomem."));
  caixa.appendChild(av);
  var pid="vx"+Math.random().toString(36).slice(2,8);
  function barra(c){
    var esc=28, x0=6, wn=c.n*esc, we=(c.j-c.n)*esc, ex=c.j-c.n;
    var trans=api.movimentoReduzido?"":'<style>rect.vx-S05-seg{transition:width .35s ease}</style>';
    var marcas=""; for(var h=0;h<=10;h++){ marcas+='<line x1="'+(x0+h*esc)+'" y1="58" x2="'+(x0+h*esc)+'" y2="64" stroke="#173455"/>'+(h%2===0?'<text x="'+(x0+h*esc)+'" y="76" font-size="10" text-anchor="middle" fill="#173455">'+h+' h</text>':''); }
    return api.svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 292 80" role="img" aria-label="'+c.nome+': jornada de '+c.j+' horas, '+c.n+' necessárias e '+ex+' excedentes">'+
      '<title>'+c.nome+': jornada de '+c.j+' h, '+c.n+' h necessárias, '+ex+' h excedentes</title>'+trans+
      '<defs><pattern id="'+pid+'" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e3c98d"/><rect width="4" height="8" fill="#b8892d"/></pattern></defs>'+
      '<rect x="'+x0+'" y="10" width="280" height="44" fill="none" stroke="#d7deea" stroke-dasharray="4 3"/>'+
      '<rect class="vx-S05-seg" x="'+x0+'" y="10" width="'+wn+'" height="44" fill="#2f6fa8" stroke="#173455"/>'+
      '<rect class="vx-S05-seg" x="'+(x0+wn)+'" y="10" width="'+we+'" height="44" fill="url(#'+pid+')" stroke="#173455"/>'+
      '<text x="'+(x0+wn/2)+'" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+c.n+' h</text>'+
      '<rect x="'+(x0+wn+we/2-16)+'" y="24" width="32" height="18" rx="3" fill="#fff"/>'+
      '<text x="'+(x0+wn+we/2)+'" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="#173455">'+ex+' h</text>'+
      marcas+'</svg>');
  }
  function cenario(k){
    var c=C[k], ex=c.j-c.n, taxa=Math.round(ex/c.n*1000)/10;
    var d=api.el("div","vx-S05-cen");
    d.appendChild(api.el("h4",null,c.nome));
    d.appendChild(barra(c));
    d.appendChild(api.el("p","vx-S05-num","Jornada: "+c.j+" h · Necessário: "+c.n+" h · Excedente: "+ex+" h · Razão excedente/necessário: "+String(taxa).replace(".",",")+"%"));
    d.appendChild(api.el("p","vx-S05-hip",c.hip));
    return d;
  }
  var atual=api.ler("cenario")||"base"; var botoes={};
  function mostrar(k,avisar){
    atual=k; area.innerHTML="";
    if(k==="todos"){ ["base","A","B"].forEach(function(x){ area.appendChild(cenario(x)); }); }
    else area.appendChild(cenario(k));
    Object.keys(botoes).forEach(function(b){ botoes[b].setAttribute("aria-pressed",String(b===k)); });
    api.salvar("cenario",k);
    if(avisar){
      if(k==="todos") api.anunciar("Três cenários: base, 8 horas com 4 necessárias e 4 excedentes; A, 10 horas com 4 necessárias e 6 excedentes; B, 8 horas com 3 necessárias e 5 excedentes.");
      else { var c=C[k]; api.anunciar(c.nome+": jornada de "+c.j+" horas, "+c.n+" necessárias, "+(c.j-c.n)+" excedentes."); }
    }
  }
  [["base","Base (8 h)"],["A","A (10 h)"],["B","B (8 h)"],["todos","Comparar os três"]].forEach(function(p){
    var b=api.botao(p[1],function(){ mostrar(p[0],true); }); botoes[p[0]]=b; bts.appendChild(b);
  });
  if(!botoes[atual]) atual="base";
  mostrar(atual,false);
};
