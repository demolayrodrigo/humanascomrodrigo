/* Humanas com Rodrigo — V72: Praticar (filtros combináveis), diagnóstico opcional e caderno de erros.
   Dados: simulados/banco_questoes.js (cada item tem "id" permanente), assets/classificacao.js (pilotos),
   progresso em assets/perfil.js (local, por perfil). O registro antigo (humanas.estudo.v55) é só lido. */
(() => {
  const CONFIG = { minimoPorTema: 5, tamanhoDiagModulo: 15, tamanhoDiagDisciplina: 20, maxLista: 60 };
  const Q = window.BANCO_QUESTOES || [], M = window.SIMULADOS_MODULOS || [], DISC = window.SIMULADOS_DISCIPLINAS || {}, BANCAS = window.SIMULADOS_BANCAS || [];
  const C = window.HCR_CLASSIFICACAO || {}, P = window.HCRPerfil, base = document.body.dataset.base || '../';
  const $ = id => document.getElementById(id);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const bt = (t, f, c) => { const b = el('button', c, t); b.type = 'button'; b.addEventListener('click', f); return b; };
  const viva = el('div', 'v72-viva'); viva.setAttribute('aria-live', 'polite'); document.body.append(viva);
  const anunciar = t => { viva.textContent = ''; setTimeout(() => { viva.textContent = t; }, 30); };
  if (!Q.length) { $('carregando').textContent = 'Não foi possível carregar o banco de questões. Recarregue a página.'; return; }
  $('carregando').remove();

  /* ---------- índice dos itens ---------- */
  const DEMANDA = ['', 'Fundamental (reconhecer)', 'Compreensão (distinguir)', 'Aplicação (aplicar a um caso)', 'Análise (comparar)', 'Excelência (avaliar e sintetizar)'];
  const ETAPA = ['', 'Fundamentos', 'Consolidação', 'Aprofundamento', 'Excelência'];
  const DIFIC = ['', 'Menor', 'Média', 'Maior'];
  const HABS = ['conceituação', 'interpretação', 'comparação', 'aplicação', 'causalidade', 'cronologia', 'leitura visual', 'argumentação'];
  const SIT = { nunca: 'Nunca respondida', errada: 'Errada na última tentativa', acertada: 'Acertada na última tentativa', revisada: 'Marcada como revisada' };
  const itens = Q.map((q, i) => { const c = C[q.id]; return { i, q, id: q.id, mod: M[q.m][0], disc: M[q.m][1], banca: q.b, demanda: c ? c[0] : null, etapa: c ? c[1] : null, hab: c ? c[2] : null, tema: c ? c[3] : null, dific: c ? c[4] : null }; });
  const porId = new Map(itens.map(x => [x.id, x]));
  const titulo = cod => (M.find(m => m[0] === cod) || [])[2] || cod;
  const caminho = cod => { const a = (window.aulasPortal || []).find(x => x[0] === cod); return a ? base + a[2] : null; };
  const PILOTOS = ['G11', 'B12', 'A04', 'F04', 'S05', 'GE12', 'R03'];
  const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, n) => n ? (100 * a / n) : 0;
  const fmt = v => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

  /* ---------- perfil ---------- */
  function desenharPerfil() {
    const box = $('perfil'); box.textContent = '';
    const lab = el('label', '', 'Perfil neste navegador: '); lab.htmlFor = 'sel-perfil';
    const sel = el('select', ''); sel.id = 'sel-perfil';
    P.perfis().forEach(p => { const o = el('option', '', p.nome); o.value = p.id; o.selected = p.id === P.ativo(); sel.append(o); });
    sel.addEventListener('change', () => { P.trocarPerfil(sel.value); anunciar('Perfil trocado.'); rota(); });
    const novo = bt('Novo perfil', () => { const n = prompt('Nome do novo perfil (ex.: seu primeiro nome):'); if (n && P.criarPerfil(n)) { desenharPerfil(); rota(); anunciar('Perfil criado e ativado.'); } });
    box.append(lab, sel, novo, el('span', 'p72-nota', ' Tudo fica salvo só neste navegador, neste dispositivo. Não há conta nem sincronização. Cada perfil tem histórico próprio.'));
    if (!P.armazenamentoDisponivel()) box.append(el('p', 'pr72-alerta', 'O navegador bloqueou o armazenamento: o progresso desta visita pode se perder ao sair.'));
  }

  /* ---------- filtros ---------- */
  const F = { disc: new Set(), mod: new Set(), tema: new Set(), etapa: new Set(), demanda: new Set(), dific: new Set(), banca: new Set(), hab: new Set(), modalidade: new Set(), sit: new Set(), qtd: 10 };
  const CLASSIF = ['tema', 'etapa', 'demanda', 'dific', 'hab'];
  function aplicar(lista, d) {
    d = d || P.ler();
    return lista.filter(x =>
      (!F.disc.size || F.disc.has(x.disc)) && (!F.mod.size || F.mod.has(x.mod)) && (!F.banca.size || F.banca.has(x.banca)) &&
      (!F.tema.size || F.tema.has(x.tema)) && (!F.etapa.size || F.etapa.has(x.etapa)) && (!F.demanda.size || F.demanda.has(x.demanda)) &&
      (!F.dific.size || F.dific.has(x.dific)) && (!F.hab.size || F.hab.has(x.hab)) &&
      (!F.modalidade.size || F.modalidade.has('objetiva')) && (!F.sit.size || F.sit.has(P.situacao(x.id, d))));
  }
  function grupo(sec, nome, chave, opcoes, nota) {
    const fs = el('fieldset', 'pr72-grupo'); fs.append(el('legend', '', nome));
    if (nota) fs.append(el('p', 'p72-nota', nota));
    const box = el('div', 'pr72-opcoes');
    opcoes.forEach(([valor, rot]) => {
      const id = 'f-' + chave + '-' + String(valor).replace(/\W+/g, '_'), l = el('label', ''), c = el('input', ''); c.type = 'checkbox'; c.id = id; c.checked = F[chave].has(valor);
      c.addEventListener('change', () => { c.checked ? F[chave].add(valor) : F[chave].delete(valor); if (chave === 'disc') desenharLista(); else contar(); });
      l.htmlFor = id; l.append(c, document.createTextNode(' ' + rot)); box.append(l);
    });
    fs.append(box); sec.append(fs); return fs;
  }
  let contador, aviso;
  function desenharLista() {
    const sec = $('lista'); sec.textContent = '';
    const h = el('h2', '', 'Praticar'); h.id = 'lista-t'; sec.append(h);
    const at = el('div', 'pr72-atalhos'); at.append(el('h3', '', 'Atalhos'));
    const at2 = el('div', 'pr72-botoes');
    at2.append(bt('Treino rápido · 5', () => atalho('rapido')), bt('Revisão · 10', () => atalho('revisao')), bt('Aprofundamento · 20', () => atalho('aprof')),
      bt('Desafio · 10 avançadas', () => atalho('desafio')), bt('Refazer erros', () => atalho('erros')), bt('Atualidades · 10', () => atalho('atual')));
    const sim = el('a', 'pr72-link', 'Simulado cronometrado'); sim.href = base + 'simulados/index.html'; at2.append(sim);
    at.append(at2, el('p', 'p72-nota', 'Os atalhos respeitam a disciplina e o módulo marcados abaixo, se houver. No treino, a devolutiva aparece logo após cada resposta; no simulado, só na entrega.'));
    sec.append(at);
    const fil = el('div', 'pr72-filtros'); fil.append(el('h3', '', 'Lista personalizada'));
    fil.append(el('p', 'p72-nota', 'Dentro de cada filtro, marcar mais de uma opção soma (ou). Entre filtros diferentes, vale a interseção (e). A contagem é real e nada é relaxado sem aviso.'));
    sec.append(fil);
    grupo(fil, 'Disciplina', 'disc', Object.entries(DISC));
    const mods = M.filter(m => !F.disc.size || F.disc.has(m[1]));
    const gm = grupo(fil, 'Módulo', 'mod', mods.map(m => [m[0], m[0] + ' · ' + m[2]]), F.disc.size ? null : 'Marque uma disciplina para encurtar esta lista.');
    gm.classList.add('pr72-modulos');
    grupo(fil, 'Banca ou grupo de referência', 'banca', BANCAS.map(b => [b, b]), 'Banca é o formato de referência da questão, não medida de dificuldade. Questões autorais inspiradas em banca não são questões oficiais.');
    const cl = el('details', 'pr72-classif'); cl.open = CLASSIF.some(k => F[k].size);
    cl.append(el('summary', '', 'Filtros pedagógicos (por ora só nos 7 módulos-piloto)'));
    cl.append(el('p', 'p72-nota', 'Demanda cognitiva, etapa, habilidade, tema e dificuldade estimada foram atribuídos um a um aos ' + Object.keys(C).length + ' itens dos módulos-piloto (' + PILOTOS.join(', ') + '). É uma classificação editorial, ainda não validada com alunos. Quando um destes filtros está marcado, itens sem classificação ficam de fora.'));
    fil.append(cl);
    grupo(cl, 'Demanda cognitiva', 'demanda', [1, 2, 3, 4, 5].map(n => [n, n + ' · ' + DEMANDA[n]]));
    grupo(cl, 'Etapa da teoria', 'etapa', [1, 2, 3, 4].map(n => [n, n + ' · ' + ETAPA[n]]));
    grupo(cl, 'Habilidade', 'hab', HABS.map(h => [h, h]));
    grupo(cl, 'Tema (seção da aula)', 'tema', [1, 2, 3, 4, 5, 6, 7].map(n => [n, 'Seção ' + n]), 'Faz sentido com um módulo marcado.');
    grupo(cl, 'Dificuldade estimada', 'dific', [1, 2, 3].map(n => [n, DIFIC[n]]), 'Estimativa editorial, separada da dificuldade observada (que ainda não tem amostra suficiente).');
    grupo(fil, 'Modalidade', 'modalidade', [['objetiva', 'Objetiva']], 'As atividades abertas ficam nas aulas e nas etapas, com critérios de correção; não entram nesta lista.');
    grupo(fil, 'Situação neste perfil', 'sit', Object.entries(SIT));
    const q = el('p', 'pr72-qtd'); const lq = el('label', '', 'Quantidade de questões: '); lq.htmlFor = 'f-qtd';
    const iq = el('input', ''); iq.type = 'number'; iq.id = 'f-qtd'; iq.min = 1; iq.max = CONFIG.maxLista; iq.value = F.qtd; iq.addEventListener('input', () => { F.qtd = Math.max(1, Math.min(CONFIG.maxLista, Number(iq.value) || 1)); contar(); });
    q.append(lq, iq); fil.append(q);
    contador = el('p', 'pr72-contador'); contador.setAttribute('aria-live', 'polite'); fil.append(contador);
    aviso = el('div', 'pr72-aviso'); fil.append(aviso);
    const ac = el('div', 'pr72-botoes'); ac.append(bt('Começar lista', () => comecarLista(), 'p72-principal'), bt('Limpar filtros', () => { for (const k in F) if (F[k] instanceof Set) F[k].clear(); F.qtd = 10; desenharLista(); anunciar('Filtros limpos.'); }));
    fil.append(ac);
    contar();
  }
  function contar() {
    const n = aplicar(itens).length, semClass = CLASSIF.some(k => F[k].size);
    contador.textContent = n.toLocaleString('pt-BR') + (n === 1 ? ' questão atende' : ' questões atendem') + ' aos filtros' + (semClass ? ' (só itens classificados entram nos filtros pedagógicos)' : '') + '.';
    aviso.textContent = '';
  }
  function comecarLista() {
    const sel = aplicar(itens);
    aviso.textContent = '';
    if (!sel.length) { aviso.append(el('p', 'pr72-alerta', 'Nenhuma questão atende a todos esses critérios juntos. Retire ou troque um critério; nada foi alterado automaticamente.')); aviso.querySelector('p').tabIndex = -1; aviso.querySelector('p').focus(); return; }
    if (sel.length < F.qtd) {
      const p = el('p', 'pr72-alerta', 'Há só ' + sel.length + (sel.length === 1 ? ' questão' : ' questões') + ' com esses critérios (você pediu ' + F.qtd + '). Nenhuma questão será repetida e nenhum critério será relaxado sem você decidir.');
      aviso.append(p, bt('Praticar as ' + sel.length, () => iniciarPratica(embaralhar(sel), 'Lista personalizada', 'treino')), bt('Ajustar a seleção', () => { $('f-qtd').focus(); }));
      p.tabIndex = -1; p.focus(); return;
    }
    iniciarPratica(embaralhar(sel).slice(0, F.qtd), 'Lista personalizada', 'treino');
  }
  function escopo() { return itens.filter(x => (!F.disc.size || F.disc.has(x.disc)) && (!F.mod.size || F.mod.has(x.mod))); }
  function atalho(tipo) {
    const d = P.ler(), esc = escopo();
    let sel = [], nome = '', n = 10;
    if (tipo === 'rapido') { n = 5; nome = 'Treino rápido'; sel = embaralhar(esc.filter(x => P.situacao(x.id, d) === 'nunca')); if (sel.length < n) sel = sel.concat(embaralhar(esc.filter(x => P.situacao(x.id, d) !== 'nunca'))); }
    if (tipo === 'revisao') { n = 10; nome = 'Revisão'; const e = embaralhar(esc.filter(x => P.situacao(x.id, d) === 'errada')), a = embaralhar(esc.filter(x => P.situacao(x.id, d) === 'acertada')); sel = e.concat(a); }
    if (tipo === 'aprof') { n = 20; nome = 'Aprofundamento'; sel = embaralhar(esc.filter(x => x.etapa >= 3 || x.demanda >= 3)); }
    if (tipo === 'desafio') { n = 10; nome = 'Desafio'; sel = embaralhar(esc.filter(x => x.demanda >= 4)); }
    if (tipo === 'erros') { nome = 'Refazer erros'; n = 30; sel = Object.keys(d.caderno).filter(id => !d.caderno[id].revisado && porId.has(id)).map(id => porId.get(id)).filter(x => esc.includes(x)); sel = sel.concat(legado().filter(x => !sel.includes(x) && esc.includes(x))); }
    if (tipo === 'atual') { n = 10; nome = 'Atualidades'; sel = embaralhar(esc.filter(x => x.banca === 'Atualidades')); }
    sel = sel.slice(0, n);
    if (!sel.length) {
      const msg = tipo === 'erros' ? 'Seu caderno de erros está vazio neste perfil e neste escopo.' : tipo === 'revisao' ? 'Você ainda não respondeu questões neste escopo. Comece por um treino rápido.' : (tipo === 'aprof' || tipo === 'desafio') ? 'Este atalho usa a classificação pedagógica, disponível por ora só nos módulos-piloto (' + PILOTOS.join(', ') + '). Marque um deles ou nenhum módulo.' : 'Não há questões para este atalho no escopo escolhido.';
      aviso.textContent = ''; const p = el('p', 'pr72-alerta', msg); p.tabIndex = -1; aviso.append(p); p.focus(); return;
    }
    if (sel.length < n && tipo !== 'erros') { aviso.textContent = ''; aviso.append(el('p', 'pr72-alerta', 'O atalho pede ' + n + ', mas há ' + sel.length + ' no escopo escolhido. A lista começa com essas ' + sel.length + '.')); }
    iniciarPratica(sel, nome, 'treino');
  }

  /* ---------- registro antigo (v55): leitura sem alteração ---------- */
  function legado() {
    const v = (window.Estudo && window.Estudo.read && window.Estudo.read()) || {}, out = [];
    for (const [cod, l] of Object.entries(v.lessons || {})) for (const n of Object.keys(l.errors || {})) { const x = porId.get(cod + '-Q' + String(n).padStart(2, '0')); if (x) out.push(x); }
    for (const i of v.examErrors || []) { const x = itens[i]; if (x && !out.includes(x)) out.push(x); }
    return out;
  }

  /* ---------- resolução ---------- */
  let sessao = null;
  function iniciarPratica(lista, nome, modo, aoTerminar) {
    sessao = { lista, nome, modo, pos: 0, respostas: [], aoTerminar };
    mostrar('pratica'); desenharQuestao();
  }
  function desenharQuestao() {
    const sec = $('pratica'); sec.textContent = '';
    const s = sessao, x = s.lista[s.pos];
    if (!x) return terminar();
    const ex = window.HCR && HCR.exam ? HCR.exam(x.q) : { o: x.q.o, a: x.q.a, sequence: x.q.o.map((_, i) => i).join('') };
    const ordem = String(ex.sequence).split('').map(Number);
    const topo = el('div', 'pr72-ptopo');
    topo.append(el('p', 'p72-kicker', s.nome + ' · questão ' + (s.pos + 1) + ' de ' + s.lista.length));
    const sair = bt('Encerrar', () => { if (s.respostas.length) terminar(); else rota(); }); topo.append(sair);
    sec.append(topo);
    const art = el('article', 'pr72-q');
    const meta = el('p', 'pr72-meta', x.id + ' · ' + x.mod + ' · ' + titulo(x.mod) + ' · ' + x.banca + (x.demanda ? ' · demanda ' + x.demanda : ''));
    const h = el('h2', 'pr72-enunciado'); h.textContent = x.q.q; h.tabIndex = -1;
    art.append(meta, h);
    if (x.q.fonte) art.append(el('p', 'p72-nota', 'Fonte: ' + x.q.fonte));
    const ul = el('ul', 'e72-opcoes'), ret = el('div', 'e72-retorno'); ret.setAttribute('aria-live', 'polite');
    const letras = 'ABCDE';
    ex.o.forEach((t, j) => {
      const li = el('li', ''), b = el('button', 'e72-opcao'); b.type = 'button';
      b.append(el('span', 'e72-letra', letras[j] + ')'), document.createTextNode(' ' + t), el('span', 'e72-marca', ''));
      b.addEventListener('click', () => responder(j));
      li.append(b); ul.append(li);
    });
    const pular = bt(s.modo === 'diagnostico' ? 'Pular (não conta como resposta)' : 'Pular', () => { s.respostas.push({ id: x.id, pulou: true }); s.pos++; desenharQuestao(); });
    art.append(ul, ret, pular); sec.append(art);
    h.focus({ preventScroll: false });
    function responder(j) {
      const original = ordem[j], certa = original === x.q.a;
      const primeira = !(P.ler().tentativas[x.id] || []).length;
      P.registrarTentativa({ id: x.id, opcao: original, certa, modo: s.modo, modulo: x.mod, tema: x.tema, versao: 'v71' });
      s.respostas.push({ id: x.id, certa, primeira, opcao: original });
      ul.querySelectorAll('button').forEach((b, k) => { b.disabled = true; const ok = ordem[k] === x.q.a; b.classList.toggle('e72-certa', ok); b.classList.toggle('e72-errada', k === j && !ok); b.querySelector('.e72-marca').textContent = ok ? ' (correta)' : k === j ? ' (sua escolha, incorreta)' : ''; });
      pular.remove();
      ret.append(el('p', 'e72-veredito ' + (certa ? 'e72-ok' : 'e72-nao'), certa ? 'Correta.' : 'Incorreta. A alternativa correta está marcada.'));
      ret.append(el('p', '', x.q.e));
      const cam = caminho(x.mod);
      if (cam) { const a = el('a', 'pr72-link', x.tema ? 'Rever a seção ' + x.tema + ' da aula ' + x.mod : 'Rever a aula ' + x.mod); a.href = cam + (x.tema ? '#tema' + x.tema : ''); ret.append(a); }
      if (x.q.url) { const a = el('a', 'pr72-link', ' Ler a fonte'); a.href = x.q.url; a.target = '_blank'; a.rel = 'noopener'; ret.append(a); }
      const prox = bt(s.pos + 1 < s.lista.length ? 'Próxima questão' : 'Ver resultado', () => { s.pos++; desenharQuestao(); }, 'p72-principal'); ret.append(el('br'), prox); prox.focus();
      anunciar(certa ? 'Resposta correta.' : 'Resposta incorreta.');
    }
  }
  function terminar() {
    const s = sessao, sec = $('pratica'); sec.textContent = '';
    if (s.aoTerminar) return s.aoTerminar(s);
    const resp = s.respostas.filter(r => !r.pulou), certas = resp.filter(r => r.certa).length, prim = resp.filter(r => r.primeira), primC = prim.filter(r => r.certa).length;
    const h = el('h2', '', s.nome + ' · resultado'); h.tabIndex = -1; sec.append(h);
    sec.append(el('p', '', certas + ' de ' + resp.length + ' respondidas corretamente' + (s.respostas.length - resp.length ? ' · ' + (s.respostas.length - resp.length) + ' puladas (não contam)' : '') + '.'));
    sec.append(el('p', 'p72-nota', 'Primeiras tentativas: ' + primC + ' de ' + prim.length + '. Novas tentativas de questões já vistas aparecem separadas: ' + (resp.length - prim.length) + '.'));
    const errs = resp.filter(r => !r.certa);
    if (errs.length) sec.append(el('p', '', errs.length + (errs.length === 1 ? ' questão foi' : ' questões foram') + ' para o caderno de erros.'));
    const b = el('div', 'pr72-botoes'); b.append(bt('Abrir o caderno de erros', () => irPara('caderno')), bt('Nova lista', () => irPara('lista'), 'p72-principal')); sec.append(b);
    h.focus();
  }

  /* ---------- diagnóstico ---------- */
  const faixa = p => p < 50 ? 1 : p < 70 ? 2 : p < 90 ? 3 : 4; // percentual sem arredondar
  function desenharDiagnostico(escolhido) {
    const sec = $('diagnostico'); sec.textContent = '';
    const h = el('h2', '', 'Diagnóstico opcional'); h.id = 'diag-t'; sec.append(h);
    sec.append(el('p', '', 'O diagnóstico sugere por onde começar. Você pode ignorá-lo, pausar e retomar ou refazer quando quiser, e seguir qualquer etapa independentemente do resultado.'));
    sec.append(el('p', 'p72-nota', 'Faixas iniciais: abaixo de 50% → Fundamentos; de 50% a menos de 70% → Consolidação; de 70% a menos de 90% → Aprofundamento; 90% ou mais → Excelência. Com menos de ' + CONFIG.minimoPorTema + ' itens respondidos num tema, o resultado aparece como "dados insuficientes". Questões puladas não contam; repetir uma questão não vale como item novo. Parâmetros provisórios, a reavaliar com alunos.'));
    const d = P.ler();
    if (d.diagAberto) { const p = el('div', 'pr72-aviso'); p.append(el('p', '', 'Há um diagnóstico em andamento (' + d.diagAberto.rotulo + ', ' + d.diagAberto.respostas.length + ' de ' + d.diagAberto.ids.length + ').'), bt('Retomar', () => retomarDiag()), bt('Descartar', () => { P.mudar(x => { x.diagAberto = null; }); desenharDiagnostico(); })); sec.append(p); }
    const form = el('div', 'pr72-diagform');
    const lab = el('label', '', 'Escolha o escopo: '); lab.htmlFor = 'diag-escopo';
    const sel = el('select', ''); sel.id = 'diag-escopo';
    const og1 = el('optgroup', ''); og1.label = 'Módulos com classificação por tema (pilotos)';
    PILOTOS.forEach(c => { const o = el('option', '', c + ' · ' + titulo(c)); o.value = 'm:' + c; og1.append(o); });
    const og2 = el('optgroup', ''); og2.label = 'Disciplinas';
    Object.entries(DISC).forEach(([k, v]) => { const o = el('option', '', v); o.value = 'd:' + k; og2.append(o); });
    const og3 = el('optgroup', ''); og3.label = 'Outros módulos (sem classificação por tema)';
    M.filter(m => !PILOTOS.includes(m[0])).forEach(m => { const o = el('option', '', m[0] + ' · ' + m[2]); o.value = 'm:' + m[0]; og3.append(o); });
    sel.append(og1, og2, og3);
    if (escolhido) sel.value = escolhido;
    form.append(lab, sel, bt('Começar diagnóstico', () => comecarDiag(sel.value), 'p72-principal'));
    sec.append(form);
    if (d.diagnosticos.length) {
      const hist = el('div', 'pr72-hist'); hist.append(el('h3', '', 'Seus diagnósticos neste perfil'));
      d.diagnosticos.slice().reverse().forEach(r => hist.append(resultadoDiag(r, true)));
      sec.append(hist);
    }
  }
  function amostraDiag(valor) {
    const [tipo, chave] = valor.split(':');
    if (tipo === 'm') {
      const doMod = itens.filter(x => x.mod === chave && x.banca !== 'Atualidades');
      const comTema = doMod.filter(x => x.tema);
      if (comTema.length) {
        // varia conceitos (temas) e operações (demandas): round-robin por tema, preferindo demandas diferentes
        const porTema = {}; embaralhar(comTema).sort((a, b) => a.demanda - b.demanda).forEach(x => (porTema[x.tema] = porTema[x.tema] || []).push(x));
        Object.values(porTema).forEach(l => { const dem = new Map(); l.forEach(x => { if (!dem.has(x.demanda)) dem.set(x.demanda, []); dem.get(x.demanda).push(x); }); l.length = 0; let ok = true; while (ok) { ok = false; for (const v of dem.values()) if (v.length) { l.push(v.shift()); ok = true; } } });
        const out = []; let k = 0; const temas = Object.keys(porTema);
        while (out.length < CONFIG.tamanhoDiagModulo && temas.some(t => porTema[t].length)) { const t = temas[k++ % temas.length]; if (porTema[t].length) out.push(porTema[t].shift()); }
        return { rotulo: chave + ' · ' + titulo(chave), ids: out.map(x => x.id), porTema: true };
      }
      return { rotulo: chave + ' · ' + titulo(chave), ids: embaralhar(doMod).slice(0, CONFIG.tamanhoDiagModulo).map(x => x.id), porTema: false };
    }
    const daDisc = itens.filter(x => x.disc === chave && x.banca !== 'Atualidades');
    const mods = [...new Set(daDisc.map(x => x.mod))], out = [];
    embaralhar(mods).forEach(m => { const l = embaralhar(daDisc.filter(x => x.mod === m)); if (out.length < CONFIG.tamanhoDiagDisciplina) out.push(l[0]); });
    while (out.length < CONFIG.tamanhoDiagDisciplina) { const x = daDisc[Math.floor(Math.random() * daDisc.length)]; if (!out.includes(x)) out.push(x); }
    return { rotulo: DISC[chave], ids: out.map(x => x.id), porTema: false, disciplina: chave };
  }
  function comecarDiag(valor) {
    const a = amostraDiag(valor);
    P.mudar(d => { d.diagAberto = { escopo: valor, rotulo: a.rotulo, ids: a.ids, respostas: [], inicio: Date.now(), porTema: a.porTema }; });
    retomarDiag();
  }
  function retomarDiag() {
    const ab = P.ler().diagAberto; if (!ab) return desenharDiagnostico();
    const feitos = new Set(ab.respostas.map(r => r.id));
    const lista = ab.ids.filter(id => !feitos.has(id)).map(id => porId.get(id)).filter(Boolean);
    iniciarPratica(lista, 'Diagnóstico · ' + ab.rotulo, 'diagnostico', s => concluirDiag(s));
    // cada resposta é gravada também no diagnóstico em andamento, para permitir pausar e retomar
    const original = P.registrarTentativa;
    P.registrarTentativa = info => { const r = original(info); if (info.modo === 'diagnostico') P.mudar(d => { if (d.diagAberto && !d.diagAberto.respostas.some(x => x.id === info.id)) d.diagAberto.respostas.push({ id: info.id, certa: info.certa }); }); return r; };
    sessao.restaurar = () => { P.registrarTentativa = original; };
  }
  function concluirDiag(s) {
    s.restaurar && s.restaurar();
    const d = P.ler(), ab = d.diagAberto; if (!ab) return;
    s.respostas.filter(r => r.pulou).forEach(r => { if (!ab.pulados) ab.pulados = []; ab.pulados.push(r.id); });
    const resp = ab.respostas; // só respondidas, uma vez por item
    const acertos = resp.filter(r => r.certa).length;
    const r = { data: Date.now(), escopo: ab.escopo, rotulo: ab.rotulo, n: resp.length, acertos, pct: pct(acertos, resp.length), pulados: (ab.pulados || []).length, porTema: {}, porModulo: {}, desafios: 0 };
    resp.forEach(x => { const it = porId.get(x.id); if (!it) return; if (it.demanda >= 4) r.desafios++; const k = ab.porTema ? 'Seção ' + it.tema : it.mod; const alvo = ab.porTema ? r.porTema : r.porModulo; const g = alvo[k] || (alvo[k] = { n: 0, a: 0, mod: it.mod, tema: it.tema }); g.n++; if (x.certa) g.a++; });
    P.mudar(x => { x.diagnosticos.push(r); x.diagAberto = null; });
    mostrar('diagnostico'); desenharDiagnostico(ab.escopo);
    const sec = $('diagnostico'); const res = resultadoDiag(r, false); sec.insertBefore(res, sec.children[3] || null);
    res.querySelector('h3').tabIndex = -1; res.querySelector('h3').focus();
  }
  function resultadoDiag(r, compacto) {
    const box = el('div', 'pr72-resultado');
    box.append(el('h3', '', (compacto ? '' : 'Resultado · ') + r.rotulo + ' · ' + new Date(r.data).toLocaleDateString('pt-BR')));
    if (!r.n) { box.append(el('p', '', 'Nenhuma questão respondida: dados insuficientes para recomendar. Responda pelo menos ' + CONFIG.minimoPorTema + ' questões.')); return box; }
    box.append(el('p', '', 'Amostra: ' + r.n + ' respondidas' + (r.pulados ? ' (' + r.pulados + (r.pulados === 1 ? ' pulada' : ' puladas') + ', fora da conta)' : '') + ' · ' + r.acertos + ' acertos · ' + fmt(r.pct) + '%.'));
    const cod = r.escopo.startsWith('m:') ? r.escopo.slice(2) : null;
    if (r.n < CONFIG.minimoPorTema) box.append(el('p', 'pr72-alerta', 'Dados insuficientes para uma recomendação (menos de ' + CONFIG.minimoPorTema + ' respostas). Pratique mais e refaça.'));
    else {
      const f = faixa(r.pct), p = el('p', 'pr72-rec');
      p.append(el('strong', '', 'Sugestão provisória: comece pela etapa ' + f + ', ' + ETAPA[f] + '. '));
      if (f >= 3 && !r.desafios) p.append(document.createTextNode('Atenção: a amostra não teve questões de demanda 4 ou 5, então ela não sustenta bem uma indicação de etapa avançada. '));
      p.append(document.createTextNode('Você pode escolher outro percurso.'));
      box.append(p);
      if (cod && caminho(cod)) { const a = el('a', 'pr72-link', PILOTOS.includes(cod) ? 'Abrir a etapa ' + f + ' de ' + cod : 'Abrir a aula ' + cod); a.href = caminho(cod) + (PILOTOS.includes(cod) ? '#etapa-' + f : ''); box.append(a); }
    }
    const grupos = Object.entries(r.porTema).length ? r.porTema : r.porModulo;
    const ul = el('ul', 'pr72-temas');
    Object.entries(grupos).forEach(([k, g]) => { const li = el('li', ''); const ins = g.n < CONFIG.minimoPorTema; li.textContent = k + ': ' + g.a + ' de ' + g.n + (ins ? ' · dados insuficientes' : ' · ' + fmt(pct(g.a, g.n)) + '% → ' + ETAPA[faixa(pct(g.a, g.n))]); ul.append(li); });
    if (ul.children.length) { box.append(el('p', 'p72-nota', Object.entries(r.porTema).length ? 'Por tema (seção da aula):' : 'Por módulo:')); box.append(ul); }
    return box;
  }

  /* ---------- caderno de erros ---------- */
  function desenharCaderno() {
    const sec = $('caderno'); sec.textContent = '';
    const h = el('h2', '', 'Caderno de erros'); h.id = 'cad-t'; sec.append(h);
    const d = P.ler();
    const ents = Object.entries(d.caderno).sort((a, b) => (a[1].revisado - b[1].revisado) || (b[1].ultima - a[1].ultima));
    const leg = legado().filter(x => !d.caderno[x.id]);
    sec.append(el('p', 'p72-nota', 'Perfil: ' + (P.perfis().find(p => p.id === P.ativo()) || {}).nome + ' · ' + ents.filter(e => !e[1].revisado).length + ' para rever · ' + ents.filter(e => e[1].revisado).length + ' revisadas. Cada erro guarda questão, resposta, versão, tema e data.'));
    if (!ents.length && !leg.length) { sec.append(el('p', '', 'Quando você errar uma questão, ela aparece aqui com a explicação, o trecho da teoria e uma questão parecida para tentar de novo.')); return; }
    const pend = ents.filter(e => !e[1].revisado).map(e => e[0]).filter(id => porId.has(id));
    if (pend.length) sec.append(bt('Refazer as ' + Math.min(pend.length, 30) + ' pendentes', () => iniciarPratica(pend.slice(0, 30).map(id => porId.get(id)), 'Refazer erros', 'treino'), 'p72-principal'));
    const ul = el('ul', 'pr72-caderno');
    ents.forEach(([id, c]) => ul.append(itemCaderno(id, c)));
    sec.append(ul);
    if (leg.length) {
      const dt = el('details', 'pr72-legado'); dt.append(el('summary', '', 'Registro anterior a esta versão · ' + leg.length + ' questões erradas'));
      dt.append(el('p', 'p72-nota', 'Vêm do registro de estudos já salvo neste navegador (aulas e simulados). O registro antigo não é alterado.'));
      const u2 = el('ul', 'pr72-caderno'); leg.forEach(x => u2.append(itemCaderno(x.id, { legado: true, modulo: x.mod, tema: x.tema, historico: [] }))); dt.append(u2);
      dt.append(bt('Refazer estas questões', () => iniciarPratica(leg.slice(0, 30), 'Refazer erros anteriores', 'treino')));
      sec.append(dt);
    }
  }
  function itemCaderno(id, c) {
    const li = el('li', 'pr72-erro' + (c.revisado ? ' pr72-revisado' : ''));
    const x = porId.get(id);
    if (!x) { // atividade de etapa
      const m = id.match(/^([A-Z]+\d+)-E([1-4])/);
      li.append(el('p', 'pr72-meta', id + ' · atividade da etapa ' + (m ? m[2] : '?') + ' de ' + (m ? m[1] : '') + ' · ' + new Date(c.ultima).toLocaleDateString('pt-BR')));
      if (m && caminho(m[1])) { const a = el('a', 'pr72-link', 'Refazer na aula, etapa ' + m[2]); a.href = caminho(m[1]) + '#etapa-' + m[2]; li.append(a); }
      li.append(botoesRevisao(id, c)); return li;
    }
    li.append(el('p', 'pr72-meta', id + ' · ' + x.mod + ' · ' + titulo(x.mod) + (x.tema ? ' · seção ' + x.tema : '') + (c.ultima ? ' · ' + new Date(c.ultima).toLocaleDateString('pt-BR') + ' · versão ' + (c.versao || 'v71') : ' · registro anterior')));
    li.append(el('p', 'pr72-trecho', x.q.q.length > 180 ? x.q.q.slice(0, 180) + '…' : x.q.q));
    if (c.resposta != null && x.q.o[c.resposta] != null) li.append(el('p', 'p72-nota', 'Sua resposta: ' + x.q.o[c.resposta] + ' · Correta: ' + x.q.o[x.q.a]));
    const exp = el('details', ''); exp.append(el('summary', '', 'Ver explicação')); exp.append(el('p', '', x.q.e)); li.append(exp);
    const ac = el('div', 'pr72-botoes');
    ac.append(bt('Refazer', () => iniciarPratica([x], 'Refazer ' + id, 'treino')));
    const irmas = itens.filter(y => y.mod === x.mod && y.id !== id && (x.tema ? y.tema === x.tema : true) && P.situacao(y.id) === 'nunca');
    if (irmas.length) ac.append(bt('Outra questão do mesmo ' + (x.tema ? 'tema' : 'módulo'), () => iniciarPratica([irmas[Math.floor(Math.random() * irmas.length)]], 'Mesmo conceito', 'treino')));
    const cam = caminho(x.mod); if (cam) { const a = el('a', 'pr72-link', x.tema ? 'Rever a seção ' + x.tema + ' na aula' : 'Rever a aula'); a.href = cam + (x.tema ? '#tema' + x.tema : ''); ac.append(a); }
    li.append(ac);
    if (!c.legado) li.append(botoesRevisao(id, c));
    if (c.historico && c.historico.length) { const h = el('details', ''); h.append(el('summary', '', 'Histórico · ' + c.historico.length + ' tentativas registradas')); const u = el('ul', ''); c.historico.forEach(t => u.append(el('li', '', new Date(t.data).toLocaleString('pt-BR') + ' · ' + (t.certa ? 'acertou' : 'errou')))); h.append(u); li.append(h); }
    return li;
  }
  function botoesRevisao(id, c) {
    const b = bt(c.revisado ? 'Desmarcar revisão' : 'Marcar como revisada', () => { P.mudar(d => { if (d.caderno[id]) d.caderno[id].revisado = !d.caderno[id].revisado; }); desenharCaderno(); anunciar(c.revisado ? 'Revisão desmarcada.' : 'Marcada como revisada.'); });
    b.setAttribute('aria-pressed', String(!!c.revisado)); return b;
  }

  /* ---------- navegação ---------- */
  const secoes = ['lista', 'pratica', 'diagnostico', 'caderno'];
  function mostrar(k) { secoes.forEach(s => { $(s).hidden = s !== k; }); document.querySelectorAll('.pr72-abas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sec === k || (k === 'pratica' && b.dataset.sec === 'lista')))); }
  function irPara(k) { if (sessao && sessao.restaurar) sessao.restaurar(); sessao = null; history.pushState(null, '', location.pathname + '#' + k); rota(); }
  document.querySelectorAll('.pr72-abas button').forEach(b => b.addEventListener('click', () => irPara(b.dataset.sec)));
  function rota() {
    const h = location.hash.slice(1), qs = new URLSearchParams(location.search);
    const dg = qs.get('diagnostico'), md = qs.get('modulo');
    if (md && M.some(m => m[0] === md) && !F.mod.size) { F.mod.add(md); F.disc.add(M.find(m => m[0] === md)[1]); }
    if (dg && !h) { mostrar('diagnostico'); desenharDiagnostico('m:' + dg); return; }
    if (h === 'diagnostico') { mostrar('diagnostico'); desenharDiagnostico(); return; }
    if (h === 'caderno') { mostrar('caderno'); desenharCaderno(); return; }
    mostrar('lista'); desenharLista();
  }
  addEventListener('popstate', rota);
  P.ouvir(() => { if (!$('caderno').hidden) desenharCaderno(); });
  desenharPerfil(); rota();
  window.HCRPraticar = { itens, F, aplicar, amostraDiag, faixa, CONFIG };
})();
