/* Humanas com Rodrigo — V72: aula em quatro etapas (pilotos).
   Carrega assets/etapas/CÓDIGO.js só nas aulas listadas em PILOTOS. Não altera o HTML original da aula:
   a leitura contínua (abas Teoria, Questões e Glossário) continua igual; as etapas entram como uma aba a mais.
   Progresso de etapas e atividades: assets/perfil.js (local, por perfil, separado do registro v55). */
(() => {
  const PILOTOS = { G11: [2, 5], B12: [1, 5], A04: [2, 5], F04: [1, 5], S05: [1, 5], GE12: [2, 5], R03: [3, 5] }; // [extras de outras bancas, Atualidades] no banco
  const body = document.body, code = body && body.dataset.code, base = (body && body.dataset.base) || '../../';
  if (!code || !PILOTOS[code]) return;
  const versao = '72';
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'assets/etapas.css?v=' + versao; document.head.append(css);
  const carregar = src => new Promise((ok, falha) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = falha; document.head.append(s); });
  const prontos = window.HCRPerfil ? Promise.resolve() : carregar(base + 'assets/perfil.js?v=' + versao);
  prontos.then(() => carregar(base + 'assets/etapas/' + code + '.js?v=' + versao)).then(iniciar).catch(e => console.error('Etapas: falha ao carregar', e));

  const NOMES_DISC = { G: 'História Geral', B: 'História do Brasil', A: 'História da Arte', F: 'Filosofia', S: 'Sociologia', GE: 'Geografia', R: 'Redação' };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const html = (tag, cls, h) => { const e = el(tag, cls); e.innerHTML = h; return e; };
  const botao = (txt, fn, cls) => { const b = el('button', cls, txt); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
  let viva;
  const anunciar = t => { if (!viva) return; viva.textContent = ''; setTimeout(() => { viva.textContent = t; }, 30); };
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const estilos = new Set();
  const caminhoDe = c => { const a = (window.aulasPortal || []).find(x => x[0] === c); return a ? base + a[2] : null; };
  const SITUACAO = { disponivel: 'Disponível', andamento: 'Em andamento', concluido: 'Concluído' };

  function iniciar() {
    const D = (window.HCR_ETAPAS || {})[code]; if (!D) return;
    const P = window.HCRPerfil;
    const main = document.querySelector('main.module-view') || document.querySelector('main');
    const hero = main && main.querySelector('.hero'); if (!hero) return;
    const titulo = (document.querySelector('h1') || {}).textContent || code;
    const disc = NOMES_DISC[code.replace(/\d+$/, '')];
    viva = el('div', 'v72-viva'); viva.setAttribute('aria-live', 'polite'); viva.setAttribute('role', 'status'); body.append(viva);
    const estado = () => P.ler();
    const sit = (n, d) => ((d || estado()).etapas[code] || {})[n] || 'disponivel';
    const marcar = (n, s) => P.mudar(d => { const m = d.etapas[code] || (d.etapas[code] = {}); if (s === 'disponivel') delete m[n]; else m[n] = s; });

    /* ---------- painel "Percurso da aula" ---------- */
    const percurso = el('section', 'p72'); percurso.id = 'percurso'; percurso.setAttribute('aria-labelledby', 'p72-titulo');
    const topo = el('div', 'p72-topo');
    topo.append(el('p', 'p72-kicker', code + ' · ' + disc + ' · Professor Rodrigo Santos'));
    const h = el('h2', 'p72-h', 'Percurso da aula em quatro etapas'); h.id = 'p72-titulo'; topo.append(h);
    if (location.hostname !== 'demolayrodrigo.github.io' || /[?&]proposta=1/.test(location.search)) {
      const prop = el('p', 'p72-proposta'); prop.append(el('span', 'p72-selo', 'Proposta de assinatura, em avaliação pelo professor'), el('span', '', 'Do fundamento à excelência. Aprenda a pensar.'));
      topo.append(prop);
    }
    topo.append(html('p', 'p72-obj', '<strong>Objetivo da aula:</strong> ' + (D.objetivo || D.etapas[3].objetivo)));
    topo.append(el('p', 'p72-livre', 'As etapas são abertas: comece por qualquer uma. Nenhuma pontuação bloqueia conteúdo.'));
    const tempos = D.etapas.map(e => (e.tempo.match(/\d+/g) || []).map(Number));
    const tmin = tempos.reduce((s, t) => s + (t[0] || 0), 0), tmax = tempos.reduce((s, t) => s + (t[1] || t[0] || 0), 0);
    topo.append(el('p', 'p72-tempo', 'Tempo estimado das quatro etapas: ' + tmin + ' a ' + tmax + ' min (estimativa inicial).'));
    const medidores = el('div', 'p72-medidores'); topo.append(medidores);
    const acoes = el('div', 'p72-acoes');
    acoes.append(botao('Continuar estudando', () => abrirEtapa(proxima(), true), 'p72-principal'));
    const diag = el('a', 'p72-botao', 'Fazer diagnóstico'); diag.href = base + 'praticar/index.html?diagnostico=' + code; acoes.append(diag);
    acoes.append(botao('Ler aula completa', () => lerAulaCompleta()));
    topo.append(acoes);
    percurso.append(topo);
    const lista = el('ol', 'p72-etapas'); percurso.append(lista);
    const met = el('details', 'p72-metodo'); met.append(el('summary', '', 'Método Rodrigo de Interpretação de Humanas nesta aula'));
    const ml = el('dl', '');
    for (const [k, rot] of [['contextualizar', 'Contextualizar'], ['conceituar', 'Conceituar'], ['problematizar', 'Problematizar'], ['relacionar', 'Relacionar'], ['resolver', 'Resolver']]) { ml.append(el('dt', '', rot), html('dd', '', D.metodo[k])); }
    met.append(ml); percurso.append(met);
    const rec = el('div', 'p72-recursos'); percurso.append(rec);
    hero.after(percurso);

    function proxima() { const d = estado(); const n = [1, 2, 3, 4].find(i => sit(i, d) === 'andamento') || [1, 2, 3, 4].find(i => sit(i, d) !== 'concluido'); return n || 4; }
    function desenharPercurso() {
      const d = estado(); lista.textContent = '';
      D.etapas.forEach(e => {
        const s = sit(e.n, d), li = el('li', 'p72-etapa p72-' + s); li.style.setProperty('--et', 'var(--et' + e.n + ')');
        const num = el('span', 'p72-num', String(e.n)); num.setAttribute('aria-hidden', 'true');
        const txt = el('div', 'p72-txt'); txt.append(el('strong', '', 'Etapa ' + e.n + ' · ' + e.nome), el('span', 'p72-perg', e.pergunta), el('span', 'p72-meta', e.tempo + ' · ' + SITUACAO[s]));
        const b = botao(s === 'concluido' ? 'Rever' : s === 'andamento' ? 'Continuar' : 'Abrir', () => abrirEtapa(e.n, true));
        b.setAttribute('aria-label', (s === 'concluido' ? 'Rever' : s === 'andamento' ? 'Continuar' : 'Abrir') + ' a etapa ' + e.n + ', ' + e.nome + ' (' + SITUACAO[s] + ')');
        li.append(num, txt, b); lista.append(li);
      });
      const feitas = [1, 2, 3, 4].filter(i => sit(i, d) === 'concluido').length;
      const ats = D.etapas.map(e => d.atividades[e.atividade.id]).filter(Boolean);
      const obj = ats.filter(a => a.tipo === 'objetiva'), certas = obj.filter(a => a.tentativas[0] && a.tentativas[0].certa).length;
      const v55 = ((window.Estudo && window.Estudo.read && window.Estudo.read().lessons) || {})[code] || {};
      const resp = Object.keys(v55.answers || {}).length;
      medidores.textContent = '';
      const m1 = el('p', 'p72-medidor'); m1.append(el('strong', '', 'Leitura das etapas: '), document.createTextNode(feitas + ' de 4 concluídas (marcadas por você)'));
      const barra = el('progress', ''); barra.max = 4; barra.value = feitas; barra.setAttribute('aria-label', 'Etapas concluídas'); m1.append(barra);
      const m2 = el('p', 'p72-medidor'); m2.append(el('strong', '', 'Acertos: '), document.createTextNode(
        (obj.length ? certas + ' de ' + obj.length + ' atividades objetivas das etapas na primeira tentativa' : 'nenhuma atividade objetiva das etapas respondida') +
        ' · questões da aula: ' + resp + ' de 50 respondidas' + (v55.n ? ' (' + (v55.hits || 0) + ' acertos em ' + v55.n + ' tentativas)' : '')));
      medidores.append(m1, m2);
    }

    function desenharRecursos() {
      rec.textContent = ''; rec.append(el('h3', '', 'Recursos desta aula'));
      const ul = el('ul', ''); rec.append(ul);
      const item = (rot, alvo, extra) => { const li = el('li', ''); if (typeof alvo === 'function') li.append(botao(rot, alvo, 'p72-link')); else { const a = el('a', '', rot); a.href = alvo; li.append(a); } if (extra) li.append(el('span', 'p72-nota', ' ' + extra)); ul.append(li); };
      const obj = document.querySelectorAll('.question-box[data-ans]').length, todas = document.querySelectorAll('.question-box').length;
      item('Teoria (aula completa)', () => lerAulaCompleta());
      if (todas) item('Bateria da aula', () => abrirAba('questoes'), obj + ' objetivas e ' + (todas - obj) + ' discursivas.');
      const [x, at] = PILOTOS[code];
      item('Exercícios extras do banco', base + 'praticar/index.html?modulo=' + code, x + ' de outras bancas e ' + at + ' de Atualidades, além das 50 objetivas da aula.');
      if (document.querySelector('.glossary-grid,.refs-box')) item('Glossário e referências', () => abrirAba('glossario'));
      const info = document.querySelector('.info63'); if (info) item('Infográfico', () => { abrirAba('teoria'); info.scrollIntoView({ block: 'start' }); });
      item('Simulado desta aula', base + 'simulados/index.html?aula=' + code);
      item('Caderno de erros', base + 'praticar/index.html#caderno');
    }

    /* ---------- aba "Etapas" integrada ao visual V63 ---------- */
    const abas = document.querySelector('.abas63'), folha = document.querySelector('.folha63'), lado = document.querySelector('.lado63');
    const painel = el('div', 'aba63 e72-painel'); painel.id = 'etapas'; painel.hidden = true;
    const indice = el('nav', 'indice63 e72-indice'); indice.setAttribute('aria-label', 'Etapas desta aula'); indice.hidden = true;
    let botaoAba = null;
    if (abas && folha && lado) {
      botaoAba = botao('Etapas', () => abrirEtapa(etapaAtual || proxima(), true)); botaoAba.dataset.aba = 'etapas'; botaoAba.setAttribute('aria-pressed', 'false');
      abas.prepend(botaoAba);
      abas.querySelectorAll('button').forEach(b => { if (b !== botaoAba) b.addEventListener('click', () => esconderEtapas(), true); });
      folha.prepend(painel); lado.prepend(indice);
    } else { percurso.after(painel); }
    function esconderEtapas() { painel.hidden = true; indice.hidden = true; botaoAba && botaoAba.setAttribute('aria-pressed', 'false'); }
    function mostrarEtapas() {
      if (folha) folha.querySelectorAll(':scope > .aba63').forEach(a => { a.hidden = a !== painel; });
      if (lado) lado.querySelectorAll(':scope > .indice63, :scope > div.indice63').forEach(a => { a.hidden = a !== indice; });
      if (abas) abas.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === botaoAba)));
      painel.hidden = false; indice.hidden = false;
    }
    function abrirAba(k) { const b = abas && abas.querySelector('button[data-aba="' + k + '"]'); if (b) b.click(); }
    function lerAulaCompleta() { abrirAba('teoria'); const alvo = document.querySelector('.corpo63') || document.getElementById('tema1'); if (alvo) scrollTo({ top: alvo.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' }); }

    let etapaAtual = null, voltar = null;
    function abrirEtapa(n, empurrar) {
      n = Math.max(1, Math.min(4, Number(n) || 1));
      if (empurrar && location.hash !== '#etapa-' + n) { history.pushState(null, '', location.pathname + location.search + '#etapa-' + n); }
      etapaAtual = n; if (sit(n) === 'disponivel') marcar(n, 'andamento');
      desenharEtapa(n); mostrarEtapas(); desenharPercurso();
      const alvo = painel.querySelector('h2'); if (alvo) { scrollTo({ top: painel.getBoundingClientRect().top + scrollY - ((document.getElementById('rail54') || {}).offsetHeight || 0) - 12, behavior: 'instant' }); alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
      anunciar('Etapa ' + n + ': ' + D.etapas[n - 1].nome);
    }
    function desenharIndice(n) {
      indice.textContent = ''; indice.append(el('strong', '', 'Etapas'));
      const d = estado();
      D.etapas.forEach(e => { const b = botao(e.n + '. ' + e.nome + ' · ' + SITUACAO[sit(e.n, d)], () => abrirEtapa(e.n, true)); if (e.n === n) b.setAttribute('aria-current', 'step'); indice.append(b); });
      const v = botao('Ler aula completa', () => lerAulaCompleta(), 'e72-indice-aula'); indice.append(v);
    }

    function desenharEtapa(n) {
      const e = D.etapas[n - 1], d = estado();
      painel.textContent = ''; desenharIndice(n);
      const troca = el('nav', 'e72-troca'); troca.setAttribute('aria-label', 'Trocar de etapa');
      D.etapas.forEach(x => { const b = botao(x.n + ' ' + x.nome, () => abrirEtapa(x.n, true)); b.style.setProperty('--et', 'var(--et' + x.n + ')'); if (x.n === n) b.setAttribute('aria-current', 'step'); troca.append(b); });
      painel.append(troca);
      const art = el('article', 'e72'); art.style.setProperty('--et', 'var(--et' + n + ')'); art.dataset.etapa = n;
      const cab = el('header', 'e72-cab');
      cab.append(el('p', 'e72-num', 'Etapa ' + n + ' de 4 · ' + e.tempo + ' · ' + SITUACAO[sit(n, d)]));
      const h2 = el('h2', '', e.nome); h2.id = 'etapa-' + n + '-titulo'; cab.append(h2);
      cab.append(el('p', 'e72-perg', e.pergunta));
      cab.append(html('p', 'e72-obj', '<strong>Objetivo:</strong> ' + e.objetivo));
      art.append(cab);
      e.blocos.forEach((b, i) => art.append(bloco(b, n, i)));
      art.append(atividade(e.atividade, n));
      const pe = el('footer', 'e72-pe');
      const s = sit(n, d);
      const conc = botao(s === 'concluido' ? 'Desfazer conclusão desta etapa' : 'Marcar esta etapa como concluída', () => { marcar(n, sit(n) === 'concluido' ? 'andamento' : 'concluido'); desenharEtapa(n); desenharPercurso(); anunciar(sit(n) === 'concluido' ? 'Etapa marcada como concluída.' : 'Conclusão desfeita.'); painel.querySelector('.e72-pe button').focus(); }, 'e72-concluir');
      conc.setAttribute('aria-pressed', String(s === 'concluido'));
      pe.append(conc, el('p', 'e72-aviso', 'Marcar como concluída registra sua leitura; não mede domínio. Acertos aparecem à parte.'));
      const prox = el('div', 'e72-proximo'); prox.append(el('h3', '', 'Próximo passo'), html('p', '', e.proximo.texto));
      if (e.proximo.etapa) prox.append(botao('Ir para a etapa ' + e.proximo.etapa + ': ' + D.etapas[e.proximo.etapa - 1].nome, () => abrirEtapa(e.proximo.etapa, true), 'p72-principal'));
      else { const a = el('a', 'p72-botao', 'Praticar questões desta aula'); a.href = base + 'praticar/index.html?modulo=' + code; prox.append(a); }
      pe.append(prox); art.append(pe);
      painel.append(art);
    }

    /* ---------- blocos ---------- */
    const ROTULOS = { 'Rodrigo explica': 'explica', 'Cuidado com a pegadinha': 'pegadinha', 'Leia nas entrelinhas': 'entrelinhas', 'Conectando Humanas': 'conectando', 'Isso acontece hoje': 'hoje', 'Leve para a redação': 'redacao', 'Desafio do Rodrigo': 'desafio' };
    function bloco(b, n, i) {
      const id = 'e' + n + 'b' + i;
      if (b.tipo === 'texto') { const s = html('div', 'e72-texto', b.html); s.id = id; return s; }
      if (b.tipo === 'exemplo') { const s = el('section', 'e72-exemplo'); s.id = id; s.append(el('h3', '', b.titulo || 'Exemplo resolvido')); s.append(html('div', '', b.html)); return s; }
      if (b.tipo === 'olhar') { const s = el('aside', 'e72-olhar e72-' + (ROTULOS[b.rotulo] || 'explica')); s.id = id; s.append(el('p', 'e72-rotulo', b.rotulo)); s.append(html('div', '', b.html)); return s; }
      if (b.tipo === 'aula') {
        const s = el('p', 'e72-aula'); s.id = id;
        s.append(html('span', '', b.texto + ' '));
        s.append(botao('Abrir a seção ' + b.tema + ' da aula completa', () => {
          voltar = { n, id }; const alvo = document.getElementById('tema' + b.tema);
          history.pushState(null, '', location.pathname + location.search + '#tema' + b.tema);
          esconderEtapas(); abrirAba('teoria');
          if (alvo) { const h = alvo.closest('h2') || alvo; scrollTo({ top: h.getBoundingClientRect().top + scrollY - 80, behavior: 'instant' }); h.tabIndex = -1; h.focus({ preventScroll: true }); }
          mostrarVoltar();
        }, 'p72-link'));
        return s;
      }
      if (b.tipo === 'conexao') {
        const s = el('aside', 'e72-olhar e72-conectando'); s.id = id; s.append(el('p', 'e72-rotulo', 'Conectando Humanas · ' + b.codigo));
        s.append(html('p', '', b.texto));
        const p = caminhoDe(b.codigo);
        if (p) { const a = el('a', 'p72-link', 'Abrir ' + b.codigo + ((window.aulasPortal || []).find(x => x[0] === b.codigo) ? ' · ' + (window.aulasPortal.find(x => x[0] === b.codigo)[1]) : '') + (b.tema ? ', seção ' + b.tema : '')); a.href = p + (b.tema ? '#tema' + b.tema : ''); s.append(a); s.append(el('span', 'p72-nota', ' Use o botão Voltar do navegador para retornar a esta etapa.')); }
        return s;
      }
      if (b.tipo === 'fontes') {
        const s = el('section', 'e72-fontes'); s.id = id; s.append(el('h3', '', b.titulo || 'Fontes'));
        const ul = el('ul', ''); (b.itens || []).forEach(it => { const li = el('li', ''); li.append(html('span', 'e72-ref', it.ref)); if (it.comentario) li.append(html('span', 'e72-com', ' — ' + it.comentario)); if (it.url) { const a = el('a', '', ' Página da fonte'); a.href = it.url; a.target = '_blank'; a.rel = 'noopener'; li.append(a); } ul.append(li); });
        s.append(ul); return s;
      }
      if (b.tipo === 'visual') return visual(b, n, id);
      return el('div');
    }
    function mostrarVoltar() {
      let v = document.getElementById('e72-voltar');
      if (!v) { v = botao('', () => { const alvo = voltar; v.hidden = true; if (!alvo) return; abrirEtapa(alvo.n, true); const b = document.getElementById(alvo.id); if (b) b.scrollIntoView({ block: 'start' }); }, 'e72-voltar'); v.id = 'e72-voltar'; body.append(v); }
      v.textContent = '↩ Voltar à etapa ' + voltar.n; v.hidden = false;
    }

    /* ---------- recurso visual ---------- */
    function apiPara(vid) {
      return {
        el, botao: (t, f) => botao(t, f), anunciar, base, movimentoReduzido,
        svg: m => { const t = document.createElement('template'); t.innerHTML = String(m).trim(); return t.content.firstElementChild; },
        estilo: (idc, texto) => { if (estilos.has(idc)) return; estilos.add(idc); const s = document.createElement('style'); s.dataset.vx = idc; s.textContent = texto; document.head.append(s); },
        ler: (k, padrao) => { const v = ((estado().visuais[vid]) || {})[k]; return v === undefined ? padrao : v; },
        salvar: (k, v) => { P.mudar(d => { (d.visuais[vid] || (d.visuais[vid] = {}))[k] = v; }); }
      };
    }
    function visual(b, n, id) {
      const s = el('figure', 'e72-visual'); s.id = id;
      s.append(el('h3', 'e72-vtitulo', b.titulo));
      const guia = el('div', 'e72-vguia');
      guia.append(html('p', '', '<strong>Pergunta de leitura:</strong> ' + b.pergunta), html('p', '', '<strong>O que observar:</strong> ' + b.observar));
      s.append(guia);
      const caixa = el('div', 'e72-vcaixa'); s.append(caixa);
      const fn = (window.HCR_VISUAIS || {})[b.id];
      try { if (fn) fn(caixa, apiPara(b.id)); else caixa.append(el('p', '', 'Recurso indisponível. Use a versão em texto abaixo.')); }
      catch (err) { console.error('Recurso ' + b.id, err); caixa.textContent = ''; caixa.append(el('p', '', 'O recurso não pôde ser desenhado neste navegador. Use a versão em texto abaixo.')); }
      const ferr = el('div', 'e72-vferr');
      const amp = botao('Ampliar', () => ampliar(caixa, b.titulo)); ferr.append(amp);
      s.append(ferr);
      const alt = el('details', 'e72-valt'); alt.append(el('summary', '', 'Versão em texto do recurso')); alt.append(html('div', '', b.texto_alternativo)); s.append(alt);
      const chave = b.id + '#' + n;
      const tarefa = el('div', 'e72-vtarefa');
      tarefa.append(html('p', '', '<strong>Sua vez:</strong> ' + b.acao));
      const rid = 'r-' + id; const lab = el('label', '', 'Sua resposta (fica salva só neste navegador)'); lab.htmlFor = rid;
      const ta = el('textarea', ''); ta.id = rid; ta.rows = 3; ta.value = (estado().visuais[chave] || {}).resposta || '';
      let t0; ta.addEventListener('input', () => { clearTimeout(t0); t0 = setTimeout(() => P.mudar(d => { (d.visuais[chave] || (d.visuais[chave] = {})).resposta = ta.value; }), 400); });
      const dev = html('div', 'e72-devolutiva', '<p class="e72-rotulo">Devolutiva</p>' + b.devolutiva); dev.hidden = !(estado().visuais[chave] || {}).viu;
      const ver = botao(dev.hidden ? 'Ver devolutiva' : 'Ocultar devolutiva', () => { dev.hidden = !dev.hidden; ver.textContent = dev.hidden ? 'Ver devolutiva' : 'Ocultar devolutiva'; ver.setAttribute('aria-expanded', String(!dev.hidden)); if (!dev.hidden) { P.mudar(d => { (d.visuais[chave] || (d.visuais[chave] = {})).viu = true; }); anunciar('Devolutiva aberta.'); } });
      ver.setAttribute('aria-expanded', String(!dev.hidden));
      tarefa.append(lab, ta, ver, dev); s.append(tarefa);
      return s;
    }
    function ampliar(caixa, t) {
      const dlg = el('dialog', 'e72-zoom'); dlg.setAttribute('aria-label', t);
      const fechar = botao('Fechar', () => dlg.close()); const lugar = document.createComment('recurso');
      caixa.replaceWith(lugar); dlg.append(fechar, el('h3', '', t), caixa); body.append(dlg);
      dlg.addEventListener('close', () => { lugar.replaceWith(caixa); dlg.remove(); });
      dlg.showModal(); fechar.focus();
    }

    /* ---------- atividade com devolutiva ---------- */
    function atividade(a, n) {
      const s = el('section', 'e72-ativ'); s.id = 'atividade-' + n;
      s.append(el('h3', '', 'Atividade da etapa ' + n + (a.tipo === 'aberta' ? ' · resposta aberta' : '')));
      if (a.material) { const m = html('div', 'e72-material', a.material); m.prepend(el('p', 'e72-rotulo', 'Material')); s.append(m); }
      s.append(html('div', 'e72-enunciado', a.enunciado));
      const reg = () => estado().atividades[a.id];
      if (a.tipo === 'objetiva') {
        const ul = el('ul', 'e72-opcoes'), retorno = el('div', 'e72-retorno'); retorno.setAttribute('aria-live', 'polite');
        const letras = 'ABCDE';
        const pintar = escolha => {
          ul.querySelectorAll('button').forEach((b, i) => {
            const o = a.opcoes[i]; b.disabled = escolha != null; b.classList.toggle('e72-certa', escolha != null && o.correta); b.classList.toggle('e72-errada', escolha === o.id && !o.correta);
            const marca = b.querySelector('.e72-marca'); marca.textContent = escolha == null ? '' : o.correta ? ' (correta)' : escolha === o.id ? ' (sua escolha, incorreta)' : '';
          });
          retorno.textContent = ''; if (escolha == null) return;
          const o = a.opcoes.find(x => x.id === escolha);
          retorno.append(el('p', 'e72-veredito ' + (o.correta ? 'e72-ok' : 'e72-nao'), o.correta ? 'Correta.' : 'Ainda não.'));
          retorno.append(html('div', '', o.devolutiva));
          retorno.append(html('div', 'e72-expl', a.explicacao || ''));
          const outras = el('details', ''); outras.append(el('summary', '', 'Ver a devolutiva de todas as alternativas'));
          a.opcoes.forEach((x, i) => outras.append(html('p', '', '<strong>' + letras[i] + (x.correta ? ' (correta)' : '') + ':</strong> ' + x.devolutiva)));
          retorno.append(outras);
          retorno.append(botao('Tentar de novo', () => { P.mudar(d => { const r = d.atividades[a.id]; if (r) r.aberta = false; }); pintar(null); ul.querySelector('button').focus(); }));
        };
        a.opcoes.forEach((o, i) => {
          const li = el('li', ''), b = el('button', 'e72-opcao'); b.type = 'button';
          b.append(el('span', 'e72-letra', letras[i] + ')'), html('span', '', ' ' + o.html), el('span', 'e72-marca', ''));
          b.addEventListener('click', () => {
            P.mudar(d => { const r = d.atividades[a.id] || (d.atividades[a.id] = { tipo: 'objetiva', tentativas: [] }); r.tentativas.push({ opcao: o.id, certa: !!o.correta, data: Date.now() }); r.aberta = true; r.ultima = o.id; });
            P.registrarTentativa({ id: a.id, opcao: o.id, certa: !!o.correta, modo: 'etapa', modulo: code, tema: null, tipo: 'etapa', versao: 'etapas-v' + (D.versao || 1) });
            pintar(o.id); desenharPercurso(); anunciar(o.correta ? 'Resposta correta.' : 'Resposta incorreta. Leia a devolutiva.');
          });
          li.append(b); ul.append(li);
        });
        s.append(ul, retorno);
        const r = reg(); if (r && r.aberta && r.ultima) pintar(r.ultima);
        return s;
      }
      /* aberta */
      const rid = 'ta-' + a.id; const lab = el('label', '', 'Sua resposta (salva só neste navegador)'); lab.htmlFor = rid;
      const ta = el('textarea', ''); ta.id = rid; ta.rows = 7; ta.value = (reg() || {}).texto || '';
      let t0; ta.addEventListener('input', () => { clearTimeout(t0); t0 = setTimeout(() => P.mudar(d => { const r = d.atividades[a.id] || (d.atividades[a.id] = { tipo: 'aberta' }); r.texto = ta.value; r.data = Date.now(); }), 400); });
      const corr = el('div', 'e72-correcao'); corr.hidden = !(reg() || {}).comparou;
      const comparar = botao(corr.hidden ? 'Comparar com os critérios' : 'Ocultar critérios', () => {
        corr.hidden = !corr.hidden; comparar.textContent = corr.hidden ? 'Comparar com os critérios' : 'Ocultar critérios'; comparar.setAttribute('aria-expanded', String(!corr.hidden));
        if (!corr.hidden) { P.mudar(d => { const r = d.atividades[a.id] || (d.atividades[a.id] = { tipo: 'aberta' }); r.comparou = true; r.texto = ta.value; }); anunciar('Critérios de correção abertos.'); }
      });
      comparar.setAttribute('aria-expanded', String(!corr.hidden));
      s.append(lab, ta, comparar, corr);
      corr.append(el('p', 'e72-aviso', 'Use os critérios para se autoavaliar e revisar. Isto não é nota e não conta como erro.'));
      const auto = (reg() || {}).auto || {};
      a.criterios.forEach((c, ci) => {
        const fs = el('fieldset', 'e72-criterio'); fs.append(el('legend', '', c.nome));
        if (c.descricao) fs.append(html('p', '', c.descricao));
        c.niveis.forEach((nv, k) => {
          const id = a.id + '-c' + ci + '-' + k, l = el('label', ''), r = el('input', ''); r.type = 'radio'; r.name = a.id + '-c' + ci; r.id = id; r.value = k; r.checked = auto[ci] === k;
          r.addEventListener('change', () => P.mudar(d => { const x = d.atividades[a.id] || (d.atividades[a.id] = { tipo: 'aberta' }); (x.auto || (x.auto = {}))[ci] = k; }));
          l.htmlFor = id; l.append(r, html('span', '', ' ' + nv)); fs.append(l);
        });
        corr.append(fs);
      });
      corr.append(html('div', 'e72-orient', '<h4>Resposta orientadora</h4>' + a.resposta_orientadora));
      if (a.caminhos && a.caminhos.length) { const u = el('ul', ''); a.caminhos.forEach(t => u.append(html('li', '', t))); const box = el('div', ''); box.append(el('h4', '', 'Caminhos defensáveis'), u); corr.append(box); }
      if (a.erros_comuns && a.erros_comuns.length) { const u = el('ul', ''); a.erros_comuns.forEach(t => u.append(html('li', '', t))); const box = el('div', ''); box.append(el('h4', '', 'Erros comuns'), u); corr.append(box); }
      if (a.bibliografia && a.bibliografia.length) { const u = el('ul', ''); a.bibliografia.forEach(t => u.append(html('li', '', t.ref + (t.comentario ? ' — ' + t.comentario : '')))); const box = el('div', ''); box.append(el('h4', '', 'Bibliografia comentada'), u); corr.append(box); }
      return s;
    }

    /* ---------- rotas e estado ---------- */
    function rota() {
      const m = location.hash.match(/^#etapa-([1-4])$/);
      if (m) { abrirEtapa(Number(m[1]), false); return; }
      if (location.hash === '#etapas' || location.hash === '#percurso') { percurso.scrollIntoView({ block: 'start' }); return; }
      if (!painel.hidden) esconderEtapas();
    }
    addEventListener('hashchange', rota);
    addEventListener('popstate', () => setTimeout(rota, 0));
    P.ouvir(() => { desenharPercurso(); });
    desenharPercurso(); desenharRecursos();
    if (/^#etapa-[1-4]$/.test(location.hash) || location.hash === '#etapas' || location.hash === '#percurso') rota();
    window.HCREtapas = { abrir: n => abrirEtapa(n, true), dados: D };
  }
})();
