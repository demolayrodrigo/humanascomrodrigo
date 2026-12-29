
    function openTab(evt, id) {
      const scope = evt.currentTarget.closest('.module-view') || document;
      scope.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      scope.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      const panel = scope.querySelector(`.tab-panel[data-tab="${id}"]`);
      if (panel) panel.classList.add('active');
      evt.currentTarget.classList.add('active');
    }
    function toggleAns(btn) {
      const box = btn.nextElementSibling;
      box.classList.toggle('open');
      if (box.classList.contains('open')) {
        btn.textContent = 'Ocultar resolução';
      } else {
        const inDisc = btn.closest('[data-tab="n6"], [data-tab="n7"]');
        btn.textContent = inDisc ? 'Ver espelho de resposta' : 'Ver resolução comentada';
      }
    }
    function updateScore(scope) {
      const answered = scope.querySelectorAll('.question-box[data-answered="1"]');
      const correct = scope.querySelectorAll('.question-box[data-correct="1"]');
      const el = scope.querySelector('.score-text');
      if (el) el.textContent = `Acertos • ${correct.length} de ${answered.length} respondidas`;
    }
    function pickOpt(li) {
      const qbox = li.closest('.question-box');
      if (!qbox || qbox.dataset.answered === '1') return;
      const right = qbox.dataset.ans;
      const chosen = li.dataset.opt;
      qbox.dataset.answered = '1';
      if (chosen === right) {
        li.classList.add('opt-correct');
        qbox.dataset.correct = '1';
      } else {
        li.classList.add('opt-wrong');
        qbox.dataset.correct = '0';
        const rightLi = qbox.querySelector(`.opt-item[data-opt="${right}"]`);
        if (rightLi) rightLi.classList.add('opt-correct');
      }
      const ansBox = qbox.querySelector('.ans-box');
      const btn = qbox.querySelector('.ans-btn');
      if (ansBox && !ansBox.classList.contains('open')) {
        ansBox.classList.add('open');
        if (btn) btn.textContent = 'Ocultar resolução';
      }
      HCR.record(qbox,li);
      updateScore(qbox.closest('.module-view') || document);
    }
    function resetScore(btn) {
      if (!confirm('Iniciar nova tentativa com as alternativas em nova ordem? O placar atual será zerado.')) return;
      const scope = btn.closest('.module-view') || document;
      scope.querySelectorAll('.question-box[data-ans]').forEach(q => {
        delete q.dataset.answered;
        delete q.dataset.correct;
        q.querySelectorAll('.opt-item').forEach(o => o.classList.remove('opt-correct', 'opt-wrong'));
        const ab = q.querySelector('.ans-box');
        const b = q.querySelector('.ans-btn');
        if (ab) ab.classList.remove('open');
        if (b) b.textContent = 'Ver resolução comentada';
      });
      updateScore(scope);
      HCR.reset();
    }
  