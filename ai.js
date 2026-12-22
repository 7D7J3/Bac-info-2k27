// ai.js — Prof IA (Claude) par matière, avec la vidéo en cours comme contexte
(function () {
  // Même URL /exec que docs.js (Apps Script : drive-pdfs.gs + ai-proxy.gs)
  const AI_URL = "https://script.google.com/macros/s/AKfycbydQmaisc6gvRBkgxWtYKkv7C9qi6ttWDU-g-wNPwE2W160K2rD9e1kHdkCpCmh6toB/exec";

  const subject = document.body.dataset.subject;
  if (!subject) return;
  const noteForm = document.getElementById('noteForm');
  const anchor = noteForm && noteForm.closest('.notes-section');
  if (!anchor) return;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const sec = document.createElement('div');
  sec.className = 'notes-section ai-section';
  sec.innerHTML =
    '<h3>🤖 Prof IA <span class="ai-sub">— ' + esc(subject) + '</span></h3>' +
    '<div id="aiCtx" class="ai-ctx"></div>' +
    '<div id="aiLog" class="ai-log"></div>' +
    '<form id="aiForm" class="ai-form">' +
    '<textarea id="aiInput" rows="2" maxlength="1500" placeholder="Poser une question sur le cours, un exercice, un point que tu n\'as pas compris..." required></textarea>' +
    '<button type="submit" id="aiSend">Envoyer</button></form>' +
    '<div class="ai-foot"><button type="button" id="aiClear" class="ai-clear">Nouvelle discussion</button>' +
    '<span>L\'IA peut se tromper : vérifie avec ton cours.</span></div>';
  anchor.parentNode.insertBefore(sec, anchor);

  const log = $('aiLog'), input = $('aiInput'), send = $('aiSend'), ctx = $('aiCtx');
  const KEY = 'aiChat:' + subject;
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) {}

  function currentVideo() {
    const t = $('videoTitle');
    const s = t ? t.textContent.trim() : '';
    return /^Sélectionnez/i.test(s) ? '' : s;
  }
  function curId() { try { return typeof currentVideoId !== 'undefined' ? currentVideoId : ''; } catch (e) { return ''; } }
  function curTime() { try { return (typeof player !== 'undefined' && player && player.getCurrentTime) ? Math.floor(player.getCurrentTime()) : 0; } catch (e) { return 0; } }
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
    return h.replace(/\n/g, '<br>').replace(/<br>(<\/?pre>)/g, '$1').replace(/(<\/pre>)<br>/g, '$1');
  }
  function bubble(role, text, id) {
    const d = document.createElement('div');
    d.className = 'ai-msg ' + role;
    if (id) d.id = id;
    d.innerHTML = fmt(text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function redraw() {
    log.innerHTML = '';
    if (!msgs.length) bubble('assistant', 'Salut ! Je suis ton prof IA de ' + subject + ' selon le programme tunisien. Pose-moi ta question (derja ou français).');
    msgs.forEach(m => bubble(m.role, m.content));
  }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-20))); } catch (e) {} };

  $('aiClear').addEventListener('click', () => { msgs = []; save(); redraw(); });

  $('aiForm').addEventListener('submit', async e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || send.disabled) return;
    input.value = '';
    msgs.push({ role: 'user', content: q });
    bubble('user', q);
    const wait = bubble('assistant', '…', 'aiWait');
    send.disabled = true;
    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        body: JSON.stringify({ subject: subject, video: currentVideo(), videoId: curId(), t: curTime(), messages: msgs.slice(-10) })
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

  redraw();
})();
