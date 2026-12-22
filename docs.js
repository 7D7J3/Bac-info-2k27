// docs.js — Documents PDF par matière > trimestre (lus depuis le dossier Drive via drive-pdfs.gs)
(function () {
  // URL du Web App (drive-pdfs.gs) — se termine par /exec
  const DOCS_URL = "https://script.google.com/macros/s/AKfycbydQmaisc6gvRBkgxWtYKkv7C9qi6ttWDU-g-wNPwE2W160K2rD9e1kHdkCpCmh6toB/exec";

  // matière du site -> mots-clés du nom de dossier Drive (sans accents, minuscules)
  const SUBJECT_KEYS = {
    "Algo & Programmation": ["algo", "prog", "info"],
    "Mathématiques": ["math"],
    "Physique & Chimie": ["phys", "chimie"],
    "STI (Mme Salma)": ["salma"],
    "STI (Mr Omar)": ["omar"]
  };

  const subject = document.body.dataset.subject;
  if (!SUBJECT_KEYS[subject]) return;
  const noteForm = document.getElementById('noteForm');
  const anchor = noteForm && noteForm.closest('.notes-section');
  if (!anchor) return;

  const $ = id => document.getElementById(id);
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const total = n => n.files.length + n.folders.reduce((a, f) => a + total(f), 0);

  // ----- section -----
  const sec = document.createElement('div');
  sec.className = 'notes-section dx-section';
  sec.innerHTML =
    '<h3>Documents (PDF) <span id="dxCount" class="dx-count"></span></h3>' +
    '<div id="dxTabs" class="dx-tabs"></div>' +
    '<input type="text" id="dxSearch" class="dx-search" placeholder="Rechercher un document...">' +
    '<div id="dxList"></div>';
  anchor.parentNode.insertBefore(sec, anchor);

  // ----- lecteur PDF : s'ouvre juste sous la vidéo -----
  const viewer = document.createElement('div');
  viewer.className = 'dx-viewer';
  viewer.style.display = 'none';
  viewer.innerHTML =
    '<div class="dx-viewer-head"><h4 id="dxTitle">Document</h4>' +
    '<button type="button" id="dxFs" class="dx-fs">⛶ Plein écran</button>' +
    '<a id="dxDl" class="dx-dl" href="#" target="_blank" rel="noopener">⬇ Télécharger</a>' +
    '<button type="button" id="dxClose" class="pdf-preview-close" aria-label="Fermer">✕</button></div>' +
    '<div class="dx-frame-wrap"><iframe id="dxFrame" class="dx-viewer-frame" src="" title="Aperçu du document"></iframe>' +
    '<div class="dx-popout-cover"></div></div>';
  const ctrl = document.querySelector('.controls-container');
  if (ctrl) ctrl.after(viewer); else sec.before(viewer);

  const list = $('dxList'), tabs = $('dxTabs'), search = $('dxSearch'), count = $('dxCount');
  let parts = [];          // [{name, node}]  un onglet par trimestre / sous-dossier
  let active = 0;

  function fileBtn(f) {
    return '<button type="button" class="dx-item" data-id="' + esc(f.id) + '" data-name="' + esc(f.name) + '">📄 ' + esc(f.name) + '</button>';
  }
  function groupHtml(n, q) {
    const files = q ? n.files.filter(f => norm(f.name).includes(q)) : n.files;
    const subs = n.folders.map(f => ({ f: f, h: groupHtml(f, q) })).filter(x => x.h);
    if (!files.length && !subs.length) return '';
    return files.map(fileBtn).join('') + subs.map(x =>
      '<details class="dx-group" open><summary>' + esc(x.f.name) + ' <small>(' + total(x.f) + ')</small></summary>' + x.h + '</details>'
    ).join('');
  }

  function render() {
    const q = norm(search.value.trim());
    tabs.innerHTML = parts.length > 1 ? parts.map((p, i) =>
      '<button type="button" class="dx-tab' + (i === active ? ' on' : '') + '" data-i="' + i + '">' + esc(p.name) +
      ' <small>(' + total(p.node) + ')</small></button>'
    ).join('') : '';
    let html = '';
    if (q) {   // recherche : dans tous les trimestres
      html = parts.map(p => {
        const h = groupHtml(p.node, q);
        return h ? '<div class="dx-part">' + esc(p.name) + '</div>' + h : '';
      }).join('');
    } else if (parts[active]) {
      html = groupHtml(parts[active].node, '');
    }
    list.innerHTML = html || '<p class="notes-empty">Aucun document.</p>';
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.dx-tab');
    if (b) { active = +b.dataset.i; render(); }
  });
  search.addEventListener('input', render);

  function openPdf(id, name) {
    $('dxTitle').textContent = name;
    $('dxFrame').src = 'https://drive.google.com/file/d/' + id + '/preview';
    $('dxDl').href = 'https://drive.google.com/uc?export=download&id=' + id;
    $('dxDl').setAttribute('download', name + '.pdf');
    viewer.style.display = 'block';
    viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('dxFs').addEventListener('click', () => {
    const w = viewer.querySelector('.dx-frame-wrap');
    const fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (fs) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
    else { const r = w.requestFullscreen || w.webkitRequestFullscreen; if (r) r.call(w); }
  });
  function closePdf() { viewer.style.display = 'none'; $('dxFrame').src = ''; }
  list.addEventListener('click', e => {
    const b = e.target.closest('.dx-item');
    if (b) openPdf(b.dataset.id, b.dataset.name);
  });
  $('dxClose').addEventListener('click', closePdf);

  function msg(t) { list.innerHTML = '<p class="notes-empty">' + t + '</p>'; }

  async function load() {
    if (!DOCS_URL) { msg('Documents pas encore configurés (DOCS_URL vide dans docs.js).'); return; }
    msg('Chargement des documents...');
    let root = null;
    try {
      const c = JSON.parse(sessionStorage.getItem('docsTree2') || 'null');
      if (c && Date.now() - c.t < 300000) root = c.d;
    } catch (e) {}
    if (!root) {
      try {
        root = await (await fetch(DOCS_URL)).json();
        try { sessionStorage.setItem('docsTree2', JSON.stringify({ t: Date.now(), d: root })); } catch (e) {}
      } catch (e) { msg('Impossible de charger les documents pour le moment.'); return; }
    }
    const keys = SUBJECT_KEYS[subject];
    const node = (root.folders || []).find(f => keys.some(k => norm(f.name).includes(k)));
    if (!node) {
      msg('Dossier introuvable pour cette matière. Dossiers trouvés : ' + (root.folders || []).map(f => esc(f.name)).join(', '));
      return;
    }
    // un onglet par sous-dossier (trimestre) ; les PDF posés directement dans la matière -> "Général"
    parts = node.folders.map(f => ({ name: f.name, node: f }));
    if (node.files.length) parts.unshift({ name: 'Général', node: { name: 'Général', files: node.files, folders: [] } });
    if (!parts.length) { msg('Aucun document ajouté pour cette matière pour le moment.'); return; }
    count.textContent = '(' + total(node) + ')';
    render();
  }
  load();
})();
