/* Humanas com Rodrigo — progresso local por perfil (V72).
   Guarda etapas, atividades, tentativas por ID de questão, diagnósticos e caderno de erros
   SEPARADOS do conteúdo e do registro antigo (humanas.estudo.v55, que continua intacto).
   Tudo fica só neste navegador, neste dispositivo. Não há sincronização. */
window.HCRPerfil = window.HCRPerfil || (() => {
  const ATIVO = 'hcr.perfil.ativo', LISTA = 'hcr.perfis', PREFIXO = 'hcr.v72.';
  let memoria = {}, disponivel = true;
  const lerChave = (k, padrao) => {
    try { const v = disponivel ? localStorage.getItem(k) : memoria[k]; return v == null ? padrao : JSON.parse(v); }
    catch { return padrao; }
  };
  const gravarChave = (k, v) => {
    const s = JSON.stringify(v); memoria[k] = s;
    try { localStorage.setItem(k, s); } catch { disponivel = false; }
  };
  const perfis = () => { const l = lerChave(LISTA, null); return Array.isArray(l) && l.length ? l : [{ id: 'principal', nome: 'Perfil principal' }]; };
  const ativo = () => { const id = lerChave(ATIVO, 'principal'); return perfis().some(p => p.id === id) ? id : 'principal'; };
  const chave = () => PREFIXO + ativo();
  const vazio = () => ({ etapas: {}, atividades: {}, visuais: {}, tentativas: {}, caderno: {}, diagnosticos: [], diagAberto: null });
  function ler() { return Object.assign(vazio(), lerChave(chave(), {})); }
  function mudar(fn) { const d = ler(); fn(d); gravarChave(chave(), d); avisar(); return d; }
  const ouvintes = new Set();
  function avisar() { ouvintes.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }
  addEventListener('storage', e => { if (e.key && e.key.startsWith('hcr.')) avisar(); });
  function criarPerfil(nome) {
    nome = String(nome || '').trim().slice(0, 40); if (!nome) return null;
    const l = perfis(); const id = 'p' + Date.now().toString(36);
    l.push({ id, nome }); gravarChave(LISTA, l); gravarChave(ATIVO, id); avisar(); return id;
  }
  function trocarPerfil(id) { if (perfis().some(p => p.id === id)) { gravarChave(ATIVO, id); avisar(); } }
  function apagarDadosDoPerfil() { gravarChave(chave(), vazio()); avisar(); }
  /* Registro de uma tentativa em questão do banco, pelo ID permanente.
     opcao = índice da alternativa na ordem ORIGINAL do item (não a ordem embaralhada). */
  function registrarTentativa(info) {
    return mudar(d => {
      const t = d.tentativas[info.id] || (d.tentativas[info.id] = []);
      const registro = { data: Date.now(), opcao: info.opcao, certa: !!info.certa, modo: info.modo || 'treino', versao: info.versao || 'v71', primeira: t.length === 0 };
      t.push(registro); if (t.length > 30) t.splice(0, t.length - 30);
      if (!info.certa) {
        const c = d.caderno[info.id] || (d.caderno[info.id] = { primeiraVez: Date.now(), revisado: false, historico: [] });
        Object.assign(c, { ultima: Date.now(), resposta: info.opcao, versao: registro.versao, modulo: info.modulo, tema: info.tema ?? null, tipo: info.tipo || 'banco', revisado: false });
        c.historico.push({ data: Date.now(), certa: false, opcao: info.opcao }); c.historico = c.historico.slice(-20);
      } else if (d.caderno[info.id]) {
        const c = d.caderno[info.id]; c.historico.push({ data: Date.now(), certa: true, opcao: info.opcao }); c.historico = c.historico.slice(-20); c.acertouDepois = Date.now();
      }
    });
  }
  function situacao(id, d) {
    d = d || ler(); const t = d.tentativas[id];
    if (!t || !t.length) return 'nunca';
    if (d.caderno[id] && d.caderno[id].revisado) return 'revisada';
    return t[t.length - 1].certa ? 'acertada' : 'errada';
  }
  return { ler, mudar, perfis, ativo, criarPerfil, trocarPerfil, apagarDadosDoPerfil, registrarTentativa, situacao,
    ouvir: f => ouvintes.add(f), armazenamentoDisponivel: () => disponivel };
})();
