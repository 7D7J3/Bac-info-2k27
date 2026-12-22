// ai.js — "Mr Rojla AI" : bouton animé dans l'en-tête + fenêtre de chat (prof IA par matière)
(function () {
  // Même URL /exec que docs.js (Apps Script : drive-pdfs.gs + ai-proxy.gs)
  const AI_URL = "https://script.google.com/macros/s/AKfycbydQmaisc6gvRBkgxWtYKkv7C9qi6ttWDU-g-wNPwE2W160K2rD9e1kHdkCpCmh6toB/exec";
  const NAME = "Mr Rojla AI";

  const subject = document.body.dataset.subject;
  if (!subject) return;
  const header = document.querySelector('header');
  if (!header) return;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ----- bouton dans l'en-tête (en haut, toujours visible : l'en-tête est sticky) -----
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'aiOpenBtn';
  btn.className = 'ai-open-btn';
  btn.innerHTML = '<span class="ai-open-icon">🤖</span> ' + NAME;
  btn.setAttribute('aria-label', 'Ouvrir ' + NAME);
  header.appendChild(btn);

  // ----- fenêtre de chat (taille moyenne) -----
  const panel = document.createElement('div');
  panel.id = 'aiPanel';
  panel.className = 'ai-panel';
  panel.style.display = 'none';
  panel.innerHTML =
    '<div class="ai-head"><div class="ai-head-title">🤖 ' + NAME + '<small>' + esc(subject) + '</small></div>' +
    '<div class="ai-head-btns"><button type="button" id="aiClear" class="ai-icon-btn" title="Nouvelle discussion">↺</button>' +
    '<button type="button" id="aiClose" class="ai-icon-btn" title="Fermer" aria-label="Fermer">✕</button></div></div>' +
    '<div id="aiCtx" class="ai-ctx"></div>' +
    '<div id="aiLog" class="ai-log"></div>' +
    '<form id="aiForm" class="ai-form">' +
    '<textarea id="aiInput" rows="2" maxlength="1500" placeholder="Écris ta question (derja ou français)..." required></textarea>' +
    '<button type="submit" id="aiSend">Envoyer</button></form>' +
    '<div class="ai-foot">L\'IA peut se tromper : vérifie avec ton cours.</div>';
  document.body.appendChild(panel);

  const log = $('aiLog'), input = $('aiInput'), send = $('aiSend'), ctx = $('aiCtx');
  const KEY = 'aiChat:' + subject;
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) {}

  function currentVideo() {
    const t = $('videoTitle');
    const s = t ? t.textContent.trim() : '';
    return /^Sélectionnez/i.test(s) ? '' : s;
  }
  function paintCtx() {
    const v = currentVideo();
    ctx.textContent = v ? '📺 Vidéo en cours : ' + v : '';
    ctx.style.display = v ? 'block' : 'none';
  }
  setInterval(paintCtx, 1500); paintCtx();

  // mini-markdown : code ```, `code`, **gras**, retours à la ligne
  function fmt(t) {
    let h = esc(t);
    h = h.replace(/```[a-z]*\n?([\s\S]*?)```/g, (m, c) => '<pre><code>' + c + '</code></pre>');
    h = h.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    h = h.replace(/^(\s*)[*-]\s+/gm, '$1• ').replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>');
    return h.replace(/\n/g, '<br>').replace(/<br>(<\/?pre>)/g, '$1').replace(/(<\/pre>)<br>/g, '$1');
  }
  // formules LaTeX ($...$, $$...$$, \\(...\\)) rendues avec KaTeX (chargé à la demande)
  function loadKatex(cb) {
    if (window.renderMathInElement) return cb();
    if (loadKatex.q) { loadKatex.q.push(cb); return; }
    loadKatex.q = [cb];
    const base = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/';
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = base + 'katex.min.css'; document.head.appendChild(css);
    const s1 = document.createElement('script'); s1.src = base + 'katex.min.js';
    s1.onload = () => {
      const s2 = document.createElement('script'); s2.src = base + 'contrib/auto-render.min.js';
      s2.onload = () => { const q = loadKatex.q; loadKatex.q = null; q.forEach(f => f()); };
      document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  }
  function renderMath(el) {
    loadKatex(() => {
      try {
        renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false
        });
        log.scrollTop = log.scrollHeight;
      } catch (e) {}
    });
  }
  function bubble(role, text) {
    const d = document.createElement('div');
    d.className = 'ai-msg ' + role;
    d.innerHTML = fmt(text);
    log.appendChild(d);
    if (role === 'assistant' && (text.indexOf('\\') !== -1 || text.indexOf('$') !== -1)) renderMath(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  // indicateur "en train d'écrire" : 3 points colorés qui bougent
  function typing() {
    const d = document.createElement('div');
    d.className = 'ai-msg assistant ai-typing';
    d.innerHTML = '<span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>';
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function redraw() {
    log.innerHTML = '';
    if (!msgs.length) bubble('assistant', 'Salut ! Ena ' + NAME + ', prof IA mta3 ' + subject + ' 3ala el programme tounsi. Es2elni b\'derja wala français 😊');
    msgs.forEach(m => bubble(m.role, m.content));
  }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-20))); } catch (e) {} };

  function setOpen(on) {
    panel.style.display = on ? 'flex' : 'none';
    btn.classList.toggle('open', on);
    if (on) { redraw(); setTimeout(() => input.focus(), 50); }
  }
  btn.addEventListener('click', () => setOpen(panel.style.display === 'none'));
  $('aiClose').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.style.display !== 'none') setOpen(false); });
  $('aiClear').addEventListener('click', () => { msgs = []; save(); redraw(); });

  $('aiForm').addEventListener('submit', async e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || send.disabled) return;
    input.value = '';
    msgs.push({ role: 'user', content: q });
    bubble('user', q);
    const wait = typing();
    send.disabled = true;
    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        body: JSON.stringify({ subject: subject, video: currentVideo(), messages: msgs.slice(-10) })
      });
      const data = await res.json();
      wait.remove();
      if (data.reply) { msgs.push({ role: 'assistant', content: data.reply }); bubble('assistant', data.reply); }
      else { msgs.pop(); bubble('assistant', '⚠️ ' + (data.error || 'Pas de réponse.')); }
    } catch (err) {
      wait.remove(); msgs.pop();
      bubble('assistant', '⚠️ Erreur réseau, réessaie.');
    }
    save();
    send.disabled = false;
    input.focus();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('aiForm').requestSubmit(); }
  });
})();
