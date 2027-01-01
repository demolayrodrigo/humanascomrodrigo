(()=>{
 const nav=document.querySelector('#portal52 details');
 if(!nav)return;
 const close=()=>{nav.open=false};
 document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.open){close();nav.querySelector('summary').focus()}});
 nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))close()});
})();

/* V63: abertura, abas e infográfico das aulas. Usa o HTML existente, sem alterar os arquivos das aulas. */
(()=>{
 const {code,base}=document.body.dataset,main=document.querySelector('main.module-view');
 if(!code||!main||!window.HCR||!window.aulasPortal)return;
 const foco=document.activeElement?.closest?.('.question-box');
 const D={"G":["História Geral","historia/geral/","historia-geral","60% 50%","50% 22%",[["Introdução à História","introducao-a-historia","G01"],["Antiguidade","antiguidade","G02 G03 G04"],["Idade Média","idade-media","G05 G06"],["Idade Moderna e África","idade-moderna-e-africa","G07 G08 G09"],["Iluminismo, Revoluções e Século XIX","iluminismo-revolucoes-e-seculo-xix","G10 G11 G12 G13"],["Século XX e Atualidade","seculo-xx-e-atualidade","G14 G15 G16 G17 G18 G19"]]],"B":["História do Brasil","historia/brasil/","historia-brasil","50% 35%","50% 20%",[["Brasil Colônia","brasil-colonia","B01 B02 B03 B04 B05"],["Período Joanino e Império","periodo-joanino-e-imperio","B06 B07 B08 B09"],["Primeira República","primeira-republica","B10 B11"],["Era Vargas","era-vargas","B12 B13"],["Populismo e Ditadura Militar","populismo-e-ditadura-militar","B14 B15 B16"],["Redemocratização e Atualidade","redemocratizacao-e-atualidade","B17 B18"]]],"GE":["Geografia","geografia/","geografia","72% 50%","60% 28%",[["Geografia Física e Cartografia","geografia-fisica-e-cartografia","GE01 GE02 GE03 GE04 GE05 GE06"],["População, Urbano e Economia","populacao-urbano-e-economia","GE07 GE08 GE09 GE10 GE11 GE12"],["Geopolítica e Ordem Mundial","geopolitica-e-ordem-mundial","GE13 GE14"],["Brasil Regional e Meio Ambiente","brasil-regional-e-meio-ambiente","GE15 GE16"]]],"A":["História da Arte","arte/","historia-arte","35% 55%","40% 55%",[["Arte Antiga","arte-antiga","A01 A02"],["Medieval, Renascimento e Barroco","medieval-renascimento-e-barroco","A03 A04 A05"],["Século XIX","seculo-xix","A06 A07 A08"],["Vanguardas e Modernismo","vanguardas-e-modernismo","A09 A10 A11 A12 A13"],["Arte Brasileira e Contemporânea","arte-brasileira-e-contemporanea","A14 A15 A16"]]],"F":["Filosofia","filosofia/","filosofia","40% 52%","40% 47%",[["Filosofia Antiga","filosofia-antiga","F01 F02 F03 F04 F05 F06 F07 F08"],["Filosofia Medieval","filosofia-medieval","F09 F10"],["Filosofia Moderna","filosofia-moderna","F11 F12 F13 F14 F15 F16 F17 F18 F19"],["Lógica e Estética","logica-e-estetica","F20 F21"],["Filosofia Contemporânea","filosofia-contemporanea","F22 F23 F24 F25 F26 F27 F28 F29 F30 F31 F32"]]],"S":["Sociologia","sociologia/","sociologia","50% 70%","50% 78%",[["Fundamentos e Clássicos","fundamentos-e-classicos","S01 S02 S03 S04 S05 S06 S07"],["Cultura, Mídia e Consumo","cultura-midia-e-consumo","S08 S09 S10 S11 S12"],["Trabalho, Desigualdade e Espaço","trabalho-desigualdade-e-espaco","S13 S14 S15 S16 S17 S18 S19"],["Estado, Política e Movimentos","estado-politica-e-movimentos","S20 S21 S22 S23 S24"],["Raça, Gênero e Violência","raca-genero-e-violencia","S25 S26 S27 S28"],["Pensamento Social Brasileiro","pensamento-social-brasileiro","S29 S30 S31 S32"]]],"R":["Redação","redacao/","redacao","52% 55%","40% 58%",[["Estrutura e Competências","estrutura-e-competencias","R01 R02 R03 R04 R05 R06"],["Eixos Temáticos e Oficina","eixos-tematicos-e-oficina","R07 R08 R09 R10 R11 R12"]]]};
 /* IMAGEM DE ABERTURA de cada aula: assets/img/aulas/CÓDIGO.jpg. Sem entrada aqui, vale a foto da disciplina.
    p = enquadramento no computador, m = no celular, a = descrição, c = crédito, u = página de origem. */
 const IMAGENS={
  A01:{"p":"35% 50%","a":"Pintura rupestre da caverna de Lascaux, França","c":"Pintura rupestre da caverna de Lascaux, França. Foto da Wikimedia, domínio público","u":"https://commons.wikimedia.org/wiki/File:Lascaux_painting.jpg"},
  A02:{"p":"50% 20%","m":"50% 20%","a":"Laocoonte e seus Filhos, Museus Vaticanos","c":"Laocoonte e seus Filhos, Museus Vaticanos. Wilfredo Rodríguez, CC0","u":"https://commons.wikimedia.org/wiki/File:Laoco%C3%B6n_and_his_sons_group.jpg"},
  A03:{"p":"50% 60%","m":"50% 55%","a":"Sainte-Chapelle, Paris","c":"Sainte-Chapelle, Paris. Didier B, CC BY-SA 2.5","u":"https://commons.wikimedia.org/wiki/File:Sainte_Chapelle_-_Upper_level_1.jpg"},
  A04:{"p":"50% 60%","m":"50% 68%","a":"A Escola de Atenas, 1509–1511","c":"A Escola de Atenas, 1509–1511. Rafael, domínio público","u":"https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"},
  A05:{"p":"30% 80%","m":"30% 72%","a":"A Vocação de São Mateus, 1599–1600","c":"A Vocação de São Mateus, 1599–1600. Caravaggio, CC0","u":"https://commons.wikimedia.org/wiki/File:Caravaggio_%E2%80%94_The_Calling_of_Saint_Matthew.jpg"},
  A06:{"p":"40% 50%","a":"O Juramento dos Horácios, 1784","c":"O Juramento dos Horácios, 1784. Jacques-Louis David, domínio público","u":"https://commons.wikimedia.org/wiki/File:Le_Serment_des_Horaces_-_Jacques-Louis_David_-_Mus%C3%A9e_du_Louvre_Peintures_INV_3692_%3B_MR_1432.jpg"},
  A07:{"p":"50% 45%","m":"50% 42%","a":"Viajante sobre o Mar de Névoa, c. 1818","c":"Viajante sobre o Mar de Névoa, c. 1818. Caspar David Friedrich, domínio público","u":"https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg"},
  A08:{"p":"55% 50%","a":"Impressão, Nascer do Sol, 1872","c":"Impressão, Nascer do Sol, 1872. Claude Monet, domínio público","u":"https://commons.wikimedia.org/wiki/File:Monet_-_Impression%2C_Sunrise.jpg"},
  A09:{"p":"50% 60%","m":"50% 68%","a":"O Grito, 1893","c":"O Grito, 1893. Edvard Munch, domínio público","u":"https://commons.wikimedia.org/wiki/File:Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg"},
  A10:{"p":"50% 25%","m":"50% 25%","a":"Formas Únicas de Continuidade no Espaço, 1913","c":"Formas Únicas de Continuidade no Espaço, 1913. Umberto Boccioni, domínio público","u":"https://commons.wikimedia.org/wiki/File:%27Unique_Forms_of_Continuity_in_Space%27%2C_1913_bronze_by_Umberto_Boccioni.jpg"},
  A11:{"p":"50% 50%","a":"Theatro Municipal de São Paulo","c":"Theatro Municipal de São Paulo. Wilfredo Rodríguez, CC0","u":"https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_8.jpg"},
  A12:{"p":"55% 60%","m":"50% 60%","a":"Igreja de São Francisco de Assis, Pampulha, Belo Horizonte","c":"Igreja de São Francisco de Assis, Pampulha, Belo Horizonte. Donatas Dabravolskas, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Igreja_S%C3%A3o_Francisco_de_Assis_-_Belo_Horizonte_-_20250409133904.jpg"},
  A13:{"p":"55% 50%","a":"Edifício da Bauhaus, Dessau, Alemanha","c":"Edifício da Bauhaus, Dessau, Alemanha. A.Savin, Licença Arte Livre","u":"https://commons.wikimedia.org/wiki/File:Dessau_Bauhaus-Geb%C3%A4ude_asv2024-06_img1.jpg"},
  A14:{"p":"40% 40%","a":"Museu de Arte Moderna do Rio de Janeiro","c":"Museu de Arte Moderna do Rio de Janeiro. Halley Pacheco de Oliveira, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:MAM_-_Museu_de_Arte_Moderna_do_Rio_de_Janeiro_02.jpg"},
  A15:{"p":"50% 35%","m":"50% 25%","a":"Cocar kayapó, século XX","c":"Cocar kayapó, século XX. Daderot, CC0","u":"https://commons.wikimedia.org/wiki/File:Headdress%2C_Kayapo_culture%2C_Para_or_Mata_Grosso%2C_20th_century%2C_feathers%2C_vegetal_fibers_-_Cinquantenaire_Museum_-_Brussels%2C_Belgium_-_DSC08977.jpg"},
  A16:{"p":"40% 50%","a":"Beco do Batman, São Paulo","c":"Beco do Batman, São Paulo. Diego Bravo, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Beco_do_Batman_-_Vila-Madalena%2C_S%C3%A3o_Paulo_-_SP_07.jpg"},
  B01:{"p":"45% 45%","a":"Primeira Missa no Brasil, 1861","c":"Primeira Missa no Brasil, 1861. Victor Meirelles, domínio público","u":"https://commons.wikimedia.org/wiki/File:Meirelles-primeiramissa2.jpg"},
  B02:{"p":"25% 60%","a":"Engenho de Pernambuco, século XVII","c":"Engenho de Pernambuco, século XVII. Frans Post, domínio público","u":"https://commons.wikimedia.org/wiki/File:Frans_Post_-_Engenho_de_Pernambuco.jpg"},
  B03:{"p":"50% 12%","m":"50% 12%","a":"Domingos Jorge Velho, 1903","c":"Domingos Jorge Velho, 1903. Benedito Calixto, domínio público","u":"https://commons.wikimedia.org/wiki/File:Jesus%2C_Benedito_Calixto_de_-_Domingos_Jorge_Velho_e_o_Loco-tenente_Ant%C3%B4nio_F._de_Abreu.jpg"},
  B04:{"p":"50% 60%","a":"Jogo de capoeira, 1835","c":"Jogo de capoeira, 1835. Johann Moritz Rugendas, domínio público","u":"https://commons.wikimedia.org/wiki/File:Rugendasroda.jpg"},
  B05:{"p":"60% 50%","a":"Santuário do Bom Jesus de Matosinhos, Congonhas (MG)","c":"Santuário do Bom Jesus de Matosinhos, Congonhas (MG). Halleypo, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Congonhas_santuario_matosinhos.jpg"},
  B06:{"p":"45% 50%","a":"Independência ou Morte, 1888","c":"Independência ou Morte, 1888. Pedro Américo, domínio público","u":"https://commons.wikimedia.org/wiki/File:Pedro_Am%C3%A9rico_-_Independ%C3%AAncia_ou_Morte_-_Google_Art_Project.jpg"},
  B07:{"p":"75% 50%","a":"Coroação de D. Pedro I, 1828","c":"Coroação de D. Pedro I, 1828. Jean-Baptiste Debret, domínio público","u":"https://commons.wikimedia.org/wiki/File:Coronation_of_Pedro_I_of_Brazil_%28by_Debret%29_%E2%80%93_1828.jpg"},
  B08:{"p":"50% 60%","a":"Batalha do Avaí, 1877","c":"Batalha do Avaí, 1877. Pedro Américo, domínio público","u":"https://commons.wikimedia.org/wiki/File:Americo-ava%C3%AD.jpg"},
  B09:{"p":"45% 60%","a":"Proclamação da República, 1893","c":"Proclamação da República, 1893. Benedito Calixto, domínio público","u":"https://commons.wikimedia.org/wiki/File:Proclama%C3%A7%C3%A3o_da_Rep%C3%BAblica_by_Benedito_Calixto_1893.jpg"},
  B10:{"p":"50% 50%","a":"Cafezal em Santo Antônio do Amparo (MG)","c":"Cafezal em Santo Antônio do Amparo (MG). Knase, CC BY 3.0 de","u":"https://commons.wikimedia.org/wiki/File:Fazenda_Da_Lagoa.jpg"},
  B11:{"p":"50% 50%","a":"Sobreviventes de Canudos, 1897","c":"Sobreviventes de Canudos, 1897. Flávio de Barros, domínio público","u":"https://commons.wikimedia.org/wiki/File:Canudos_rebels.jpg"},
  B12:{"p":"55% 25%","m":"50% 18%","a":"Cristo Redentor, inaugurado em 1931, Rio de Janeiro","c":"Cristo Redentor, inaugurado em 1931, Rio de Janeiro. Arne Müseler, CC BY-SA 3.0 de","u":"https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg"},
  B13:{"p":"42% 40%","m":"45% 35%","a":"A Juventude no Estado Novo, propaganda oficial com Getúlio Vargas","c":"A Juventude no Estado Novo, propaganda oficial com Getúlio Vargas. Autor desconhecido, domínio público","u":"https://commons.wikimedia.org/wiki/File:A_Juventude_no_Estado_Novo.jpg"},
  B14:{"p":"50% 60%","a":"Congresso Nacional, Brasília","c":"Congresso Nacional, Brasília. Marcelo Jorge Vieira, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:National_Congress_of_Brazil.jpg"},
  B15:{"p":"40% 60%","a":"Tanques em frente ao Congresso Nacional, 1964","c":"Tanques em frente ao Congresso Nacional, 1964. Agência Senado, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:200_anos_do_Senado_Federal_%2853454039803%29.jpg"},
  B16:{"p":"45% 60%","a":"Manifestação estudantil contra a ditadura militar","c":"Manifestação estudantil contra a ditadura militar. Correio da Manhã, Arquivo Nacional, domínio público","u":"https://commons.wikimedia.org/wiki/File:Manifesta%C3%A7%C3%A3o_estudantil_contra_a_Ditadura_Militar_595.tif"},
  B17:{"p":"50% 20%","m":"50% 20%","a":"Ato pelas Diretas Já no Plenário da Câmara","c":"Ato pelas Diretas Já no Plenário da Câmara. Senado Federal, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Diretas_J%C3%A1_%284987732126%29.jpg"},
  B18:{"p":"50% 70%","m":"50% 72%","a":"Esplanada dos Ministérios, Brasília","c":"Esplanada dos Ministérios, Brasília. Senado Federal, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Fotos_produzidas_pelo_Senado_%2836041796984%29_%28edited%29.jpg"},
  F01:{"p":"50% 50%","a":"Templo de Apolo, Delfos","c":"Templo de Apolo, Delfos. Skyring, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Delphi_Temple_of_Apollo.jpg"},
  F02:{"p":"45% 35%","m":"45% 35%","a":"Heráclito, c. 1630","c":"Heráclito, c. 1630. Johannes Moreelse, domínio público","u":"https://commons.wikimedia.org/wiki/File:Johannes_Moreelse_-_Heraclitus_-_Google_Art_Project.jpg"},
  F03:{"p":"58% 50%","a":"A Morte de Sócrates, 1787","c":"A Morte de Sócrates, 1787. Jacques-Louis David, domínio público","u":"https://commons.wikimedia.org/wiki/File:David_-_The_Death_of_Socrates.jpg"},
  F04:{"p":"60% 50%","a":"Alegoria da Caverna de Platão, 1604","c":"Alegoria da Caverna de Platão, 1604. Jan Saenredam, domínio público","u":"https://commons.wikimedia.org/wiki/File:Platon_Cave_Sanraedam_1604.jpg"},
  F05:{"p":"50% 30%","m":"50% 30%","a":"Busto de Platão, cópia romana","c":"Busto de Platão, cópia romana. Marie-Lan Nguyen, CC BY 2.5","u":"https://commons.wikimedia.org/wiki/File:Plato_Silanion_Musei_Capitolini_MC1377.jpg"},
  F06:{"p":"35% 30%","m":"40% 30%","a":"Aristóteles com um Busto de Homero, 1653","c":"Aristóteles com um Busto de Homero, 1653. Rembrandt, domínio público","u":"https://commons.wikimedia.org/wiki/File:Rembrandt_-_Aristotle_with_a_Bust_of_Homer_-_WGA19232.jpg"},
  F07:{"p":"50% 30%","m":"50% 32%","a":"Busto de Aristóteles, cópia romana","c":"Busto de Aristóteles, cópia romana. Foto de Jastrow, domínio público","u":"https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg"},
  F08:{"p":"45% 50%","a":"Diógenes, 1860","c":"Diógenes, 1860. Jean-Léon Gérôme, domínio público","u":"https://commons.wikimedia.org/wiki/File:Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Diogenes_-_Walters_37131.jpg"},
  F09:{"p":"50% 40%","m":"50% 40%","a":"Santo Agostinho em seu Estúdio, c. 1480","c":"Santo Agostinho em seu Estúdio, c. 1480. Sandro Botticelli, CC BY 3.0","u":"https://commons.wikimedia.org/wiki/File:Sandro_botticelli%2C_sant%27agostino_nello_studio%2C_1480_circa%2C_dall%27ex-coro_dei_frati_umiliati%2C_01.jpg"},
  F10:{"p":"50% 10%","m":"50% 8%","a":"São Tomás de Aquino, 1476","c":"São Tomás de Aquino, 1476. Carlo Crivelli, domínio público","u":"https://commons.wikimedia.org/wiki/File:St-thomas-aquinasFXD.jpg"},
  F11:{"p":"50% 45%","m":"50% 35%","a":"Homem Vitruviano, c. 1490","c":"Homem Vitruviano, c. 1490. Leonardo da Vinci, domínio público","u":"https://commons.wikimedia.org/wiki/File:Da_Vinci_Vitruve_Luc_Viatour.jpg"},
  F12:{"p":"50% 12%","m":"50% 10%","a":"Retrato de Nicolau Maquiavel","c":"Retrato de Nicolau Maquiavel. Santi di Tito, domínio público","u":"https://commons.wikimedia.org/wiki/File:Portrait_of_Niccol%C3%B2_Machiavelli_by_Santi_di_Tito.jpg"},
  F13:{"p":"50% 5%","m":"50% 5%","a":"Frontispício do Leviatã, 1651","c":"Frontispício do Leviatã, 1651. Abraham Bosse, domínio público","u":"https://commons.wikimedia.org/wiki/File:Leviathan_frontispiece_cropped_British_Museum.jpg"},
  F14:{"p":"50% 25%","m":"50% 28%","a":"Retrato de John Locke, 1697","c":"Retrato de John Locke, 1697. Godfrey Kneller, domínio público","u":"https://commons.wikimedia.org/wiki/File:Godfrey_Kneller_-_Portrait_of_John_Locke_%28Hermitage%29.jpg"},
  F15:{"p":"50% 20%","m":"50% 25%","a":"Retrato de Jean-Jacques Rousseau, 1753","c":"Retrato de Jean-Jacques Rousseau, 1753. Maurice Quentin de La Tour, domínio público","u":"https://commons.wikimedia.org/wiki/File:Maurice_Quentin_de_La_Tour_-_Portrait_of_Jean-Jacques_Rousseau_-_adjusted.jpg"},
  F16:{"p":"40% 25%","m":"40% 30%","a":"Retrato de René Descartes","c":"Retrato de René Descartes. A partir de Frans Hals, domínio público","u":"https://commons.wikimedia.org/wiki/File:Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg"},
  F17:{"p":"50% 12%","m":"50% 12%","a":"Retrato de David Hume, 1754","c":"Retrato de David Hume, 1754. Allan Ramsay, domínio público","u":"https://commons.wikimedia.org/wiki/File:David_Hume_Ramsay.jpg"},
  F18:{"p":"50% 50%","a":"Via Láctea sobre o observatório de Paranal, Chile","c":"Via Láctea sobre o observatório de Paranal, Chile. ESO / Y. Beletsky, CC BY 4.0","u":"https://commons.wikimedia.org/wiki/File:ESO-VLT-Laser-phot-33a-07.jpg"},
  F19:{"p":"55% 45%","m":"50% 40%","a":"Catedral de Königsberg, onde está o túmulo de Kant","c":"Catedral de Königsberg, onde está o túmulo de Kant. A.Savin, Licença Arte Livre","u":"https://commons.wikimedia.org/wiki/File:Kaliningrad_05-2017_img04_Kant_Island.jpg"},
  F20:{"p":"50% 50%","a":"Peças de xadrez","c":"Peças de xadrez. Alan Light, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:ChessSet.jpg"},
  F21:{"p":"45% 15%","m":"45% 14%","a":"Vênus de Milo, Museu do Louvre","c":"Vênus de Milo, Museu do Louvre. Foto da Wikimedia, CC0","u":"https://commons.wikimedia.org/wiki/File:V%C3%A9nus_de_Milo_-_Mus%C3%A9e_du_Louvre_AGER_LL_299_%3B_N_527_%3B_Ma_399.jpg"},
  F22:{"p":"55% 40%","m":"55% 30%","a":"A Liberdade Guiando o Povo, 1830","c":"A Liberdade Guiando o Povo, 1830. Eugène Delacroix, domínio público","u":"https://commons.wikimedia.org/wiki/File:La_Libert%C3%A9_guidant_le_peuple_-_Eug%C3%A8ne_Delacroix_-_Mus%C3%A9e_du_Louvre_Peintures_RF_129_-_apr%C3%A8s_restauration_2024.jpg"},
  F23:{"p":"50% 50%","a":"Sils Maria, Suíça, onde Nietzsche passava os verões","c":"Sils Maria, Suíça, onde Nietzsche passava os verões. Capricorn4049, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Sils-Segl_Maria_and_Sils-Segl_Baselgia.jpg"},
  F24:{"p":"55% 60%","a":"Café de Flore, Paris, frequentado por Sartre e Beauvoir","c":"Café de Flore, Paris, frequentado por Sartre e Beauvoir. Celette, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Caf%C3%A9_de_Flore%2C_172_boulevard_Saint-Germain%2C_Paris_6e.jpg"},
  F25:{"p":"50% 50%","a":"Instituto de Pesquisa Social, Frankfurt","c":"Instituto de Pesquisa Social, Frankfurt. Frank C. Müller, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Institut_fuer_Sozialforschung_%28fcm%29.jpg"},
  F26:{"p":"45% 50%","a":"Tribuna dos oradores na Pnyx, Atenas","c":"Tribuna dos oradores na Pnyx, Atenas. Tomisti, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Pnyx_Bema_2.jpg"},
  F27:{"p":"60% 50%","a":"Presídio Modelo, Cuba, construído como panóptico","c":"Presídio Modelo, Cuba, construído como panóptico. Friman, domínio público","u":"https://commons.wikimedia.org/wiki/File:Presidio_Modelo.JPG"},
  F28:{"p":"40% 40%","a":"Balança de pratos, c. 1850","c":"Balança de pratos, c. 1850. Jean Poussin, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Balance_%C3%A0_tabac_1850.JPG"},
  F29:{"p":"55% 40%","m":"50% 30%","a":"DNA DL90, escultura de Abigail Fallis, Londres","c":"DNA DL90, escultura de Abigail Fallis, Londres. The wub, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:DNA_DL90_%28London%29_-_Abigail_Fallis_-_2023-08-20.jpg"},
  F30:{"p":"50% 60%","a":"Biblioteca do Trinity College, Dublin","c":"Biblioteca do Trinity College, Dublin. Diliff, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Long_Room_Interior%2C_Trinity_College_Dublin%2C_Ireland_-_Diliff.jpg"},
  F31:{"p":"50% 50%","a":"Times Square, Nova York","c":"Times Square, Nova York. Terabass, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:New_york_times_square-terabass.jpg"},
  F32:{"p":"50% 40%","m":"50% 60%","a":"Máscara da rainha-mãe Idia, Reino do Benin, século XVI","c":"Máscara da rainha-mãe Idia, Reino do Benin, século XVI. Povo edo, The Met, CC0","u":"https://commons.wikimedia.org/wiki/File:Queen_Mother_Pendant_Mask-_Iyoba_MET_DT1676.jpg"},
  G01:{"p":"50% 40%","a":"Pedra de Roseta, Museu Britânico","c":"Pedra de Roseta, Museu Britânico. Hans Hillewaert, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG"},
  G02:{"p":"22% 50%","a":"Esfinge e pirâmide de Gizé, Egito","c":"Esfinge e pirâmide de Gizé, Egito. Hesham Ebaid, CC0","u":"https://commons.wikimedia.org/wiki/File:Sphinx_with_the_third_pyramid.jpg"},
  G03:{"p":"60% 50%","a":"Erecteion, Acrópole de Atenas","c":"Erecteion, Acrópole de Atenas. Jebulon, CC0","u":"https://commons.wikimedia.org/wiki/File:Erechtheum_Acropolis_Athens.jpg"},
  G04:{"p":"45% 50%","a":"Coliseu, Roma","c":"Coliseu, Roma. FeaturedPics, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"},
  G05:{"p":"50% 60%","a":"Santa Sofia, Istambul","c":"Santa Sofia, Istambul. Adli Wahid, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Hagia_Sophia_%28228968325%29.jpeg"},
  G06:{"p":"50% 60%","a":"O Triunfo da Morte","c":"O Triunfo da Morte. Pieter Bruegel, o Velho, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Triumph_of_Death_Brueghel.jpg"},
  G07:{"p":"50% 30%","m":"50% 22%","a":"Os Embaixadores, 1533","c":"Os Embaixadores, 1533. Hans Holbein, o Jovem, domínio público","u":"https://commons.wikimedia.org/wiki/File:Hans_Holbein_the_Younger_-_The_Ambassadors_-_Google_Art_Project.jpg"},
  G08:{"p":"50% 50%","a":"Grande Mesquita de Djenné, Mali","c":"Grande Mesquita de Djenné, Mali. Ruud Zwart, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Djenne_great_mud_mosque.jpg"},
  G09:{"p":"35% 50%","a":"Naus portuguesas junto a uma costa rochosa, século XVI","c":"Naus portuguesas junto a uma costa rochosa, século XVI. Autor desconhecido, domínio público","u":"https://commons.wikimedia.org/wiki/File:Portuguese_Carracks_off_a_Rocky_Coast.jpg"},
  G10:{"p":"40% 50%","a":"Washington Cruzando o Delaware, 1851","c":"Washington Cruzando o Delaware, 1851. Emanuel Leutze, domínio público","u":"https://commons.wikimedia.org/wiki/File:Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg"},
  G11:{"p":"42% 50%","m":"50% 30%","a":"Execução na guilhotina, praça de Grève, Paris. Gravura de época","c":"Execução na guilhotina, praça de Grève, Paris. Gravura de época. Anônimo, Paris Musées, CC0","u":"https://commons.wikimedia.org/wiki/File:Execution_%C3%A0_la_guillotine_de_9_%C3%A9migr%C3%A9s%2C_place_de_Gr%C3%A8ve%2C_actuelle_place_de_l%27h%C3%B4tel-de-Ville%2C_4%C3%A8me_arrondissement._Estampe%2C_G.28622.jpg"},
  G12:{"p":"60% 50%","a":"Coalbrookdale à Noite, 1801","c":"Coalbrookdale à Noite, 1801. Philip James de Loutherbourg, domínio público","u":"https://commons.wikimedia.org/wiki/File:Philipp_Jakob_Loutherbourg_d._J._002.jpg"},
  G13:{"p":"50% 25%","m":"50% 22%","a":"Bonaparte Atravessando os Alpes","c":"Bonaparte Atravessando os Alpes. Jacques-Louis David, domínio público","u":"https://commons.wikimedia.org/wiki/File:Jacques_Louis_David_-_Bonaparte_franchissant_le_Grand_Saint-Bernard%2C_20_mai_1800_-_Google_Art_Project.jpg"},
  G14:{"p":"50% 50%","a":"Trincheira na Batalha do Somme, 1916","c":"Trincheira na Batalha do Somme, 1916. John Warwick Brooke, domínio público","u":"https://commons.wikimedia.org/wiki/File:Cheshire_Regiment_trench_Somme_1916.jpg"},
  G15:{"p":"45% 0%","m":"45% 0%","a":"O Bolchevique, 1920","c":"O Bolchevique, 1920. Boris Kustodiev, domínio público","u":"https://commons.wikimedia.org/wiki/File:Bolshevik_-_Kustodiev.jpg"},
  G16:{"p":"50% 60%","a":"Multidão em Wall Street após a quebra da Bolsa, 1929","c":"Multidão em Wall Street após a quebra da Bolsa, 1929. Governo dos EUA, domínio público","u":"https://commons.wikimedia.org/wiki/File:Crowd_outside_nyse.jpg"},
  G17:{"p":"50% 40%","a":"Desembarque na Normandia, 6 de junho de 1944","c":"Desembarque na Normandia, 6 de junho de 1944. Robert F. Sargent, domínio público","u":"https://commons.wikimedia.org/wiki/File:Into_the_Jaws_of_Death_23-0455M_edit.jpg"},
  G18:{"p":"50% 50%","a":"Muro de Berlim e Portão de Brandemburgo, 1989","c":"Muro de Berlim e Portão de Brandemburgo, 1989. Reprodução de Lear 21, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:West_and_East_Germans_at_the_Brandenburg_Gate_in_1989.jpg"},
  G19:{"p":"60% 4%","m":"60% 4%","a":"Adelita, combatente da Revolução Mexicana. Museu Nacional da Revolução","c":"Adelita, combatente da Revolução Mexicana. Museu Nacional da Revolução. ProtoplasmaKid, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Museo_Nacional_de_la_Revoluci%C3%B3n_-_Adelita.jpg"},
  GE01:{"p":"35% 50%","a":"Planisfério de Cantino, 1502","c":"Planisfério de Cantino, 1502. Cartógrafo português anônimo, domínio público","u":"https://commons.wikimedia.org/wiki/File:Cantino_planisphere_%281502%29.jpg"},
  GE02:{"p":"50% 70%","m":"50% 78%","a":"Erupção do vulcão Stromboli, Itália","c":"Erupção do vulcão Stromboli, Itália. Wolfgang Beyer, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Stromboli_Eruption.jpg"},
  GE03:{"p":"35% 50%","a":"Grand Canyon, Estados Unidos","c":"Grand Canyon, Estados Unidos. Lennart Sikkema, CC BY 3.0","u":"https://commons.wikimedia.org/wiki/File:Canyon_River_Tree_%28165872763%29.jpeg"},
  GE04:{"p":"30% 50%","a":"Tempestade elétrica no litoral da França","c":"Tempestade elétrica no litoral da França. Maxime Raynal, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg"},
  GE05:{"p":"45% 50%","a":"Vista aérea das Cataratas do Iguaçu","c":"Vista aérea das Cataratas do Iguaçu. Dongmin03, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Iguazu_Falls_aerial_view_December_25_2026.jpg"},
  GE06:{"p":"50% 50%","a":"Floresta Amazônica perto de Manaus","c":"Floresta Amazônica perto de Manaus. Neil Palmer / CIAT, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Amazon17_%285641020319%29.jpg"},
  GE07:{"p":"45% 60%","a":"Cruzamento de Shibuya, Tóquio","c":"Cruzamento de Shibuya, Tóquio. David Kernan, CC BY 4.0","u":"https://commons.wikimedia.org/wiki/File:Shibuya_Crossing%2C_Aerial.jpg"},
  GE08:{"p":"50% 50%","a":"Vista aérea da Avenida Paulista, São Paulo","c":"Vista aérea da Avenida Paulista, São Paulo. ProtoplasmaKid, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Avenida_Paulista_de_S%C3%A3o_Paulo_02.jpg"},
  GE09:{"p":"60% 55%","a":"Colheita mecanizada de milho","c":"Colheita mecanizada de milho. Wikideas1, CC0","u":"https://commons.wikimedia.org/wiki/File:Corn_combine_harvest_with_grain_cart-4.jpg"},
  GE10:{"p":"30% 50%","a":"Interior de uma siderúrgica","c":"Interior de uma siderúrgica. Payton Chung, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:SteelMill_interior.jpg"},
  GE11:{"p":"45% 50%","a":"Usina Hidrelétrica de Itaipu","c":"Usina Hidrelétrica de Itaipu. Jonas de Carvalho, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Itaipu_geral.jpg"},
  GE12:{"p":"45% 50%","a":"Navio porta-contêineres em operação no porto","c":"Navio porta-contêineres em operação no porto. kees torn, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:MAERSK_MC_KINNEY_M%C3%96LLER_%26_MARSEILLE_MAERSK_%2848694054418%29.jpg"},
  GE13:{"p":"45% 50%","a":"Edifício da Assembleia Geral da ONU, Nova York","c":"Edifício da Assembleia Geral da ONU, Nova York. Superbass, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:United_Nations_General_Assembly_Building.jpg"},
  GE14:{"p":"62% 50%","a":"Edifício Berlaymont, sede da Comissão Europeia, Bruxelas","c":"Edifício Berlaymont, sede da Comissão Europeia, Bruxelas. EmDee, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Belgique_-_Bruxelles_-_Schuman_-_Berlaymont_-_01.jpg"},
  GE15:{"p":"50% 60%","m":"50% 65%","a":"Lençóis Maranhenses (MA)","c":"Lençóis Maranhenses (MA). Julius Dadalti, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Len%C3%A7%C3%B3is_Maranhenses_2018.jpg"},
  GE16:{"p":"50% 40%","a":"Parque eólico na Califórnia","c":"Parque eólico na Califórnia. Erik Wilde, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Wind_turbines_in_southern_California_2016.jpg"},
  R01:{"p":"50% 50%","a":"Máquina de escrever","c":"Máquina de escrever. GodeNehler, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:MEK_II-371.jpg"},
  R02:{"p":"50% 12%","m":"50% 22%","a":"Os Lusíadas, primeira edição, 1572","c":"Os Lusíadas, primeira edição, 1572. Luís de Camões, domínio público","u":"https://commons.wikimedia.org/wiki/File:Os_Lus%C3%ADadas.jpg"},
  R03:{"p":"55% 50%","m":"60% 50%","a":"Biblioteca Mazarine, Paris","c":"Biblioteca Mazarine, Paris. Moonik, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Interior_of_Biblioth%C3%A8que_Mazarine_003.JPG"},
  R04:{"p":"50% 60%","a":"Tabuleiro de xadrez","c":"Tabuleiro de xadrez. Aaaatu, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Chess_pieces_close_up.jpg"},
  R05:{"p":"50% 50%","a":"Tear de madeira, Lesbos, Grécia","c":"Tear de madeira, Lesbos, Grécia. G-Lignum, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Loom_2%2C_Lesbos_%28Skala_Sykamias%29.jpg"},
  R06:{"p":"50% 50%","a":"Aperto de mãos","c":"Aperto de mãos. Rufino, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Hermandad_-_friendship.jpg"},
  R07:{"p":"40% 50%","a":"Laboratório de informática","c":"Laboratório de informática. Vkmandhar, domínio público","u":"https://commons.wikimedia.org/wiki/File:Computer_Lab_at_GGI_3.JPG"},
  R08:{"p":"50% 50%","a":"Desmatamento na Amazônia, 2016","c":"Desmatamento na Amazônia, 2016. Ibama, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Opera%C3%A7%C3%A3o_Hymenaea%2C_Julho-2016_%2829399454651%29.jpg"},
  R09:{"p":"45% 50%","a":"Leitura em braille","c":"Leitura em braille. Stefan Malmesjö, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Reading_Braille.jpg"},
  R10:{"p":"50% 40%","a":"Castelo da Fiocruz, Rio de Janeiro","c":"Castelo da Fiocruz, Rio de Janeiro. Econt, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Castelo_fiocruz_panoramico_%28cropped%29.jpg"},
  R11:{"p":"50% 50%","a":"Ocupação Prestes Maia, São Paulo","c":"Ocupação Prestes Maia, São Paulo. Wilfredo Rodríguez, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Carica_15%2C_S%C3%A3o_Paulo_Downtown%2C_Brazil.jpg"},
  R12:{"p":"50% 50%","a":"Caneta-tinteiro","c":"Caneta-tinteiro. Petar Milošević, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Fountain_pen_writing_%28literacy%29.jpg"},
  S01:{"p":"50% 50%","a":"Planetário mecânico","c":"Planetário mecânico. Kaptain Kobold, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Orrery_small.jpg"},
  S02:{"p":"60% 50%","a":"Templo Positivista de Porto Alegre","c":"Templo Positivista de Porto Alegre. Eugenio Hansen, OFS, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Templo_Positivista_em_Porto_Alegre.JPG"},
  S03:{"p":"60% 50%","a":"Favo de mel","c":"Favo de mel. Merdal, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Honey_comb.jpg"},
  S04:{"p":"50% 50%","m":"50% 45%","a":"O Cambista e sua Mulher, 1514","c":"O Cambista e sua Mulher, 1514. Quinten Massijs, domínio público","u":"https://commons.wikimedia.org/wiki/File:Massysm_Quentin_%E2%80%94_The_Moneylender_and_his_Wife_%E2%80%94_1514.jpg"},
  S05:{"p":"55% 50%","a":"A Laminação de Ferro, 1875","c":"A Laminação de Ferro, 1875. Adolph von Menzel, domínio público","u":"https://commons.wikimedia.org/wiki/File:Adolph_Menzel_-_Eisenwalzwerk_-_Google_Art_Project.jpg"},
  S06:{"p":"45% 60%","a":"Sala de aula, 2007","c":"Sala de aula, 2007. Liz, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Elementary_classroom_in_Alaska.jpg"},
  S07:{"p":"35% 40%","a":"Tabuladora de Hollerith, usada em censos","c":"Tabuladora de Hollerith, usada em censos. Adam Schuster, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:HollerithMachine.CHM.jpg"},
  S08:{"p":"45% 60%","a":"Cerimônia do Kuarup, Parque Indígena do Xingu","c":"Cerimônia do Kuarup, Parque Indígena do Xingu. Noel Villas Bôas, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Kuarup_ceremony_in_Xingu_Indigenous_Park.jpg"},
  S09:{"p":"45% 50%","a":"Punks em Camden, Londres","c":"Punks em Camden, Londres. Ester Inbar, domínio público","u":"https://commons.wikimedia.org/wiki/File:PunkLondon01_ST_02.jpg"},
  S10:{"p":"60% 50%","a":"Sala de cinema","c":"Sala de cinema. Mojmir Churavy, CC0","u":"https://commons.wikimedia.org/wiki/File:Kino_Atlas_Interier_J.jpg"},
  S11:{"p":"50% 50%","a":"Galeria Vittorio Emanuele II, centro de lojas de luxo em Milão","c":"Galeria Vittorio Emanuele II, centro de lojas de luxo em Milão. Marco Pagani, CC BY 3.0","u":"https://commons.wikimedia.org/wiki/File:Galleria_Milano_%28179532365%29.jpeg"},
  S12:{"p":"30% 50%","a":"Centro de dados","c":"Centro de dados. Carl Lender, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_%2822370909788%29.jpg"},
  S13:{"p":"45% 50%","a":"Linha de montagem da Ford, 1913","c":"Linha de montagem da Ford, 1913. Autor desconhecido, domínio público","u":"https://commons.wikimedia.org/wiki/File:Ford_assembly_line_-_1913.jpg"},
  S14:{"p":"50% 50%","a":"Entregador de bicicleta, Londres","c":"Entregador de bicicleta, Londres. ProfDEH, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Bicycle_courier_on_Oxford_Street%2C_London.jpg"},
  S15:{"p":"50% 60%","a":"Favela de Paraisópolis, São Paulo","c":"Favela de Paraisópolis, São Paulo. Roberto Rocco, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Favela_Paraisopolis_Sao_Paulo_2014_A.jpg"},
  S16:{"p":"50% 70%","a":"Aterro de lixo","c":"Aterro de lixo. Michelle Arseneault, CC BY-SA 3.0","u":"https://commons.wikimedia.org/wiki/File:Landfill.jpg"},
  S17:{"p":"50% 42%","m":"50% 40%","a":"O Último Olhar para a Inglaterra, 1855: emigrantes partindo","c":"O Último Olhar para a Inglaterra, 1855: emigrantes partindo. Ford Madox Brown, domínio público","u":"https://commons.wikimedia.org/wiki/File:Ford_Madox_Brown_-_The_Last_of_England_-_Google_Art_Project.jpg"},
  S18:{"p":"50% 50%","a":"Vista aérea da Rocinha, Rio de Janeiro","c":"Vista aérea da Rocinha, Rio de Janeiro. Diego Baravelli, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Rocinha_1_by_Diego_Baravelli.jpg"},
  S19:{"p":"12% 50%","m":"30% 55%","a":"Marcha do MST pela reforma agrária, Brasília, 2007","c":"Marcha do MST pela reforma agrária, Brasília, 2007. Wilson Dias / Agência Brasil, CC BY 3.0 br","u":"https://commons.wikimedia.org/wiki/File:MST_06142007.jpg"},
  S20:{"p":"80% 50%","a":"Palácio de Westminster, Londres","c":"Palácio de Westminster, Londres. ThatsTheBoss, CC0","u":"https://commons.wikimedia.org/wiki/File:Palace_of_Westminster_as_seen_from_Westminster_Bridge.jpg"},
  S21:{"p":"75% 60%","a":"Urna eletrônica, eleições de 2014","c":"Urna eletrônica, eleições de 2014. Senado Federal, CC BY 2.0","u":"https://commons.wikimedia.org/wiki/File:Elei%C3%A7%C3%B5es_%2815263106629%29_%28cropped%29.jpg"},
  S22:{"p":"50% 15%","m":"50% 8%","a":"Declaração dos Direitos do Homem e do Cidadão, 1789","c":"Declaração dos Direitos do Homem e do Cidadão, 1789. Jean-Jacques-François Le Barbier, CC0","u":"https://commons.wikimedia.org/wiki/File:Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg"},
  S23:{"p":"50% 50%","a":"Urnas de votação transparentes","c":"Urnas de votação transparentes. Tohaomg, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:%D0%92%D0%B8%D0%B1%D0%BE%D1%80%D1%87%D1%96_%D1%83%D1%80%D0%BD%D0%B8_%D0%B2_%D0%A3%D0%BA%D1%80%D0%B0%D1%97%D0%BD%D1%96.jpg"},
  S24:{"p":"40% 50%","a":"Programa da marcha pelo voto feminino, Washington, 1913","c":"Programa da marcha pelo voto feminino, Washington, 1913. Benjamin Moran Dale, domínio público","u":"https://commons.wikimedia.org/wiki/File:Official_Program_Woman_Suffrage_Procession_-_March_3%2C_1913.jpg"},
  S25:{"p":"70% 30%","m":"60% 20%","a":"Mapa de Pernambuco com representação de Palmares, 1647","c":"Mapa de Pernambuco com representação de Palmares, 1647. Frans Post, domínio público","u":"https://commons.wikimedia.org/wiki/File:Mapa_da_Capitania_de_Pernambuco%2C_com_representa%C3%A7%C3%A3o_do_Quilombo_dos_Palmares_%281647%29.jpg"},
  S26:{"p":"40% 40%","a":"Acampamento Terra Livre, Brasília, 2019","c":"Acampamento Terra Livre, Brasília, 2019. Mídia Índia, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Acampamento_Terra_Livre_2019.jpg"},
  S27:{"p":"45% 50%","a":"Marcha das Mulheres, Washington, 2017","c":"Marcha das Mulheres, Washington, 2017. Mobilus In Mobili, CC BY-SA 2.0","u":"https://commons.wikimedia.org/wiki/File:Women%27s_March_on_Washington_%2832593123745%29.jpg"},
  S28:{"p":"50% 50%","a":"Penitenciária Eastern State, Filadélfia","c":"Penitenciária Eastern State, Filadélfia. 42Pies, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Eastern_State_two-story_cellblock_1.jpg"},
  S29:{"p":"60% 60%","a":"Casa-grande do Engenho Limoeiro Velho (PE)","c":"Casa-grande do Engenho Limoeiro Velho (PE). Turismo Escada, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Casa_Grande_do_Engenho_Limoeiro_Velho.jpg"},
  S30:{"p":"45% 60%","a":"O Jantar, 1839","c":"O Jantar, 1839. Jean-Baptiste Debret, domínio público","u":"https://commons.wikimedia.org/wiki/File:A_Brazilian_family_in_Rio_de_Janeiro_by_Jean-Baptiste_Debret_1839.jpg"},
  S31:{"p":"50% 25%","m":"50% 28%","a":"A Redenção de Cam, 1895","c":"A Redenção de Cam, 1895. Modesto Brocos Gómez, domínio público","u":"https://commons.wikimedia.org/wiki/File:Reden%C3%A7%C3%A3o.jpg"},
  S32:{"p":"35% 50%","a":"Sede da ONU, Nova York","c":"Sede da ONU, Nova York. Kidfly182, CC BY-SA 4.0","u":"https://commons.wikimedia.org/wiki/File:Midtown_Manhattan_Skyline_004_%28cropped%29.jpg"}
 };
 /* INFOGRÁFICOS. Para incluir um novo, em qualquer disciplina:
    1. salve a imagem (1600x900, .jpg) em assets/infograficos/;
    2. acrescente uma linha aqui: nome do arquivo sem .jpg, título e, em "aulas", o código da aula e o número do tópico que ele explica.
    Exemplo: {arquivo:"GE01",titulo:"Cartografia",aulas:{GE01:2}}
    Meta: um infográfico para cada aula. Enquanto a aula não tem o seu, vale o coletivo;
    quando ganhar um só dela, ele substitui o coletivo automaticamente. */
 const INFOGRAFICOS=[
  {arquivo:"hg_m01",titulo:"Antiguidade e Idade Média",aulas:{G03:3,G04:2,G05:2}},
  {arquivo:"hg_m02",titulo:"Idade Moderna e Revoluções",aulas:{G07:1,G09:1,G10:2,G11:2}},
  {arquivo:"hg_m03",titulo:"Primeira Guerra Mundial",aulas:{G14:5}},
  {arquivo:"hg_m04",titulo:"Do Entre-Guerras à Globalização",aulas:{G16:1,G17:1,G18:1}},
  {arquivo:"hb_m01",titulo:"Povos Originários e Brasil Colônia",aulas:{B01:1,B02:3,B03:1,B04:5}},
  {arquivo:"hb_m02",titulo:"Do Ouro ao Império do Brasil",aulas:{B05:1,B06:5,B07:1,B08:2,B09:3}},
  {arquivo:"hb_m03",titulo:"Primeira República e Era Vargas",aulas:{B10:3,B11:1,B12:4,B13:1}},
  {arquivo:"hb_m04",titulo:"Democracia, Ditadura e Nova República",aulas:{B14:3,B15:2,B16:4,B17:5,B18:2}},
  {arquivo:"filo_m01",titulo:"Filosofia Antiga",aulas:{F01:3,F03:3,F04:1,F05:4,F06:1,F07:2}},
  {arquivo:"filo_m02",titulo:"Moderna e Contratualismo",aulas:{F13:5,F14:3,F15:3,F16:3}},
  {arquivo:"filo_m03",titulo:"Filosofia do Século XIX",aulas:{F18:2,F19:4,F22:2,F23:1}},
  {arquivo:"filo_m04",titulo:"Filosofia Contemporânea",aulas:{F25:4,F26:2,F27:2,F29:3}},
  {arquivo:"soc_m01",titulo:"Os Clássicos da Sociologia",aulas:{S03:2,S04:1,S05:3}},
  {arquivo:"soc_m02",titulo:"Cultura, Mídia e Trabalho",aulas:{S08:2,S10:1,S13:5,S14:2}},
  {arquivo:"soc_m03",titulo:"Estado, Democracia e Espaço Urbano",aulas:{S17:4,S18:3,S20:3,S21:3,S22:2,S23:4,S24:2}},
  {arquivo:"soc_m04",titulo:"Desigualdades e Brasil",aulas:{S25:3,S26:1,S27:2,S29:2,S30:2,S31:2}},
  {arquivo:"arte_m01",titulo:"Da Pré-História ao Renascimento",aulas:{A02:2,A03:4,A04:3}},
  {arquivo:"arte_m02",titulo:"Barroco ao Impressionismo",aulas:{A05:5,A06:1,A07:1,A08:3}},
  {arquivo:"arte_m03",titulo:"Vanguardas e Modernismo",aulas:{A09:4,A10:1,A11:4,A12:1}},
  {arquivo:"arte_m04",titulo:"Arte Contemporânea e Plural",aulas:{A15:2,A16:1}},
  /* infográficos próprios de cada aula */
  {arquivo:"A01",titulo:"Da caverna aos impérios: Egito × Mesopotâmia",aulas:{A01:5}},
  {arquivo:"A13",titulo:"Arte moderna: mural e design",aulas:{A13:3}},
  {arquivo:"A14",titulo:"Da geometria ao corpo: o neoconcretismo",aulas:{A14:3}},
  {arquivo:"F02",titulo:"Pré-Socráticos: Arché e Physis",aulas:{F02:1}},
  {arquivo:"F08",titulo:"Filosofia Helenística: a Arte de Viver",aulas:{F08:2}},
  {arquivo:"F09",titulo:"Santo Agostinho: Fé e Razão",aulas:{F09:5}},
  {arquivo:"F10",titulo:"Escolástica: Tomás de Aquino e Ockham",aulas:{F10:1}},
  {arquivo:"F11",titulo:"Renascimento: o Homem no Centro",aulas:{F11:1}},
  {arquivo:"F12",titulo:"Maquiavel: Realismo Político",aulas:{F12:1}},
  {arquivo:"F17",titulo:"David Hume: Hábito e Causalidade",aulas:{F17:4}},
  {arquivo:"F20",titulo:"Lógica: Validade e Verdade",aulas:{F20:3}},
  {arquivo:"F21",titulo:"Estética: o Belo, o Gosto e a Arte",aulas:{F21:3}},
  {arquivo:"F24",titulo:"Fenomenologia e Existencialismo",aulas:{F24:3}},
  {arquivo:"F28",titulo:"Justiça: de Bentham a Nancy Fraser",aulas:{F28:2}},
  {arquivo:"F30",titulo:"Ciência: Método, Paradigma e Epistemicídio",aulas:{F30:2}},
  {arquivo:"F31",titulo:"Sociedade do Cansaço: o Sujeito de Hoje",aulas:{F31:4}},
  {arquivo:"F32",titulo:"Decolonialidade: Fanon, Mbembe e Djamila",aulas:{F32:5}},
  {arquivo:"G01",titulo:"Historiografia: como se escreve a História",aulas:{G01:2}},
  {arquivo:"G02",titulo:"Crescente Fértil: rios, Estado e deuses",aulas:{G02:1}},
  {arquivo:"G06",titulo:"Estados Nacionais: o rei centraliza o poder",aulas:{G06:4}},
  {arquivo:"G08",titulo:"África: reinos, impérios e saberes",aulas:{G08:3}},
  {arquivo:"G12",titulo:"Revolução Industrial: máquina, fábrica e capital",aulas:{G12:3}},
  {arquivo:"G13",titulo:"Século XIX: revolução e restauração",aulas:{G13:1}},
  {arquivo:"G15",titulo:"Revolução Russa: do czar aos sovietes",aulas:{G15:3}},
  {arquivo:"G19",titulo:"América Latina: revoluções e populismos",aulas:{G19:2}},
  {arquivo:"S01",titulo:"Imaginação Sociológica: Senso Comum × Ciência",aulas:{S01:1}},
  {arquivo:"S02",titulo:"Augusto Comte: a Lei dos Três Estados",aulas:{S02:3}},
  {arquivo:"S06",titulo:"Socialização e Instituições Sociais",aulas:{S06:2}},
  {arquivo:"S07",titulo:"Pesquisa Social: do Problema aos Dados",aulas:{S07:2}},
  {arquivo:"S09",titulo:"Stuart Hall: o Sujeito Descentrado",aulas:{S09:1}},
  {arquivo:"S11",titulo:"Consumo e Distinção Social",aulas:{S11:1}},
  {arquivo:"S12",titulo:"Sociedade em rede: poder e algoritmos",aulas:{S12:5}},
  {arquivo:"S15",titulo:"Desigualdade: classes e capitais",aulas:{S15:2}},
  {arquivo:"S16",titulo:"Globalização: fábula e perversidade",aulas:{S16:2}},
  {arquivo:"S19",titulo:"Questão agrária: terra e poder",aulas:{S19:1}},
  {arquivo:"S28",titulo:"Violência e punição: quem é rotulado?",aulas:{S28:2}},
  {arquivo:"S32",titulo:"Minorias: poder, não número",aulas:{S32:1}}
 ];
 /* MAPAS. Ficam em assets/mapas/ (1600x900, .jpg) e aparecem no tópico indicado, além do infográfico da aula. */
 const MAPAS=[
  {arquivo:"mapa_B03",titulo:"Tordesilhas e Madri: a expansão para o oeste",aulas:{B03:5}},
  {arquivo:"mapa_B08",titulo:"Guerra do Paraguai (1864–1870)",aulas:{B08:4}},
  {arquivo:"mapa_G02",titulo:"Antiguidade Oriental: rios, reinos e impérios",aulas:{G02:1}},
  {arquivo:"mapa_G03",titulo:"Grécia Antiga: pólis e colonização",aulas:{G03:2}},
  {arquivo:"mapa_G08",titulo:"África: reinos e impérios",aulas:{G08:3}},
  {arquivo:"mapa_G09",titulo:"Grandes Navegações: rotas e Tordesilhas",aulas:{G09:2}},
  {arquivo:"mapa_G13",titulo:"Independências na América Espanhola",aulas:{G13:6}},
  {arquivo:"mapa_G14",titulo:"Partilha da África: o mapa de 1914",aulas:{G14:3}},
  {arquivo:"mapa_G18",titulo:"Europa na Guerra Fria: blocos e Cortina de Ferro",aulas:{G18:2}}
 ];
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const link=(t,h,c)=>{const a=el('a',c,t);a.href=h;return a};
 const [nome,pasta,foto,pos,faixa,partes]=D[code.replace(/\d+/,'')],parte=partes.find(p=>p[2].split(' ').includes(code))||partes[0];
 const hero=main.querySelector('.hero'),rail=document.getElementById('rail54');
 if(!hero||!rail)return;
 document.body.classList.add('v63');

 /* abertura com a foto da disciplina */
 const img=el('img','foto63');img.src=base+'assets/img/capas/'+foto+'.jpg';img.alt='';img.style.setProperty('--pc',pos);img.style.setProperty('--pm',faixa);
 const quadro=el('figure','quadro63'),im1=IMAGENS[code];quadro.append(img);
 if(im1){img.src=base+'assets/img/aulas/'+code+'.jpg';img.alt=im1.a;img.style.setProperty('--pc',im1.p);img.style.setProperty('--pm',im1.m||im1.p);
  const cr=link(im1.c,im1.u);cr.target='_blank';cr.rel='noopener';const fc=el('figcaption');fc.append(cr);quadro.append(fc);
  img.onerror=()=>{img.onerror=null;fc.remove();img.src=base+'assets/img/capas/'+foto+'.jpg';img.alt='';img.style.setProperty('--pc',pos);img.style.setProperty('--pm',faixa)}}
 const texto=hero.firstElementChild,h1=texto.querySelector('h1'),cam=el('nav','caminho63');cam.setAttribute('aria-label','Caminho');
 cam.append(link('Início',base+'index.html'),link(nome,base+pasta+'index.html'),link(parte[0],base+pasta+'index.html#'+parte[1]));
 const cheio=h1.textContent.trim().replace(/(\d)–(\d)/g,'$1\u2060–\u2060$2'),corte=cheio.indexOf(': ');
 if(corte>3&&cheio.length>34){h1.textContent=cheio.slice(0,corte);const s=el('span','sub63',cheio.slice(corte+2));h1.append(el('span','so63',': '),s)}
 texto.prepend(cam);hero.prepend(quadro);
 const save=document.getElementById('save55');if(save)texto.append(save);
 const pills=[...texto.querySelectorAll('.pill')].map(p=>p.textContent.trim()).filter(t=>/BNCC/.test(t)).map(t=>t.replace(/^BNCC:?\s*/,''));
 texto.querySelector('.pill-row')?.remove();

 /* blocos por título */
 const questoes=main.querySelector('.score-bar').closest('section');
 const velhas=[...main.querySelectorAll('section.section-card')].filter(s=>s!==questoes);
 const grupos=[];let g=null;
 for(const s of velhas){for(const n of [...s.childNodes]){
  if(n.nodeType===1&&n.classList.contains('toc-box')){n.remove();continue}
  if(n.nodeType===1&&n.tagName==='H2'){g=el('section','bloco63');grupos.push(g)}
  if(!g){if(n.nodeType===1){g=el('section','bloco63');grupos.push(g)}else continue}
  g.append(n)
 }s.remove()}
 const corpo=el('div','corpo63'),lado=el('aside','lado63'),folha=el('div','folha63');
 const paineis={teoria:el('div','aba63'),questoes:el('div','aba63'),glossario:el('div','aba63')};
 for(const b of grupos)(b.querySelector('.glossary-grid,.refs-box')?paineis.glossario:paineis.teoria).append(b);
 for(const r of paineis.glossario.querySelectorAll('.reflect-box')){const b=el('section','bloco63');b.append(r);paineis.teoria.append(b)}
 let ni=0;const daAula=INFOGRAFICOS.filter(i=>i.aulas[code]),proprios=daAula.filter(i=>Object.keys(i.aulas).length===1);
 for(const i of [...(proprios.length?proprios:daAula),...MAPAS.filter(m=>m.aulas[code]).map(m=>({...m,pasta:'mapas',tipo:'Mapa'}))]){
  const n=i.aulas[code],hs=[...paineis.teoria.querySelectorAll('h2')],h=hs.find(x=>new RegExp('^'+n+'[.)]').test(x.textContent.trim()))||hs[n-1]||hs[hs.length-1],lugar=h.closest('section');
  const tipo=i.tipo||'Infográfico',src=base+'assets/'+(i.pasta||'infograficos')+'/'+i.arquivo+'.jpg',b=el('figure','info63');b.id='infografico'+(ni++||'');
  const ab=el('button','ver63');ab.type='button';ab.setAttribute('aria-label','Ampliar o '+tipo.toLowerCase()+' '+i.titulo);
  const im=el('img');im.src=src;im.loading='lazy';im.width=1600;im.height=900;im.alt=tipo+': '+i.titulo;im.onerror=()=>b.remove();ab.append(im);
  const dlg=el('dialog','zoom63'),f=el('button','','Fechar'),g2=el('img');f.type='button';g2.alt=im.alt;f.onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.append(f,g2);
  ab.onclick=()=>{g2.src=src;dlg.showModal()};
  const leg=el('figcaption','',''),am=el('button','','Ampliar'),bx=link('Baixar',src);leg.append(el('span','',i.titulo));am.type='button';am.onclick=ab.onclick;bx.download=(i.tipo?'Mapa-':'Infografico-')+i.arquivo+'-Professor-Rodrigo.jpg';leg.append(am,bx);
  b.append(ab,leg,dlg);lugar.append(b)
 }
 const fim=el('p','acoes63 fim63'),ir=el('button','','Resolver as questões');ir.type='button';ir.onclick=()=>abrir('questoes',true);fim.append(ir);paineis.teoria.append(fim);
 if(pills.length)paineis.teoria.append(el('p','bncc63','Habilidades da BNCC: '+pills.join(', ')));
 paineis.questoes.append(questoes);

 /* coluna lateral */
 const listas={teoria:el('nav','indice63'),questoes:el('div','indice63'),glossario:el('nav','indice63')};
 for(const k of ['teoria','glossario']){
  listas[k].append(el('strong','',k==='teoria'?'Nesta aula':'Consulta'));listas[k].setAttribute('aria-label',k==='teoria'?'Nesta aula':'Consulta');
  for(const h of paineis[k].querySelectorAll('h2')){const b=el('button','',h.textContent.replace(/\s+/g,' ').trim());b.type='button';b.onclick=()=>ate(h);listas[k].append(b)}
 }
 const tabs=questoes.querySelector('.tabs');listas.questoes.append(el('strong','','Níveis'),tabs);
 for(const b of tabs.children)b.addEventListener('click',()=>{if(questoes.getBoundingClientRect().top<0)ate(questoes.querySelector('.score-bar'))});
 lado.append(...Object.values(listas));folha.append(...Object.values(paineis));corpo.append(lado,folha);

 /* uma única barra, com abas */
 const barra=rail.querySelector('div'),abas=el('div','abas63');
 for(const [k,t] of [['teoria','Teoria'],['questoes','Questões'],['glossario','Glossário']]){const b=el('button','',t);b.type='button';b.dataset.aba=k;b.onclick=()=>abrir(k,true);abas.append(b)}
 for(const i of ['top54','go54','gl54','theory54','summary54'])document.getElementById(i)?.remove();
 barra.prepend(abas);
 hero.after(rail,corpo);
 document.getElementById('practice54')?.remove();
 const passos=document.getElementById('steps54'),k0=aulasPortal.findIndex(a=>a[0]===code);
 if(passos){[...passos.children].forEach(a=>{a.textContent=(/Anterior/.test(a.textContent)?'Anterior: ':'Próxima: ')+a.title});corpo.after(passos)}
 main.querySelector('.breadcrumb')?.remove();
 main.querySelector('footer')?.remove();

 const topo=()=>rail.offsetHeight+16;
 function ate(h){const a=h.closest('.aba63');if(a)mostrar(Object.keys(paineis).find(k=>paineis[k]===a));scrollTo({top:h.getBoundingClientRect().top+scrollY-topo(),behavior:'instant'});h.tabIndex=-1;h.focus({preventScroll:true})}
 function mostrar(k){for(const x in paineis){paineis[x].hidden=x!==k;listas[x].hidden=x!==k}abas.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.aba===k)))}
 function abrir(k,rola){mostrar(k);if(rola){history.replaceState(null,'',location.pathname+location.search+(k==='teoria'?'':'#'+k));const y=rail.getBoundingClientRect().top+scrollY;const alvo=corpo.getBoundingClientRect().top+scrollY-rail.offsetHeight;scrollTo({top:Math.min(scrollY,alvo),behavior:'instant'})}}
 const antes=HCR.show;HCR.show=q=>{mostrar('questoes');antes(q);ate(q)};
 document.getElementById('disc54')?.addEventListener('click',()=>mostrar('questoes'),true);
 function rota(){
  const h=location.hash.slice(1);
  if(h==='questoes'||h==='glossario'){mostrar(h);return scrollTo({top:corpo.getBoundingClientRect().top+scrollY-rail.offsetHeight,behavior:'instant'})}
  const e=h&&document.getElementById(h);if(e&&e.closest('.aba63'))return ate(e);
 }
 mostrar('teoria');rota();addEventListener('hashchange',rota);
 if(foco)HCR.show(foco);
 let tudo;addEventListener('beforeprint',()=>{tudo=Object.keys(paineis).find(k=>!paineis[k].hidden);for(const k in paineis)paineis[k].hidden=false});addEventListener('afterprint',()=>mostrar(tudo||'teoria'));
})();
