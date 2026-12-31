/* Humanas com Rodrigo — G11 (Revolução Francesa, 1789–1799) em quatro etapas.
   Piloto editorial de 31/12/2026, versão 1. Conteúdo próprio de cada etapa; a teoria completa continua na aula (âncoras #tema1…#tema7). */
(window.HCR_ETAPAS=window.HCR_ETAPAS||{})["G11"]={
  codigo:"G11", versao:1, revisado:"2026-12-31",
  metodo:{
    contextualizar:"Situar a França de 1788–1789 entre a falência do Estado, a fome e uma sociedade dividida juridicamente em três ordens, e acompanhar a década que vai dos Estados Gerais ao 18 Brumário.",
    conceituar:"Distinguir ordem (estamento) de classe, privilégio de direito, igualdade civil de igualdade política, cidadão ativo de passivo, e declaração de direitos de constituição em vigor.",
    problematizar:"Se a Declaração de 1789 afirmou que os homens nascem e permanecem livres e iguais em direitos, por que mulheres, pobres e pessoas escravizadas ficaram fora da cidadania em diferentes momentos da década, e como esses grupos usaram a própria linguagem dos direitos?",
    relacionar:"Ligar a Revolução ao Iluminismo e às revoluções inglesa e americana (G10), a Rousseau e à vontade geral (F15), à cidadania em Marshall (S22), à Era Napoleônica e ao Haiti (G13) e às conjurações e à Independência no Brasil (B06).",
    resolver:"Datar cada documento, identificar quem o produziu e se ele é norma em vigor, norma não aplicada ou reivindicação, e só então decidir quem ganhou ou perdeu direitos entre dois momentos."
  },
  etapas:[
  /* ───────────── ETAPA 1 ───────────── */
  { n:1, nome:"Fundamentos", tempo:"5–10 min", pergunta:"O que preciso entender para começar?",
    objetivo:"Ao final, você consegue explicar por que a regra de votação dos Estados Gerais (por ordem ou por cabeça) decidia quem controlaria a reforma da França em 1789.",
    blocos:[
      {tipo:"texto", html:`<h3>Uma situação de todo dia</h3>
<p>Imagine um conselho de escola com três segmentos: direção, professores e estudantes. Os estudantes são quase toda a comunidade e pagam a maior parte das despesas, mas cada segmento tem um voto. Mesmo que a direção aceite dobrar o número de representantes estudantis, nada muda se a votação continuar sendo um voto por segmento: direção e professores, juntos, vencem por dois a um.</p>
<p>Foi esse o impasse de maio de 1789. Luís XVI convocou os <strong>Estados Gerais</strong>, que não se reuniam desde 1614, para resolver a falência do Estado. O Terceiro Estado obteve o dobro de deputados, mas a forma de votar continuava em aberto. Se o voto fosse <strong>por ordem</strong>, clero e nobreza somariam dois votos contra um. Se fosse <strong>por cabeça</strong>, os deputados do Terceiro Estado, somados a padres pobres e nobres liberais, podiam formar maioria.</p>`},
      {tipo:"texto", html:`<h3>Vocabulário indispensável</h3>
<ul>
<li><strong>Antigo Regime</strong>: nome dado depois de 1789 à ordem anterior, com monarquia absoluta e sociedade de privilégios.</li>
<li><strong>Ordem ou estamento</strong>: grupo definido pela lei e, em geral, pelo nascimento ou pela função (clero, nobreza, Terceiro Estado). Não é o mesmo que classe, definida pela posição econômica.</li>
<li><strong>Privilégio</strong>: literalmente, “lei particular”: isenção ou direito que vale só para um grupo, como não pagar certos impostos.</li>
<li><strong>Estados Gerais</strong>: assembleia consultiva das três ordens, convocada pelo rei.</li>
<li><strong>Assembleia Nacional</strong>: nome que os deputados do Terceiro Estado e seus aliados adotaram em 17 de junho de 1789, afirmando representar a nação inteira, e não uma ordem.</li>
<li><strong>Cidadão</strong>: membro de uma comunidade política com direitos, em oposição ao <strong>súdito</strong>, que deve obediência ao rei.</li>
</ul>`},
      {tipo:"olhar", rotulo:"Rodrigo explica", html:`<p><strong>Analogia</strong>: o conselho de escola ajuda a ver por que a regra de votação era o centro da briga. <strong>Limites</strong>: ninguém nascia “estudante” para sempre, e um estamento era hereditário e garantido em lei; o Terceiro Estado reunia de banqueiros a camponeses, com interesses opostos; e a crise de 1789 não foi só procedimento, mas também dívida, preço do pão e revolta no campo.</p>`},
      {tipo:"exemplo", titulo:"Exemplo resolvido", html:`<p><strong>Situação</strong> (números arredondados, apenas para o raciocínio): o Terceiro Estado tem cerca de 600 deputados; o clero e a nobreza, cerca de 300 cada um.</p>
<ol>
<li><strong>Voto por ordem</strong>: cada ordem decide internamente e vale um voto. Resultado provável em temas fiscais: clero e nobreza, 2; Terceiro Estado, 1. O dobro de deputados não serve para nada.</li>
<li><strong>Voto por cabeça</strong>: 600 contra 600. Basta que alguns padres de paróquia ou nobres liberais acompanhem o Terceiro Estado para formar maioria.</li>
<li><strong>Conclusão</strong>: a disputa sobre o procedimento era uma disputa sobre soberania. Ao se declarar Assembleia Nacional em 17 de junho e jurar, em 20 de junho, não se separar antes de dar uma Constituição ao reino, o Terceiro Estado deixou de aceitar a lógica das ordens.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>“Terceiro Estado” não é sinônimo de “burguesia”. Um advogado, uma tecelã e um lavrador pertenciam à mesma ordem jurídica e tinham rendas e interesses muito diferentes. Por isso, depois de 1789, o próprio Terceiro Estado se dividiu sobre voto, preços e propriedade.</p>`},
      {tipo:"aula", tema:1, texto:"Na aula completa, a seção 1 detalha a sociedade dos três estados, a dívida pública e a crise de 1788."}
    ],
    atividade:{ tipo:"objetiva", id:"G11-E1-A1",
      enunciado:`<p>Em dezembro de 1788, o governo de Luís XVI aceitou dobrar o número de deputados do Terceiro Estado nos Estados Gerais. Mesmo assim, em maio e junho de 1789, os deputados dessa ordem insistiram no voto por cabeça. A insistência se explica porque</p>`,
      opcoes:[
        {id:"a", html:"o voto por cabeça garantiria ao Terceiro Estado a maioria absoluta sem precisar de nenhum aliado.", correta:false, devolutiva:"Atraente porque o Terceiro Estado tinha o maior bloco. Mas com números próximos de metade da assembleia, a maioria dependia de padres e nobres que aderissem."},
        {id:"b", html:"o voto por ordem anularia a vantagem numérica, já que clero e nobreza somariam dois votos contra um.", correta:true, devolutiva:"Correto. Com voto por ordem, o número de deputados de cada ordem não altera o resultado; só o voto individual transformava a duplicação em peso político."},
        {id:"c", html:"a duplicação valia apenas para Paris, e as províncias continuavam com representação igual entre as ordens.", correta:false, devolutiva:"A duplicação foi uma regra geral da convocação, não uma exceção parisiense. A opção desloca o problema para a geografia."},
        {id:"d", html:"o rei havia prometido abolir os privilégios fiscais se o voto fosse individual e os deputados queriam cobrar a promessa.", correta:false, devolutiva:"Não há essa promessa. A abolição dos privilégios veio em agosto de 1789, pela Assembleia, sob pressão da revolta camponesa."}
      ],
      explicacao:`<p>Regra transferível: em questões sobre assembleias, pergunte sempre <strong>como se conta o voto</strong>. A forma de contar define quem decide, e por isso o procedimento de 1789 abriu a disputa pela soberania.</p>`},
    proximo:{ texto:"Na Etapa 2, você vai ordenar a década revolucionária e descobrir que a Declaração de 1789 não decidiu, sozinha, quem votaria.", etapa:2 }
  },

  /* ───────────── ETAPA 2 ───────────── */
  { n:2, nome:"Consolidação", tempo:"15–25 min", pergunta:"O que preciso dominar?",
    objetivo:"Ao final, você consegue ordenar as fases de 1789 a 1799 e explicar, com uma data e um documento, como mudaram as regras de participação política em cada fase.",
    blocos:[
      {tipo:"texto", html:`<h3>Quatro regimes em dez anos</h3>
<table>
<thead><tr><th>Fase</th><th>Regime e documento-chave</th><th>Quem vota</th><th>Tensão principal</th></tr></thead>
<tbody>
<tr><td>Assembleia Constituinte (jun. 1789 – set. 1791)</td><td>Declaração de 26 de agosto de 1789; Constituição de 3 de setembro de 1791 (monarquia constitucional)</td><td>Só os cidadãos <strong>ativos</strong>: homens de 25 anos que pagassem contribuição direta igual a três jornadas de trabalho, e que não fossem criados domésticos</td><td>Direitos proclamados para “os homens” contra critérios de renda, sexo e cor</td></tr>
<tr><td>Assembleia Legislativa (out. 1791 – set. 1792)</td><td>Constituição de 1791 em vigor; guerra contra a Áustria (abril de 1792)</td><td>Ativos; em agosto de 1792, a distinção cai para a eleição da Convenção</td><td>Fuga do rei (1791), guerra e queda da monarquia em 10 de agosto de 1792</td></tr>
<tr><td>Convenção (set. 1792 – out. 1795)</td><td>República; Constituição do Ano I (24 de junho de 1793), aprovada e nunca aplicada</td><td>Homens de 21 anos (eleição da Convenção, em dois graus)</td><td>Girondinos contra montanheses, Terror, abolição da escravidão (1794), 9 Termidor</td></tr>
<tr><td>Diretório (fim de 1795 – nov. 1799)</td><td>Constituição do Ano III (agosto de 1795)</td><td>Homens de 21 anos que pagassem alguma contribuição direta; eleitores de segundo grau com exigência de propriedade</td><td>Inflação, golpes de Estado e Conspiração dos Iguais; termina no 18 Brumário</td></tr>
</tbody></table>`},
      {tipo:"texto", html:`<h3>Causas e consequências que as provas cobram</h3>
<ul>
<li><strong>Causas de longo prazo</strong>: sociedade de privilégios, Estado endividado (incluindo o apoio à independência dos Estados Unidos) e ideias iluministas sobre direitos naturais, separação de poderes e soberania.</li>
<li><strong>Causas imediatas</strong>: colheitas ruins de 1788, alta do pão, impasse dos Estados Gerais e medo de que tropas dissolvessem a Assembleia, que leva à tomada da Bastilha.</li>
<li><strong>Consequências em 1789</strong>: fim dos privilégios (noite de 4 de agosto, sob pressão do Grande Medo), igualdade civil e Declaração de direitos.</li>
<li><strong>Consequências na década</strong>: confisco dos bens da Igreja, República, guerra europeia, abolição da escravidão em 1794 e, no fim, um general no poder.</li>
</ul>
<p>Georges Lefebvre resumiu 1789 como o encontro de quatro revoluções (aristocrática, burguesa, camponesa e popular urbana). A aula completa apresenta cada uma; aqui, guarde a ideia de que grupos diferentes empurraram a Revolução em direções diferentes.</p>`},
      {tipo:"visual", id:"G11-linha", titulo:"Linha do tempo: governo, participação e conflitos (1789–1799)",
        pergunta:"Entre a Declaração de agosto de 1789 e a Constituição de setembro de 1791, quem ganhou e quem perdeu direitos políticos?",
        observar:"Compare as datas nas três faixas e leia os documentos dos dois momentos escolhidos. Repare que uma declaração de princípios e uma regra eleitoral não dizem a mesma coisa.",
        acao:"Escolha a Declaração de 1789 como momento A e a Constituição de 1791 como momento B, registre sua leitura para cada grupo e confira com os documentos.",
        devolutiva:"A Declaração afirma que todos os cidadãos podem concorrer à formação da lei (art. 6), mas não define quem é cidadão. A Constituição de 1791 responde com o voto censitário: homens pobres tornam-se cidadãos passivos, sem voto; mulheres continuam excluídas; as colônias ficam fora da Constituição e a escravidão permanece. No mesmo ano, a Lei Le Chapelier proíbe associações de trabalhadores. Quem ganhou foi o homem proprietário ou contribuinte, que passou de súdito a cidadão ativo.",
        texto_alternativo:`<p>Linha do tempo didática em escala ordinal (os marcadores seguem a ordem dos acontecimentos, não a duração). Faixas: governo; participação e cidadania; conflitos sociais. Os resumos são paráfrases dos documentos, não citações literais.</p>
<ol>
<li>5 mai. 1789, governo — abertura dos Estados Gerais em Versalhes: deputados das três ordens; Terceiro Estado com número dobrado; forma de votar indefinida.</li>
<li>20 jun. 1789, governo — Juramento do Jogo da Péla: deputados juram não se separar até estabelecer a Constituição.</li>
<li>4 ago. 1789, conflitos — decretos de 4 a 11 de agosto: regime feudal declarado destruído, privilégios fiscais e caça exclusiva abolidos; parte dos direitos senhoriais sujeita a resgate.</li>
<li>26 ago. 1789, participação — Declaração dos Direitos do Homem e do Cidadão: homens nascem e permanecem livres e iguais em direitos; todos os cidadãos podem concorrer à formação da lei (art. 6).</li>
<li>5–6 out. 1789, conflitos — marcha das mulheres de Paris a Versalhes por pão; a família real é levada a Paris (síntese do acontecimento).</li>
<li>14 jun. 1791, conflitos — Lei Le Chapelier: proíbe associações e coalizões de trabalhadores e de patrões de um mesmo ofício.</li>
<li>22–23 ago. 1791, conflitos — insurreição de escravizados no norte de Saint-Domingue (síntese do acontecimento).</li>
<li>3 set. 1791, governo — Constituição: monarquia constitucional; cidadão ativo com 25 anos, contribuição direta de três jornadas de trabalho, sem ser criado doméstico; colônias fora da Constituição.</li>
<li>set. 1791, participação — Declaração dos Direitos da Mulher e da Cidadã, de Olympe de Gouges: reescreve a Declaração de 1789 no feminino; reivindica direitos, não tem força de lei.</li>
<li>ago. 1792, governo — queda da monarquia; decreto para eleger a Convenção: homens de 21 anos, com um ano de domicílio, não criados domésticos.</li>
<li>24 jun. 1793, governo — Constituição do Ano I: voto aos homens de 21 anos; assistência pública, instrução e direito de insurreição; suspensa em outubro de 1793 e nunca aplicada.</li>
<li>17 set. 1793, conflitos — Lei dos Suspeitos: prisão de pessoas consideradas inimigas da Revolução.</li>
<li>30 out. 1793, conflitos — decreto proíbe clubes e sociedades de mulheres.</li>
<li>4 fev. 1794, participação — decreto de 16 pluvioso do ano II: abolição da escravidão nas colônias; homens das colônias, sem distinção de cor, tornam-se cidadãos.</li>
<li>27 jul. 1794, governo — 9 Termidor: queda e execução de Robespierre.</li>
<li>22 ago. 1795, governo — Constituição do Ano III: voto aos homens de 21 anos que paguem contribuição direta; eleitores de segundo grau com propriedade; a Declaração proíbe vender ou ser vendido.</li>
<li>1796, conflitos — Manifesto dos Iguais, no círculo de Babeuf: igualdade real, e não só na lei.</li>
<li>9 nov. 1799, governo — 18 Brumário: golpe de Napoleão Bonaparte; início do Consulado (síntese do acontecimento).</li>
<li>20 mai. 1802, epílogo — lei consular mantém a escravidão nas colônias onde a abolição não fora aplicada; no mesmo ano, ela é restabelecida em Guadalupe.</li>
</ol>
<p>Grupos observados: homens pobres (voto), mulheres (participação política), pessoas escravizadas nas colônias (liberdade e cidadania) e trabalhadores (associação).</p>`},
      {tipo:"texto", html:`<h3>Conceitos próximos que não são iguais</h3>
<table>
<thead><tr><th></th><th>Igualdade civil</th><th>Igualdade política</th></tr></thead>
<tbody>
<tr><td>O que garante</td><td>Mesma lei para todos, fim dos privilégios, acesso a cargos pelo talento, liberdade de culto e de expressão</td><td>Direito de votar e ser votado</td></tr>
<tr><td>Quando chega</td><td>1789 (4 e 26 de agosto)</td><td>Restrita pelo censo em 1791; ampliada aos homens em 1792; restringida de novo em 1795</td></tr>
<tr><td>Exemplo</td><td>Um cidadão passivo é igual perante a lei</td><td>O mesmo cidadão passivo não vota</td></tr>
</tbody></table>
<p>Outra distinção decisiva: <strong>clube</strong> não é <strong>bancada</strong>. O Clube dos Jacobinos era uma associação política; a Montanha era o grupo de deputados sentados nos bancos altos da Convenção. Muitos montanheses frequentavam o clube, mas são espaços diferentes.</p>`},
      {tipo:"texto", html:`<h3>Girondinos e montanheses: o que os separava</h3>
<p>Os dois grupos eram republicanos e vinham, em boa parte, da mesma burguesia letrada. A diferença estava na resposta à crise de 1792–1793. Os girondinos, com base nas províncias, desconfiavam de Paris e dos sans-culottes, resistiam ao tabelamento de preços e tentaram evitar a execução imediata do rei. Os montanheses aceitaram a aliança com o movimento popular parisiense, defenderam o preço máximo e um governo de exceção para vencer a guerra e as revoltas internas. Em 2 de junho de 1793, a pressão das seções de Paris levou à prisão de deputados girondinos, e a Montanha passou a dirigir a Convenção.</p>
<p>A imagem de “esquerda” e “direita” não nasceu aí: ela vem de 1789, quando, na Constituinte, defensores e adversários de um veto forte para o rei passaram a se sentar em lados opostos. Na Convenção, a Montanha ocupava os bancos altos à esquerda.</p>`},
      {tipo:"olhar", rotulo:"Cuidado com a pegadinha", html:`<p>Duas afirmações aparecem com frequência e estão erradas. A Declaração de 1789 <strong>não</strong> aboliu a escravidão: a abolição é de fevereiro de 1794. E o 18 Brumário <strong>não</strong> derrubou a monarquia, abolida em 1792: ele derrubou o Diretório, isto é, a República governada pela Constituição do Ano III.</p>`},
      {tipo:"exemplo", titulo:"Como ler o comando", html:`<p><strong>Comando típico</strong>: “A Constituição francesa de 1791 dividiu os cidadãos em ativos e passivos. Essa divisão revela uma contradição entre…”</p>
<ol>
<li><strong>Palavra-chave</strong>: “contradição”. A resposta precisa ter dois polos em tensão, não uma lista de características.</li>
<li><strong>Polo 1</strong>: o princípio proclamado em 1789, de que os homens são iguais em direitos e todos os cidadãos podem concorrer à formação da lei.</li>
<li><strong>Polo 2</strong>: o critério de renda de 1791, que reserva o voto a quem paga contribuição direta.</li>
<li><strong>Descarte</strong> alternativas que trocam a contradição por outra (por exemplo, “entre monarquia e república”, quando 1791 é monarquia constitucional) ou que atribuem a divisão aos jacobinos, que a combateram.</li>
</ol>
<p><strong>Resposta esperada</strong>: contradição entre a universalidade dos direitos proclamada em 1789 e a cidadania política censitária de 1791.</p>`},
      {tipo:"aula", tema:3, texto:"A seção 3 da aula completa traz a cronologia detalhada e as quatro fases, dos Estados Gerais ao 18 Brumário."},
      {tipo:"aula", tema:4, texto:"A seção 4 da aula completa compara girondinos, montanheses, sans-culottes e babouvistas."},
      {tipo:"conexao", codigo:"G10", texto:"O que a Declaração de 1789 tem em comum com a Declaração de Independência dos Estados Unidos (1776) e o Bill of Rights inglês (1689), e o que a distingue deles?"}
    ],
    atividade:{ tipo:"objetiva", id:"G11-E2-A1",
      enunciado:`<p>Considere estes atos do período revolucionário:</p>
<ol type="I">
<li>Constituição do Ano I, com voto para os homens de 21 anos.</li>
<li>Lei Le Chapelier, que proíbe associações de trabalhadores.</li>
<li>Decreto de abolição da escravidão nas colônias.</li>
<li>Constituição do Ano III, que cria o Diretório.</li>
<li>Decreto que elimina a distinção entre cidadãos ativos e passivos na eleição da Convenção.</li>
</ol>
<p>A ordem cronológica correta é</p>`,
      opcoes:[
        {id:"a", html:"II, I, V, III, IV.", correta:false, devolutiva:"Você pôs a Constituição de 1793 antes do decreto eleitoral de 1792. Lembre que foi a própria Convenção, eleita sem a distinção de ativos e passivos, que redigiu a Constituição do Ano I."},
        {id:"b", html:"V, II, I, IV, III.", correta:false, devolutiva:"Duas inversões: a Lei Le Chapelier (1791) é anterior à queda da monarquia (1792), e a abolição (1794) é anterior ao Diretório (1795). A Constituição do Ano III manteve a abolição, e não a criou."},
        {id:"c", html:"II, V, I, III, IV.", correta:true, devolutiva:"Correto: junho de 1791, agosto de 1792, junho de 1793, fevereiro de 1794 e agosto de 1795."},
        {id:"d", html:"II, V, III, I, IV.", correta:false, devolutiva:"A abolição da escravidão não precedeu a Constituição do Ano I: veio em fevereiro de 1794, já sob o governo revolucionário que suspendeu aquela Constituição."},
        {id:"e", html:"V, II, III, I, IV.", correta:false, devolutiva:"A Lei Le Chapelier é de junho de 1791, ainda na Constituinte e antes da queda da monarquia; e a abolição veio depois da Constituição do Ano I."}
      ],
      explicacao:`<p>Ancore a cronologia em três marcos: 1791 (monarquia constitucional e censo), 1792–1794 (República, Convenção, radicalização) e 1795 (reação termidoriana e Diretório). Cada ato encaixa-se no regime que o produziu.</p>`},
    proximo:{ texto:"Na Etapa 3, você vai comparar documentos sobre cidadania e duas interpretações sobre o alcance dos direitos de 1789.", etapa:3 }
  },

  /* ───────────── ETAPA 3 ───────────── */
  { n:3, nome:"Aprofundamento", tempo:"20–35 min", pergunta:"Que interpretações estão em disputa?",
    objetivo:"Ao final, você consegue comparar duas interpretações sobre a universalidade dos direitos na Revolução e indicar documentos datados que sustentam e que limitam cada uma.",
    blocos:[
      {tipo:"texto", html:`<h3>Palavras que carregam história</h3>
<p><strong>Revolução</strong> vem do latim tardio <em>revolutio</em>, de <em>revolvere</em>, “fazer girar, voltar”. Antes de designar rupturas políticas, nomeava o movimento dos astros, como no título da obra de Copérnico (1543). <strong>Cidadão</strong> vem de <em>civitas</em>, a comunidade política dos romanos. Em 1789, a troca de “súdito” por “cidadão” marcava a passagem da obediência ao rei para a participação na nação. A pergunta deste módulo é justamente: quem coube na palavra?</p>`},
      {tipo:"texto", html:`<h3>Dossiê de documentos sobre cidadania</h3>
<ul>
<li><strong>Declaração dos Direitos do Homem e do Cidadão, 26 de agosto de 1789, art. 1º</strong> (citação literal; tradução nossa): <em>“Les hommes naissent et demeurent libres et égaux en droits.”</em> — “Os homens nascem e permanecem livres e iguais em direitos.” O art. 6º afirma que a lei é a expressão da vontade geral e que todos os cidadãos têm direito de concorrer à sua formação, pessoalmente ou por representantes.</li>
<li><strong>Constituição de 3 de setembro de 1791</strong> (paráfrase): para ser cidadão ativo, é preciso ter 25 anos, domicílio, pagar contribuição direta igual a três jornadas de trabalho, não ser criado doméstico, estar inscrito na guarda nacional e ter prestado juramento cívico. As colônias ficam fora da Constituição. Estimativas correntes falam em mais de 4 milhões de ativos e cerca de 3 milhões de homens adultos passivos.</li>
<li><strong>Olympe de Gouges, Declaração dos Direitos da Mulher e da Cidadã, setembro de 1791</strong> (paráfrase): a mulher nasce livre e permanece igual ao homem em direitos; se pode subir ao cadafalso, deve poder subir à tribuna. O posfácio abre com um chamado: “Mulher, desperta”.</li>
<li><strong>Constituição de 24 de junho de 1793</strong> (paráfrase): é cidadão todo homem nascido e domiciliado na França com 21 anos completos; a Declaração anexa afirma que ninguém pode se vender nem ser vendido, que a assistência pública é dívida sagrada e que a instrução é necessidade de todos. Suspensa em outubro de 1793, nunca entrou em vigor.</li>
<li><strong>Decreto de 16 pluvioso do ano II (4 de fevereiro de 1794)</strong> (paráfrase): a escravidão é abolida em todas as colônias; os homens nelas domiciliados, sem distinção de cor, são cidadãos franceses.</li>
<li><strong>Constituição do Ano III (22 de agosto de 1795)</strong> (paráfrase): vota o homem de 21 anos que pague contribuição direta; os eleitores de segundo grau precisam de propriedade ou renda bem mais alta. A nova Declaração de direitos e deveres mantém a proibição de vender ou ser vendido.</li>
<li><strong>Lei de 20 de maio de 1802</strong> (paráfrase): a escravidão é mantida, segundo as leis anteriores a 1789, nas colônias devolvidas à França pelo Tratado de Amiens e nas possessões a leste do Cabo da Boa Esperança, onde a abolição não havia sido aplicada. No mesmo ano, expedições enviadas pelo Primeiro Cônsul restabelecem a escravidão em Guadalupe.</li>
</ul>`},
      {tipo:"visual", id:"G11-linha", titulo:"Linha do tempo: governo, participação e conflitos (1789–1799)",
        pergunta:"Entre a Constituição de 1791 e a Constituição do Ano III (1795), quem ganhou, quem perdeu e quem voltou ao ponto de partida?",
        observar:"Leia os dois documentos e verifique, para cada grupo, se a mudança aparece em uma norma em vigor, em uma norma não aplicada ou só em uma reivindicação.",
        acao:"Escolha a Constituição de 1791 como momento A e a do Ano III como momento B, registre sua leitura para os quatro grupos e anote uma evidência e um limite.",
        devolutiva:"As pessoas escravizadas ganharam: a abolição de 1794 foi mantida em 1795, embora revertida em 1802. Homens pobres ganharam pouco: o voto primário ficou mais amplo do que em 1791, mas o censo voltou e o poder de escolher deputados ficou com proprietários; no caminho, o sufrágio masculino de 1792–1793 foi perdido. As mulheres perderam até o espaço dos clubes, proibidos em 1793. Os trabalhadores continuaram sem direito de associação. A evidência está nos textos; o limite é que uma norma não mostra, sozinha, como foi aplicada.",
        texto_alternativo:`<p>É a mesma linha do tempo da Etapa 2, com os mesmos dezenove marcadores, as mesmas três faixas e os mesmos resumos em paráfrase. Consulte a versão em texto da Etapa 2 ou a lista de documentos do dossiê acima, que traz os textos de 1789, 1791, 1793, 1794, 1795 e 1802.</p>`},
      {tipo:"texto", html:`<h3>Duas interpretações em disputa</h3>
<p><strong>Interpretação A — revolução burguesa.</strong> Na linha de Georges Lefebvre e Albert Soboul, a Revolução destruiu o feudalismo e os privilégios e abriu caminho para a sociedade capitalista. Os direitos de 1789 seriam universais na forma, mas organizados em torno da propriedade: o voto censitário de 1791, a Lei Le Chapelier e o retorno do censo em 1795 mostram a quem a ordem nova servia. Desde os anos 1950, Alfred Cobban e, depois, François Furet contestaram essa leitura, destacando a dinâmica política e a linguagem da Revolução mais do que a classe.</p>
<p><strong>Interpretação B — a força da linguagem universal.</strong> Lynn Hunt sustenta que declarar direitos “do homem” criou uma lógica difícil de conter: protestantes, judeus, homens livres de cor e, depois, pessoas escravizadas reivindicaram inclusão em nome do mesmo texto. C. L. R. James, em <em>Os jacobinos negros</em> (1938), mostrou que a abolição de 1794 não foi presente de Paris, mas resposta à insurreição de Saint-Domingue. Joan Scott lê Olympe de Gouges como alguém que só tinha “paradoxos a oferecer”: reivindicava direitos universais justamente como mulher, a diferença que a excluía.</p>`},
      {tipo:"olhar", rotulo:"Leia nas entrelinhas", html:`<p>Antes de usar um documento como prova, pergunte de que tipo ele é. A Declaração de Olympe é <strong>reivindicação</strong>; a Constituição de 1793 é <strong>norma aprovada e não aplicada</strong>; o decreto de 1794 é <strong>norma em vigor</strong>, mas sua aplicação dependia da situação de cada colônia. Confundir esses tipos leva a dizer que alguém “ganhou” um direito que só foi pedido.</p>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 8 de abril de 2026, a Assembleia Nacional francesa realizou em seu plenário a sessão “Femme, réveille-toi !”, com encenações de discursos de mulheres e homenagem a Olympe de Gouges, segundo nota da Presidência da Assembleia. O título retoma o chamado do posfácio da Declaração de 1791. Pergunta: o que significa homenagear, no plenário, uma autora que a Revolução excluiu da tribuna?</p>`},
      {tipo:"conexao", codigo:"S22", tema:2, texto:"T. H. Marshall separa direitos civis, políticos e sociais. Em que momentos da Revolução cada tipo foi ampliado ou restringido, e para quem?"},
      {tipo:"conexao", codigo:"F15", tema:3, texto:"O art. 6º da Declaração chama a lei de “expressão da vontade geral”. O que Rousseau entendia por vontade geral, e por que ela não se confunde com a soma das vontades particulares?"},
      {tipo:"aula", tema:6, texto:"A seção 6 da aula completa trata da Revolução Haitiana e dos impactos no Brasil."},
      {tipo:"aula", tema:7, texto:"A seção 7 da aula completa reúne o glossário, o dossiê de fontes e as referências."}
    ],
    atividade:{ tipo:"aberta", id:"G11-E3-A1",
      enunciado:`<p>Escolha <strong>dois documentos</strong> do dossiê desta etapa, de datas diferentes. Para cada um, explique qual das duas interpretações (A, revolução burguesa; B, força da linguagem universal) ele sustenta melhor, indique a evidência no próprio documento e aponte um limite dele como prova. Termine dizendo qual interpretação o seu par de documentos favorece, ou se ele mostra que as duas são necessárias.</p>`,
      criterios:[
        {nome:"Identificação dos documentos", niveis:["0 — documento sem data, sem autor ou confundido com outro","1 — data e autor corretos, mas sem dizer se é norma em vigor, norma não aplicada ou reivindicação","2 — data, autor e tipo do documento corretos e usados no argumento"]},
        {nome:"Relação entre evidência e interpretação", niveis:["0 — interpretação afirmada sem apoio no texto","1 — evidência citada, mas a ligação com a interpretação fica implícita","2 — evidência precisa e explicitamente ligada a A ou B"]},
        {nome:"Limite da prova", niveis:["0 — nenhum limite apontado","1 — limite genérico (por exemplo, “é só um documento”)","2 — limite específico (aplicação, alcance geográfico, autoria, data)"]}
      ],
      resposta_orientadora:`<p>Uma resposta possível escolhe a Constituição de 1791 e o decreto de 1794. A Constituição sustenta A: reserva o voto a quem paga contribuição direta e deixa as colônias de fora; limite: mostra a regra, não quem de fato votou. O decreto de 1794 sustenta B: estende a cidadania aos homens das colônias sem distinção de cor, em nome da liberdade; limite: sozinho, não mostra que a decisão respondeu à insurreição de Saint-Domingue nem que foi revertida em 1802. O par sugere que as duas leituras se completam: a ordem proprietária organizou a cidadania, mas a linguagem universal abriu brechas que grupos excluídos forçaram.</p>`,
      caminhos:["Defender A com 1791 e 1795: censo, retorno do censo e controle proprietário dos colégios eleitorais.","Defender B com Olympe (1791) e 1794: o texto universal usado contra as exclusões.","Combinar: 1793 mostra uma promessa ampla não aplicada; 1802 mostra que conquistas podiam ser revertidas."],
      erros_comuns:["Tratar a Declaração de Olympe como lei que garantiu direitos às mulheres.","Dizer que a Constituição de 1793 instituiu o sufrágio masculino na prática, quando ela nunca foi aplicada.","Atribuir a abolição apenas à generosidade dos jacobinos, ignorando a insurreição de 1791."],
      bibliografia:[
        {ref:"HUNT, Lynn. A invenção dos direitos humanos: uma história. São Paulo: Companhia das Letras, 2009.", comentario:"Base da interpretação B: como a linguagem dos direitos se expandiu e encontrou resistências."},
        {ref:"JAMES, C. L. R. Os jacobinos negros: Toussaint L’Ouverture e a revolução de São Domingos. São Paulo: Boitempo, 2000.", comentario:"Clássico de 1938 que põe Saint-Domingue no centro da história da Revolução."}
      ]},
    proximo:{ texto:"Na Etapa 4, você vai usar esses documentos para avaliar, em texto argumentativo, se a universalidade de 1789 foi apenas formal.", etapa:4 }
  },

  /* ───────────── ETAPA 4 ───────────── */
  { n:4, nome:"Excelência", tempo:"30–50 min", pergunta:"Consigo mobilizar o que aprendi diante de um problema inédito?",
    objetivo:"Ao final, você consegue construir um argumento sobre os limites da universalidade dos direitos entre 1789 e 1802, com contra-argumento e documentos datados.",
    blocos:[
      {tipo:"texto", html:`<h3>Estudo de caso: liberdade nas colônias, 1791–1802</h3>
<p>Saint-Domingue, a colônia açucareira mais rica do Caribe, tinha uma população majoritariamente escravizada. Em maio de 1791, a Constituinte reconheceu direitos políticos a parte dos homens livres de cor e, em setembro, recuou; em abril de 1792, a Legislativa concedeu-lhes igualdade de direitos. Na noite de 22 para 23 de agosto de 1791, começou a grande insurreição de escravizados no norte da ilha. Em 1793, em meio à guerra, os comissários franceses proclamaram a liberdade dos escravizados na colônia. Em 4 de fevereiro de 1794, a Convenção estendeu a abolição a todas as colônias. A Constituição do Ano III a manteve. Em 1802, a lei de 20 de maio e as expedições consulares inverteram o rumo; Saint-Domingue resistiu e proclamou sua independência, como Haiti, em 1º de janeiro de 1804.</p>
<p>O caso obriga a separar três perguntas: <strong>o que a lei dizia</strong>, <strong>quem a fez mudar</strong> e <strong>por quanto tempo ela valeu</strong>.</p>`},
      {tipo:"texto", html:`<h3>Argumento e contra-argumento</h3>
<table>
<thead><tr><th>Tese</th><th>Evidências a favor</th><th>Contra-argumento</th></tr></thead>
<tbody>
<tr><td>A universalidade de 1789 foi apenas formal.</td><td>Voto censitário em 1791; colônias fora da Constituição; Lei Le Chapelier; proibição dos clubes femininos (1793); retorno do censo em 1795; restabelecimento da escravidão em 1802.</td><td>A mesma linguagem universal fundamentou a abolição de 1794, a igualdade dos homens livres de cor (1792) e o sufrágio masculino de 1792; Olympe de Gouges e os insurgentes de Saint-Domingue argumentaram a partir dela.</td></tr>
<tr><td>A universalidade foi uma alavanca real de inclusão.</td><td>Ampliações sucessivas a protestantes (1789), judeus (1790–1791), homens livres de cor (1792), homens sem renda tributável (1792) e escravizados (1794).</td><td>Quase todas as ampliações vieram sob pressão, foram parciais (as mulheres nunca votaram) e várias foram revertidas (1795, 1802).</td></tr>
</tbody></table>
<p>Uma conclusão sólida não precisa escolher um lado inteiro: pode afirmar que os direitos foram proclamados como universais, aplicados de forma seletiva e disputados por quem estava fora.</p>`},
      {tipo:"texto", html:`<h3>Leitura orientada (use depois de tentar o desafio)</h3>
<ol>
<li><strong>Classifique</strong> cada documento do material: norma em vigor (1, 2, 4, 5) ou reivindicação (3). Isso impede tratar o texto de Olympe de Gouges como direito conquistado.</li>
<li><strong>Compare os pares</strong>: 1 com 2 mostra a distância entre princípio e regra eleitoral; 1 com 4 mostra o princípio usado para incluir; 4 com 5 mostra que a inclusão podia ser revertida.</li>
<li><strong>Pergunte pelo contexto que falta</strong>: o material não traz a insurreição de Saint-Domingue nem o fechamento dos clubes femininos. Trazer esses dados da aula é sinal de domínio.</li>
<li><strong>Decida o verbo da sua tese</strong>: concordar, discordar ou qualificar. Qualificar exige mostrar em que casos a afirmação vale e em quais não vale.</li>
</ol>`},
      {tipo:"olhar", rotulo:"Isso acontece hoje", html:`<p>Em 17 de abril de 2025, no bicentenário da ordenança de 1825 em que Carlos X reconheceu a independência do Haiti, o presidente Emmanuel Macron afirmou, em declaração publicada pelo Palácio do Eliseu, que essa liberdade recebeu um preço: uma indenização pesada, paga durante décadas. Ele anunciou uma comissão mista de historiadores franceses e haitianos. A história de 1794–1804 continua em debate público.</p>`},
      {tipo:"olhar", rotulo:"Leve para a redação", html:`<p>Em temas sobre participação política ou igualdade de direitos, Olympe de Gouges e a abolição de 1794 mostram que proclamar um direito não basta para garanti-lo a todos. Use o repertório para sustentar uma tese (por exemplo, a distância entre igualdade formal e efetiva), contextualize a data e conecte ao problema atual da proposta. Evite apenas citar o nome: explique o que o caso prova.</p>`},
      {tipo:"olhar", rotulo:"Desafio do Rodrigo", html:`<p>Um colega afirma: “A Revolução Francesa deu direitos a todos; quem ficou de fora foi exceção”. Responda em cinco linhas usando um documento de 1791, um de 1794 e um de 1802. Critério: cada documento deve ter data, tipo e uma consequência para algum grupo.</p>`},
      {tipo:"conexao", codigo:"G13", tema:2, texto:"Como Napoleão conservou parte das conquistas civis da Revolução e, ao mesmo tempo, restabeleceu a escravidão e esvaziou a participação política?"},
      {tipo:"conexao", codigo:"B06", tema:4, texto:"Que ideias e que medos ligados à França e ao Haiti circularam nas conjurações do fim do século XVIII e na Revolução Pernambucana de 1817?"},
      {tipo:"fontes", titulo:"Bibliografia comentada", itens:[
        {ref:"HOBSBAWM, Eric. A era das revoluções (1789–1848). Rio de Janeiro: Paz e Terra, 2014.", comentario:"Visão de conjunto que articula a Revolução Francesa e a Revolução Industrial; boa para situar a interpretação social."},
        {ref:"FURET, François. Pensando a Revolução Francesa. São Paulo: Paz e Terra, 1989.", comentario:"Texto central da crítica à leitura marxista; útil para entender o debate historiográfico."},
        {ref:"HUNT, Lynn. A invenção dos direitos humanos: uma história. São Paulo: Companhia das Letras, 2009.", comentario:"Mostra como a ideia de direitos universais se formou e foi disputada; dialoga diretamente com o desafio desta etapa."},
        {ref:"SCOTT, Joan W. A cidadã paradoxal: as feministas francesas e os direitos do homem. Florianópolis: Mulheres, 2002.", comentario:"Lê Olympe de Gouges e outras feministas como autoras que expõem as exclusões da cidadania universal."},
        {ref:"JAMES, C. L. R. Os jacobinos negros. São Paulo: Boitempo, 2000.", comentario:"Indispensável para entender a Revolução Haitiana como parte da história dos direitos."}
      ]}
    ],
    atividade:{ tipo:"aberta", id:"G11-E4-A1",
      enunciado:`<p>Leia o material e responda em texto argumentativo de 15 a 20 linhas: <strong>“Entre 1789 e 1802, a universalidade dos direitos proclamada pela Revolução Francesa foi apenas uma promessa no papel.”</strong> Concorde, discorde ou qualifique a afirmação, usando pelo menos três documentos do material e um contra-argumento.</p>`,
      material:`<p><strong>Documento 1</strong> — Declaração dos Direitos do Homem e do Cidadão, 26 de agosto de 1789, art. 1º (tradução): “Os homens nascem e permanecem livres e iguais em direitos. As distinções sociais só podem fundar-se na utilidade comum.”</p>
<p><strong>Documento 2</strong> — Constituição de 3 de setembro de 1791 (paráfrase): é cidadão ativo o homem de 25 anos, domiciliado, que pague contribuição direta igual a três jornadas de trabalho e não seja criado doméstico assalariado.</p>
<p><strong>Documento 3</strong> — Olympe de Gouges, Declaração dos Direitos da Mulher e da Cidadã, setembro de 1791 (paráfrase): a mulher nasce livre e permanece igual ao homem em direitos.</p>
<p><strong>Documento 4</strong> — Decreto da Convenção, 4 de fevereiro de 1794 (paráfrase): a escravidão é abolida em todas as colônias, e os homens nelas domiciliados, sem distinção de cor, são cidadãos franceses.</p>
<p><strong>Documento 5</strong> — Lei de 20 de maio de 1802 (paráfrase): a escravidão é mantida, segundo as leis anteriores a 1789, nas colônias restituídas à França pelo Tratado de Amiens.</p>`,
      criterios:[
        {nome:"Precisão histórica", niveis:["0 — erro central de data, autoria ou fato (por exemplo, abolição em 1789)","1 — fatos corretos, mas sem distinguir norma em vigor, norma não aplicada e reivindicação","2 — fatos, datas e tipos de documento corretos"]},
        {nome:"Uso do material", niveis:["0 — documentos apenas mencionados","1 — documentos usados, mas sem explicar o que cada um prova","2 — pelo menos três documentos interpretados, com sua data e alcance"]},
        {nome:"Relação entre evidência e conclusão", niveis:["0 — conclusão sem apoio ou contrária às evidências apresentadas","1 — conclusão apoiada em parte, com saltos","2 — conclusão decorre claramente das evidências"]},
        {nome:"Contra-argumento e limites", niveis:["0 — nenhuma posição contrária considerada","1 — contra-argumento citado sem resposta","2 — contra-argumento apresentado, respondido e limites da própria tese reconhecidos"]}
      ],
      resposta_orientadora:`<p>Uma resposta bem fundamentada pode <strong>qualificar</strong> a afirmação. O Documento 1 proclama direitos sem restrição explícita, mas o Documento 2 mostra que a cidadania política foi limitada por renda e sexo dois anos depois, e o Documento 3 revela que a exclusão das mulheres foi contestada na época, sem efeito legal. Até aqui, a tese do “papel” se sustenta. O Documento 4, porém, mostra que a linguagem universal produziu uma mudança jurídica real, com consequências na vida de centenas de milhares de pessoas, conquistada sob pressão da insurreição de Saint-Domingue. O Documento 5 mostra que a conquista era reversível. Conclusão possível: a universalidade não foi apenas promessa, mas também não foi garantia; foi um campo de disputa, ampliado por quem estava excluído e restringido por quem controlava o Estado.</p>`,
      caminhos:["Concordar, com ênfase no censo de 1791, no censo de 1795 e no restabelecimento de 1802, reconhecendo 1794 como exceção temporária.","Discordar, mostrando ampliações sucessivas (1792, 1794) e a força da linguagem universal nas lutas de mulheres e escravizados, reconhecendo as reversões.","Qualificar: universal no princípio, seletiva na aplicação e disputada na prática."],
      erros_comuns:["Afirmar que a Declaração de 1789 aboliu a escravidão ou deu voto às mulheres.","Usar o documento de Olympe como se fosse lei.","Ignorar a data do Documento 5 e tratá-lo como parte da década revolucionária sem explicar a passagem ao Consulado.","Julgar 1789 apenas com valores atuais, sem mostrar que contemporâneos já apontavam as exclusões."],
      bibliografia:[
        {ref:"SCOTT, Joan W. A cidadã paradoxal. Florianópolis: Mulheres, 2002.", comentario:"Ajuda a construir o argumento sobre as mulheres sem anacronismo."},
        {ref:"HUNT, Lynn. A invenção dos direitos humanos. São Paulo: Companhia das Letras, 2009.", comentario:"Oferece o contra-argumento mais forte à tese do “papel”."}
      ]},
    proximo:{ texto:"Pratique com as questões discursivas (nível 6) e o desafio integrado (nível 7) da bateria do módulo e siga para G13, onde a Revolução termina nas mãos de Napoleão." }
  }
  ],
  destino_secoes:{
    "1":"Etapa 1: situação cotidiana, vocabulário (ordem, privilégio, Estados Gerais), exemplo resolvido do voto por ordem e por cabeça e botão para a seção; números da crise (dívida, pão) ficam na aula.",
    "2":"Etapa 2: causas de longo prazo e as quatro revoluções de Lefebvre em síntese; Etapa 3: Rousseau e a vontade geral na conexão com F15.",
    "3":"Etapa 2: quadro dos quatro regimes, linha do tempo interativa G11-linha e atividade de cronologia, com botão para a seção; Etapas 3 e 4: Constituições de 1791, 1793 e Ano III no dossiê e no estudo de caso.",
    "4":"Etapa 2: distinção entre clube e bancada e botão para o quadro de grupos políticos; Etapa 3: Olympe de Gouges e o fechamento dos clubes femininos no dossiê.",
    "5":"Não retomada nas etapas (Terror em números, guilhotina, calendário, arte neoclássica): permanece na aula completa; a Lei dos Suspeitos aparece na linha do tempo.",
    "6":"Etapa 3: interpretação de revolução burguesa no debate e botão para a seção; Etapa 4: estudo de caso de Saint-Domingue e conexão com B06.",
    "7":"Etapa 3: botão para glossário, dossiê e referências; documentos de 1789 e 1791 reescritos com identificação (citação ou paráfrase); Etapa 4: bibliografia comentada."
  },
  fontes:[
    {ref:"Présidence de la République (Élysée). La Déclaration des droits de l’homme et du citoyen (texto dos artigos).", url:"https://www.elysee.fr/la-presidence/la-declaration-des-droits-de-l-homme-et-du-citoyen", uso:"Conferir a redação literal dos arts. 1º, 2º e 6º."},
    {ref:"Présidence de la République (Élysée). La Constitution du 24 juin 1793.", url:"https://www.elysee.fr/la-presidence/la-constitution-du-24-juin-1793", uso:"Conferir art. 4º do Ato Constitucional e arts. 18, 21, 22 e 35 da Declaração de 1793."},
    {ref:"Présidence de la République (Élysée). La Constitution du 3 septembre 1791.", url:"https://www.elysee.fr/la-presidence/la-constitution-du-3-septembre-1791", uso:"Conferir as condições do cidadão ativo (tít. III, cap. I, seç. II, art. 2) e a exclusão das colônias (tít. VII, art. 8)."},
    {ref:"Fondation Napoléon. Point d’histoire: le rétablissement de l’esclavage par Napoléon.", url:"https://www.napoleon.org/histoire-des-2-empires/articles/point-dhistoire-le-retablissement-de-lesclavage-par-napoleon/", uso:"Conferir o conteúdo da lei de 20 de maio de 1802 (manutenção onde a abolição não fora aplicada) e o restabelecimento nas colônias reconquistadas."},
    {ref:"Vikidia. Constitution française de 1791.", url:"https://fr.vikidia.org/wiki/Constitution_fran%C3%A7aise_de_1791", uso:"Conferir as condições do cidadão ativo e a ordem de grandeza de ativos e passivos (estimativa, não dado censitário)."},
    {ref:"Wikipedia. 1792 French National Convention election.", url:"https://en.wikipedia.org/wiki/1792_French_National_Convention_election", uso:"Conferir os critérios de voto para a Convenção (21 anos, um ano de domicílio, exclusão de criados domésticos) e a eleição em dois graus."},
    {ref:"Assemblée nationale, Présidence. Nota de 8 de abril de 2026 sobre a sessão “Femme, réveille-toi !”.", url:"https://presidence.assemblee-nationale.fr/pdf/show/46232/communiquePressePDF/Note%20aux%20r%C3%A9dactions%20de%20la%20Pr%C3%A9sidente%20-%20Reconstitution%20historique%20%C2%AB%20Femme,%20r%C3%A9veille-toi%20!%20%C2%BB,%20mercredi%208%20avril%202026%20%C3%A0%2011h00.pdf", uso:"Fato datado do bloco Isso acontece hoje da Etapa 3 (mesma fonte do item G11-AT03)."},
    {ref:"Présidence de la République (Élysée). Déclaration du Président de la République sur la relation entre la France et Haïti, 17 abr. 2025.", url:"https://www.elysee.fr/emmanuel-macron/2025/04/17/declaration-du-president-de-la-republique-sur-la-relation-entre-la-france-et-haiti", uso:"Fato datado do bloco Isso acontece hoje da Etapa 4 (mesma fonte do item G11-AT02)."},
    {ref:"Aula G11 do site (historia/geral/m11/index.html), seções 1 a 7.", url:"", uso:"Fonte da teoria existente; não editada."}
  ]
};

(window.HCR_VISUAIS=window.HCR_VISUAIS||{})["G11-linha"]=function(caixa,api){
  api.estilo("vx-G11-linha",
    ".vx-G11-w{container-type:inline-size}"+
    ".vx-G11-nota{font-size:.88em;margin:0 0 8px}"+
    ".vx-G11-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:.88em;margin:0 0 8px}"+
    ".vx-G11-leg span::before{content:'';display:inline-block;width:12px;height:12px;margin-right:5px;vertical-align:-1px;border:1px solid var(--tinta,#173455)}"+
    ".vx-G11-leg .g::before{background:#173455}.vx-G11-leg .p::before{background:#2f6fa8;border-radius:50%}.vx-G11-leg .c::before{background:#b8892d;transform:rotate(45deg)}"+
    ".vx-G11-svg svg{display:block;width:100%;height:auto}"+
    ".vx-G11-lista{display:none;margin:0 0 10px}.vx-G11-lista h4{margin:10px 0 2px;font-size:1em}.vx-G11-lista ul{margin:0;padding-left:1.1em}.vx-G11-lista li{margin:2px 0}"+
    ".vx-G11-lista li.vx-G11-sel{font-weight:700;background:#fff6dd}"+
    "@container (max-width:520px){.vx-G11-svg{display:none}.vx-G11-lista{display:block}}"+
    ".vx-G11-ctl{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:flex-end;margin:8px 0}"+
    ".vx-G11-ctl label{display:flex;flex-direction:column;font-weight:600;font-size:.92em;max-width:100%}"+
    ".vx-G11-ctl select,.vx-G11-reg select{font:inherit;min-height:44px;padding:4px;max-width:100%}"+
    ".vx-G11-w button{font:inherit;min-height:44px;padding:6px 12px;border:2px solid var(--tinta,#173455);border-radius:6px;background:var(--papel,#fff);color:var(--tinta,#173455);cursor:pointer}"+
    ".vx-G11-w button:focus-visible,.vx-G11-w select:focus-visible{outline:3px solid var(--ouro,#b8892d);outline-offset:2px}"+
    ".vx-G11-docs{display:grid;grid-template-columns:1fr;gap:8px;margin:8px 0}"+
    "@container (min-width:640px){.vx-G11-docs{grid-template-columns:1fr 1fr}}"+
    ".vx-G11-doc{border:1px solid var(--linha,#d7deea);border-top:5px solid var(--tinta,#173455);border-radius:8px;padding:8px 10px;min-width:0;overflow-wrap:anywhere}"+
    ".vx-G11-doc.b{border-top-color:var(--ouro,#b8892d)}"+
    ".vx-G11-doc h4{margin:0 0 2px;font-size:1em}.vx-G11-doc p{margin:4px 0}.vx-G11-doc .vx-G11-tipo{font-size:.85em;font-style:italic}"+
    ".vx-G11-reg{border:1px dashed var(--linha,#d7deea);border-radius:8px;padding:8px 10px;margin:8px 0}"+
    ".vx-G11-reg fieldset{border:0;margin:0;padding:0}.vx-G11-reg legend{font-weight:700;margin-bottom:4px}"+
    ".vx-G11-reg label{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;justify-content:space-between;margin:6px 0}"+
    ".vx-G11-res{margin:8px 0}.vx-G11-res li{margin:6px 0}.vx-G11-ok{font-weight:700}"+
    ".vx-G11-aviso{font-size:.9em;border-left:4px solid var(--ouro,#b8892d);padding:4px 10px;background:#fbf7ee;margin:6px 0}"
  );
  var FAIXAS={g:"Governo",p:"Participação e cidadania",c:"Conflitos sociais"};
  var GR=[["pob","Homens pobres: voto"],["mul","Mulheres: participação política"],["esc","Pessoas escravizadas nas colônias: liberdade e cidadania"],["trab","Trabalhadores: associação"]];
  var INI={pob:[0,"Súditos do rei, sem direito de voto garantido em lei."],mul:[1,"Sem direitos políticos, mas sem proibição legal de se reunir e peticionar."],esc:[0,"Escravidão legal nas colônias."],trab:[1,"Ofícios organizados em corporações; associação regulada pelo Antigo Regime."]};
  // tipo: norma (em vigor), nao (norma não aplicada), reiv (reivindicação), fato (síntese de acontecimento, não é documento)
  var EV=[
    {d:"5 mai. 1789",a:1789,f:"g",t:"Abertura dos Estados Gerais",dt:"Sessão de abertura, Versalhes",tp:"fato",r:"Deputados das três ordens reunidos pela primeira vez desde 1614. O Terceiro Estado tem o dobro de deputados, mas a forma de votar segue indefinida."},
    {d:"20 jun. 1789",a:1789,f:"g",t:"Juramento do Jogo da Péla",dt:"Texto do juramento, 20 de junho de 1789",tp:"reiv",r:"Paráfrase: os deputados da Assembleia Nacional juram não se separar até que a Constituição do reino esteja estabelecida."},
    {d:"4 ago. 1789",a:1789,f:"c",t:"Grande Medo e noite de 4 de agosto",dt:"Decretos de 4 a 11 de agosto de 1789",tp:"norma",r:"Paráfrase: o regime feudal é declarado destruído; privilégios fiscais e caça exclusiva são abolidos; parte dos direitos senhoriais fica sujeita a resgate (indenização)."},
    {d:"26 ago. 1789",a:1789,f:"p",t:"Declaração dos Direitos do Homem e do Cidadão",dt:"Declaração de 26 de agosto de 1789, arts. 1º e 6º",tp:"norma",r:"Paráfrase: os homens nascem e permanecem livres e iguais em direitos; a lei é a expressão da vontade geral, e todos os cidadãos podem concorrer à sua formação. O texto não define quem é cidadão.",m:{pob:[1,"Participação proclamada como princípio (art. 6º), sem regra eleitoral definida."]}},
    {d:"5–6 out. 1789",a:1789,f:"c",t:"Marcha das mulheres a Versalhes",dt:"Síntese do acontecimento (não é documento)",tp:"fato",r:"Mulheres de Paris marcham a Versalhes por pão; a família real é levada para Paris."},
    {d:"14 jun. 1791",a:1791,f:"c",t:"Lei Le Chapelier",dt:"Lei de 14 de junho de 1791",tp:"norma",r:"Paráfrase: proíbe associações e coalizões de cidadãos de um mesmo ofício, trabalhadores ou patrões, para defender supostos interesses comuns.",m:{trab:[0,"Associações de trabalhadores e coalizões (greves) proibidas."]}},
    {d:"22–23 ago. 1791",a:1791,f:"c",t:"Insurreição em Saint-Domingue",dt:"Síntese do acontecimento (não é documento)",tp:"fato",r:"Começa a grande insurreição de escravizados no norte de Saint-Domingue."},
    {d:"3 set. 1791",a:1791,f:"g",t:"Constituição de 1791",dt:"Constituição de 3 de setembro de 1791",tp:"norma",r:"Paráfrase: monarquia constitucional. Cidadão ativo: homem de 25 anos, domiciliado, que pague contribuição direta igual a três jornadas de trabalho e não seja criado doméstico. As colônias ficam fora da Constituição.",m:{pob:[0,"Cidadãos passivos: iguais perante a lei, mas sem voto."]}},
    {d:"set. 1791",a:1791,f:"p",t:"Declaração de Olympe de Gouges",dt:"Declaração dos Direitos da Mulher e da Cidadã",tp:"reiv",r:"Paráfrase: a mulher nasce livre e permanece igual ao homem em direitos; se pode subir ao cadafalso, deve poder subir à tribuna. Não tem força de lei."},
    {d:"ago. 1792",a:1792,f:"g",t:"Queda da monarquia e eleição da Convenção",dt:"Decreto eleitoral de agosto de 1792",tp:"norma",r:"Paráfrase: para eleger a Convenção, cai a distinção entre ativos e passivos; vota o homem de 21 anos, com um ano de domicílio, que não seja criado doméstico. Eleição em dois graus.",m:{pob:[2,"Voto masculino amplo para eleger a Convenção."]}},
    {d:"24 jun. 1793",a:1793,f:"g",t:"Constituição do Ano I",dt:"Constituição de 24 de junho de 1793",tp:"nao",r:"Paráfrase: cidadão é o homem nascido e domiciliado na França com 21 anos; a Declaração anexa proíbe vender ou ser vendido e trata assistência e instrução como deveres da sociedade. Suspensa em outubro de 1793, nunca aplicada.",m:{pob:[2,"Voto masculino previsto, mas a Constituição não entrou em vigor."]}},
    {d:"17 set. 1793",a:1793,f:"c",t:"Lei dos Suspeitos",dt:"Lei de 17 de setembro de 1793",tp:"norma",r:"Paráfrase: autoriza a prisão de pessoas consideradas inimigas da Revolução por suas ligações, palavras ou escritos. Restringe garantias de todos."},
    {d:"30 out. 1793",a:1793,f:"c",t:"Proibição dos clubes de mulheres",dt:"Decreto da Convenção, 30 de outubro de 1793",tp:"norma",r:"Paráfrase: ficam proibidos os clubes e sociedades populares de mulheres, sob qualquer denominação. Olympe de Gouges é executada quatro dias depois.",m:{mul:[0,"Clubes e sociedades de mulheres proibidos."]}},
    {d:"4 fev. 1794",a:1794,f:"p",t:"Abolição da escravidão nas colônias",dt:"Decreto de 16 pluvioso do ano II",tp:"norma",r:"Paráfrase: a escravidão é abolida em todas as colônias; os homens nelas domiciliados, sem distinção de cor, são cidadãos franceses.",m:{esc:[2,"Liberdade e cidadania por lei."]}},
    {d:"27 jul. 1794",a:1794,f:"g",t:"9 Termidor",dt:"Síntese do acontecimento (não é documento)",tp:"fato",r:"Robespierre é derrubado pela Convenção e executado no dia seguinte."},
    {d:"22 ago. 1795",a:1795,f:"g",t:"Constituição do Ano III",dt:"Constituição de 22 de agosto de 1795",tp:"norma",r:"Paráfrase: vota o homem de 21 anos que pague contribuição direta; os eleitores de segundo grau precisam de propriedade ou renda bem mais alta. A Declaração de direitos e deveres mantém a proibição de vender ou ser vendido.",m:{pob:[1,"Voto censitário restabelecido; deputados escolhidos por eleitores proprietários."]}},
    {d:"1796",a:1796,f:"c",t:"Conspiração dos Iguais",dt:"Manifesto dos Iguais (círculo de Babeuf)",tp:"reiv",r:"Paráfrase: a igualdade escrita na lei não basta; exige-se igualdade real e comunidade dos bens. A conspiração é denunciada e Babeuf é executado em 1797."},
    {d:"9 nov. 1799",a:1799,f:"g",t:"18 Brumário",dt:"Síntese do acontecimento (não é documento)",tp:"fato",r:"Golpe de Napoleão Bonaparte derruba o Diretório e abre o Consulado. As novas regras políticas vêm na Constituição de dezembro de 1799, estudada em G13."},
    {d:"20 mai. 1802",a:1802,f:"g",t:"Epílogo: lei de 20 de maio de 1802",dt:"Lei de 30 floreal do ano X",tp:"norma",r:"Paráfrase: a escravidão é mantida, segundo as leis anteriores a 1789, nas colônias devolvidas pelo Tratado de Amiens e nas possessões a leste do Cabo da Boa Esperança. No mesmo ano, é restabelecida em Guadalupe.",m:{esc:[0,"Escravidão mantida e, em seguida, restabelecida em colônias reconquistadas."]}}
  ];
  var TIPOS={norma:"Norma em vigor",nao:"Norma aprovada e não aplicada",reiv:"Reivindicação ou declaração de intenções",fato:"Síntese de acontecimento"};
  function estado(i){ var s={}; GR.forEach(function(g){s[g[0]]=INI[g[0]].slice();}); for(var k=0;k<=i;k++){ var m=EV[k].m; if(m) Object.keys(m).forEach(function(g){ s[g]=m[g]; }); } return s; }
  var raiz=api.el("div","vx-G11-w");
  raiz.appendChild(api.el("p","vx-G11-nota","Linha do tempo didática em escala ordinal: os marcadores seguem a ordem dos acontecimentos, não a duração. Os resumos são paráfrases dos documentos, não citações literais. O marcador 19 é um epílogo de 1802."));
  var leg=api.el("div","vx-G11-leg"); leg.appendChild(api.el("span","g","Governo (quadrado)")); leg.appendChild(api.el("span","p","Participação e cidadania (círculo)")); leg.appendChild(api.el("span","c","Conflitos sociais (losango)")); raiz.appendChild(leg);
  var svgBox=api.el("div","vx-G11-svg"); raiz.appendChild(svgBox);
  var lista=api.el("div","vx-G11-lista"); raiz.appendChild(lista);
  var ctl=api.el("div","vx-G11-ctl"); raiz.appendChild(ctl);
  var uid=Math.random().toString(36).slice(2,8);
  function sel(rot,id){ var l=document.createElement("label"); l.setAttribute("for",id); l.appendChild(document.createTextNode(rot)); var s=document.createElement("select"); s.id=id;
    EV.forEach(function(e,i){ var o=document.createElement("option"); o.value=String(i); o.textContent=(i+1)+". "+e.d+" — "+e.t; s.appendChild(o); }); l.appendChild(s); ctl.appendChild(l); return s; }
  var sA=sel("Momento A","vx-G11-a-"+uid), sB=sel("Momento B","vx-G11-b-"+uid);
  var docs=api.el("div","vx-G11-docs"); raiz.appendChild(docs);
  var reg=api.el("div","vx-G11-reg"); raiz.appendChild(reg);
  var res=api.el("div","vx-G11-res"); res.setAttribute("aria-live","polite"); raiz.appendChild(res);
  caixa.appendChild(raiz);
  var A=3,B=7;
  function desenhar(){
    var x0=24, dx=31, Y={g:34,p:74,c:114}, s="";
    s+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 170" role="img" aria-labelledby="vx-G11-t-'+uid+' vx-G11-d-'+uid+'">';
    s+='<title id="vx-G11-t-'+uid+'">Linha do tempo da Revolução Francesa, 1789 a 1799, com epílogo em 1802</title>';
    s+='<desc id="vx-G11-d-'+uid+'">Três faixas: governo, participação e cidadania, conflitos sociais. Dezenove marcadores numerados em ordem cronológica. Momento A: '+(A+1)+', '+EV[A].t+'. Momento B: '+(B+1)+', '+EV[B].t+'.</desc>';
    Object.keys(Y).forEach(function(f){ s+='<line x1="8" y1="'+Y[f]+'" x2="632" y2="'+Y[f]+'" stroke="#d7deea" stroke-width="2"/><text x="8" y="'+(Y[f]-15)+'" font-size="10" fill="#173455">'+FAIXAS[f]+'</text>'; });
    var anoAnt=null;
    EV.forEach(function(e,i){ var x=x0+i*dx+(i===18?8:0), y=Y[e.f], cor=e.f==="g"?"#173455":e.f==="p"?"#2f6fa8":"#b8892d", txt=e.f==="c"?"#173455":"#fff";
      if(e.a!==anoAnt){ s+='<line x1="'+(x-dx/2+2)+'" y1="128" x2="'+(x-dx/2+2)+'" y2="140" stroke="#173455"/><text x="'+(x-dx/2+4)+'" y="152" font-size="10" fill="#173455">'+e.a+'</text>'; anoAnt=e.a; }
      var marca=(i===A||i===B);
      if(marca) s+='<circle cx="'+x+'" cy="'+y+'" r="15" fill="none" stroke="'+(i===A?"#173455":"#b8892d")+'" stroke-width="3"/><text x="'+x+'" y="'+(y-19)+'" font-size="11" font-weight="700" text-anchor="middle" fill="#173455">'+(i===A?"A":"B")+'</text>';
      if(e.f==="g") s+='<rect x="'+(x-10)+'" y="'+(y-10)+'" width="20" height="20" fill="'+cor+'"/>';
      else if(e.f==="p") s+='<circle cx="'+x+'" cy="'+y+'" r="10.5" fill="'+cor+'"/>';
      else s+='<rect x="'+(x-8)+'" y="'+(y-8)+'" width="16" height="16" fill="'+cor+'" transform="rotate(45 '+x+' '+y+')"/>';
      s+='<text x="'+x+'" y="'+(y+4)+'" font-size="10" font-weight="700" text-anchor="middle" fill="'+txt+'">'+(i+1)+'</text>';
    });
    s+='<line x1="'+(x0+17.5*dx+4)+'" y1="20" x2="'+(x0+17.5*dx+4)+'" y2="140" stroke="#173455" stroke-dasharray="3 3"/><text x="'+(x0+18*dx+8)+'" y="166" font-size="9" text-anchor="middle" fill="#173455">epílogo</text>';
    s+='</svg>';
    svgBox.innerHTML=""; svgBox.appendChild(api.svg(s));
    lista.innerHTML=""; var anos={};
    EV.forEach(function(e,i){ if(!anos[e.a]){ anos[e.a]=api.el("ul"); lista.appendChild(api.el("h4",null,e.a===1802?"1802 (epílogo)":String(e.a))); lista.appendChild(anos[e.a]); }
      var li=api.el("li",(i===A||i===B)?"vx-G11-sel":null,(i===A?"[A] ":i===B?"[B] ":"")+(i+1)+". "+e.d+" — "+FAIXAS[e.f]+": "+e.t); anos[e.a].appendChild(li); });
  }
  function cartao(i,cls,rot){ var e=EV[i], c=api.el("section","vx-G11-doc "+cls); c.setAttribute("aria-label",rot+": "+e.t);
    c.appendChild(api.el("h4",null,rot+" · "+e.t)); c.appendChild(api.el("p",null,e.d+" · "+FAIXAS[e.f]));
    c.appendChild(api.el("p",null,e.dt)); c.appendChild(api.el("p","vx-G11-tipo",TIPOS[e.tp])); c.appendChild(api.el("p",null,e.r)); return c; }
  var escolhas={};
  function montarRegistro(){
    reg.innerHTML=""; res.innerHTML="";
    var fs=document.createElement("fieldset"); fs.appendChild(api.el("legend",null,"Seu registro: do momento A ao momento B, cada grupo…"));
    GR.forEach(function(g){ var id="vx-G11-r-"+g[0]+"-"+uid, l=document.createElement("label"); l.setAttribute("for",id); l.appendChild(document.createTextNode(g[1]));
      var s=document.createElement("select"); s.id=id; [["","escolha"],["ganhou","ganhou direitos"],["perdeu","perdeu direitos"],["igual","sem mudança na lei"]].forEach(function(o){ var op=document.createElement("option"); op.value=o[0]; op.textContent=o[1]; s.appendChild(op); });
      s.value=escolhas[g[0]]||""; s.addEventListener("change",function(){ escolhas[g[0]]=s.value; }); l.appendChild(s); fs.appendChild(l); });
    reg.appendChild(fs);
    reg.appendChild(api.botao("Conferir com os documentos",conferir));
  }
  function conferir(){
    res.innerHTML="";
    if(A===B){ res.appendChild(api.el("p","vx-G11-aviso","Escolha dois momentos diferentes para comparar.")); api.anunciar("Escolha dois momentos diferentes."); return; }
    var ea=estado(A), eb=estado(B), ul=api.el("ul"), acertos=0, resp=0;
    GR.forEach(function(g){ var na=ea[g[0]][0], nb=eb[g[0]][0], certo=nb>na?"ganhou":nb<na?"perdeu":"igual", nome={ganhou:"ganhou direitos",perdeu:"perdeu direitos",igual:"sem mudança na lei"}[certo];
      var meu=escolhas[g[0]]||"", li=api.el("li"); if(meu){resp++; if(meu===certo) acertos++;}
      li.appendChild(api.el("span","vx-G11-ok",g[1]+": "+nome+(meu?(meu===certo?" (sua leitura confere)":" (sua leitura foi diferente)"):" (sem registro)")+". "));
      li.appendChild(document.createTextNode("Em A: "+ea[g[0]][1]+" Em B: "+eb[g[0]][1])); ul.appendChild(li); });
    res.appendChild(ul);
    var meio=[]; for(var k=A+1;k<B;k++){ if(EV[k].m) meio.push((k+1)+". "+EV[k].t); }
    if(meio.length) res.appendChild(api.el("p","vx-G11-aviso","Entre A e B, a lei também mudou em: "+meio.join("; ")+". Confira se o resultado final esconde idas e vindas no caminho."));
    res.appendChild(api.el("p","vx-G11-aviso","A comparação lê o que as normas diziam. Uma reivindicação (como a de Olympe de Gouges) não muda a lei, e uma norma não mostra sozinha como foi aplicada."));
    api.anunciar("Conferência pronta: "+acertos+" de "+resp+" registros conferem com os documentos.");
  }
  function atualizar(anunciar){
    if(A>B){ var t=A; A=B; B=t; sA.value=String(A); sB.value=String(B); if(anunciar) api.anunciar("Os momentos foram trocados para que A seja o mais antigo."); }
    desenhar(); docs.innerHTML=""; docs.appendChild(cartao(A,"a","Momento A")); docs.appendChild(cartao(B,"b","Momento B"));
    escolhas={}; montarRegistro(); api.salvar("ab",[A,B]);
    if(anunciar) api.anunciar("Momento A: "+EV[A].d+", "+EV[A].t+". Momento B: "+EV[B].d+", "+EV[B].t+".");
  }
  sA.addEventListener("change",function(){ A=+sA.value; atualizar(true); });
  sB.addEventListener("change",function(){ B=+sB.value; atualizar(true); });
  var salvo=api.ler("ab"); if(salvo&&salvo.length===2&&salvo[0]>=0&&salvo[1]<EV.length){ A=salvo[0]; B=salvo[1]; }
  sA.value=String(A); sB.value=String(B); atualizar(false);
};
